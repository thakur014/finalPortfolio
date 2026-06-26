import React from 'react';

export function getSkillSvg(name, color = "currentColor") {
  const normalized = name.toLowerCase().replace(/[\s\.\-\+\(\)]/g, '');
  
  // Custom simple SVGs
  switch (normalized) {
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#F7DF1E]">
          <path d="M0 0h24v24H0z" fill="currentColor"/>
          <path d="M12 18c0 1.25.75 1.75 1.75 1.75 1.25 0 1.75-.75 1.75-1.75v-4h2v4c0 2-1 3.5-3.75 3.5-2.5 0-3.75-1.25-3.75-3.5h2zm7-2v5c0 1.5-1 2.5-3 2.5-1.5 0-2.5-.75-3-2l1.75-1c.25.5.5.75 1.25.75.5 0 1-.25 1-1v-4.25H19z" fill="#000000"/>
        </svg>
      );
    case 'react':
    case 'reactlearning':
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#61DAFB]">
          <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)" stroke="currentColor" strokeWidth="1"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)" stroke="currentColor" strokeWidth="1"/>
          <circle r="2" fill="currentColor"/>
        </svg>
      );
    case 'html':
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#E34F26]">
          <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15 6h-9l.2 2.5h8.6l-.3 3.5H7.9l.2 2.5h8.1l-.4 4.5-3.8 1.2-3.8-1.2-.2-2.5h-2.5l.4 5.3 6.1 2 6.1-2 .8-9.8H10.6l-.2-2.5h6.3l.2-2.5z" fill="currentColor"/>
        </svg>
      );
    case 'css':
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#1572B6]">
          <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.1 6h-9.2l.2 2.5h8.8l-.3 3.5H7.7l.2 2.5h8l-.4 4.5-3.5 1.2-3.5-1.2-.2-2.5H6.3l.4 5.3 5.3 2 5.3-2 .8-9.8H10.4l-.2-2.5h6.5l.2-2.5z" fill="currentColor"/>
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#00599C]">
          <path d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12s4.5-10 10-10zm-3 6c-2.2 0-4 1.8-4 4s1.8 4 4 4c1.5 0 2.8-.8 3.5-2h-2.5v-1h3.5v1c0 2.8-2.2 5-5 5s-5-2.2-5-5 2.2-5 5-5c1.8 0 3.4 1 4.2 2.5l-1.7 1c-.5-1-1.4-1.5-2.5-1.5zm9.5 3.5V9h-1v2.5H15v1h1.5V15h1v-2.5H19v-1h-1.5zm3.5 0V9h-1v2.5H21v1h1.5V15h1v-2.5H25v-1h-1.5z" fill="currentColor"/>
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#3776AB]">
          <path d="M12.1 0C8.3 0 7.8.3 7.8 2.2V4.5H12.3c2.3 0 3.7.8 3.7 2.8v2.3H19.7c1.9 0 2.2.5 2.2 4.3 0 3.8-.3 4.3-2.2 4.3H18.2V16.3c0-2-1.4-3.7-3.7-3.7H10V10.8C10 8.8 8.6 7 6.3 7H4.1V5.2C4.1 1.4 4.5 1.1 8.3 1.1h3.8V0zM4.1 7.8C2.2 7.8 1.9 8.3 1.9 12.1c0 3.8.3 4.3 2.2 4.3H6.3v-2.3c0-2.3 1.4-3.7 3.7-3.7H14.5V8.1H10.1C7.8 8.1 6.3 7.8 4.1 7.8z" fill="currentColor"/>
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#A6A8AD]">
          <circle cx="12" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="6" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="18" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
          <line x1="10.5" y1="6" x2="7.5" y2="12" stroke="currentColor" strokeWidth="1.5"/>
          <line x1="13.5" y1="6" x2="16.5" y2="12" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      );
    case 'oop':
    case 'oopm':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#A6A8AD]">
          <rect x="2" y="4" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="14" y="4" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="8" y="14" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M6 10v2h12v-2" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      );
    case 'dbms':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#A6A8AD]">
          <ellipse cx="12" cy="5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M5 5v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M5 10v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#A6A8AD]">
          <ellipse cx="12" cy="4" rx="7" ry="2" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M5 4v4c0 1.1 3.1 2 7 2s7-.9 7-2V4" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M5 8v4c0 1.1 3.1 2 7 2s7-.9 7-2V8" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M5 12v4c0 1.1 3.1 2 7 2s7-.9 7-2v-4" stroke="currentColor" strokeWidth="1.2"/>
          <text x="12" y="12.5" fontSize="4" fontWeight="bold" fontFamily="monospace" fill="currentColor" textAnchor="middle">SQL</text>
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#F05032]">
          <path d="M23.3 10.9L13.1.7C12.7.3 12 .3 11.6.7L1.4 10.9c-.4.4-.4 1.1 0 1.5l10.2 10.2c.4.4 1.1.4 1.5 0l10.2-10.2c.4-.4.4-1.1 0-1.5z" fill="currentColor"/>
          <circle cx="10" cy="14" r="2" fill="#FFFFFF"/>
          <circle cx="10" cy="8" r="2" fill="#FFFFFF"/>
          <circle cx="14" cy="14" r="2" fill="#FFFFFF"/>
          <path d="M10 10v4h4" stroke="#FFFFFF" strokeWidth="1.5" fill="none"/>
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#F3F0EA]">
          <path d="M12 .3C5.4.3 0 5.7 0 12.4c0 5.3 3.5 9.8 8.3 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.3-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2.9-.3 2-.4 3-.4s2.1.1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.9 1.3 2 1.3 3.3 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.3v3.4c0 .3.2.7.8.6A12 12 0 0024 12.4C24 5.7 18.6.3 12 .3z" fill="currentColor"/>
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#007ACC]">
          <path d="M23.9 6.5l-3.3-3.1c-.2-.2-.6-.2-.8 0L9.9 11.2l-5.6-4.9c-.2-.2-.5-.2-.7 0L.1 7.8c-.2.2-.2.5 0 .7l4.8 3.9L.1 16.3c-.2.2-.2.5 0 .7l3.5 1.5c.2.1.5 0 .7-.2l5.6-4.9 9.9 7.8c.2.2.6.2.8 0l3.3-3.1c.1-.1.2-.3.2-.5V7c0-.2-.1-.4-.2-.5zm-6.2 9.2l-3.2-2.5 3.2-2.5v5z" fill="currentColor"/>
        </svg>
      );
    case 'excel':
    case 'excelbasic':
    case 'microsoftexcelbasic':
      return (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#217346]">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor"/>
          <path d="M7 6l4 5.5-4 5.5h2.5l2.75-3.8 2.75 3.8h2.5l-4-5.5 4-5.5h-2.5l-2.75 3.8-2.75-3.8H7z" fill="#ffffff"/>
        </svg>
      );
    case 'powerbi':
    case 'powerbibasic':
      return (
        <svg viewBox="0 0 1600 1600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <mask id="prefix__a" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="200" y="0" width="1200" height="1600">
            <path d="M1333.25 0c36.86 0 66.75 29.885 66.75 66.75v1466.5c0 36.86-29.89 66.75-66.75 66.75H266.667c-36.819 0-66.667-29.85-66.667-66.67V866.667C200 829.848 229.848 800 266.667 800H525V466.667C525 429.848 554.848 400 591.667 400H850V66.75C850 29.885 879.885 0 916.75 0h416.5z" fill="#fff"/>
          </mask>
          <g mask="url(#prefix__a)">
            <path d="M1400 66.75v1466.5c0 36.86-29.89 66.75-66.75 66.75h-416.5c-36.865 0-66.75-29.89-66.75-66.75V66.75C850 29.885 879.885 0 916.75 0h416.5c36.87 0 66.75 29.885 66.75 66.75z" fill="url(#prefix__paint0_linear_8592-56198)"/>
            <g filter="url(#prefix__filter0_dd_8592-56198)">
              <path d="M1075 466.667V1600H525V466.667C525 429.848 554.848 400 591.667 400h416.663c36.82 0 66.67 29.848 66.67 66.667z" fill="url(#prefix__paint1_linear_8592-56198)"/>
            </g>
            <path d="M200 866.667v666.663c0 36.82 29.848 66.67 66.667 66.67H750V866.667C750 829.848 720.152 800 683.333 800H266.667C229.848 800 200 829.848 200 866.667z" fill="url(#prefix__paint2_linear_8592-56198)"/>
          </g>
          <defs>
            <linearGradient id="prefix__paint0_linear_8592-56198" x1="758.333" y1="0" x2="1447.82" y2="1507.15" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6AD10"/>
              <stop offset="1" stopColor="#C87E0E"/>
            </linearGradient>
            <linearGradient id="prefix__paint1_linear_8592-56198" x1="524.955" y1="400" x2="1105.79" y2="1561.67" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F6D751"/>
              <stop offset="1" stopColor="#E6AD10"/>
            </linearGradient>
            <linearGradient id="prefix__paint2_linear_8592-56198" x1="199.955" y1="800" x2="519.784" y2="1581.68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F9E589"/>
              <stop offset="1" stopColor="#F6D751"/>
            </linearGradient>
            <filter id="prefix__filter0_dd_8592-56198" x="391.667" y="300" width="816.667" height="1466.67" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="6.333"/>
              <feGaussianBlur stdDeviation="6.333"/>
              <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
              <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_8592-56198"/>
              <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="33.333"/>
              <feGaussianBlur stdDeviation="66.667"/>
              <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0"/>
              <feBlend in2="effect1_dropShadow_8592-56198" result="effect2_dropShadow_8592-56198"/>
              <feBlend in="SourceGraphic" in2="effect2_dropShadow_8592-56198" result="shape"/>
            </filter>
          </defs>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 508 508" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g transform="matrix(.26718 0 0 .26718 0 0)">
            <circle cx="950" cy="950" r="950" fill="#7d2ae7"/>
            <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial1)"/>
            <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial2)"/>
            <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial3)"/>
            <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial4)"/>
          </g>
          <path d="M446.744 276.845c-.665 0-1.271.43-1.584 1.33-4.011 11.446-9.43 18.254-13.891 18.254-2.563 0-3.6-2.856-3.6-7.336 0-11.21 6.71-34.982 10.095-45.82.392-1.312.646-2.485.646-3.483 0-3.15-1.722-4.696-5.987-4.696-4.598 0-9.547 1.8-14.36 10.233-1.663-7.435-6.691-10.683-13.715-10.683-8.12 0-15.965 5.224-22.421 13.696-6.456 8.471-14.048 11.25-19.76 9.88 4.108-10.057 5.634-17.57 5.634-23.145 0-8.746-4.324-14.028-11.308-14.028-10.624 0-16.747 10.134-16.747 20.797 0 8.237 3.736 16.708 11.954 20.817-6.887 15.573-16.943 29.66-20.758 29.66-4.93 0-6.379-24.123-6.105-41.38.176-9.9.998-10.408.998-13.401 0-1.722-1.115-2.896-5.595-2.896-10.448 0-13.676 8.844-14.165 18.998a50.052 50.052 0 01-1.8 11.406c-4.363 15.573-13.363 27.39-19.232 27.39-2.72 0-3.463-2.72-3.463-6.28 0-11.21 6.28-25.219 6.28-37.173 0-8.784-3.854-14.34-11.112-14.34-8.55 0-19.858 10.173-30.56 29.229 3.521-14.595 4.97-28.721-5.459-28.721a14.115 14.115 0 00-6.476 1.683 3.689 3.689 0 00-2.113 3.56c.998 15.535-12.521 55.329-25.336 55.329-2.328 0-3.463-2.524-3.463-6.593 0-11.23 6.691-34.943 10.056-45.801.43-1.409.666-2.622.666-3.678 0-2.974-1.84-4.5-6.007-4.5-4.578 0-9.547 1.741-14.34 10.174-1.683-7.435-6.711-10.683-13.735-10.683-11.523 0-24.397 12.19-30.051 28.076-7.572 21.208-22.832 41.692-43.375 41.692-18.645 0-28.486-15.515-28.486-40.03 0-35.392 25.982-64.308 45.253-64.308 9.215 0 13.617 5.869 13.617 14.869 0 10.897-6.085 15.964-6.085 20.112 0 1.272 1.057 2.524 3.15 2.524 8.374 0 18.234-9.841 18.234-23.262 0-13.422-10.897-23.243-30.168-23.243-31.851 0-63.898 32.047-63.898 73.113 0 32.673 16.121 52.374 44 52.374 19.017 0 35.628-14.79 44.588-32.047 1.018 14.302 7.513 21.776 17.413 21.776 8.804 0 15.925-5.243 21.364-14.458 2.094 9.645 7.65 14.36 14.87 14.36 8.275 0 15.201-5.243 21.794-14.986-.097 7.65 1.644 14.85 8.276 14.85 3.13 0 6.867-.725 7.533-3.464 6.984-28.877 24.24-52.453 29.523-52.453 1.565 0 1.995 1.507 1.995 3.287 0 7.846-5.537 23.928-5.537 34.2 0 11.092 4.716 18.43 14.459 18.43 10.8 0 21.775-13.227 29.092-32.556 2.29 18.058 7.24 32.633 14.987 32.633 9.508 0 26.392-20.014 36.625-41.203 4.01.509 10.036.372 15.827-3.717-2.465 6.241-3.912 13.07-3.912 19.897 0 19.663 9.39 25.18 17.47 25.18 8.785 0 15.907-5.243 21.365-14.458 1.8 8.315 6.398 14.34 14.85 14.34 13.225 0 24.71-13.519 24.71-24.612 0-2.934-1.252-4.715-2.72-4.715zm-274.51 18.547c-5.342 0-7.435-5.38-7.435-13.401 0-13.93 9.528-37.193 19.604-37.193 4.402 0 6.065 5.185 6.065 11.524 0 14.145-9.059 39.07-18.235 39.07zm182.948-41.574c-3.189-3.796-4.343-8.961-4.343-13.559 0-5.673 2.074-10.467 4.558-10.467 2.485 0 3.248 2.446 3.248 5.85 0 5.693-2.035 14.008-3.463 18.176zm41.418 41.574c-5.34 0-7.434-6.182-7.434-13.401 0-13.441 9.528-37.193 19.682-37.193 4.402 0 5.967 5.146 5.967 11.524 0 14.145-8.902 39.07-18.215 39.07z" fill="#fff" fillRule="nonzero"/>
          <defs>
            <radialGradient id="prefix___Radial1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(1469.491) rotate(-49.416 1.37 .302)">
              <stop offset="0" stopColor="#6420ff"/>
              <stop offset="1" stopColor="#6420ff" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="prefix___Radial2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(54.703 42.717 594.194) scale(1657.122)">
              <stop offset="0" stopColor="#00c4cc"/>
              <stop offset="1" stopColor="#00c4cc" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="prefix___Radial3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1023 -1030 473.711 470.491 367 1684)">
              <stop offset="0" stopColor="#6420ff"/>
              <stop offset="1" stopColor="#6420ff" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="prefix___Radial4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(595.999 1372 -2298.41 998.431 777 256)">
              <stop offset="0" stopColor="#00c4cc" stopOpacity=".73"/>
              <stop offset="0" stopColor="#00c4cc"/>
              <stop offset="1" stopColor="#00c4cc" stopOpacity="0"/>
            </radialGradient>
          </defs>
        </svg>
      );
    default:
      return null;
  }
}

export function getSkillSvgString(name) {
  const normalized = name.toLowerCase().replace(/[\s\.\-\+\(\)]/g, '');
  switch (normalized) {
    case 'javascript':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0h24v24H0z" fill="#F7DF1E"/>
        <path d="M12 18c0 1.25.75 1.75 1.75 1.75 1.25 0 1.75-.75 1.75-1.75v-4h2v4c0 2-1 3.5-3.75 3.5-2.5 0-3.75-1.25-3.75-3.5h2zm7-2v5c0 1.5-1 2.5-3 2.5-1.5 0-2.5-.75-3-2l1.75-1c.25.5.5.75 1.25.75.5 0 1-.25 1-1v-4.25H19z" fill="#000000"/>
      </svg>`;
    case 'react':
    case 'reactlearning':
      return `<svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse rx="11" ry="4.2" stroke="#61DAFB" stroke-width="1"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)" stroke="#61DAFB" stroke-width="1"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)" stroke="#61DAFB" stroke-width="1"/>
        <circle r="2" fill="#61DAFB"/>
      </svg>`;
    case 'html':
    case 'html5':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15 6h-9l.2 2.5h8.6l-.3 3.5H7.9l.2 2.5h8.1l-.4 4.5-3.8 1.2-3.8-1.2-.2-2.5h-2.5l.4 5.3 6.1 2 6.1-2 .8-9.8H10.6l-.2-2.5h6.3l.2-2.5z" fill="#E34F26"/>
      </svg>`;
    case 'css':
    case 'css3':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.1 6h-9.2l.2 2.5h8.8l-.3 3.5H7.7l.2 2.5h8l-.4 4.5-3.5 1.2-3.5-1.2-.2-2.5H6.3l.4 5.3 5.3 2 5.3-2 .8-9.8H10.4l-.2-2.5h6.5l.2-2.5z" fill="#1572B6"/>
      </svg>`;
    case 'c':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12s4.5-10 10-10zm-3 6c-2.2 0-4 1.8-4 4s1.8 4 4 4c1.5 0 2.8-.8 3.5-2h-2.5v-1h3.5v1c0 2.8-2.2 5-5 5s-5-2.2-5-5 2.2-5 5-5c1.8 0 3.4 1 4.2 2.5l-1.7 1c-.5-1-1.4-1.5-2.5-1.5zm9.5 3.5V9h-1v2.5H15v1h1.5V15h1v-2.5H19v-1h-1.5zm3.5 0V9h-1v2.5H21v1h1.5V15h1v-2.5H25v-1h-1.5z" fill="#00599C"/>
      </svg>`;
    case 'python':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.1 0C8.3 0 7.8.3 7.8 2.2V4.5H12.3c2.3 0 3.7.8 3.7 2.8v2.3H19.7c1.9 0 2.2.5 2.2 4.3 0 3.8-.3 4.3-2.2 4.3H18.2V16.3c0-2-1.4-3.7-3.7-3.7H10V10.8C10 8.8 8.6 7 6.3 7H4.1V5.2C4.1 1.4 4.5 1.1 8.3 1.1h3.8V0zM4.1 7.8C2.2 7.8 1.9 8.3 1.9 12.1c0 3.8.3 4.3 2.2 4.3H6.3v-2.3c0-2.3 1.4-3.7 3.7-3.7H14.5V8.1H10.1C7.8 8.1 6.3 7.8 4.1 7.8z" fill="#3776AB"/>
      </svg>`;
    case 'dsa':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="4" r="2.5" stroke="#A6A8AD" stroke-width="1.5"/>
        <circle cx="6" cy="14" r="2.5" stroke="#A6A8AD" stroke-width="1.5"/>
        <circle cx="18" cy="14" r="2.5" stroke="#A6A8AD" stroke-width="1.5"/>
        <line x1="10.5" y1="6" x2="7.5" y2="12" stroke="#A6A8AD" stroke-width="1.5"/>
        <line x1="13.5" y1="6" x2="16.5" y2="12" stroke="#A6A8AD" stroke-width="1.5"/>
      </svg>`;
    case 'oop':
    case 'oopm':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="8" height="6" rx="1" stroke="#A6A8AD" stroke-width="1.5"/>
        <rect x="14" y="4" width="8" height="6" rx="1" stroke="#A6A8AD" stroke-width="1.5"/>
        <rect x="8" y="14" width="8" height="6" rx="1" stroke="#A6A8AD" stroke-width="1.5"/>
        <path d="M6 10v2h12v-2" stroke="#A6A8AD" stroke-width="1.5"/>
      </svg>`;
    case 'dbms':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="12" cy="5" rx="7" ry="2.5" stroke="#A6A8AD" stroke-width="1.5"/>
        <path d="M5 5v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5" stroke="#A6A8AD" stroke-width="1.5"/>
        <path d="M5 10v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5" stroke="#A6A8AD" stroke-width="1.5"/>
      </svg>`;
    case 'sql':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="12" cy="4" rx="7" ry="2" stroke="#A6A8AD" stroke-width="1.2"/>
        <path d="M5 4v4c0 1.1 3.1 2 7 2s7-.9 7-2V4" stroke="#A6A8AD" stroke-width="1.2"/>
        <path d="M5 8v4c0 1.1 3.1 2 7 2s7-.9 7-2V8" stroke="#A6A8AD" stroke-width="1.2"/>
        <path d="M5 12v4c0 1.1 3.1 2 7 2s7-.9 7-2v-4" stroke="#A6A8AD" stroke-width="1.2"/>
        <text x="12" y="12.5" font-size="4" font-weight="bold" font-family="monospace" fill="#A6A8AD" text-anchor="middle">SQL</text>
      </svg>`;
    case 'git':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.3 10.9L13.1.7C12.7.3 12 .3 11.6.7L1.4 10.9c-.4.4-.4 1.1 0 1.5l10.2 10.2c.4.4 1.1.4 1.5 0l10.2-10.2c.4-.4.4-1.1 0-1.5z" fill="#F05032"/>
        <circle cx="10" cy="14" r="2" fill="#FFFFFF"/>
        <circle cx="10" cy="8" r="2" fill="#FFFFFF"/>
        <circle cx="14" cy="14" r="2" fill="#FFFFFF"/>
        <path d="M10 10v4h4" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>
      </svg>`;
    case 'github':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 .3C5.4.3 0 5.7 0 12.4c0 5.3 3.5 9.8 8.3 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.3-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2.9-.3 2-.4 3-.4s2.1.1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.9 1.3 2 1.3 3.3 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.3v3.4c0 .3.2.7.8.6A12 12 0 0024 12.4C24 5.7 18.6.3 12 .3z" fill="#24292e"/>
      </svg>`;
    case 'vscode':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.9 6.5l-3.3-3.1c-.2-.2-.6-.2-.8 0L9.9 11.2l-5.6-4.9c-.2-.2-.5-.2-.7 0L.1 7.8c-.2.2-.2.5 0 .7l4.8 3.9L.1 16.3c-.2.2-.2.5 0 .7l3.5 1.5c.2.1.5 0 .7-.2l5.6-4.9 9.9 7.8c.2.2.6.2.8 0l3.3-3.1c.1-.1.2-.3.2-.5V7c0-.2-.1-.4-.2-.5zm-6.2 9.2l-3.2-2.5 3.2-2.5v5z" fill="#007ACC"/>
      </svg>`;
    case 'excel':
    case 'excelbasic':
    case 'microsoftexcelbasic':
      return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#217346"/>
        <path d="M7 6l4 5.5-4 5.5h2.5l2.75-3.8 2.75 3.8h2.5l-4-5.5 4-5.5h-2.5l-2.75 3.8-2.75-3.8H7z" fill="#ffffff"/>
      </svg>`;
    case 'powerbi':
    case 'powerbibasic':
      return `<svg viewBox="0 0 1600 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
        <mask id="prefix__a" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="200" y="0" width="1200" height="1600">
          <path d="M1333.25 0c36.86 0 66.75 29.885 66.75 66.75v1466.5c0 36.86-29.89 66.75-66.75 66.75H266.667c-36.819 0-66.667-29.85-66.667-66.67V866.667C200 829.848 229.848 800 266.667 800H525V466.667C525 429.848 554.848 400 591.667 400H850V66.75C850 29.885 879.885 0 916.75 0h416.5z" fill="#fff"/>
        </mask>
        <g mask="url(#prefix__a)">
          <path d="M1400 66.75v1466.5c0 36.86-29.89 66.75-66.75 66.75h-416.5c-36.865 0-66.75-29.89-66.75-66.75V66.75C850 29.885 879.885 0 916.75 0h416.5c36.87 0 66.75 29.885 66.75 66.75z" fill="url(#prefix__paint0_linear_8592-56198)"/>
          <g filter="url(#prefix__filter0_dd_8592-56198)">
            <path d="M1075 466.667V1600H525V466.667C525 429.848 554.848 400 591.667 400h416.663c36.82 0 66.67 29.848 66.67 66.667z" fill="url(#prefix__paint1_linear_8592-56198)"/>
          </g>
          <path d="M200 866.667v666.663c0 36.82 29.848 66.67 66.667 66.67H750V866.667C750 829.848 720.152 800 683.333 800H266.667C229.848 800 200 829.848 200 866.667z" fill="url(#prefix__paint2_linear_8592-56198)"/>
        </g>
        <defs>
          <linearGradient id="prefix__paint0_linear_8592-56198" x1="758.333" y1="0" x2="1447.82" y2="1507.15" gradientUnits="userSpaceOnUse">
            <stop stop-color="#E6AD10"/>
            <stop offset="1" stop-color="#C87E0E"/>
          </linearGradient>
          <linearGradient id="prefix__paint1_linear_8592-56198" x1="524.955" y1="400" x2="1105.79" y2="1561.67" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6D751"/>
            <stop offset="1" stop-color="#E6AD10"/>
          </linearGradient>
          <linearGradient id="prefix__paint2_linear_8592-56198" x1="199.955" y1="800" x2="519.784" y2="1581.68" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F9E589"/>
            <stop offset="1" stop-color="#F6D751"/>
          </linearGradient>
          <filter id="prefix__filter0_dd_8592-56198" x="391.667" y="300" width="816.667" height="1466.67" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="6.333"/>
            <feGaussianBlur stdDeviation="6.333"/>
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"/>
            <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_8592-56198"/>
            <feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="33.333"/>
            <feGaussianBlur stdDeviation="66.667"/>
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0"/>
            <feBlend in2="effect1_dropShadow_8592-56198" result="effect2_dropShadow_8592-56198"/>
            <feBlend in="SourceGraphic" in2="effect2_dropShadow_8592-56198" result="shape"/>
          </filter>
        </defs>
      </svg>`;
    case 'canva':
      return `<svg viewBox="0 0 508 508" xmlns="http://www.w3.org/2000/svg">
        <g transform="matrix(.26718 0 0 .26718 0 0)">
          <circle cx="950" cy="950" r="950" fill="#7d2ae7"/>
          <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial1)"/>
          <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial2)"/>
          <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial3)"/>
          <circle cx="950" cy="950" r="950" fill="url(#prefix___Radial4)"/>
        </g>
        <path d="M446.744 276.845c-.665 0-1.271.43-1.584 1.33-4.011 11.446-9.43 18.254-13.891 18.254-2.563 0-3.6-2.856-3.6-7.336 0-11.21 6.71-34.982 10.095-45.82.392-1.312.646-2.485.646-3.483 0-3.15-1.722-4.696-5.987-4.696-4.598 0-9.547 1.8-14.36 10.233-1.663-7.435-6.691-10.683-13.715-10.683-8.12 0-15.965 5.224-22.421 13.696-6.456 8.471-14.048 11.25-19.76 9.88 4.108-10.057 5.634-17.57 5.634-23.145 0-8.746-4.324-14.028-11.308-14.028-10.624 0-16.747 10.134-16.747 20.797 0 8.237 3.736 16.708 11.954 20.817-6.887 15.573-16.943 29.66-20.758 29.66-4.93 0-6.379-24.123-6.105-41.38.176-9.9.998-10.408.998-13.401 0-1.722-1.115-2.896-5.595-2.896-10.448 0-13.676 8.844-14.165 18.998a50.052 50.052 0 01-1.8 11.406c-4.363 15.573-13.363 27.39-19.232 27.39-2.72 0-3.463-2.72-3.463-6.28 0-11.21 6.28-25.219 6.28-37.173 0-8.784-3.854-14.34-11.112-14.34-8.55 0-19.858 10.173-30.56 29.229 3.521-14.595 4.97-28.721-5.459-28.721a14.115 14.115 0 00-6.476 1.683 3.689 3.689 0 00-2.113 3.56c.998 15.535-12.521 55.329-25.336 55.329-2.328 0-3.463-2.524-3.463-6.593 0-11.23 6.691-34.943 10.056-45.801.43-1.409.666-2.622.666-3.678 0-2.974-1.84-4.5-6.007-4.5-4.578 0-9.547 1.741-14.34 10.174-1.683-7.435-6.711-10.683-13.735-10.683-11.523 0-24.397 12.19-30.051 28.076-7.572 21.208-22.832 41.692-43.375 41.692-18.645 0-28.486-15.515-28.486-40.03 0-35.392 25.982-64.308 45.253-64.308 9.215 0 13.617 5.869 13.617 14.869 0 10.897-6.085 15.964-6.085 20.112 0 1.272 1.057 2.524 3.15 2.524 8.374 0 18.234-9.841 18.234-23.262 0-13.422-10.897-23.243-30.168-23.243-31.851 0-63.898 32.047-63.898 73.113 0 32.673 16.121 52.374 44 52.374 19.017 0 35.628-14.79 44.588-32.047 1.018 14.302 7.513 21.776 17.413 21.776 8.804 0 15.925-5.243 21.364-14.458 2.094 9.645 7.65 14.36 14.87 14.36 8.275 0 15.201-5.243 21.794-14.986-.097 7.65 1.644 14.85 8.276 14.85 3.13 0 6.867-.725 7.533-3.464 6.984-28.877 24.24-52.453 29.523-52.453 1.565 0 1.995 1.507 1.995 3.287 0 7.846-5.537 23.928-5.537 34.2 0 11.092 4.716 18.43 14.459 18.43 10.8 0 21.775-13.227 29.092-32.556 2.29 18.058 7.24 32.633 14.987 32.633 9.508 0 26.392-20.014 36.625-41.203 4.01.509 10.036.372 15.827-3.717-2.465 6.241-3.912 13.07-3.912 19.897 0 19.663 9.39 25.18 17.47 25.18 8.785 0 15.907-5.243 21.365-14.458 1.8 8.315 6.398 14.34 14.85 14.34 13.225 0 24.71-13.519 24.71-24.612 0-2.934-1.252-4.715-2.72-4.715zm-274.51 18.547c-5.342 0-7.435-5.38-7.435-13.401 0-13.93 9.528-37.193 19.604-37.193 4.402 0 6.065 5.185 6.065 11.524 0 14.145-9.059 39.07-18.235 39.07zm182.948-41.574c-3.189-3.796-4.343-8.961-4.343-13.559 0-5.673 2.074-10.467 4.558-10.467 2.485 0 3.248 2.446 3.248 5.85 0 5.693-2.035 14.008-3.463 18.176zm41.418 41.574c-5.34 0-7.434-6.182-7.434-13.401 0-13.441 9.528-37.193 19.682-37.193 4.402 0 5.967 5.146 5.967 11.524 0 14.145-8.902 39.07-18.215 39.07z" fill="#fff" fill-rule="nonzero"/>
        <defs>
          <radialGradient id="prefix___Radial1" cx="0" cy="0" r="1" gradientTransform="scale(1469.491) rotate(-49.416 1.37 .302)">
            <stop offset="0" stop-color="#6420ff"/>
            <stop offset="1" stop-color="#6420ff" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="prefix___Radial2" cx="0" cy="0" r="1" gradientTransform="rotate(54.703 42.717 594.194) scale(1657.122)">
            <stop offset="0" stop-color="#00c4cc"/>
            <stop offset="1" stop-color="#00c4cc" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="prefix___Radial3" cx="0" cy="0" r="1" gradientTransform="matrix(1023 -1030 473.711 470.491 367 1684)">
            <stop offset="0" stop-color="#6420ff"/>
            <stop offset="1" stop-color="#6420ff" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="prefix___Radial4" cx="0" cy="0" r="1" gradientTransform="matrix(595.999 1372 -2298.41 998.431 777 256)">
            <stop offset="0" stop-color="#00c4cc" stop-opacity=".73"/>
            <stop offset="0" stop-color="#00c4cc"/>
            <stop offset="1" stop-color="#00c4cc" stop-opacity="0"/>
          </radialGradient>
        </defs>
      </svg>`;
    default:
      return null;
  }
}
