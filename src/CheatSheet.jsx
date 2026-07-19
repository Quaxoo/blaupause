import React, { useState, useMemo } from "react";
import { T } from "./theme.js";
import { highlight } from "./highlight.js";
import { CHEATSHEET } from "./cheatsheetData.js";

/* ═══════════════════════════════════════════════════════════════════
   EXAM CHEATSHEET — a code-dense reference screen for the six themes
   the exam is guaranteed to test: JUnit · Test Doubles & EasyMock ·
   Design Patterns · Concurrency & Synchronization · Git · Docker.
   Content lives in cheatsheetData.js; this file only renders it.
   The syntax highlighter lives in highlight.js.
   ═══════════════════════════════════════════════════════════════════ */

/* ─────────────── inline markdown (**bold** + `code`) ─────────────── */
const inlineCodeStyle = {
  fontFamily: T.mono, fontSize: "0.86em", color: T.amber,
  background: "rgba(255,197,61,0.10)", border: `1px solid rgba(255,197,61,0.22)`,
  borderRadius: 4, padding: "1px 5px",
};

function Inline({ text }) {
  const nodes = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(<React.Fragment key={k++}>{text.slice(last, m.index)}</React.Fragment>);
    if (m[1]) nodes.push(<code key={k++} style={inlineCodeStyle}>{m[1].slice(1, -1)}</code>);
    else if (m[2]) nodes.push(<strong key={k++} style={{ color: T.ink, fontWeight: 800 }}>{m[2].slice(2, -2)}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(<React.Fragment key={k}>{text.slice(last)}</React.Fragment>);
  return <>{nodes}</>;
}

/* ─────────────── code block with copy button ─────────────── */
function CodeBlock({ lang, caption, code }) {
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(code, lang), [code, lang]);
  const copy = () => {
    try {
      navigator.clipboard.writeText(code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      });
    } catch { /* clipboard unavailable */ }
  };
  return (
    <div style={{ margin: "12px 0" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(151,196,255,0.06)", border: `1px solid ${T.lineFaint}`, borderBottom: "none",
        borderRadius: "8px 8px 0 0", padding: "6px 12px",
      }}>
        <span style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: "0.12em", color: T.faint, textTransform: "uppercase" }}>
          {caption ? caption : lang}
        </span>
        <button onClick={copy} className="cs-copy" style={{
          fontFamily: T.mono, fontSize: 10, letterSpacing: "0.08em", cursor: "pointer",
          background: "transparent", border: `1px solid ${copied ? T.green : T.lineFaint}`,
          color: copied ? T.green : T.cyan, borderRadius: 5, padding: "3px 9px",
        }}>{copied ? "✓ copied" : "copy"}</button>
      </div>
      <pre className="bp-scroll" style={{
        fontFamily: T.mono, fontSize: 12.5, lineHeight: 1.55, background: T.bgDeep,
        border: `1px solid ${T.lineFaint}`, borderRadius: "0 0 8px 8px", padding: "14px 16px",
        overflowX: "auto", color: T.ink, margin: 0, tabSize: 2,
      }}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

/* ─────────────── table ─────────────── */
function RefTable({ cols, rows }) {
  return (
    <div className="bp-scroll" style={{ overflowX: "auto", margin: "12px 0" }}>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13.5, minWidth: 440 }}>
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th key={i} style={{
                textAlign: "left", fontFamily: T.mono, fontSize: 11, letterSpacing: "0.08em",
                color: T.cyan, textTransform: "uppercase", padding: "8px 12px",
                borderBottom: `1.5px solid ${T.line}`, whiteSpace: "nowrap",
              }}><Inline text={c} /></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} style={{ background: ri % 2 ? "rgba(151,196,255,0.035)" : "transparent" }}>
              {r.map((cell, ci) => (
                <td key={ci} style={{
                  padding: "8px 12px", verticalAlign: "top", color: T.ink,
                  borderBottom: `1px solid ${T.lineFaint}`, lineHeight: 1.5,
                }}><Inline text={cell} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─────────────── callout ─────────────── */
const TONES = {
  tip: { c: T.green, icon: "✔", label: "TIP" },
  warn: { c: T.red, icon: "⚠", label: "WATCH OUT" },
  exam: { c: T.amber, icon: "★", label: "EXAM TRAP" },
  info: { c: T.cyan, icon: "ℹ", label: "NOTE" },
};

function Callout({ tone, md }) {
  const t = TONES[tone] || TONES.info;
  return (
    <div style={{
      margin: "12px 0", padding: "11px 14px", borderRadius: 8,
      background: `${t.c}14`, border: `1px solid ${t.c}`, borderLeft: `4px solid ${t.c}`,
      display: "flex", gap: 11, alignItems: "flex-start",
    }}>
      <span style={{ color: t.c, fontSize: 15, lineHeight: 1.5, flexShrink: 0 }}>{t.icon}</span>
      <div style={{ fontSize: 13.5, lineHeight: 1.6, color: T.ink }}>
        <span style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: "0.12em", color: t.c, marginRight: 8 }}>{t.label}</span>
        <Inline text={md} />
      </div>
    </div>
  );
}

/* ─────────────── one content block ─────────────── */
function Block({ block }) {
  switch (block.kind) {
    case "text":
      return <p style={{ fontSize: 14.5, lineHeight: 1.7, color: T.ink, margin: "0 0 10px", opacity: 0.95 }}><Inline text={block.md} /></p>;
    case "code":
      return <CodeBlock lang={block.lang || "text"} caption={block.caption} code={block.code} />;
    case "table":
      return <RefTable cols={block.cols || []} rows={block.rows || []} />;
    case "callout":
      return <Callout tone={block.tone} md={block.md} />;
    default:
      return null;
  }
}

/* ─────────────── one theme ─────────────── */
function ThemeBlock({ theme, index }) {
  return (
    <section id={`cs-${theme.id}`} style={{ scrollMarginTop: 130, marginBottom: 40 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap", marginBottom: 4 }}>
        <span style={{ fontFamily: T.mono, fontSize: 13, color: T.amber, fontWeight: 700 }}>{String(index + 1).padStart(2, "0")}</span>
        <h2 style={{ fontFamily: T.display, fontWeight: 900, fontSize: 26, margin: 0, letterSpacing: "-0.01em" }}>{theme.title}</h2>
      </div>
      <p style={{ color: T.faint, fontSize: 14, margin: "0 0 14px", maxWidth: 720 }}>{theme.tagline}</p>

      {theme.examTips && theme.examTips.length > 0 && (
        <div style={{
          background: "linear-gradient(120deg, rgba(255,197,61,0.10), rgba(127,200,255,0.06))",
          border: `1.5px solid ${T.amber}`, borderRadius: 10, padding: "14px 18px", marginBottom: 18,
        }}>
          <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.14em", color: T.amber, marginBottom: 8 }}>⚡ HIGH-YIELD EXAM TIPS</div>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
            {theme.examTips.map((tip, i) => (
              <li key={i} style={{ fontSize: 13.5, lineHeight: 1.6, color: T.ink }}><Inline text={tip} /></li>
            ))}
          </ul>
        </div>
      )}

      {theme.sections.map((sec, si) => (
        <div key={si} style={{
          background: "rgba(10,31,64,0.5)", border: `1.5px solid ${T.lineFaint}`,
          borderRadius: 12, padding: "18px 20px", marginBottom: 16,
        }}>
          <h3 style={{
            fontFamily: T.display, fontWeight: 800, fontSize: 17, margin: "0 0 12px",
            display: "flex", alignItems: "baseline", gap: 10,
            borderBottom: `1px solid ${T.lineFaint}`, paddingBottom: 10,
          }}>
            <span style={{ fontFamily: T.mono, fontSize: 11, color: T.cyan }}>{String(si + 1).padStart(2, "0")}</span>
            {sec.h}
          </h3>
          {sec.blocks.map((b, bi) => <Block key={bi} block={b} />)}
        </div>
      ))}
    </section>
  );
}

/* ─────────────── screen ─────────────── */
export default function CheatSheet() {
  const [active, setActive] = useState(CHEATSHEET[0] ? CHEATSHEET[0].id : null);

  const jump = (id) => {
    setActive(id);
    const el = document.getElementById(`cs-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!CHEATSHEET.length) {
    return (
      <div style={{ textAlign: "center", color: T.faint, padding: "60px 20px", fontFamily: T.mono }}>
        Cheatsheet content is being prepared…
      </div>
    );
  }

  return (
    <div>
      <style>{`
        .cs-copy:hover { background: rgba(151,196,255,0.12) !important; }
        .cs-chip:hover { background: rgba(151,196,255,0.14) !important; transform: translateY(-1px); }
        @media print {
          .cs-nav { display: none !important; }
          pre, table, section { break-inside: avoid; }
        }
      `}</style>

      {/* Intro */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: "0.2em", color: T.amber }}>
          ⚑ GUARANTEED EXAM THEMES · HANDS-ON REFERENCE
        </div>
        <h1 style={{ fontFamily: T.display, fontWeight: 900, fontSize: "clamp(24px, 5vw, 36px)", margin: "8px 0 6px", lineHeight: 1.1 }}>
          Exam Cheatsheet
        </h1>
        <p style={{ color: T.faint, fontSize: 14, maxWidth: 620, margin: "0 auto" }}>
          Code, commands, functions and worked examples for the six themes the EIST exam is certain to test.
          Everything here is copy-pasteable and grounded in the lectures — read top to bottom, or jump to a theme.
        </p>
      </div>

      {/* Sticky theme nav */}
      <div className="cs-nav" style={{
        position: "sticky", top: 66, zIndex: 30, display: "flex", flexWrap: "wrap", gap: 8,
        justifyContent: "center", padding: "10px 0", marginBottom: 22,
        background: "rgba(14,42,84,0.86)", backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${T.lineFaint}`,
      }}>
        {CHEATSHEET.map((th, i) => (
          <button key={th.id} onClick={() => jump(th.id)} className="cs-chip bp-chip"
            style={{
              color: active === th.id ? T.amber : T.cyan,
              borderColor: active === th.id ? T.amber : T.line,
              background: active === th.id ? "rgba(255,197,61,0.12)" : "transparent",
            }}>
            {String(i + 1).padStart(2, "0")} · {th.title}
          </button>
        ))}
      </div>

      {CHEATSHEET.map((th, i) => <ThemeBlock key={th.id} theme={th} index={i} />)}

      <div style={{ textAlign: "center", marginTop: 8, fontFamily: T.mono, fontSize: 11, color: T.faint }}>
        — tip: use your browser's Print (Ctrl/Cmd+P) to turn this into a printed cheat-sheet for the open-book exam —
      </div>
    </div>
  );
}
