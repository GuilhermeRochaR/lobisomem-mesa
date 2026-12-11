/* Glossário da mesa: explicações que aparecem ao passar o mouse na ficha e nos termos da narração.
   Lobisomem: O Apocalipse, 3ª edição (edição brasileira). Textos curtos, com as palavras da mesa; páginas do livro. */

const GLOSSARIO = {
  // Atributos
  "Força": "Força física bruta. Soma no dano corpo a corpo (garras, mordida, armas brancas) e define quanto peso você ergue. Sobe nas formas de lobo e de guerra.",
  "Destreza": "Agilidade, coordenação e reflexos. Base dos ataques, da esquiva e da iniciativa (1d10 + Destreza + Raciocínio).",
  "Vigor": "Resistência e saúde. Absorve dano, regenera sob tensão (Vigor dif. 8) e muda de forma (Vigor + Instinto Primitivo).",
  "Carisma": "Capacidade de atrair e cativar.",
  "Manipulação": "Levar os outros a fazer o que você quer. Cai nas formas Glabro, Crinos, Hispo e Lupina.",
  "Aparência": "Beleza e primeira impressão. Vira 0 em Crinos.",
  "Percepção": "Notar detalhes, cheiros e perigos. Fica mais fácil nas formas de lobo (Hispo -1, Lupina -2 na dificuldade).",
  "Inteligência": "Memória, lógica e conhecimento.",
  "Raciocínio": "Pensar rápido. Soma na iniciativa (1d10 + Destreza + Raciocínio).",
  // Habilidades
  "Prontidão": "Estar atento ao redor.", "Esportes": "Correr, saltar, escalar, nadar, arremessar.",
  "Briga": "Luta desarmada: garras, mordidas, socos, engalfinhar (Destreza + Briga).",
  "Esquiva": "Desviar de golpes e tiros (Destreza + Esquiva).", "Empatia": "Entender emoções e perceber mentiras.",
  "Expressão": "Comunicar ideias pela fala, escrita ou arte.", "Intimidação": "Impor medo.",
  "Instinto Primitivo": "A Habilidade mais lobisomem: mudar de forma (Vigor + Instinto Primitivo), farejar, caçar e agir por instinto.",
  "Manha": "Vida de rua e submundo.", "Lábia": "Enganar, convencer e mentir.",
  "Empatia c/ Animais": "Entender e lidar com animais.", "Ofícios": "Trabalhos manuais e técnicos.",
  "Condução": "Dirigir veículos.", "Etiqueta": "Boas maneiras, entre humanos e na seita.",
  "Armas de Fogo": "Usar e cuidar de armas de fogo.", "Liderança": "Fazer os outros te seguirem.",
  "Armas Brancas": "Combate com facas, klaives e bastões (Destreza + Armas Brancas).",
  "Performance": "Cantar, tocar, dançar, contar histórias e uivar as sagas.", "Furtividade": "Mover-se sem ser visto nem ouvido.",
  "Sobrevivência": "Viver na natureza, achar abrigo, caçar, seguir rastros.",
  "Computador": "Usar e invadir sistemas.", "Enigmas": "Resolver charadas e mistérios; usado para recuperar Gnose (Raciocínio + Enigmas, p. 128).",
  "Investigação": "Achar pistas e ligar fatos.", "Direito": "Leis e processos.", "Linguística": "Outras línguas, humanas ou não.",
  "Medicina": "Anatomia e primeiros socorros.", "Ocultismo": "O sobrenatural: magia, vampiros, fantasmas, a Wyrm.",
  "Política": "Política humana e das seitas Garou.", "Rituais": "Conhecimento dos ritos Garou e de como conduzi-los (p. 155-167).",
  "Ciência": "Ciências exatas e naturais.",
  // Traços
  "Fúria": "A raiva sagrada (p. 125-126). Os círculos são a Fúria permanente; os quadrados, a que dá para gastar. "
    + "Gastar: ações extras no turno (até metade da permanente), mudar de forma na hora, ignorar atordoamento e dor. "
    + "Teste de Fúria com 4+ sucessos = frenesi. Fúria e Gnose não se usam no mesmo turno.",
  "Gnose": "A ligação espiritual com Gaia (p. 127-128). Ativa Dons e fetiches e leva à Umbra (teste contra a Película). "
    + "Prata carregada reduz a Gnose. Recupera meditando ou na Caçada Sagrada.",
  "Força de Vontade": "Determinação (p. 128-129). Gaste 1 por turno para +1 sucesso garantido (não vale em dano nem com Dons), "
    + "para evitar um frenesi ou resistir a um impulso do instinto. Volta toda ao fim de uma história.",
  "Renome": "Sua reputação entre os Garou (p. 124, 182-185): Glória, Honra e Sabedoria. Não se compra: vem dos feitos. "
    + "Com 10 pontos temporários numa categoria, o Ritual de Conquista transforma em 1 permanente.",
  "Glória": "Bravura, vitórias e feitos de guerra contra a Wyrm.",
  "Honra": "Dever, lealdade, palavra cumprida e respeito à Litania.",
  "Sabedoria": "Prudência, astúcia, mistério e o trato com os espíritos.",
  "Posto": "Sua posição na Nação Garou, pelo Renome permanente (tabela p. 185): 1 Cliath, 2 Fostern, 3 Adren, 4 Athro, 5 Ancião. "
    + "Os Dons exigem Posto igual ou maior que o nível. Posto alto ajuda a resistir ao frenesi (p. 125).",
  "Raça": "Como você nasceu: humano (Hominídeo), lobo (Lupino) ou filho de dois Garou (Impuro). Define a Gnose inicial e a forma natural.",
  "Augúrio": "A fase da lua em que você nasceu (p. 62-67). Define a Fúria, o Renome inicial e o seu papel na seita. Na lua do seu augúrio, o frenesi fica 1 ponto mais fácil e a Fúria volta toda.",
  "Tribo": "Sua família Garou (p. 68-91). Define a Força de Vontade, o totem, restrições de Antecedentes e Dons próprios.",
  "Dons": "Poderes ensinados por espíritos (p. 132-154). Exigem Posto igual ou maior que o nível do Dom. Na criação: um da raça, um do augúrio e um da tribo, todos de Nível Um.",
  "Rituais": "Ritos Garou: de passagem, de punição, de caern, místicos (p. 155-167).",
  "Fetiches": "Objetos com um espírito preso dentro, que têm poderes. Ativar: teste de Gnose ou gastar Gnose (p. 301-303).",
  "Antecedentes": "Recursos e relações fora da ficha (p. 120-124).",
  "Especializações": "Com 4+ numa Característica, uma área em que você brilha: cada 10 rola de novo e os 1s desses dados extras não cancelam nada (p. 108). Não vale em dano.",
  "Formas": "As cinco formas (p. 203-205): Hominídea, Glabro, Crinos, Hispo e Lupina. Mudar: Vigor + Instinto Primitivo, dificuldade da forma de partida, 1 sucesso por forma atravessada; ou 1 ponto de Fúria, na hora. Voltar à forma natural é automático.",
  "Experiência": "Pontos ganhos ao fim de cada sessão para melhorar a ficha (custos na p. 181).",
  "Vitalidade": "Os níveis de dano. Cada nível marcado dá a penalidade da linha mais baixa ferida. / = contusão, X = letal, * = agravado (garras, presas, prata, fogo).",
  "Penalidade atual": "Dados que você perde em todas as ações por causa dos ferimentos.",
  "Escoriado": "Arranhões e hematomas. Sem penalidade.", "Machucado": "Ferimentos leves. -1 dado nas ações.",
  "Ferido": "Ferimentos que atrapalham. -1 dado; corre só metade.", "Ferido gravemente": "Ferimentos sérios. -2 dados; anda, não corre.",
  "Espancado": "Muito ferido. -2 dados; manca.", "Aleijado": "Mal consegue se mexer. -5 dados; só se arrasta.",
  "Incapacitado": "Não pode agir. Abaixo disso, dano letal derruba na forma natural e dano agravado mata, salvo gastar Fúria para ficar de pé (p. 187).",
  // Cabeçalho e cena
  "Matilha": "O seu grupo de Garou, ligado por um totem. Agem juntos e dividem a glória e a culpa.",
  "Totem": "O espírito patrono da matilha (p. 293-299). Dá vantagens e pede respeito a uma proibição.",
  "Seita": "Os Garou que guardam um mesmo caern.",
  "Fase da lua": "Muda a dificuldade do frenesi (nova 8, crescente 7, meia-lua 6, gibosa 5, cheia 4; -1 na lua do seu augúrio ou em Crinos). No primeiro vislumbre da lua a cada noite, a Fúria volta: lua nova 1, quarto minguante 2, meia-lua ou quarto crescente 3, lua cheia 4; a lua do seu augúrio enche tudo (p. 126).",
  "Frenesi": "A Besta toma o controle (p. 190-191). Teste de Fúria com a dificuldade da lua: 4+ sucessos = frenesi (1 Força de Vontade na hora evita, mas o turno acaba); 6+ = sob a Influência da Wyrm, sem volta. No frenesi: só garras, mordidas ou fuga; nada de Dons.",
  "Besta interior": "Cada ponto de Fúria acima da sua Força de Vontade custa 1 dado em testes sociais: os outros pressentem o predador (p. 126).",
  "Delírio": "O pavor que a forma Crinos causa nos humanos (p. 192). Conforme a Força de Vontade, eles fogem, desmaiam ou racionalizam e esquecem. Parentes são imunes.",
  "Umbra": "O mundo espiritual, do outro lado da Película (p. 220-243). Lá vivem os espíritos; os reinos ficam além.",
  "Película": "A barreira entre o mundo físico e a Umbra (p. 224-228). Atravessar: teste de Gnose contra o nível da Película do lugar (baixa nos caerns e na mata, alta nas cidades e laboratórios).",
  "Influência da Wyrm": "Frenesi com 6+ sucessos: selvagem, a Força de Vontade não o interrompe, e matar pode levar a uma atrocidade (p. 191).",
  "Cicatrizes": "Cicatrizes de Batalha: ferimentos permanentes que contam histórias e dão Glória (p. 189-190).",
  "Qualidades": "Qualidades e Defeitos que o Narrador aprovou.",
  "Notas": "Aparência, a Primeira Mudança, o Ritual de Passagem, Parentes, a vida antes.",
  "Contusão": "Dano de socos, quedas e pancadas. Garou absorvem e regeneram rápido.",
  "Dano letal": "Facas, balas, armas comuns. Garou absorvem em qualquer forma e regeneram 1 nível por turno.",
  "Agravado": "Garras e presas de lobisomem, prata, fogo, radiação, coisas sobrenaturais. Fora da forma natural, Garou absorvem (a prata, não); regenera só 1 nível por dia de descanso (p. 188).",
  "Prata": "A ruína dos Garou: dano agravado que só se absorve na forma natural (p. 189). Carregar prata reduz a Gnose (p. 127).",
  "Regeneração": "Garou curam 1 nível de contusão ou letal por turno; em combate ou tensão, teste de Vigor dif. 8 a cada turno (p. 188).",
  "Sucesso automático": "Se a parada for igual ou maior que a dificuldade e não houver tensão, você consegue sem rolar (p. 173).",
  "Falha crítica": "Nenhum sucesso e algum 1 na rolagem: algo dá errado de verdade (p. 172). Pode render 1 ponto de Fúria.",
  "Dificuldade": "O número que cada dado precisa alcançar (de 2 a 10; padrão 6).",
  "Iniciativa": "Quem age primeiro no turno: 1d10 + Destreza + Raciocínio (p. 195).",
  "Absorção": "Vigor contra o dano (dif. 6): cada sucesso tira 1 nível (p. 206).",
  // Mundo
  "Garou": "Os lobisomens, guerreiros de Gaia.",
  "Parentes": "Humanos e lobos com sangue Garou, mas que não mudam de forma. Imunes ao Delírio; os aliados mais preciosos.",
  "Gaia": "A Mãe Terra, o mundo vivo que os Garou defendem.",
  "Wyrm": "A força da corrupção e da destruição, enlouquecida. Os Garou travam contra ela a guerra do Apocalipse.",
  "Weaver": "A força da ordem, do padrão e da estase. Tece as cidades e a tecnologia; também enlouqueceu.",
  "Wyld": "A força da criação e da mudança selvagem.",
  "Litania": "A lei dos Garou, uma canção antiga de treze preceitos (p. 38-40). Romper o Véu e trair a seita são crimes graves.",
  "Véu": "O segredo da existência dos Garou, guardado pelo Delírio e pela Litania.",
  "Caern": "Um lugar sagrado onde a Película é fina e o poder de Gaia brota. Os Garou o guardam com a vida.",
  "Caçada Sagrada": "Caçada ritual a um espírito numa assembleia: quem participa recupera toda a Gnose (p. 128).",
  "Dançarinos da Espiral Negra": "A tribo perdida, que se entregou à Wyrm. Os maiores inimigos dos Garou.",
  "Pentex": "A megacorporação a serviço da Wyrm.",
  "Fomori": "Humanos possuídos por espíritos da Wyrm, deformados por eles.",
  "Malditos": "Espíritos da Wyrm, de vários tipos e tamanhos.",
  "Klaive": "Uma adaga ritual de prata com um espírito de guerra preso nela. Fere Garou com dano agravado.",
  "Cliath": "Posto 1: o Garou recém-saído do Ritual de Passagem.",
  "Ritual de Passagem": "A primeira prova do jovem Garou. Ao completá-la, ele é aceito pela tribo e vira Cliath (Posto 1).",
};
GLOSSARIO["Totem da Matilha"] = GLOSSARIO["Totem"];
GLOSSARIO["Dons (3 de Nível Um: raça, augúrio, tribo)"] = GLOSSARIO["Dons"];

/* Raças (p. 59-61) */
for (const [n, gn, forma, t] of [
  ["Hominídeo", 1, "Hominídea", "Nasceu humano e só soube o que era na Primeira Mudança. Entende o mundo dos homens."],
  ["Impuro", 3, "Crinos", "Filho de dois Garou, nascido na seita e visto como fruto de um crime. Estéril e com uma deformidade (p. 60-61)."],
  ["Lupino", 5, "Lupina", "Nasceu lobo e viveu com lobos. Entende a mata, estranha a cidade; tem Habilidades restritas na criação (p. 61)."]])
  GLOSSARIO[n] = `${t}\nGnose inicial ${gn}. Forma natural: ${forma}.`;
GLOSSARIO["Hominídea (raça)"] = GLOSSARIO["Hominídeo"];

/* Augúrios (p. 62-67) */
for (const [n, lua, papel, fu, ren] of [
  ["Ragabash", "lua nova", "o Trapaceiro: questiona, testa e diverte, e não deixa ninguém ficar preso à tradição", 1, "3 em qualquer combinação"],
  ["Theurge", "lua crescente", "o Xamã: fala com os espíritos e conhece a Umbra", 2, "Sabedoria 3"],
  ["Philodox", "meia-lua", "o Juiz: guarda a Litania e resolve disputas", 3, "Honra 3"],
  ["Galliard", "lua gibosa", "o Bardo: guarda as histórias e uiva as sagas", 4, "Glória 2, Sabedoria 1"],
  ["Ahroun", "lua cheia", "o Guerreiro: vive para a batalha contra a Wyrm", 5, "Glória 2, Honra 1"]])
  GLOSSARIO[n] = `Nascido sob a ${lua}: ${papel}.\nFúria inicial ${fu}. Renome inicial: ${ren}.`;

/* Tribos (p. 68-91) */
for (const [n, fdv, totem, t, p] of [
  ["Andarilhos do Asfalto", 3, "Barata", "Predadores urbanos, à vontade com tecnologia e dinheiro.", 68],
  ["Cria de Fenris", 3, "Fenris", "Guerreiros ferozes de herança germânica e escandinava.", 70],
  ["Fianna", 3, "Cervo", "De origem celta: bardos, festeiros e guerreiros apaixonados.", 72],
  ["Filhos de Gaia", 4, "Unicórnio", "A tribo mais pacífica: curadores e diplomatas.", 74],
  ["Fúrias Negras", 3, "Pégaso", "Defensoras da natureza selvagem e das mulheres. Só mulheres (homens, só impuros).", 76],
  ["Garras Vermelhas", 3, "Grifo", "Quase só lupinos. Querem varrer a humanidade da face da Terra.", 78],
  ["Peregrinos Silenciosos", 3, "Coruja", "Exilados da terra natal, mensageiros que nunca param.", 80],
  ["Presas de Prata", 3, "Falcão", "A realeza dos Garou: sangue puro e loucura hereditária.", 82],
  ["Roedores de Ossos", 4, "Rato", "Vivem na pobreza urbana; espiões bem informados e solidários.", 84],
  ["Senhores das Sombras", 3, "Avô Trovão", "Astutos e dominadores, querem liderar a Nação Garou.", 86],
  ["Uktena", 3, "Uktena", "Místicos que guardam segredos e Malditos aprisionados.", 88],
  ["Wendigo", 4, "Wendigo", "Tribo nativa norte-americana, fria e fechada.", 90]])
  GLOSSARIO[n] = `${t}\nForça de Vontade inicial ${fdv}. Totem da tribo: ${totem}. (p. ${p})`;

/* Formas (p. 203-205; ficha p. 312) */
for (const [n, aj, dif, t] of [
  ["Hominídea", "nenhum", 6, "Forma humana."],
  ["Glabro", "Força +2, Vigor +2, Manipulação -1, Aparência -1", 7, "Um humano enorme e bestial, de fala áspera."],
  ["Crinos", "Força +4, Destreza +1, Vigor +3, Manipulação -3, Aparência 0", 6, "O homem-lobo, a forma de guerra, 2,5 a 3 m. Humanos que o veem sofrem o Delírio. Fala humana só uma ou duas palavras."],
  ["Hispo", "Força +3, Destreza +2, Vigor +3, Manipulação -3", 7, "O lobo gigante pré-histórico. Mordida +1 dado; Percepção -1 na dificuldade; sem mãos."],
  ["Lupina", "Força +1, Destreza +2, Vigor +2, Manipulação -3", 6, "Um lobo comum. Corre o dobro; Percepção -2 na dificuldade."]])
  GLOSSARIO[n] = `${t}\nAjustes: ${aj}. Dificuldade para sair desta forma: ${dif}.`;
GLOSSARIO["Lupino (forma)"] = GLOSSARIO["Lupina"];

/* Antecedentes (p. 120-124) */
for (const [n, t] of [["Aliados", "Amigos humanos e lobos."], ["Ancestrais", "Canalizar o conhecimento de Garou do passado."],
  ["Contatos", "Rede de informantes."], ["Fetiche", "Um objeto com um espírito preso, que tem poderes."],
  ["Mentor", "Um Garou de posto mais alto que aconselha você."], ["Raça Pura", "Sangue de um herói Garou: os outros reconhecem e respeitam."],
  ["Recursos", "Dinheiro e bens."], ["Ritos", "Rituais que você já conhece no começo."],
  ["Totem (Antecedente)", "Pontos somados entre a matilha para o espírito totem do grupo (p. 123-124)."]])
  GLOSSARIO[n] = `${t} (Antecedente, p. 120-124)`;
GLOSSARIO["Antecedentes (5)"] = GLOSSARIO["Antecedentes"];

/* Dons de Nível Um da criação (p. 133-154): o que fazem. Os demais: consulte o livro. */
const DONS = {
  "Mestre do Fogo": [133, "1 Gnose: pela cena, o dano por fogo é tratado como contusão."],
  "Persuasão": [133, "Carisma + Lábia: se tiver sucesso, -1 na dificuldade de todos os testes Sociais pela cena."],
  "Simular Odor de Homem": [133, "Permanente: animais selvagens por perto perdem 1 dado e tendem a fugir; os domésticos o tratam como amigo."],
  "Criar Elemento": [135, "1 Gnose e teste de Gnose: cria cerca de 30 cm³ de terra, água, fogo ou ar por sucesso, a até 20 m."],
  "Raiva Primordial": [135, "Uma vez por cena, sacrifica 1 nível de vitalidade (cura como agravado) e ganha 2 de Fúria, mesmo acima do permanente."],
  "Sentir a Wyrm": [135, "Percepção + Ocultismo (dif. 6 a 8): sente a presença da Wyrm por perto."],
  "Salto da Lebre": [136, "Vigor + Esportes (dif. 7): dobra a distância de salto."],
  "Sentidos Aguçados": [136, "1 Gnose: sentidos de lobo pela cena; -2 na dificuldade de Percepção nas formas Hominídea e Glabro."],
  "Sentir a Caça": [136, "Percepção + Instinto Primitivo (dif. 7 no mato, 9 na cidade): encontra presas para alimentar a matilha."],
  "Abrir Objetos": [137, "Teste de Gnose (dif. = Película local): abre quase qualquer coisa fechada ou trancada."],
  "Embaçamento da Própria Forma": [137, "Manipulação + Furtividade (dif. 8): cada sucesso aumenta em 1 a dificuldade para percebê-lo."],
  "Simular o Cheiro de Água Corrente": [137, "Permanente: +2 na dificuldade de quem tenta rastreá-lo."],
  "Comunicação com Espíritos": [138, "Permanente: entende e fala a língua dos espíritos."],
  "Toque da Mãe": [138, "1 Gnose, Inteligência + Medicina (dif. = Fúria do ferido, ou 6): cura 1 nível de vitalidade por sucesso, até agravado. Não cura a si mesmo."],
  "Faro para a Forma Verdadeira": [139, "Percepção + Instinto Primitivo: fareja a natureza real de alguém."],
  "Resistência à Dor": [139, "1 Força de Vontade: ignora as penalidades de ferimentos pelo resto da cena."],
  "Verdade de Gaia": [139, "Inteligência + Empatia (dif. = Manipulação + Lábia do alvo): sabe se ele fala a verdade."],
  "Chamado da Wyld": [140, "Vigor + Empatia: um uivo que revigora os Garou; os sucessos dizem até onde ele é ouvido."],
  "Comunicação com Animais": [140, "Carisma + Empatia c/ Animais: conversa com animais naturais."],
  "Comunicação Telepática": [141, "1 Força de Vontade por participante: conversa mental em silêncio; os corpos agem com -2 dados."],
  "Garras Afiadas": [142, "1 Fúria e 1 turno afiando: +1 dado de dano com as garras pela cena."],
  "Inspiração": [142, "1 Gnose: os companheiros ganham 1 sucesso automático em testes de Força de Vontade pela cena."],
  "Toque da Queda": [142, "Destreza + Medicina (dif. = Vigor + Esportes do alvo): um toque derruba o oponente."],
  "Controle de Máquinas Simples": [143, "1 Força de Vontade, Manipulação + Ofícios (dif. 7): comanda máquinas simples até o fim da cena."],
  "Diagnosticar": [143, "Percepção + Ofícios: descobre o defeito de uma máquina; com 1 Gnose, o conserto leva metade do tempo."],
  "Número de Tiro": [143, "Tiros acrobáticos: desarmar com um disparo, acertar o cano da arma do inimigo."],
  "Semblante de Fenris": [144, "Carisma + Intimidação: parece maior e mais temível."],
  "Luz das Fadas": [146, "Raciocínio + Enigmas (dif. 6): uma bola de luz que você move."],
  "Resistência a Toxinas": [146, "Vigor + Sobrevivência: anula venenos comuns e dá +3 dados contra toxinas da Wyrm pela cena."],
  "Misericórdia": [147, "1 Gnose: pela cena, o dano das suas garras e dentes vira contusão."],
  "Hálito da Wyld": [148, "Toque, ao ar livre, teste de Gnose: o alvo ganha +1 dado nos testes Mentais na cena seguinte."],
  "O Lobo Bate à Porta": [149, "Olhando nos olhos, Carisma + Instinto Primitivo (dif. = FdV do alvo): o humano passa a temer a mata."],
  "Silêncio": [149, "Destreza + Furtividade: cada sucesso soma 1 à dificuldade para ouvi-lo pela cena."],
  "Velocidade do Pensamento": [149, "1 Gnose: dobra a velocidade de corrida até o fim da cena."],
  "Chama Tremulante": [150, "1 Força de Vontade: brilha em luz prateada; ataques contra você ficam mais difíceis de perto."],
  "Nas Garras do Falcão": [150, "1 Fúria: pela cena, Força +3 para agarrar e apertar (não para o dano)."],
  "Culinária": [151, "Raciocínio + Sobrevivência: transforma lixo numa gororoba nutritiva."],
  "Grude": [151, "Carisma + Lábia: o totem da matilha ou do caern o trata como um dos seus por 1 dia."],
  "Aura de Confiança": [152, "Carisma + Lábia (dif. 7): pela cena, ninguém acha seus defeitos nem lê sua aura."],
  "Aproveitar a Vantagem": [152, "1 Gnose: pela cena, os empates nos testes resistidos ficam a seu favor."],
  "Fraquezas Fatais": [152, "1 turno, Percepção + Empatia: +1 dado de dano contra o alvo."],
  "Mortalha": [153, "1 Gnose e teste de Gnose: uma escuridão onde só você enxerga."],
  "Sentir Magia": [153, "Percepção + Enigmas: sente magia por perto."],
  "Camuflagem": [154, "Na mata, +3 na dificuldade para avistá-lo, à vontade."],
  "Invocar a Brisa": [154, "Assobia e chama uma brisa gelada forte; quem for surpreendido perde 1 dado em Percepção."],
};
for (const [n, [p, t]] of Object.entries(DONS)) GLOSSARIO[n] = `Dom de Nível Um: ${t} (p. ${p})`;

/* Termos marcados na narração. Começa com maiúscula: só casa com maiúscula ("Fúria", não "fúria").
   Em minúscula: casa de qualquer jeito. O valor é a chave no GLOSSARIO. */
const TERMOS = {
  "Garou": "Garou", "Parentes": "Parentes", "Gaia": "Gaia", "Wyrm": "Wyrm", "Weaver": "Weaver", "Wyld": "Wyld",
  "Litania": "Litania", "Umbra": "Umbra", "Película": "Película", "caern": "Caern", "caerns": "Caern",
  "frenesi": "Frenesi", "Delírio": "Delírio", "Fúria": "Fúria", "Gnose": "Gnose", "força de vontade": "Força de Vontade",
  "Renome": "Renome", "Glória": "Glória", "Honra": "Honra", "Sabedoria": "Sabedoria", "Posto": "Posto",
  "matilha": "Matilha", "totem": "Totem", "seita": "Seita", "Caçada Sagrada": "Caçada Sagrada",
  "Dançarinos da Espiral Negra": "Dançarinos da Espiral Negra", "Pentex": "Pentex", "fomori": "Fomori",
  "Malditos": "Malditos", "klaive": "Klaive", "cliath": "Cliath", "Ritual de Passagem": "Ritual de Passagem",
  "Crinos": "Crinos", "Hispo": "Hispo", "Glabro": "Glabro", "Lupina": "Lupina", "Hominídea": "Hominídea",
  "Hominídeo": "Hominídeo", "Impuro": "Impuro", "Lupino": "Lupino",
  "sucesso automático": "Sucesso automático", "falha crítica": "Falha crítica", "dificuldade": "Dificuldade",
  "especialização": "Especializações", "contusão": "Contusão", "dano letal": "Dano letal", "agravado": "Agravado",
  "iniciativa": "Iniciativa", "absorção": "Absorção", "regeneração": "Regeneração", "prata": "Prata",
  "Influência da Wyrm": "Influência da Wyrm", "Besta interior": "Besta interior",
};
for (const k of ["Ragabash", "Theurge", "Philodox", "Galliard", "Ahroun", "Andarilhos do Asfalto", "Cria de Fenris", "Fianna",
  "Filhos de Gaia", "Fúrias Negras", "Garras Vermelhas", "Peregrinos Silenciosos", "Presas de Prata", "Roedores de Ossos",
  "Senhores das Sombras", "Uktena", "Wendigo"]) TERMOS[k] = k;
for (const d of Object.keys(DONS)) if (d.length > 8) TERMOS[d] = d;
