import * as React from "react";

export function PawGoodLuck() {
  return (
    <div className="pointer-events-none absolute bottom-10 left-10 hidden xl:block">
      <div className="relative">
        <div className="absolute -top-12 left-8 rounded-2xl border border-sky-200/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
          Good luck!
          <span className="absolute -bottom-2 left-5 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-white/70" />
        </div>

        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="18" y="30" width="84" height="84" rx="20" fill="#FFFFFF" fillOpacity="0.45" />
          <path
            d="M60 44c-18 0-26 16-26 30 0 18 13 32 26 32s26-14 26-32c0-14-8-30-26-30Z"
            fill="#FFE6EC"
            stroke="#9CC3D8"
            strokeWidth="3"
          />
          <circle cx="44" cy="52" r="9" fill="#FFE6EC" stroke="#9CC3D8" strokeWidth="3" />
          <circle cx="76" cy="52" r="9" fill="#FFE6EC" stroke="#9CC3D8" strokeWidth="3" />
          <circle cx="52" cy="44" r="7" fill="#FFE6EC" stroke="#9CC3D8" strokeWidth="3" />
          <circle cx="68" cy="44" r="7" fill="#FFE6EC" stroke="#9CC3D8" strokeWidth="3" />
        </svg>
      </div>
    </div>
  );
}
