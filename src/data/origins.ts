// Countries people can pick as "where I'm from" on their profile (shown with a flag).

const ORIGINS: [string, string][] = [
  ['Argentina', 'AR'], ['Australia', 'AU'], ['Austria', 'AT'], ['Belgium', 'BE'], ['Brazil', 'BR'], ['Cambodia', 'KH'],
  ['Canada', 'CA'], ['Chile', 'CL'], ['China', 'CN'], ['Colombia', 'CO'], ['Czechia', 'CZ'], ['Denmark', 'DK'],
  ['Egypt', 'EG'], ['Estonia', 'EE'], ['Finland', 'FI'], ['France', 'FR'], ['Germany', 'DE'], ['Greece', 'GR'],
  ['Hong Kong', 'HK'], ['Hungary', 'HU'], ['India', 'IN'], ['Indonesia', 'ID'], ['Ireland', 'IE'], ['Israel', 'IL'],
  ['Italy', 'IT'], ['Japan', 'JP'], ['Kazakhstan', 'KZ'], ['Laos', 'LA'], ['Latvia', 'LV'], ['Lithuania', 'LT'],
  ['Malaysia', 'MY'], ['Mexico', 'MX'], ['Morocco', 'MA'], ['Myanmar', 'MM'], ['Netherlands', 'NL'], ['New Zealand', 'NZ'],
  ['Nigeria', 'NG'], ['Norway', 'NO'], ['Pakistan', 'PK'], ['Philippines', 'PH'], ['Poland', 'PL'], ['Portugal', 'PT'],
  ['Romania', 'RO'], ['Russia', 'RU'], ['Saudi Arabia', 'SA'], ['Singapore', 'SG'], ['Slovakia', 'SK'], ['South Africa', 'ZA'],
  ['South Korea', 'KR'], ['Spain', 'ES'], ['Sri Lanka', 'LK'], ['Sweden', 'SE'], ['Switzerland', 'CH'], ['Taiwan', 'TW'],
  ['Thailand', 'TH'], ['Türkiye', 'TR'], ['Ukraine', 'UA'], ['United Arab Emirates', 'AE'], ['United Kingdom', 'GB'],
  ['England', 'GB'], ['Scotland', 'GB'], ['Wales', 'GB'], ['Northern Ireland', 'GB'], ['United States', 'US'], ['Vietnam', 'VN'],
];

export const ORIGIN_NAMES = ORIGINS.map(([n]) => n);

const SPECIAL: Record<string, string> = {
  England: '🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}',
  Scotland: '🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}',
  Wales: '🏴\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}',
};

/** Flag emoji for a country name (case-insensitive), or 🌍 if we don't know it. */
export function originFlag(name: string | null | undefined): string {
  if (!name) return '🌍';
  const hit = ORIGINS.find(([n]) => n.toLowerCase() === name.trim().toLowerCase());
  if (!hit) return '🌍';
  if (SPECIAL[hit[0]]) return SPECIAL[hit[0]];
  return [...hit[1]].map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65)).join('');
}
