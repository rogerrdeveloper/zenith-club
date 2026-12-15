"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { defaults, type Settings } from "../lib/club";

const areas = [
  {
    id: "fisioterapia", field: "physio", role: "Fisioterapia",
    image: "anderson", alt: "Retrato de Anderson Oliveira, fisioterapeuta do Zenith Lab.", caption: "Anderson Oliveira",
    description: "Orientação em treinos e jogos, educação sobre cuidado corporal e acompanhamento funcional. Na reabilitação, o profissional acompanha a evolução e orienta o retorno."
  },
  {
    id: "nutricao", field: "nutrition", role: "Nutrição",
    image: "joao", alt: "Retrato de João Gilberto, nutricionista do Zenith Lab.", caption: "João Gilberto",
    description: "Encontros com famílias, materiais sobre hidratação, lanches e refeições, além de orientações para viagens e competições. O atendimento individual considera a rotina e a fase de desenvolvimento."
  },
  {
    id: "psicologia", field: "psychology", role: "Psicologia",
    image: "gleice", alt: "Retrato de Gleice de Paula, psicóloga do Zenith Lab.", caption: "Gleice de Paula",
    description: "Escuta, comunicação, cooperação e acolhimento de erros e frustrações. O trabalho coletivo inclui atletas, responsáveis e comissão. O acompanhamento individual tem objetivos definidos pela profissional."
  }
] as const;

type CareSettings = Pick<Settings, "physio" | "nutrition" | "psychology" | "registration">;

export function CareCarousel({ settings, detailed = false }: { settings: CareSettings; detailed?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function show(index: number, instant = false) {
    const viewport = track.current;
    if (!viewport) return;
    const slide = viewport.children[index] as HTMLElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({ left: slide.offsetLeft, behavior: instant || reduced ? "instant" : "smooth" });
  }

  useEffect(() => {
    if (!detailed) return;
    function readHash() {
      const index = areas.findIndex(area => "#" + area.id === window.location.hash);
      if (index >= 0) {
        // Hash navigation may scroll the track before React attaches its scroll listener.
        setActive(index);
        show(index, true);
      }
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [detailed]);

  return (
    <div className="care-carousel" role="region" aria-label="Profissionais do Zenith Lab" aria-roledescription="carrossel"
      onKeyDown={event => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step) {
          event.preventDefault();
          const index = (active + step + areas.length) % areas.length;
          show(index);
          if ((event.target as HTMLElement).closest(".care-choices")) {
            event.currentTarget.querySelectorAll<HTMLButtonElement>(".care-choices button")[index]?.focus();
          }
        }
      }}>
      <div className="care-toolbar">
        <div className="care-choices" aria-label="Escolher especialidade">
          {areas.map((area, i) => <button key={area.id} type="button" aria-pressed={active === i} onClick={() => show(i)}>{area.role}</button>)}
        </div>
        <div className="care-arrows">
          <button type="button" aria-label="Profissional anterior" onClick={() => show((active + areas.length - 1) % areas.length)}><ArrowLeft size={19}/></button>
          <button type="button" aria-label="Próximo profissional" onClick={() => show((active + 1) % areas.length)}><ArrowRight size={19}/></button>
        </div>
      </div>
      <div className="care-track" ref={track} tabIndex={0} aria-label="Cartões dos profissionais"
        onScroll={event => {
          const el = event.currentTarget;
          if (el.clientWidth) setActive(Math.min(areas.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
        }}>
        {areas.map((area, i) => {
          const name = settings[area.field];
          const useContextPhoto = area.id === "psicologia" && name !== defaults.psychology;
          return <article key={area.id} id={detailed ? area.id : undefined} className="care-card" aria-label={area.role + ", " + name}>
            <figure className={'care-figure care-' + area.id}>
              <img src={'/assets/' + (useContextPhoto ? "atletas-escudo" : area.image) + '.webp'}
                alt={useContextPhoto ? "Atletas do Zenith reunidos na quadra." : area.alt} loading="lazy" />
            </figure>
            <div className="care-copy">
              <div className="care-role"><span aria-hidden="true" />{area.role}</div>
              <h3>{name}</h3>
              {area.id === "psicologia" && settings.registration && <small>{settings.registration}</small>}
              <p>{area.description}</p>
              <a className="textlink" tabIndex={i === active ? 0 : -1}
                href={detailed ? "/contato?interesse=Zenith%20Lab" : "/zenith-lab#" + area.id}>
                {detailed ? "Consultar a equipe" : "Conhecer a área"}<ArrowUpRight size={16} />
              </a>
            </div>
          </article>;
        })}
      </div>
      <span className="sr-only" aria-live="polite">{areas[active].role}, {settings[areas[active].field]}. {active + 1} de {areas.length}.</span>
    </div>
  );
}
