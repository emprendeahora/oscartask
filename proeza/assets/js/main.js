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

  /* Correo de contacto de Proeza (también recibe las solicitudes de llamada) */
  const CORREO_CONTACTO = "proeza.feminista@gmail.com";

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

  /* ---------- Formularios (Súmate y Agenda) ----------
     Por ahora abren el correo con el mensaje listo. Para guardar en una base de datos,
     solo hay que cambiar enviarSolicitud(). */
  const enviarSolicitud = ({ asunto, cuerpo }) => {
    window.location.href = `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  };
  const textoDe = sel => sel.options[sel.selectedIndex].text;
  const telefonoDe = f => {
    const num = f.telefono.value.trim();
    return num ? `${f.codigo.value} ${num}` : "";
  };
  const validar = f => {
    const campos = [f.nombre, f.correo, f.telefono];
    campos.forEach(c => c.removeAttribute("aria-invalid"));
    const digitos = f.telefono.value.replace(/\D/g, "");
    const fallo = (c, msj) => { c.setAttribute("aria-invalid", "true"); c.focus(); return msj; };
    if (!f.nombre.value.trim()) return fallo(f.nombre, "Escribe tu nombre para poder responderte.");
    if (!f.correo.value.trim() || !f.correo.validity.valid) return fallo(f.correo, "Revisa tu correo: debe verse como nombre@dominio.com.");
    if (f.telefono.value.trim() && (digitos.length < 6 || digitos.length > 14 || /[^\d\s().-]/.test(f.telefono.value))) return fallo(f.telefono, "Revisa el teléfono: escribe solo el número, sin el código de país (entre 6 y 14 dígitos).");
    return "";
  };
  const MENSAJES = {
    sumate: f => ({
      asunto: "Quiero sumarme a Proeza",
      cuerpo: `Hola, Proeza. Soy ${f.nombre.value.trim()} (${f.correo.value.trim()}${telefonoDe(f) ? `, ${telefonoDe(f)}` : ""}). Me interesa: ${textoDe(f.interes)}.`,
      ok: `Abrimos tu correo con el mensaje listo; solo falta enviarlo. Si no se abrió, escríbenos a ${CORREO_CONTACTO} o por Instagram a @proeza.feminista.`
    }),
    agenda: f => {
      const dias = $$("[name=dias]:checked", f).map(c => c.value).join(", ") || "Cualquier día";
      const franja = ($("[name=franja]:checked", f) || {}).value || "";
      return {
        asunto: `Solicitud de llamada de 30 min: ${textoDe(f.motivo)}`,
        cuerpo: [
          "Hola, Proeza. Quiero agendar una llamada de 30 minutos.",
          `Nombre: ${f.nombre.value.trim()}`,
          `Correo: ${f.correo.value.trim()}`,
          telefonoDe(f) && `Teléfono: ${telefonoDe(f)}`,
          f.organizacion.value.trim() && `Organización: ${f.organizacion.value.trim()}`,
          `Motivo: ${textoDe(f.motivo)}`,
          `Disponibilidad: ${dias}, en la ${franja.toLowerCase()} (${f.zona.value.trim() || "zona horaria no indicada"})`,
          f.comentario.value.trim() && `Comentario: ${f.comentario.value.trim()}`
        ].filter(Boolean).join("\n"),
        ok: "¡Gracias! Recibimos tu solicitud. Te escribiremos para confirmar el día y la hora. Si tu correo no se abrió, escríbenos a " + CORREO_CONTACTO + "."
      };
    }
  };
  try { $$("[data-zona]").forEach(z => { z.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; }); } catch {}
  $$("[data-formulario]").forEach(f => {
    const estado = $("[data-estado]", f);
    f.addEventListener("submit", e => {
      e.preventDefault();
      estado.className = "formulario__estado campo--ancho";
      const error = validar(f);
      if (error) { estado.textContent = error; estado.classList.add("es-error"); return; }
      const m = MENSAJES[f.dataset.formulario](f);
      enviarSolicitud(m);
      estado.textContent = m.ok;
      estado.classList.add("es-ok");
    });
  });

  /* ---------- Podcast: temporadas, carrusel y reproductor ---------- */
  const EPISODIOS = window.EPISODIOS || [];
  const SPOTIFY_SHOW = "https://open.spotify.com/show/2JAVEmkieFguz1NJTDlToD";
  let enMarco = false;
  try { enMarco = window.self !== window.top; } catch { enMarco = true; }
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const urlVideo = id => `https://www.youtube.com/watch?v=${id}`;
  const embed = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Video de Proeza Podcast" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;

  const RESUMENES = {
    3: "Clai, Pau y Dani recorren Bogotá para hablar con colectivos, activistas y amigas sobre lo cotidiano: trabajo, citas, masculinidades y el cuerpo.",
    2: "Nuestra primera temporada en video: activismo, moda, neurociencia y mujeres en la música clásica.",
    1: "Donde empezó todo: entrevistas con mujeres líderes y series sobre educación, arte, amor propio y mujeres en la tecnología."
  };
  const etiqueta = e => ({ bienvenida: "Bienvenida", trailer: "Tráiler", presentacion: "Presentación", especial: "Episodio especial" }[e.tipo] || `Episodio ${e.numero}`);
  const tarjeta = e => {
    const foto = e.youtube
      ? `<a class="episodio__foto" href="${urlVideo(esc(e.youtube))}" target="_blank" rel="noopener" data-video="${esc(e.youtube)}" aria-label="Reproducir «${esc(e.titulo)}»"><img src="assets/img/podcast/${esc(e.youtube)}.webp" width="320" height="180" alt="" loading="lazy"><span class="play" aria-hidden="true"><svg><use href="#i-play"/></svg></span></a>`
      : `<div class="episodio__foto episodio__foto--sin-video"><img src="assets/img/podcast.webp" width="187" height="184" alt="" loading="lazy"></div>`;
    const enlaces = [
      e.youtube && `<a href="${urlVideo(esc(e.youtube))}" target="_blank" rel="noopener" aria-label="Ver «${esc(e.titulo)}» en YouTube"><svg aria-hidden="true"><use href="#i-youtube"/></svg>YouTube</a>`,
      `<a href="${esc(e.spotify || SPOTIFY_SHOW)}" target="_blank" rel="noopener" aria-label="Escuchar «${esc(e.titulo)}» en Spotify"><svg aria-hidden="true"><use href="#i-spotify"/></svg>Spotify</a>`,
      e.apple && `<a href="${esc(e.apple)}" target="_blank" rel="noopener" aria-label="Escuchar «${esc(e.titulo)}» en Apple Podcasts"><svg aria-hidden="true"><use href="#i-apple"/></svg>Apple</a>`
    ].filter(Boolean).join("");
    return `<li class="episodio">${foto}<div class="episodio__texto">
      <p class="episodio__num">${etiqueta(e)}${e.minutos ? `, ${e.minutos} min` : ""}</p>
      <h4>${esc(e.titulo)}</h4>
      <p class="episodio__resumen">${esc(e.resumen)}</p>
      <div class="enlaces-ep">${enlaces}</div></div></li>`;
  };

  const lista = $("[data-episodios]");
  const resumen = $("[data-resumen]");
  const panel = $("#panel-temporada");
  const pestanas = $$("[data-pestanas] [role=tab]");
  const flechas = $$("[data-mover]");
  const actualizarFlechas = () => {
    const max = lista.scrollWidth - lista.clientWidth - 4;
    flechas[0].disabled = lista.scrollLeft <= 4;
    flechas[1].disabled = lista.scrollLeft >= max;
  };
  const mostrarTemporada = (t, conFoco) => {
    pestanas.forEach(p => {
      const activa = p.dataset.temporada === String(t);
      p.setAttribute("aria-selected", String(activa));
      p.tabIndex = activa ? 0 : -1;
      if (activa) { panel.setAttribute("aria-labelledby", p.id); if (conFoco) p.focus(); }
    });
    const eps = EPISODIOS.filter(e => e.temporada === Number(t))
      .sort((a, b) => (a.tipo === "especial") - (b.tipo === "especial") || (Number(t) === 1 ? a.numero - b.numero : b.numero - a.numero));
    resumen.textContent = `${RESUMENES[t]} ${eps.length} episodios.`;
    lista.innerHTML = eps.map(tarjeta).join("");
    lista.scrollLeft = 0;
    actualizarFlechas();
    if (window.gsap && !reducirMovimiento) gsap.from(lista.children, { opacity: 0, x: 40, duration: .6, stagger: .05, ease: "expo.out", clearProps: "all" });
  };
  if (lista && EPISODIOS.length) {
    pestanas.forEach((p, i) => {
      p.addEventListener("click", () => mostrarTemporada(p.dataset.temporada));
      p.addEventListener("keydown", e => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        mostrarTemporada(pestanas[(i + d + pestanas.length) % pestanas.length].dataset.temporada, true);
      });
    });
    flechas.forEach(b => b.addEventListener("click", () => {
      lista.scrollBy({ left: Number(b.dataset.mover) * lista.clientWidth * .85, behavior: reducirMovimiento ? "auto" : "smooth" });
    }));
    lista.addEventListener("scroll", actualizarFlechas, { passive: true });
    lista.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); flechas[e.key === "ArrowRight" ? 1 : 0].click(); }
    });
    addEventListener("resize", actualizarFlechas);
    mostrarTemporada(3);
  }

  /* Reproductor: en la web real reproduce aquí mismo; dentro de un marco (vista previa) el enlace abre YouTube */
  const visor = $("[data-visor]");
  const visorMarco = $("[data-visor-marco]");
  const cerrarVisor = () => { visorMarco.innerHTML = ""; if (visor.open) visor.close(); };
  $("[data-cerrar]").addEventListener("click", cerrarVisor);
  visor.addEventListener("close", () => { visorMarco.innerHTML = ""; });
  visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-video]");
    if (!b) return;
    const id = b.dataset.video;
    if (enMarco) return; /* en la vista previa el enlace abre YouTube en otra pestaña */
    e.preventDefault();
    if (b.closest("[data-reproductor]")) { b.closest("[data-reproductor]").innerHTML = embed(id); return; }
    visorMarco.innerHTML = embed(id);
    visor.showModal();
  });

  /* Reproductor de Spotify del programa (solo en la web real) */
  const sp = $("[data-spotify]");
  if (sp && !enMarco) sp.innerHTML = `<iframe src="https://open.spotify.com/embed/show/2JAVEmkieFguz1NJTDlToD?utm_source=generator" title="Proeza Podcast en Spotify" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;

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

  /* Datos: las cifras cuentan desde cero y las barras crecen hasta su valor */
  gsap.utils.toArray(".cifra").forEach(caja => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: caja, start: "top 82%", toggleActions: "play none none none" } });
    tl.from(caja, { y: 50, opacity: 0, duration: .8, ease: "expo.out" });
    caja.querySelectorAll("[data-cifra]").forEach(el => {
      const fin = parseFloat(el.dataset.cifra), dec = +el.dataset.decimales || 0, o = { v: 0 };
      const fmt = n => n.toLocaleString("es", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      el.textContent = fmt(0);
      tl.to(o, { v: fin, duration: 1.6, ease: "power3.out", onUpdate: () => { el.textContent = fmt(o.v); } }, "<.15");
    });
    const rellenos = caja.querySelectorAll(".barra__relleno");
    if (rellenos.length) tl.from(rellenos, { scaleX: 0, duration: 1.4, stagger: .15, ease: "power3.out" }, "<");
    const puntos = caja.querySelectorAll(".puntos li");
    if (puntos.length) tl.from(puntos, { scale: 0, duration: .5, stagger: .06, ease: "back.out(2)" }, "<.1");
  });

  /* Fundadora: la flor gira con el scroll y el texto entra por párrafos */
  gsap.fromTo(".retrato__flor", { rotate: -20 }, { rotate: 25, ease: "none", scrollTrigger: { trigger: "[data-retrato]", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".fundadora__prosa p", { y: 40, opacity: 0, duration: .9, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: ".fundadora__prosa", start: "top 85%" } });
  gsap.from("[data-cita-fundadora] p", { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "[data-cita-fundadora]", start: "top 80%" } });

  /* Blog: las tarjetas entran escalonadas */
  gsap.from(".articulo", { y: 60, opacity: 0, duration: .9, stagger: .12, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".articulos", start: "top 82%" } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
