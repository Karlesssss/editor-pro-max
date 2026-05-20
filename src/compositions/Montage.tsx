import React from "react";
import {AbsoluteFill, staticFile} from "remotion";
import {TransitionSeries} from "@remotion/transitions";
import {FitVideo} from "../components/media/FitVideo";
import {TRANSITION_PRESETS} from "../components/transitions/TransitionPresets";

const CLIP_DURATION_FRAMES = 300; // 10s at 30fps

const clips = [
  staticFile("assets/01.mp4"),
  staticFile("assets/02.mp4"),
  staticFile("assets/03.mp4"),
  staticFile("assets/04.mp4"),
];

export const Montage: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={CLIP_DURATION_FRAMES}>
          <FitVideo src={clips[0]} fit="cover" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition {...TRANSITION_PRESETS.fadeQuick} />

        <TransitionSeries.Sequence durationInFrames={CLIP_DURATION_FRAMES}>
          <FitVideo src={clips[1]} fit="cover" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition {...TRANSITION_PRESETS.fadeQuick} />

        <TransitionSeries.Sequence durationInFrames={CLIP_DURATION_FRAMES}>
          <FitVideo src={clips[2]} fit="cover" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition {...TRANSITION_PRESETS.fadeQuick} />

        <TransitionSeries.Sequence durationInFrames={CLIP_DURATION_FRAMES}>
          <FitVideo src={clips[3]} fit="cover" />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
