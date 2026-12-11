# -*- coding: utf-8 -*-
"""Corretor de OCR para livro.txt (Lobisomem: O Apocalipse, 3a ed. brasileira).
Uso: py -3.12 corretor.py ENTRADA SAIDA [--relatorio arquivo]
"""
import re, sys, collections, json, os
from wordfreq import get_frequency_dict, zipf_frequency

ENT, SAI = sys.argv[1], sys.argv[2]
REL = sys.argv[sys.argv.index('--relatorio') + 1] if '--relatorio' in sys.argv else None
AQUI = os.path.dirname(os.path.abspath(__file__))

txt = open(ENT, encoding='utf-8').read()
import math
D = {w: math.log10(f*1e9) for w, f in get_frequency_dict('pt').items()}  # zipf

LETRAS = 'a-zA-ZÀ-ÖØ-öø-ÿ'
WRE = re.compile(f'[{LETRAS}]+')

# ---------------------------------------------------------------- vocabulário
B = collections.Counter(w.lower() for w in WRE.findall(txt))
extra = json.load(open(os.path.join(AQUI, 'vocab.json'), encoding='utf-8'))
BLACK = set(extra['lixo'])          # tokens frequentes que são erro de OCR
WHITE = set(extra['termos'])        # termos do jogo / grafia brasileira antiga
FORCE = {k: v for k, v in extra['forcar'].items()}   # correções manuais

EN = get_frequency_dict('en')
def zen(w):
    f = EN.get(w)
    return math.log10(f * 1e9) if f else 0
CONHECIDA = {w for w, z in D.items() if z >= (1.0 if len(w) > 4 else 2.5) and w not in BLACK}
V = {}
for w, z in D.items():
    if w not in BLACK and z >= (2.0 if len(w) > 4 else 3.0) and zen(w) <= z:
        V[w] = z
for w, n in B.items():
    if n >= 3 and w not in BLACK and len(w) >= 5 and w not in V and w in CONHECIDA:
        V[w] = 1.0 + math.log10(n)
for w in WHITE:
    V[w.lower()] = max(V.get(w.lower(), 0), 4.0)
    CONHECIDA.add(w.lower())
for v in FORCE.values():
    for p in WRE.findall(v):
        V.setdefault(p.lower(), 3.0)

def ok(w):
    return w in V

# ---------------------------------------------------------------- regras OCR
# (de, para, custo)
REGRAS = [
    # acentos perdidos / trocados
    ('a', 'á', .4), ('a', 'ã', .4), ('a', 'â', .5), ('a', 'à', .6), ('e', 'é', .4), ('e', 'ê', .4),
    ('i', 'í', .4), ('o', 'ó', .4), ('o', 'ô', .4), ('o', 'õ', .4), ('u', 'ú', .4), ('u', 'ü', .5),
    ('c', 'ç', .4), ('á', 'ã', .3), ('à', 'ã', .3), ('ã', 'á', .4),
    ('é', 'ê', .3), ('ó', 'ô', .3), ('ó', 'õ', .3), ('ô', 'õ', .3),
    ('ô', 'ã', .5), ('é', 'ê', .3), 
    ('i', 'ã', .7), ('ò', 'ó', .3), ('è', 'é', .3), ('ì', 'í', .3),
    # confusões de forma
    ('c', 'e', .3), ('e', 'c', .5), ('cl', 'd', .4), ('d', 'cl', .6), ('rn', 'm', .4), ('m', 'rn', .5),
    ('tn', 'm', .3), ('tt', 'm', .4), ('ttw', 'm', .3), ('nn', 'rm', .4), ('in', 'm', .5), ('ni', 'm', .5),
    ('cv', 'o', .3), ('cv', 'e', .5), ('vv', 've', .4), ('v', 'e', .5), ('w', 've', .5), ('w', 'e', .6),
    ('vr', 'er', .4), ('vl', 'el', .4), ('vz', 'ez', .4),
    ('(', 'í', .3), ('f', 'í', .5), ('(f', 'í', .3), ('(t', 'í', .4), ('/', 'l', .5), ('!', 'l', .5),
    ('1', 'l', .4), ('l', 'i', .5), ('i', 'l', .5), ('l', 't', .6), ('t', 'l', .6), ('0', 'o', .3),
    ('u', 'n', .5), ('n', 'u', .5), ('h', 'b', .5), ('l', 'd', .5), ('xl', 'od', .3), ('x', 'o', .5), ('b', 'h', .5), ('li', 'h', .5), ('ii', 'ü', .5),
    ('x', 's', .6),
    ('lx', 'be', .5), ('lx', 'b', .5), ('rx»', 'po', .3), ('x»', 'o', .4), ('»', 's', .5),
    ('cx', 'o', .4), ('tx', 'pa', .6), ('txz', 'pe', .6), ('(xs', 'os', .3), ('(x', 'o', .4),
    ('ri', 'n', .5), ('n', 'ri', .5), ('m', 'rm', .5), ('ft', 'fi', .4), ('f', 't', .6), ('t', 'f', .6),
    ('i', 'r', .6), ('r', 'i', .6), ('q', 'g', .5), ('g', 'q', .5), ('6', 'ó', .5),
    ('d', 'al', .5), ('&', 'ce', .5), ('&', 'e', .5), ('ó', 'õ', .3), ('ôo', 'ão', .3), ('io', 'ão', .5),
    ('',''[:0], '', 9),
]
REGRAS = [r for r in REGRAS if r[0]]

def variantes(w, prof):
    """Gera (variante, custo) aplicando até `prof` regras."""
    res = {w: 0.0}
    fronteira = {w: 0.0}
    for _ in range(prof):
        nova = {}
        for x, cx in fronteira.items():
            for de, para, c in REGRAS:
                i = x.find(de)
                while i != -1:
                    y = x[:i] + para + x[i + len(de):]
                    cy = cx + c
                    if cy < res.get(y, 99):
                        res[y] = cy
                        nova[y] = cy
                    i = x.find(de, i + 1)
        fronteira = nova
    return res

ALFA = 'abcdefghijklmnopqrstuvwxyzáàâãéêíóôõúüç'
def edits1(w):
    sp = [(w[:i], w[i:]) for i in range(len(w) + 1)]
    for a, b in sp:
        if b: yield a + b[1:]
        if len(b) > 1: yield a + b[1] + b[0] + b[2:]
        for ch in ALFA:
            if b: yield a + ch + b[1:]
            yield a + ch + b

cache = {}
def corrigir_palavra(w):
    """w: núcleo da palavra (pode ter lixo de OCR). Devolve correção minúscula ou None."""
    lw = w.lower()
    if lw in FORCE: return FORCE[lw]
    if lw in cache: return cache[lw]
    r = None
    puro = lw.isalpha()
    if ok(lw) or lw in CONHECIDA or len(lw) < 2 or (puro and len(lw) <= 3):
        r = None
    elif re.fullmatch(f'[{LETRAS}]+([/(][{LETRAS}]+\\)?)+', lw) and all(ok(p) or len(p) <= 2 for p in re.split(r'[/()]', lw) if p):
        r = None
    else:
        prof = 3 if len(lw) >= 6 else 2
        cands = variantes(lw, prof)
        boas = [(c - 0.08 * V[v], c, v) for v, c in cands.items() if v != lw and ok(v)]
        if not boas and len(lw) >= 5 and puro:
            boas = [(1.0 - 0.08 * V[v], 1.0, v) for v in set(edits1(lw)) if ok(v) and V[v] >= 3.0]
        if boas:
            boas.sort()
            sc, c, v = boas[0]
            if c >= 1.0 and len(boas) > 1 and boas[1][0] - sc < 0.15:
                r = None          # empate: na dúvida, não mexe
            elif c <= (0.45 if (puro and len(lw) <= 5) else 0.9 if w[:1].isupper() else 1.6):
                r = v
    cache[lw] = r
    return r

ACENTOS = [('a','á'),('a','ã'),('a','â'),('e','é'),('e','ê'),('i','í'),('o','ó'),('o','ô'),('o','õ'),('u','ú'),('u','ü'),('c','ç'),('é','ê'),('ó','ô')]
cache_ac = {}
def acentua(w):
    """Palavra existente mas provavelmente sem acento/acento lusitano: nivel→nível, génio→gênio."""
    lw = w.lower()
    if lw in cache_ac: return cache_ac[lw]
    r = None
    if lw.isalpha() and len(lw) >= 4 and lw not in WHITE:
        z0 = D.get(lw, 0)
        melhor = None
        xs = {lw}
        for _ in range(2):
            novos = set()
            for x in xs:
                for de, para in ACENTOS:
                    i = x.find(de)
                    while i != -1:
                        novos.add(x[:i] + para + x[i+1:]); i = x.find(de, i + 1)
            xs = novos
            for y in xs:
                zy = D.get(y, 0)
                if (zy >= z0 + 1.0 and z0 < 4.0) or (('é' in lw or 'ó' in lw) and zy > z0 and
                        y.replace('ê','é').replace('ô','ó') == lw):
                    if not melhor or zy > melhor[0]: melhor = (zy, y)
            if melhor: break
        if melhor: r = melhor[1]
    cache_ac[lw] = r
    return r

def aplica_caixa(orig, novo):
    if orig.isupper() and len(orig) > 1: return novo.upper()
    if orig[:1].isupper(): return novo[:1].upper() + novo[1:]
    return novo

# ---------------------------------------------------------------- linhas
CAB_LOBO = re.compile(r'^\s*Lobiso\w*[.•;:,]?\s+O(\s+Apo\S*)?(\s+\d+)?\s*$')
def eh_cabecalho(l):
    s = l.strip()
    if CAB_LOBO.match(s): return True
    m = re.match(r'^[Cc]ap(\S*)', s)
    if m and len(s) < 60:
        tok = s.split()[0]
        if tok.lower() not in ('capítulo', 'capitulo', 'capítulos') and not ok(tok.lower()) \
                and re.search(r'[(/\\vfLA]', tok[3:]):
            return True
    return False

FIM = re.compile(r'[.!?:;"”»)\]]\s*$')
HIF = re.compile(r'[•\-«¬]\s*$')

def junta_linhas(linhas):
    out = []
    for l in linhas:
        l = l.rstrip()
        if out and out[-1] and l:
            ant = out[-1]
            if HIF.search(ant) and re.match(f'[{LETRAS}]', l) and not l[:2].isupper():
                out[-1] = HIF.sub('', ant) + l
                continue
            if not FIM.search(ant) and re.match(r'[a-zà-ÿ]', l) and len(ant) > 20:
                out[-1] = ant + ' ' + l
                continue
        out.append(l)
    return out

# ---------------------------------------------------------------- tokens
log = collections.Counter()
def corrige_linha(l):
    # hifenização dentro da linha: "fenô• meno", "exem- PIO", "lobi• somens"
    def jun(m):
        a, b = m.group(1), m.group(2)
        cand = (a + b)
        c2 = corrigir_palavra(cand) if not ok(cand.lower()) else cand.lower()
        if c2 or m.group(0).find('•') >= 0 or m.group(0).find('«') >= 0:
            log[(m.group(0), cand)] += 1
            return cand
        return m.group(0)
    l = re.sub(f'([{LETRAS}]+)[•«¬]\\s*([{LETRAS}(/!]+)', jun, l)
    l = re.sub(f'([{LETRAS}]+)-\\s+([a-zà-ÿ][{LETRAS}]*|[A-Z]{{2,}}[{LETRAS}]*)',
               lambda m: jun(m) if not ok(m.group(1).lower()) or not ok(m.group(2).lower()) else m.group(0), l)
    # tira o "•" que sobrou no meio do texto, mas preserva o marcador de item no começo da linha
    m0 = re.match(r'^(\s*•\s*)', l)
    ini = m0.group(1) if m0 else ''
    l = ini + l[len(ini):].replace(' •', '').replace('• ', ' ').replace('•', '')

    # pedaços de palavra separados: "dificul dade", "sujei to"
    toks = l.split(' ')
    j = 0
    while j < len(toks) - 1:
        a, b = toks[j], toks[j + 1]
        mb = re.fullmatch(f'([{LETRAS}]+)([.,;:!?)"”]*)', b)
        if re.fullmatch(f'[({LETRAS}]*[{LETRAS}]', a) and mb:
            a0 = a.lstrip('(')
            b0 = mb.group(1)
            ju = (a0 + b0).lower()
            if min(len(a0), len(b0)) >= 2 and len(ju) >= 5 and a0.lower() not in FORCE and b0.lower() not in FORCE                     and (a0.lower() not in CONHECIDA or b0.lower() not in CONHECIDA) and V.get(ju, 0) >= 2.5 and b0[0].islower():
                log[(a + ' ' + b0, a + b0)] += 1
                toks[j] = a + b
                del toks[j + 1]
                continue
        j += 1
    l = ' '.join(toks)

    for a, b in (("sujeis to", "sujeito"), ("t',ova", "nova"), ("lx-nefício", "benefício"), ("lx-m ", "bem ")):
        l = l.replace(a, b)
    # terminações típicas quebradas pelo OCR
    l = re.sub(r'ç\.?[O0Õóô]es\b', 'ções', l)
    l = re.sub(r'(?<=[a-zç])[áâà]o(s?)\b', r'ão\1', l)     # náo, mâos -> não, mãos
    l = re.sub(r'(?<=[a-zçM])[áâ]e(s?)\b', r'ãe\1', l)     # Máe -> Mãe
    l = re.sub(r'ç[aáàâ][oO0]\b', 'ção', l)
    l = re.sub(r'ç[aáàâ][oO0]s\b', 'ções', l)

    # palavra a palavra (tokens separados por espaço)
    partes = re.split(r'(\s+)', l)
    for i, p in enumerate(partes):
        if not p or p.isspace(): continue
        m = re.match(r'^([("“\'\[]*)(.*?)([.,;:!?"”\')\]]*)$', p)
        pre, nucleo, pos = m.groups()
        if not nucleo or not re.search(f'[{LETRAS}]', nucleo): continue
        if re.fullmatch(r'\d+[a-zA-Z]{0,2}', nucleo): continue
        # palavras compostas com hífen: corrige cada parte
        pedacos = nucleo.split('-') if re.fullmatch(f'[^-]+(-[^-]+)+', nucleo) else [nucleo]
        novos = []
        for pd in pedacos:
            if not pd: novos.append(pd); continue
            c = corrigir_palavra(pd)
            c = (acentua(c) or c) if c else acentua(pd)
            if c and c != pd.lower():
                n = aplica_caixa(pd, c)
                log[(pd, n)] += 1
                novos.append(n)
            else:
                novos.append(pd)
        partes[i] = pre + '-'.join(novos) + pos
    return ''.join(partes)

# ---------------------------------------------------------------- páginas
paginas = re.split(r'(=== PÁGINA \d+ ===)', txt)
saida = []
for bloco in paginas:
    if bloco.startswith('=== PÁGINA'):
        saida.append(bloco)
        num = re.search(r'\d+', bloco).group()
        continue
    linhas = bloco.split('\n')
    linhas = [l for l in linhas if not eh_cabecalho(l)]
    # número da página solto no fim
    nao_vazias = [i for i, l in enumerate(linhas) if l.strip()]
    if nao_vazias and saida and linhas[nao_vazias[-1]].strip() == num:
        del linhas[nao_vazias[-1]]
    linhas = junta_linhas(linhas)
    linhas = [corrige_linha(l) for l in linhas]
    linhas = [re.sub(r'[ \t]{2,}', ' ', l) for l in linhas]
    saida.append('\n'.join(linhas))

res = ''.join(saida)
open(SAI, 'w', encoding='utf-8', newline='\n').write(res)
if REL:
    with open(REL, 'w', encoding='utf-8') as f:
        for (a, b), n in log.most_common():
            f.write(f'{n}\t{a}\t{b}\n')
print('trocas:', sum(log.values()), 'distintas:', len(log))
