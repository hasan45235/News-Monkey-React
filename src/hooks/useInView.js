import { useEffect, useRef } from "react";

/**
 * Calls `onEnter` whenever the returned ref's element is near the viewport.
 * `watch` re-creates the observer when it changes (e.g. article count), so a
 * sentinel that is still visible after new content loads triggers again.
 */
export default function useInView(
  onEnter,
  { rootMargin = "600px 0px", enabled = true, watch } = {}
) {
  const ref = useRef(null);
  const cb = useRef(onEnter);
  cb.current = onEnter;

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && cb.current(),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, rootMargin, watch]);

  return ref;
}
