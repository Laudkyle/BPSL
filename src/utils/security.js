// Small helpers for handling untrusted data (form input and CMS content).

// Only allow http(s) links. Anything else (javascript:, data:, etc.) becomes "#",
// so a bad value saved in the admin panel cannot run code on the public site.
export const safeUrl = (url) => {
  if (typeof url !== "string") return "#";
  try {
    const parsed = new URL(url.trim(), window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : "#";
  } catch {
    return "#";
  }
};

export const isValidEmail = (value) =>
  /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-zA-Z]{2,}$/.test(
    String(value).trim()
  );

// Digits with an optional leading + and common separators, 9 to 15 digits.
export const isValidPhone = (value) => {
  const v = String(value).trim();
  if (!/^\+?[\d\s()-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "").length;
  return digits >= 9 && digits <= 15;
};

// Strip control characters and cap the length of free-text input.
export const cleanText = (value, max = 500) =>
  String(value ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
