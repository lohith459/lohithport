import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

const SplineScene = ({ scene, className }: SplineSceneProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-full w-full">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
};

export default SplineScene;
