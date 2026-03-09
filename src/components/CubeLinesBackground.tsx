import { useEffect, useRef, type CSSProperties } from "react";

const lanes = [14, 32, 50, 68, 86];

const CubeLinesBackground = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bgEl = bgRef.current;
    if (!bgEl) return;

    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldAnimate = supportsFinePointer && !prefersReducedMotion;
    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let lastMoveX = targetX;
    let lastMoveY = targetY;
    let boost = 0;

    const setVars = () => {
      bgEl.style.setProperty("--mx", `${currentX}px`);
      bgEl.style.setProperty("--my", `${currentY}px`);
      bgEl.style.setProperty("--rx", `${(((currentY / window.innerHeight) - 0.5) * 5).toFixed(2)}deg`);
      bgEl.style.setProperty("--ry", `${(((currentX / window.innerWidth) - 0.5) * -6).toFixed(2)}deg`);
      bgEl.style.setProperty("--boost", boost.toFixed(3));
    };

    const onMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      const dx = targetX - lastMoveX;
      const dy = targetY - lastMoveY;
      const distance = Math.hypot(dx, dy);
      boost = Math.min(1, boost + distance / 360);

      lastMoveX = targetX;
      lastMoveY = targetY;
    };

    const onResize = () => {
      targetX = window.innerWidth / 2;
      targetY = window.innerHeight / 2;
      lastMoveX = targetX;
      lastMoveY = targetY;
      setVars();
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      boost = Math.max(0, boost - 0.03);

      setVars();
      raf = window.requestAnimationFrame(animate);
    };

    setVars();
    if (shouldAnimate) {
      window.addEventListener("mousemove", onMouseMove);
      raf = window.requestAnimationFrame(animate);
    }
    window.addEventListener("resize", onResize);

    return () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
      }
      if (shouldAnimate) {
        window.removeEventListener("mousemove", onMouseMove);
      }
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={bgRef} className="cube-lines-bg" aria-hidden="true">
      <div className="cube-lines-grid" />
      <div className="cube-lines-grid cube-lines-grid-reverse" />
      {lanes.map((left, index) => (
        <div
          key={left}
          className="cube-lane"
          style={
            {
              left: `${left}%`,
              animationDelay: `${index * -1.25}s`,
            } as CSSProperties
          }
        >
          <div className="cube-wireframe" />
        </div>
      ))}
    </div>
  );
};

export default CubeLinesBackground;
