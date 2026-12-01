import React from "react";
import { Composition } from "remotion";
import { AdVideo } from "./Video";

export const Root = () => {
  return (
    <Composition
      id="LegalFlowAd"
      component={AdVideo}
      durationInFrames={1425}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
