// Galería con GSAP: título con SplitText, aparición con clip-path por filas,
// foco al pasar el ratón, filtro con Flip y ampliación de foto con Flip.
const { gsap, ScrollTrigger, Flip, SplitText } = window;

if (!gsap || !ScrollTrigger || !Flip) {
    console.warn("gsapGaleria.js: faltan librerías →", { gsap: !!gsap, ScrollTrigger: !!ScrollTrigger, Flip: !!Flip });
} else {
    gsap.registerPlugin(ScrollTrigger, Flip);
    if (SplitText) gsap.registerPlugin(SplitText);

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = (t) => (reducir ? 0 : t); // duración 0 si el usuario pide menos movimiento

    const lista = document.querySelector(".galeria");
    const items = gsap.utils.toArray(".galeria li");
    const botones = document.querySelectorAll(".galeria-filtros button");
    let ampliada = null; // figure ampliada en este momento

    /* ---------- 1) Título letra a letra (SplitText) ---------- */
    const titulo = document.querySelector(".galeria-flex h3");
    if (titulo && SplitText && !reducir) {
        const partes = SplitText.create(titulo, { type: "chars" });
        gsap.from(partes.chars, {
            opacity: 0,
            yPercent: 100,
            rotate: 8,
            duration: 0.6,
            ease: "back.out(2)",
            stagger: 0.03,
            scrollTrigger: { trigger: titulo, start: "top 85%", once: true },
        });
    }

    /* ---------- 2) Aparición con cortina (clip-path), fila a fila ---------- */
    if (lista && !reducir) {
        gsap.set(items, { clipPath: "inset(0 0 100% 0)" });
        ScrollTrigger.batch(items, {
            start: "top 88%",
            once: true,
            onEnter: (grupo) =>
                gsap.to(grupo, {
                    clipPath: "inset(0 0 0% 0)",
                    duration: 0.9,
                    ease: "power4.out",
                    stagger: 0.12,
                    clearProps: "clipPath", // libera para no interferir con Flip
                }),
        });
    }

    /* ---------- 3) Foco: al pasar el ratón se atenúan las demás ---------- */
    items.forEach((li) => {
        li.addEventListener("mouseenter", () => {
            if (ampliada || reducir) return;
            gsap.to(
                items.filter((o) => o !== li && !o.classList.contains("galeria-oculta")),
                { opacity: 0.35, duration: 0.3, overwrite: "auto" },
            );
        });
        li.addEventListener("mouseleave", () => {
            if (ampliada) return;
            gsap.to(items, { opacity: 1, duration: 0.3, overwrite: "auto" });
        });
    });

    /* ---------- 4) Filtro con Flip ---------- */
    const filtrar = (categoria) => {
        if (ampliada) cerrar();
        const estado = Flip.getState(items);
        const alturaAntes = lista.offsetHeight; // altura antes del cambio

        items.forEach((li) => {
            const visible = categoria === "todas" || li.dataset.categoria === categoria;
            li.classList.toggle("galeria-oculta", !visible);
        });

        // Con absolute:true las fotos salen del flujo y la lista se encogería,
        // subiendo el footer. Mantenemos la altura y la llevamos a la nueva.
        const alturaDespues = lista.offsetHeight;
        gsap.fromTo(lista, { minHeight: alturaAntes }, { minHeight: alturaDespues, duration: d(0.7), ease: "power3.inOut", overwrite: "auto", clearProps: "minHeight" });

        Flip.from(estado, {
            duration: d(0.7),
            ease: "power3.inOut",
            absolute: true,
            stagger: 0.05,
            onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.5, rotate: -6 }, { opacity: 1, scale: 1, rotate: 0, duration: d(0.6), ease: "back.out(1.7)" }),
            onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.5, rotate: 6, duration: d(0.5) }),
        });
    };

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            botones.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
            filtrar(boton.dataset.filtro);
        });
    });

    /* ---------- 5) Ampliar foto con Flip (clic) ---------- */
    const fondo = document.createElement("div");
    fondo.className = "galeria-fondo";
    document.body.appendChild(fondo);

    function abrir(figure) {
        const li = figure.parentElement;
        gsap.killTweensOf(items);
        gsap.set(items, { opacity: 1 });
        // El li conserva su hueco mientras la figure sale a pantalla completa
        li.style.width = li.offsetWidth + "px";
        li.style.height = li.offsetHeight + "px";

        const estado = Flip.getState(figure);
        figure.classList.add("galeria-ampliada");
        ampliada = figure;
        fondo.classList.add("activo");

        gsap.to(fondo, { opacity: 1, duration: d(0.4) });
        Flip.from(estado, { duration: d(0.7), ease: "power3.inOut", absolute: false, scale: true });
    }

    function cerrar() {
        if (!ampliada) return;
        const figure = ampliada;
        const li = figure.parentElement;
        const estado = Flip.getState(figure);
        figure.classList.remove("galeria-ampliada");
        ampliada = null;

        gsap.to(fondo, { opacity: 0, duration: d(0.4), onComplete: () => fondo.classList.remove("activo") });
        Flip.from(estado, {
            duration: d(0.6),
            ease: "power3.inOut",
            scale: true,
            onComplete: () => {
                li.style.width = "";
                li.style.height = "";
            },
        });
    }

    items.forEach((li) => {
        const figure = li.querySelector("figure");
        if (!figure) return;
        figure.tabIndex = 0;
        figure.setAttribute("role", "button");
        figure.setAttribute("aria-label", "Ampliar " + (figure.textContent.trim() || "foto"));
        const alternar = () => (ampliada === figure ? cerrar() : ampliada ? null : abrir(figure));
        figure.addEventListener("click", alternar);
        figure.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                alternar();
            }
        });
    });

    fondo.addEventListener("click", cerrar);
    document.addEventListener("keydown", (e) => e.key === "Escape" && cerrar());

    console.log("gsapGaleria.js listo:", items.length, "fotos,", botones.length, "botones, SplitText:", !!SplitText);
}
