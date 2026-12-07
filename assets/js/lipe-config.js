(function () {
  "use strict";
  const P = window.AKPhone;
  if (!P) return;
  const { APPS, RUN, S, SITES, save, drawHome, icons, bar, ic, esc, openApp } = P;

  // Fresh storage namespace: don't inherit the original demo author's sample data.
  try { localStorage.removeItem("ak-phone-v1"); } catch (e) {}
  S.notes = [];
  S.installed = [];
  S.wall = 1;
  S.theme = "dark";
  save();

  // Public shortcuts belonging to Lipe.
  Object.keys(SITES).forEach((key) => delete SITES[key]);
  Object.assign(SITES, {
    blog: { n: "Blog", full: "Felipe Came · Blog", url: "https://felipecame.blogspot.com/", i: "book-open", c: "#e5a34d", d: "Blog pessoal de Lipe." },
    tudologia: { n: "Tudologia", full: "Tudologia", url: "https://monumental-mermaid-973adf.netlify.app/", i: "database", c: "#6f9fbd", d: "Sistema fictício de registros e documentação." },
    instagram: { n: "Instagram", full: "Instagram · @fvlpskitty", url: "https://www.instagram.com/fvlpskitty/", i: "instagram", c: "#d64b83", d: "Perfil de Lipe no Instagram." }
  });

  Object.assign(APPS, {
    browser: { n: "Chrome", i: "globe", c: "#4285f4" },
    store: { n: "Play Store", i: "play", c: "#18a879" },
    settings: { n: "Configurações", i: "settings", c: "#777985" },
    phone: { n: "Telefone", i: "phone", c: "#2f9b62" },
    messages: { n: "Mensagens", i: "message-circle", c: "#3288ed" },
    camera: { n: "Câmera", i: "camera", c: "#4a4b52" },
    gallery: { n: "Galeria", i: "images", c: "#d58b52" },
    maps: { n: "Maps", i: "map-pin", c: "#3e9b70" },
    weather: { n: "Clima", i: "cloud-sun", c: "#4d9ed8" },
    clock: { n: "Relógio", i: "clock", c: "#5579cf" },
    calc: { n: "Calculadora", i: "calculator", c: "#5b5d66" },
    calendar: { n: "Calendário", i: "calendar-days", c: "#4787dc" },
    notes: { n: "Notas", i: "notebook-pen", c: "#d79a45" },
    files: { n: "Arquivos", i: "folder", c: "#548edb" },
    assistant: { n: "Assistente", i: "sparkles", c: "#7771d9" },
    music: { n: "Spotify", i: "music-2", c: "#1db954" },
    videos: { n: "YouTube", i: "play", c: "#ed2525" },
    device: { n: "Sobre o aparelho", i: "smartphone", c: "#66717c" },
    qr: { n: "Leitor QR", i: "qr-code", c: "#3a936c" },
    speed: { n: "Internet", i: "gauge", c: "#368cc0" },
    instagram: { n: "Instagram", i: "instagram", c: "#d64b83" },
    tiktok: { n: "TikTok", i: "music-2", c: "#17171b" },
    twitch: { n: "Twitch", i: "gamepad-2", c: "#9146ff" },
    shopee: { n: "Shopee", i: "shopping-bag", c: "#ee4d2d" },
    netflix: { n: "Netflix", i: "clapperboard", c: "#e50914" },
    discord: { n: "Discord", i: "messages-square", c: "#5865f2" },
    gmail: { n: "Gmail", i: "mail", c: "#ea4335" },
    telegram: { n: "Telegram", i: "send", c: "#229ed9" },
    reddit: { n: "Reddit", i: "message-circle", c: "#ff4500" },
    pinterest: { n: "Pinterest", i: "pin", c: "#bd081c" }
  });

  const tabs = {
    instagram: ["Perfil", "Publicações", "Stories", "Salvos", "Curtidos", "Mensagens"],
    tiktok: ["Perfil", "Vídeos", "Curtidos", "Favoritos"],
    twitch: ["Canal", "Sobre", "Vídeos", "Clipes", "Chat"],
    shopee: ["Meu perfil", "Pedidos", "A caminho", "Avaliações", "Vistos recentemente", "Favoritos"],
    netflix: ["Perfil", "Continuar assistindo", "Minha lista", "Histórico"],
    discord: ["Servidores", "Canais", "Mensagens"],
    gmail: ["Caixa de entrada", "Enviados", "Rascunhos", "Arquivados"],
    telegram: ["Conversas", "Contatos", "Arquivadas"],
    reddit: ["Perfil", "Publicações", "Comentários", "Salvos"],
    pinterest: ["Perfil", "Pastas", "Salvos"],
    music: ["Perfil", "Playlists", "Ouvidas recentemente", "Curtidas"],
    videos: ["Canal", "Vídeos", "Playlists", "Histórico", "Assistir mais tarde"]
  };
  const profileTab = { instagram: 0, tiktok: 0, twitch: 0, netflix: 0, reddit: 0, pinterest: 0, shopee: 0, music: 0, videos: 0 };

  function createExploreApp(id) {
    const title = APPS[id].n;
    const appTabs = tabs[id];
    let active = 0;
    const render = (el) => {
      const isProfile = active === (profileTab[id] ?? -1);
      let content;
      if (isProfile && profileTab[id] !== -1) {
        content = `<div class="lipe-profile"><div class="lipe-avatar">L</div><h3>Lipe</h3>${id === "instagram" ? "<p>@fvlpskitty</p>" : "<p>Perfil pessoal</p>"}</div><div class="lipe-empty">${ic("user-round")}<b>Perfil</b><span>Os detalhes e conteúdos desta conta serão preenchidos com a história do personagem.</span></div>`;
      } else {
        content = `<div class="lipe-empty">${ic("folder-open")}<b>${esc(appTabs[active] || title)}</b><span>Esta seção está preparada para receber o conteúdo fictício da conta de Lipe.</span></div>`;
      }
      el.innerHTML = bar(title) + `<div class="lipe-app-tabs">${appTabs.map((name, i) => `<button type="button" data-lipe-tab="${i}" class="${active === i ? "is-on" : ""}">${esc(name)}</button>`).join("")}</div><div class="dapp-body">${content}</div>`;
      icons();
    };
    return (el) => {
      el.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-lipe-tab]");
        if (tab) { active = +tab.dataset.lipeTab; render(el); }
      });
      render(el);
      return { back: () => { if (active !== 0) { active = 0; render(el); return true; } return false; } };
    };
  }
  Object.keys(tabs).forEach((id) => { RUN[id] = createExploreApp(id); });

  RUN.phone = (el) => {
    el.innerHTML = bar("Telefone") + `<div class="dapp-body"><div class="lipe-empty">${ic("contact-round")}<b>Contatos</b><span>A agenda de contatos será preenchida com os personagens da história. Nenhuma ligação real será feita.</span></div></div>`;
    return {};
  };
  RUN.messages = (el) => {
    el.innerHTML = bar("Mensagens") + `<div class="dapp-body"><div class="lipe-empty">${ic("message-circle")}<b>Nenhuma conversa</b><span>As conversas e os grupos de Lipe aparecerão aqui.</span></div></div>`;
    return {};
  };
  RUN.assistant = (el) => {
    const log = [{ me: false, t: "Sou o assistente deste aparelho. Você pode pedir para abrir um aplicativo." }];
    const render = () => {
      el.innerHTML = bar("Assistente") + `<div class="dapp-body"><div class="das__log">${log.map((m) => `<p class="dmsg__b${m.me ? " is-me" : ""}">${esc(m.t)}</p>`).join("")}</div><div class="das__chips">${["Abrir Instagram", "Abrir TikTok", "Abrir Twitch", "Abrir Shopee"].map((v) => `<button type="button" data-assist="${v}">${v}</button>`).join("")}</div></div>`;
      icons();
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-assist]");
      if (!b) return;
      const id = b.dataset.assist.toLowerCase().replace("abrir ", "");
      log.push({ me: true, t: b.dataset.assist }, { me: false, t: "Abrindo " + b.dataset.assist.replace("Abrir ", "") + "." });
      render();
      setTimeout(() => openApp(id), 250);
    });
    render();
    return {};
  };
  RUN.store = (el) => {
    const ids = ["instagram","tiktok","twitch","shopee","netflix","discord","gmail","telegram","reddit","pinterest"];
    el.innerHTML = bar("Play Store") + `<div class="dapp-body"><p class="dst__note">Aplicativos disponíveis neste aparelho</p><ul class="dst__list">${ids.map((id) => `<li><div class="dst__row"><span class="dapp__ic" style="--c:${APPS[id].c}">${ic(APPS[id].i)}</span><span class="dst__tx"><b>${esc(APPS[id].n)}</b><small>Aplicativo fictício do aparelho</small></span></div><span class="dst__btn is-open">Instalado</span></li>`).join("")}</ul></div>`;
    icons();
    return {};
  };
  RUN.gallery = (el) => {
    el.innerHTML = bar("Galeria") + `<div class="dapp-body"><div class="lipe-empty">${ic("images")}<b>Galeria vazia</b><span>Fotos, vídeos, capturas de tela e álbuns serão adicionados aqui.</span></div></div>`;
    return {};
  };
  RUN.files = (el) => {
    el.innerHTML = bar("Arquivos") + `<div class="dapp-body"><div class="lipe-empty">${ic("folder")}<b>Arquivos do aparelho</b><span>Documentos, downloads e pastas pessoais serão adicionados aqui.</span></div></div>`;
    return {};
  };
  RUN.maps = (el) => {
    el.innerHTML = bar("Maps") + `<div class="dapp-body"><div class="lipe-empty">${ic("map")}<b>Mapas</b><span>Os lugares salvos e pesquisas de Lipe serão adicionados aqui.</span></div></div>`;
    return {};
  };
  RUN.weather = (el) => {
    el.innerHTML = bar("Clima") + `<div class="dapp-body"><div class="lipe-empty">${ic("cloud-sun")}<b>Localização não definida</b><span>O clima será configurado quando definirmos onde Lipe mora.</span></div></div>`;
    return {};
  };
  RUN.device = (el) => {
    el.innerHTML = bar("Sobre o aparelho") + `<div class="dapp-body"><div class="dset__hero">${ic("smartphone")}<b>Android</b><small>Dispositivo pessoal de Lipe · simulação web</small></div><div class="dset__info"><small>Sistema</small><b>Android 16 · interface fictícia</b></div><div class="dset__info"><small>Modelo</small><b>Personalizado</b></div></div>`;
    icons();
    return {};
  };
  RUN.qr = (el) => {
    el.innerHTML = bar("Leitor QR") + `<div class="dapp-body"><div class="lipe-empty">${ic("qr-code")}<b>Leitor de QR</b><span>O leitor poderá ser ativado quando definirmos se haverá códigos e pistas nesta história.</span></div></div>`;
    return {};
  };

  const glance = document.getElementById("dGlanceWx");
  if (glance) glance.innerHTML = ic("smartphone") + "Celular pessoal de Lipe";
  const owner = document.querySelector(".dsos__info span");
  if (owner) owner.textContent = "Lipe · aparelho fictício";
  const bootLogo = document.querySelector(".dboot__logo");
  if (bootLogo) bootLogo.textContent = "L";
  const bootName = document.querySelector(".dboot small");
  if (bootName) bootName.textContent = "Lipe Android";

  drawHome();
  icons();
})();