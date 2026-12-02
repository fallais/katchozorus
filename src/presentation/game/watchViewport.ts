/** Calls `onChange` when the element resizes or the devicePixelRatio changes (zoom, monitor switch). */
export function watchViewport(element: HTMLElement, onChange: () => void): () => void {
  const resizeObserver = new ResizeObserver(onChange);
  resizeObserver.observe(element);

  let ratioQuery: MediaQueryList | undefined;
  const onRatioChange = (): void => {
    armRatioQuery();
    onChange();
  };
  // A resolution media query only matches one ratio, so it must be re-created after each change.
  function armRatioQuery(): void {
    ratioQuery?.removeEventListener("change", onRatioChange);
    ratioQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    ratioQuery.addEventListener("change", onRatioChange);
  }
  armRatioQuery();

  return () => {
    resizeObserver.disconnect();
    ratioQuery?.removeEventListener("change", onRatioChange);
  };
}
