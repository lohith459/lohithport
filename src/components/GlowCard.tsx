import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
}

const resetCardVars = (card: HTMLDivElement) => {
  card.style.setProperty("--mx", "50%");
  card.style.setProperty("--my", "50%");
  card.style.setProperty("--tilt-x", "0deg");
  card.style.setProperty("--tilt-y", "0deg");
};

const GlowCard = ({ children, className = "" }: GlowCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateInteractivity = () => {
      setIsInteractive(finePointer.matches && !reducedMotion.matches);
    };

    updateInteractivity();
    finePointer.addEventListener("change", updateInteractivity);
    reducedMotion.addEventListener("change", updateInteractivity);

    return () => {
      finePointer.removeEventListener("change", updateInteractivity);
      reducedMotion.removeEventListener("change", updateInteractivity);
    };
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    resetCardVars(cardRef.current);
  }, [isInteractive]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
  };

  const handleEnter = () => {
    if (!isInteractive) return;
    setIsHovered(true);
  };

  const handleLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      resetCardVars(cardRef.current);
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden rounded-xl will-change-transform transition-[transform,box-shadow] duration-300 ease-out ${className}`}
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          "--tilt-x": "0deg",
          "--tilt-y": "0deg",
          transformStyle: "preserve-3d",
          transform: isInteractive ? "perspective(1000px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))" : "none",
          background:
            isInteractive && isHovered
              ? "radial-gradient(420px circle at var(--mx) var(--my), hsl(263 70% 58% / 0.12), transparent 60%)"
              : undefined,
          boxShadow: isHovered
            ? "0 22px 42px hsl(250 25% 2% / 0.45), 0 0 28px hsl(170 100% 42% / 0.16)"
            : "0 10px 22px hsl(250 25% 2% / 0.28)",
        } as CSSProperties
      }
    >
      <div
        className="absolute inset-0 rounded-xl pointer-events-none p-[1px] transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0.55,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
      >
        <div
          className={isInteractive ? "animate-card-border-spin absolute inset-0 rounded-xl" : "absolute inset-0 rounded-xl"}
          style={{
            background:
              "conic-gradient(from 0deg, hsl(263 70% 58%), hsl(170 100% 42%), hsl(198 96% 60%), hsl(263 70% 58%))",
          }}
        />
        <div
          className="absolute inset-0 rounded-xl"
          style={{
            background: "radial-gradient(160px circle at var(--mx) var(--my), hsl(170 100% 42% / 0.45), transparent 68%)",
          }}
        />
      </div>

      <div
        className="absolute pointer-events-none transition-opacity duration-500 rounded-full blur-[50px]"
        style={{
          opacity: isHovered && isInteractive ? 0.18 : 0,
          width: 190,
          height: 190,
          left: "calc(var(--mx) - 95px)",
          top: "calc(var(--my) - 95px)",
          background: "linear-gradient(135deg, hsl(263 70% 58%), hsl(170 100% 42%))",
          transform: "translateZ(28px)",
        }}
      />

      <div className="relative z-10" style={{ transform: isInteractive ? "translateZ(30px)" : "none" }}>
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
