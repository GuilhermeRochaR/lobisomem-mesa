#!/usr/bin/env python3
"""
O que esta mesa tem de próprio do SISTEMA DE JOGO: Lobisomem: O Apocalipse (3ª edição, edição brasileira).

As mesas de Vampiro, Lobisomem e Chamado de Cthulhu usam o mesmo MOTOR (interface, modo grupo, voz, trilha,
notas, itens, combate, atualização, testes). Tudo o que muda de um jogo para outro fica em poucos arquivos:
  ferramentas/sistema.py      este: nomes, textos, leitura da ficha, climas da trilha, prompts de criação
  ferramentas/sistema.js      ficha no painel, resumo no celular e o desenho dos dados na interface
  ferramentas/sistema.css     cores e fontes da interface
  ferramentas/glossario.js    explicações ao passar o mouse
  ferramentas/rolar.py        os dados do sistema
  ferramentas/criar-ficha.html, personagens/ficha-modelo.md, regras/, modelos/, CLAUDE.md, testes/sistema_teste.py
O resto é igual nas três mesas (veja sincronizar_motor.py na pasta RPG).
"""
import pathlib
import re
import sys
import time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ficha_md  # noqa: E402  trocas exatas na ficha

ID = "lobisomem"
NOME = "Lobisomem: O Apocalipse"
NOME_COMPLETO = "Lobisomem: O Apocalipse (3ª edição)"
MESA = "Mesa de Lobisomem"
TITULO = "LOBISOMEM"                     # topo da interface
REPO = "lobisomem-mesa"                  # nome do repositório (User-Agent das consultas ao GitHub)
PORTA = 8766                             # porta da interface (cada sistema tem a sua: dá para abrir duas mesas)

# estado-atual.md: o campo de tempo da cena e como ele aparece no painel
CAMPO_TEMPO = "Dia/noite no jogo"
ROTULO_TEMPO = "Quando"
CAMPOS_CENA = ("Sessão atual", CAMPO_TEMPO, "Fase da lua", "Local", "Mundo", "Voz", "Trilha sonora")

# o que aparece ao lado do nome do personagem nas listas de fichas
CAMPO_DESTAQUE = "Tribo"

# um personagem por jogador em cada crônica: outro só depois que o atual sai de jogo de vez
FIM_PERSONAGEM = "morte"
MORTE = re.compile(r"^[\s\-*]*Situa[çc][ãa]o\s*:\s*\**\s*(morto|morta|morte|morreu|ca[íi]d[oa] (em|na) batalha)", re.I | re.M)

# o que o jogador marca junto com a ação (caixinhas ⚡ e 🎯), escrito para o Narrador
OPCAO_1_SIM = "gasta 1 Força de Vontade"
OPCAO_1_NAO = "sem Força de Vontade"
OPCAO_2_SIM = "usa a especialização, se a ficha tiver uma que sirva"

# senha do modo grupo: duas palavras do clima do jogo + número
PALAVRAS_SENHA = ["lua", "uivo", "garra", "presa", "caern", "matilha", "totem", "mata", "prata", "trilha",
                  "rio", "pedra"]

# ilustrações
ESTILO_IMAGEM = ("dark painterly illustration, werewolf horror roleplaying game book art, primal savage forest "
                 "and decaying city, muted earthy colors with cold moonlight blue and blood red accents, dramatic "
                 "shadows, grainy texture, no text, no letters")
GENERO_DESENHO = "ilustração de livro de RPG de lobisomem (horror selvagem)"
TOM_IMAGEM = "cor"   # ilustrações na tela: "pb" (preto e branco), "sepia" (gravura antiga) ou "cor" (como vieram)

# microfone (Whisper): termos do jogo para ele acertar a grafia
VOCABULARIO = ("Lobisomem: O Apocalipse, Narrador, Garou, Parentes, Fúria, Gnose, Força de Vontade, Renome, Posto, "
               "Umbra, Película, Wyrm, Weaver, Wyld, caern, seita, matilha, Crinos, Hispo, Lupina, Glabro, Hominídea, "
               "Ragabash, Theurge, Philodox, Galliard, Ahroun, Fianna, Uktena, Wendigo, Cria de Fenris, frenesi, Delírio.")

# trilha sonora: climas (uma pasta cada em ferramentas/trilha/) e a reserva de quem estiver vazio
CLIMAS = ("calmo", "misterio", "tensao", "medo", "combate", "triste", "natureza", "cidade", "umbra", "ritual",
          "caern", "furia", "perseguicao", "wyrm")
RESERVA_TRILHA = {"combate": "medo", "medo": "tensao", "tensao": "misterio", "umbra": "misterio",
                  "ritual": "natureza", "cidade": "calmo", "natureza": "calmo", "caern": "ritual",
                  "furia": "combate", "perseguicao": "combate", "wyrm": "medo"}
CLIMA_INICIAL = "natureza"

# criação de personagem conversando com o Narrador
ESTILOS_CRIACAO = {
    "rapido": ("RÁPIDO, por perguntas, como nos RPGs de computador antigos que montam o personagem a partir de dilemas "
               "(estilo dos primeiros Elder Scrolls): faça de 8 a 10 perguntas curtas e situacionais, UMA por vez, cada uma "
               "com 3 ou 4 respostas numeradas (e a opção de responder com as próprias palavras). Das respostas, deduza o "
               "conceito, a raça, o augúrio, a tribo e a distribuição dos pontos. No fim mostre a ficha proposta, "
               "explique em poucas linhas por que cada escolha saiu assim e pergunte se o jogador quer trocar algo "
               "(tribo, Dons, qualquer coisa) antes de salvar."),
    "detalhado": ("DETALHADO, passo a passo (p. 96-102): conceito; raça; augúrio; tribo; Atributos 7/5/3; "
                  "Habilidades 13/9/5 (máx. 3; lupinos têm restrições, p. 61); Antecedentes 5 (restrições da tribo); "
                  "3 Dons de Nível Um (raça, augúrio, tribo); Renome pelo augúrio; Fúria, Gnose e Força de Vontade; "
                  "Posto 1; 15 pontos de bônus. Em cada passo, ofereça várias opções com uma frase sobre cada uma, "
                  "explique as regras em palavras simples e deixe o jogador decidir. Um passo por mensagem."),
}
CRIACAO_REGRAS = ("a ficha de Lobisomem: O Apocalipse 3ª edição, pelas regras de criação do livro (p. 96-102; "
                  "quadro-resumo de raças, augúrios, tribos e Dons iniciais em regras/resumo.md e na p. 100-101; "
                  "regras em regras/livro.txt)")
CRIACAO_CRONICA = "cidade, época, caern, seita e tom"
CRIACAO_LIVRE = "QUALQUER raça, augúrio, tribo, Dom de Nível Um permitido ou Antecedente"

# textos da página (interface.html: %%CHAVE%%)
TEXTOS = {
    "MESA": MESA,
    "TITULO": TITULO,
    "COR_TEMA": "#10130f",
    "FONTES": "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap",
    "OPC1_DICA": "Se a ação pedir um teste, você gasta 1 ponto de Força de Vontade: +1 sucesso garantido (p. 128). "
                 "Não vale em testes de dano nem com Dons. Assim o Narrador não precisa perguntar.",
    "OPC1_ROTULO": "⚡ Gasto Força de Vontade",
    "OPC1_CURTO": "⚡ FdV",
    "OPC1_TITULO": "gasta Força de Vontade se rolar",
    "OPC1_ICONE": "⚡",
    "OPC2_DICA": "Se a ação pedir um teste e uma especialização da sua ficha servir, os 10 rolam de novo (p. 108).",
    "OPC2_ROTULO": "🎯 Minha especialização vale",
    "OPC2_CURTO": "🎯 especialização",
    "OPC2_TITULO": "especialização vale",
    "OPC2_ICONE": "🎯",
    "OPC2_LONGO": "aqui",
    "ESCOLHA_LIVRE": "qualquer raça, augúrio ou tribo",
    "ESCOLHA_LIVRE_LONGA": "qualquer raça, augúrio ou tribo do livro vale",
    "ETAPAS_CRIACAO": "conceito, raça, augúrio, tribo, Atributos, Habilidades, Dons…",
    "EXEMPLO_IDEIA": "Ex.: uma bióloga que mudou pela primeira vez numa noite de lua cheia; quero ser Fianna; um lobo que nunca viu uma cidade…",
    "ILUSTRA_CLIMA": "no clima dos livros de Lobisomem dos anos 90",
    "DUVIDA_EXEMPLO": "o que faz um Dom, como funciona o frenesi, quanto custa subir algo com experiência",
    "FIM_PERSONAGEM": FIM_PERSONAGEM,
}


# ================================================================ leitura da ficha (personagens/*.md)

def numero(txt):
    m = re.match(r"\s*(\d+)", txt or "")
    return int(m.group(1)) if m else None


def linhas_tabela(bloco):
    linhas = []
    for l in bloco.splitlines():
        l = l.strip()
        if not l.startswith("|"):
            continue
        celulas = [c.strip() for c in l.strip("|").split("|")]
        if all(re.fullmatch(r":?-{2,}:?", c) or c == "" for c in celulas):
            continue
        linhas.append(celulas)
    return linhas


def tabela_em_pares(bloco):
    """Tabela | nome | valor | nome | valor | ... -> grupos [{grupo, itens:[{nome, valor, nota}]}]."""
    linhas = linhas_tabela(bloco)
    if not linhas:
        return []
    cab = linhas[0]
    grupos = [{"grupo": cab[i], "itens": []} for i in range(0, len(cab), 2)]
    for l in linhas[1:]:
        for g, i in enumerate(range(0, len(l) - 1, 2)):
            if g < len(grupos) and l[i]:
                v = l[i + 1]
                nota = re.sub(r"^\s*\d+\s*", "", v).strip(" ()")
                grupos[g]["itens"].append({"nome": l[i], "valor": numero(v) or 0, "nota": nota})
    return grupos


GRUPOS_FICHA = {
    "Físicos": ["Força", "Destreza", "Vigor"],
    "Sociais": ["Carisma", "Manipulação", "Aparência"],
    "Mentais": ["Percepção", "Inteligência", "Raciocínio"],
    "Talentos": ["Prontidão", "Esportes", "Briga", "Esquiva", "Empatia", "Expressão", "Intimidação",
                 "Instinto Primitivo", "Manha", "Lábia"],
    "Perícias": ["Empatia c/ Animais", "Ofícios", "Condução", "Etiqueta", "Armas de Fogo", "Liderança",
                 "Armas Brancas", "Performance", "Furtividade", "Sobrevivência"],
    "Conhecimentos": ["Computador", "Enigmas", "Investigação", "Direito", "Linguística", "Medicina",
                      "Ocultismo", "Política", "Rituais", "Ciência"],
}
VITALIDADE_PADRAO = [("Escoriado", "0"), ("Machucado", "-1"), ("Ferido", "-1"), ("Ferido gravemente", "-2"),
                     ("Espancado", "-2"), ("Aleijado", "-5"), ("Incapacitado", "—")]

# Formas (p. 203-205; ficha p. 312): ajustes de Atributos e dificuldade para sair delas
FORMAS = [
    ("Hominídea", {}, 6),
    ("Glabro", {"Força": 2, "Vigor": 2, "Manipulação": -1, "Aparência": -1}, 7),
    ("Crinos", {"Força": 4, "Destreza": 1, "Vigor": 3, "Manipulação": -3, "Aparência": "0"}, 6),
    ("Hispo", {"Força": 3, "Destreza": 2, "Vigor": 3, "Manipulação": -3}, 7),
    ("Lupina", {"Força": 1, "Destreza": 2, "Vigor": 2, "Manipulação": -3}, 6),
]


def grupos_em_lista(bloco):
    """Formato de lista: "- Físicos (3): Força 1 · Destreza 2 · Vigor 3".
    Completa com zero as Características que a linha não cita (a lista só traz as que têm pontos)."""
    grupos = []
    for l in bloco.splitlines():
        m = re.match(r"\s*-\s*([^:(]+?)\s*(?:\([^)]*\))?\s*:\s*(.*)$", l)
        if not m:
            continue
        nome_g, itens = m.group(1).strip(), {}
        for parte in re.split(r"\s*[·;,]\s*", m.group(2)):
            mi = re.match(r"(.+?)\s+(\d+)\s*(?:\((.*)\))?$", parte.strip())
            if mi:
                itens[mi.group(1).strip()] = (int(mi.group(2)), (mi.group(3) or "").strip())
        ordem = GRUPOS_FICHA.get(nome_g, [])
        nomes = ordem + [n for n in itens if n not in ordem]
        grupos.append({"grupo": nome_g, "itens": [{"nome": n, "valor": itens.get(n, (0, ""))[0],
                                                   "nota": itens.get(n, (0, ""))[1]} for n in nomes]})
    return grupos


def ler_vitalidade(bloco):
    """Tabela | Nível | Penalidade | Dano | ou a linha "Escoriado [ ] · Machucado -1 [/] · ...".
    Marcas: / contusão, X letal, * agravado."""
    vit = []
    for l in linhas_tabela(bloco)[1:]:
        if len(l) >= 3:
            vit.append({"nivel": l[0], "pen": l[1], "dano": l[2].strip("[] ")})
    if vit:
        return vit
    for nivel, pen, marca in re.findall(r"([A-Za-zÀ-ú][A-Za-zÀ-ú ]*?)\s*(-\d+|—)?\s*\[([^\]]*)\]", bloco):
        padrao = dict(VITALIDADE_PADRAO).get(nivel.strip(), "0")
        vit.append({"nivel": nivel.strip(), "pen": pen or padrao, "dano": marca.strip()})
    return vit


def separar(md):
    """(topo, {título da seção: corpo}) de uma ficha em Markdown."""
    secoes = {}
    partes = re.split(r"^## +", md, flags=re.M)
    for p in partes[1:]:
        titulo, _, corpo = p.partition("\n")
        secoes[titulo.strip()] = corpo
    return partes[0], secoes


def cabecalho(topo):
    """As linhas "- Chave: valor   - Chave: valor" do topo da ficha, em pares [chave, valor]."""
    cab = []
    for l in topo.splitlines():
        if l.startswith("- "):
            for item in re.split(r"\s{2,}-\s+|\s+-\s+(?=[A-ZÀ-Ú][^:]{0,25}:)", l[2:]):
                k, _, v = item.partition(":")
                if k.strip():
                    cab.append([k.strip(), v.strip()])
    return cab


def perm_atual(trac, nome):
    """"Fúria permanente: 3   atual: 2" -> {"perm": 3, "atual": 2} (atual vazio = igual ao permanente)."""
    m = re.search(rf"{nome}\s+permanente:\s*(\d+)(?:[^\n]*?atual:\s*(\d+))?", trac, re.I)
    if not m:
        return None
    perm = int(m.group(1))
    return {"perm": perm, "atual": int(m.group(2)) if m.group(2) else perm}


def ler_renome(bloco):
    """| Renome | Permanente | Temporário | -> [{nome, perm, temp}] (ou a linha "Glória 2 (temp. 3) · ...")."""
    ren = []
    for l in linhas_tabela(bloco)[1:]:
        if len(l) >= 2 and l[0]:
            ren.append({"nome": l[0], "perm": numero(l[1]) or 0, "temp": (numero(l[2]) or 0) if len(l) > 2 else 0})
    if ren:
        return ren
    for nome, perm, temp in re.findall(r"(Glória|Honra|Sabedoria)\s+(\d+)(?:\s*\(temp[^\d]*(\d+)\))?", bloco):
        ren.append({"nome": nome, "perm": int(perm), "temp": int(temp or 0)})
    return ren


def ler_formas(bloco):
    """| Forma | Ajustes | Dif. | -> [{nome, ajustes, dif}]."""
    formas = []
    for l in linhas_tabela(bloco)[1:]:
        if len(l) >= 2 and l[0]:
            formas.append({"nome": l[0], "ajustes": l[1], "dif": l[2] if len(l) > 2 else ""})
    return formas


def ler_ficha(md, arquivo=""):
    """Ficha em Markdown -> dados para o painel (sistema.js desenha). Sempre com "nome" e "cabecalho"."""
    topo, secoes = separar(md)

    def secao(prefixo):
        for t, c in secoes.items():
            if t.lower().startswith(prefixo.lower()):
                return c
        return ""

    nome = re.search(r"^#\s*(?:Ficha\s*[—-]\s*)?(.+)$", topo, re.M)
    trac = secao("Traços")
    forma = re.search(r"Forma atual:\s*([^\n]*)", trac)
    lua = re.search(r"Fase da lua:\s*([^\n]*)", trac)

    vant = []
    for l in secao("Vantagens").splitlines():
        if l.startswith("- "):
            m = re.match(r"([^:(]+)(\([^)]*\))?\s*:\s*(.*)", l[2:])   # dois-pontos fora dos parênteses
            if m:
                vant.append([m.group(1).strip(), m.group(3).strip()])

    xp = secao("Experiência")
    total = re.search(r"Total ganho:\s*(\d+)", xp)
    disp = re.search(r"Disponível:\s*(\d+)", xp)

    hab = secao("Habilidades")
    esp = re.search(r"Especializações[^:]*:\s*(.*)", hab)

    extras = {}
    for t in ("Qualidades", "Cicatrizes", "Notas"):
        c = secao(t).strip()
        if c:
            extras[t] = c

    return {
        "arquivo": arquivo,
        "nome": nome.group(1).strip() if nome else arquivo.rsplit(".", 1)[0],
        "cabecalho": cabecalho(topo),
        "atributos": tabela_em_pares(secao("Atributos")) or grupos_em_lista(secao("Atributos")),
        "habilidades": tabela_em_pares(hab) or grupos_em_lista(hab),
        "especializacoes": esp.group(1).strip() if esp else "",
        "vantagens": vant,
        "renome": ler_renome(secao("Renome")),
        "furia": perm_atual(trac, "Fúria"),
        "gnose": perm_atual(trac, "Gnose"),
        "fdv": perm_atual(trac, "Força de Vontade"),
        "forma": (forma.group(1).strip() if forma else "") or "Hominídea",
        "lua": lua.group(1).strip() if lua else "",
        "formas": ler_formas(secao("Formas")),
        "vitalidade": ler_vitalidade(secao("Vitalidade")),
        "xp": {"total": int(total.group(1)) if total else 0, "disp": int(disp.group(1)) if disp else 0},
        "extras": extras,
    }


# ------------------------------------------------ upar pela árvore (evoluir.py): gastar experiência (p. 180-182)
# Regras: no máximo +1 por Característica por história; um Dom pede Posto igual ao nível dele e quem ensine; uma
# Habilidade que o personagem não tem também. O Narrador libera com evoluir.py mestre "Personagem" "Nome do Dom"
# (quem aprende de outro Garou, e não de um espírito, paga 1 a mais: "Nome do Dom (lobisomem)", p. 133).

EVOLUIR_MODO = "livre"
EVOLUIR_SECOES = ("Atributos", "Habilidades", "Vantagens", "Traços", "Experiência")      # só elas mudam
GRUPOS = {"Raça": ("homid", "metis", "lupus"), "Augúrio": ("ragabash", "theurge", "philodox", "galliard", "ahroun"),
          "Tribo": ("asfalto", "fenris", "fianna", "filhos", "furias", "garras", "peregrinos", "presas", "roedores", "senhores", "uktena", "wendigo")}


def grupos_da_ficha(f, dados):
    """{"Raça": id, "Augúrio": id, "Tribo": id} ("" = a ficha não diz)."""
    cab = dict(f["cabecalho"])
    return {g: next((i for i in ids if ficha_md.norm(cab.get(g, "")) and re.search(dados["grupos"][i][1], ficha_md.norm(cab[g]))), "")
            for g, ids in GRUPOS.items()}


def dons_da_ficha(f, dados):
    por = {ficha_md.norm(n): n for n in dados["dons"]}
    linha = next((v for k, v in f["vantagens"] if k.startswith("Dons")), "")
    return {por[ficha_md.norm(n)] for n in re.split(r"[·;,]", re.sub(r"\([^)]*\)", "", linha)) if ficha_md.norm(n) in por}


def evoluir(md, escolhas, extras, ctx):
    """Aplica as compras na ordem. Devolve (ficha nova, resumo, o que conta para o limite da história)."""
    dados, mestres = ctx["dados"], {ficha_md.norm(m) for m in ctx["mestres"]}
    feitos, resumo, hoje = dict(ctx["feitos"]), [], time.strftime("%d/%m/%Y")
    novos = []
    if not escolhas:
        raise ValueError("Nada foi escolhido.")
    for e in escolhas:
        chave = str(e.get("k") or "")
        tipo, _, nome = chave.partition("|")
        f = ler_ficha(md)
        if feitos.get(chave):
            raise ValueError(f"{nome} já subiu nesta história: só um ponto por história em cada Característica (p. 181).")
        if tipo == "d":
            if nome not in dados["dons"]:
                raise ValueError("Dom desconhecido.")
            if nome in dons_da_ficha(f, dados):
                raise ValueError(f"Você já tem o Dom {nome}.")
            grupos = grupos_da_ficha(f, dados)
            if not all(grupos.values()):
                raise ValueError("A ficha está sem raça, augúrio ou tribo: peça ao Narrador para completar.")
            niveis = {g: next((n for n, l in enumerate(ls, 1) if nome in l), 0) for g, ls in dados["listas"].items()}
            meus = [niveis[g] for g in grupos.values() if niveis[g]]
            nivel = min(meus or [n for n in niveis.values() if n])
            posto = re.search(r"\d", dict(f["cabecalho"]).get("Posto", ""))
            posto = int(posto.group(0)) if posto else 1
            if posto < nivel:
                raise ValueError(f"{nome} é de nível {nivel}: precisa do Posto {nivel}, e você é Posto {posto} (p. 132).")
            espirito, garou = ficha_md.norm(nome) in mestres, ficha_md.norm(nome) + " lobisomem" in mestres
            if not espirito and not garou:
                raise ValueError(f"{nome} precisa de quem ensine ({dados['dons'][nome][2]}). Procure isso na história; o Narrador libera.")
            custo = nivel * (3 if meus else 5) + (0 if espirito else 1)
            md = ficha_md.gastar(md, custo, f"Dom {nome} (-{custo})", hoje)
            md = ficha_md.incluir_na_lista(md, "Vantagens", "Dons", nome)
            feitos[chave] = 1
            novos.append(chave)
            resumo.append(f"Dom {nome} por {custo} de experiência")
            continue
        novidade = False
        if tipo in ("a", "h"):
            grupos = f["atributos"] if tipo == "a" else f["habilidades"]
            achado = [(g["grupo"], i["valor"]) for g in grupos for i in g["itens"] if i["nome"] == nome]
            if len(achado) != 1:
                raise ValueError(f"Não achei {nome or 'isso'} na ficha.")
            grupo, de = achado[0]
            maximo = 5
            if tipo == "a" and not de:
                raise ValueError(f"{nome} não sobe com experiência neste personagem.")
            custo, novidade = (de * 4, False) if tipo == "a" else (de * 2 if de else 3, not de)
        elif tipo == "t" and nome in TRACOS_XP:
            de = (f[TRACOS_XP[nome][0]] or {}).get("perm")
            if not de:
                raise ValueError(f"Não achei {nome} na ficha.")
            maximo, custo = 10, de * TRACOS_XP[nome][1]
        else:
            raise ValueError("Escolha desconhecida.")
        if de >= maximo:
            raise ValueError(f"{nome} já está no máximo.")
        if novidade and ficha_md.norm(nome) not in mestres:
            raise ValueError(f"{nome} é novidade para o personagem: precisa de quem ensine ou de treino (p. 182). "
                             "Procure isso na história; o Narrador libera.")
        md = ficha_md.gastar(md, custo, f"{nome} {de} para {de + 1} (-{custo})", hoje)
        if tipo == "t":
            md = ficha_md.trocar(md, ficha_md.secao(md, "Traços"), rf"{nome} permanente:[ \t]*(\d+)", de + 1, nome)
        else:
            titulo = "Atributos" if tipo == "a" else "Habilidades"
            try:
                md = ficha_md.subir_caracteristica(md, titulo, nome, de, de + 1)
            except ValueError:
                if tipo != "h" or de:
                    raise
                md = ficha_md.incluir_na_lista(md, titulo, grupo, f"{nome} 1")      # a lista não mostra as zeradas
        feitos[chave] = 1
        novos.append(chave)
        resumo.append(f"{nome} {de + 1}" + (" (nível 4: escolha uma Especialização com o Narrador)" if de == 3 and tipo in "ah" else "")
                      + f" por {custo} de experiência")
    return md, resumo, novos


TRACOS_XP = {"Fúria": ("furia", 1), "Gnose": ("gnose", 2), "Força de Vontade": ("fdv", 1)}


def estado_ferimento(ficha):
    """Como o personagem está, em poucas palavras, para o painel de combate ("" se a ficha não diz)."""
    vit = (ficha or {}).get("vitalidade")
    if not vit:
        return ""
    forma = (ficha.get("forma") or "").split("(")[0].strip()
    forma = f" · {forma}" if forma and forma.lower() not in ("hominídea", "hominideo", "hominídeo") else ""
    marcados = [v for v in vit if (v.get("dano") or "").strip()]
    if not marcados:
        return "ileso" + forma
    v = marcados[-1]
    pen = (v.get("pen") or "").strip()
    return v["nivel"] + (f" {pen}" if pen and pen not in ("0", "—") else "") + forma
