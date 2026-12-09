#!/usr/bin/env python3
"""
Servidor HTTP local para a Plataforma de Estudos Inteli CC08.
- Serve a aplicacao SPA em / a partir de plataforma-estudos/
- Monta os materiais originais da disciplina (somente leitura) em /materiais/
- Resolve caminhos com acentuacao Unicode NFC/NFD (ex.: PDFs do macOS)
- Suporta cabecalho HTTP Range (206 Partial Content) para seek em videos MP4
"""

import http.server
import mimetypes
import os
import posixpath
import socketserver
import sys
import unicodedata
from urllib.parse import unquote

APP_DIR = os.path.realpath(os.path.dirname(os.path.abspath(__file__)))
WORKSPACE_ROOT = os.path.realpath(os.path.join(APP_DIR, ".."))

mimetypes.init()
mimetypes.add_type("application/javascript; charset=utf-8", ".js")
mimetypes.add_type("application/javascript; charset=utf-8", ".mjs")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("application/pdf", ".pdf")
mimetypes.add_type("application/json; charset=utf-8", ".ipynb")
for code_ext in (".py", ".ino", ".txt", ".md"):
    mimetypes.add_type("text/plain; charset=utf-8", code_ext)


def resolve_unicode_path(base_dir: str, rel_parts: list[str]) -> str | None:
    """Resolve caminho segmento por segmento aceitando NFC e NFD."""
    current = base_dir
    for part in rel_parts:
        if not part or part == ".":
            continue
        if part == "..":
            return None
        candidate = os.path.join(current, part)
        if os.path.exists(candidate):
            current = candidate
            continue
        target_nfc = unicodedata.normalize("NFC", part)
        try:
            entries = os.listdir(current)
        except OSError:
            return None
        matched = None
        for entry in entries:
            if unicodedata.normalize("NFC", entry) == target_nfc:
                matched = os.path.join(current, entry)
                break
        if matched is None:
            return None
        current = matched
    real = os.path.realpath(current)
    base_real = os.path.realpath(base_dir)
    if real != base_real and not real.startswith(base_real + os.sep):
        return None
    return real


class StudyPlatformHandler(http.server.BaseHTTPRequestHandler):
    server_version = "CC08StudyPlatform/1.0"

    def log_message(self, format: str, *args) -> None:
        # Log conciso no terminal
        sys.stderr.write(f"[CC08] {self.address_string()} - {format % args}\n")

    def end_headers(self) -> None:
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_HEAD(self) -> None:
        self._handle_request(send_body=False)

    def do_GET(self) -> None:
        self._handle_request(send_body=True)

    def _handle_request(self, send_body: bool) -> None:
        raw_path = self.path.split("?", 1)[0].split("#", 1)[0]
        decoded = unquote(raw_path, encoding="utf-8", errors="replace")

        if ".." in decoded.split("/"):
            self.send_error(403, "Acesso negado")
            return

        if decoded.startswith("/materiais/"):
            rel = decoded[len("/materiais/"):].lstrip("/")
            parts = [p for p in posixpath.normpath("/" + rel).split("/") if p]
            target = resolve_unicode_path(WORKSPACE_ROOT, parts)
            if not target or not os.path.isfile(target):
                self.send_error(404, "Material nao encontrado")
                return
            # Garante que nao vaza o proprio diretorio ou arquivos fora do workspace
            if not target.startswith(WORKSPACE_ROOT + os.sep):
                self.send_error(403, "Acesso negado")
                return
            self._serve_file(target, send_body)
            return

        rel = decoded.lstrip("/")
        if not rel:
            rel = "index.html"
        parts = [p for p in posixpath.normpath("/" + rel).split("/") if p]
        target = resolve_unicode_path(APP_DIR, parts)
        if target and os.path.isdir(target):
            target = resolve_unicode_path(target, ["index.html"])
        if not target or not os.path.isfile(target):
            self.send_error(404, "Arquivo nao encontrado")
            return
        self._serve_file(target, send_body)

    def _serve_file(self, filepath: str, send_body: bool) -> None:
        try:
            file_size = os.path.getsize(filepath)
        except OSError:
            self.send_error(404, "Arquivo inacessivel")
            return

        ctype, _ = mimetypes.guess_type(filepath)
        if not ctype:
            ctype = "application/octet-stream"

        range_header = self.headers.get("Range")
        if range_header and range_header.startswith("bytes="):
            byte_spec = range_header[len("bytes="):].split(",")[0].strip()
            if "-" in byte_spec:
                start_s, end_s = byte_spec.split("-", 1)
                try:
                    if start_s == "":
                        suffix_len = int(end_s)
                        start = max(0, file_size - suffix_len)
                        end = file_size - 1
                    else:
                        start = int(start_s)
                        end = int(end_s) if end_s else file_size - 1
                    if start < 0 or start >= file_size or end < start:
                        self.send_response(416)
                        self.send_header("Content-Range", f"bytes */{file_size}")
                        self.end_headers()
                        return
                    end = min(end, file_size - 1)
                    length = end - start + 1
                    self.send_response(206)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                    self.send_header("Content-Length", str(length))
                    self.end_headers()
                    if send_body:
                        self._stream_range(filepath, start, length)
                    return
                except ValueError:
                    pass

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(file_size))
        self.end_headers()
        if send_body:
            self._stream_range(filepath, 0, file_size)

    def _stream_range(self, filepath: str, start: int, length: int) -> None:
        chunk_size = 64 * 1024
        remaining = length
        try:
            with open(filepath, "rb") as f:
                f.seek(start)
                while remaining > 0:
                    data = f.read(min(chunk_size, remaining))
                    if not data:
                        break
                    self.wfile.write(data)
                    remaining -= len(data)
        except (BrokenPipeError, ConnectionResetError):
            pass


class ReusableThreadingTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main() -> None:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    host = "127.0.0.1"
    with ReusableThreadingTCPServer((host, port), StudyPlatformHandler) as httpd:
        print(f"Plataforma de Estudos CC08 rodando em http://{host}:{port}/", flush=True)
        print(f"Materiais originais montados em http://{host}:{port}/materiais/", flush=True)
        print("Pressione Ctrl+C para encerrar.", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor encerrado.")


if __name__ == "__main__":
    main()
