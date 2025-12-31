"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // loader duration (ms)

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div id="preloader">
      <div id="ed-preloader" className="ed-preloader">
        <div className="animation-preloader">
          <div className="spinner"></div>
        </div>
      </div>
    </div>
  );
}
