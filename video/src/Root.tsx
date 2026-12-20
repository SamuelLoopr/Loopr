import { Composition } from 'remotion'
import { Hero } from './Hero'
import { Niche } from './Niche'
import { DURATION, FPS } from './theme'

export const Root = () => (
  <>
    <Composition id="HeroDesktop" component={Hero} width={1920} height={1080} fps={FPS} durationInFrames={DURATION} />
    <Composition id="HeroMobile" component={Hero} width={1080} height={1350} fps={FPS} durationInFrames={DURATION} />
    <Composition id="TandvardDesktop" component={Niche} defaultProps={{ storyId: 'tandvard' as const }} width={1920} height={1080} fps={FPS} durationInFrames={DURATION} />
    <Composition id="TandvardMobile" component={Niche} defaultProps={{ storyId: 'tandvard' as const }} width={1080} height={1350} fps={FPS} durationInFrames={DURATION} />
    <Composition id="BemanningDesktop" component={Niche} defaultProps={{ storyId: 'bemanning' as const }} width={1920} height={1080} fps={FPS} durationInFrames={DURATION} />
    <Composition id="BemanningMobile" component={Niche} defaultProps={{ storyId: 'bemanning' as const }} width={1080} height={1350} fps={FPS} durationInFrames={DURATION} />
  </>
)
