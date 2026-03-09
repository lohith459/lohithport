import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on devices with a pointer
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    setIsVisible(true);

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role='button'], input, textarea, select, .glow-card-hover")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  // Smooth trail follow
  useEffect(() => {
    let raf: number;
    const animate = () => {
      setTrail((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.15,
        y: prev.y + (pos.y - prev.y) * 0.15,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  if (!isVisible) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      {/* Dot */}
      <div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "hsl(170 100% 42%)",
          transition: "width 0.2s, height 0.2s",
        }}
      />
      {/* Trail ring */}
      <div
        className="fixed top-0 left-0 z-[9998] pointer-events-none mix-blend-difference"
        style={{
          transform: `translate(${trail.x - (isHovering ? 24 : 18)}px, ${trail.y - (isHovering ? 24 : 18)}px)`,
          width: isHovering ? 48 : 36,
          height: isHovering ? 48 : 36,
          borderRadius: "50%",
          border: `1.5px solid ${isHovering ? "hsl(263 70% 58%)" : "hsl(170 100% 42% / 0.5)"}`,
          background: isHovering ? "hsl(263 70% 58% / 0.08)" : "transparent",
          transition: "width 0.3s ease, height 0.3s ease, border 0.3s ease, background 0.3s ease",
        }}
      />
    </>
  );
};

export default CustomCursor;
