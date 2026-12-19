/* Proeza: interacción y animación
   Momentos de movimiento (pocos y con intención):
   1. Entrada del hero: las letras de "Proeza" se levantan, la foto se pega como un sticker.
   2. La línea de tiempo se dibuja mientras haces scroll.
   3. Los corazones de los principios terminan de llenarse.
   4. "Lo personal es político" se endereza con el scroll; la cinta acelera con la velocidad del scroll.
   Todo lo demás responde a acciones de la persona (menú, acordeón, formulario). */

(() => {
  const raiz = document.documentElement;
  const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Correo de contacto: reemplazar por el correo oficial de Proeza */
  const CORREO_CONTACTO = "hola@proeza.org";

  /* ---------- Menú móvil ---------- */
  const menuBoton = $("[data-menu-boton]");
  const menu = $("[data-menu]");
  const cerrarMenu = () => {
    menuBoton.setAttribute("aria-expanded", "false");
    menu.classList.remove("esta-abierto");
    document.body.style.overflow = "";
  };
  menuBoton.addEventListener("click", () => {
    const abierto = menuBoton.getAttribute("aria-expanded") === "true";
    menuBoton.setAttribute("aria-expanded", String(!abierto));
    menu.classList.toggle("esta-abierto", !abierto);
    document.body.style.overflow = abierto ? "" : "hidden";
    if (!abierto) menu.querySelector("a").focus({ preventScroll: true });
  });
  $$("a", menu).forEach(a => a.addEventListener("click", cerrarMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("esta-abierto")) { cerrarMenu(); menuBoton.focus(); }
  });

  /* ---------- Acordeón de programas ---------- */
  const programas = $$(".programa");
  const ponerEstado = (li, abierto) => {
    li.classList.toggle("esta-abierto", abierto);
    $(".programa__boton", li).setAttribute("aria-expanded", String(abierto));
    const panel = $(".programa__panel", li);
    if (abierto) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
  };
  programas.forEach(li => {
    ponerEstado(li, li.classList.contains("esta-abierto"));
    $(".programa__boton", li).addEventListener("click", () => {
      const abrir = !li.classList.contains("esta-abierto");
      programas.forEach(otro => ponerEstado(otro, otro === li ? abrir : false));
    });
  });

  /* ---------- Formulario ---------- */
  const form = $("[data-formulario]");
  const estado = $("[data-estado]");
  const interes = $("#f-interes");
  $$("[data-tema]").forEach(a => a.addEventListener("click", () => { interes.value = a.dataset.tema; }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = form.nombre, correo = form.correo;
    let error = "";
    [nombre, correo].forEach(c => c.removeAttribute("aria-invalid"));
    if (!nombre.value.trim()) { error = "Escribe tu nombre para poder responderte."; nombre.setAttribute("aria-invalid", "true"); nombre.focus(); }
    else if (!correo.validity.valid || !correo.value.trim()) { error = "Revisa tu correo: debe verse como nombre@dominio.com."; correo.setAttribute("aria-invalid", "true"); correo.focus(); }
    estado.className = "formulario__estado campo--ancho";
    if (error) { estado.textContent = error; estado.classList.add("es-error"); return; }
    const texto = interes.options[interes.selectedIndex].text;
    const cuerpo = `Hola, Proeza. Soy ${nombre.value.trim()} (${correo.value.trim()}). Me interesa: ${texto}.`;
    window.location.href = `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent("Quiero sumarme a Proeza")}&body=${encodeURIComponent(cuerpo)}`;
    estado.textContent = `Abrimos tu correo con el mensaje listo; solo falta enviarlo. Si no se abrió, escríbenos a ${CORREO_CONTACTO} o por Instagram a @proeza.feminista.`;
    estado.classList.add("es-ok");
  });

  /* ---------- Cabecera: se vuelve sólida y se esconde al bajar ---------- */
  const cabecera = $("[data-cabecera]");
  let ultimaY = 0;
  const alDesplazar = y => {
    cabecera.classList.toggle("es-solida", y > 40);
    const bajando = y > ultimaY && y > 400 && !menu.classList.contains("esta-abierto");
    cabecera.classList.toggle("esta-oculta", bajando);
    ultimaY = y;
  };

  /* ---------- Sin GSAP o con movimiento reducido: todo visible ---------- */
  if (reducirMovimiento || !window.gsap || !window.ScrollTrigger) {
    raiz.classList.remove("animar");
    addEventListener("scroll", () => alDesplazar(scrollY), { passive: true });
    $$(".corazon__nivel").forEach(r => r.setAttribute("width", "100"));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* Scroll suave con Lenis, sincronizado con ScrollTrigger */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4) });
    lenis.on("scroll", e => { ScrollTrigger.update(); alDesplazar(e.scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const destino = a.getAttribute("href");
      if (destino.length < 2) return;
      const el = $(destino);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: destino === "#inicio" ? 0 : -70 });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    }));
  } else {
    addEventListener("scroll", () => alDesplazar(scrollY), { passive: true });
  }

  /* 1. Entrada del hero */
  const letras = $$(".hero .letra");
  const entrada = gsap.timeline({ defaults: { ease: "expo.out" }, delay: .15 });
  entrada
    .fromTo(letras,
      { yPercent: 115, rotate: i => (i % 2 ? 9 : -9), opacity: 0 },
      { yPercent: 0, rotate: 0, opacity: 1, duration: 1.3, stagger: .07 })
    .fromTo("[data-hero-foto]",
      { opacity: 0, scale: .72, rotate: -10, y: 60 },
      { opacity: 1, scale: 1, rotate: 0, y: 0, duration: 1.2, ease: "back.out(1.5)" }, .45)
    .fromTo("[data-hero-aparece]",
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 1, stagger: .12 }, .7)
    .fromTo(".hero [data-sticker]",
      { opacity: 0, scale: 0, rotate: -90 },
      { opacity: 1, scale: 1, rotate: (i, el) => (el.classList.contains("sticker--rayo") ? 14 : 0), duration: .9, stagger: .12, ease: "back.out(2.2)" }, .95);

  /* Stickers del hero: deriva suave con el scroll */
  gsap.to(".sticker--rayo", { y: -120, rotate: 34, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".sticker--estallido", { rotate: 120, y: -60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__foto img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* Foto con marco de flor: leve paralaje */
  gsap.fromTo(".foto-flor__marco", { rotate: -12 }, { rotate: 8, ease: "none", scrollTrigger: { trigger: ".foto-flor", start: "top bottom", end: "bottom top", scrub: true } });

  /* 2. Línea de tiempo que se dibuja */
  const camino = $("[data-camino]");
  gsap.fromTo(camino, { strokeDashoffset: 1 }, {
    strokeDashoffset: 0, ease: "none",
    scrollTrigger: { trigger: "[data-linea]", start: "top 70%", end: "bottom 60%", scrub: .6 }
  });
  $$(".hito").forEach((hito, i) => {
    gsap.from(hito, {
      opacity: 0, x: i % 2 ? 50 : -50, duration: 1, ease: "expo.out",
      scrollTrigger: { trigger: hito, start: "top 78%", toggleActions: "play none none none" }
    });
  });

  /* 3. Corazones que se completan */
  ScrollTrigger.create({
    trigger: ".principios", start: "top 70%", once: true,
    onEnter: () => gsap.to(".corazon__nivel", { attr: { width: 100 }, duration: 1.1, stagger: .18, ease: "power3.inOut" })
  });

  /* 4. Lema y cinta */
  gsap.fromTo("[data-lema]", { rotate: -14, scale: .82 }, {
    rotate: -4, scale: 1, ease: "none",
    scrollTrigger: { trigger: "[data-lema]", start: "top bottom", end: "center 55%", scrub: true }
  });
  const pista = $("[data-cinta]");
  const bucle = gsap.to(pista, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    trigger: ".cinta", start: "top bottom", end: "bottom top",
    onUpdate: self => {
      const v = Math.min(Math.abs(self.getVelocity()) / 300, 5);
      gsap.to(bucle, { timeScale: (self.direction < 0 ? -1 : 1) * (1 + v), duration: .25, overwrite: true });
      gsap.to(bucle, { timeScale: self.direction < 0 ? -1 : 1, duration: 1.2, delay: .25 });
    }
  });

  /* Nube de cierre: se infla al entrar */
  gsap.fromTo("[data-nube]", { scale: .86, rotate: -2 }, {
    scale: 1, rotate: 0, ease: "none",
    scrollTrigger: { trigger: ".sumate", start: "top bottom", end: "top 25%", scrub: true }
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
