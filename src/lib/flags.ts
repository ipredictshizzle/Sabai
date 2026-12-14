// Flag emoji → bundled flag picture (public/flags, from the MIT-licensed flag-icons project).

/** ISO code from a flag emoji: 🇹🇭 → "th", 🏴󠁧󠁢󠁥󠁮󠁧󠁿 → "gb-eng". Null for anything else. */
export function flagCode(emoji: string): string | null {
  const cps = [...emoji].map((c) => c.codePointAt(0)!);
  if (cps.length === 2 && cps.every((c) => c >= 0x1f1e6 && c <= 0x1f1ff)) {
    return cps.map((c) => String.fromCharCode(c - 0x1f1e6 + 97)).join('');
  }
  if (cps[0] === 0x1f3f4 && cps.length > 2 && cps[cps.length - 1] === 0xe007f) {
    const tag = cps.slice(1, -1).map((c) => String.fromCharCode(c - 0xe0000)).join('');
    return `${tag.slice(0, 2)}-${tag.slice(2)}`;
  }
  return null;
}

export function flagUrl(emoji: string): string | null {
  const code = flagCode(emoji);
  return code ? `${import.meta.env.BASE_URL}flags/${code}.svg` : null;
}

/** HTML for map markers (built as strings). */
export function flagHtml(emoji: string, cls: string): string {
  const url = flagUrl(emoji);
  return url ? `<img class="flag ${cls}" src="${url}" alt="">` : `<span class="${cls}">${emoji}</span>`;
}
