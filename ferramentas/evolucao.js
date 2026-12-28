/* Evolução e catálogo desta mesa: Lobisomem: O Apocalipse. A tela é o catalogo.js (igual em todas as mesas); aqui fica o
   que é do jogo: raças, augúrios e tribos, os Dons de cada um (p. 133-154), como ler a ficha, quanto custa cada passo e o
   pedido das ilustrações. Textos curtos, nas nossas palavras; a página do livro vai junto. */
window.EVOLUCAO = (() => {
  /* o que esta tela e o servidor (sistema.py: evoluir) usam em comum.
     dons: nome -> [página, o que faz, quem ensina]; listas: Dons de cada raça, augúrio e tribo, do nível 1 ao 5;
     renome: o que cada Posto pede (Glória, Honra, Sabedoria; o Ragabash, a soma), p. 185 */
  const DADOS = /*DADOS*/{"grupos":{"homid": ["Hominídeo", "homi"], "metis": ["Impuro", "impur|metis"], "lupus": ["Lupino", "lup"], "ragabash": ["Ragabash", "ragabash"], "theurge": ["Theurge", "theurge"], "philodox": ["Philodox", "philodox"], "galliard": ["Galliard", "galliard"], "ahroun": ["Ahroun", "ahroun"], "asfalto": ["Andarilhos do Asfalto", "asfalto"], "fenris": ["Cria de Fenris", "fenri"], "fianna": ["Fianna", "fianna"], "filhos": ["Filhos de Gaia", "gaia"], "furias": ["Fúrias Negras", "furia"], "garras": ["Garras Vermelhas", "garra"], "peregrinos": ["Peregrinos Silenciosos", "peregrin"], "presas": ["Presas de Prata", "presa"], "roedores": ["Roedores de Ossos", "roedor"], "senhores": ["Senhores das Sombras", "sombra"], "uktena": ["Uktena", "uktena"], "wendigo": ["Wendigo", "wendigo"]},
    "renome":{"ragabash": [3, 7, 13, 19, 25], "theurge": [[0, 0, 3], [1, 0, 5], [2, 1, 7], [4, 2, 9], [4, 9, 10]], "philodox": [[0, 3, 0], [1, 4, 1], [2, 6, 2], [3, 8, 4], [4, 10, 9]], "galliard": [[2, 0, 1], [4, 0, 2], [4, 2, 4], [7, 2, 6], [9, 5, 9]], "ahroun": [[2, 1, 0], [4, 1, 1], [6, 3, 1], [9, 5, 2], [10, 9, 4]]},
    "listas":{"homid":[["Mestre do Fogo", "Persuasão", "Simular Odor de Homem"], ["Fitar", "Perturbar Tecnologia"], ["Inquietação", "Remodelar Objeto"], ["Casulo", "Defesa Contra Espíritos"], ["Assimilação", "Romper o Véu"]],
      "metis":[["Criar Elemento", "Raiva Primordial", "Sentir a Wyrm"], ["Cavar", "Maldição do Ódio"], ["Comunicação Mental", "Olhos de Gato"], ["Definhar Membro", "Dom do Porco-espinho"], ["Dom do Totem", "Loucura"]],
      "lupus":[["Salto da Lebre", "Sentidos Aguçados", "Sentir a Caça"], ["Senso do Sobrenatural", "Visão Olfativa"], ["Nome do Espírito", "Pés de Gato"], ["Roer", "Vida Animal"], ["Canção da Grande Fera", "Dom dos Elementos"]],
      "ragabash":[["Abrir Objetos", "Embaçamento da Própria Forma", "Simular o Cheiro de Água Corrente"], ["Gerar Ignorância", "Induzir Esquecimento", "Sentir a Presa"], ["Abrir Ponte da Lua", "Gremlins"], ["Bênção de Luna", "Fragilizar Corpos"], ["As Mil Formas", "Roubar Poderes"]],
      "theurge":[["Comunicação com Espíritos", "Sentir a Wyrm", "Toque da Mãe"], ["Comandar Espíritos", "Nome do Espírito", "Visões"], ["Exorcismo", "Percepção do Invisível"], ["Captura à Distância", "Drenagem Espiritual"], ["Lobotomia Animal", "Modelagem de Espírito"]],
      "philodox":[["Faro para a Forma Verdadeira", "Resistência à Dor", "Verdade de Gaia"], ["Chamado do Dever", "Determinação", "Rei dos Animais"], ["Descobrir Calcanhar-de-aquiles", "Sabedoria das Antigas Tradições"], ["Faro para Grandes Distâncias", "Imposição"], ["Mesmerizar", "Parede de Granito"]],
      "galliard":[["Chamado da Wyld", "Comunicação com Animais", "Comunicação Telepática"], ["Chamado da Wyrm", "Comunicação Onírica", "Distrações"], ["Canção da Fúria", "Olho de Cobra"], ["Andarilho da Ponte", "Teatro de Sombras"], ["Jogos da Mente", "Materialização de Sonhos"]],
      "ahroun":[["Garras Afiadas", "Inspiração", "Toque da Queda"], ["Espírito da Batalha", "Medo Verdadeiro", "Sentir a Prata"], ["Coração da Fúria", "Garras de Prata"], ["Atiçando a Fornalha da Fúria", "Mordida de Ferro"], ["Beijo de Hélios", "Vontade Inabalável"]],
      "asfalto":[["Controle de Máquinas Simples", "Diagnosticar", "Número de Tiro"], ["Sentidos Cibernéticos", "Sobrecarga de Energia"], ["Controle de Máquinas Complexas", "Favor do Elemental"], ["Doppelgänger", "Harmonia"], ["Invocar Aranha de Rede", "Mecânica do Caos"]],
      "fenris":[["Garras Afiadas", "Resistência à Dor", "Semblante de Fenris"], ["Deter a Fuga dos Covardes", "Rugido do Predador"], ["Poder de Thor", "Sangue Venenoso"], ["Grito de Gaia", "União com a Terra"], ["Horda do Valhala", "Mordida de Fenris"]],
      "fianna":[["Luz das Fadas", "Persuasão", "Resistência a Toxinas"], ["Blá-blá-blá", "Uivo da Banshee"], ["Parente Fada", "Remodelar Objeto"], ["Fantasma", "Olho Vermelho"], ["Chamado para a Caçada", "Dom do Spriggan"]],
      "filhos":[["Misericórdia", "Resistência à Dor", "Toque da Mãe"], ["Acalmar", "Armadura de Luna"], ["Espírito Amigo", "Pasmar"], ["Atingir o Vazio", "Vida Animal"], ["Aura do Sol", "Madeira Viva"]],
      "furias":[["Hálito da Wyld", "Sentidos Aguçados", "Sentir a Wyrm"], ["Maldição de Éolo", "Sentir a Presa"], ["Agonia Visceral", "Coup de Grâce"], ["Debilitar o Corpo", "Garras-ferrões"], ["As Mil Formas", "Invocação da Wyld"]],
      "garras":[["Comunicação com Animais", "O Lobo Bate à Porta", "Simular o Cheiro de Água Corrente"], ["Mente Animal", "Sentir a Presa"], ["Favor do Elemental", "Terreno Irrastreável"], ["Areia Movediça", "Empanturrar-se"], ["Maldição de Licaon", "Vingança de Gaia"]],
      "peregrinos":[["Sentir a Wyrm", "Silêncio", "Velocidade do Pensamento"], ["Gerar Ignorância", "Resistência de Mensageiro"], ["Adaptação", "O Grande Salto"], ["Harmonia", "Velocidade Mais Rápida que o Pensamento"], ["Alcançar a Umbra", "Portal da Lua"]],
      "presas":[["Chama Tremulante", "Nas Garras do Falcão", "Sentir a Wyrm"], ["Armadura de Luna", "Empatia"], ["Garras de Prata", "Ira de Gaia"], ["Bloqueio Mental", "Maestria"], ["Patas de Filhote Recém-nascido", "Vingador de Luna"]],
      "roedores":[["Culinária", "Grude", "Resistência a Toxinas"], ["Gerar Ignorância", "Odor Repugnante"], ["Amigo na Necessidade", "Remodelar Objeto"], ["Harmonia", "Infestar"], ["Sobrevivente", "Turba"]],
      "senhores":[["Aproveitar a Vantagem", "Aura de Confiança", "Fraquezas Fatais"], ["Aplauso Trovejante", "Armadura de Luna"], ["Direcionar a Tempestade", "Olhar Paralisante"], ["Feridas Abertas", "Imposição do Dominador"], ["Matilha de Sombras", "Obediência"]],
      "uktena":[["Comunicação com Espíritos", "Mortalha", "Sentir Magia"], ["Espírito do Pássaro", "Espírito do Peixe"], ["Banir o Totem", "Invisibilidade"], ["A Mão dos Senhores da Terra", "Invocar Elemental"], ["Boneco Vodu", "Materialização de Sonhos"]],
      "wendigo":[["Camuflagem", "Invocar a Brisa", "Resistência à Dor"], ["Falar com os Espíritos do Vento", "Vento Cortante"], ["Banquete Sangrento", "Sabedoria das Antigas Tradições"], ["Frio de Neve Nova", "Invocar o Espírito Canibal"], ["Coração de Gelo", "Invocar os Espíritos da Tempestade"]]},
    "dons":{"Mestre do Fogo":[133, "1 Gnose: pela cena, o dano por fogo é tratado como contusão.", "espírito ancestral ou do fogo"],
      "Persuasão":[133, "Carisma + Lábia: se tiver sucesso, −1 na dificuldade de todos os testes Sociais pela cena.", "espírito ancestral"],
      "Simular Odor de Homem":[133, "Permanente: animais selvagens a 6 m perdem 1 dado e tendem a fugir; animais domésticos o tratam como amigo.", "espírito ancestral"],
      "Criar Elemento":[135, "1 Gnose e teste de Gnose: cria cerca de 30 cm³ de terra, água, fogo ou ar por sucesso, a até 20 m.", "elemental"],
      "Raiva Primordial":[135, "Uma vez por cena, sacrifica 1 nível de vitalidade (cura como agravado) e ganha 2 de Fúria, mesmo acima do permanente.", "espírito de um impuro venerável"],
      "Sentir a Wyrm":[135, "Percepção + Ocultismo (dif. 6 a 8): sente a presença da Wyrm por perto.", "qualquer espírito de Gaia"],
      "Salto da Lebre":[136, "Vigor + Esportes (dif. 7): dobra a distância de salto.", "espírito-lebre, perereca ou gato"],
      "Sentidos Aguçados":[136, "1 Gnose: sentidos de lobo pela cena; −2 na dificuldade de Percepção nas formas Hominídea e Glabro.", "espírito-lobo"],
      "Sentir a Caça":[136, "Percepção + Instinto Primitivo (dif. 7 no mato, 9 na cidade): encontra presas para alimentar a matilha.", "espírito-lobo"],
      "Abrir Objetos":[137, "Teste de Gnose (dif. = Película local): abre quase qualquer coisa fechada ou trancada.", "espírito-guaxinim"],
      "Embaçamento da Própria Forma":[137, "Manipulação + Furtividade (dif. 8): cada sucesso aumenta em 1 a dificuldade para percebê-lo.", "espírito-camaleão"],
      "Simular o Cheiro de Água Corrente":[137, "Permanente: +2 na dificuldade de quem tenta rastreá-lo.", "espírito-raposa"],
      "Comunicação com Espíritos":[138, "Permanente: entende e fala a língua dos espíritos.", "qualquer espírito"],
      "Toque da Mãe":[138, "1 Gnose, Inteligência + Medicina (dif. = Fúria do ferido, ou 6): cura 1 nível de vitalidade por sucesso, até agravado. Não cura a si mesmo.", "espírito-unicórnio ou urso"],
      "Faro para a Forma Verdadeira":[139, "Percepção + Instinto Primitivo: fareja a natureza real de alguém (Garou automático; vampiros, fadas e metamorfos 2 sucessos; fomori e magos 4).", "qualquer espírito de Gaia"],
      "Resistência à Dor":[139, "1 Força de Vontade: ignora as penalidades de ferimentos pelo resto da cena.", "espírito-urso"],
      "Verdade de Gaia":[139, "Inteligência + Empatia (dif. = Manipulação + Lábia do alvo): sabe se ele fala a verdade.", "Gaffling de Falcão"],
      "Chamado da Wyld":[140, "Vigor + Empatia: um uivo que revigora os Garou; os sucessos dizem até onde ele é ouvido.", "espírito-lobo"],
      "Comunicação com Animais":[140, "Carisma + Empatia c/ Animais: conversa com animais naturais (um teste por encontro).", "qualquer espírito da natureza"],
      "Comunicação Telepática":[141, "1 Força de Vontade por participante: conversa mental em silêncio; os corpos agem com −2 dados.", "Chimerling"],
      "Garras Afiadas":[142, "1 Fúria e 1 turno afiando: +1 dado de dano com as garras pela cena.", "espírito-gato ou urso"],
      "Inspiração":[142, "1 Gnose: os companheiros (não você) ganham 1 sucesso automático em testes de Força de Vontade pela cena.", "espírito-leão ou lobo"],
      "Toque da Queda":[142, "Destreza + Medicina (dif. = Vigor + Esportes do alvo): um toque derruba o oponente. Conta como ação.", "espírito etéreo"],
      "Controle de Máquinas Simples":[143, "1 Força de Vontade, Manipulação + Ofícios (dif. 7): comanda máquinas simples até o fim da cena.", "espírito tecnológico"],
      "Diagnosticar":[143, "Percepção + Ofícios: descobre o defeito de uma máquina; com 1 Gnose, o conserto leva metade do tempo.", "espírito tecnológico"],
      "Número de Tiro":[143, "Tiros acrobáticos: desarmar com um disparo, acertar o cano da arma do inimigo. Não serve para ferir diretamente.", "espírito do ar"],
      "Semblante de Fenris":[144, "Carisma + Intimidação: parece maior e mais temível; afeta Garou de posto mais alto com mais sucessos.", "espírito-lobo"],
      "Luz das Fadas":[146, "Raciocínio + Enigmas (dif. 6): uma bola de luz que você move; 1 turno por sucesso, ou a cena com 1 Gnose.", "espírito dos brejos"],
      "Resistência a Toxinas":[146, "Vigor + Sobrevivência: anula venenos comuns e dá +3 dados contra toxinas da Wyrm pela cena.", "espírito-sapo ou planta"],
      "Misericórdia":[147, "1 Gnose: pela cena, o dano das suas garras e dentes vira contusão.", "espírito-pomba"],
      "Hálito da Wyld":[148, "Toque, ao ar livre, teste de Gnose (dif. 6 humanos, 5 Garou): o alvo ganha +1 dado nos testes Mentais na cena seguinte.", "espírito servo de Pégaso"],
      "O Lobo Bate à Porta":[149, "Olhando nos olhos, Carisma + Instinto Primitivo (dif. = FdV do alvo): o humano teme a mata, 1 cena por sucesso.", "espírito predador"],
      "Silêncio":[149, "Destreza + Furtividade: cada sucesso soma 1 à dificuldade para ouvi-lo pela cena.", "espírito-coruja"],
      "Velocidade do Pensamento":[149, "1 Gnose: dobra a velocidade de corrida até o fim da cena.", "espírito-papa-léguas ou guepardo"],
      "Chama Tremulante":[150, "1 Força de Vontade: brilha em luz prateada (15 m); ataques desarmados contra você +1 de dificuldade, à distância −1.", "Luno"],
      "Nas Garras do Falcão":[150, "1 Fúria: pela cena, Força +3 para agarrar e apertar (não para o dano).", "espírito-falcão"],
      "Culinária":[151, "Raciocínio + Sobrevivência (dif. 6, ou 10 com coisas tóxicas): transforma lixo numa gororoba nutritiva.", "servo de Rato"],
      "Grude":[151, "Sabendo o nome do totem, rastejando: Carisma + Lábia; o totem da matilha ou do caern o trata como um dos seus por 1 dia.", "servo de Rato"],
      "Aura de Confiança":[152, "Carisma + Lábia (dif. 7): pela cena, ninguém acha seus defeitos nem lê sua aura.", "espírito ancestral"],
      "Aproveitar a Vantagem":[152, "1 Gnose: pela cena, os empates nos testes resistidos ficam a seu favor.", "espírito servo de Avô Trovão"],
      "Fraquezas Fatais":[152, "1 turno, Percepção + Empatia (dif. = Raciocínio + Lábia do alvo): +1 dado de dano contra ele.", "Corvo da Tempestade"],
      "Mortalha":[153, "1 Gnose e teste de Gnose (dif. 3 a 9 conforme a luz): escuridão de 3 m de lado por sucesso, onde só você enxerga.", "espírito da noite"],
      "Sentir Magia":[153, "Percepção + Enigmas: sente magia num raio de 3 m por sucesso.", "espírito servo de Uktena"],
      "Camuflagem":[154, "Na mata, +3 na dificuldade para avistá-lo, à vontade.", "espírito-cervo"],
      "Invocar a Brisa":[154, "Assobia e chama uma brisa gelada forte; quem for surpreendido perde 1 dado em Percepção.", "espírito do vento"],
      "Fitar":[133, "Carisma + Intimidação (dif. 5 + Posto do alvo): encarado, o alvo foge 1 turno por sucesso; com 5, a cena toda. Garou ficam paralisados em vez de fugir.", "espírito-carneiro ou serpente"],
      "Perturbar Tecnologia":[134, "1 Gnose, Manipulação + Ofícios: aparelhos param num raio de 15 m, 1 turno por sucesso. Quanto mais simples o objeto, mais difícil (computador 4, faca 10).", "Gremlin"],
      "Inquietação":[134, "Manipulação + Empatia (dif. = FdV do alvo): uma tristeza que impede recuperar Fúria na cena e atrapalha ações longas (+1 na dificuldade).", "espírito ancestral"],
      "Remodelar Objeto":[134, "1 Gnose, Manipulação + Ofícios (dif. variável): molda na hora madeira, osso ou couro em ferramenta, abrigo ou arma. Mais sucessos, mais tempo dura.", "Aranha do Padrão"],
      "Casulo":[134, "1 Gnose: fecha-se numa casca que ignora fogo, fome, gás e golpes mais fracos que Vigor + Rituais. Dura uma cena, e mais com mais Gnose.", "espírito-inseto ou da Weaver"],
      "Defesa Contra Espíritos":[134, "1 Gnose, Manipulação + Rituais (dif. 7): um sinal no ar tira 1 dado por sucesso dos espíritos a até 30 m, pela cena.", "espírito ancestral"],
      "Assimilação":[134, "Manipulação + Empatia (dif. 5 a 9): passa por gente da casa em qualquer cultura, por mais estranha que ela seja.", "espírito ancestral"],
      "Romper o Véu":[134, "1 Gnose, Carisma + Empatia: um humano fica livre do Delírio por uma cena e pode tratar com você em forma de guerra.", "espírito ancestral"],
      "Cavar":[135, "Força + Esportes (dif. 4 na terra solta a 9 na rocha): abre um túnel de 1 m por turno a cada sucesso, por onde outros podem seguir.", "Toupeira"],
      "Maldição do Ódio":[135, "1 Gnose, Manipulação + Expressão (dif. = FdV do alvo): palavras de ódio tiram 2 de Força de Vontade e 2 de Fúria. Uma vez por cena em cada alvo.", "espírito do ódio"],
      "Comunicação Mental":[135, "1 FdV, Carisma + Empatia (dif. 8): conversa por pensamento com quem você conhece, a até 15 km por sucesso, pela cena.", "espírito-ave ou do intelecto"],
      "Olhos de Gato":[135, "Sem custo nem teste: enxerga na escuridão total, sem penalidade. Os olhos brilham em verde.", "espírito-gato"],
      "Definhar Membro":[135, "1 Gnose, Força de Vontade (dif. = Vigor do alvo + 4): um braço ou uma perna murcha. +2 nas dificuldades de Destreza; se for a perna, metade da velocidade.", "espírito-serpente, aranha ou outro venenoso"],
      "Dom do Porco-espinho":[135, "1 Gnose: os pelos viram espinhos pela cena. Quem você agarra leva dano agravado (Força + 1), e quem o golpeia sem arma se fere.", "Porco-espinho"],
      "Dom do Totem":[136, "1 Gnose, Carisma + Rituais (dif. 7): pede ao totem da tribo um pouco do poder dele. Mais sucessos, efeito maior.", "totem da própria tribo"],
      "Loucura":[136, "1 Gnose, Manipulação + Intimidação (dif. = FdV do alvo): liberta os demônios da mente da vítima por 1 dia por sucesso; você dosa a loucura.", "Luno, espírito da trapaça ou da loucura"],
      "Senso do Sobrenatural":[136, "Percepção + Enigmas: percebe presença sobrenatural, o tipo e a força aproximada dela, em sensações que é preciso interpretar.", "qualquer espírito de Gaia"],
      "Visão Olfativa":[136, "O faro vale pela visão: ataca o invisível e se guia no escuro. Percepção + Instinto Primitivo só quando algo confunde o cheiro.", "espírito-lobo"],
      "Nome do Espírito":[136, "1 FdV, Percepção + Ocultismo (dif. 8): reconhece o tipo de um espírito e quanto ele tem de Fúria, Gnose e Força de Vontade.", "espírito servo de Uktena"],
      "Pés de Gato":[136, "Permanente: cai de pé de até 30 m, tem equilíbrio perfeito e leva vantagem no corpo a corpo e nas manobras.", "espírito-gato"],
      "Roer":[137, "1 FdV, Vigor + 4 (dif. 3 na madeira a 9 no aço grosso): rói quase tudo, com tempo. A mordida ganha +2 dados de dano na cena.", "espírito-lobo"],
      "Vida Animal":[137, "1 Gnose, Carisma + Empatia c/ Animais (dif. 7): fala com todos os animais e chama uma espécie num raio de 15 km por sucesso.", "qualquer espírito animal (Leão e Urso são os melhores)"],
      "Canção da Grande Fera":[137, "1 Gnose, Carisma + Instinto Primitivo (dif. 8), longe da civilização: chama uma fera gigante de outra era para ajudar.", "uma das Grandes Feras (combine com o Narrador)"],
      "Dom dos Elementos":[137, "1 Gnose, Carisma + Ocultismo (dif. 7): um elemental lhe dá o comando de um grande volume de terra, água, fogo ou ar, 5 m de lado por sucesso.", "elemental (combine com o Narrador)"],
      "Gerar Ignorância":[137, "Destreza + Furtividade (dif. 7): parado, some para olhos, faro, espíritos e câmeras. Cada sucesso anula um de quem procura.", "espírito-camaleão"],
      "Induzir Esquecimento":[137, "Raciocínio + Furtividade (dif. = Inteligência + Manha do alvo), 3 sucessos: furta algo e a vítima esquece que um dia o teve.", "espírito-camundongo"],
      "Sentir a Presa":[137, "Sabendo algo da presa, segue o rastro sem perder velocidade, até na Umbra. Só testa se ela estiver se escondendo.", "espírito-lobo ou cão"],
      "Abrir Ponte da Lua":[138, "1 Gnose: abre uma ponte da lua de até 1.500 km, com ou sem a licença do totem do caern (veja o ritual, p. 157).", "Luno"],
      "Gremlins":[138, "Manipulação + Intimidação (mais difícil quanto mais simples o objeto): um toque assusta o espírito do aparelho, que falha. Com 5 sucessos, estraga de vez.", "Gremlin"],
      "Bênção de Luna":[138, "Com a lua visível à noite, a prata lhe causa dano comum em vez de agravado, e quem a empunha corre mais risco de falha crítica.", "Luno"],
      "Fragilizar Corpos":[138, "1 Gnose, Gnose contra Gnose: cada sucesso tira de vez 1 ponto de um Atributo Físico do alvo. Uma vez na vida em cada um, e é declaração de guerra.", "espírito da dor ou da doença"],
      "As Mil Formas":[138, "1 Gnose, Inteligência + Empatia c/ Animais (dif. conforme a distância da sua forma): vira qualquer animal, do passarinho ao bisão, com os dons dele.", "combine com o Narrador"],
      "Roubar Poderes":[138, "Raciocínio + Furtividade (dif. = FdV do alvo), 3 sucessos: usa um poder da vítima, que fica sem ele, a 1 Gnose por turno.", "espírito-gralha"],
      "Comandar Espíritos":[138, "1 FdV por ordem, Carisma + Liderança (dif. = Gnose do espírito): ordens simples a um espírito que esteja por perto. Não o invoca nem o expulsa.", "avatar de um Incarna"],
      "Visões":[139, "Sonhos e sinais avisam, em metáforas, de perigos e grandes acontecimentos. Raciocínio + Ocultismo (dif. 7) ajuda a decifrar.", "espírito-corvo"],
      "Exorcismo":[139, "3 turnos de concentração, Manipulação + Intimidação (dif. = FdV do espírito): expulsa espíritos de lugares e objetos. Se estiver preso ali, Raciocínio + Lábia (dif. 8).", "avatar de um Incarna"],
      "Percepção do Invisível":[139, "Enxerga a Umbra estando no mundo físico, pela cena: sem teste se a Gnose alcança a Película; senão, 1 sucesso em Gnose.", "qualquer espírito"],
      "Captura à Distância":[139, "1 a 3 FdV conforme o tamanho: leva consigo para a Umbra objetos não dedicados e até pessoas, querendo ou não.", "combine com o Narrador"],
      "Drenagem Espiritual":[139, "Gnose contra Gnose do espírito: cada sucesso suga 1 de Essência; a cada 2, você ganha 1 de Força de Vontade temporária.", "espírito servo de Uktena"],
      "Lobotomia Animal":[139, "Raciocínio + Empatia (dif. = FdV do alvo + 3) e 2 Gnose por ponto: destrói para sempre a Inteligência do alvo.", "espírito servo de Grifo"],
      "Modelagem de Espírito":[139, "Gnose contra Gnose do espírito: muda as Características, o humor ou até o tipo dele (dif. 6, 8 ou 10).", "Chimerling"],
      "Chamado do Dever":[140, "Carisma + Liderança (dif. = FdV do espírito): invoca um espírito cujo nome você sabe e lhe dá uma ordem. Com 2 Gnose, chama os espíritos de Gaia da região.", "avatar de um Incarna"],
      "Determinação":[140, "Uma vez por cena, Vigor + Rituais (dif. 7): recupera 1 de Força de Vontade a cada 2 sucessos.", "espírito-lobo"],
      "Rei dos Animais":[140, "Carisma + Empatia c/ Animais (dif. 3 a 10, conforme a relação): um animal a até 30 m passa a lhe obedecer com lealdade.", "espírito-leão ou falcão"],
      "Descobrir Calcanhar-de-aquiles":[140, "1 turno estudando o oponente, Percepção + Briga (dif. 8): cada sucesso é 1 dado extra, no ataque ou no dano contra ele, pela cena.", "espírito-serpente ou do vento"],
      "Sabedoria das Antigas Tradições":[140, "Medita e testa Gnose (dif. 9, −1 por ponto de Ancestrais): lembra fatos e costumes antigos do povo Garou.", "espírito ancestral"],
      "Faro para Grandes Distâncias":[140, "Percepção + Enigmas (dif. 8): vê, ouve e fareja um lugar que conhece bem, não importa a distância.", "espírito-ave"],
      "Imposição":[140, "Força de Vontade contra Força de Vontade, vencendo por 3: o adversário se ajoelha e se submete, enquanto não correr perigo.", "espírito-leão ou lobo"],
      "Mesmerizar":[140, "1 Gnose, Manipulação + Liderança (dif. = FdV do alvo): impõe uma tarefa que a vítima cumpre até o fim. Não vence o instinto de viver.", "avatar de um Incarna"],
      "Parede de Granito":[140, "1 Gnose: ergue do chão um muro de 3 m de altura por 2 m, muito resistente, que acompanha você pela cena.", "elemental da terra"],
      "Chamado da Wyrm":[141, "Manipulação + Performance contra a FdV da criatura (dif. 7): atrai seres da Wyrm até você. Boa isca, e perigosa.", "qualquer espírito de Gaia"],
      "Comunicação Onírica":[141, "Raciocínio + Empatia (dif. 8): entra no sonho de quem conhece e muda o rumo dele. Se a pessoa acordar, você perde 1 Gnose.", "Chimerling"],
      "Distrações":[141, "Raciocínio + Performance (dif. = FdV do alvo): ganidos e latidos irritantes tiram 1 dado por sucesso no turno seguinte dele.", "espírito-coiote"],
      "Canção da Fúria":[141, "Manipulação + Liderança (dif. = FdV do alvo): desperta a fera do outro, que explode em fúria ou frenesi 1 turno por sucesso.", "espírito-carcaju"],
      "Olho de Cobra":[141, "Aparência + Enigmas (dif. = FdV do alvo): com 3 sucessos, o olhar faz o alvo vir até você.", "espírito-serpente"],
      "Andarilho da Ponte":[141, "1 Gnose: uma ponte da lua só sua, de até 1 km por ponto de Gnose, que encurta a viagem cem vezes.", "Luno"],
      "Teatro de Sombras":[141, "1 Gnose por turno, Manipulação + Performance (dif. = FdV do alvo), 3 sucessos: as sombras encenam a sua história e a vítima é obrigada a atuar nela.", "espírito ancestral"],
      "Jogos da Mente":[141, "Manipulação + Empatia (dif. = FdV do alvo): troca as emoções de alguém. O que não tem motivo não dura.", "espírito-coiote"],
      "Materialização de Sonhos":[141, "Teste prolongado de Inteligência + Performance (dif. 8): dá vida a uma criatura imaginada, com 1 ponto de Característica por sucesso. Mantê-la custa Gnose.", "Chimerling"],
      "Espírito da Batalha":[142, "Permanente: +10 na iniciativa; com 1 Gnose, mais 10 naquele teste (e nada de Fúria no mesmo turno).", "espírito-gato"],
      "Medo Verdadeiro":[142, "Força + Intimidação (dif. = FdV do alvo): o inimigo não consegue atacar por 1 turno por sucesso; ainda se defende.", "espírito do medo"],
      "Sentir a Prata":[142, "Percepção + Instinto Primitivo (dif. 7): sente prata por perto; com 3 sucessos, sabe onde está.", "Luno"],
      "Coração da Fúria":[142, "Força de Vontade (dif. = sua Fúria): a cada 2 sucessos, o frenesi fica 1 ponto mais difícil na cena. Depois, a raiva represada cobra seu preço.", "espírito-javali"],
      "Garras de Prata":[142, "Gnose (dif. 7): as garras viram prata pela cena, com dano agravado que Garou não absorvem. Queimam em você também: Fúria a cada turno.", "Luno"],
      "Atiçando a Fornalha da Fúria":[142, "Ganha 1 Fúria em cada turno em que se fere, sem testar frenesi por isso, e pode usar 1 de Fúria por turno sem gastá-la.", "espírito-carcaju"],
      "Mordida de Ferro":[142, "1 Fúria depois de acertar a mordida: a mandíbula trava. Continua mordendo com dif. 3 e resiste melhor a quem tenta se soltar.", "espírito-lobo ou hiena"],
      "Beijo de Hélios":[142, "1 Gnose: pela cena, o fogo natural não o fere e o artificial quase não; em chamas, seus golpes dão +2 dados de dano agravado.", "elemental do fogo ou espírito do sol"],
      "Vontade Inabalável":[143, "1 FdV, Carisma + Liderança (dif. 8): cada sucesso dá 1 de Força de Vontade extra, na cena, a cada aliado a até 30 m.", "espírito-lobo ou avatar de um Incarna"],
      "Sentidos Cibernéticos":[144, "1 Gnose por sentido, Percepção + Ciência: troca a audição por radar ou a visão por infravermelho, pela cena.", "espírito tecnológico"],
      "Sobrecarga de Energia":[144, "1 Gnose, Raciocínio + Ciência (dif. 7): apagão, de uma sala (1 sucesso) a um bairro inteiro (5).", "elemental da eletricidade"],
      "Controle de Máquinas Complexas":[144, "1 FdV, Manipulação + Ciência ou Computador (dif. por volta de 8): comanda computadores, carros e outros eletrônicos pela cena.", "Aranha de Rede"],
      "Favor do Elemental":[144, "Carisma + Lábia (dif. = Gnose do espírito): convence o espírito do vidro, do aço ou da energia (nos Garras Vermelhas, dos quatro elementos) a lhe fazer um favor.", "elemental urbano (para os Garras Vermelhas, natural)"],
      "Doppelgänger":[144, "1 Gnose, Carisma + Performance (dif. 8): fica idêntico a outro humano, lobo ou Garou, com voz e cheiro, 1 dia por sucesso.", "espírito-camaleão"],
      "Harmonia":[144, "1 Gnose, Percepção + Manha: os espíritos do lugar contam quem vive ali, passagens e esconderijos. Numa falha crítica, mentem. Os Peregrinos escolhem ao aprender: cidade ou natureza.", "espírito-barata (Roedores: espírito-rato)"],
      "Invocar Aranha de Rede":[144, "1 Gnose, Carisma + Computador (dif. 8): uma aranha espiritual invade, apaga ou destrói sistemas, e as suas dificuldades com computadores caem à metade.", "avatar de Barata"],
      "Mecânica do Caos":[144, "Permanente: usa Fúria e Gnose no mesmo turno sem penalidade.", "combine com o Narrador"],
      "Deter a Fuga dos Covardes":[144, "1 turno, Carisma + Intimidação (dif. = FdV do alvo): quem foge corre à metade da velocidade pela cena.", "espírito-lobo"],
      "Rugido do Predador":[144, "1 turno, Carisma + Intimidação (dif. = Raciocínio + 3 do alvo): o rosnado tira 1 dado por sucesso no turno seguinte dele.", "espírito-lobo"],
      "Poder de Thor":[145, "1 Gnose e 1 Fúria, Força de Vontade (dif. 8): dobra a Força por 1 turno por sucesso. Depois, exausto até descansar uma hora.", "espírito-lobo"],
      "Sangue Venenoso":[145, "1 Fúria, Vigor + Medicina (dif. 7): pela cena, seu sangue queima quem o toca, com 1 dado de dano agravado por sucesso.", "espírito-serpente ou aranha"],
      "Grito de Gaia":[145, "1 Gnose e teste de Fúria: a onda de choque derruba todos a até 15 m, com 1 nível de contusão por sucesso.", "espírito da tempestade"],
      "União com a Terra":[145, "Força de Vontade (dif. 8): +1 dado por sucesso nas paradas Físicas e ninguém o surpreende, mas você não sai do lugar até a luta acabar.", "elemental da terra"],
      "Horda do Valhala":[145, "Gaste Fúria e Gnose à vontade, Carisma + Empatia c/ Animais: um lobo espiritual por ponto gasto vem lutar pela cena. Só em grande necessidade.", "avatar de Fenris"],
      "Mordida de Fenris":[145, "1 Fúria, Força + Medicina (dif. = Vigor + 3 do alvo): a próxima mordida que acertar inutiliza um membro e causa mais 3 níveis agravados.", "avatar de Fenris"],
      "Blá-blá-blá":[146, "1 Gnose, Raciocínio + Expressão (dif. = Raciocínio + Prontidão do ouvinte): fale qualquer bobagem e ele concorda, 1 turno por sucesso.", "espírito-coelho"],
      "Uivo da Banshee":[146, "1 Gnose, Carisma + Intimidação: quem ouve testa Força de Vontade (dif. 8; aliados, 6) ou foge em pânico, 1 turno por sucesso seu.", "uma banshee"],
      "Parente Fada":[146, "1 Gnose ou mais, Manipulação + Ocultismo (dif. 8): um uivo chama as fadas da região, que ajudam, mas não de graça.", "espírito do sonho"],
      "Fantasma":[146, "1 Gnose por 3 m, Inteligência + Expressão: ilusão parada, com som, cheiro e tato. Quem desconfia precisa superar os seus sucessos.", "espírito cereal"],
      "Olho Vermelho":[146, "1 Fúria e 1 Gnose, Percepção + Ocultismo (dif. 8): pela cena, quem você encara se dobra de dor, a não ser que iguale seus sucessos em Força de Vontade.", "espírito da dor"],
      "Chamado para a Caçada":[146, "Uma vez por mês, 1 hora de cântico, 1 Gnose, Carisma + Ocultismo (dif. 8): chama o Caçador e seus cães contra um grande mal. Vá junto, ou a caça é você.", "o próprio Caçador"],
      "Dom do Spriggan":[146, "1 Gnose, Vigor + Instinto Primitivo (dif. 8): cresce até o triplo (mais Força) ou encolhe ao tamanho de um filhote, 1 hora por sucesso.", "fada ou Chimerling"],
      "Acalmar":[147, "1 Gnose, Carisma + Empatia (dif. = FdV do alvo): cada sucesso tira 1 de Fúria; em quem não tem Fúria, pode encerrar o frenesi.", "espírito-unicórnio"],
      "Armadura de Luna":[147, "1 turno e 1 Gnose, Vigor + Sobrevivência (dif. 7): +1 dado de absorção por sucesso na cena, e só esses dados valem até contra prata.", "Luno"],
      "Espírito Amigo":[147, "Carisma + Empatia (dif. 7): cada sucesso dá 1 dado nos testes com espíritos pela cena.", "espírito-unicórnio"],
      "Pasmar":[147, "Carisma + Empatia (dif. 4 a 9, conforme o alvo): ele fica num canto, em paz, contemplando o amor de Gaia pela cena, até ser atacado.", "espírito-unicórnio"],
      "Atingir o Vazio":[147, "1 FdV, Raciocínio + Esquiva (dif. = FdV do oponente): pela cena ele não consegue acertá-lo, enquanto você e os seus não o atacarem.", "espírito-mangusto"],
      "Aura do Sol":[148, "1 Gnose: luz solar em volta de você pela cena. Cega quem olha (+3 para acertá-lo), fere vampiros por perto e dá +2 dados de dano agravado com as mãos.", "Hélios"],
      "Madeira Viva":[148, "1 Gnose, Carisma + Sobrevivência (dif. 8): cada sucesso desperta uma árvore, que agarra e combate os inimigos.", "Filho das Clareiras"],
      "Maldição de Éolo":[148, "Teste de Gnose (dif. 4 perto do mar a 9 no deserto): uma neblina fria corta pela metade a visão de todos, menos a sua, e assusta os inimigos.", "espírito a serviço de Éolo"],
      "Agonia Visceral":[148, "1 Fúria antes do ataque: as penalidades dos ferimentos feitos por suas garras valem em dobro, até para quem ignora a dor.", "espírito da dor"],
      "Coup de Grâce":[148, "1 FdV, Percepção + Briga (dif. = Vigor + Esquiva do alvo): dobra os dados de dano do próximo golpe que acertar.", "espírito-coruja"],
      "Debilitar o Corpo":[148, "1 Gnose, Força + Medicina (dif. = Vigor + 3 do alvo): basta apontar. Ele perde 1 dado por sucesso em tudo, pela cena.", "espírito da dor"],
      "Garras-ferrões":[148, "1 Fúria, Destreza + Briga: dispara as garras a cerca de 20 m, com o dano normal delas. Voltam a crescer em um turno.", "espírito-vespa"],
      "Invocação da Wyld":[148, "1 Gnose e 1 Fúria, Raciocínio + Enigmas (dif. = Película): chama espíritos do caos. O que eles vão fazer, ninguém sabe.", "Wyldling"],
      "Mente Animal":[149, "Manipulação + Empatia (dif. = FdV do alvo): por 1 turno por sucesso, ele só segue os instintos, como um bicho.", "avatar de Grifo"],
      "Terreno Irrastreável":[149, "1 Gnose, Inteligência + Instinto Primitivo: bagunça a direção num raio de 3 km por sucesso, por 4 horas. Você precisa conhecer o lugar.", "espírito das terras selvagens"],
      "Areia Movediça":[149, "1 Gnose, Manipulação + Instinto Primitivo (dif. 7): o chão vira atoleiro num raio de 3 m por sucesso; os outros andam à metade e mal lutam.", "elemental da terra"],
      "Empanturrar-se":[149, "Ao aprender, escolha Fúria, Gnose ou Força de Vontade: pode guardar 3 pontos acima do seu máximo.", "combine com o Narrador"],
      "Maldição de Licaon":[149, "1 Gnose e teste de Gnose (dif. = FdV do alvo): prende um Garou na forma Lupina por uma cena; um humano vira lobo para sempre.", "espírito-lobo"],
      "Vingança de Gaia":[149, "1 Gnose e 1 Fúria, Carisma + Instinto Primitivo (dif. = Película): pedras, cipós e águas atacam os invasores.", "avatar da própria Gaia"],
      "Resistência de Mensageiro":[149, "1 Gnose: corre a toda por 3 dias sem comer nem dormir. Depois, dez minutos para a missão e 3 dias de sono.", "espírito-camelo ou lobo"],
      "Adaptação":[150, "1 Gnose, Vigor + Sobrevivência (dif. 7): venenos, doenças e climas extremos não o afetam, 1 hora por sucesso.", "espírito-urso"],
      "O Grande Salto":[150, "1 FdV, Força + Esportes: salta 30 m por sucesso.", "espírito-lebre"],
      "Velocidade Mais Rápida que o Pensamento":[150, "1 Gnose, Vigor + Esportes (dif. 7): corre dez vezes mais rápido por até 8 horas, sem fazer mais nada. Depois, come na hora ou arrisca o frenesi.", "espírito-guepardo ou do ar"],
      "Alcançar a Umbra":[150, "Permanente: entra e sai da Umbra na hora, sem espelho nem teste, e tem −2 na dificuldade para passar pelos Reinos.", "espírito-coruja"],
      "Portal da Lua":[150, "1 Gnose a cada 150 km, Inteligência + Prontidão: com a lua no céu, uma ponte o leva ao destino num instante.", "Luno"],
      "Empatia":[150, "1 Gnose, Inteligência + Empatia (dif. 7): sabe o que a maioria do grupo espera de você, mesmo o que ninguém diz.", "espírito-falcão"],
      "Ira de Gaia":[150, "1 Gnose, Carisma + Intimidação: servos da Wyrm que o virem fogem, a não ser que igualem seus sucessos em Força de Vontade (dif. 7).", "avatar da própria Gaia"],
      "Bloqueio Mental":[150, "Permanente: ler, controlar ou iludir a sua mente tem dificuldade 10. Não protege das emoções forçadas.", "espírito-falcão"],
      "Maestria":[150, "Carisma + Liderança (dif. = Raciocínio + 3 do alvo): outro Garou obedece a uma ordem sua, que não seja suicida, 1 turno por sucesso.", "espírito-falcão"],
      "Patas de Filhote Recém-nascido":[150, "1 Gnose e teste de Gnose (dif. = FdV do alvo): o inimigo perde todos os poderes sobrenaturais, 1 turno por sucesso.", "espírito-falcão"],
      "Vingador de Luna":[151, "1 turno e 1 Gnose: o corpo vira prata viva pela cena. Imune à prata, +2 de Vigor, 1 nível de vitalidade a mais e golpes que Garou não absorvem.", "Luno"],
      "Odor Repugnante":[151, "1 Gnose: pela cena, quem sente cheiro a até 5 m de você perde 2 dados em tudo.", "espírito-maria-fedida"],
      "Amigo na Necessidade":[151, "1 FdV: empresta a um companheiro em perigo um Dom, Fúria, Força de Vontade ou até a própria vitalidade.", "espírito-cão"],
      "Infestar":[151, "1 Gnose, Manipulação + Empatia c/ Animais (dif. 7): ratos, baratas e afins tomam um prédio. Com 5 sucessos, ninguém fica lá.", "espírito de animal daninho"],
      "Sobrevivente":[151, "1 Gnose, Vigor + Sobrevivência (dif. 7): 1 dia por sucesso sem precisar de comida, água ou sono, e sem doenças nem venenos naturais.", "combine com o Narrador"],
      "Turba":[152, "1 Gnose, Raciocínio + Lábia (dif. 8): espíritos incitam os esquecidos da cidade contra um alvo, de um prédio (1 sucesso) à cidade toda (5).", "espírito-rato"],
      "Aplauso Trovejante":[152, "1 Gnose: bate palmas e todos a até 3 m testam Força de Vontade (dif. 8) ou perdem um turno. Não funciona como lobo.", "Corvo da Tempestade"],
      "Direcionar a Tempestade":[152, "1 Gnose, Força de Vontade (dif. = Fúria do alvo): escolhe quem um Garou em frenesi vai atacar.", "Corvo da Tempestade"],
      "Olhar Paralisante":[152, "1 turno e 1 Gnose, Carisma + Intimidação (dif. = FdV do alvo): ele congela de pavor 1 turno por sucesso.", "Corvo da Tempestade"],
      "Feridas Abertas":[152, "1 Gnose, Força + Medicina (dif. 7): se o próximo golpe ferir, o alvo sangra 1 nível letal por turno, 1 turno por sucesso.", "espírito da dor"],
      "Imposição do Dominador":[152, "Raciocínio + Intimidação (dif. = FdV do alvo): 1 de Fúria por turno passa dele para você, 1 turno por sucesso. Uma vez por cena em cada um.", "Corvo da Tempestade"],
      "Matilha de Sombras":[152, "Gnose (dif. 8) e 1 Gnose por cópia: sombras suas, com os mesmos Atributos e um só nível de vitalidade, lutam pela cena.", "espírito da noite"],
      "Obediência":[152, "1 Gnose, Carisma + Liderança (dif. 8): quem não igualar seus sucessos em Força de Vontade (dif. 8) segue suas ordens; quanto maior a diferença, mais longe obedece.", "Corvo da Tempestade"],
      "Espírito do Pássaro":[153, "1 Gnose: voa a 32 km/h por uma hora; lutar no ar tem +1 na dificuldade.", "espírito-ave"],
      "Espírito do Peixe":[153, "1 Gnose, Vigor + Empatia c/ Animais (dif. 7): respira debaixo d'água e nada na velocidade de Hispo, 1 hora por sucesso.", "espírito-peixe"],
      "Banir o Totem":[153, "1 turno, 1 Gnose e 1 FdV, teste de Gnose (dif. = Totem da matilha): sabendo o nome do totem, corta a ajuda dele e as táticas de matilha.", "espírito ancestral"],
      "Invisibilidade":[153, "1 Gnose, Inteligência + Ocultismo (dif. 4, 6 ou 9 à vista): some, andando devagar. Quem olha precisa superar seus sucessos.", "espírito servo de Uktena"],
      "A Mão dos Senhores da Terra":[153, "1 Gnose, Destreza + Ocultismo (dif. 7): move com a mente até 500 kg, a uns 30 km/h, 1 turno por sucesso.", "elementais do ar e da terra, juntos"],
      "Invocar Elemental":[153, "1 Gnose e teste de Gnose (dif. = Película), depois Manipulação + Ocultismo (dif. 7): um elemental aparece e ajuda pela cena.", "elemental"],
      "Boneco Vodu":[153, "Uma semana e Percepção + Ofícios (dif. 8) para fazer; depois, Inteligência + Medicina (dif. = FdV da vítima): 1 nível agravado por sucesso, até 10 no total.", "espírito ancestral"],
      "Falar com os Espíritos do Vento":[154, "Conversa com eles na Umbra; no mundo físico, 1 Gnose e Manipulação + Expressão (dif. 7) por uma pergunta sobre os arredores.", "espírito do vento"],
      "Vento Cortante":[154, "1 FdV, Destreza + Ocultismo: rajada gelada a cerca de 20 m. O alvo perde 2 dados neste turno e 1 no próximo, e pode cair.", "espírito servo do Grande Wendigo"],
      "Banquete Sangrento":[154, "Depois de morder e ferir, Gnose (dif. = Vigor + 3 do alvo): +1 de Força a cada 2 níveis de dano (até +5), 1 turno por sucesso. Em seguida, testa frenesi.", "avatar do Grande Wendigo"],
      "Frio de Neve Nova":[154, "1 Gnose, Inteligência + Ocultismo (dif. 4 no inverno a 9 no verão): congela 10 km em volta; quem não tem pelo perde 2 dados.", "espírito servo do Grande Wendigo"],
      "Invocar o Espírito Canibal":[154, "3 turnos de dança, 1 Fúria e 1 Gnose, Carisma + Ocultismo (dif. 8), com um pedaço da vítima: o Wendigo a caça. Se falhar feio, ele volta por você.", "combine com o Narrador"],
      "Coração de Gelo":[154, "1 Gnose, Raciocínio + Ocultismo (dif. = FdV do alvo): por dentro, a vítima vira gelo: 1 nível agravado por turno, até o total de sucessos.", "avatar de Wendigo"],
      "Invocar os Espíritos da Tempestade":[154, "1 Gnose, Força de Vontade (dif. conforme o clima): neblina, nevasca ou tornado, 15 km por sucesso; na tempestade, 1 Gnose por raio.", "avatar de Wendigo"]}}/*FIM*/;
  const RACAS = [
    { id: "homid", p: 59, cor: "#8a7a5c", texto: "Nasceu humano. Só soube o que era na Primeira Mudança.", bom: "Entender cidades, tecnologia e gente.", tem: "Forma natural: Hominídea. Gnose 1.",
      img: "a young woman in worn city clothes on a rainy street, a faint wolf-shaped shadow stretching behind her, startled golden eyes" },
    { id: "metis", p: 60, cor: "#8c5a5a", texto: "Filho de dois Garou, nascido na seita. Visto como fruto de um crime.", bom: "Quem quer ser um excluído criado entre lobisomens.", tem: "Forma natural: Crinos. Gnose 3. Estéril e com uma deformidade obrigatória.",
      img: "a hulking wolf-man with one twisted horn and an albino patch of fur, sitting alone at the edge of a sacred bonfire circle, proud but wary look" },
    { id: "lupus", p: 61, cor: "#6f7f52", texto: "Nasceu lobo e viveu com lobos até quase adulto.", bom: "Instinto, faro e estranhar o mundo humano.", tem: "Forma natural: Lupina. Gnose 5. Pouco jeito com as coisas dos homens.",
      img: "a majestic grey wolf with intelligent amber eyes standing on a snowy ridge, breath in the cold air, pine forest below" },
  ].map(r => ({ ...r, grupo: "Raças" }));
  const AUGS = [
    { id: "ragabash", p: 63, cor: "#56607a", texto: "Lua nova. Trapaceiro e questionador da matilha.", bom: "Espionar, enganar e dizer o que ninguém tem coragem de dizer.", tem: "Fúria 1. Renome inicial: 3, em qualquer combinação.",
      img: "a grinning lean werewolf scout half hidden in darkness under a moonless sky, crouched on a branch, finger to his lips" },
    { id: "theurge", p: 64, cor: "#5f7f8f", texto: "Lua crescente. Xamã, fala com os espíritos.", bom: "Magia, rituais e o mundo espiritual.", tem: "Fúria 2. Renome inicial: 3 de Sabedoria.",
      img: "a werewolf shaman woman with bone charms and painted symbols, glowing animal spirits swirling around her hands, thin crescent moon" },
    { id: "philodox", p: 65, cor: "#7d7f86", texto: "Meia-lua. Juiz, guardião da Litania.", bom: "Mediar, julgar e liderar com equilíbrio.", tem: "Fúria 3. Renome inicial: 3 de Honra.",
      img: "a stern werewolf judge standing between two snarling rivals, arms raised, half moon behind, half of the face in light and half in shadow" },
    { id: "galliard", p: 66, cor: "#a07a45", texto: "Lua gibosa. Bardo, guarda as histórias do povo.", bom: "Emocionar, inspirar e mexer com sonhos.", tem: "Fúria 4. Renome inicial: 2 de Glória e 1 de Sabedoria.",
      img: "a passionate werewolf storyteller howling a tale beside a huge campfire, sparks forming shapes of ancient battles, gibbous moon" },
    { id: "ahroun", p: 67, cor: "#a5432f", texto: "Lua cheia. O guerreiro.", bom: "Lutar na frente de todos.", tem: "Fúria 5. Renome inicial: 2 de Glória e 1 de Honra.",
      img: "a towering battle-scarred werewolf warrior in full war form roaring under a full moon, claws spread, torn war banner behind" },
  ].map(a => ({ ...a, grupo: "Augúrios" }));
  const TRIBOS = [
    { id: "asfalto", p: 68, cor: "#6b7685", fdv: 3, totem: "Barata", texto: "Predadores urbanos, usam tecnologia e dinheiro.", bom: "Hackers, negócios e aventuras na cidade.",
      img: "a sleek urban werewolf in a tailored coat on a skyscraper rooftop, neon reflections, holographic web of light in one clawed hand" },
    { id: "fenris", p: 70, cor: "#8f3f34", fdv: 3, totem: "Fenris", texto: "Guerreiros ferozes de herança germânica e escandinava.", bom: "Combate sem recuo.",
      img: "a massive nordic werewolf warrior with braided fur and rune tattoos, iron hammer, storm and snow around" },
    { id: "fianna", p: 72, cor: "#4f8a55", fdv: 3, totem: "Cervo", texto: "Origem celta. Festeiros, bardos e guerreiros.", bom: "Música, fadas e paixões fortes.",
      img: "a red-haired celtic werewolf bard with a harp and a sword, green misty hills and standing stones, tiny fairy lights" },
    { id: "filhos", p: 74, cor: "#8aa06a", fdv: 4, totem: "Unicórnio", texto: "A tribo mais pacífica. Curadores e diplomatas.", bom: "Curar, unir e acalmar.",
      img: "a gentle werewolf healer with flowers woven in light fur, warm sunlight in a forest clearing, hands glowing over a wounded companion" },
    { id: "furias", p: 76, cor: "#7a4f86", fdv: 3, totem: "Pégaso", texto: "Defensoras da natureza selvagem e das mulheres. Só mulheres; homens, só impuros.", bom: "Guerreiras com uma causa.",
      img: "a fierce black-furred amazon werewolf with greek bronze armor and a labrys axe, windswept cliff above the sea at dusk" },
    { id: "garras", p: 78, cor: "#a2402a", fdv: 3, totem: "Grifo", texto: "Quase só lupinos. Querem exterminar a humanidade.", bom: "Fúria selvagem contra a civilização.",
      img: "a savage russet-furred wolf with blood-red claws standing over a broken steel trap in deep wilderness, bared teeth" },
    { id: "peregrinos", p: 80, cor: "#a88a4e", fdv: 3, totem: "Coruja", texto: "Exilados da terra natal, viajam sem parar.", bom: "Viajar, levar recados e lidar com os mortos.",
      img: "a slender jackal-like werewolf traveler with egyptian jewelry and a long staff, desert road under countless stars, an owl flying ahead" },
    { id: "presas", p: 82, cor: "#b8bcc8", fdv: 3, totem: "Falcão", texto: "A realeza dos Garou. Linhagem pura, mas com loucura hereditária.", bom: "Nobreza, liderança e tragédia.",
      img: "a regal silver-white werewolf king with an ancient crown and a falcon on the arm, decaying throne hall, a hint of madness in the eyes" },
    { id: "roedores", p: 84, cor: "#7b6a55", fdv: 4, totem: "Rato", texto: "Vivem na pobreza urbana. Espiões bem informados.", bom: "Sobreviver com nada e saber de tudo.",
      img: "a scruffy friendly werewolf in patched layered clothes in a back alley, shopping cart of junk, clever rats around, warm barrel fire" },
    { id: "senhores", p: 86, cor: "#4b5270", fdv: 3, totem: "Avô Trovão", texto: "Astutos e dominadores, querem liderar a Nação Garou.", bom: "Intriga, ambição e poder.",
      img: "a dark-furred cunning werewolf noble in a long black coat on a mountain peak, lightning striking behind, ravens circling" },
    { id: "uktena", p: 88, cor: "#6a5796", fdv: 3, totem: "Uktena", texto: "Místicos. Guardam Malditos aprisionados sob a terra.", bom: "Segredos, magia antiga e mistério.",
      img: "a mysterious werewolf mystic with a horned water serpent spirit coiling in the air behind, cave with faintly glowing painted walls" },
    { id: "wendigo", p: 90, cor: "#5f93a8", fdv: 4, totem: "Wendigo", texto: "Tribo nativa norte-americana, fria e fechada.", bom: "O inverno, a tradição e a vingança.",
      img: "a solemn werewolf hunter with frost on dark fur and a carved bow, blizzard in a northern pine forest, pale blue light" },
  ].map(t => ({ ...t, grupo: "Tribos", tem: `Força de Vontade ${t.fdv}. Totem: ${t.totem}.` }));
  const ITENS = [...TRIBOS, ...AUGS, ...RACAS].map(i => ({ ...i, nome: DADOS.grupos[i.id][0] }));
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const qual = (texto, lista) => { const n = norm(texto); return ((n && lista.find(i => new RegExp(DADOS.grupos[i.id][1]).test(n))) || { id: "" }).id; };
  const POR = Object.fromEntries(Object.keys(DADOS.dons).map(n => [norm(n), n]));

  /* da ficha (sistema.py: ler_ficha) para o que a evolução precisa */
  function ler(f) {
    const cab = Object.fromEntries((f && f.cabecalho) || []), linha = ((f && f.vantagens) || []).find(v => /^Dons/.test(v[0]));
    const raca = qual(cab["Raça"], RACAS), aug = qual(cab["Augúrio"], AUGS), tribo = qual(cab["Tribo"], TRIBOS), perm = k => (f && f[k] && f[k].perm) || 0;
    const dons = [...new Set((linha ? linha[1] : "").replace(/\([^)]*\)/g, "").split(/[·;,]/).map(n => POR[norm(n)]).filter(Boolean))].sort();
    const xp = (f && f.xp && f.xp.disp) || 0, meus = [[tribo, "sua tribo"], [aug, "seu augúrio"], [raca, "sua raça"]].filter(x => x[0]).map(([id, rotulo]) => ({ id, rotulo }));
    return { nome: f ? f.nome : "", item: tribo || aug || raca, meus, completa: meus.length === 3, aug, dons, posto: +(/\d/.exec(cab["Posto"] || "") || [1])[0], xp, recurso: `${xp} de experiência`,
             a: valores(f && f.atributos), h: valores(f && f.habilidades), t: [["Fúria", perm("furia")], ["Gnose", perm("gnose")], ["Força de Vontade", perm("fdv")]] };
  }

  /* ---------- Atributos, Habilidades e o resto que a experiência compra (regras/resumo.md) ---------- */
  const semProfessor = (nome, eu) => !(eu.mestres || []).some(m => norm(m) === norm(nome));
  const jaSubiu = (k, eu) => !!(eu.feitos || {})[k];
  const SO_UM = "Já subiu nesta história: só um ponto por história em cada Característica.";
  /* o estado de um passo: { estado, custo, requisito, up } */
  function passo(k, nome, n, atual, c, eu, { professor = "", impede = "", como = "" } = {}) {
    if (n <= atual) return { estado: "tem", custo: "", requisito: "Você já tem." };
    if (n > atual + 1) return { estado: "falta", custo: c + " XP", requisito: `Primeiro o nível ${n - 1}. Este passo custa ${c} de experiência.` };
    const falta = c - eu.xp, motivo = impede || (jaSubiu(k, eu) ? SO_UM : "") || professor;
    return { estado: falta <= 0 && !motivo ? "pode" : "falta", custo: c + " XP", up: { k, nome: `${nome} ${n}` },
             requisito: [`Custa ${c} de experiência: você tem ${eu.xp}` + (falta > 0 ? `, faltam ${falta}.` : "."), motivo, como].filter(Boolean).join(" ") };
  }
  function linhaPontos(nome, k, atual, max, custoDe, eu, op = {}) {
    const nos = [];
    for (let n = 1; n <= max; n++) nos.push({ nome, nivel: n, texto: GLOSSARIO[nome] || nome, ...passo(k, nome, n, atual, custoDe(n - 1), eu, op) });
    return { nome, texto: GLOSSARIO[nome] || "", pontos: true, nos };
  }
  const valores = grupos => (grupos || []).map(g => [g.grupo, g.itens.map(i => [i.nome, i.valor])]);
  const PROFESSOR = "É novidade para o personagem: precisa de quem ensine ou de treino na história (p. 182). O Narrador libera.";
  const TRACOS = { "Fúria": [1, "Mais Fúria para gastar, e mais risco de frenesi."], "Gnose": [2, "A ligação com Gaia e com os espíritos: paga os Dons."], "Força de Vontade": [1, "Determinação: sucessos garantidos e resistência."] };
  function ramosCaracteristicas(eu) {
    const g = (titulo, linhas) => ({ titulo, ramos: linhas }), semUso = { impede: "Não sobe com experiência neste personagem." };
    return [...eu.a.map(([t, itens]) => g(t, itens.map(([n, v]) => linhaPontos(n, "a|" + n, v, 5, a => a * 4, eu, v ? {} : semUso)))),
      ...eu.h.map(([t, itens]) => g(t, itens.map(([n, v]) => linhaPontos(n, "h|" + n, v, 5, a => a ? a * 2 : 3, eu, v ? {} : { professor: semProfessor(n, eu) ? PROFESSOR : "" })))),
      g("Fúria, Gnose e Força de Vontade", eu.t.filter(x => x[1]).map(([n, v]) => ({ ...linhaPontos(n, "t|" + n, v, 10, a => a * TRACOS[n][0], eu), texto: TRACOS[n][1] })))].filter(x => x.ramos.length);
  }

  /* ---------- os Dons ---------- */
  const POSTOS = ["Cliath", "Fostern", "Adren", "Athro", "Ancião"];
  const nivelNa = (id, nome) => DADOS.listas[id].findIndex(l => l.includes(nome)) + 1;
  const meuNivel = (nome, eu) => { const n = eu.meus.map(m => nivelNa(m.id, nome)).filter(Boolean); return n.length ? Math.min(...n) : 0; };
  const nivelFora = nome => Math.min(...Object.keys(DADOS.listas).map(id => nivelNa(id, nome)).filter(Boolean));
  const deLobo = (nome, eu) => (eu.mestres || []).some(m => norm(m) === norm(nome) + " lobisomem");
  const custoDom = (nome, eu) => (meuNivel(nome, eu) ? meuNivel(nome, eu) * 3 : nivelFora(nome) * 5) + (semProfessor(nome, eu) && deLobo(nome, eu) ? 1 : 0);
  function noDom(nome, eu, id) {
    const d = DADOS.dons[nome], meu = meuNivel(nome, eu), nivel = meu || nivelFora(nome), c = custoDom(nome, eu);
    const sai = { id: "dom|" + nome, nome, rotulo: "Dom de nível " + nivelNa(id, nome), texto: d[1], pagina: d[0], de: ["posto" + nivelNa(id, nome)] };
    if (eu.dons.includes(nome)) return { ...sai, estado: "tem", custo: "", requisito: "Você já tem." };
    const m = [], falta = c - eu.xp;
    if (!eu.completa) m.push("A ficha está sem raça, augúrio ou tribo: peça ao Narrador para completar.");
    if (eu.posto < nivel) m.push(`Precisa do Posto ${nivel} (${POSTOS[nivel - 1]}): você é Posto ${eu.posto}.`);
    if (semProfessor(nome, eu) && !deLobo(nome, eu)) m.push(`Precisa de quem ensine (${d[2]}). Procure na história; o Narrador libera.`);
    return { ...sai, custo: c + " XP", up: { k: "d|" + nome, nome }, estado: falta <= 0 && !m.length ? "pode" : meu ? "falta" : "outro",
             requisito: [`Custa ${c} de experiência${meu ? "" : " (é de fora: nível × 5)"}: você tem ${eu.xp}` + (falta > 0 ? `, faltam ${falta}.` : "."), ...m].join(" ") };
  }
  function pedeRenome(n, eu) {
    const r = (DADOS.renome[eu.aug] || [])[n - 1];
    return r === undefined ? "" : Array.isArray(r) ? ["Glória", "Honra", "Sabedoria"].map((g, i) => r[i] ? `${g} ${r[i]}` : "").filter(Boolean).join(", ") : r + " somando os três";
  }
  function ramoDe(c, eu) {
    const nos = [];
    /* o Posto seguinte fica no meio dos Dons deste: a árvore desce reta, sem fugir para o lado */
    const listas = DADOS.listas[c.id], dons = (i, a, b) => listas[i].slice(a, b).forEach(d => nos.push(noDom(d, eu, c.id)));
    listas.forEach((l, i) => {
      if (i) dons(i - 1, 0, Math.ceil(listas[i - 1].length / 2));
      const n = i + 1, tem = eu.posto >= n, r = pedeRenome(n, eu);
      nos.push({ id: "posto" + n, nome: "Posto " + n, rotulo: POSTOS[i], forma: "maior", custo: "", de: i ? ["posto" + i] : [], estado: tem ? "tem" : "falta", pagina: 185,
        texto: `Abre os Dons de nível ${n}.`, requisito: tem ? "Você já chegou aqui." : `O Posto não se compra: vem com o Renome${r ? ` permanente (${r})` : ""} e um desafio na história (p. 185).` });
      if (i) dons(i - 1, Math.ceil(listas[i - 1].length / 2));
      if (i === listas.length - 1) dons(i, 0);
    });
    return { nome: c.nome, texto: c.texto, pagina: c.p, nos, nota: eu.meus.some(m => m.id === c.id) ? "Dons seus: nível × 3" : "de fora: nível × 5" };
  }
  function ramos(id, eu) {
    const c = ITENS.find(x => x.id === id);
    if (c) return [{ titulo: "Dons de " + c.nome, ramos: [ramoDe(c, eu)] }];
    return [{ titulo: "Os seus Dons", ramos: ITENS.filter(x => eu.meus.some(m => m.id === x.id)).map(x => ramoDe(x, eu)) }].filter(g => g.ramos.length);
  }

  /* a ficha como fica depois de uma escolha, para as próximas */
  function simular(eu, up) {
    const [t, nome] = up.k.split("|"), mais = l => l.map(([n, v]) => [n, n === nome ? v + 1 : v]), e = { ...eu, feitos: { ...eu.feitos, [up.k]: 1 } };
    const de = l => (l.flatMap(g => g[1]).find(x => x[0] === nome) || [0, 0])[1];
    if (t === "d") { e.xp -= custoDom(nome, eu); e.dons = [...eu.dons, nome].sort(); }
    else if (t === "a") { e.xp -= de(eu.a) * 4; e.a = eu.a.map(([g, l]) => [g, mais(l)]); }
    else if (t === "h") { e.xp -= de(eu.h) * 2 || 3; e.h = eu.h.map(([g, l]) => [g, mais(l)]); }
    else { e.xp -= eu.t.find(x => x[0] === nome)[1] * TRACOS[nome][0]; e.t = mais(eu.t); }
    return e;
  }

  return {
    aba: "EVOLUÇÃO", plural: "Raças, Augúrios e Tribos", singular: "raça, augúrio ou tribo", itens: ITENS, dados: DADOS, ler, ramos, simular,
    visoes: [{ id: "meus", nome: "Meus Dons", ramos: eu => ramos("", eu) }, { id: "carac", nome: "Atributos e Habilidades", ramos: ramosCaracteristicas }], verOutro: "Ver outra tribo, augúrio ou raça",
    saldo: (antes, depois) => `Gasta ${antes.xp - depois.xp} de experiência; sobram ${depois.xp}.`, semVolta: "A experiência é gasta e entra na ficha na hora. Não dá para desfazer.",
    resumoMenu: "Dons, tribos, augúrios e raças",
    comoGastar: "Escolha o que quer melhorar e confirme. Um Dom pede Posto igual ao nível dele e um espírito (ou outro Garou) que ensine; cada Característica sobe no máximo um ponto por história (p. 132, 180-182). Não dá para gastar experiência no meio de um combate.",
    legenda: { tem: "já tem", pode: "pode pegar agora", falta: "ainda falta", outro: "de outra raça, augúrio ou tribo" },
    detalhes: c => [["Bom para", c.bom], ["Começa com", c.tem],
      ...DADOS.listas[c.id].map((l, i) => ["Dons de nível " + (i + 1), l.map(n => ({ nome: n, dica: `${DADOS.dons[n][1]} (p. ${DADOS.dons[n][0]})` }))])],
    /* o pedido inicial de cada ilustração (em inglês, que os dois geradores entendem melhor). Arte original, um estilo só. */
    pedido: c => `Full-length character portrait: ${c.img}. Style: primal savage-horror painting, rough expressive brushwork, earthy palette of moss green, rust and moonlit silver, modern dark world, single main figure, vertical composition with the face in the upper third. Original character design. No text, no letters, no logo, no frame.`,
  };
})();
