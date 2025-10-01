"use client";
import { useEffect, useRef, type RefObject } from "react";
import { useRouter } from "next/navigation";
import { ESTADOS } from "@/lib/states";
import { Icon } from "@iconify/react";

export default function MexicoMapMini({ className = "" }: { className?: string }) {
  const router = useRouter();
  const svgRootRef = useRef<SVGGElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  // La función 'go' ahora recibe el ID del estado
  const go = (id: string) => router.push(`/estados/${id.toLowerCase()}`);

  useWireSvg(svgRootRef, go, tooltipRef);

  return (
    <section id="estados">
      <div className="container mx-auto px-20 items-center">
        {/* Bloque de Texto y Encabezados */}
        <div className="flex flex-col gap-10 justify-center items-center">
          <div>
            <p className="text-dark/75 dark:text-white/75 text-base font-semibold flex gap-2 items-center justify-center">
              <Icon icon="ph:house-simple-fill" className="text-2xl text-primary" />
              MX32
            </p>
            <br />
            <h2 className="text-40 lg:text-52 font-medium text-black dark:text-white text-center tracking-tight leading-11 mb-2">
              Estados Unidos Méxicanos
            </h2>
          </div>
          <p className="text-base text-dark/70 dark:text-white/70 text-center text-20">
            Elije una de las entidades federales para saber más sobre ello:
          </p>
        </div>
        
        {/* Mapa Interactivo */}
        <div className={`${className} relative flex items-center justify-center p-5 w-full`}>
          <svg
            viewBox="0 0 850 600"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto max-w-7xl overflow-visible"
            role="img"
            aria-label="Mapa de México"
          >
            <g ref={svgRootRef} />
          </svg>
          <div
            ref={tooltipRef}
            className="pointer-events-none absolute z-10 hidden rounded-xl bg-[#0b0b0c]/80 text-white text-xs sm:text-sm px-3 py-2 shadow-2xl border border-white/10 backdrop-blur-md ring-1 ring-[#07be8a]/30"
            style={{ transform: "translate(-50%, -120%)" }}
          />
        </div>
        
        <p className="text-base text-dark/50 dark:text-white/50 text-center">
        Actualmente, México ofrece nichos de oportunidad en sectores clave como energías renovables y transición energética, logística y cadenas de suministro, data centers y economía digital, turismo de alto valor, industria automotriz y electromovilidad, así como agroindustria y alimentos de exportación.

        </p>
      </div>
    </section>
  );
}

function useWireSvg(
  svgRootRef: RefObject<SVGGElement | null>,
  go: (id: string) => void,
  tooltipRef: RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    let cancelled = false;

    const fetchAndInjectSvg = async () => {
      try {
        const res = await fetch("/images/properties/mx.svg");
        const text = await res.text();
        if (cancelled) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(text, "image/svg+xml");
        const svgEl = doc.querySelector("svg");
        if (!svgEl || !svgRootRef.current) return;

        const imported = document.importNode(svgEl, true);


        // Eliminar <title> nativo para evitar tooltips del navegador
        imported.querySelectorAll("title").forEach((t) => t.parentNode?.removeChild(t));

        // Añadir estilos
        const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
        style.textContent = `
          path, polygon { cursor: pointer; transition: fill 120ms ease, stroke 120ms ease; }
          path:hover, polygon:hover { fill:rgb(39, 122, 99) !important; stroke:rgb(255, 255, 255) !important; }
        `;
        imported.insertBefore(style, imported.firstChild);

        svgRootRef.current.innerHTML = "";
        svgRootRef.current.appendChild(imported);

        const clickableElements = svgRootRef.current.querySelectorAll<SVGGraphicsElement>(
          "path, polygon, g"
        );

        clickableElements.forEach((el) => {
          const rawId = el.getAttribute("id");
          const displayName = rawId ? (rawId.toUpperCase() in ESTADOS ? ESTADOS[rawId.toUpperCase() as keyof typeof ESTADOS] : undefined) : undefined;

          if (displayName) {
            el.setAttribute("role", "button");
            el.setAttribute("tabindex", "0");
          }

          // Evento de click para navegar
          el.addEventListener("click", () => {
            if (rawId && displayName) go(rawId);
          });
          el.addEventListener("keydown", (e: KeyboardEvent) => {
            if (rawId && displayName && (e.key === "Enter" || e.key === " ")) {
              go(rawId);
            }
          });

          // Manejo del tooltip
          el.addEventListener("mouseenter", () => {
            const t = tooltipRef.current;
            if (!t || !displayName) {
              t?.classList.add("hidden");
              return;
            }
            t.textContent = displayName;
            t.classList.remove("hidden");
          });

          el.addEventListener("mouseleave", () => {
            const t = tooltipRef.current;
            if (t) t.classList.add("hidden");
          });

          el.addEventListener("mousemove", (event) => {
            const t = tooltipRef.current;
            if (!t) return;
            const containerRect = svgRootRef.current?.closest("div")?.getBoundingClientRect();
            if (!containerRect) return;

            const x = event.clientX - containerRect.left;
            const y = event.clientY - containerRect.top;

            t.style.left = `${x}px`;
            t.style.top = `${y}px`;
          });
        });
      } catch (e) {
        console.error("Failed to load or process SVG:", e);
      }
    };

    fetchAndInjectSvg();

    return () => {
      cancelled = true;
    };
  }, [svgRootRef, go, tooltipRef]);
}