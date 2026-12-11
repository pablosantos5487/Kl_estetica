/**
 * KL Estética — site-amostra | script.js
 * ============================================================
 * - Menu mobile, filtros de procedimentos, comparador
 *   antes/depois (demonstração), formulário de agendamento
 *   (solicitação via WhatsApp — nunca confirmação) e
 *   animações GSAP + ScrollTrigger.
 * - Dados estruturados em assets/js/data.js (KL_DATA).
 * - ACESSIBILIDADE/MOVIMENTO: nada é escondido no CSS base;
 *   as animações de entrada usam gsap.set() apenas quando o
 *   JS roda E o usuário não pediu movimento reduzido.
 *   Sem JS, todo o conteúdo fica visível.
 */

(function () {
  "use strict";

  const data = window.KL_DATA;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Menu mobile ---------- */
  const menuToggle = $("#menu-toggle");
  const mainNav = $("#main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.getAttribute("data-open") === "true";
      mainNav.setAttribute("data-open", String(!open));
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.textContent = open ? "Menu" : "Fechar";
    });
    $$("a", mainNav).forEach((link) =>
      link.addEventListener("click", () => {
        mainNav.setAttribute("data-open", "false");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      })
    );
  }

  /* ---------- Filtros de procedimentos ---------- */
  const filterButtons = $$(".filter-btn");
  const procCards = $$(".proc-card");
  const procCount = $("#proc-count");

  function aplicarFiltro(categoria) {
    let visiveis = 0;
    procCards.forEach((card) => {
      const mostra = categoria === "todos" || card.dataset.categoria === categoria;
      card.hidden = !mostra;
      if (mostra) visiveis += 1;
    });
    filterButtons.forEach((btn) =>
      btn.setAttribute("aria-pressed", String(btn.dataset.filtro === categoria))
    );
    if (procCount) {
      procCount.textContent =
        categoria === "todos"
          ? `${visiveis} procedimentos`
          : `${visiveis} procedimento(s) nesta categoria`;
    }
  }

  // Contadores nos botões de filtro, a partir de KL_DATA.
  if (data && filterButtons.length) {
    filterButtons.forEach((btn) => {
      const cat = btn.dataset.filtro;
      const total =
        cat === "todos"
          ? data.procedimentos.length
          : data.procedimentos.filter((p) => p.categoria === cat).length;
      const countEl = $(".count", btn);
      if (countEl) countEl.textContent = `(${total})`;
      btn.addEventListener("click", () => aplicarFiltro(cat));
    });
    aplicarFiltro("todos");
  }

  /* ---------- Botões "Agendar" por procedimento / profissional ----------
     Preenchem o formulário e rolam até ele, com a mensagem
     pré-preenchida (procedimento + profissional). */
  function preSelecionar(procedimentoId, profissionalId) {
    const form = $("#form-agendamento");
    if (!form) return;
    const selProc = $("#campo-procedimento");
    const selProf = $("#campo-profissional");
    if (procedimentoId && selProc) selProc.value = procedimentoId;
    if (profissionalId && selProf) selProf.value = profissionalId;
    form.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    const alvo = selProc && procedimentoId ? selProc : selProf;
    if (alvo) alvo.focus({ preventScroll: true });
  }

  $$("[data-agendar-procedimento]").forEach((btn) =>
    btn.addEventListener("click", () =>
      preSelecionar(btn.dataset.agendarProcedimento, btn.dataset.agendarProfissional)
    )
  );
  $$("[data-agendar-profissional]").forEach((btn) =>
    btn.addEventListener("click", () => preSelecionar("", btn.dataset.agendarProfissional))
  );

  /* ---------- Comparador antes/depois (demonstração) ---------- */
  const compare = $("#comparador");
  if (compare) {
    const range = $("#compare-range");
    const afterWrap = $("#compare-after");
    const handle = $("#compare-handle");
    const setCompare = (pct) => {
      const v = Math.max(2, Math.min(98, pct));
      // O wrap ocupa sempre 100% (a imagem "depois" tem a largura
      // do contêiner, igual à "antes"); o recorte é o clip-path.
      afterWrap.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      handle.style.left = `${v}%`;
      if (range) range.value = String(v);
      range.setAttribute("aria-valuenow", String(Math.round(v)));
    };
    if (range) {
      range.addEventListener("input", () => setCompare(Number(range.value)));
      // Arrastar com o mouse/toque sobre a imagem também move o divisor.
      let arrastando = false;
      const pctFromEvent = (e) => {
        const rect = compare.getBoundingClientRect();
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        return ((x - rect.left) / rect.width) * 100;
      };
      compare.addEventListener("pointerdown", (e) => { arrastando = true; setCompare(pctFromEvent(e)); });
      compare.addEventListener("pointermove", (e) => { if (arrastando) setCompare(pctFromEvent(e)); });
      window.addEventListener("pointerup", () => { arrastando = false; });
    }
  }

  /* ---------- Formulário de agendamento ----------
     Monta a mensagem e abre o WhatsApp. É SOLICITAÇÃO:
     não reserva nem confirma horário. */
  const form = $("#form-agendamento");
  if (form && data) {
    const selProc = $("#campo-procedimento");
    const selProf = $("#campo-profissional");
    const inputNome = $("#campo-nome");
    const inputTel = $("#campo-telefone");
    const inputData = $("#campo-data");
    const selPeriodo = $("#campo-periodo");
    const inputObs = $("#campo-observacoes");
    const checkValor = $("#campo-so-valor");
    const success = $("#form-success");
    const hoje = new Date();
    const isoHoje = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
    inputData.min = isoHoje;

    // Preenche os selects a partir de KL_DATA (fonte única de dados).
    data.procedimentos.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.nome;
      selProc.appendChild(opt);
    });
    data.profissionais.forEach((prof) => {
      const opt = document.createElement("option");
      opt.value = prof.id;
      opt.textContent = prof.nome;
      selProf.appendChild(opt);
    });
    data.periodos.forEach((per) => {
      const opt = document.createElement("option");
      opt.value = per;
      opt.textContent = per;
      selPeriodo.appendChild(opt);
    });

    // "Quero apenas saber o valor": data/período deixam de ser obrigatórios.
    const grupoData = $("#grupo-data");
    const grupoPeriodo = $("#grupo-periodo");
    function atualizarModoValor() {
      const soValor = checkValor.checked;
      inputData.required = !soValor;
      selPeriodo.required = !soValor;
      [grupoData, grupoPeriodo].forEach((g) => {
        if (g) g.style.opacity = soValor ? "0.55" : "1";
      });
      limparErro(inputData);
      limparErro(selPeriodo);
    }
    checkValor.addEventListener("change", atualizarModoValor);

    function setErro(campo, msg) {
      const errEl = $(`#erro-${campo.id.replace("campo-", "")}`);
      if (errEl) errEl.textContent = msg || "";
      campo.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }
    function limparErro(campo) { setErro(campo, ""); }
    [selProc, selProf, inputNome, inputTel, inputData, selPeriodo].forEach((c) =>
      c.addEventListener("input", () => limparErro(c))
    );

    // Máscara leve de telefone (apenas formatação visual).
    inputTel.addEventListener("input", () => {
      const digitos = inputTel.value.replace(/\D/g, "").slice(0, 11);
      let formatado = digitos;
      if (digitos.length > 2) {
        const resto = digitos.slice(2);
        if (digitos.length <= 10) {
          formatado = `(${digitos.slice(0, 2)}) ${resto.slice(0, 4)}${resto.length > 4 ? "-" + resto.slice(4) : ""}`;
        } else {
          formatado = `(${digitos.slice(0, 2)}) ${resto.slice(0, 5)}-${resto.slice(5)}`;
        }
      }
      inputTel.value = formatado;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Nova tentativa: esconde a mensagem de sucesso anterior,
      // para ela não ficar visível junto a erros de validação.
      if (success) success.hidden = true;
      let valido = true;
      const soValor = checkValor.checked;

      if (!selProc.value) valido = setErro(selProc, "Selecione o procedimento desejado.") && valido;
      if (!selProf.value) valido = setErro(selProf, 'Selecione a profissional de preferência ou "Sem preferência".') && valido;

      const nome = inputNome.value.trim();
      if (!nome) valido = setErro(inputNome, "Informe seu nome completo.") && valido;
      else if (nome.replace(/\s/g, "").length < 3 || !nome.includes(" ")) valido = setErro(inputNome, "Informe seu nome completo.") && valido;

      const digitosTel = inputTel.value.replace(/\D/g, "");
      if (!digitosTel) valido = setErro(inputTel, "Informe seu telefone com DDD.") && valido;
      else if (digitosTel.length < 10 || digitosTel.length > 11) valido = setErro(inputTel, "Informe um telefone válido com DDD (somente números, com 10 ou 11 dígitos).") && valido;

      if (!soValor) {
        if (!inputData.value) valido = setErro(inputData, "Informe a data desejada.") && valido;
        else if (inputData.value < isoHoje) valido = setErro(inputData, "Escolha uma data a partir de hoje.") && valido;
        if (!selPeriodo.value) valido = setErro(selPeriodo, "Selecione o período desejado.") && valido;
      }

      if (!valido) {
        const primeiroErro = $("[aria-invalid='true']", form);
        if (primeiroErro) primeiroErro.focus();
        return;
      }

      const proc = data.procedimentos.find((p) => p.id === selProc.value);
      const prof =
        selProf.value === "sem-preferencia"
          ? { nome: "Sem preferência" }
          : data.profissionais.find((p) => p.id === selProf.value);
      const dataFormatada = inputData.value
        ? inputData.value.split("-").reverse().join("/")
        : "A combinar";
      const dados = {
        procedimento: proc ? proc.nome : selProc.value,
        profissional: prof ? prof.nome : selProf.value,
        nome,
        telefone: inputTel.value.trim(),
        data: dataFormatada,
        periodo: selPeriodo.value || "A combinar",
        observacoes: inputObs.value.trim(),
      };
      const mensagem = soValor
        ? data.montarMensagemValor(dados)
        : data.montarMensagemWhatsApp(dados);
      const url = `${data.clinica.whatsappUrl}?text=${encodeURIComponent(mensagem)}`;
      const janela = window.open(url, "_blank", "noopener");
      if (!janela) {
        alert("Não foi possível abrir o WhatsApp. Tente novamente ou chame diretamente no número informado na página de contato.");
        return;
      }
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      }
    });
  }

  /* ---------- Animações cinematográficas (GSAP + ScrollTrigger) ----------
     Só com JS e sem prefers-reduced-motion. O CSS base não esconde
     nada: sem GSAP ou sem JS, o conteúdo aparece normalmente. */
  function initAnimations() {
    if (reducedMotion || typeof window.gsap === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scroll dos links de âncora via GSAP (respeita o header fixo).
    // Se o GSAP/ScrollToPlugin não carregar, não bloqueia o clique:
    // deixa a rolagem nativa (scroll-behavior: smooth no CSS) agir.
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const alvo = document.querySelector(link.getAttribute("href"));
        if (!alvo || alvo.id === "") return;
        if (typeof window.gsap === "undefined" || !gsap.plugins || !gsap.plugins.getPlugin("ScrollToPlugin")) return;
        e.preventDefault();
        try {
          gsap.to(window, {
            duration: 1,
            ease: "power2.inOut",
            scrollTo: { y: alvo, offsetY: 84 },
          });
        } catch (err) {
          alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Reveal suave por seção (conteúdo já visível no CSS; o GSAP
    // apenas anima a partir de um estado inicial aplicado via JS).
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%" },
      });
    });

    // Parallax do hero (imagem de fundo).
    const heroImg = $(".hero-bg");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    }

    // Profissionais empilhadas: o empilhamento é feito em CSS
    // (position: sticky no desktop, ver style.css) — sem pin do GSAP.

    // Contadores animados da faixa de números.
    $$(".stat-num").forEach((el) => {
      const alvo = Number(el.dataset.to || el.textContent);
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: () => {
          gsap.fromTo(el, { innerText: 0 }, { innerText: alvo, duration: 1.4, snap: { innerText: 1 }, ease: "power2.out" });
        },
      });
    });

    // Tilt 3D nos cartões — SÓ com mouse (pointer fino). No celular o
    // toque é rolagem: inclinar o cartão ao rolar deixava os cartões de
    // procedimentos tortos, em diagonal. Sem tilt no toque.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $$(".proc-card, .pro-card, .result-card").forEach((card) => {
        const aplicar = (x, y) => {
          const r = card.getBoundingClientRect();
          const rx = ((y - r.top) / r.height - 0.5) * -12;
          const ry = ((x - r.left) / r.width - 0.5) * 14;
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
          card.style.boxShadow = "0 30px 60px rgba(105, 85, 72, 0.25)";
        };
        card.addEventListener("mousemove", (e) => aplicar(e.clientX, e.clientY));
        card.addEventListener("mouseleave", () => { card.style.transform = ""; card.style.boxShadow = ""; });
      });
    }

    // Entrada dos cartões: subida suave e uniforme, sem atraso por
    // coluna (o atraso formava uma onda diagonal ao chegar na seção).
    gsap.utils.toArray(".proc-card, .pro-card, .result-card").forEach((card) => {
      gsap.from(card, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 92%" },
      });
    });
  }

  // GSAP vem do CDN; se falhar, o site segue 100% funcional sem animação.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAnimations);
  } else {
    initAnimations();
  }

  // A4: botão flutuante de WhatsApp some enquanto o hero está
  // visível (no celular ele cobria o botão do hero).
  const whatsappFloat = $(".whatsapp-float");
  const heroSection = $(".hero");
  if (whatsappFloat && heroSection && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        const visivel = entries[0] && entries[0].isIntersecting;
        whatsappFloat.classList.toggle("float-hidden", !!visivel && window.innerWidth <= 640);
      },
      { threshold: 0.05 }
    ).observe(heroSection);
  }

  // Ano corrente no rodapé.
  const ano = $("#ano-atual");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
