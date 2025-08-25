import { useEffect, useState } from 'react';

interface UseIntersectionObserver {
  entry: IntersectionObserverEntry | null;
}

export const useIntersectionObserver = (targetRef: React.RefObject<Element>, options: IntersectionObserverInit): UseIntersectionObserver => {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setEntry(entry), options);
    const target = targetRef.current;

    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, [targetRef, options]);

  return { entry };
};