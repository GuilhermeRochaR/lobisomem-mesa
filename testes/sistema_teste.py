#!/usr/bin/env python3
"""
A parte dos testes automáticos que é própria do SISTEMA DE JOGO (Lobisomem: O Apocalipse 3ª ed.):
a ficha inventada dos jogadores de teste, as regras dos dados e as rolagens que o Narrador falso faz.
O resto (testes/rodar_testes.py e testes/narrador_falso.py) é igual nas três mesas.
"""

FICHA = """# Ficha — {nome}

- Jogador: {jogador}            - Crônica: Teste
- Raça: Hominídeo           - Augúrio: Ahroun              - Tribo: Fianna
- Matilha: Teste            - Totem da Matilha: Corvo      - Conceito: teste
- Seita: Teste              - Posto: 1 (Cliath)

## Atributos (7/5/3; 1 grátis em cada)
| Físicos | | Sociais | | Mentais | |
|---|---|---|---|---|---|
| Força | 3 | Carisma | 2 | Percepção | 3 |
| Destreza | 3 | Manipulação | 2 | Inteligência | 2 |
| Vigor | 3 | Aparência | 2 | Raciocínio | 3 |

## Habilidades (13/9/5; máx. 3 na criação)
| Talentos | | Perícias | | Conhecimentos | |
|---|---|---|---|---|---|
| Prontidão | 2 | Furtividade | 3 | Enigmas | 1 |
| Briga | 3 | Sobrevivência | 2 | Rituais | 1 |
| Instinto Primitivo | 2 | Armas Brancas | 1 | Ocultismo | 1 |

Especializações (Características 4+):

## Vantagens
- Antecedentes (5): Parentes 2 · Totem 3
- Dons (3 de Nível Um: raça, augúrio, tribo): Persuasão · Garras Afiadas · Resistência a Toxinas
- Rituais:
- Fetiches:

## Renome
| Renome | Permanente | Temporário |
|---|---|---|
| Glória | 2 | 3 |
| Honra | 1 | 0 |
| Sabedoria | 0 | 0 |

## Traços
- Fúria permanente: 5   atual: {furia}
- Gnose permanente: 1   atual: 1
- Força de Vontade permanente: 3   atual: 3
- Forma atual: {forma}
- Fase da lua: Gibosa

## Formas (p. 203-205, ficha p. 312)
| Forma | Ajustes | Dif. |
|---|---|---|
| Hominídea | nenhum | 6 |
| Glabro | For +2, Vig +2, Man -1, Apa -1 | 7 |
| Crinos | For +4, Des +1, Vig +3, Man -3, Apa 0; Delírio | 6 |
| Hispo | For +3, Des +2, Vig +3, Man -3 | 7 |
| Lupina | For +1, Des +2, Vig +2, Man -3 | 6 |

## Vitalidade (/ contusão, X letal, * agravado)
| Nível | Penalidade | Dano |
|---|---|---|
| Escoriado | 0 | [{d1}] |
| Machucado | -1 | [{d2}] |
| Ferido | -1 | [{d3}] |
| Ferido gravemente | -2 | [ ] |
| Espancado | -2 | [ ] |
| Aleijado | -5 | [ ] |
| Incapacitado | — | [ ] |

## Experiência
- Total ganho: 0   Disponível: 0
"""

# como o painel de combate mostra um personagem com a ficha "ferida" (ficha(..., ferida=True)): em Crinos
FERIDA_NO_COMBATE = "Ferido -1 · Crinos"

# rolagem de jogador que o Narrador falso faz no modo grupo (comando depois de "python ")
ROLAGEM_DO_JOGADOR = 'ferramentas/rolar.py teste 5 6 --jogador "Bia" --motivo "Percepção+Prontidão"'

# rolagens de exemplo: cada uma tem de virar um cartão de dados na interface (sistema.js: lerRolagens)
ROLAGENS_EXEMPLO = [
    ["teste", "4", "6", "--jogador", "Bia", "--motivo", "teste"],
    ["teste", "6", "7", "--esp", "--fdv"],
    ["furia", "8", "4", "--motivo", "provocação na lua cheia"],
    ["furia", "2", "8"],
    ["dano", "3"],
    ["absorcao", "2", "--dif", "8"],
    ["iniciativa", "6"],
    ["d10", "3"],
]
# o que a primeira rolagem de exemplo escreve (confere que o rolar.py funciona)
SAIDA_ROLAGEM = "TESTE 4 dados"


def ficha(nome, jogador="", ferida=False):
    """ferida=True: três níveis de dano (contusão, letal, agravado), em Crinos e com Fúria acima da FdV."""
    return FICHA.format(nome=nome, jogador=jogador, d1="/" if ferida else " ", d2="X" if ferida else " ",
                        d3="*" if ferida else " ", furia=5 if ferida else 2, forma="Crinos" if ferida else "Hominídea")


def testes_dados(rolar, check, secao):
    """As regras dos dados, com dados combinados (sem sorte)."""
    secao("Dados (regras da p. 172-173, 108, 190-191, 205-206)")

    def com_dados(sequencias, f):
        """Roda f() com dados combinados: cada chamada de d10 devolve a próxima sequência da lista."""
        filas = [list(s) for s in sequencias]
        original = rolar.d10
        rolar.d10 = lambda n: filas.pop(0)
        try:
            return f()
        finally:
            rolar.d10 = original
    r = com_dados([[10, 8, 6, 9, 1]], lambda: rolar.teste(5, 6)[1])
    check(r == "SUCESSO: 3 (total)", "cada 1 cancela um sucesso", r)
    r = com_dados([[1, 3, 4]], lambda: rolar.teste(3, 6)[1])
    check(r == "FALHA CRÍTICA", "nenhum sucesso + um 1 = falha crítica", r)
    r = com_dados([[7, 1, 2]], lambda: rolar.teste(3, 6)[1])
    check(r == "FALHA", "sucessos cancelados pelos 1 = falha simples, não crítica", r)
    r = com_dados([[1, 3, 4]], lambda: rolar.teste(3, 6, fdv=True)[1])
    check(r.startswith("SUCESSO: 1"), "Força de Vontade: 1 sucesso que o 1 não cancela, sem falha crítica", r)
    r = com_dados([[10, 2], [10], [7]], lambda: rolar.teste(2, 6, especializacao=True)[1])
    check(r == "SUCESSO: 3 (total)", "especialização: cada 10 rola de novo, enquanto sair 10", r)
    r = com_dados([[10, 7], [1]], lambda: rolar.teste(2, 6, especializacao=True)[1])
    check(r == "SUCESSO: 2 (moderado)", "especialização: o 1 de um dado extra não cancela nada (p. 108)", r)
    r = com_dados([[5]], lambda: rolar.sem_falha_critica(0, "Dano", minimo_1=True)[0])
    check("Dados: [5]" in r, "dano nunca tem menos de 1 dado", r)
    r = com_dados([[7, 8, 9]], lambda: rolar.sem_falha_critica(3, "Absorvido", dif=8)[1])
    check(r == "Absorvido: 2", "absorção com dificuldade própria (fogo e casos especiais)", r)
    r = com_dados([[4, 5, 6, 7, 2]], lambda: rolar.teste_furia(5, 4)[1])
    check("FRENESI" in r and "WYRM" not in r, "teste de Fúria: 4 sucessos = frenesi (p. 190)", r)
    r = com_dados([[4, 5, 6, 7, 1]], lambda: rolar.teste_furia(5, 4)[1])
    check("sem frenesi" in r, "teste de Fúria: o 1 cancela um sucesso antes de contar (regra da casa)", r)
    r = com_dados([[4, 5, 6, 7, 8, 9]], lambda: rolar.teste_furia(6, 4)[1])
    check("WYRM" in r, "teste de Fúria: 6+ sucessos = frenesi sob a Influência da Wyrm (p. 191)", r)
    check(rolar.teste(0, 6)[1] == "0 dados", "parada zero: a ação não pode ser tentada")
    try:
        rolar.teste(3, 11)
        check(False, "dificuldade acima de 10 é recusada")
    except SystemExit:
        check(True, "dificuldade acima de 10 é recusada")
    contagem = sum(1 for _ in range(4000) if rolar.d10(1)[0] == 10)
    check(250 < contagem < 560, f"dado honesto: ~10% de 10 em 4000 rolagens ({contagem})")


def _ficha_upar(raca, augurio, tribo, posto, xp, dons, furia=3, tabela=True, qtd="(3 de Nível Um: raça, augúrio, tribo)"):
    if tabela:
        at = ("## Atributos (7/5/3; 1 grátis em cada)\n| Físicos | | Sociais | | Mentais | |\n|---|---|---|---|---|---|\n"
              "| Força | 1 | Carisma | 5 | Percepção | 3 |\n| Destreza | 4 | Manipulação | 2 | Inteligência | 2 |\n| Vigor | 3 | Aparência | 2 | Raciocínio | 4 |\n\n"
              "## Habilidades (13/9/5; máx. 3 na criação)\n| Talentos | | Perícias | | Conhecimentos | |\n|---|---|---|---|---|---|\n"
              "| Prontidão | 3 | Empatia c/ Animais | 0 | Computador | 0 |\n| Briga | 2 | Furtividade | 0 | Enigmas | 1 |\n"
              "| Lábia | 5 | Armas de Fogo | 4 | Rituais | 0 |\n\nEspecializações (Características 4+): Destreza (Reflexos)\n\n")
    else:
        at = ("## Atributos\n- Físicos (3): Força 1 · Destreza 2 · Vigor 3\n- Sociais (5): Carisma 5 · Manipulação 2 · Aparência 1\n"
              "- Mentais (7): Percepção 4 · Inteligência 2 · Raciocínio 4\n\n## Habilidades\n- Talentos (13): Prontidão 3 · Esquiva 4\n"
              "- Perícias (9): nenhuma\n- Conhecimentos (5): Enigmas 2\n\nEspecializações: Esquiva (Pular 4 metros)\n\n")
    return (f"# Ficha — Teste Longo\n\n- Jogador: Bia            - Crônica: Teste\n- Raça: {raca}   - Augúrio: {augurio}   - Tribo: {tribo}\n"
            f"- Matilha: Teste            - Totem da Matilha: Corvo\n- Seita: Teste              - Posto: {posto}\n\n{at}"
            f"## Vantagens\n- Antecedentes (5): Parentes 2 · Totem 3\n- Dons {qtd}: {dons}\n- Rituais:\n- Fetiches:\n\n"
            "## Renome\n| Renome | Permanente | Temporário |\n|---|---|---|\n| Glória | 2 | 3 |\n| Honra | 1 | 0 |\n| Sabedoria | 0 | 0 |\n\n"
            f"## Traços\n- Fúria permanente: {furia}   atual: 2\n- Gnose permanente: 4   atual: 1\n- Força de Vontade permanente: 3   atual: 2\n- Forma atual: Hominídea\n\n"
            f"## Experiência\n- Total ganho: {xp + 7}   Disponível: {xp}\n- Sessão 1: +2 (Disponível: 2 na hora)\n- Histórico de gastos:\n\n"
            "## Notas\nForça 1, Dons: Fitar, Fúria permanente: 9 e Disponível: 99 citados aqui não são a ficha.\n")


# fichas inventadas (raças, augúrios, tribos e Postos diferentes) e o que o Narrador liberou aprender
FICHAS_UPAR = [
    (_ficha_upar("Impuro", "Galliard", "Garras Vermelhas", "1 (Cliath)", 60, "Raiva Primordial · Comunicação com Animais · O Lobo Bate à Porta · Comunicação Telepática (bônus)"),
     ["Sentir a Wyrm", "chamado da wyld", "Fitar", "Garras Afiadas (lobisomem)", "Rituais"]),
    (_ficha_upar("Hominídea", "Ragabash", "Roedor de Ossos", "3 (Adren)", 90, "Persuasão · Abrir Objetos · Grude", 1),
     ["Fitar", "Gremlins", "Harmonia", "Infestar", "Remodelar Objeto (lobisomem)", "Garras de Prata", "Computador", "Bênção de Luna"]),
    (_ficha_upar("Lupina", "Ahroun", "Cria de Fenris", "5 (Ancião)", 200, "Sentidos Aguçados, Garras Afiadas, Semblante de Fenris", 9, False),
     ["Mordida de Fenris", "Garras de Prata", "Dom dos Elementos", "Vontade Inabalável", "Furtividade", "Loucura", "Atiçando a Fornalha da Fúria"]),
    (_ficha_upar("Hominídeo", "Theurge", "Uktena", "", 12, "nenhum", 2, True, "(3)"), ["Nome do Espírito", "Mortalha", "Sentir Magia", "Toque da Mãe"]),
    (_ficha_upar("", "", "", "2 (Fostern)", 40, "", 4), ["Fitar", "Briga"])]

PEDIDO_UPAR = {"md": _ficha_upar("Impuro", "Galliard", "Garras Vermelhas", "1 (Cliath)", 60, "Raiva Primordial · Comunicação com Animais")
               .replace("Teste Longo", "Teste Upar").replace("Jogador: Bia", "Jogador:"),
               "mestres": [("Teste", "Chamado da Wyld")], "pedido": {"escolhas": [{"k": "d|Chamado da Wyld"}, {"k": "t|Fúria"}, {"k": "a|Vigor"}], "extras": {}},
               "espera": ["Comunicação com Animais · Chamado da Wyld", "Fúria permanente: 4   atual: 2", "| Vigor | 4 |", "Disponível: 42", "- Gasto ("]}


def dar_recurso(md, rnd):
    import re
    return re.sub(r"(Total ganho: \d+   Disponível: )(\d+)", lambda m: m.group(1) + str(int(m.group(2)) + rnd.randint(3, 25)), md, count=1)


def conferir_upado(md, sistema):
    """Depois de cada passo, a ficha continua dentro das regras."""
    f, p = sistema.ler_ficha(md), []
    if any(not 0 <= i["valor"] <= 5 for k in ("atributos", "habilidades") for g in f[k] for i in g["itens"]):
        p.append("Característica fora de 0-5")
    if f["xp"]["disp"] < 0 or any(not 1 <= f[k]["perm"] <= 10 for k in ("furia", "gnose", "fdv")) or [f[k]["atual"] for k in ("furia", "gnose", "fdv")] != [2, 1, 2]:
        p.append(f"traços {f['xp']} {f['furia']} {f['gnose']} {f['fdv']}")
    if "Fúria permanente: 9 e Disponível: 99 citados" not in md or "Parentes 2 · Totem 3" not in md or "| Glória | 2 | 3 |" not in md:
        p.append("mexeu no texto solto")
    dons = [d.strip() for d in dict(f["vantagens"]).get("Dons", "").split("·") if d.strip()]
    if len(set(dons)) != len(dons):
        p.append(f"Dom repetido: {dons}")
    return p


def conferir_upar(sistema, dados, check):
    """Os números do livro (p. 132-133 e 180-182), um por um."""
    import pathlib
    import re

    def fazer(k, i=0, mestres=(), feitos=None, md=None):
        md = md or FICHAS_UPAR[i][0]
        try:
            novo, _, _ = sistema.evoluir(md, [{"k": k}], {}, {"mestres": list(mestres), "feitos": feitos or {}, "dados": dados})
            return sistema.ler_ficha(md)["xp"]["disp"] - sistema.ler_ficha(novo)["xp"]["disp"], novo
        except ValueError as e:
            return str(e), md
    casos = {"a|Vigor": 12, "a|Força": 4, "h|Prontidão": 6, "h|Armas de Fogo": 8, "t|Fúria": 3, "t|Gnose": 8, "t|Força de Vontade": 3}
    r = {k: fazer(k)[0] for k in casos}
    check(r == casos, "cada compra custa o que o livro manda", {k: (r[k], casos[k]) for k in casos if r[k] != casos[k]})
    check(fazer("d|Sentir a Wyrm", mestres=["Sentir a Wyrm"])[0] == 3 and fazer("d|Fitar", 1, ["fitar"])[0] == 6, "Dom da sua raça, augúrio ou tribo: nível × 3")
    check(fazer("d|Garras Afiadas", mestres=["Garras Afiadas"])[0] == 5 and fazer("d|Garras de Prata", 1, ["Garras de Prata"])[0] == 15, "Dom de fora: nível × 5")
    check(fazer("d|Sentir a Wyrm", mestres=["Sentir a Wyrm (lobisomem)"])[0] == 4, "ensinado por outro Garou: 1 a mais (p. 133)")
    check("ensine" in str(fazer("d|Sentir a Wyrm")[0]) and "ensine" in str(fazer("h|Rituais")[0]) and fazer("h|Rituais", mestres=["rituais"])[0] == 3, "sem professor, nada de Dom nem de Habilidade nova")
    check("Posto 2" in str(fazer("d|Distrações", mestres=["Distrações"])[0]) and "Posto 4" in str(fazer("d|Bênção de Luna", 1, ["Bênção de Luna"])[0]), "Dom acima do Posto: recusado")
    check(fazer("d|Nome do Espírito", 3, ["Nome do Espírito"])[0] != 6 and
          fazer("d|Nome do Espírito", 3, ["Nome do Espírito"], md=FICHAS_UPAR[3][0].replace("- Posto: ", "- Posto: 2"))[0] == 6, "o nível do Dom é o da SUA lista (Theurge aprende antes)")
    check("já tem" in str(fazer("d|Raiva Primordial", mestres=["Raiva Primordial"])[0]) and "já tem" in str(fazer("d|Comunicação Telepática", mestres=["Comunicação Telepática"])[0]), "Dom não se compra duas vezes")
    check("história" in str(fazer("a|Força", feitos={"a|Força": 1})[0]), "um ponto por história em cada Característica")
    check("máximo" in str(fazer("a|Carisma")[0]) and "máximo" in str(fazer("h|Lábia")[0]), "ninguém passa de 5")
    check("sem raça" in str(fazer("d|Fitar", 4, ["Fitar"])[0]) and fazer("a|Força", 4)[0] == 4, "ficha incompleta: Dom espera, o resto não")
    check("Dons (3): Mortalha\n" in fazer("d|Mortalha", 3, ["Mortalha"])[1], "o primeiro Dom troca o \"nenhum\"")
    # a criação de ficha e a árvore falam dos mesmos Dons, com as mesmas palavras
    html = (pathlib.Path(__file__).resolve().parent.parent / "ferramentas" / "criar-ficha.html").read_text(encoding="utf-8")
    criar = {n: [int(p), t] for n, p, t in re.findall(r"^ '([^']+)':\['p\. (\d+)','([^']*)'\]", html, re.M)}
    check(len(criar) == 45 and all(dados["dons"].get(n, [])[:2] == v for n, v in criar.items()), "os Dons da criação são os mesmos da árvore", [n for n, v in criar.items() if dados["dons"].get(n, [])[:2] != v][:5])
    l1 = {m[0]: re.findall(r"'([^']+)'", m[1]) for m in re.findall(r"\{id:'(\w+)',n:.*?dons:\[([^\]]*)\]", html)}
    check(len(l1) == 20 and all(sorted(dados["listas"][i][0]) == sorted(v) for i, v in l1.items()), "as listas de nível 1 também", [i for i, v in l1.items() if sorted(dados["listas"][i][0]) != sorted(v)])


FICHAS_EVOLUCAO = [x[0] for x in FICHAS_UPAR[:3]]


def conferir_evolucao(d, check):
    nos = {n["nome"]: n for g in d[0]["ramos"] for r in g["ramos"] for n in r["nos"]}
    check(d[0]["eu"]["item"] == "garras" and [m["id"] for m in d[0]["eu"]["meus"]] == ["garras", "galliard", "metis"], "raça, augúrio e tribo saem da ficha", d[0]["eu"])
    check([m["id"] for m in d[1]["eu"]["meus"]] == ["roedores", "ragabash", "homid"] and [m["id"] for m in d[2]["eu"]["meus"]] == ["fenris", "ahroun", "lupus"], "no feminino e no singular também")
    check(nos["O Lobo Bate à Porta"]["estado"] == "tem" and nos["Mente Animal"]["custo"] == "6 XP" and "Posto 2" in nos["Mente Animal"]["requisito"] and nos["Posto 1"]["estado"] == "tem"
          and nos["Posto 2"]["estado"] == "falta", "o que já tem, o que falta e o Posto", nos.get("Mente Animal"))
    check(d[2]["eu"]["dons"] == ["Garras Afiadas", "Semblante de Fenris", "Sentidos Aguçados"], "Dons separados por vírgula também são lidos")


# "- Situação: ..." que o Narrador escreve na ficha: as primeiras encerram o personagem, as outras não
SITUACOES_FIM = ["morto (sessão 3, prata)", "caído em batalha (sessão 6, contra a Wyrm)"]
SITUACOES_VIVO = ["ferido, no caern", "perdido na Umbra (sessão 4)"]


def testes_ficha(sistema, check):
    """A mesa lê da ficha os valores certos (é o que aparece no painel e no combate)."""
    f = sistema.ler_ficha(ficha("Teste Bia", "Bia", ferida=True), "teste-bia.md")
    cab = dict(f["cabecalho"])
    check(f["nome"] == "Teste Bia" and cab.get("Jogador") == "Bia" and cab.get("Raça") == "Hominídeo"
          and cab.get("Augúrio") == "Ahroun" and cab.get("Tribo") == "Fianna", "nome, raça, augúrio e tribo", cab)
    at = {i["nome"]: i["valor"] for g in f["atributos"] for i in g["itens"]}
    check(len(at) == 9 and at["Força"] == 3 and at["Manipulação"] == 2, "os 9 Atributos com os valores", at)
    hab = {i["nome"]: i["valor"] for g in f["habilidades"] for i in g["itens"]}
    check(hab.get("Instinto Primitivo") == 2 and hab.get("Rituais") == 1, "as Habilidades com os valores", hab)
    check(f["furia"] == {"perm": 5, "atual": 5} and f["gnose"] == {"perm": 1, "atual": 1}
          and f["fdv"] == {"perm": 3, "atual": 3}, "Fúria, Gnose e Força de Vontade", (f["furia"], f["gnose"], f["fdv"]))
    ren = {r["nome"]: (r["perm"], r["temp"]) for r in f["renome"]}
    check(ren == {"Glória": (2, 3), "Honra": (1, 0), "Sabedoria": (0, 0)}, "Renome permanente e temporário", ren)
    check(f["forma"] == "Crinos" and f["lua"] == "Gibosa" and len(f["formas"]) == 5,
          "forma atual, fase da lua e as 5 formas", (f["forma"], f["lua"], len(f["formas"])))
    check([v["dano"] for v in f["vitalidade"][:4]] == ["/", "X", "*", ""],
          "Vitalidade com contusão (/), letal (X) e agravado (*)", f["vitalidade"][:4])
    check(sistema.estado_ferimento(f) == FERIDA_NO_COMBATE, "o pior ferimento e a forma vão para o painel de combate",
          sistema.estado_ferimento(f))
    check(sistema.estado_ferimento(sistema.ler_ficha(ficha("Teste"), "t.md")) == "ileso", "sem dano, na Hominídea: ileso")


def conferir_ficha_criada(f):
    """Uma ficha sorteada no criar-ficha.html: devolve a lista do que está fora das regras de criação (p. 96-102)."""
    p = []
    at = [i for g in f["atributos"] for i in g["itens"]]
    if len(at) != 9 or any(not 1 <= i["valor"] <= 5 for i in at):
        p.append(f"Atributos {[(i['nome'], i['valor']) for i in at]}")
    hab = [i for g in f["habilidades"] for i in g["itens"]]
    if not hab or any(not 0 <= i["valor"] <= 5 for i in hab):
        p.append("Habilidades fora de 0-5")
    cab = dict(f["cabecalho"])
    p += [f"sem {k}" for k in ("Raça", "Augúrio", "Tribo") if not cab.get(k)]
    for k in ("furia", "gnose", "fdv"):
        if not 1 <= (f[k]["perm"] or 0) <= 10 or f[k]["atual"] != f[k]["perm"]:
            p.append(f"{k} {f[k]}")
    if len(f["renome"]) != 3 or any(not 0 <= r["perm"] <= 10 for r in f["renome"]):
        p.append(f"Renome {f['renome']}")
    if len(f["formas"]) != 5 or not f.get("forma"):
        p.append(f"Formas {f.get('forma')} {len(f['formas'])}")
    if len(f["vitalidade"]) != 7 or any(v["dano"] for v in f["vitalidade"]):
        p.append("Vitalidade: 7 níveis, sem dano")
    return p
