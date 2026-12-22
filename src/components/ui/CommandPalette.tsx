"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { NAV, CONTACT_LINKS } from "@/data/content";
import { useScrollTo } from "@/hooks/useScrollTo";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  GitHub,
  LinkedIn,
  Mail,
  Search,
} from "./Icons";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface Action {
  id: string;
  label: string;
  group: "Navigate" | "Connect" | "Actions";
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const scrollTo = useScrollTo();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const actions = useMemo<Action[]>(() => {
    const navActions: Action[] = NAV.map((id, i) => ({
      id: `nav-${id}`,
      label: `Go to ${id.charAt(0).toUpperCase() + id.slice(1)}`,
      group: "Navigate",
      hint: `0${i + 1}`,
      icon: <ArrowUpRight size={15} />,
      run: () => scrollTo(id),
    }));

    const contactIcons: Record<string, ReactNode> = {
      mail: <Mail size={15} />,
      linkedin: <LinkedIn size={15} />,
      github: <GitHub size={15} />,
    };

    const connectActions: Action[] = CONTACT_LINKS.map((l) => ({
      id: `link-${l.id}`,
      label: l.label,
      group: "Connect",
      hint: l.sub,
      icon: contactIcons[l.id],
      run: () => {
        if (l.href.startsWith("mailto:")) window.location.href = l.href;
        else window.open(l.href, "_blank", "noopener,noreferrer");
      },
    }));

    const actionsList: Action[] = [
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        hint: "Clipboard",
        icon: <Copy size={15} />,
        run: () => {
          navigator.clipboard?.writeText("alnajath1@gmail.com").catch(() => {});
        },
      },
      {
        id: "top",
        label: "Back to top",
        group: "Actions",
        hint: "Home",
        icon: <ArrowUp size={15} />,
        run: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      },
    ];

    return [...navActions, ...connectActions, ...actionsList];
  }, [scrollTo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) =>
      `${a.label} ${a.group} ${a.hint ?? ""}`.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = original;
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter") {
        const item = filtered[active];
        if (item) {
          e.preventDefault();
          item.run();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active, onClose]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>("[data-active='true']");
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  let lastGroup = "";
  let flatIndex = -1;

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
    >
      <div className="palette-panel">
        <div className="palette-input-row">
          <Search size={16} />
          <input
            ref={inputRef}
            className="palette-input"
            placeholder="Jump to a section, link or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
          />
          <span className="palette-kbd">esc</span>
        </div>

        <div className="palette-list" ref={listRef}>
          {filtered.length === 0 && (
            <div className="palette-empty">No results for “{query}”</div>
          )}
          {filtered.map((action, i) => {
            const showGroup = action.group !== lastGroup;
            lastGroup = action.group;
            flatIndex = i;
            return (
              <div key={action.id}>
                {showGroup && <div className="palette-group">{action.group}</div>}
                <button
                  type="button"
                  className={`palette-item ${i === active ? "is-active" : ""}`}
                  data-active={i === active}
                  onMouseEnter={() => setActive(flatIndex)}
                  onClick={() => {
                    action.run();
                    onClose();
                  }}
                >
                  {action.icon}
                  <span>{action.label}</span>
                  {action.hint && <span className="palette-item-hint">{action.hint}</span>}
                </button>
              </div>
            );
          })}
        </div>

        <div className="palette-footer">
          <span className="flex items-center gap-2">
            <span className="palette-kbd">↑</span>
            <span className="palette-kbd">↓</span>
            navigate
          </span>
          <span className="flex items-center gap-2">
            <span className="palette-kbd">↵</span>
            select
          </span>
        </div>
      </div>
    </div>
  );
}
