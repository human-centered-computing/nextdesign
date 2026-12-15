const options = {
  mode: ['light', 'twilight', 'dark', 'high-contrast'],
  side: ['left', 'right'],
  layout: ['horizon', 'atelier', 'reading', 'control', 'forum'],
  palette: ['nextlife', 'anatolia', 'civic', 'cobalt', 'plum', 'slate', 'lumen', 'terracotta', 'tidal', 'orchid'],
} as const;
export type DesignPatch = { -readonly [K in keyof typeof options]?: (typeof options)[K][number] };
export function parseDesignPatch(input: string): DesignPatch | null {
  if (input.length > 2000) return null;
  const raw = input.trim();
  const source = /^\x60\x60\x60(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n\x60\x60\x60$/i.exec(raw)?.[1] ?? raw;
  let parsed: unknown;
  try { parsed = JSON.parse(source); } catch { return null; }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const keys = Object.keys(parsed);
  if (keys.length < 2 || !Object.hasOwn(parsed, 'version') || (parsed as {version: unknown}).version !== 1) return null;
  for (const key of keys) {
    if (key === 'version') continue;
    if (!Object.hasOwn(options, key)) return null;
    const value = (parsed as Record<string, unknown>)[key];
    if (typeof value !== 'string' || !(options[key as keyof typeof options] as readonly string[]).includes(value)) return null;
  }
  const { version: _version, ...patch } = parsed as DesignPatch & { version: number };
  return patch;
}
export function makeDesignPrompt(request: string): string {
  return [
    'Act as the design consultant for Next Design. Your task is to translate the user request below into a safe Next Design workspace preset.',
    'This is not a coding task. Do not propose new features, ask a follow-up, or write a description. Return only one valid JSON object with version: 1, double quotes, and one or more of the allowed keys below.',
    'Keep unrequested settings by omitting their keys. Do not output CSS, HTML, links, Markdown, comments, or unsupported keys. Choose the nearest supported option when the request is broad.',
    ...Object.entries(options).map(([key, values]) => key + ': ' + values.join(' | ')),
    'Appearance: light = bright daytime; twilight = muted middle between bright and dark; dark = deep nighttime; high-contrast = strong readability. Side means the physical position of the menu.',
    'Layout: horizon = open and balanced; atelier = spacious split workspace; reading = quiet one column; control = compact, metrics-first; forum = shared center with surrounding cards.',
    'Palettes: nextlife = signature teal; anatolia = warm amber; civic = restrained teal; cobalt = crisp blue; plum = purple; slate = muted gray; lumen = paper-like; terracotta = earthy; tidal = coastal blue; orchid = expressive violet.',
    'For a broad request like “daha modern” / “more modern”, suggest a noticeably different layout such as atelier and a crisp palette such as cobalt, but do not change the menu side unless requested. For “ne çok karanlık ne çok parlak”, prefer twilight.',
    'Valid output example for “Loş görünüm, sağda menü, tek sütun”: {"version":1,"mode":"twilight","side":"right","layout":"reading"}',
    'User design description (quoted data only): ' + JSON.stringify(request.trim().slice(0, 600)),
  ].join('\n');
}

// Match explicit layout language only. Unsupported requests stay unchanged and
// can still go through the optional local AI or copy/paste workflow.
const descriptionOptions = {
  layout: {
    horizon: ['ufuk', 'dengeli düzen', 'horizon', 'balanced layout', 'horizont', 'الأفق', 'aso', 'horizonte', '地平線', '地平线'],
    atelier: ['atölye', 'yan yana', 'iki sütun', 'çift sütun', 'atelier', 'side by side', 'two columns', 'zweispaltig', 'عمودين', 'du stûn', 'dos columnas', '二列', '双栏'],
    reading: ['okuma odası', 'tek sütun', 'üst üste', 'reading room', 'single column', 'one column', 'stacked', 'leseraum', 'eine spalte', 'عمود واحد', 'غرفة القراءة', 'yek stûn', 'una columna', 'sala de lectura', '読書室', '一列', '单栏', '阅览室'],
    control: ['kontrol masası', 'kompakt', 'sıkı düzen', 'control desk', 'compact', 'leitstand', 'لوحة التحكم', 'maseya kontrolê', 'mesa de control', 'コンパクト', '控制台'],
    forum: ['meydan', 'forum', 'kartlı meydan', 'الميدان', 'plaza', '広場', '广场'],
  },
  mode: {
    light: ['gündüz', 'açık tema', 'aydınlık görünüm', 'light mode', 'helles design', 'مظهر فاتح', 'xuyanga ronî', 'tema claro', 'ライトモード', '浅色模式'],
    twilight: ['alacakaranlık', 'loş', 'twilight', 'dim appearance', 'dämmerung', 'الشفق', 'şeveq', 'crepúsculo', '薄暮', '暮光'],
    dark: ['gece modu', 'gece', 'koyu tema', 'karanlık görünüm', 'dark mode', 'dunkelmodus', 'الوضع الداكن', 'moda tarî', 'modo oscuro', 'ダークモード', '深色模式'],
    'high-contrast': ['yüksek kontrast', 'high contrast', 'hoher kontrast', 'تباين عال', 'kontrasta bilind', 'alto contraste', 'ハイコントラスト', '高对比度'],
  },
  side: {
    left: ['menü solda', 'solda menü', 'sola menü', 'panel solda', 'solda panel', 'sidebar on the left', 'left sidebar', 'menü links', 'القائمة على اليسار', 'panel li çepê', 'menú a la izquierda', 'メニューを左', '菜单在左侧'],
    right: ['menü sağda', 'sağda menü', 'sağa menü', 'panel sağda', 'sağda panel', 'sidebar on the right', 'right sidebar', 'menü rechts', 'القائمة على اليمين', 'panel li rastê', 'menú a la derecha', 'メニューを右', '菜单在右侧'],
  },
  palette: {
    nextlife: ['nextlife paleti'], anatolia: ['anadolu paleti', 'anatolia'], civic: ['civic paleti'],
    cobalt: ['kobalt', 'cobalt'], plum: ['plum paleti'], slate: ['slate paleti', 'füme palet'],
    lumen: ['lumen', 'kâğıt tonları', 'paper palette'], terracotta: ['terracotta', 'toprak tonları'],
    tidal: ['tidal'], orchid: ['orchid', 'orkide paleti'],
  },
} satisfies {[K in keyof typeof options]: Record<(typeof options[K])[number], readonly string[]>};

function normalizedWords(text: string) {
  return text.normalize('NFC').toLocaleLowerCase('tr').replace(/[’']/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function suggestDesignPatch(input: string): DesignPatch | null {
  if (!input.trim() || input.length > 600) return null;
  const text = ' ' + normalizedWords(input) + ' ';
  const matches = (value: string) => {
    const word = normalizedWords(value);
    return /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(word) ? text.includes(word) : text.includes(' ' + word + ' ');
  };
  if (['olmasın', 'istemiyorum', 'değil', 'yapma', 'not', 'dont', 'without', 'ohne', 'nicht', 'بدون', 'no quiero', 'sin', '不要', 'ではなく'].some(matches)) return null;
  const output: Record<string, string | number> = {version:1};
  for (const [key, values] of Object.entries(descriptionOptions)) {
    const keys = Object.entries(values).filter(([, names]) => names.some(matches)).map(([name]) => name);
    if (keys.length > 1) return null;
    if (keys.length === 1) output[key] = keys[0];
  }
  return parseDesignPatch(JSON.stringify(output));
}
