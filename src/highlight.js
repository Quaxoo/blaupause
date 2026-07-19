/* ═══════════════════════════════════════════════════════════════════
   Lightweight, dependency-free syntax highlighter for the cheatsheet.
   Escapes HTML first, then wraps recognized tokens in coloured spans.
   Comments/strings are matched first in the alternation so keywords
   inside them are never re-highlighted. Returns an HTML string meant
   for dangerouslySetInnerHTML (input is our own authored code, and it
   is HTML-escaped regardless, so this is XSS-safe).
   ═══════════════════════════════════════════════════════════════════ */
import { T } from "./theme.js";

export const KEYWORDS = {
  java: ["abstract", "assert", "boolean", "break", "byte", "case", "catch", "char", "class", "const", "continue", "default", "do", "double", "else", "enum", "extends", "final", "finally", "float", "for", "goto", "if", "implements", "import", "instanceof", "int", "interface", "long", "native", "new", "package", "private", "protected", "public", "return", "short", "static", "strictfp", "super", "switch", "synchronized", "this", "throw", "throws", "transient", "try", "void", "volatile", "while", "var", "record", "yield", "sealed", "permits"],
  gradle: ["plugins", "dependencies", "implementation", "testImplementation", "testRuntimeOnly", "id", "group", "version", "repositories", "mavenCentral", "tasks", "test", "useJUnitPlatform", "java", "application", "def", "apply", "from", "to", "sourceCompatibility"],
};
export const LITERALS = ["true", "false", "null"];

export function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const HC = { com: T.faint, str: T.green, ann: T.amber, key: T.cyan, num: "#FFB86B", lit: T.amber, cmd: T.cyan, flag: T.amber };
const wrap = (color, text, extra = "") => `<span style="color:${color};${extra}">${text}</span>`;

export function highlight(code, lang) {
  const e = esc(code);

  if (lang === "bash" || lang === "text") {
    const re = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\s-{1,2}[A-Za-z][\w-]*)|(\b(?:git|docker|docker-compose|kubectl|cd|ls|mkdir|rm|cp|mv|echo|cat|touch|export|source|ssh|ssh-keygen|gradle|npm|node|python|python3|pip|curl|sudo|chmod|make)\b)/g;
    return e.replace(re, (m, com, str, flag, cmd) => {
      if (com != null) return wrap(HC.com, com, "font-style:italic");
      if (str != null) return wrap(HC.str, str);
      if (flag != null) return flag.replace(/(-{1,2}[A-Za-z][\w-]*)/, (x) => wrap(HC.flag, x));
      if (cmd != null) return wrap(HC.cmd, cmd, "font-weight:700");
      return m;
    });
  }

  if (lang === "dockerfile") {
    const re = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*(?:FROM|RUN|CMD|LABEL|EXPOSE|ENV|ADD|COPY|ENTRYPOINT|VOLUME|USER|WORKDIR|ARG|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL|MAINTAINER)\b)/gim;
    return e.replace(re, (m, com, str, inst) => {
      if (com != null) return wrap(HC.com, com, "font-style:italic");
      if (str != null) return wrap(HC.str, str);
      if (inst != null) return wrap(HC.key, inst, "font-weight:700");
      return m;
    });
  }

  // java / gradle / default
  const kws = (KEYWORDS[lang] || KEYWORDS.java).join("|");
  const re = new RegExp(
    "(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)" +           // comment
    "|(\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*')" + // string
    "|(@\\w+)" +                                          // annotation
    "|\\b(" + LITERALS.join("|") + ")\\b" +               // literals
    "|\\b(" + kws + ")\\b" +                              // keywords
    "|\\b(\\d[\\w.]*)\\b",                                // number
    "g");
  return e.replace(re, (m, com, str, ann, lit, key, num) => {
    if (com != null) return wrap(HC.com, com, "font-style:italic");
    if (str != null) return wrap(HC.str, str);
    if (ann != null) return wrap(HC.ann, ann);
    if (lit != null) return wrap(HC.lit, lit);
    if (key != null) return wrap(HC.key, key, "font-weight:600");
    if (num != null) return wrap(HC.num, num);
    return m;
  });
}
