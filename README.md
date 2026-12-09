<div align="center">

# 🎓 Studio de Estudos — Inteli CC08

**Plataforma interativa e 100% offline de preparação para a prova do Módulo 8 (Semanas 1 a 9)**  
*Ciência da Computação · Turma T15 · Projeto Parceiro FOFITO / FMUSP*

<p>
  <img src="https://img.shields.io/badge/Mat%C3%A9rias-7-3b82f6?style=for-the-badge" alt="7 Matérias" />
  <img src="https://img.shields.io/badge/Aulas%20Guiadas-27-8b5cf6?style=for-the-badge" alt="27 Aulas Guiadas" />
  <img src="https://img.shields.io/badge/Quest%C3%B5es-200%20Obj%20%2B%2010%20Disc-10b981?style=for-the-badge" alt="200 Objetivas e 10 Discursivas" />
  <img src="https://img.shields.io/badge/Laborat%C3%B3rios-13-06b6d4?style=for-the-badge" alt="13 Laboratórios" />
  <img src="https://img.shields.io/badge/Flashcards%20SM--2-113-f59e0b?style=for-the-badge" alt="113 Flashcards SM-2" />
  <img src="https://img.shields.io/badge/Depend%C3%AAncias-Zero%20(100%25%20Offline)-ec4899?style=for-the-badge" alt="Zero Dependências" />
</p>

</div>

---

## ✨ Sobre a Plataforma

Esta plataforma foi construída diretamente a partir dos slides, códigos-fonte, notebooks, PDFs, páginas HTML e videoaulas originais do repositório do módulo **CC08** até a **Semana 9** — **sem alterar nenhum arquivo original da turma**.

Em vez de apenas listar arquivos, o ambiente conduz você por um **ciclo completo de aprendizagem ativa**, conectando cada conceito teórico ao projeto integrador do módulo com a **Terapia Ocupacional da FMUSP (FOFITO)** (*Dispositivo Programável de Apoio a Rotinas Diárias*):

1. **📖 Aula Guiada (Intuição → Formalismo → Exemplos → Armadilhas):** explicações didáticas com fórmulas tipográficas, tabelas comparativas, trechos reais de código e **45 checkpoints inline** com feedback imediato por alternativa.
2. **⚡ Laboratórios Interativos (13 simuladores):** experimente na prática Pipeline e Hazards, Banqueiro, Escalonamento e Paginação (FIFO vs. LRU), AFD/AFN passo a passo, Compilador ao vivo (Tokens → AST SVG → RPN → Python TAC), Cifra Afim/Euclides, Ataque de Extensão vs. HMAC, Feistel 2 rodadas, Arduino Bloqueante vs. Não-Bloqueante, Lei de Fitts, Curva de Rogers/Abismo e decisões de Tech Lead.
3. **🗂️ Flashcards SM-2 (113 cards):** revisão espaçada no navegador com virada 3D e agendamento adaptativo (*Esqueci*, *Difícil*, *Bom*, *Fácil*).
4. **📝 Simulados ENADE (20+2), Simulado Livre & Caderno de Erros:** banco de **200 questões objetivas** + **10 discursivas** com espelho oficial e rubrica de autoavaliação.

---

## 🚀 Como Executar (Início Rápido)

A plataforma utiliza apenas **Python 3** (biblioteca padrão) no backend local e **JavaScript ES Modules + HTML/CSS puro** no frontend. Não requer `npm install`, Docker ou conexão com a internet.

```bash
# Opção 1: script inicializador (sobe na porta 8765 e tenta abrir o navegador)
./plataforma-estudos/iniciar.sh

# Opção 2: executando o servidor diretamente (porta customizável)
python3 plataforma-estudos/server.py 8765
```

Depois, acesse no navegador: **http://127.0.0.1:8765/**

> **Atalhos e ferramentas integradas no topo:**  
> - `Ctrl+K` (ou `Cmd+K`): **Busca Global** instantânea em aulas, seções, flashcards e arquivos originais.  
> - **Timer Pomodoro (`25:00` / `05:00`)**: controle de foco integrado à barra superior.  
> - **Tema Escuro / Claro**: contraste WCAG AA+.  
> - **Exportar / Importar JSON**: faça backup ou transfira seu progresso salvo no `localStorage`.

---

## 🎯 Principais Recursos para a Prova

| Recurso | O que oferece |
| :--- | :--- |
| **Simulado Estilo ENADE (20 + 2)** | **5 cadernos fixos totalmente disjuntos** (`#1` a `#5`) + modo aleatório que prioriza questões inéditas. Sempre traz **20 objetivas (A–E)** balanceadas (`4 Comp, 4 Prog, 4 Mat, 2 Emb, 2 Design, 2 Negócios, 2 Liderança`) nos formatos *Asserção-Razão (`PORQUE`)*, *Afirmações I–III*, *Estudo de Caso*, *Cálculo & Traçado* e *Diagnóstico de Código* + **2 discursivas** (1 Matemática + 1 Computação) com espelho passo a passo, rubrica `0–10` e nota consolidada (`75% obj + 25% disc`). |
| **Simulado Livre & Caderno de Erros** | Filtre por matéria, quantidade (`10`, `20`, `35`, `50` ou `200`), estilo (`Padrão ENADE 160` ou `Aulas 40`) e cronômetro (`50 min` padrão Inteli). Todo erro vai automaticamente para o **Caderno de Erros** para você refazer até zerar. |
| **Materiais Originais & Player MP4** | Acesso direto a todos os **73 materiais originais** da turma, incluindo player de vídeo embutido com seek para todas as **23 videoaulas `.mp4`** (pílulas do Prof. Mundim e vídeos do Prof. João Luisi). |
| **Folha de Revisão de Véspera** | Síntese densa e imprimível (`Imprimir / Salvar PDF`) com todas as fórmulas, tabelas comparativas e pegadinhas clássicas das 7 matérias. |
| **Hub de Autoestudos Extras** | Curadoria de **27 recursos externos** (playlists no YouTube, RFCs/normas, documentações e livros como *OSTEP*, *MIT xv6*, *Crafting Interpreters*, *WCAG 2.2*, *RFC 2104* e *NIST FIPS 197*) com marcação de concluídos. |

---

## 📚 Mapa Completo das 7 Matérias (até a Semana 9)

| Matéria | Docente | Escopo Coberto | Aulas | Questões Obj. | Laboratórios Interativos |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Computação** | Prof. João Luisi | S02 (Fundamentos/Memória & Pipelines/Colab), S03 (Processos/Threads), S04 (Semáforos/Deadlock), S05 (Escalonamento/Memória Virtual/DMA) | 5 | **43** *(+5 disc.)* | AMAT & Amdahl · Pipeline & Forwarding · Corrida & Banqueiro · Escalonamento & Paginação (FIFO/LRU) |
| **Programação** | Prof. Fillipe Resina | 01 (Ling. Formais, AFD/AFN/AP), 02 (Léxico), 03 (Gramáticas), 05 (Sintático), 06 (AST/RPN), 07 (Semântico), 08 (TAC & Transpilador Q?JO!) | 7 | **38** | Simulador AFD/AFN (ε-fecho) · Compilador ao Vivo (Léxico → AST SVG → RPN → Python 3 Endereços) |
| **Matemática** | Prof. Leandro Mundim | S06 (Cripto Fundamentos/Euclides/Afim), S07 (Hash/Aniversário/Extensão/HMAC), S09 (Feistel/DES/AES) + 21 pílulas MP4 | 3 | **35** *(+5 disc.)* | Cifra Afim & Euclides ℤ₂₆ · Hash Brinquedo/XOR/Extensão vs. HMAC/Aniversário · Circuito Feistel |
| **Embarcados** | Prof. Tomaz Sasaki | Instr. 1 (Arduino Nano Bloqueante vs. Não-Bloqueante, `millis()`, Web Serial) e Instr. 3 (`monitor-serial-v2`, RF24, Primitivas Q?JO!) | 2 | **22** | Simulador Web Serial: Nano (`D13`/`D9`/`D2` debounce) & Rotina Q?JO! RF24 (`meias → sapatos`) |
| **Design** | Prof. Bruno Rodilha | Acessibilidade & WCAG 2.2 (POUR), Ability-Based Design (Wobbrock), Prototipação Exploratória, Ergonomia & Lei de Fitts, Usabilidade Moderada | 5 | **23** | Experimento ao Vivo da Lei de Fitts & Oficina POUR / Moderação |
| **Negócios** | Prof. Rafael Jacomossi | Terceiro Setor & OSCs, Negócios Sociais (Capacitismo/PNTA/Yunus), Economia da Inovação (Schumpeter/Rogers/Abismo de Moore) | 3 | **20** | Curva de Rogers & Travessia do Abismo de Moore |
| **Liderança** | Prof. Marcelo Gonçalves | Relações de Poder (Challenger/Foucault/Bourdieu/Greer/PaySafe) e Team Building (Lencioni — 5 Disfunções) | 2 | **19** | Simulador de Decisões Tech Lead Ético & Diagnóstico Lencioni |
| **Total** | — | **Módulo CC08 · Semanas 1–9** | **27** | **200** *(+10 disc.)* | **13 Laboratórios** |

---

## 🏗️ Arquitetura Técnica

```mermaid
flowchart LR
  Browser["Navegador (SPA ES Modules)"] <-->|"HTTP + Range 206"| Server["server.py (127.0.0.1:8765)"]
  Browser <-->|"Estado & SM-2"| Storage[("localStorage + Backup JSON")]
  Server -->|"App Estático /"| App["plataforma-estudos/ (HTML, CSS, JS)"]
  Server -->|"Mount Somente Leitura /materiais/ (NFC/NFD)"| Originais["Pastas Originais CC08 (PDF, MP4, PY, INO, HTML)"]
```

- **Resolução Unicode NFC/NFD:** o `server.py` resolve caminhos segmento por segmento normalizando acentos para compatibilidade transparente entre arquivos criados no macOS e Linux.
- **Streaming de Vídeo:** suporte completo ao cabeçalho `Range` (`206 Partial Content`) para navegação fluida nos 23 arquivos `.mp4`.
- **Segurança Local:** proteção contra *path traversal* fora da raiz do módulo e renderização segura anti-XSS (`textContent` / `escapeHtml`).

---

## 📁 Estrutura do Projeto

```text
2026-2B-T15_CC08/
├── README.md                              # Este guia
├── Computação - João Luisi/               # Materiais originais (S02–S05, Colab, vídeos MP4)
├── Design/                                # Slides (Aulas 1–4) e artigo Wobbrock (2011)
├── Embarcados - Tomaz/                    # Firmwares .ino, ligacao-nano e Web Serial (Instr. 1 e 3)
├── Liderança/                             # Slides Relações de Poder e Team Building
├── Matemática - Mundim/                   # S06, S07, S09, 21 pílulas MP4, HTMLs e Treino Desafio 02
├── Negócios/                              # Terceiro Setor, Negócios Sociais, Inovação e Canvas
├── Orientação/                            # TAPI FMUSP-FOFITO, manual e exemplos
├── Programação - Resina/                  # Pastas 01–08 (AFD/AFN/AP, Léxico, Sintático, AST, Semântico, Q?JO!)
└── plataforma-estudos/                    # Aplicação web de estudos
    ├── iniciar.sh                         # Atalho de inicialização
    ├── server.py                          # Servidor HTTP Python 3 (Range + Unicode + /materiais/)
    ├── index.html                         # Shell da SPA
    ├── css/styles.css                     # Design system (Dark/Light, blocos, math, flashcards 3D)
    └── js/
        ├── app.js                         # Roteador SPA, Busca Ctrl+K, Pomodoro e Modal de Mídia
        ├── state.js                       # Persistência localStorage, SM-2 e Caderno de Erros
        ├── utils.js                       # Renderizador de blocos pedagógicos e checkpoints
        ├── data/                          # Conteúdo das 7 matérias, banco ENADE (160+10) e autoestudos
        │   └── banco/                     # 4 módulos com 135 questões ENADE extras (total 200 obj.)
        ├── labs/                          # 13 laboratórios interativos + lab-registry.js
        └── views/                         # dashboard, lesson, labs-hub, flashcards, simulado, materiais
```

---

<div align="center">
  <sub>Bons estudos para a prova do Módulo 8 (CC08 — Inteli)!</sub>
</div>
