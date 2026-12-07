"use client";

import { useState } from "react";
import type { site } from "@/content/site";
import s from "./Signal.module.css";

type Project = (typeof site)["projects"][number];

export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(projects[0]?.slug ?? null);
  return (
    <ul className={s.index}>
      {projects.map((p) => {
        const isOpen = open === p.slug;
        return (
          <li key={p.slug} className={s.proj} data-open={isOpen}>
            <h3 className={s.projH}>
              <button
                className={s.projBtn}
                aria-expanded={isOpen}
                aria-controls={`p-${p.slug}`}
                onClick={() => setOpen(isOpen ? null : p.slug)}
              >
                <span className={s.projTitle}>{p.title}</span>
                <span className={s.projMeta}>{p.kind}, {p.year}</span>
                <span className={s.plus} aria-hidden="true" />
              </button>
            </h3>
            <div id={`p-${p.slug}`} className={s.projBody} hidden={!isOpen}>
              <p className={s.projSummary}>{p.summary}</p>
              {"highlights" in p && p.highlights && p.highlights.length > 0 && (
                <dl className={s.stats}>
                  {p.highlights.map((h) => (
                    <div key={h.label} className={s.stat}>
                      <dt>{h.label}</dt>
                      <dd>{h.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p>{p.detail}</p>
              <ul className={s.tags}>{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">Open the project</a>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
