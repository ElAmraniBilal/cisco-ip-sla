import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const f = (family: string, file: string, weight: string, style = "normal") =>
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, style, format: "woff2" });

/** Bundled OFL fonts (licenses in public/fonts). Call once at startup. */
export const loadAllFonts = () =>
  Promise.all([
    ...["400", "500", "600", "700", "800"].map((w) => f("Inter", `inter-latin-${w}-normal.woff2`, w)),
    ...["400", "500", "700"].map((w) => f("JetBrains Mono", `jetbrains-mono-latin-${w}-normal.woff2`, w)),
    f("CMU Serif", "cmu-serif-500-roman.woff2", "400"),
    f("CMU Serif", "cmu-serif-500-italic.woff2", "400", "italic"),
  ]);
