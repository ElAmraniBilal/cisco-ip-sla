import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { loadAllFonts } from "./kit/fonts";
import { Epigraph, EPIGRAPH_SECONDS } from "./Epigraph";

loadAllFonts();

// fps is a render-time prop: previews at 15/30 fps, the final master at 60 fps.
type FpsProps = { fps: number };

const withSeconds =
  (seconds: number): CalculateMetadataFunction<FpsProps> =>
  ({ props }) => ({ fps: props.fps, durationInFrames: Math.round(seconds * props.fps) });

export const Root: React.FC = () => (
  <Composition
    id="Epigraph"
    component={Epigraph as React.FC<FpsProps>}
    defaultProps={{ fps: 30 }}
    calculateMetadata={withSeconds(EPIGRAPH_SECONDS)}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={1}
  />
);
