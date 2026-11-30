const MONTHS = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
};

export function escape(value) {
  if (value == null) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function attrs(map) {
  return Object.entries(map)
    .filter(([, v]) => v !== false && v != null && v !== "")
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escape(v)}"`))
    .join("");
}

export function formatDate(raw, lang = "en") {
  if (!raw) return "";
  const d = new Date(`${raw}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return raw;

  const months = MONTHS[lang] ?? MONTHS.en;
  const month = months[d.getUTCMonth()];

  return lang === "pt"
    ? `${d.getUTCDate()} ${month} ${d.getUTCFullYear()}`
    : `${month} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function formatDateShort(raw, lang = "en") {
  return formatDate(raw, lang).toUpperCase();
}

export function absoluteUrl(base, path = "/") {
  return `${String(base).replace(/\/+$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function classNames(...names) {
  return names.filter(Boolean).join(" ");
}

export function indent(html, spaces = 0) {
  if (!spaces) return html;
  const pad = " ".repeat(spaces);
  let inPre = false;
  return String(html)
    .split("\n")
    .map((line) => {
      const out = !inPre && line.trim() ? pad + line : line;
      const opens = (line.match(/<pre[\s>]/g) || []).length;
      const closes = (line.match(/<\/pre>/g) || []).length;
      if (opens > closes) inPre = true;
      else if (closes > opens) inPre = false;
      return out;
    })
    .join("\n");
}
