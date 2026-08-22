// Self-check for the portrait crop maths. Run: node src/utils/framing.check.js
// Deliberately not imported anywhere, so it stays out of the browser bundle.
import { strict as assert } from "node:assert";
import { framingStyle, panFraming } from "./framing.js";

const box = { width: 100, height: 100 };

assert.deepEqual(
  panFraming({ x: 50, y: 50, zoom: 1 }, 0, 0, box),
  { x: 50, y: 50 },
  "no drag must not move the frame"
);

// Dragging right by 20% of the box reveals more of the image's left side.
assert.equal(panFraming({ x: 50, y: 50, zoom: 1 }, 20, 0, box).x, 30);
assert.equal(panFraming({ x: 50, y: 50, zoom: 1 }, 0, 20, box).y, 30);

// At 2x zoom the same cursor travel covers half as much of the frame.
assert.equal(panFraming({ x: 50, y: 50, zoom: 2 }, 20, 0, box).x, 40);

// Never escapes the 0–100 object-position range.
assert.equal(panFraming({ x: 50, y: 50, zoom: 1 }, -999, 0, box).x, 100);
assert.equal(panFraming({ x: 50, y: 50, zoom: 1 }, 999, 0, box).x, 0);

assert.equal(framingStyle({ zoom: 1.4, x: 50, y: 12 }).objectPosition, "50% 12%");
assert.equal(framingStyle(undefined).transform, "scale(1)", "must survive missing framing");

console.log("framing self-check OK");
