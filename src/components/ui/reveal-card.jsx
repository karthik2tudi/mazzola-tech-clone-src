import { useEffect, useRef, useState } from "react";

const directionTransforms = {
  bottom: "translate3d(0, 2rem, 0)",
  top: "translate3d(0, -2rem, 0)",
  left: "translate3d(-2rem, 0, 0)",
  right: "translate3d(2rem, 0, 0)",
};

export default function RevealCard({ children, className = "", delay = 0, from = "bottom", threshold = 0.2, rootMargin = "0px 0px -5% 0px", ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return (
    <div
      ref={ref}
      className={`${className}`}
      style={{
        transition: `opacity 1.1s ease-out ${delay}ms, transform 1.1s ease-out ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : directionTransforms[from] || directionTransforms.bottom,
        willChange: "opacity, transform",
      }}
      {...props}
    >
      {children}
    </div>
  );
}
