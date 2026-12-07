import React from "react";
import { Composition } from "remotion";
import { BlackTomShort, BLACKTOM_FRAMES } from "./videos/blacktom/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BlackTomShort" component={BlackTomShort} durationInFrames={BLACKTOM_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
