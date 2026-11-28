import type { Slide } from './slide.js';

type Presentation = {
  id: string;
  name: string;
  activeSlideId: string;
  slides: Slide[];
}

export { Presentation, Slide };