// Extra fonts for scripts DM Sans does not cover, keyed by LOCALES[].font.
// DM Sans already ships latin + latin-ext (fr de it id tr da sv fi need nothing here).
//
// Self-hosted from Fontsource so the build never calls Google Fonts. Each
// @font-face has a unicode-range, so files download only when a page uses the
// glyphs. Add a package here when the first language using it ships, not before:
// every import adds its @font-face CSS to all /[lang]/ pages.
import "@fontsource-variable/noto-sans";
import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/noto-sans-sc";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource-variable/noto-sans-bengali";
import "@fontsource-variable/noto-sans-devanagari";
import "@fontsource-variable/noto-sans-armenian";

export const LANG_FONTS = {
  noto: "Noto Sans Variable",
  jp: "Noto Sans JP Variable",
  kr: "Noto Sans KR Variable",
  sc: "Noto Sans SC Variable",
  arabic: "Noto Sans Arabic Variable",
  bengali: "Noto Sans Bengali Variable",
  devanagari: "Noto Sans Devanagari Variable",
  armenian: "Noto Sans Armenian Variable",
};

// CSS that puts the language's font in front of DM Sans (Tailwind font-sans reads --font-sans).
export function langFontCss(locale) {
  const family = LANG_FONTS[locale.font];
  if (!family) return "";
  return `html:lang(${locale.htmlLang}){--font-sans:'${family}',var(--font-dm-sans),sans-serif}`;
}
