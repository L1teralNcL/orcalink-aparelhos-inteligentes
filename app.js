const icons = {
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V3h8v3m-9 0 1 15h8l1-15"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>'
};

const coverDefault = "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=82";

const seedQuotes = [
  {
  id: 1, token: "q7M2p9xK4vL8nR5a", titulo: "Automação Residencial — Casa Horizonte", cliente: "Grupo Horizonte",
  descricao: "Projeto completo de automação inteligente para conforto, segurança e controle dos ambientes.",
    validade: "2026-12-20", ativo: true, cover: coverDefault, criado: "04 dez 2026",
    options: [
      { nome: "Essencial", descricao: "Automação dos principais ambientes da residência.", recomendada: false, items: [{descricao:"Central inteligente",quantidade:1,valor:2800},{descricao:"Interruptores inteligentes",quantidade:8,valor:180},{descricao:"Sensores de presença",quantidade:6,valor:220}] },
      { nome: "Experiência Completa", descricao: "Automação integrada de luz, clima e segurança.", recomendada: true, items: [{descricao:"Central inteligente",quantidade:1,valor:2800},{descricao:"Interruptores inteligentes",quantidade:16,valor:180},{descricao:"Sensores de presença",quantidade:10,valor:220},{descricao:"Câmeras e fechadura inteligente",quantidade:1,valor:3800}] }
    ],
    views: [{quando:"Hoje, 09:42", dispositivo:"Celular",sessao:"a1"},{quando:"Hoje, 08:16", dispositivo:"Desktop",sessao:"a2"}]
  },
  {
    id: 2, token: "m8H3k7D2xL9vP4sC", titulo: "Climatização Inteligente", cliente: "Restaurante Vitrô",
    descricao: "Instalação de controle inteligente para ambientes internos e gestão centralizada.",
    validade: "2026-12-15", ativo: true, cover: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=82", criado: "02 dez 2026",
    options: [
      { nome: "Ambiente", descricao: "Controle climático por zonas e cenários.", recomendada: true, items: [{descricao:"Termostatos inteligentes",quantidade:6,valor:540},{descricao:"Central multi-zona",quantidade:1,valor:1800}] }
    ],
    views: []
  },
  {
    id: 3, token: "n5R8w3F6jT1qB7yH", titulo: "Escritório Inteligente", cliente: "Tech & Motion",
    descricao: "Sistema integrado para gestão de iluminação, acesso e ambientes corporativos.",
    validade: "2026-11-28", ativo: true, cover: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82", criado: "28 nov 2026",
    options: [
      { nome: "Corporativo", descricao:"Automação completa para até 180 colaboradores.", recomendada:true, items:[{descricao:"Sistema de iluminação",quantidade:1,valor:4800},{descricao:"Controle de acesso",quantidade:4,valor:900}] }
    ],
    views: [{quando:"29 nov 2026, 15:20",dispositivo:"Desktop",sessao:"b1"}]
  },
  {
    id: 4, token: "p2L6c9V8mS4dK7xA", titulo: "Segurança para Casa de Campo", cliente: "Casa Orquídea",
    descricao: "Orçamento para monitoramento e controle remoto da residência.",
    validade: "2026-10-30", ativo: false, cover: "https://images.unsplash.com/photo-1545259741-2ea3ebf03bb9?auto=format&fit=crop&w=1400&q=82", criado: "20 out 2026",
    options: [{nome:"Evento Completo",descricao:"Linha completa para apresentação.",recomendada:true,items:[{descricao:"Som e operação",quantidade:1,valor:6200}]}],
    views: [{quando:"22 out 2026, 11:10",dispositivo:"Celular",sessao:"c1"}]
  }
];

let quotes = JSON.parse(localStorage.getItem("aci_quotes") || "null") || seedQuotes;
let editingId = null;

const money = value => value.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
const optionTotal = option => option.items.reduce((sum,item) => sum + Number(item.quantidade || 0) * Number(item.valor || item.valor_unitario || 0), 0);
const quoteValue = quote => {
  if (!quote.options?.length) return 0;
  const recommended = quote.options.find(o => o.recomendada);
  return recommended ? optionTotal(recommended) : Math.min(...quote.options.map(optionTotal));
};
const quoteStatus = quote => {
  if (!quote.ativo) return "inactive";
  if (new Date(quote.validade + "T23:59:59") < new Date()) return "expired";
  return "active";
};
const statusLabel = quote => ({active:"Ativo",inactive:"Inativo",expired:"Expirado"})[quoteStatus(quote)];

async function save() {
  localStorage.setItem("aci_quotes", JSON.stringify(quotes));
  try {
    await fetch("/api/quotes/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quotes)
    });
  } catch {}
}

function toast(message) {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

const toastStyle = document.createElement("style");
toastStyle.textContent = ".toast{position:fixed;right:24px;bottom:24px;z-index:100;background:#17202b;color:#fff;border-radius:8px;padding:12px 16px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:13px}";
document.head.appendChild(toastStyle);

function shell(title, content, active = "quotes") {
  return `<div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <div class="brand"><div class="brand-mark">OI</div><div class="brand-name">OrçaLink<small>APARELHOS INTELIGENTES</small></div></div>
      <nav class="nav">
        <button class="nav-item ${active==="overview"?"active":""}" data-route="#/overview">${icons.home}<span>Visão geral</span></button>
        <button class="nav-item ${active==="quotes"?"active":""}" data-route="#/quotes">${icons.grid}<span>Orçamentos</span></button>
        <button class="nav-item ${active==="dashboard"?"active":""}" data-route="#/dashboard">${icons.chart}<span>Dashboard</span></button>
      </nav>
      <div class="sidebar-footer"><div class="user-card"><div class="avatar">AD</div><div><strong>Administrador</strong><span>OrçaLink</span></div></div></div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div style="display:flex;align-items:center;gap:10px"><button class="btn mobile-menu" id="mobileMenu">${icons.menu}</button><h1>${title}</h1></div>
        <div class="topbar-actions">${active==="quotes"?`<button class="btn btn-primary" data-action="new">${icons.plus}<span>Novo orçamento</span></button>`:""}</div>
      </header>
      <div class="content">${content}</div>
    </main>
  </div>`;
}

function overviewPage() {
  const activeCount = quotes.filter(q => quoteStatus(q)==="active").length;
  const views = quotes.reduce((sum,q)=>sum+(q.views?.length||0),0);
  const totalValue = quotes.reduce((sum,q)=>sum+quoteValue(q),0);

  document.getElementById("app").innerHTML = shell("Visão geral", `
    <section class="company-banner">
      <div>
        <span class="eyebrow">OrçaLinkAparelhosInteligentes</span>
        <h2>Soluções inteligentes para casas e empresas em Goiás</h2>
        <p>Somos representantes oficiais da NovaDigital em Goiás e comercializamos dispositivos inteligentes das marcas NovaDigital e EKAZA.</p>
      </div>
      <button class="btn btn-primary" data-new>${icons.plus}<span>Criar orçamento</span></button>
    </section>

    <div class="stats-grid overview-stats">
      <button class="stat-card stat-card-button" data-go="#/quotes"><span>Orçamentos ativos</span><strong>${activeCount}</strong><small>Ver orçamentos →</small></button>
      <button class="stat-card stat-card-button" data-go="#/dashboard"><span>Visualizações</span><strong>${views}</strong><small>Ver dashboard →</small></button>
      <button class="stat-card stat-card-button" data-go="#/quotes"><span>Valor em propostas</span><strong>${money(totalValue)}</strong><small>Ver propostas →</small></button>
      <button class="stat-card stat-card-button" data-go="#/overview"><span>Atuação em Goiás</span><strong>GO</strong><small>Ver informações →</small></button>
    </div>

    <div class="overview-grid">
      <section class="panel">
        <div class="panel-head"><h2>Automação para seu ambiente</h2></div>
        <div class="panel-body company-services">
          <article><strong>Iluminação inteligente</strong><span>Interruptores, dimmers e cenas personalizadas para cada momento.</span></article>
          <article><strong>Segurança e monitoramento</strong><span>Câmeras, sensores, fechaduras digitais e controle de acesso remoto.</span></article>
          <article><strong>Climatização e cortinas</strong><span>Controle de temperatura, persianas e cortinas por aplicativo ou voz.</span></article>
          <article><strong>Integração completa</strong><span>Projeto, configuração, central de automação e suporte pós-instalação.</span></article>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head"><h2>Marcas que representamos</h2></div>
        <div class="panel-body brand-cards">
          <article class="brand-card nova"><span>NOVA<span>DIGITAL</span></span><p>Fechaduras digitais, iluminação, sensores, câmeras, tomadas inteligentes, cortinas, persianas e hubs Zigbee.</p></article>
          <article class="brand-card ekaza"><span>EKAZA</span><p>Dispositivos Wi-Fi para automação residencial, segurança, sensores, tomadas, interruptores e controle remoto.</p></article>
        </div>
      </section>
    </div>

    <div class="overview-bottom-grid">
      <section class="panel">
        <div class="panel-head"><h2>Produtos mais solicitados</h2></div>
        <div class="panel-body product-list">
          <div><strong>Fechaduras digitais</strong><span>Biometria, senha e acesso remoto</span></div>
          <div><strong>Interruptores inteligentes</strong><span>Controle Wi-Fi e Zigbee</span></div>
          <div><strong>Câmeras e sensores</strong><span>Monitoramento e alertas em tempo real</span></div>
          <div><strong>Hubs e automação</strong><span>Centralização de dispositivos e cenários</span></div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Atividade recente</h2></div>
        <div class="panel-body">
          ${quotes.flatMap(q=>(q.views||[]).map(v=>({q,v}))).slice(-4).reverse().map(({q,v})=>`<div class="activity-row"><div class="activity-dot"></div><div><strong>${q.cliente}</strong><span>${q.titulo} · ${v.quando}</span></div></div>`).join("") || `<div class="empty">Nenhuma visualização registrada</div>`}
        </div>
      </section>
    </div>
  `, "overview");
  bindShell();
  document.querySelector("[data-new]")?.addEventListener("click",()=>location.hash="#/new");
  document.querySelectorAll("[data-go]").forEach(card=>{
    card.addEventListener("click",()=>location.hash=card.dataset.go);
  });
}

function quotesPage() {
  const activeCount = quotes.filter(q => quoteStatus(q)==="active").length;
  const views = quotes.reduce((sum,q)=>sum+(q.views?.length||0),0);
  const value = quotes.reduce((sum,q)=>sum+quoteValue(q),0);
  document.getElementById("app").innerHTML = shell("Orçamentos", `
    <div class="stats-grid">
      <div class="stat-card"><span>Total de orçamentos</span><strong>${quotes.length}</strong></div>
      <div class="stat-card"><span>Orçamentos ativos</span><strong>${activeCount}</strong></div>
      <div class="stat-card"><span>Total visualizado</span><strong>${money(value)}</strong></div>
      <div class="stat-card"><span>Visualizações</span><strong>${views}</strong></div>
    </div>
    <div class="table-card">
      <div class="table-toolbar">
        <div class="filters">
          <input class="search" id="search" placeholder="Buscar cliente ou projeto" />
          <select class="select" id="statusFilter"><option value="">Todos os status</option><option value="active">Ativos</option><option value="inactive">Inativos</option><option value="expired">Expirados</option></select>
        </div>
      </div>
      <table>
        <thead><tr><th>Cliente e projeto</th><th>Valor</th><th>Status</th><th>Validade</th><th>Visualizações</th><th>Última visualização</th><th>Ações</th></tr></thead>
        <tbody id="quoteRows"></tbody>
      </table>
    </div>`);
  bindShell();
  renderRows();
  document.getElementById("search").oninput = renderRows;
  document.getElementById("statusFilter").onchange = renderRows;
}

function dashboardPage() {
  const activeCount = quotes.filter(q => quoteStatus(q)==="active").length;
  const views = quotes.reduce((sum,q)=>sum+(q.views?.length||0),0);
  const totalValue = quotes.reduce((sum,q)=>sum+quoteValue(q),0);
  const identifiedVisitors = quotes.flatMap(q=>(q.views||[]).map(v=>({q,v}))).filter(({v})=>v.nome).sort((a,b)=>(b.v.timestamp||0)-(a.v.timestamp||0));

  document.getElementById("app").innerHTML = shell("Dashboard", `
    <div class="stats-grid">
      <div class="stat-card"><span>Orçamentos ativos</span><strong>${activeCount}</strong></div>
      <div class="stat-card"><span>Visualizações</span><strong>${views}</strong></div>
      <div class="stat-card"><span>Valor em propostas</span><strong>${money(totalValue)}</strong></div>
      <div class="stat-card"><span>Taxa de abertura</span><strong>${quotes.length ? Math.round(views / quotes.length * 100) : 0}%</strong></div>
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        <div class="panel-head"><h2>Visualizações nos últimos 30 dias</h2><span class="badge badge-active">Atualizado agora</span></div>
        <div class="panel-body">
          <div class="chart-area">
            <div class="chart-grid"><span></span><span></span><span></span><span></span></div>
            <div class="chart-bars">
              ${[18,32,26,48,38,62,55,74,68,84,72,92].map((h,i)=>`<div class="chart-bar" style="height:${h}%"><span>${i%2===0?"":""}</span></div>`).join("")}
            </div>
          </div>
          <div class="chart-labels"><span>01 dez</span><span>07 dez</span><span>13 dez</span><span>19 dez</span><span>25 dez</span><span>30 dez</span></div>
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Maiores valores</h2></div>
        <div class="panel-body">
          ${[...quotes].sort((a,b)=>quoteValue(b)-quoteValue(a)).slice(0,5).map((q,i)=>`
            <div class="rank-row">
              <span class="rank-number">${i+1}</span>
              <div class="rank-info"><strong>${q.titulo}</strong><span>${q.cliente}</span></div>
              <strong>${money(quoteValue(q))}</strong>
            </div>`).join("")}
        </div>
      </section>
    </div>
    <div class="dashboard-bottom-grid">
      <section class="panel dashboard-activity">
        <div class="panel-head"><h2>Atividade recente</h2></div>
        <div class="panel-body">
          ${quotes.flatMap(q=>(q.views||[]).map(v=>({q,v}))).slice(-5).reverse().map(({q,v})=>`
            <div class="activity-row"><div class="activity-dot"></div><div><strong>${v.nome || "Acesso sem identificação"}</strong><span>${q.titulo} · ${v.quando} · ${v.dispositivo}</span></div></div>`).join("") || `<div class="empty">Nenhuma atividade registrada</div>`}
        </div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Visitantes identificados</h2><span class="badge badge-active">${identifiedVisitors.length}</span></div>
        <div class="panel-body visitor-list">
          ${identifiedVisitors.map(({q,v})=>`
            <button class="visitor-row" data-visitor-quote="${q.id}">
              <span class="visitor-avatar">${String(v.nome).split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase()}</span>
              <span class="visitor-info"><strong>${v.nome}</strong><small>${(v.tipoDocumento || "cpf").toUpperCase()} ${v.documentoMascarado || v.cpfMascarado || "não informado"} · ${v.quando}</small></span>
              <span class="visitor-project">${q.titulo}</span>
            </button>`).join("") || `<div class="empty">Nenhum visitante identificado</div>`}
        </div>
      </section>
    </div>
  `, "dashboard");
  bindShell();
  document.querySelectorAll("[data-visitor-quote]").forEach(row=>{
    row.addEventListener("click",()=>location.hash=`#/quote/${row.dataset.visitorQuote}`);
  });
}

function renderRows() {
  const search = (document.getElementById("search")?.value || "").toLowerCase();
  const filter = document.getElementById("statusFilter")?.value || "";
  const rows = quotes.filter(q => (!filter || quoteStatus(q)===filter) &&
    (`${q.titulo} ${q.cliente}`.toLowerCase().includes(search)));
  const body = document.getElementById("quoteRows");
  if (!body) return;
  body.innerHTML = rows.length ? rows.map(q => `<tr>
    <td class="project-cell"><strong>${q.titulo}</strong><span>${q.cliente}</span></td>
    <td class="value">${money(quoteValue(q))}</td>
    <td><span class="badge badge-${quoteStatus(q)}">${statusLabel(q)}</span></td>
    <td>${formatDate(q.validade)}</td>
    <td>${q.views?.length || 0}</td>
    <td>${q.views?.length ? q.views[q.views.length-1].quando : "Nunca aberto"}</td>
    <td><div class="row-actions">
      <button class="row-action" title="Copiar link" data-copy="${q.id}">${icons.copy}</button>
      <button class="row-action" title="Editar" data-edit="${q.id}">${icons.edit}</button>
      <button class="row-action" title="${q.ativo?"Desativar":"Ativar"}" data-toggle="${q.id}">${icons.power}</button>
      <button class="row-action" title="Excluir" data-delete="${q.id}">${icons.trash}</button>
    </div></td>
  </tr>`).join("") : `<tr><td colspan="7"><div class="empty">Nenhum orçamento encontrado</div></td></tr>`;
  body.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => copyLink(+b.dataset.copy));
  body.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => location.hash = `#/quote/${b.dataset.edit}`);
  body.querySelectorAll("[data-toggle]").forEach(b => b.onclick = () => toggleQuote(+b.dataset.toggle));
  body.querySelectorAll("[data-delete]").forEach(b => b.onclick = () => deleteQuote(+b.dataset.delete));
}

function formatDate(value) {
  if (!value) return "—";
  const [y,m,d] = value.split("-");
  return `${d}/${m}/${y}`;
}

function publicLink(q) { return `${location.origin}${location.pathname}#/o/${q.id}?t=${q.token}`; }
function copyLink(id) {
  const q = quotes.find(x => x.id===id);
  navigator.clipboard?.writeText(publicLink(q));
  toast("Link copiado");
}

async function toggleQuote(id) {
  const q = quotes.find(x => x.id===id);
  q.ativo = !q.ativo;
  await save();
  renderRows();
  window.dispatchEvent(new CustomEvent("quotes-updated"));
  toast(q.ativo ? "Orçamento ativado" : "Orçamento desativado");
}

async function deleteQuote(id) {
  if (!confirm("Excluir este orçamento? Os registros de visualização também serão removidos.")) return;
  quotes = quotes.filter(q => q.id!==id);
  await save();
  window.dispatchEvent(new CustomEvent("quotes-updated"));
  quotesPage();
  toast("Orçamento excluído");
}

function detail(id) {
  const q = quotes.find(x=>x.id===id);
  if (!q) return notFound();
  document.getElementById("app").innerHTML = shell(q.titulo, `
    <div style="margin-bottom:14px"><button class="btn" data-back>${icons.arrow}<span>Voltar</span></button></div>
    <div class="detail-layout">
      <div class="detail-main">
      <section class="panel">
        <div class="panel-head"><h2>Histórico de visualizações</h2><span class="badge badge-${quoteStatus(q)}">${statusLabel(q)}</span></div>
        <div class="panel-body">
          ${q.views?.length ? q.views.map(v=>`<div class="history-row"><strong>${v.nome || "Visitante identificado"}<br><small>${(v.tipoDocumento || "cpf").toUpperCase()} ${v.documentoMascarado || v.cpfMascarado || ""}</small></strong><span>${v.dispositivo}</span><span>${v.quando}</span></div>`).join("") : `<div class="empty">Nenhuma visualização registrada</div>`}
        </div>
      </section>
      <section class="panel identified-quote-panel">
        <div class="panel-head"><h2>Pessoas que acessaram</h2><span class="badge badge-active">${(q.leads||[]).length}</span></div>
        <div class="panel-body">
          ${(q.leads||[]).slice().reverse().map(lead=>`
            <div class="identified-row">
              <span class="visitor-avatar">${String(lead.nome).split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase()}</span>
              <div><strong>${lead.nome}</strong><span>${(lead.tipoDocumento || "cpf").toUpperCase()} ${lead.documentoMascarado || lead.cpfMascarado}</span></div>
              <span>${lead.identificadoEm}</span>
            </div>`).join("") || `<div class="empty">Nenhuma pessoa identificada</div>`}
        </div>
      </section>
      </div>
      <aside>
        <section class="panel" style="margin-bottom:18px">
          <div class="panel-head"><h2>Resumo</h2></div>
          <div class="panel-body">
            <div class="summary-grid">
              <div class="summary-item"><span>Cliente</span><strong>${q.cliente}</strong></div>
              <div class="summary-item"><span>Valor</span><strong>${money(quoteValue(q))}</strong></div>
              <div class="summary-item"><span>Validade</span><strong>${formatDate(q.validade)}</strong></div>
              <div class="summary-item"><span>Visualizações</span><strong>${q.views?.length||0}</strong></div>
            </div>
            <div style="margin-top:16px"><span style="display:block;color:var(--muted);font-size:11px;margin-bottom:7px">Link público</span><div class="link-box"><input value="${publicLink(q)}" readonly /><button id="detailCopy">${icons.copy}</button></div></div>
            <button class="btn" style="width:100%;margin-top:10px" id="previewLink">${icons.eye}<span>Visualizar orçamento</span></button>
          </div>
        </section>
        <button class="btn" style="width:100%" data-edit>${icons.edit}<span>Editar orçamento</span></button>
      </aside>
    </div>`, "quotes");
  bindShell();
  document.querySelector("[data-back]").onclick = () => location.hash="#/quotes";
  document.querySelector("[data-edit]").onclick = () => location.hash=`#/edit/${id}`;
  document.getElementById("detailCopy").onclick = () => copyLink(id);
  document.getElementById("previewLink").onclick = () => window.open(`#/o/${id}?t=${q.token}`,"_blank");
}

function editor(id = null) {
  editingId = id;
  const q = id ? quotes.find(x=>x.id===id) : {
    id: Date.now(), token: Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2),
    titulo:"", cliente:"", descricao:"", validade:"", ativo:true, cover:"",
    criado:new Date().toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"}),
    options:[{nome:"Opção A",descricao:"",recomendada:true,items:[{descricao:"",quantidade:1,valor:0}]}],
    views:[]
  };
  document.getElementById("app").innerHTML = shell(id?"Editar orçamento":"Novo orçamento", `
    <div style="margin-bottom:14px"><button class="btn" data-back>${icons.arrow}<span>Voltar</span></button></div>
    <div class="form-grid">
      <div>
        <section class="form-section">
          <div class="form-section-head"><h3>Dados do projeto</h3></div>
          <div class="form-section-body">
            <div class="fields">
              <div class="field"><label>Título do projeto *</label><input id="titulo" value="${q.titulo}" placeholder="Ex.: Sistema de som para evento"></div>
              <div class="field"><label>Nome do cliente *</label><input id="cliente" value="${q.cliente}" placeholder="Ex.: Grupo Horizonte"></div>
              <div class="field full"><label>Descrição do projeto</label><textarea id="descricao" placeholder="Descreva o projeto...">${q.descricao}</textarea></div>
              <div class="field"><label>Data de validade</label><input id="validade" type="date" value="${q.validade}"></div>
              <div class="field"><label>Status</label><select id="ativo"><option value="true" ${q.ativo?"selected":""}>Ativo</option><option value="false" ${!q.ativo?"selected":""}>Inativo</option></select></div>
            </div>
          </div>
        </section>
        <section class="form-section">
          <div class="form-section-head"><h3>Opções</h3><button class="btn" id="addOption">${icons.plus}<span>Adicionar opção</span></button></div>
          <div class="form-section-body" id="optionsEditor"></div>
        </section>
      </div>
      <aside>
        <section class="form-section">
          <div class="form-section-head"><h3>Imagem de capa</h3></div>
          <div class="form-section-body">
            <div class="cover-upload" id="coverPreview" style="${q.cover?`background-image:url('${q.cover}')`:""}">
              ${q.cover?"":`<div><strong>Adicionar imagem</strong><br><span>JPG ou PNG até 5 MB</span><br><button class="btn" id="coverBtn" style="margin-top:10px">Selecionar arquivo</button></div>`}
            </div>
            <input type="file" id="coverFile" accept="image/png,image/jpeg" hidden>
          </div>
        </section>
        <button class="btn btn-primary" id="saveQuote" style="width:100%;height:48px">Salvar orçamento</button>
        ${id?`<button class="btn" id="openPublic" style="width:100%;margin-top:8px">${icons.eye}<span>Pré-visualizar</span></button>`:""}
      </aside>
    </div>`);
  bindShell();
  document.querySelector("[data-back]").onclick = () => location.hash="#/quotes";
  renderOptionsEditor(q);
  document.getElementById("addOption").onclick = () => { q.options.push({nome:`Opção ${String.fromCharCode(65+q.options.length)}`,descricao:"",recomendada:false,items:[{descricao:"",quantidade:1,valor:0}]}); renderOptionsEditor(q); };
  document.getElementById("coverBtn")?.addEventListener("click",()=>document.getElementById("coverFile").click());
  document.getElementById("coverPreview").onclick = e => { if(q.cover || e.target.closest("button")) document.getElementById("coverFile").click(); };
  document.getElementById("coverFile").onchange = e => {
    const file=e.target.files[0]; if(!file)return;
    if(file.size>5*1024*1024){toast("A imagem deve ter até 5 MB");return;}
    const reader=new FileReader(); reader.onload=()=>{q.cover=reader.result;document.getElementById("coverPreview").style.backgroundImage=`url('${reader.result}')`;document.getElementById("coverPreview").innerHTML="";}; reader.readAsDataURL(file);
  };
  document.getElementById("saveQuote").onclick = async () => {
    q.titulo=document.getElementById("titulo").value.trim();
    q.cliente=document.getElementById("cliente").value.trim();
    q.descricao=document.getElementById("descricao").value.trim();
    q.validade=document.getElementById("validade").value;
    q.ativo=document.getElementById("ativo").value==="true";
    if(!q.titulo||!q.cliente){toast("Preencha título e cliente");return;}
    if(id) quotes=quotes.map(x=>x.id===id?q:x); else { q.cover=q.cover||coverDefault; quotes.unshift(q); }
    await save();
    window.dispatchEvent(new CustomEvent("quotes-updated"));
    location.hash=`#/quote/${q.id}`;
  };
  document.getElementById("openPublic")?.addEventListener("click",()=>window.open(`#/o/${q.id}?t=${q.token}`,"_blank"));
}

function renderOptionsEditor(q) {
  const root=document.getElementById("optionsEditor");
  root.innerHTML=q.options.map((opt,oi)=>`
    <div class="option-card" data-option="${oi}">
      <div class="option-card-head"><input value="${opt.nome}" data-opt-name><label class="check-label"><input type="checkbox" data-recommended ${opt.recomendada?"checked":""}> Recomendada</label><button class="row-action" data-remove-option ${q.options.length===1?"disabled":""}>${icons.trash}</button></div>
      <div class="option-card-body">
        <div class="field" style="margin-bottom:10px"><label>Descrição curta</label><input value="${opt.descricao||""}" data-opt-desc></div>
        ${opt.items.map((item,ii)=>`<div class="item-row"><input value="${item.descricao}" placeholder="Item" data-item-desc><input type="number" min="1" value="${item.quantidade}" data-item-qty><input type="number" min="0" value="${item.valor}" data-item-value><div class="subtotal">${money(item.quantidade*item.valor)}</div><button class="row-action" data-remove-item ${opt.items.length===1?"disabled":""}>${icons.trash}</button></div>`).join("")}
        <button class="btn" data-add-item>${icons.plus}<span>Adicionar item</span></button>
        <div class="option-total">Total da opção <strong>${money(optionTotal(opt))}</strong></div>
      </div>
    </div>`).join("");

  root.querySelectorAll("[data-option]").forEach(card=>{
    const oi=+card.dataset.option, opt=q.options[oi];
    card.querySelector("[data-opt-name]").oninput=e=>opt.nome=e.target.value;
    card.querySelector("[data-opt-desc]").oninput=e=>opt.descricao=e.target.value;
    card.querySelector("[data-recommended]").onchange=e=>{
      if(e.target.checked) q.options.forEach(o=>o.recomendada=false);
      opt.recomendada=e.target.checked;
      renderOptionsEditor(q);
    };
    card.querySelector("[data-remove-option]")?.addEventListener("click",()=>{if(q.options.length>1){q.options.splice(oi,1);renderOptionsEditor(q);}});
    card.querySelector("[data-add-item]").onclick=()=>{opt.items.push({descricao:"",quantidade:1,valor:0});renderOptionsEditor(q);};
    card.querySelectorAll(".item-row").forEach((row,ii)=>{
      const item=opt.items[ii];
      row.querySelector("[data-item-desc]").oninput=e=>item.descricao=e.target.value;
      row.querySelector("[data-item-qty]").oninput=e=>{item.quantidade=Number(e.target.value);row.querySelector(".subtotal").textContent=money(item.quantidade*item.valor);row.closest(".option-card").querySelector(".option-total strong").textContent=money(optionTotal(opt));};
      row.querySelector("[data-item-value]").oninput=e=>{item.valor=Number(e.target.value);row.querySelector(".subtotal").textContent=money(item.quantidade*item.valor);row.closest(".option-card").querySelector(".option-total strong").textContent=money(optionTotal(opt));};
      row.querySelector("[data-remove-item]")?.addEventListener("click",()=>{if(opt.items.length>1){opt.items.splice(ii,1);renderOptionsEditor(q);}});
    });
  });
}

async function publicPage(id, token) {
  let q;
  try {
    const response = await fetch(`/api/public/${id}?t=${encodeURIComponent(token)}`);
    if (!response.ok) {
      const error = await response.json();
      if (error.needsIdentification) return identificationPage(id, token);
      return invalidPage(error.error || "Link inválido");
    }
    q = await response.json();
  } catch {
    const localQuote = quotes.find(x => x.id === id && x.token === token);
    if (!localQuote) return invalidPage("Link inválido");
    q = localQuote;
  }
  document.getElementById("app").innerHTML=`<main class="public-page">
    <div class="public-cover" style="background-image:url('${q.cover||coverDefault}')">
      <div class="public-cover-brand"><div class="brand-mark">OI</div><div class="brand-name">OrçaLink<small>APARELHOS INTELIGENTES</small></div></div>
    </div>
    <div class="public-wrap">
      <div class="public-heading"><h1>${q.titulo}</h1><div class="meta">${q.cliente} · Emitido em ${q.criado||formatDate(q.validade)}</div><p class="public-description">${q.descricao}</p></div>
      <div class="public-options">${q.options.map(opt=>`<article class="quote-option ${opt.recomendada?"recommended":""}">
        ${opt.recomendada?`<div class="recommended-tag">Recomendado</div>`:""}
        <div class="quote-option-head"><h2>${opt.nome}</h2><p>${opt.descricao||""}</p></div>
        <div class="quote-items">${opt.items.map(item=>`<div class="quote-item"><span class="qty">${item.quantidade}×</span><span>${item.descricao}</span><strong>${money(item.quantidade*item.valor)}</strong></div>`).join("")}</div>
        <div class="quote-total"><span>Investimento total</span><strong>${money(optionTotal(opt))}</strong></div>
      </article>`).join("")}</div>
    </div>
    <footer class="public-footer"><span>OrçaLinkAparelhosInteligentes · atendimento@aparelhosinteligentes.com.br · (62) 98181-3899</span><span>Válido até ${formatDate(q.validade)} · Este acesso é registrado</span></footer>
  </main>`;
}

function identificationPage(id, token) {
    document.getElementById("app").innerHTML = `<main class="identification-page">
      <section class="identification-card">
        <div class="identification-brand"><div class="brand-mark">OI</div><div class="brand-name">OrçaLink<small>APARELHOS INTELIGENTES</small></div></div>
        <div class="identification-content">
          <span class="eyebrow">Acesso ao orçamento</span>
          <h1>Identifique-se para continuar</h1>
          <p>Informe seus dados para visualizar esta proposta.</p>
          <div class="document-tabs" id="documentTabs">
            <button type="button" class="document-tab active" data-document="cpf">CPF</button>
            <button type="button" class="document-tab" data-document="cnpj">CNPJ</button>
          </div>
          <div class="field"><label id="accessNameLabel">Nome completo *</label><input id="accessName" autocomplete="name" placeholder="Digite seu nome completo"></div>
          <div class="field"><label id="accessDocumentLabel">CPF *</label><input id="accessDocument" autocomplete="off" inputmode="numeric" maxlength="14" placeholder="000.000.000-00"></div>
          <label class="consent-label"><input type="checkbox" id="accessConsent"><span>Autorizo o registro deste acesso para controle e atendimento da proposta.</span></label>
          <button class="btn btn-primary identification-submit" id="accessSubmit">Acessar orçamento</button>
          <div class="identification-error" id="identificationError"></div>
        </div>
      </section>
    </main>`;

    let documentType = "cpf";
    const documentInput = document.getElementById("accessDocument");

    function formatDocument(value, type) {
      value = value.replace(/\D/g, "");
      if (type === "cpf") {
        return value.slice(0,11)
          .replace(/(\d{3})(\d)/, "$1.$2")
          .replace(/(\d{3})(\d)/, "$1.$2")
          .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      }
      return value.slice(0,14)
        .replace(/(\d{2})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1/$2")
        .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
    }

    document.querySelectorAll("[data-document]").forEach(tab=>{
      tab.onclick = () => {
        documentType = tab.dataset.document;
        document.querySelectorAll("[data-document]").forEach(item=>item.classList.toggle("active", item===tab));
        document.getElementById("accessNameLabel").textContent = documentType === "cpf" ? "Nome completo *" : "Razão social ou nome da empresa *";
        document.getElementById("accessName").placeholder = documentType === "cpf" ? "Digite seu nome completo" : "Digite o nome da empresa";
        document.getElementById("accessDocumentLabel").textContent = documentType === "cpf" ? "CPF *" : "CNPJ *";
        documentInput.placeholder = documentType === "cpf" ? "000.000.000-00" : "00.000.000/0000-00";
        documentInput.maxLength = documentType === "cpf" ? 14 : 18;
        documentInput.value = "";
      };
    });
    documentInput.oninput = () => {
      documentInput.value = formatDocument(documentInput.value, documentType);
    };

    document.getElementById("accessSubmit").onclick = async () => {
      const button = document.getElementById("accessSubmit");
      const error = document.getElementById("identificationError");
      button.disabled = true;
      error.textContent = "";
      try {
        const response = await fetch(`/api/public/${id}/identify?t=${encodeURIComponent(token)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: document.getElementById("accessName").value,
            tipoDocumento: documentType,
            documento: documentInput.value,
            consentimento: document.getElementById("accessConsent").checked
          })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Não foi possível identificar o acesso");
        await publicPage(id, token);
      } catch (exception) {
        error.textContent = exception.message;
        button.disabled = false;
      }
    };
}

function invalidPage(message) {
  document.getElementById("app").innerHTML=`<main class="error-page"><div class="error-card"><div class="error-icon">!</div><h1>${message}</h1><p>ACESSE O LINK NOVAMENTE OU ENTRE EM CONTATO COM O VENDEDOR.</p></div></main>`;
}
function notFound(){invalidPage("Link inválido");}

function bindShell(){
  document.querySelector("[data-action='new']")?.addEventListener("click",()=>location.hash="#/new");
  document.querySelectorAll("[data-route]").forEach(button=>{
    button.addEventListener("click",()=>location.hash=button.dataset.route);
  });
  document.getElementById("mobileMenu")?.addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
}

function login() {
  document.getElementById("app").innerHTML=`<main class="login-page">
    <section class="login-hero"><div class="brand"><div class="brand-mark">OI</div><div class="brand-name">OrçaLink<small>APARELHOS INTELIGENTES</small></div></div><div class="login-hero-copy"><h1>Orçamentos inteligentes para projetos inteligentes.</h1><p>Crie propostas claras, acompanhe o interesse dos seus clientes e mantenha cada projeto atualizado em um único link.</p></div></section>
    <section class="login-box"><h2>Bem-vindo</h2><p>Acesse o painel de orçamentos</p><div class="field"><label>E-mail</label><input id="email" type="email" value="admin@orcalink.com"></div><div class="field"><label>Senha</label><input id="password" type="password" value="••••••••"></div><button class="btn btn-primary" id="loginBtn">Entrar no painel</button></section>
  </main>`;
  document.getElementById("loginBtn").onclick=()=>location.hash="#/overview";
}

async function refreshQuotes() {
  try {
    const response = await fetch("/api/quotes");
    if (response.ok) {
      const serverQuotes = await response.json();
      if (Array.isArray(serverQuotes)) {
        quotes = serverQuotes;
        localStorage.setItem("aci_quotes", JSON.stringify(quotes));
      }
    }
  } catch {}
}

async function route() {
  let hash=location.hash.replace(/^#/,"")||"/";
  if(hash.startsWith("/o/")){
    const parts=hash.split("?t=");
    const id=Number(parts[0].split("/")[2]);
    publicPage(id,parts[1]);
  } else if(hash==="/login") login();
  else if(hash==="/new") editor();
  else if(hash.startsWith("/edit/")) editor(Number(hash.split("/")[2]));
  else if(hash.startsWith("/quote/")) detail(Number(hash.split("/")[2]));
  else {
    await refreshQuotes();
    if(hash==="/dashboard") dashboardPage();
    else if(hash==="/quotes") quotesPage();
    else overviewPage();
  }
}

async function initializeApp() {
  try {
    const response = await fetch("/api/quotes");
    if (response.ok) {
      const serverQuotes = await response.json();
      if (serverQuotes.length) {
        quotes = serverQuotes;
        localStorage.setItem("aci_quotes", JSON.stringify(quotes));
      } else {
        quotes = JSON.parse(localStorage.getItem("aci_quotes") || "null") || seedQuotes;
        await save();
      }
    }
  } catch {}

  window.addEventListener("hashchange",route);
  window.addEventListener("quotes-updated", () => route());
  setInterval(() => {
    const hash = location.hash.replace(/^#/,"") || "/";
    if (hash === "/dashboard" || hash === "/overview" || hash === "/quotes" || hash === "/") route();
  }, 2000);
  route();
}

initializeApp();
