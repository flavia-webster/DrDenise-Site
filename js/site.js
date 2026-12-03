/* Dra. Denise Pellegrini · site.js
   Menu do celular, WhatsApp, vídeo em loop e ano no rodapé. Sem bibliotecas. */
(function () {
  "use strict";

  /* ===== WhatsApp: troque os números AQUI (só dígitos, com 55 + DDD) ===== */
  var WHATSAPP = {
    consultorio: {
      numero: "5551993877345", // (51) 99387-7345 · secretária Pâmela
      mensagem: "Olá! Vim pelo site e gostaria de agendar uma consulta com a Dra. Denise Pellegrini."
    },
    procedimentos: {
      numero: "5551996312499", // (51) 99631-2499 · procedimentos
      mensagem: "Olá! Vim pelo site. Tenho indicação de procedimento e gostaria de agendar com a Dra. Denise Pellegrini."
    }
  };

  document.documentElement.classList.remove("no-js");

  function linkWhatsApp(tipo) {
    var c = WHATSAPP[tipo];
    return c ? "https://wa.me/" + c.numero + "?text=" + encodeURIComponent(c.mensagem) : null;
  }

  document.querySelectorAll("a[data-wa]").forEach(function (a) {
    var href = linkWhatsApp(a.getAttribute("data-wa"));
    if (href) a.setAttribute("href", href);
  });

  /* ===== Ano no rodapé ===== */
  document.querySelectorAll("[data-ano]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ===== Menu do celular ===== */
  var botao = document.querySelector(".topo__menu-btn");
  var menu = document.getElementById("menu");
  if (botao && menu) {
    var desktop = window.matchMedia("(min-width: 960px)");

    function focaveis() {
      return [botao].concat(Array.prototype.slice.call(menu.querySelectorAll("a[href], button:not([disabled])")));
    }
    function abrir() {
      menu.classList.add("aberto");
      botao.setAttribute("aria-expanded", "true");
      botao.querySelector(".topo__menu-texto").textContent = "Fechar";
      document.body.classList.add("menu-aberto");
      var primeiro = menu.querySelector("a[href]");
      if (primeiro) primeiro.focus();
    }
    function fechar(devolverFoco) {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
      botao.querySelector(".topo__menu-texto").textContent = "Menu";
      document.body.classList.remove("menu-aberto");
      if (devolverFoco) botao.focus();
    }
    function aberto() { return botao.getAttribute("aria-expanded") === "true"; }

    botao.addEventListener("click", function () { aberto() ? fechar(false) : abrir(); });

    document.addEventListener("keydown", function (e) {
      if (!aberto()) return;
      if (e.key === "Escape") { e.preventDefault(); fechar(true); return; }
      if (e.key === "Tab") {
        var itens = focaveis();
        var primeiro = itens[0], ultimo = itens[itens.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
        else if (itens.indexOf(document.activeElement) === -1) { e.preventDefault(); primeiro.focus(); }
      }
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a") && aberto()) fechar(false);
    });

    var aoMudar = function () { if (desktop.matches && aberto()) fechar(false); };
    if (desktop.addEventListener) desktop.addEventListener("change", aoMudar);
    else if (desktop.addListener) desktop.addListener(aoMudar);
  }

  /* ===== Vídeo em loop ===== */
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".video-loop").forEach(function (fig) {
    var video = fig.querySelector("video");
    var btn = fig.querySelector(".video-pausa");
    if (!video || !btn) return;
    var rotulo = btn.querySelector(".video-pausa__texto") || btn;
    var pausadoPeloUsuario = false;

    video.muted = true; // garante reprodução automática no iPhone

    function marcar(pausado) {
      btn.setAttribute("aria-pressed", pausado ? "true" : "false");
      rotulo.textContent = pausado ? "Reproduzir vídeo" : "Pausar vídeo";
    }
    function tocar() {
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () { marcar(true); });
    }

    if (reduzir) {
      // Movimento reduzido: começa pausado, mostrando o pôster.
      pausadoPeloUsuario = true;
      video.autoplay = false;
      video.removeAttribute("autoplay");
      video.pause();
      video.load();
      marcar(true);
    } else {
      marcar(false);
    }

    btn.addEventListener("click", function () {
      // Segue a intenção de quem clicou, não o estado momentâneo do vídeo
      // (ele pode ter sido pausado sozinho ao sair da tela).
      if (pausadoPeloUsuario) { pausadoPeloUsuario = false; tocar(); marcar(false); }
      else { pausadoPeloUsuario = true; video.pause(); marcar(true); }
    });

    video.addEventListener("play", function () { marcar(false); });
    video.addEventListener("pause", function () { if (pausadoPeloUsuario) marcar(true); });

    // Pausa fora da tela e retoma ao voltar (poupa bateria e dados).
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) { if (!pausadoPeloUsuario && video.paused) tocar(); }
          else if (!video.paused) { video.pause(); }
        });
      }, { threshold: 0 }).observe(video);
    }
  });
})();
