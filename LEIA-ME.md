# Mesa de Lobisomem: O Apocalipse com o Claude Code

O Claude é o Narrador; você joga pelo terminal ou pela interface gráfica. A crônica fica salva nos arquivos desta pasta,
então dá pra parar e continuar em qualquer dia.

## Instalação fácil (Windows): o instalador

1. Baixe o **[LobisomemMesa-Instalador.exe](../../releases/download/instalador/LobisomemMesa-Instalador.exe)**
   (na página do repositório: *Releases* → *Instalador da mesa*).
2. Rode o instalador. O Windows pode avisar "O Windows protegeu o computador" (o instalador não tem assinatura
   digital): clique em **Mais informações → Executar assim mesmo**.
3. No assistente:
   - **Modelos de IA local** (microfone e imagens offline): marque para baixar agora, ou deixe para depois.
     Dá para baixar a qualquer hora pela engrenagem **⚙ → Modelos de IA local** da mesa.
   - **Livro de regras**: indique o seu `livro.pdf` e, se tiver, o `livro.txt` (o livro não vem junto: tem direitos autorais).
4. Uma janela azul instala sozinha o que faltar: Python 3.12, Git, Claude Code e os pacotes.
5. No fim, deixe marcado **"Entrar na conta do Claude"**: entre com a sua conta, confie na pasta e digite `/exit`.
   (Sem assinatura do Claude? Use uma chave da DeepSeek: ⚙ → Narrador → DeepSeek.)
6. Para jogar: atalho **Lobisomem - O Apocalipse** (Menu Iniciar ou Área de Trabalho).

**Atualizações automáticas:** toda vez que você abre a mesa pelo atalho, ela procura uma versão nova no GitHub
e se atualiza sozinha. A sua campanha, as fichas, o livro e as configurações nunca são tocados.

## Para quem desenvolve: publicar atualizações

Esta pasta é o repositório. A atualização automática **não roda aqui** (só nas cópias instaladas, que têm a pasta `.instalacao/`).
- Mudou algo? Faça o commit e o *Push* no **GitHub Desktop**. Pronto: quem instalou recebe na próxima vez que abrir a mesa.
- Nunca vão para o GitHub (veja `.gitignore`): `campanha/`, fichas, `livro.pdf`/`livro.txt`, 
  `config-interface.json`, `regras-da-casa.md` e as músicas.
- Gerar o instalador de novo (só se mudar a pasta `instalador/`; não precisa a cada atualização):
  `py -3.12 instalador/compilar.py --publicar` (precisa do Inno Setup 6 e do GitHub CLI logado: `gh auth login`).
- **Motor compartilhado:** as mesas de Vampiro, Lobisomem e Chamado de Cthulhu usam o mesmo motor (interface, grupo,
  microfone, imagens, trilha, notas, itens, combate, atualização, testes). O que é próprio de Lobisomem fica em `ferramentas/sistema.py`,
  `sistema.js`, `sistema.css`, `glossario.js`, `rolar.py`, `criar-ficha.html`, `CLAUDE.md`, `regras/`, `modelos/`,
  `personagens/ficha-modelo.md` e `testes/sistema_teste.py`. Para mudar o motor, mude numa mesa e, na pasta `RPG`,
  rode `py -3.12 sincronizar_motor.py --de Lobisomem` (copia para as outras); depois `Testar.bat` em cada uma.

## Instalação manual (Windows, uma vez só)

0. **O livro** — copie o seu PDF do *Lobisomem: O Apocalipse* 3ª edição para `regras/` com o nome `livro.pdf`.
   Se não tiver o `regras/livro.txt`, a mesa gera um a partir do PDF na primeira abertura. O livro brasileiro é um
   escaneamento: o texto tirado dele tem erros de OCR (`ferramentas/corretor-ocr/` corrige boa parte), por isso o
   Narrador lê as tabelas direto do PDF.

1. **Python 3.12** — baixe em python.org (versão 3.12).
   Na instalação, marque "Add python.exe to PATH". Teste no terminal: `py -3.12 --version`
3. **Teste as ferramentas** dentro desta pasta:
   ```
   py -3.12 ferramentas/rolar.py teste 6 7 --motivo "teste"
   py -3.12 ferramentas/rolar.py furia 5 4 --motivo "lua cheia"
   ```
   A primeira fala demora (baixa o modelo); as seguintes levam alguns segundos para gerar.
   Se o comando `py -3.12` não funcionar no seu PC, troque por `python` no `CLAUDE.md`.
4. **Claude Code** — instale seguindo docs.claude.com (Claude Code) e entre com a sua conta do Claude.

## Jeito mais fácil: o atalho "Lobisomem - O Apocalipse" (Iniciar.bat)

Tudo se faz pela janela da mesa, com botões no topo:
- **Campanha**: começar uma campanha nova (a atual fica guardada em `campanhas-salvas/`, com as fichas) ou
  carregar uma guardada. Numa campanha nova, o Narrador já começa a Sessão Zero.
- **Personagem**: **Criar um personagem novo** abre o assistente passo a passo; no fim, **Enviar para a mesa** e
  a ficha aparece sozinha. Também dá para escolher uma ficha que já existe.
- **Jogar em grupo**: abre a mesa para os amigos na hora, sem fechar nada (veja abaixo).
- **Botões de escolha**: quando o Narrador oferece opções (na Sessão Zero, por exemplo), elas viram botões; tocar é o
  mesmo que escrever aquilo e enviar. No fim de cada narração vêm também três sugestões de ação para o seu personagem;
  cada jogador pode desligá-las em **⚙ → Jogo → Sugerir 3 ações a cada vez**. Dá sempre para escrever a sua.
- **Fim da sessão**: depois do resumo, a mesa pergunta o que você achou e fecha sozinha em 5 minutos. O botão **Nada a
  declarar, encerrar** fecha na hora; enquanto alguém escreve ou fala no 🎤, a contagem fica pausada (até 10 minutos parado).
- **⚙ Configurações**: Narrador (Claude ou DeepSeek), **Ilustrações** e **Microfone**. Começam
  **desligados**; ligue ali quando quiser (os modelos de IA local se baixam na mesma janela).

Ao abrir, a mesa pergunta **qual crônica jogar**: as solo e as em grupo aparecem separadas, com o resumo de onde a história parou
e o personagem que você usava. Dá para começar uma crônica nova, solo ou em grupo, ali mesmo.
Crônica em grupo só anda com pelo menos mais um jogador da crônica na mesa.

**Use sempre o atalho "Lobisomem - O Apocalipse" (`Iniciar.bat`)**: ele procura atualização antes de abrir a mesa.
(`Interface.bat` abre a mesa sem procurar atualização; `Grupo.bat` abre direto a mesa em grupo.)

## Jogar em grupo pela internet

Um de vocês é o **anfitrião**: o Claude roda no PC dele, e o uso sai da conta dele. Os amigos só precisam de um navegador
(celular também).

1. Abra a mesa e clique em **Jogar em grupo** (ou dê dois cliques em `Grupo.bat`). Você vira o anfitrião (★).
2. Clique em **Convidar**. Na primeira vez, clique em **Instalar e criar o link**: a mesa instala sozinha o cloudflared
   (programinha gratuito do Cloudflare que cria o link sem mexer no roteador; o Windows pode pedir permissão).
3. **Copiar convite** e mande para os amigos. O link do convite já leva a senha: quem abre por ele só digita o nome.
   O link muda a cada abertura; a senha fica a mesma (⚙).
4. Cada amigo entra e escolhe ou **cria o personagem** (botão Personagem → Criar um personagem novo
   → Enviar para a mesa). Você também cria o seu.
   - **No celular** a mesa tem uma barra embaixo (**Cena · Ficha · Notas · Dúvidas**), os vitais (Fúria, Gnose, Força de Vontade,
     vitalidade, a forma e a lua) sempre à vista no alto da cena e o menu **☰** (Personagem, tamanho do texto, manter a tela acesa, vibrar).
     Um toque num termo sublinhado ou num item da ficha mostra a explicação. No celular, Enter quebra a linha e o botão envia.
5. **Campanha nova juntos:** botão **Campanha → Começar uma campanha nova** (a atual fica guardada). A tela de todos
   recarrega; cada um cria o personagem e você clica em **Começar a Sessão Zero**. O Narrador combina com o grupo
   cidade, época, o caern e a seita, tom e limites, e joga a Primeira Mudança de cada um.
6. **Rodadas:** cada um declara a ação do personagem. Quando todos declararem, a rodada fecha sozinha em 3 segundos
   (o anfitrião também pode fechar antes). O Narrador responde a todos de uma vez. Dá para mudar ou retirar a ação até a rodada fechar.
   - **🔒 Ação privada:** só você e o Narrador veem. Ele responde em privado o que só o seu personagem percebe.
   - **Conversa da mesa:** papo entre os jogadores, fora do jogo. O Narrador não lê.
   - **⚡ Gasto Força de Vontade / 🎯 Minha especialização vale:** marque junto com a ação. Se ela pedir um teste,
     o Narrador já rola com isso, sem gastar uma rodada só para perguntar (também funciona no modo solo).
   - **Prazo da rodada** (⚙ do anfitrião): a rodada fecha sozinha 1 a 10 minutos depois da primeira ação, mesmo que
     alguém não tenha declarado (o personagem dele fica parado). A faixa da rodada mostra a contagem.
   - **Se o Narrador falhar** (internet caiu, Claude sobrecarregado, limite de uso): aparece o motivo em português e
     as ações continuam na rodada. O anfitrião toca em **Fechar rodada** para tentar de novo.
   - **Combate:** uma faixa acima da rodada mostra a ordem de iniciativa, de quem é a vez e como cada um está.
   - **📜 Resumo até aqui** (aba Dúvidas): o Narrador resume a história só com o que o seu personagem sabe.
8. Para voltar a jogar sozinho: **Convidar → Encerrar o grupo** (o link deixa de funcionar).

A conversa do grupo fica em `campanha/chat-grupo.jsonl`, separada do modo solo. Opções avançadas: `Grupo.bat --rede`
também aceita conexões pela rede local ou Tailscale; `Grupo.bat --sem-tunel` não abre o túnel.

## O que esta mesa tem de Lobisomem

- **Ficha** (`personagens/ficha-modelo.md`): raça, augúrio e tribo; Fúria, Gnose e Força de Vontade (permanente e atual);
  Renome (Glória, Honra, Sabedoria) e Posto; a forma atual e a tabela das cinco formas; Dons, Rituais e Fetiches;
  vitalidade com `/` contusão, `X` letal e `*` agravado.
- **Painel:** a fase da lua (com a dificuldade do frenesi já calculada, inclusive na lua do seu augúrio ou em Crinos),
  os Atributos ajustados pela forma atual, o aviso da Besta interior, o mundo (físico ou Umbra) e o Renome.
- **Dados:** `rolar.py furia FURIA DIF` faz o teste de frenesi (4+ sucessos = frenesi; 6+ = sob a Influência da Wyrm),
  e a interface mostra "Frenesi!" na hora. Absorção aceita outra dificuldade (`--dif`).
- **Cena:** `campanha/estado-atual.md` tem "Dia/noite no jogo", "Fase da lua" e "Mundo" (físico ou Umbra, com o nível da Película).
- **Trilha sonora:** climas `umbra` (o mundo espiritual) e `ritual` (caern, assembleia, ritos) no lugar de `sagrado` e `elisio`.
- **Regras:** `regras/resumo.md` resume as regras com páginas e as tabelas (raças, augúrios, tribos, Dons iniciais, Posto);
  `regras/regras-da-casa.md` guarda as decisões em que o livro é ambíguo (por exemplo, Manipulação -3 no Crinos,
  como na ficha oficial da p. 312).

## Jogar Vampiro, Lobisomem e Cthulhu no mesmo PC

Cada mesa usa as suas portas (interface 8765 / 8766 / 8767), então dá para deixar mais de uma aberta.
O Whisper, as imagens offline, o Python e o Claude Code são instalados uma vez só e servem para todas as mesas.

## Como jogar

1. Abra o terminal nesta pasta e rode `claude`.
2. (Opcional) Monte sua ficha antes, com telas e bolinhas: abra `ferramentas/criar-ficha.html` no navegador,
   siga as 13 etapas e no fim clique em **Baixar .md** (ou **Copiar ficha**). Salve o arquivo em `personagens/`.
3. Diga: **"Vamos começar a Sessão Zero."** O Narrador monta a crônica e o personagem com você
   (se a ficha já estiver em `personagens/`, ele só confere e segue para o Prelúdio).
4. Nas próximas vezes: **"Vamos continuar a crônica."**
5. Comandos úteis durante o jogo:
   - `(pergunta fora do jogo)` — entre parênteses, ex.: `(quanta Fúria eu tenho?)`
   - `fim da sessão` — ele resume, dá experiência e Renome e deixa o gancho anotado
6. Dica: aperte **Shift+Tab** pra deixar o Claude Code aceitar edições automaticamente; assim ele não
   pede confirmação toda vez que atualizar a ficha. Os comandos de dados já estão liberados em `.claude/settings.json`.

## Jogar falando (botão 🎤)

Toque no **🎤** ao lado da caixa de texto, fale e toque de novo: o texto aparece na caixa, já corrigido, para você revisar e enviar.
Com o **Whisper** instalado (⚙ → Modelos de IA local → Microfone), a fala de cada aparelho vem para o PC do anfitrião
e a placa de vídeo transcreve; é o padrão. Sem ele (ou com "Botão 🎤 transcreve neste PC" desligado), o 🎤 usa o
reconhecimento de voz do navegador (Chrome, Edge, Safari).

## O que tem aqui

| Pasta/arquivo | O quê |
|---|---|
| `CLAUDE.md` | Instruções do Narrador (o Claude Code lê sozinho) |
| `campanha/` | Memória da crônica: estado atual, NPCs, locais, pontas soltas, resumos de sessão |
| `personagens/` | Fichas |
| `regras/livro.pdf` e `livro.txt` | O livro e o texto dele para busca (OCR com erros, por isso o PDF fica junto) |
| `regras/resumo.md`, `indice-livro.md` | Resumo das regras e mapa de páginas |
| `ferramentas/rolar.py` | Dados de verdade, teste de Fúria (frenesi) incluído (log em `campanha/rolagens.log`) |
| `Iniciar.bat` | Atalho principal: procura atualização e abre a mesa |
| `Testar.bat`, `testes/` | Testa a mesa inteira em ~30 s numa cópia descartável (Narrador falso: não gasta o plano nem mexe na campanha) |
| `ferramentas/combate.py` | Painel de combate da interface (o Narrador usa) |
| `ferramentas/evolucao.js`, `evoluir.py` | Aba EVOLUÇÃO: a árvore, o catálogo ilustrado e as regras para upar por ela |
| `ferramentas/lembrar.py` | Procura nas falas de tudo que já foi jogado (o Narrador usa para não inventar o passado) |
| `ferramentas/mesa.py` | Guardar / carregar / zerar campanha |
| `campanhas-salvas/`, `modelos/` | Campanhas guardadas e os arquivos em branco de uma campanha nova |
| `ferramentas/criar-ficha.html` | Assistente de criação de ficha de Lobisomem (abre no navegador; gera também o PDF da ficha) |
| `ferramentas/corretor-ocr/` | Corretor dos erros de OCR do `livro.txt` |

## Falar em vez de digitar

**Falar em vez de digitar:** o botão 🎤 ao lado da caixa de texto usa o reconhecimento de voz do navegador
(Chrome, Edge e Safari; no Firefox o botão não aparece). Toque, fale e toque de novo; revise e envie.

## Uso
Uma sessão longa e falada gasta bastante do limite do plano. Se bater no limite, é só esperar renovar:
o estado fica salvo.
