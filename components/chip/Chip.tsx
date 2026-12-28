"use client";

import { useEffect } from "react";
import { ABOUT, ALSO, ALSOWORK, CONTACT, ETCH, PROJECTS, RESUME, WORK, slug } from "@/data/chip";
import { startChip } from "./engine";
import "./chip.css";

function Row({ label, note = "", href }: { label: string; note?: string; href?: string }) {
  const newTab = href && /^(http|\/)/.test(href);
  return (
    <p>
      {href ? (
        <a href={href} {...(newTab ? { target: "_blank", rel: "noopener" } : {})}>
          {label}
        </a>
      ) : (
        label
      )}
      <span>{note}</span>
    </p>
  );
}

// The canvas, #stage and #card start empty; engine.js fills them in.
export function Chip() {
  useEffect(() => startChip({ PROJECTS, WORK, ABOUT, CONTACT, LINKS: { "résumé": RESUME }, ETCH }), []);

  return (
    <main>
      <h1 className="vh">Navya Rawal</h1>
      <canvas id="gl" aria-hidden="true" />
      <svg
        id="stage"
        role="group"
        aria-label="A chip. Its pins lead to links, and it opens into two layers: projects and experiences."
      />
      <div id="card" role="region" tabIndex={-1} aria-live="polite" />
      <button id="listBtn" className="corner">
        datasheet
      </button>

      <dialog id="list" tabIndex={-1} aria-label="Datasheet: everything in plain text">
        <div>
          <h2>Navya Rawal</h2>
          <p>Electrical Engineering &amp; Computer Science @ UCLA</p>
          <h2>Worked</h2>
          {WORK.map((p) => (
            <Row key={p.title} label={p.title} note={p.role} href={`#${slug(p.title)}`} />
          ))}
          {ALSOWORK.map(([name, role]) => (
            <Row key={name} label={name} note={role} />
          ))}
          <h2>Made</h2>
          {PROJECTS.map((p) => (
            <Row key={p.title} label={p.title} note={p.year} href={`#${slug(p.title)}`} />
          ))}
          {ALSO.map(([name, year]) => (
            <Row key={name} label={name} note={year} />
          ))}
          <h2>Contact me</h2>
          {CONTACT.map(([label, href]) => (
            <Row key={label} label={label === "linkedin" ? "LinkedIn" : label} href={href} />
          ))}
          <Row label="Résumé" href={RESUME} />
          <p className="note">This site counts visits: the country, the device, and the site you came from. Never names.</p>
        </div>
        <button id="back" className="corner">
          back to the chip
        </button>
      </dialog>

      {/* without JavaScript, show the datasheet instead of an empty page */}
      <noscript>
        <style>{`#list{display:block;position:fixed;inset:0;overflow:auto;z-index:9}#back{display:none}`}</style>
      </noscript>

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="bs" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="b2" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>
      </svg>
    </main>
  );
}
