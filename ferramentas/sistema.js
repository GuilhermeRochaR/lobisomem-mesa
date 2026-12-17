/* O que a interface tem de próprio do SISTEMA DE JOGO: Lobisomem: O Apocalipse (3ª edição, edição brasileira).
   O motor (interface.html) chama estas funções; cada mesa (Vampiro, Lobisomem, Cthulhu) tem o seu sistema.js.
     cenaTopo(cena)            a frase da cena no topo (tempo · lua · local · mundo)
     fichaHtml(f, cena)        a ficha no painel (f vem de sistema.py: ler_ficha)
     hudPartes(f)              os vitais resumidos no alto da cena (celular)
     lerRolagens(texto)        a saída do rolar.py -> rolagens
     NOMES_ROL, infoRolagem(r), pecasRolagem(r), classeDado(r, v, extra), rotuloFace(r, v, extra),
     faceAleatoria(r, v, extra), resultadoRolagem(r)   como cada rolagem aparece e cai na mesa
   Ajudantes do motor que pode usar: esc, attr, D (explicação do glossário), pontos, caixas, semPag, grupoHtml, etiquetas. */

const SISTEMA = {
  mesa: "Mesa de Lobisomem",
  campoTempo: "Dia/noite no jogo",
  rotuloTempo: "Quando",
  opcao1Solo: "gasto 1 Força de Vontade",
  opcao2Solo: "minha especialização vale",
};

/* ---------------- a lua (p. 62-67, 126, 191) ---------------- */
const LUAS = {
  nova:      { nome: "Lua nova",  icone: "🌑", frenesi: 8, augurio: "Ragabash" },
  crescente: { nome: "Crescente", icone: "🌒", frenesi: 7, augurio: "Theurge" },
  meia:      { nome: "Meia-lua",  icone: "🌓", frenesi: 6, augurio: "Philodox" },
  gibosa:    { nome: "Gibosa",    icone: "🌔", frenesi: 5, augurio: "Galliard" },
  cheia:     { nome: "Lua cheia", icone: "🌕", frenesi: 4, augurio: "Ahroun" },
};
function faseLua(texto) {
  const t = (texto || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (!t.trim()) return null;
  if (/\bnova\b/.test(t)) return LUAS.nova;
  if (/cheia/.test(t)) return LUAS.cheia;
  if (/gibosa/.test(t)) return LUAS.gibosa;
  if (/meia|quarto/.test(t)) return LUAS.meia;
  if (/crescente|minguante/.test(t)) return LUAS.crescente;
  return null;
}
/* dificuldade do teste de frenesi: pela lua; -1 na lua do próprio augúrio OU em Crinos (não somam, p. 191) */
function frenesi(f, cena) {
  const lua = faseLua((cena || {})["Fase da lua"] || (f && f.lua));
  if (!lua) return null;
  const cab = f ? Object.fromEntries(f.cabecalho) : {};
  const doAugurio = (cab["Augúrio"] || "").toLowerCase().includes(lua.augurio.toLowerCase());
  const crinos = /crinos/i.test((f && f.forma) || "");
  return { lua, dif: lua.frenesi - (doAugurio || crinos ? 1 : 0), doAugurio, crinos };
}

/* ---------------- formas (p. 203-205; ficha p. 312) ---------------- */
const FORMAS = {
  "Hominídea": {},
  "Glabro": { "Força": 2, "Vigor": 2, "Manipulação": -1, "Aparência": -1 },
  "Crinos": { "Força": 4, "Destreza": 1, "Vigor": 3, "Manipulação": -3, "Aparência": "0" },
  "Hispo": { "Força": 3, "Destreza": 2, "Vigor": 3, "Manipulação": -3 },
  "Lupina": { "Força": 1, "Destreza": 2, "Vigor": 2, "Manipulação": -3 },
};
function nomeForma(texto) {
  const t = (texto || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (/crinos/.test(t)) return "Crinos";
  if (/hispo/.test(t)) return "Hispo";
  if (/lupin|lobo/.test(t)) return "Lupina";
  if (/glabro/.test(t)) return "Glabro";
  return "Hominídea";
}
/* os Atributos físicos e sociais na forma atual: [nome, base, na forma] */
function atributosNaForma(f) {
  const ajustes = FORMAS[nomeForma(f.forma)] || {};
  const base = {};
  for (const g of f.atributos || []) for (const it of g.itens) base[it.nome] = it.valor;
  return ["Força", "Destreza", "Vigor", "Manipulação", "Aparência"].filter(k => k in base).map(k => {
    const a = ajustes[k];
    const v = a === "0" ? 0 : Math.max(0, base[k] + (a || 0));
    return [k, base[k], v];
  });
}

/* ---------------- cena e ficha ---------------- */
let CENA_ATUAL = {};          // a última cena desenhada (o resumo do celular mostra a lua dela)
function cenaTopo(cena) {
  CENA_ATUAL = cena || {};
  const lua = faseLua(cena["Fase da lua"]);
  const umbra = /^\s*umbra/i.test(cena["Mundo"] || "");
  return [cena[SISTEMA.campoTempo], lua && `${lua.icone} ${lua.nome}`, cena["Local"], umbra && "na Umbra"]
    .filter(Boolean).map(s => s.split(";")[0]).join(" · ");
}

function ferimentoAtual(f) {
  const danos = (f.vitalidade || []).filter(v => v.dano);
  const ultimo = danos.length ? danos[danos.length - 1] : null;
  return { ultimo, pen: ultimo ? ultimo.pen : "0" };
}
const marcaDano = d => d === "*" || d === "✱" ? "✱" : /^x$/i.test(d) || d === "✕" ? "✕" : d ? "/" : "";
const tipoDano = d => d === "*" || d === "✱" ? "agravado" : /^x$/i.test(d) || d === "✕" ? "letal" : d ? "contusão" : "";
const classeDano = d => ({ "contusão": "contusao", letal: "letal", agravado: "agravado" })[tipoDano(d)] || "";

/* Fúria, Gnose e Força de Vontade: círculos (permanente) e quadrados (o que dá para gastar) */
function tracoDuplo(chave, rotulo, t, classe) {
  if (!t) return "";
  return `<div class="vital" data-k="${chave}" data-v="${t.atual}/${t.perm}"${D(rotulo)}><div class="trilha"><span class="rot">${rotulo}</span>
    <span class="num">${t.atual} de ${t.perm}</span></div>
    <div class="subtrilha"><small>permanente</small>${pontos(t.perm, 10)}</div>
    <div class="subtrilha"><small>atual</small><div class="caixas">${Array.from({ length: Math.max(10, t.atual) }, (_, i) =>
      `<span class="cx ${classe} ${i < t.atual ? "cheia" : ""} ${i >= t.perm && i >= t.atual ? "fora" : ""}"></span>`).join("")}</div></div></div>`;
}

function fichaHtml(f, cena) {
  const cab = Object.fromEntries(f.cabecalho);
  const danos = f.vitalidade.filter(v => v.dano);
  const { ultimo, pen: penAtual } = ferimentoAtual(f);
  const fr = frenesi(f, cena);
  const forma = nomeForma(f.forma);
  const naForma = atributosNaForma(f);
  const besta = f.furia && f.fdv ? f.furia.atual - f.fdv.perm : 0;
  const aug = cab["Augúrio"] || "";
  const luaAug = Object.values(LUAS).find(l => aug.toLowerCase().includes(l.augurio.toLowerCase()));
  const umbra = /^\s*umbra/i.test(cena["Mundo"] || "");
  return `
    <h2>${esc(f.nome)}</h2>
    <div class="sub">${[
      cab["Raça"] && `<span${D(semPag(cab["Raça"])) || D("Raça")}>${esc(cab["Raça"])}</span>`,
      aug && `<span${D(semPag(aug)) || D("Augúrio")}>${luaAug ? luaAug.icone + " " : ""}${esc(aug)}</span>`,
      cab["Tribo"] && `<span${D(semPag(cab["Tribo"])) || D("Tribo")}>${esc(cab["Tribo"])}</span>`].filter(Boolean).join(" · ")}</div>
    ${cab["Posto"] ? `<div class="sub"><span${D("Posto")}>Posto:</span> ${esc(cab["Posto"])}${cab["Seita"] ? ` · <span${D("Seita")}>Seita:</span> ${esc(cab["Seita"])}` : ""}</div>` : ""}
    ${cab["Matilha"] ? `<div class="sub"><span${D("Matilha")}>Matilha:</span> ${esc(cab["Matilha"])}${cab["Totem da Matilha"] ? ` · <span${D("Totem")}>Totem:</span> ${esc(cab["Totem da Matilha"])}` : ""}</div>` : ""}

    <div class="bloco"><h3>Cena</h3><div class="cena-card ${umbra ? "na-umbra" : ""}">
      ${cena[SISTEMA.campoTempo] ? `<div><b>${SISTEMA.rotuloTempo}:</b> ${esc(cena[SISTEMA.campoTempo])}</div>` : ""}
      ${fr ? `<div${D("Fase da lua")}><b>Lua:</b> ${fr.lua.icone} ${esc(fr.lua.nome)}</div>` : cena["Fase da lua"] ? `<div><b>Lua:</b> ${esc(cena["Fase da lua"])}</div>` : ""}
      ${cena["Local"] ? `<div><b>Local:</b> ${esc(cena["Local"])}</div>` : ""}
      ${cena["Mundo"] ? `<div${D(umbra ? "Umbra" : "Película")}><b>Mundo:</b> ${esc(cena["Mundo"])}</div>` : ""}
      ${fr ? `<div class="frenesi-dif"${D("Frenesi")}><b>Teste de frenesi:</b> dificuldade ${fr.dif}${
        fr.doAugurio ? " (lua do seu augúrio)" : fr.crinos ? " (em Crinos)" : ""}${f.furia ? ` · ${f.furia.atual} dados` : ""}</div>` : ""}
    </div></div>

    <div class="bloco"><h3>Vitais</h3>
      ${tracoDuplo("furia", "Fúria", f.furia, "furia")}
      ${tracoDuplo("gnose", "Gnose", f.gnose, "gnose")}
      ${tracoDuplo("fdv", "Força de Vontade", f.fdv, "fdv")}
      ${besta > 0 ? `<div class="aviso-besta"${D("Besta interior")}>A Besta à flor da pele: −${besta} dado${besta > 1 ? "s" : ""} em testes sociais (p. 126)</div>` : ""}
    </div>

    <div class="bloco" data-k="forma" data-v="${attr(forma)}"><h3${D("Formas")}>Forma: ${esc(forma)}</h3>
      <div class="formas">${Object.keys(FORMAS).map(n => `<span class="forma ${n === forma ? "atual" : ""}"${D(n)}>${esc(n)}</span>`).join("")}</div>
      ${forma !== "Hominídea" && naForma.length ? `<div class="na-forma">${naForma.filter(([, b, v]) => b !== v).map(([k, b, v]) =>
        `<span${D(k)}>${esc(k)} <b>${v}</b><small>(${b})</small></span>`).join("")}</div>` : ""}
      ${forma === "Crinos" ? `<div class="nota-forma"${D("Delírio")}>Humanos que o virem entram no Delírio (p. 192).</div>` : ""}
    </div>

    <div class="bloco" data-k="vit" data-v="${danos.map(d => d.dano).join("")}"><h3${D("Vitalidade")}>Vitalidade</h3>
      <div class="vit">${f.vitalidade.map(v => `
        <span class="${ultimo === v ? "atual" : ""}"${D(v.nivel)}>${esc(v.nivel)}</span><span class="pen">${esc(v.pen)}</span>
        <span class="cx ${v.dano ? "dano " + classeDano(v.dano) : ""}" title="${tipoDano(v.dano)}">${marcaDano(v.dano)}</span>`).join("")}</div>
      <div class="penalidade"${D("Penalidade atual")}>Penalidade atual: <b>${esc(penAtual === "—" ? "não pode agir" : penAtual)}</b></div>
    </div>

    ${(f.renome || []).length ? `<div class="bloco" data-k="renome" data-v="${attr(f.renome.map(r => r.perm + "/" + r.temp).join(" "))}"><h3${D("Renome")}>Renome</h3>
      ${f.renome.map(r => `<div class="renome"${D(r.nome)}><span class="rot">${esc(r.nome)}</span>${pontos(r.perm, 10)}
        <span class="temp" title="temporário">${r.temp ? `+${r.temp} temp.` : ""}</span></div>`).join("")}</div>` : ""}

    <div class="bloco"><h3>Atributos</h3>${grupoHtml(f.atributos, "at")}</div>

    <div class="bloco ${ocultarZeros ? "oculta-zero" : ""}" id="blocoHab"><h3>Habilidades
      <span class="alternar" id="altZeros">${ocultarZeros ? "mostrar todas" : "ocultar zeradas"}</span></h3>
      ${grupoHtml(f.habilidades, "hab")}
      ${f.especializacoes ? `<div class="vant" style="margin-top:8px"><span class="k"${D("Especializações")}>Especializações</span>${esc(f.especializacoes)}</div>` : ""}
    </div>

    <div class="bloco"><h3>Vantagens</h3>${f.vantagens.map(([k, v]) =>
      `<div class="vant" data-k="vant:${attr(k)}" data-v="${attr(v)}"><span class="k"${D(k)}>${esc(k)}</span>${etiquetas(v)}</div>`).join("")}</div>

    <div class="bloco" data-k="xp" data-v="${f.xp.disp}/${f.xp.total}"><h3${D("Experiência")}>Experiência</h3>
      <div class="trilha"><span class="rot">Disponível</span><span class="num">${f.xp.disp} (total ganho ${f.xp.total})</span></div></div>

    ${Object.entries(f.extras).map(([k, v]) => `<div class="bloco"><details><summary${D(k)}>${esc(k)}</summary><div class="txt">${esc(v)}</div></details></div>`).join("")}
  `;
}

/* vitais resumidos no alto da cena (celular): [classe, html, valor que, se mudar, pisca] */
function hudPartes(f) {
  const { ultimo, pen } = ferimentoAtual(f);
  const ferido = !!ultimo;
  const forma = nomeForma(f.forma);
  const lua = faseLua(CENA_ATUAL["Fase da lua"] || f.lua);
  return [
    f.furia && ["h-furia", `Fúria <b>${f.furia.atual}</b>/${f.furia.perm}`, f.furia.atual],
    f.gnose && ["h-gnose", `Gnose <b>${f.gnose.atual}</b>/${f.gnose.perm}`, f.gnose.atual],
    f.fdv && ["h-fdv", `FdV <b>${f.fdv.atual}</b>/${f.fdv.perm}`, f.fdv.atual],
    ["h-vit" + (ferido ? " h-ferido" : ""), ferido ? `<b>${esc(ultimo.nivel)}</b>${pen && pen !== "0" ? " " + esc(pen === "—" ? "" : pen) : ""}` : "Ileso", ferido ? ultimo.nivel : ""],
    forma !== "Hominídea" && ["h-forma", `<b>${esc(forma)}</b>`, forma],
    lua && ["h-lua", lua.icone, lua.nome],
  ];
}

/* ---------------- dados: lê a saída do rolar.py e mostra d10 de verdade ---------------- */
function lerRolagens(texto) {
  const rols = []; let r = null;
  for (const bruta of texto.replace(/\r/g, "").split("\n")) {
    const l = bruta.trim().replace(/^🎲\s*/, ""); let m;
    if (r && (m = l.match(/^1d10 = (\d+) \+ (-?\d+)/))) { r.dados = [+m[1]]; r.bonus = +m[2]; continue; }
    if ((m = l.match(/^(TESTE DE FÚRIA|TESTE|DANO|ABSORÇÃO|INICIATIVA)\b(.*)$/) || l.match(/^(\d+d10)(\s+—\s+.*)?$/))) {
      const [cab, motivo] = (m[2] || "").split(/\s+—\s+/);
      const tipo = m[1] === "TESTE DE FÚRIA" ? "FÚRIA" : m[1];
      r = { tipo, cab: (cab || "").trim(), motivo: (motivo || "").trim(), dados: [], extras: [], dif: 6, res: "", frenesi: "",
            fdv: / \+FdV/.test(cab || ""), esp: / \+esp/.test(cab || "") };
      const d = (cab || "").match(/dif (\d+)/); if (d) r.dif = +d[1];
      rols.push(r); continue;
    }
    if (!r) continue;
    if ((m = l.match(/^Dados:\s*(\[[\d,\s]*\])/))) r.dados = JSON.parse(m[1]);
    else if ((m = l.match(/^Re-rolagens[^:]*:\s*(\[[\d,\s]*\])/))) r.extras = JSON.parse(m[1]);
    else if ((m = l.match(/^=>\s*((?:FRENESI|sem frenesi).*)$/))) r.frenesi = m[1];
    else if ((m = l.match(/^=>\s*(.*)$/))) { r.res = m[1]; if (/^\[[\d,\s]*\]$/.test(m[1])) r.dados = JSON.parse(m[1]); }
    else if (/^Parada com 0 dados/.test(l)) r.res = "Sem dados: não dá para tentar";
    else if (/:\s*0 dados/.test(l)) r.res = l;
  }
  return rols.filter(x => x.res || x.dados.length);
}
const NOMES_ROL = { TESTE: "Teste", "FÚRIA": "Teste de Fúria", DANO: "Dano", "ABSORÇÃO": "Absorção", INICIATIVA: "Iniciativa" };
function infoRolagem(r) {
  return r.tipo === "TESTE" ? [`${r.dados.length} dados`, `dificuldade ${r.dif}`, r.esp && "especialização: 10 rola de novo", r.fdv && "+1 sucesso de Força de Vontade"]
    : r.tipo === "FÚRIA" ? [`${r.dados.length} dados de Fúria`, `dificuldade ${r.dif} (pela lua)`, "4+ sucessos: frenesi"]
    : r.tipo === "INICIATIVA" ? ["1d10 + Destreza + Raciocínio"]
    : /d10$/.test(r.tipo) ? [] : [`${r.dados.length} dados`, `dificuldade ${r.dif}, sem falha crítica`];
}
/* os dados na ordem em que aparecem; {sep: "texto"} é um separador entre eles */
function pecasRolagem(r) {
  const p = r.dados.map(v => ({ v }));
  if (r.extras.length) p.push({ sep: "10 rola de novo →" }, ...r.extras.map(v => ({ v, extra: true })));
  if (r.bonus != null) p.push({ sep: `+ ${r.bonus}` });
  return p;
}
function classeDado(r, v, extra) {
  if (r.tipo === "INICIATIVA" || /d10$/.test(r.tipo)) return "neutro";
  if (v === 1 && (r.tipo === "TESTE" || r.tipo === "FÚRIA") && !extra) return "um";   // nas re-rolagens da especialização, 1 não cancela
  if (v >= r.dif) return v === 10 ? "suc dez" : "suc";
  return "";
}
function rotuloFace(r, v) { return v; }
function faceAleatoria() { return 1 + Math.floor(Math.random() * 10); }
function resultadoRolagem(r) {
  const t = r.res || "";
  let m;
  if (r.tipo === "FÚRIA") {
    const n = (t.match(/^SUCESSO:\s*(\d+)/) || [])[1] || 0;
    if (/^FRENESI SOB/.test(r.frenesi)) return { cls: "critica", txt: "Frenesi da Wyrm!", sub: `${n} sucessos: nem a Força de Vontade o detém (p. 191)` };
    if (/^FRENESI/.test(r.frenesi)) return { cls: "critica", txt: "Frenesi!", sub: `${n} sucessos: dá para gastar 1 Força de Vontade agora para evitar (p. 190)` };
    return { cls: "sucesso", txt: "Sem frenesi", sub: +n ? `${n} sucesso${+n > 1 ? "s" : ""}: a Fúria fica sob controle` : "a Fúria fica sob controle" };
  }
  if (/FALHA CRÍTICA/.test(t)) return { cls: "critica", txt: "Falha crítica", sub: "algo dá errado de verdade" };
  if (/^FALHA/.test(t)) return { cls: "falha", txt: "Falha", sub: "não sobrou nenhum sucesso" };
  if ((m = t.match(/^SUCESSO:\s*(\d+)\s*\((.*)\)/))) return { cls: "sucesso", txt: `Sucesso · ${m[1]}`, sub: m[2] };
  if ((m = t.match(/^(Dano|Absorvido):\s*(\d+)/))) return { cls: "sucesso", txt: `${m[1] === "Dano" ? "Dano" : "Absorve"} · ${m[2]}`, sub: m[1] === "Dano" ? "níveis de dano, antes da absorção" : "níveis de dano a menos" };
  if ((m = t.match(/^Iniciativa (\d+)/))) return { cls: "neutro", txt: `Iniciativa · ${m[1]}`, sub: r.bonus != null ? `${r.dados[0]} no dado + ${r.bonus}` : "" };
  if (/^\[/.test(t)) return { cls: "neutro", txt: "", sub: "" };
  return { cls: "neutro", txt: t, sub: "" };
}
