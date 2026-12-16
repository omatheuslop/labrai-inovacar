// Clareia · protótipo InovaCAR Desafio 1 · Labrai · MIT
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const C = window.CASO, KB = window.KB, P = window.PAINEL;
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fila = JSON.parse(localStorage.getItem("clareia-fila") || "[]");
  const respostas = {};

  // ---------- navegação ----------
  function ir(v) {
    if (!document.getElementById("v-" + v)) v = "inicio";
    $$(".view").forEach(s => { s.hidden = s.dataset.view !== v; });
    $$("nav a").forEach(a => a.classList.toggle("ativo", a.dataset.go === v));
    const sec = document.getElementById("v-" + v);
    sec.style.animation = "none"; void sec.offsetWidth; sec.style.animation = "";
    if (v === "orgao") animarBarras();
    if (v === "notificacao") animarPend();
    if (location.hash !== "#" + v) history.replaceState(null, "", "#" + v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); ir(g.dataset.go); }
  });
  window.addEventListener("hashchange", () => ir(location.hash.slice(1)));

  // ---------- início ----------
  $("#numeros").innerHTML = window.CONTEXTO.itens.map(i => '<div><b>' + esc(i.n) + '</b><span>' + esc(i.t) + '</span><small>Fonte: ' + esc(i.f) + '</small></div>').join("");

  // ---------- notificação ----------
  $("#ficha").innerHTML =
    '<span class="tag">Exemplo sintético</span>' +
    '<span>Protocolo <b>' + C.protocolo + '</b></span>' +
    '<span>Imóvel <b>' + esc(C.imovel) + '</b></span>' +
    '<span>Área <b>' + C.area_ha.toLocaleString("pt-BR") + ' ha · ' + C.modulos_fiscais.toLocaleString("pt-BR") + ' módulo fiscal</b></span>' +
    '<span>Responder até <b>' + C.prazo + '</b></span>';
  let modo = "simples";
  function renderPend() {
    $("#pendencias").innerHTML = C.pendencias.map((p, i) =>
      '<article class="pend ' + (modo === "tecnico" ? "tecnico" : "") + '" style="animation-delay:' + (i * 0.12) + 's" id="pend-' + p.id + '">' +
        '<div class="topo-p"><div><span class="ico" aria-hidden="true">' + p.icone + '</span> <span class="tipo">' + esc(p.tipo) + '</span></div><span class="grav">' + esc(p.gravidade) + '</span></div>' +
        '<h3>' + esc(modo === "tecnico" ? p.tipo : p.titulo) + '</h3>' +
        '<p class="texto">' + esc(modo === "tecnico" ? p.tecnico : p.simples) + '</p>' +
        '<details' + (i === 0 ? ' open' : '') + '><summary>O que fazer e que documento juntar</summary><ol>' + p.fazer.map(f => '<li>' + esc(f) + '</li>').join("") + '</ol>' +
          '<ul>' + p.documentos.map(d => '<li>' + esc(d) + '</li>').join("") + '</ul></details>' +
        '<div class="base"><b>Base: ' + esc(p.base.ref) + '.</b> ' + esc(p.base.texto) + ' <a href="' + p.base.url + '" target="_blank" rel="noopener">Ler a lei</a></div>' +
        '<button class="ouvir" data-ouvir="' + p.id + '">🔊 Ouvir explicação</button>' +
      '</article>').join("");
  }
  function animarPend() { $$(".pend").forEach((el, i) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; el.style.animationDelay = (i * 0.12) + "s"; }); }
  function setModo(m) {
    modo = m;
    $("#modoSimples").setAttribute("aria-selected", m === "simples");
    $("#modoTecnico").setAttribute("aria-selected", m === "tecnico");
    renderPend();
  }
  $("#modoSimples").onclick = () => setModo("simples");
  $("#modoTecnico").onclick = () => setModo("tecnico");
  renderPend();
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-ouvir]"); if (!b) return;
    const p = C.pendencias.find(x => x.id === b.dataset.ouvir);
    falar(p.titulo + ". " + p.simples + " O que fazer: " + p.fazer.join(" "));
  });
  function falar(t) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; u.rate = 0.95;
    speechSynthesis.speak(u);
  }

  // ---------- conversa ----------
  const chat = $("#chat");
  function add(html, cls) {
    const d = document.createElement("div"); d.className = "msg " + cls; d.innerHTML = html;
    chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d;
  }
  function digitar(ms) {
    const d = add('<span class="digitando"><i></i><i></i><i></i></span>', "bot");
    return new Promise(r => setTimeout(() => { d.remove(); r(); }, ms));
  }
  function achar(texto) {
    const t = norm(texto);
    if (/atendente|humano|pessoa|analista|falar com alguem|falar com alguém/.test(t)) return { humanoDireto: true };
    let melhor = null, pts = 0;
    for (const k of KB) {
      const p = k.chaves.reduce((a, c) => a + (t.includes(norm(c)) ? c.length : 0), 0);
      if (p > pts) { pts = p; melhor = k; }
    }
    return melhor;
  }
  async function responder(texto) {
    const k = achar(texto);
    await digitar(900);
    if (!k) {
      add('Não tenho certeza da resposta e não quero te passar informação errada. Posso te passar para um atendente do órgão, com o resumo da sua dúvida pronto. É só escrever “falar com atendente”.', "bot");
      return;
    }
    if (k.humanoDireto || k.humano) {
      if (k.resp) add(esc(k.resp) + '<span class="src">Fonte: ' + esc(k.fonte) + '</span>', "bot");
      encaminhar(texto);
      return;
    }
    add(esc(k.resp) + '<span class="src">Fonte: <a href="' + k.url + '" target="_blank" rel="noopener">' + esc(k.fonte) + '</a>' + (k.pend ? ' · Pendência: ' + esc(C.pendencias.find(p => p.id === k.pend).tipo) : '') + '</span>', "bot");
  }
  function encaminhar(texto) {
    const caso = { id: "AT-" + String(1000 + fila.length + 1), quando: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }), imovel: C.imovel, protocolo: C.protocolo, resumo: "Produtor pediu atendimento humano. Última dúvida: “" + texto + "”. Pendências abertas: " + C.pendencias.map(p => p.tipo).join("; ") + "." };
    fila.unshift(caso); localStorage.setItem("clareia-fila", JSON.stringify(fila)); renderFila();
    add('Pronto. Passei o seu caso para um atendente do órgão ambiental (caso ' + caso.id + '). Ele já recebe o resumo da sua notificação, então você não precisa explicar tudo de novo.<span class="src">Encaminhamento ao atendimento humano · fila do órgão</span>', "bot");
  }
  async function enviar(texto) {
    if (!texto.trim()) return;
    add(esc(texto), "eu");
    await responder(texto);
  }
  $("#formChat").onsubmit = e => { e.preventDefault(); const v = $("#msg").value; $("#msg").value = ""; enviar(v); };
  $("#mic").onclick = async () => {
    add('<span aria-hidden="true">▶</span><span class="onda">' + "<i></i>".repeat(14).replace(/<i><\/i>/g, (m, i) => '<i style="animation-delay:' + (Math.random()).toFixed(2) + 's"></i>') + '</span><span>0:05</span>', "eu audio");
    await new Promise(r => setTimeout(r, 900));
    add('Áudio transcrito: “Esse tal de APP na beira do córrego é o quê?”', "sistema");
    await responder("app beira do córrego");
  };
  const perguntas = ["Esse tal de APP é o quê?", "Eu vou perder a minha terra?", "Tenho que plantar mata na roça?", "Até quando eu tenho para responder?", "O meu vizinho está invadindo?", "Isso atrapalha o Pronaf?", "Quero falar com atendente"];
  $("#chips").innerHTML = perguntas.map(q => '<button>' + esc(q) + '</button>').join("");
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (b) enviar(b.textContent); };
  add("Mensagem oficial (simulada) · " + C.emitida, "sistema");
  add('Olá, Seu Raimundo. Chegou uma notificação do CAR do <b>' + esc(C.imovel) + '</b>. São <b>4 pontos</b> para resolver até <b>' + C.prazo + '</b>. Nenhum deles tira a sua terra. Quer que eu explique um por um? Pode perguntar por escrito ou por áudio.', "bot");
  $("#dispararMomento").onclick = async () => {
    add("Aviso de momento crítico · pedido de crédito rural (simulado)", "sistema");
    await digitar(800);
    add('Seu Raimundo, vi que o senhor está buscando crédito rural. O banco confere se o imóvel está inscrito no CAR. Ainda faltam 4 pontos da sua notificação. Resolvendo agora, o senhor evita surpresa no banco. Quer começar pelo mais fácil, o documento?<span class="src">Fonte: <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm" target="_blank" rel="noopener">Lei 12.651/2012, art. 78-A</a></span>', "bot");
  };

  // ---------- responder ----------
  const rotulos = { p3: ["É a mesma mata de 2008", "Não é a mesma"], p4: ["Vou reenviar", "Preciso de ajuda"] };
  $("#passos").innerHTML = C.pendencias.map((p, i) => {
    const [s, n] = rotulos[p.id] || ["Concordo com o ajuste", "Quero contestar"];
    return '<div class="passo" id="passo-' + p.id + '"><div class="n">' + String(i + 1).padStart(2, "0") + '</div><div><h4>' + esc(p.titulo) + '</h4><p>' + esc(p.simples) + '</p></div>' +
      '<div class="acoes" role="group" aria-label="' + esc(p.titulo) + '"><button class="sim" aria-pressed="false" data-r="' + p.id + '" data-v="sim">' + s + '</button><button class="nao" aria-pressed="false" data-r="' + p.id + '" data-v="nao">' + n + '</button></div></div>';
  }).join("");
  $("#passos").onclick = e => {
    const b = e.target.closest("[data-r]"); if (!b) return;
    respostas[b.dataset.r] = b.dataset.v;
    $$('[data-r="' + b.dataset.r + '"]').forEach(x => x.setAttribute("aria-pressed", x === b));
    $("#passo-" + b.dataset.r).classList.add("feito");
    if (Object.keys(respostas).length === C.pendencias.length) resumo();
  };
  function resumo() {
    const linhas = C.pendencias.map(p => {
      const v = respostas[p.id];
      const txt = $('[data-r="' + p.id + '"][data-v="' + v + '"]').textContent;
      return '<li><b>' + esc(p.tipo) + ':</b> ' + esc(txt) + (v === "nao" ? ' · juntar: ' + esc(p.documentos[p.documentos.length - 1]) : '') + '</li>';
    }).join("");
    const contestaHumano = C.pendencias.some(p => p.humano && respostas[p.id] === "nao");
    const r = $("#resumo"); r.hidden = false;
    r.innerHTML = '<p class="sobre">Resumo da sua resposta</p><h3>Tudo pronto para enviar ao órgão</h3><ul>' + linhas + '</ul>' +
      '<p>Prazo: até <b>' + C.prazo + '</b>. ' + (contestaHumano ? 'Como você contestou a divisa, um analista humano vai olhar o seu caso, e o resumo já foi para a fila do órgão.' : '') + '</p>' +
      '<button class="ouro" id="enviarSicar">Enviar resposta ao Sicar (simulado)</button>';
    if (contestaHumano) encaminharSilencioso("Contestação de sobreposição com documento de divisa.");
    $("#enviarSicar").onclick = () => { $("#enviarSicar").outerHTML = '<p class="sobre" style="margin-top:18px">✓ Resposta registrada · comprovante SINT-R-' + Date.now().toString().slice(-6) + ' (simulado)</p>'; };
    r.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function encaminharSilencioso(motivo) {
    fila.unshift({ id: "AT-" + String(1000 + fila.length + 1), quando: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }), imovel: C.imovel, protocolo: C.protocolo, resumo: motivo + " Pendências restantes resolvidas pelo próprio produtor." });
    localStorage.setItem("clareia-fila", JSON.stringify(fila)); renderFila();
  }

  // ---------- órgão ----------
  $("#avisoPainel").textContent = P.aviso;
  const max = Math.max(...P.duvidas.map(d => d.n));
  $("#barras").innerHTML = P.duvidas.map(d => '<div class="barra"><span><b>' + esc(d.tipo) + '</b><span>' + d.n + '</span></span><div class="trilho"><i data-w="' + (d.n / max * 100).toFixed(1) + '"></i></div></div>').join("");
  function animarBarras() { $$(".barra i").forEach(i => { i.style.width = "0"; requestAnimationFrame(() => setTimeout(() => i.style.width = i.dataset.w + "%", 80)); }); }
  $("#frases").innerHTML = P.frases.map(f => '<li>' + esc(f) + '</li>').join("");
  function renderFila() {
    if (!fila.length) return;
    $("#fila").innerHTML = fila.slice(0, 5).map(c => '<div class="caso"><span class="tag">' + c.id + '</span><div><b>' + esc(c.imovel) + '</b> · ' + c.protocolo + '<br><span class="nota">' + esc(c.resumo) + '</span></div><span class="nota">' + c.quando + ' BRT</span></div>').join("");
  }
  renderFila();

  // ---------- arquitetura ----------
  $("#json").textContent = JSON.stringify({ protocolo: C.protocolo, recibo_car: C.recibo, prazo: C.prazo, modulos_fiscais: C.modulos_fiscais, pendencias: C.pendencias.map(p => ({ id: p.id, tipo: p.tipo, texto_tecnico: p.tecnico, base_legal: p.base.ref })) }, null, 2);

  // ---------- acessibilidade ----------
  let fs = 17;
  const aplicaFs = () => document.documentElement.style.setProperty("--fs", fs + "px");
  $("#fonteMais").onclick = () => { fs = Math.min(24, fs + 1); aplicaFs(); };
  $("#fonteMenos").onclick = () => { fs = Math.max(14, fs - 1); aplicaFs(); };
  $("#contraste").onclick = e => { const on = document.body.classList.toggle("contraste"); e.currentTarget.setAttribute("aria-pressed", on); };

  // legenda (usada nas gravações de demonstração e para leitura assistida)
  window.legenda = t => { const l = $("#legenda"); if (!t) { l.classList.remove("on"); return; } l.textContent = t; l.classList.add("on"); };

  // offline
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

  ir(location.hash.slice(1) || "inicio");
})();
