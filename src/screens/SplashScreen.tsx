import { useEffect } from 'react';

import "./SplashScreen.css";
import BouncingShapesLoader from "./BouncingShapesLoader";
import { playSound } from '../services/soundManager';

type Theme = "light" | "dark";

interface SplashScreenProps {
  theme: Theme;
}

export default function SplashScreen({ theme }: SplashScreenProps) {
  useEffect(() => {
    playSound("reward", { volume: 0.30 });
  }, []);
  return (
    <div
      className="splash-screen"
      data-theme={theme}
      role="status"
      aria-label="COSY is loading"
    >
      <div className="splash-content">

        {/* COSY Glass Logo */}
        <img
          className="splash-logo"
          src="/images/logo%20design-COSY-png.png"
          alt="COSY Logo"
        />

        {/* App Name */}
        <h1 className="splash-title">
          COSY
        </h1>

        {/* Brand Slogan */}
        <p className="splash-slogan">
          Visualise. Style. Make It Yours.
        </p>

        {/* Loading Animation */}
        <div className="splash-loader">
          <BouncingShapesLoader />
        </div>

      </div>

      {/* Bottom Branding */}
      <p className="splash-footer">
        A space to feel at home.
      </p>
    </div>
  );
}



