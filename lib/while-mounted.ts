/**
 * For an effect: runs a page script once the page is ready, and tells it to stop when the visitor leaves.
 * The short wait means React's development-only second run does not start the script twice.
 */
export function whileMounted(start: (signal: AbortSignal) => void) {
  const controller = new AbortController();
  const timer = setTimeout(() => start(controller.signal));
  return () => { clearTimeout(timer); controller.abort(); };
}
