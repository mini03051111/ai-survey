import React from 'react';
import { Composition, Sequence } from 'remotion';
import { sceneFrames } from './kit';
import { Scene1, Scene2, Scene3, Scene4, Scene5 } from './scenesA';
import { Scene6, Scene7, Scene8 } from './scenesB';
import { Scene9 } from './scene9';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];
export const SHOTS = SCENES.map((_, i) => sceneFrames(i + 1));
export const FROM = SHOTS.map((_, i) => SHOTS.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = SHOTS.reduce((a, b) => a + b, 0);

const Video: React.FC = () => (
  <>
    {SCENES.map((S, i) => <Sequence key={i} from={FROM[i]} durationInFrames={SHOTS[i]}><S /></Sequence>)}
  </>
);
export const Root: React.FC = () => (
  <>
    <Composition id="Ep01" component={Video} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    {SCENES.map((S, i) => <Composition key={i} id={`S${i + 1}`} component={S} durationInFrames={SHOTS[i]} fps={30} width={1920} height={1080} />)}
  </>
);
