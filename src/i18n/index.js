// Panel language: follows the phone/computer language (pt, en, es, it), or the
// choice saved in Ajustes. The panel is written in Portuguese; this swaps the
// texts on screen using dict.tsv. Anything inside translate="no" (customer
// chats, names, what the owner typed) is never touched.
import table from "./dict.tsv?raw";

export const LANGS = [
  ["pt", "Português"],
  ["en", "English"],
  ["es", "Español"],
  ["it", "Italiano"],
];
const codes = LANGS.map(([c]) => c);
const KEY = "cassist-lang";

export function savedLang() {
  try {
    return localStorage.getItem(KEY) || "auto";
  } catch {
    return "auto";
  }
}
function systemLang() {
  const list = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "pt-BR"];
  for (const tag of list) {
    const c = String(tag).slice(0, 2).toLowerCase();
    if (codes.includes(c)) return { lang: c, tag };
  }
  return { lang: "pt", tag: "pt-BR" };
}
function pick() {
  const saved = savedLang();
  if (codes.includes(saved))
    return {
      lang: saved,
      tag: { pt: "pt-BR", en: "en-GB", es: "es-ES", it: "it-IT" }[saved],
    };
  return systemLang();
}
const chosen = pick();
export const LANG = chosen.lang;
// For dates and numbers (currency stays the business's own).
export const LOCALE = LANG === "pt" ? "pt-BR" : chosen.tag;

export function setLang(value) {
  try {
    if (value === "auto") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {
    /* private mode: the choice lasts until the page closes */
  }
  location.reload();
}

const exact = new Map();
const patterns = [];
if (LANG !== "pt") {
  const col = codes.indexOf(LANG);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const line of table.split("\n").slice(1)) {
    const cells = line.split("\t");
    const from = cells[0]?.trim(),
      to = cells[col]?.trim();
    if (!from || !to) continue;
    if (/\{\d\}/.test(from)) {
      const order = [];
      const source =
        "^" +
        from
          .split(/(\{\d\})/)
          .map((part) => {
            const m = part.match(/^\{(\d)\}$/);
            if (!m) return esc(part);
            order.push(Number(m[1]));
            return "(.+?)";
          })
          .join("") +
        "$";
      patterns.push({
        re: new RegExp(source, "s"),
        order,
        to,
        size: from.length,
      });
    } else exact.set(from, to);
  }
  // Most specific first.
  patterns.sort((a, b) => b.size - a.size);
}

function core(text) {
  if (exact.has(text)) return exact.get(text);
  for (const p of patterns) {
    const m = text.match(p.re);
    if (!m) continue;
    let out = p.to;
    p.order.forEach((n, i) => {
      out = out.replace(`{${n}}`, m[i + 1]);
    });
    return out;
  }
  return null;
}
// t("Texto em português") for the few texts that are not on the page
// (confirm dialogs, notifications, the page title).
export function t(text) {
  if (LANG === "pt" || typeof text !== "string") return text;
  const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const out = core(m[2]);
  return out == null ? text : m[1] + out + m[3];
}

const ATTRS = ["placeholder", "aria-label", "title", "alt"];
const done = new WeakMap(); // node -> last text we wrote
function skip(el, text) {
  return (
    !el ||
    el.closest?.(
      text ? '[translate="no"],script,style,textarea' : '[translate="no"]',
    )
  );
}
function textNode(n) {
  const v = n.nodeValue;
  if (!v || !/[A-Za-zÀ-ú]/.test(v) || done.get(n) === v) return;
  if (skip(n.parentElement, true)) return;
  const out = t(v);
  done.set(n, out);
  if (out !== v) n.nodeValue = out;
}
function element(el) {
  if (skip(el)) return;
  const seen = done.get(el) || {};
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (!v || seen[a] === v) continue;
    const out = t(v);
    seen[a] = out;
    if (out !== v) el.setAttribute(a, out);
  }
  done.set(el, seen);
}
function walk(root) {
  if (root.nodeType === 3) return textNode(root);
  if (root.nodeType !== 1) return;
  element(root);
  const w = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
  );
  for (let n = w.nextNode(); n; n = w.nextNode())
    n.nodeType === 3 ? textNode(n) : element(n);
}

export function startTranslation() {
  document.documentElement.lang = LOCALE;
  if (LANG === "pt") return;
  walk(document.body);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === "characterData") textNode(m.target);
      else if (m.type === "attributes") element(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
}
