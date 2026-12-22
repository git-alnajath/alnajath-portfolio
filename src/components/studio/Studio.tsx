"use client";

import { useEffect, useState } from "react";
import {
  clearStoredToken,
  getStoredToken,
  NEW_TOKEN_URL,
  publishExperiences,
  storeToken,
  STUDIO_REPO,
  verifyToken,
} from "@/lib/github";
import {
  dayBefore,
  isValidDateString,
  sortExperiences,
  todayString,
  type Experience,
} from "@/lib/experience";
import { ArrowUpRight, GitHub, Key, Plus, Trash, X } from "@/components/ui/Icons";

interface StudioProps {
  experiences: Experience[];
  onSaved: (next: Experience[]) => void;
}

interface DraftExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  bulletsText: string;
}

type AuthState = "idle" | "checking" | "ok" | "error";

/**
 * ── SECRET TRIGGER ─────────────────────────────────────────────
 * Change this word to whatever you want. Type it anywhere on the
 * page (outside an input) to open the studio.
 * The URL shortcut becomes #<keyword> automatically.
 */
const STUDIO_KEYWORD = "studio";
const STUDIO_HASH = `#${STUDIO_KEYWORD.toLowerCase()}`;

interface StudioMessage {
  type: "ok" | "error";
  text: string;
  url?: string;
}

function toDraft(list: Experience[]): DraftExperience[] {
  return list.map((e) => ({
    id: e.id,
    role: e.role,
    company: e.company,
    location: e.location,
    start: e.start,
    end: e.end ?? "",
    current: e.end === null,
    bulletsText: e.bullets.join("\n"),
  }));
}

export default function Studio({ experiences, onSaved }: StudioProps) {
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState("");
  const [login, setLogin] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [authState, setAuthState] = useState<AuthState>("idle");
  const [authMsg, setAuthMsg] = useState("");
  const [draft, setDraft] = useState<DraftExperience[]>([]);
  const [message, setMessage] = useState<StudioMessage | null>(null);
  const [saving, setSaving] = useState(false);

  // Hidden trigger: type the secret keyword anywhere, or open the page with #<keyword>.
  useEffect(() => {
    let buffer = "";
    const openStudio = () => {
      setOpen(true);
      if (window.location.hash === STUDIO_HASH) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-STUDIO_KEYWORD.length);
      if (buffer === STUDIO_KEYWORD.toLowerCase()) {
        buffer = "";
        openStudio();
      }
    };
    const checkHash = () => {
      if (window.location.hash === STUDIO_HASH) openStudio();
    };
    checkHash();
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", checkHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", checkHash);
    };
  }, []);

  // On open: load current data into the draft and re-check the saved token.
  useEffect(() => {
    if (!open) return;
    setDraft(toDraft(experiences));
    setMessage(null);
    setTokenInput("");

    let alive = true;
    const saved = getStoredToken();
    setToken(saved);
    if (saved) {
      setAuthState("checking");
      setAuthMsg("");
      verifyToken(saved).then((res) => {
        if (!alive) return;
        if (res.ok) {
          setAuthState("ok");
          setLogin(res.login ?? "");
          setAuthMsg(res.message);
        } else {
          setAuthState("error");
          setAuthMsg(res.message);
        }
      });
    } else {
      setAuthState("idle");
      setLogin("");
      setAuthMsg("");
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      alive = false;
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const connect = async () => {
    const value = tokenInput.trim();
    if (!value || authState === "checking") return;
    setAuthState("checking");
    setAuthMsg("");
    const res = await verifyToken(value);
    if (res.ok) {
      storeToken(value);
      setToken(value);
      setLogin(res.login ?? "");
      setTokenInput("");
      setAuthState("ok");
      setAuthMsg(res.message);
    } else {
      setAuthState("error");
      setAuthMsg(res.message);
    }
  };

  const disconnect = () => {
    clearStoredToken();
    setToken("");
    setLogin("");
    setAuthState("idle");
    setAuthMsg("");
  };

  const updateEntry = (index: number, patch: Partial<DraftExperience>) => {
    setDraft((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
    );
  };

  const toggleCurrent = (index: number, current: boolean) => {
    setDraft((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          return current
            ? { ...item, current: true, end: "" }
            : {
                ...item,
                current: false,
                end: item.end || todayString(),
              };
        }
        if (current && item.current) {
          const newStart = prev[index]?.start;
          const closedEnd = (newStart && dayBefore(newStart)) || todayString();
          return { ...item, current: false, end: closedEnd };
        }
        return item;
      })
    );
  };

  const addEntry = () => {
    setDraft((prev) => [
      ...prev,
      {
        id: `exp-${Date.now().toString(36)}`,
        role: "",
        company: "",
        location: "Chennai, India",
        start: todayString(),
        end: "",
        current: prev.every((e) => !e.current),
        bulletsText: "",
      },
    ]);
  };

  const removeEntry = (index: number) => {
    if (draft.length <= 1) return;
    setDraft((prev) => prev.filter((_, i) => i !== index));
  };

  const discard = () => {
    setDraft(toDraft(experiences));
    setMessage(null);
  };

  const save = async () => {
    if (saving) return;
    const cleaned: Experience[] = [];

    for (let i = 0; i < draft.length; i++) {
      const d = draft[i];
      const label = `Entry ${String(i + 1).padStart(2, "0")}`;
      const role = d.role.trim();
      const company = d.company.trim();
      const location = d.location.trim();

      if (!role) {
        setMessage({ type: "error", text: `${label}: Role is required.` });
        return;
      }
      if (!company) {
        setMessage({ type: "error", text: `${label}: Company is required.` });
        return;
      }
      if (!isValidDateString(d.start)) {
        setMessage({ type: "error", text: `${label}: Add a valid start date.` });
        return;
      }
      if (!d.current) {
        if (!isValidDateString(d.end)) {
          setMessage({
            type: "error",
            text: `${label}: Add a valid end date or mark it as current.`,
          });
          return;
        }
        if (d.end < d.start) {
          setMessage({
            type: "error",
            text: `${label}: End date must be on or after the start date.`,
          });
          return;
        }
      }
      const bullets = d.bulletsText
        .split(/\r?\n/)
        .map((b) => b.trim())
        .filter(Boolean);
      if (!bullets.length) {
        setMessage({
          type: "error",
          text: `${label}: Add at least one highlight (one per line).`,
        });
        return;
      }

      cleaned.push({
        id: d.id || `exp-${Date.now().toString(36)}-${i}`,
        role,
        company,
        location,
        start: d.start,
        end: d.current ? null : d.end,
        bullets,
      });
    }

    if (cleaned.filter((e) => e.end === null).length > 1) {
      setMessage({
        type: "error",
        text: "Only one experience can be marked as current.",
      });
      return;
    }

    const sorted = sortExperiences(cleaned);
    setSaving(true);
    setMessage(null);
    const res = await publishExperiences(token, sorted);
    setSaving(false);

    if (res.ok) {
      onSaved(sorted);
      setDraft(toDraft(sorted));
      setMessage({ type: "ok", text: res.message, url: res.commitUrl });
    } else {
      setMessage({ type: "error", text: res.message });
    }
  };

  const busy = authState === "checking";

  return (
    <div
      className="studio-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Edit experience"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="studio-panel">
        <div className="studio-head">
          <div>
            <div className="studio-sub">Private · Owner only</div>
            <div className="studio-title">Edit Experience</div>
            <p className="studio-caption">
              Switching jobs? Add the new role here, or edit existing ones.
              Publish to update the public portfolio instantly. Only you can
              open and publish this panel.
            </p>
          </div>
          <button
            type="button"
            className="studio-close"
            onClick={() => setOpen(false)}
            aria-label="Close studio"
          >
            <X size={16} />
          </button>
        </div>

        <div className="studio-body">
          {authState !== "ok" && (
            <div className="studio-setup">
              <div className="flex items-center gap-3">
                <span className="studio-step-icon">
                  <Key size={16} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ivory">
                    Connect your GitHub account
                  </div>
                  <div className="text-xs text-muted">
                    One-time setup. The token stays in this browser only.
                  </div>
                </div>
              </div>

              <ol className="studio-steps">
                <li>
                  Create a{" "}
                  <a href={NEW_TOKEN_URL} target="_blank" rel="noreferrer">
                    fine-grained personal access token
                    <ArrowUpRight size={11} className="inline ml-0.5" />
                  </a>{" "}
                  on GitHub.
                </li>
                <li>
                  <strong>Repository access:</strong> Only select repositories →{" "}
                  <code>
                    {STUDIO_REPO.owner}/{STUDIO_REPO.repo}
                  </code>
                  .
                </li>
                <li>
                  <strong>Repository permissions:</strong> Contents →{" "}
                  <em>Read and write</em> (Metadata read-only is automatic).
                </li>
                <li>Paste the token below. It is never added to the code.</li>
              </ol>

              <div className="studio-token-row">
                <input
                  type="password"
                  className="studio-input flex-1 min-w-[220px]"
                  placeholder="github_pat_..."
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") connect();
                  }}
                  autoComplete="off"
                  spellCheck={false}
                  aria-label="GitHub fine-grained token"
                />
                <button
                  type="button"
                  className="studio-btn studio-btn-primary"
                  onClick={connect}
                  disabled={busy || !tokenInput.trim()}
                >
                  <GitHub size={13} />
                  {busy ? "Checking..." : "Connect"}
                </button>
              </div>

              {authMsg && (
                <div
                  className={`studio-message ${
                    authState === "error"
                      ? "studio-message--error"
                      : "studio-message--ok"
                  }`}
                >
                  {authMsg}
                </div>
              )}
            </div>
          )}

          {authState === "ok" && (
            <>
              <div className="studio-connection">
                <span className="status-dot" />
                <span className="text-[13px] text-ivory">
                  Connected{login ? ` as ${login}` : ""}
                </span>
                <span className="studio-repo font-mono">
                  {STUDIO_REPO.owner}/{STUDIO_REPO.repo} · {STUDIO_REPO.branch}
                </span>
                <button
                  type="button"
                  className="studio-btn studio-btn-ghost ml-auto"
                  onClick={disconnect}
                >
                  Disconnect
                </button>
              </div>

              {draft.map((entry, index) => (
                <div key={entry.id} className="studio-exp">
                  <div className="studio-exp-head">
                    <span className="studio-exp-index">
                      Entry {String(index + 1).padStart(2, "0")}
                      {entry.current ? " · Current" : ""}
                    </span>
                    <button
                      type="button"
                      className="studio-btn studio-btn-danger"
                      onClick={() => removeEntry(index)}
                      disabled={draft.length <= 1}
                      title={
                        draft.length <= 1
                          ? "At least one experience is required"
                          : "Delete this entry"
                      }
                    >
                      <Trash size={12} />
                      Delete
                    </button>
                  </div>

                  <div className="studio-grid studio-grid-2">
                    <label className="studio-label">
                      Role
                      <input
                        type="text"
                        className="studio-input"
                        value={entry.role}
                        onChange={(e) =>
                          updateEntry(index, { role: e.target.value })
                        }
                        placeholder="Software Engineer"
                      />
                    </label>
                    <label className="studio-label">
                      Company
                      <input
                        type="text"
                        className="studio-input"
                        value={entry.company}
                        onChange={(e) =>
                          updateEntry(index, { company: e.target.value })
                        }
                        placeholder="Company name"
                      />
                    </label>
                  </div>

                  <div className="studio-grid studio-grid-2">
                    <label className="studio-label">
                      Location
                      <input
                        type="text"
                        className="studio-input"
                        value={entry.location}
                        onChange={(e) =>
                          updateEntry(index, { location: e.target.value })
                        }
                        placeholder="Chennai, India"
                      />
                    </label>
                    <div className="flex items-end pb-2.5">
                      <label className="studio-check">
                        <input
                          type="checkbox"
                          checked={entry.current}
                          onChange={(e) =>
                            toggleCurrent(index, e.target.checked)
                          }
                        />
                        I currently work here
                      </label>
                    </div>
                  </div>

                  <div className="studio-grid studio-grid-2">
                    <label className="studio-label">
                      Start date
                      <input
                        type="date"
                        className="studio-input"
                        value={entry.start}
                        onChange={(e) =>
                          updateEntry(index, { start: e.target.value })
                        }
                      />
                    </label>
                    <label className="studio-label">
                      End date
                      <input
                        type="date"
                        className="studio-input"
                        value={entry.current ? "" : entry.end}
                        disabled={entry.current}
                        onChange={(e) =>
                          updateEntry(index, { end: e.target.value })
                        }
                        aria-label="End date (leave disabled if current)"
                      />
                      {entry.current && (
                        <span className="studio-hint">Present — current role</span>
                      )}
                    </label>
                  </div>

                  <label className="studio-label">
                    Highlights — one per line
                    <textarea
                      className="studio-textarea"
                      rows={5}
                      value={entry.bulletsText}
                      onChange={(e) =>
                        updateEntry(index, { bulletsText: e.target.value })
                      }
                      placeholder={
                        "Led end-to-end frontend development of ...\nBuilt responsive, mobile-first UIs with ..."
                      }
                    />
                  </label>
                </div>
              ))}

              <div>
                <button
                  type="button"
                  className="studio-btn studio-btn-ghost"
                  onClick={addEntry}
                >
                  <Plus size={13} />
                  Add experience
                </button>
              </div>
            </>
          )}
        </div>

        {authState === "ok" && (
          <div className="studio-footer">
            {message ? (
              <div
                className={`studio-message studio-message--${message.type} flex-1 min-w-[200px]`}
              >
                {message.text}
                {message.url && (
                  <>
                    {" "}
                    <a href={message.url} target="_blank" rel="noreferrer">
                      View commit ↗
                    </a>
                  </>
                )}
              </div>
            ) : (
              <span className="studio-footnote">
                Commits to <code>{STUDIO_REPO.path}</code> · new roles show
                automatically
              </span>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="studio-btn studio-btn-ghost"
                onClick={discard}
                disabled={saving}
              >
                Discard
              </button>
              <button
                type="button"
                className="studio-btn studio-btn-primary"
                onClick={save}
                disabled={saving}
              >
                {saving ? "Publishing..." : "Publish changes"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
