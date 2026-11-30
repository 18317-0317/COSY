
import type { CSSProperties } from "react";
import "./BouncingShapesLoader.css";

interface BouncingShapesLoaderProps {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  size?: number;
  speed?: number;
  label?: string;
  className?: string;
}

type LoaderCSSProperties = CSSProperties & {
  [key: `--${string}`]: string | number;
};

export default function BouncingShapesLoader({
  primaryColor = "#9B5CF2",
  secondaryColor = "#8D44F2",
  accentColor = "#D9B504",
  size = 16,
  speed = 1,
  label = "Loading",
  className = "",
}: BouncingShapesLoaderProps) {
  // Keep settings within the original library's ranges.
  const safeSize = Math.min(24, Math.max(12, size));
  const safeSpeed = Math.min(2, Math.max(0.5, speed));

  const shapes = [
    "circle",
    "square",
    "triangle",
  ];

  const loaderStyle: LoaderCSSProperties = {
    "--c1": primaryColor,
    "--c2": accentColor,
    "--c3": secondaryColor,
    "--s": `${safeSize}px`,
    "--k": String(safeSpeed),
  };

  return (
    <div
      className={`cosy-loader ${className}`.trim()}
      style={loaderStyle}
      role="status"
      aria-label={label}
    >
      <span className="cosy-loader__sr">
        {label}
      </span>

      {/* Shared white background in both themes */}
      <div className="cosy-loader__pill" aria-hidden="true">

        {/* Animated shapes */}
        <div className="uvs10-bnc">

          {shapes.map((shape, index) => {
            const itemStyle: LoaderCSSProperties = {
              "--i": index,
              "--d": `${(index * 0.14) / safeSpeed}s`,
            };

            return (
              <span
                className="uvs10-bnc__item"
                style={itemStyle}
                key={shape}
              >
                <span className="uvs10-bnc__shape">
                  <i
                    className={`uvs10-bnc__${shape}`}
                  />
                </span>

                <span className="uvs10-bnc__shadow" />
              </span>
            );
          })}

        </div>
      </div>
    </div>
  );
}
