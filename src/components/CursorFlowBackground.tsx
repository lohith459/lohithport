import { useEffect, useRef } from "react";

const CursorFlowBackground = () => {
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flowEl = flowRef.current;
    if (!flowEl) return;

    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    flowEl.style.setProperty("--mx", `${currentX}px`);
    flowEl.style.setProperty("--my", `${currentY}px`);

    const animate = () => {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      const rotateX = ((currentY / window.innerHeight) - 0.5) * 10;
      const rotateY = ((currentX / window.innerWidth) - 0.5) * -10;

      flowEl.style.setProperty("--mx", `${currentX}px`);
      flowEl.style.setProperty("--my", `${currentY}px`);
      flowEl.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      flowEl.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);

      raf = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const handleResize = () => {
      targetX = window.innerWidth / 2;
      targetY = window.innerHeight / 2;
    };

    if (supportsFinePointer) {
      window.addEventListener("mousemove", handleMouseMove);
    }
    window.addEventListener("resize", handleResize);
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      if (supportsFinePointer) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div ref={flowRef} className="cursor-flow-3d" aria-hidden="true" />;
};

export default CursorFlowBackground;
