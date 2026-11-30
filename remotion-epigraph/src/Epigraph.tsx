import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "./kit/theme";

/**
 * E. Epigraph (no narration, NO AUDIO: the student adds the Satie piano in editing; license in docs/sources.md).
 * Pure black, serif quote revealed word by word (fade + rise + de-blur, staggered), key words in
 * 3b1b colors from the start, attribution in 3b1b yellow written on outline-then-fill, ~2 s hold, fade.
 * Exact verified wording (fact-check E1). All timing in seconds; every animation ends in a fixed final state.
 */
export const EPIGRAPH_SECONDS = 10;

// 3b1b colors, used only in the epigraph
const WHITE = "#ECECEC";
const RED = "#FC6255";
const BLUE = "#58C4DD";
const YELLOW = "#FFFF00";

type Word = { text: string; color?: string };
const w = (s: string, color?: string): Word[] => s.split(" ").map((text) => ({ text, color }));
const LINES: Word[][] = [
  [...w("“A distributed system is one in which the"), ...w("failure", RED)],
  [...w("of a computer"), ...w("you didn’t even know existed", BLUE)],
  [...w("can render your own computer"), { text: "unusable", color: RED }, { text: ".”", color: WHITE }],
];
const ATTRIBUTION = "—Leslie Lamport";

// timeline (s)
const T = {
  start: 1.0, // first word
  stagger: 0.07, // between words
  linePause: 0.2, // extra pause at each line break
  wordDur: 0.6, // fade/rise/de-blur duration of one word
  attrib: 4.6, // write-on start
  charStagger: 0.06,
  charStroke: 0.5, // outline draw time per glyph
  charFill: 0.45, // fill time per glyph (starts when the outline is 60 % drawn)
  fadeStart: 8.6,
  fadeEnd: 9.4,
};

const QUOTE_SIZE = 56;
const ATTR_SIZE = 46;
const TOP = 262;
const LINE_H = Math.round(QUOTE_SIZE * 1.5);
const ease = Easing.out(Easing.cubic);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Start time of each word, in reading order. */
const wordStarts = (() => {
  const out: number[][] = [];
  let t = T.start;
  LINES.forEach((line, i) => {
    if (i > 0) t += T.linePause;
    out.push(
      line.map(() => {
        const s = t;
        t += T.stagger;
        return s;
      }),
    );
  });
  return out;
})();

export const Epigraph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  const fade = 1 - interpolate(s, [T.fadeStart, T.fadeEnd], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        <div style={{ position: "absolute", top: TOP, left: 0, right: 0, textAlign: "center" }}>
          {LINES.map((line, i) => (
            <div key={i} style={{ height: LINE_H, whiteSpace: "nowrap", fontFamily: FONT.serif, fontSize: QUOTE_SIZE, color: WHITE }}>
              {line.map((word, k) => {
                const p = interpolate(s, [wordStarts[i][k], wordStarts[i][k] + T.wordDur], [0, 1], { ...clamp, easing: ease });
                const done = p >= 1;
                // punctuation glued to the previous word: no leading space
                const space = k > 0 && !word.text.startsWith(".") ? " " : "";
                return (
                  <React.Fragment key={k}>
                    {space}
                    <span
                      style={{
                        display: "inline-block",
                        color: word.color ?? WHITE,
                        opacity: p,
                        // final state = no transform, no filter (crisp, nothing left animating)
                        transform: done ? undefined : `translateY(${(1 - p) * 6}px)`,
                        filter: done ? undefined : `blur(${(1 - p) * 4}px)`,
                      }}
                    >
                      {word.text}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          ))}
        </div>
        <WriteOn s={s} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Outline-then-fill write-on. ONE <text> element laid out by the browser (no measuring), one <tspan>
 * per glyph, so the outline and the fill share the exact same geometry. When a glyph is done its
 * stroke is removed entirely; after the last glyph nothing changes any more.
 */
const WriteOn: React.FC<{ s: number }> = ({ s }) => {
  const DASH = 600; // longer than any glyph outline at this size
  const chars = ATTRIBUTION.split("");
  const y = TOP + LINE_H * 3 + 52;
  return (
    <svg width={1920} height={ATTR_SIZE * 2} style={{ position: "absolute", left: 0, top: y - ATTR_SIZE * 1.2 }}>
      <text x={960} y={Math.round(ATTR_SIZE * 1.2)} textAnchor="middle" fontFamily={FONT.serif} fontSize={ATTR_SIZE}>
        {chars.map((ch, i) => {
          const t0 = T.attrib + i * T.charStagger;
          const sp = interpolate(s, [t0, t0 + T.charStroke], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
          const fill = interpolate(s, [t0 + T.charStroke * 0.6, t0 + T.charStroke * 0.6 + T.charFill], [0, 1], { ...clamp, easing: ease });
          const finished = fill >= 1;
          return (
            <tspan
              key={i}
              fill={YELLOW}
              fillOpacity={fill}
              stroke={finished || sp <= 0 ? "none" : YELLOW}
              strokeWidth={1.2}
              strokeOpacity={1 - fill}
              strokeDasharray={finished ? undefined : DASH}
              strokeDashoffset={finished ? undefined : DASH * (1 - sp)}
            >
              {ch}
            </tspan>
          );
        })}
      </text>
    </svg>
  );
};
