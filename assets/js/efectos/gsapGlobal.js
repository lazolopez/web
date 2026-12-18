// Efectos GSAP para TODO el sitio. Se enlaza con una sola línea en cada página:
//   <script type="module" src="../../assets/js/efectos/gsapGlobal.js"></script>
// Carga por sí mismo GSAP, ScrollTrigger y ScrollToPlugin si la página no los tiene.

const CDN = "https://cdn.jsdelivr.net/npm/gsap@3/dist/";

const cargar = (archivo, comprobar) =>
    new Promise((resolve) => {
        if (comprobar()) return resolve(true);
        const s = document.createElement("script");
        s.src = CDN + archivo;
        s.onload = () => resolve(true);
        s.onerror = () => resolve(false);
        document.head.appendChild(s);
    });

// Espera a que includes.html.js rellene #header, #menu o #footer
const cuandoHayContenido = (selector, fn) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (el.children.length) return fn(el);
    const obs = new MutationObserver(() => {
        if (el.children.length) {
            obs.disconnect();
            fn(el);
        }
    });
    obs.observe(el, { childList: true });
};

const iniciar = () => {
    const { gsap, ScrollTrigger, ScrollToPlugin } = window;
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    /* ---------- 1) Barra de progreso de lectura ---------- */
    const barra = document.createElement("div");
    barra.className = "gsap-progreso";
    barra.setAttribute("aria-hidden", "true");
    document.body.appendChild(barra);
    gsap.to(barra, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });

    /* ---------- 2) Entrada de la página ---------- */
    const main = document.querySelector("main");
    if (main) gsap.from(main, { opacity: 0, y: 24, duration: 0.7, ease: "power2.out", clearProps: "opacity,transform" });

    /* ---------- 3) Cabecera y menú al cargarse ---------- */
    cuandoHayContenido("#header", (h) => gsap.from(h.children, { opacity: 0, y: -20, duration: 0.6, stagger: 0.1, ease: "power2.out", clearProps: "opacity,transform" }));
    cuandoHayContenido("#menu", (m) => {
        gsap.from(m.querySelectorAll("li"), { opacity: 0, y: -14, duration: 0.5, stagger: 0.06, delay: 0.15, ease: "power2.out", clearProps: "opacity,transform" });
        ScrollTrigger.refresh();
    });

    /* ---------- 4) Parallax suave en la portada ---------- */
    document.querySelectorAll(".portada").forEach((portada) => {
        const titulo = portada.querySelector("h1, h2");
        if (!titulo) return;
        gsap.to(titulo, { yPercent: 60, opacity: 0.2, ease: "none", scrollTrigger: { trigger: portada, start: "top top", end: "bottom top", scrub: true } });
    });

    /* ---------- 5) Títulos y artículos aparecen al hacer scroll ---------- */
    // La galería tiene sus propios efectos (gsapGaleria.js), la excluimos.
    const titulos = gsap.utils.toArray("main :is(h2, h3):not(.portada *):not(.galeria-flex *)");
    const articulos = gsap.utils.toArray("main article:not(.galeria-flex)");
    const aparecer = (lista, y, duracion) => {
        if (!lista.length) return;
        gsap.set(lista, { opacity: 0, y });
        ScrollTrigger.batch(lista, {
            start: "top 88%",
            once: true,
            onEnter: (grupo) => gsap.to(grupo, { opacity: 1, y: 0, duration: duracion, stagger: 0.12, ease: "power3.out", clearProps: "opacity,transform" }),
        });
    };
    aparecer(titulos, 30, 0.7);
    aparecer(articulos, 50, 0.9);

    /* ---------- 6) Footer: contenido escalonado ---------- */
    cuandoHayContenido("#footer", (f) => {
        const partes = f.querySelectorAll("p, li, img, address");
        if (!partes.length) return;
        gsap.set(partes, { opacity: 0, y: 20 });
        ScrollTrigger.create({
            trigger: f,
            start: "top 98%",
            once: true,
            onEnter: () => gsap.to(partes, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: "power2.out", clearProps: "opacity,transform" }),
        });
        ScrollTrigger.refresh();
    });

    /* ---------- 7) Botón "Volver arriba" ---------- */
    const subir = document.createElement("button");
    subir.type = "button";
    subir.className = "gsap-subir";
    subir.setAttribute("aria-label", "Volver arriba");
    subir.textContent = "↑";
    document.body.appendChild(subir);
    gsap.set(subir, { autoAlpha: 0, y: 20 });
    ScrollTrigger.create({
        start: 400,
        end: "max",
        onEnter: () => gsap.to(subir, { autoAlpha: 1, y: 0, duration: 0.3 }),
        onLeaveBack: () => gsap.to(subir, { autoAlpha: 0, y: 20, duration: 0.3 }),
    });
    subir.addEventListener("click", () => gsap.to(window, { scrollTo: 0, duration: 0.9, ease: "power3.inOut" }));

    /* ---------- 8) Enlaces #ancla con scroll suave ---------- */
    document.addEventListener("click", (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || a.getAttribute("href").length < 2) return;
        const destino = document.querySelector(a.getAttribute("href"));
        if (!destino) return;
        e.preventDefault();
        gsap.to(window, { scrollTo: { y: destino, offsetY: 80 }, duration: 0.9, ease: "power3.inOut" });
    });

    /* ---------- 9) Transición al cambiar de página ---------- */
    document.addEventListener("click", (e) => {
        const a = e.target.closest("a[href]");
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (a.target === "_blank" || a.hasAttribute("download")) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
        if (url.pathname === location.pathname && url.search === location.search) return; // mismo documento (#)
        if (!main) return;
        e.preventDefault();
        gsap.to(main, { opacity: 0, y: -20, duration: 0.35, ease: "power2.in", onComplete: () => (location.href = url.href) });
    });
    // Al volver con el botón "Atrás" el navegador puede restaurar la página a medias
    window.addEventListener("pageshow", (e) => {
        if (e.persisted && main) gsap.set(main, { clearProps: "opacity,transform" });
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
    console.log("gsapGlobal.js listo");
};

const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducir) {
    (async () => {
        const ok1 = await cargar("gsap.min.js", () => window.gsap);
        const ok2 = ok1 && (await cargar("ScrollTrigger.min.js", () => window.ScrollTrigger));
        const ok3 = ok2 && (await cargar("ScrollToPlugin.min.js", () => window.ScrollToPlugin));
        if (ok3) iniciar();
        else console.warn("gsapGlobal.js: no se pudo cargar GSAP o algún plugin");
    })();
}
