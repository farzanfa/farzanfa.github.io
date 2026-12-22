"use client";

import { useRef } from "react";

const items = ["About", "Work", "Experience", "Skills", "Playground", "Contact"];

export function MenuLinks() {
  const menu = useRef<HTMLDetailsElement>(null);
  const list = (close?: () => void) =>
    items.map((t) => <li key={t}><a href={`#${t.toLowerCase()}`} onClick={close}>{t}</a></li>);
  return (
    <>
      <nav className="links" aria-label="Sections"><ul>{list()}</ul></nav>
      <details className="menu" ref={menu}>
        <summary>Menu</summary>
        <nav aria-label="Sections"><ul>{list(() => { if (menu.current) menu.current.open = false; })}</ul></nav>
      </details>
    </>
  );
}
