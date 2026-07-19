import { useRef, MouseEvent } from 'react';

/**
 * High-performance hook for mouse spotlight hover glow.
 * Updates CSS custom properties --mouse-x and --mouse-y directly on the ref's DOM node.
 * This completely avoids React re-renders on mousemove.
 */
export function useMouseSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  const handleMouseMove = (e: MouseEvent<T>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ref.current.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
      ref.current.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
    }
  };

  return { ref, handleMouseMove };
}
