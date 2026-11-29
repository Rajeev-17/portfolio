export function LandscapeArt() {
  return (
    <div className="landscape" aria-hidden="true">
      <div className="landscape-grain" />
      <svg className="landscape-svg" viewBox="0 0 1200 550" preserveAspectRatio="xMidYMid slice" role="presentation">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9d4e86"/><stop offset=".48" stopColor="#ff8b62"/><stop offset="1" stopColor="#ffd681"/></linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#1d4a40"/><stop offset="1" stopColor="#10221f"/></linearGradient>
          <radialGradient id="sun"><stop stopColor="#fff1b5"/><stop offset="1" stopColor="#ffb771"/></radialGradient>
        </defs>
        <rect width="1200" height="550" fill="url(#sky)"/><circle cx="882" cy="155" r="56" fill="url(#sun)"/>
        <path d="M0 290 Q110 208 240 291 T490 276 T750 295 T1030 263 T1200 287 V550 H0Z" fill="#59624f" opacity=".56"/>
        <path d="M0 354 Q170 273 330 350 T660 334 T960 349 T1200 318 V550 H0Z" fill="url(#ground)"/>
        <path d="M395 550 525 367 598 335 631 241 666 218 700 241 726 337 785 369 900 550Z" fill="#9b5536"/>
        <path d="M580 355 632 260 664 244 696 261 739 355 703 374 631 373Z" fill="#c27643"/>
        <path d="M590 345 630 316 714 318 739 345M608 290 658 278 705 290M627 255 665 247 693 257" fill="none" stroke="#f0b76c" strokeWidth="9" strokeLinecap="round"/>
        <path d="M0 417 Q121 359 264 425 T541 411 T830 434 T1200 403 V550 H0Z" fill="#17362e"/><path d="M0 463 Q172 418 332 480 T672 452 T965 471 T1200 441 V550 H0Z" fill="#10251f"/>
        <g fill="#e99755" opacity=".75"><circle cx="174" cy="388" r="3"/><circle cx="290" cy="420" r="2"/><circle cx="953" cy="388" r="3"/><circle cx="1040" cy="425" r="2"/><circle cx="472" cy="429" r="2"/></g>
      </svg>
      <div className="landscape-caption"><span>AN EXERCISE IN MAKING</span><span>DETAILS MATTER · 2026</span></div>
    </div>
  );
}
