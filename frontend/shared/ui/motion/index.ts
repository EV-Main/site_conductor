// Public API of the motion slice. Import from `@/shared/ui/motion`, never from
// a file inside it — the internals (tokenizer, variant shapes) are free to move.
//
// Five primitives cover this surface:
//   Reveal      — one block fades/rises into view
//   Settle      — a block already on screen firms up (no delay, never opacity 0)
//   Stagger     — a row or grid arrives in sequence (+ StaggerItem per child)
//   Unveil      — a framed picture opens from its top edge down
//   CountUp     — a figure counts up to its value
//
// All five run once. Each hidden start state carries `data-reveal`, which
// redesign.css puts at rest under `prefers-reduced-motion` and without scripts.
// Reveal, Settle and Stagger animate compositor properties, Unveil clips one
// box, and CountUp writes text into one node. Timing comes from ./tokens.
export { Reveal, type RevealFrom, type RevealProps } from "./reveal";
export { Settle, type SettleProps } from "./settle";
export {
  Stagger,
  StaggerItem,
  type StaggerItemProps,
  type StaggerProps,
} from "./stagger";
export { Unveil, type UnveilProps } from "./unveil";
export { CountUp, type CountUpProps } from "./count-up";
export {
  DUR,
  EASE,
  RISE,
  SETTLE_OPACITY,
  STAGGER,
  VIEWPORT,
  VIEWPORT_LIVE,
  VIEWPORT_Y,
} from "./tokens";
