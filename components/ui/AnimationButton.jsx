"use client";

export default function AnimationButton({
  children,
  className = "",
  onClick,
}) {
  return (
    <>
      <button
        onClick={onClick}
        className={`relative inline-flex items-center justify-center overflow-hidden
          transition-all duration-300
          ${className}`}
      >
        <span className="relative z-10">{children}</span>
      </button>

      <style jsx>{`
        /* Shine Effect */
        button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100px;
          width: 100px;
          height: 100%;
          opacity: 0.6;
          pointer-events: none;
          background-image: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.8),
            rgba(255, 255, 255, 0) 70%
          );
        }

        button:hover::before {
          animation: shine 1.5s ease-out infinite;
        }

        @keyframes shine {
          0% {
            left: -100px;
          }
          60% {
            left: 100%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </>
  );
}
