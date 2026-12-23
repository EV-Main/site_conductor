import { useEffect, useRef, useState } from "react";

/** Which sides of a horizontal scroller hide more content. */
export function useScrollEdges<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const read = () => {
      const start = node.scrollLeft > 1;
      const end = node.scrollLeft + node.clientWidth < node.scrollWidth - 1;
      setEdges(prev =>
        prev.start === start && prev.end === end ? prev : { start, end }
      );
    };
    node.addEventListener("scroll", read, { passive: true });
    // It also reports once on observe, which is the first reading.
    const observer = new ResizeObserver(read);
    observer.observe(node);
    return () => {
      node.removeEventListener("scroll", read);
      observer.disconnect();
    };
  }, []);
  return { ref, edges };
}
