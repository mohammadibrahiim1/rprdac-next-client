'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

export function Preloader(): React.JSX.Element | null {
  const [isHiding, setIsHiding] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    const startHideTimer = window.setTimeout(() => {
      setIsHiding(true);
    }, 350);

    const removeTimer = window.setTimeout(() => {
      setIsRemoved(true);
    }, 820);

    return () => {
      window.clearTimeout(startHideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (isRemoved) return null;

  return (
    <>
      <style jsx global>{`
        #preloader {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          margin: 0;
          padding: 0;
          overflow: hidden;
          box-sizing: border-box;
          background:
            radial-gradient(
              ellipse at 50% 50%,
              #c8eee0 0%,
              #b1e2d2 30%,
              transparent 70%
            ),
            linear-gradient(135deg, #e5f5ef 0%, #d0eae0 50%, #e7f5ef 100%);
          opacity: 1;
          visibility: visible;
          transition:
            opacity 450ms ease,
            visibility 450ms ease;
        }

        #preloader *,
        #preloader *::before,
        #preloader *::after {
          box-sizing: border-box;
        }

        #preloader.is-hiding {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        #preloader .preloader-stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 155px;
          height: 155px;
          flex-shrink: 0;
          margin: 0;
          padding: 0;
        }

        #preloader .preloader-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 155px;
          height: 155px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(16, 185, 129, 0.28),
            rgba(20, 184, 166, 0.12) 50%,
            transparent 72%
          );
          filter: blur(15px);
          transform: translate(-50%, -50%) scale(1);
          pointer-events: none;
          animation: rprGlow 2.5s ease-in-out infinite;
        }

        #preloader .preloader-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        #preloader .preloader-ring-outer {
          width: 120px;
          height: 120px;
          border: 2px solid transparent;
          border-top-color: #0f766e;
          border-right-color: #14b8a6;
          border-bottom-color: rgba(15, 118, 110, 0.18);
          border-left-color: rgba(20, 184, 166, 0.35);
          animation: rprRotateReverse 3s linear infinite;
        }

        #preloader .preloader-ring-inner {
          width: 88px;
          height: 88px;
          border: 3px solid transparent;
          border-top-color: #10b981;
          border-left-color: #0d9488;
          border-bottom-color: rgba(13, 148, 136, 0.15);
          border-right-color: rgba(16, 185, 129, 0.2);
          animation: rprRotate 1.8s linear infinite;
        }

        #preloader .preloader-logo {
          position: relative;
          z-index: 5;
          display: block;
          width: 64px;
          height: 64px;
          object-fit: contain;
          object-position: center;
          margin: 0;
          padding: 0;
          user-select: none;
          animation: rprLogoPulse 2s ease-in-out infinite;
        }

        @keyframes rprRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes rprRotateReverse {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(-360deg);
          }
        }

        @keyframes rprGlow {
          0%,
          100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(0.95);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        @keyframes rprLogoPulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @media (max-width: 480px) {
          #preloader .preloader-stage {
            transform: scale(0.9);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #preloader .preloader-ring,
          #preloader .preloader-glow,
          #preloader .preloader-logo {
            animation: none;
          }

          #preloader {
            transition: none;
          }
        }
      `}</style>

      <div
        id="preloader"
        className={isHiding ? 'is-hiding' : undefined}
        aria-label="Loading RPR DUET Admission Care"
        role="status"
      >
        <div className="preloader-stage">
          <div className="preloader-glow" />
          <div className="preloader-ring preloader-ring-outer" />
          <div className="preloader-ring preloader-ring-inner" />
          <Image
            src="/logo-rpr.png"
            alt="RPR DUET Admission Care"
            className="preloader-logo"
            width={64}
            height={64}
            fetchPriority="high"
          />
        </div>
      </div>
    </>
  );
}
