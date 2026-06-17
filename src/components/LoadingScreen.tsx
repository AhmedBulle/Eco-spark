import { useEffect, useState } from "react";
import iconUrl from "@/assets/ecospark-icon.png";

interface LoadingScreenProps {
  onReady: () => void;
}

export function LoadingScreen({ onReady }: LoadingScreenProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    let didFinish = false;
    let pageLoaded = false;
    const minDuration = 2500; // minimum time the loader is shown, in ms
    const startTime = Date.now();

    const finish = () => {
      if (didFinish) return;
      didFinish = true;
      setFadingOut(true);
      // wait for fade-out transition before unmounting
      setTimeout(onReady, 500);
    };

    const tryFinish = () => {
      if (!pageLoaded) return;
      const elapsed = Date.now() - startTime;
      const remaining = minDuration - elapsed;
      if (remaining > 0) {
        setTimeout(finish, remaining);
      } else {
        finish();
      }
    };

    const onLoad = () => {
      pageLoaded = true;
      tryFinish();
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => window.removeEventListener("load", onLoad);
  }, [onReady]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <img
        src={iconUrl}
        alt="Ecospark Electricals"
        width={200}
        height={200}
        className="h-36 w-36 lg:h-48 lg:w-48 animate-spin-slow"
      />
    </div>
  );
}