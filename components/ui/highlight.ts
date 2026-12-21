import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

const themes = { light: "github-light", dark: "github-dark" };
const highlighter = createHighlighterCore({
  engine: createJavaScriptRegexEngine(),
  themes: [
    import("shiki/themes/github-light.mjs"),
    import("shiki/themes/github-dark.mjs"),
  ],
  langs: [
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/bash.mjs"),
    import("shiki/langs/css.mjs"),
  ],
});
export async function highlight(code: string, lang: string) {
  return (await highlighter).codeToTokens(code, { lang, themes }).tokens;
}
