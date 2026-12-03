/** Animated "Scroll" cue at the bottom of the hero. Styles live under "Scroll indicator" in index.css. */
export function ScrollIndicator() {
  return (
    <div className="scroll-indicator" aria-hidden="true">
      <span className="scroll-mouse"><i /></span>
      <span>Scroll</span>
    </div>
  )
}
