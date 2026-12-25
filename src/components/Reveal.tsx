import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const Reveal = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={
        "transition-all duration-1000 ease-out " +
        (visible ? "opacity-100" : "opacity-0 translate-y-8")
      }
    >
      {children}
    </div>
  );
};

export default Reveal;
