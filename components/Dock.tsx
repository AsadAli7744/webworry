import { QuoteLink } from "./links";

/** Quote button that stays at the bottom of the screen on phones. */
export function Dock() {
  return (
    <div className="dock">
      <QuoteLink>Get a quote</QuoteLink>
    </div>
  );
}
