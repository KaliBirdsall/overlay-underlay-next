# Overlay / Underlay: Uncover it yourself

An interactive mockup that lets you wipe the paint off Jacques-Louis David's 1788 portrait of Antoine and Marie Anne Lavoisier to uncover the first version hidden beneath it.

**[Try it live](https://kalibirdsall.github.io/overlay-underlay-next/)**

![The mockup: a phone showing the framed painting with part of the paint wiped away to reveal the X-ray underneath](images/preview.jpg)

## The idea

In 2019, conservators at The Metropolitan Museum of Art used macro X-ray fluorescence scans to find a very different first version under the surface of this painting: an extravagant feathered hat, tall shelves behind the couple and a much larger glass instrument. Visitors standing in front of the painting have no way to see any of it.

This project is the next iteration of my AR prototype, Overlay / Underlay. The first prototype was marker-based AR built with A-Frame and AR.js: point your phone at a marker and the X-ray appears over the painting. This version redesigns the experience so visitors uncover the hidden layer with their own hand.

## What you can do

- **Wipe the paint away.** Move your mouse over the painting, or drag a finger on a phone. The paint flakes off in fine flecks and sparkles as you go.
- **Compare five scans.** Switch between the combined X-ray and the separate lead, mercury, iron and calcium maps, each with a short note on what it shows.
- **Follow the story.** Captions change as you uncover more of the painting, and a meter shows how much you've revealed.
- **Listen.** Press play to hear my narration of the painting's story.
- **Use it however you browse.** One button uncovers the whole painting and another restores it. Everything works from a keyboard, progress is announced to screen readers, and reduced motion turns the flecks off.

This is a design mockup that runs in the browser. It doesn't use the camera or AR yet. The next step is to connect it to image tracking on the real painting, so visitors can use it in the gallery.

## How it's built

I built this with vibe coding: I designed the experience and directed the build, and wrote the code with Claude (Anthropic's AI assistant).

- Plain HTML, CSS and JavaScript. No frameworks, no build step and no libraries.
- The painting is drawn on an HTML canvas over the X-ray image. Wiping erases canvas pixels along the pointer's path.
- The flecks and sparkles are small particles drawn on a second canvas, sampled from the paint colours where you wipe.
- The meter counts how many pixels have been cleared.
- The element maps were lined up with the painting so they sit exactly under the paint.

## Files

```
index.html        the page
styles.css        layout and the phone mockup
main.js           the wipe, flecks, scans, captions and narration
favicon.svg
images/           the painting, the X-ray, the four element maps and the preview image
audio/            the narration
```

## Credits

An independent project, not affiliated with or endorsed by The Metropolitan Museum of Art.

- **The painting:** Jacques Louis David, *Antoine Laurent Lavoisier (1743–1794) and Marie Anne Lavoisier (Marie Anne Pierrette Paulze, 1758–1836)*, 1788. Oil on canvas. The Metropolitan Museum of Art, New York, Purchase, Mr. and Mrs. Charles Wrightsman Gift, in honor of Everett Fahy, 1977 (1977.10).
- **The X-ray and element maps:** Elemental distribution maps obtained by macro X-ray fluorescence (MA-XRF). Department of Scientific Research and Department of Paintings Conservation, The Metropolitan Museum of Art, New York. Originally published by S.A. Centeno, D. Mahon, F. Carò and D. Pullins, "Discovering the evolution of Jacques-Louis David's portrait of Antoine-Laurent and Marie-Anne Pierrette Paulze Lavoisier," *Heritage Science* 9 (2021). https://doi.org/10.1186/s40494-021-00551-y

Design, code and narration by Kali Birdsall.
