/* Pure-SVG cyber artwork — hero scene, audience card illustrations and
   service card scenes. No external image assets required. */

/** Large hero backdrop: dotted digital globe, holographic shield + padlock, pedestal rings. */
export function HeroScene() {
  return (
    <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="hs-bg" cx="54%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#14406E" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#071426" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#040B18" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hs-globe" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#5BB8FF" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#0D5FA3" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#040B18" stopOpacity="0.08" />
        </radialGradient>
        <linearGradient id="hs-globe-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#020814" stopOpacity="0.5" />
          <stop offset="38%" stopColor="#020814" stopOpacity="0" />
          <stop offset="72%" stopColor="#7DD8F0" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#020814" stopOpacity="0.42" />
        </linearGradient>
        <radialGradient id="hs-spec" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-shield-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hs-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CDEBFF" />
          <stop offset="40%" stopColor="#2E9BE6" />
          <stop offset="100%" stopColor="#0D5FA3" />
        </linearGradient>
        <linearGradient id="hs-shield-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A2E4A" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#081A2E00" />
        </linearGradient>
        <linearGradient id="hs-lock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3F3FF" />
          <stop offset="55%" stopColor="#4FB8FF" />
          <stop offset="100%" stopColor="#1B84CC" />
        </linearGradient>
        <linearGradient id="hs-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD9A0" />
          <stop offset="50%" stopColor="#F2A93B" />
          <stop offset="100%" stopColor="#C98A24" />
        </linearGradient>
        <radialGradient id="hs-ped" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5BB8FF" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#0F6FBE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#040B18" stopOpacity="0" />
        </radialGradient>
        <pattern id="hs-dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.8" fill="#7CC4FF" />
        </pattern>
        <pattern id="hs-grid" width="54" height="54" patternUnits="userSpaceOnUse">
          <path d="M54 0H0v54" fill="none" stroke="rgba(100,190,255,0.08)" />
        </pattern>
        <filter id="hs-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="hs-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="hs-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4FB8FF" stopOpacity="0.62" />
          <stop offset="60%" stopColor="#2E9BE6" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#2E9BE6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-scan-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE6FF" stopOpacity="0" />
          <stop offset="50%" stopColor="#BFE6FF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#BFE6FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hs-beam-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7CC4FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7CC4FF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hs-shield-clip"><path d="M770 200L900 250V420C900 530 840 610 770 650 700 610 640 530 640 420V250Z" /></clipPath>
        <clipPath id="hs-globe-clip"><circle cx="770" cy="370" r="300" /></clipPath>
      </defs>

      <rect width="1400" height="900" fill="url(#hs-bg)" />
      <rect width="1400" height="900" fill="url(#hs-grid)" opacity="0.55" />

      {/* pedestal floor lines */}
      <g stroke="rgba(95,180,245,0.10)" strokeWidth="1">
        <path d="M0 710H1400M0 745H1400M0 790H1400M0 850H1400" />
        <path d="M770 610L-180 900M770 610L180 900M770 610L500 900M770 610L1040 900M770 610L1360 900M770 610L1580 900" />
      </g>

      {/* planet */}
      <g className="hs-planet">
        <circle className="hs-atmo" cx="770" cy="370" r="309" fill="none" stroke="rgba(95,180,245,0.3)" strokeWidth="13" filter="url(#hs-soft)" />
        <circle cx="770" cy="370" r="300" fill="url(#hs-globe)" stroke="rgba(125,196,255,0.55)" strokeWidth="2.5" filter="url(#hs-soft)" />
        <g clipPath="url(#hs-globe-clip)" className="hs-globe-spin">
          <g fill="none" stroke="rgba(125,196,255,0.34)" strokeWidth="1.6" className="hs-wire">
            <ellipse cx="770" cy="370" rx="300" ry="66" />
            <ellipse cx="770" cy="370" rx="300" ry="150" />
            <ellipse cx="770" cy="370" rx="300" ry="232" />
            <ellipse cx="770" cy="370" rx="70" ry="300" />
            <ellipse cx="770" cy="370" rx="150" ry="300" />
            <ellipse cx="770" cy="370" rx="232" ry="300" />
            <path d="M470 370H1070M510 250H1030M510 490H1030" />
          </g>
          <path d="M492 402Q770 478 1048 402" fill="none" stroke="rgba(242,169,59,0.5)" strokeWidth="2" />
          {/* stylised continents in dot-matrix */}
          <g fill="url(#hs-dots)" opacity="0.95" stroke="rgba(125,196,255,0.35)" strokeWidth="1.2" className="hs-continents">
            <path d="M560 220C600 180 690 170 740 200 760 230 730 270 700 292 680 322 650 342 640 372 620 352 590 332 570 302 550 272 545 240 560 220Z" />
            <path d="M690 392C720 382 750 402 745 442 740 492 715 542 690 572 675 542 668 492 675 452 678 422 680 402 690 392Z" />
            <path d="M830 220C870 200 920 210 940 240 960 270 940 300 920 320 915 370 900 430 870 470 850 490 830 470 825 430 815 390 800 350 805 310 790 280 800 240 830 220Z" />
            <path d="M950 220C1000 200 1050 230 1060 270 1070 310 1010 340 970 350 940 340 930 310 945 280 950 255 940 235 950 220Z" />
            <path d="M965 480C990 465 1025 470 1035 495 1040 520 1010 540 985 530 965 520 955 495 965 480Z" />
          </g>
          {/* network arcs */}
          <g fill="none" stroke="rgba(140,210,245,0.32)" strokeWidth="1.6" className="hs-arcs">
            <path d="M560 250Q700 90 900 230" />
            <path d="M620 460Q800 600 980 430" />
            <path d="M880 160Q1050 200 1020 380" />
            <path d="M540 400Q640 560 820 560" />
          </g>
          <g fill="#BFE6FF" className="hs-nodes">
            <circle cx="560" cy="250" r="4" /><circle cx="900" cy="230" r="4.5" />
            <circle cx="620" cy="460" r="3.5" /><circle cx="980" cy="430" r="4" />
            <circle cx="880" cy="160" r="3.5" /><circle cx="1020" cy="380" r="4.5" />
            <circle cx="820" cy="560" r="3.5" /><circle cx="540" cy="400" r="3" />
          </g>
        </g>
        {/* fixed spherical shading + specular highlight (stays put while globe spins) */}
        <g clipPath="url(#hs-globe-clip)">
          <circle cx="770" cy="370" r="300" fill="url(#hs-globe-shade)" />
          <ellipse cx="635" cy="215" rx="150" ry="78" fill="url(#hs-spec)" opacity="0.5" transform="rotate(-24 635 215)" />
        </g>
      </g>

      {/* rotating dashed halos + radar pulses around the globe */}
      <g className="hs-globe-halo" fill="none">
        <circle cx="770" cy="370" r="322" stroke="rgba(125,196,255,0.5)" strokeWidth="1.6" strokeDasharray="4 14" />
        <circle cx="770" cy="370" r="338" stroke="rgba(242,169,59,0.35)" strokeWidth="1.4" strokeDasharray="60 26" />
      </g>
      <g fill="none" stroke="rgba(95,180,245,0.5)">
        <circle className="hs-pulse" cx="770" cy="370" r="300" strokeWidth="2" />
        <circle className="hs-pulse hs-pulse-2" cx="770" cy="370" r="300" strokeWidth="2" />
      </g>

      {/* pedestal */}
      <g className="hs-pedestal">
        <ellipse cx="770" cy="712" rx="330" ry="72" fill="url(#hs-ped)" />
        <ellipse cx="770" cy="712" rx="286" ry="58" fill="none" stroke="rgba(191,230,255,0.3)" strokeWidth="6" filter="url(#hs-soft)" />
        <ellipse cx="770" cy="712" rx="286" ry="58" fill="none" stroke="rgba(46,155,230,0.5)" strokeWidth="2" />
        <ellipse cx="770" cy="706" rx="224" ry="44" fill="none" stroke="rgba(242,169,59,0.5)" strokeWidth="2" />
        <ellipse cx="770" cy="700" rx="164" ry="32" fill="rgba(8,28,52,0.55)" stroke="rgba(110,195,255,0.55)" strokeWidth="1.6" />
        <ellipse cx="770" cy="696" rx="108" ry="20" fill="rgba(46,155,230,0.14)" stroke="rgba(46,155,230,0.75)" strokeWidth="1.6" filter="url(#hs-soft)" />
        <g fill="#E3F3FF">
          <circle cx="486" cy="712" r="4" /><circle cx="1054" cy="712" r="4" />
          <circle cx="546" cy="706" r="3" fill="#F2A93B" /><circle cx="994" cy="706" r="3" fill="#F2A93B" />
        </g>
      </g>

      {/* orbit rings */}
      <g fill="none" className="hs-orbit">
        <ellipse cx="770" cy="420" rx="340" ry="96" stroke="url(#hs-gold)" strokeWidth="2.4" opacity="0.7" transform="rotate(-14 770 420)" />
        <ellipse cx="770" cy="430" rx="292" ry="76" stroke="rgba(95,180,245,0.55)" strokeWidth="1.8" opacity="0.7" transform="rotate(15 770 430)" />
      </g>

      {/* shield aura glow */}
      <ellipse className="hs-aura" cx="770" cy="425" rx="215" ry="245" fill="url(#hs-aura)" />

      {/* holographic shield */}
      <g filter="url(#hs-glow)" className="hs-shield">
        <path d="M770 200L900 250V420C900 530 840 610 770 650 700 610 640 530 640 420V250Z" fill="url(#hs-shield-inner)" stroke="url(#hs-shield)" strokeWidth="8" strokeLinejoin="round" />
        <path d="M770 200L900 250" fill="none" stroke="#EAF6FF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        <path d="M770 232L872 272V420C872 508 826 574 770 610 714 574 668 508 668 420V272Z" fill="none" stroke="rgba(160,210,245,0.55)" strokeWidth="2.5" />
        <path d="M770 262L846 292V420C846 492 802 548 770 578 738 548 694 492 694 420V292Z" fill="none" stroke="rgba(125,196,255,0.22)" strokeWidth="1.5" />
        <g clipPath="url(#hs-shield-clip)"><polygon points="676,180 756,180 686,660 626,660" fill="url(#hs-shield-shine)" /></g>
        <g clipPath="url(#hs-shield-clip)"><rect className="hs-scan" x="630" y="180" width="280" height="34" fill="url(#hs-scan-grad)" /></g>
      </g>
      {/* padlock */}
      <g className="hs-lock">
        <path d="M742 418V378a28 28 0 0 1 56 0V418" fill="none" stroke="url(#hs-lock)" strokeWidth="13" strokeLinecap="round" />
        <rect x="722" y="410" width="96" height="82" rx="17" fill="url(#hs-lock)" stroke="#EAF6FF" strokeWidth="2" />
        <rect x="732" y="418" width="14" height="66" rx="7" fill="rgba(255,255,255,0.22)" />
        <path d="M740 410V382a26 26 0 0 1 14-24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="770" cy="444" r="11" fill="#04263E" />
        <rect x="765" y="448" width="10" height="23" rx="4" fill="#04263E" />
      </g>
      {/* spinning energy ring + beam down to the pedestal */}
      <ellipse className="hs-shield-ring" cx="770" cy="425" rx="175" ry="198" fill="none" stroke="rgba(242,169,59,0.5)" strokeWidth="2" strokeDasharray="3 12" />
      <rect className="hs-beam" x="760" y="636" width="20" height="66" fill="url(#hs-beam-grad)" />

      {/* shield circuit accents */}
      <g fill="none" stroke="url(#hs-gold)" strokeWidth="1.8" opacity="0.8">
        <path d="M640 380H560M900 380H980M770 650V690" />
      </g>
      <g fill="#F2A93B"><circle cx="560" cy="380" r="3.5" /><circle cx="980" cy="380" r="3.5" /><circle cx="770" cy="694" r="4" /></g>

      {/* floating particles */}
      <g fill="#6FC0FF" className="hs-particles">
        <circle cx="430" cy="180" r="2.4" opacity="0.7" /><circle cx="1010" cy="130" r="2" opacity="0.6" />
        <circle cx="330" cy="470" r="1.8" opacity="0.5" /><circle cx="1160" cy="300" r="2.2" opacity="0.55" />
        <circle cx="470" cy="600" r="2" opacity="0.45" /><circle cx="1100" cy="610" r="2.4" opacity="0.55" />
        <circle cx="620" cy="120" r="1.6" opacity="0.5" /><circle cx="910" cy="90" r="2" opacity="0.55" />
      </g>
      <g fill="#F2A93B" className="hs-particles">
        <circle cx="390" cy="320" r="1.8" opacity="0.6" /><circle cx="1120" cy="170" r="1.6" opacity="0.5" />
        <circle cx="280" cy="650" r="1.6" opacity="0.45" /><circle cx="1220" cy="520" r="2" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Audience card artwork — businesses: skyline + shield hologram. */
export function BusinessArt() {
  return (
    <svg viewBox="0 0 240 210" aria-hidden="true">
      <defs>
        <radialGradient id="biz-glow" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#2E9BE6" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#0F6FBE" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#040B18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="biz-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CDEBFF" />
          <stop offset="45%" stopColor="#2E9BE6" />
          <stop offset="100%" stopColor="#0D5FA3" />
        </linearGradient>
        <linearGradient id="biz-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD9A0" />
          <stop offset="100%" stopColor="#C98A24" />
        </linearGradient>
        <filter id="biz-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="126" cy="96" r="96" fill="url(#biz-glow)" />
      {/* skyline */}
      <g fill="rgba(7,44,31,0.9)" stroke="rgba(60,255,180,0.32)" strokeWidth="1.2">
        <rect x="10" y="118" width="26" height="66" rx="2" />
        <rect x="42" y="100" width="22" height="84" rx="2" />
        <rect x="188" y="92" width="24" height="92" rx="2" />
        <rect x="216" y="122" width="18" height="62" rx="2" />
        <rect x="70" y="132" width="20" height="52" rx="2" />
        <rect x="160" y="126" width="22" height="58" rx="2" />
      </g>
      <g fill="#5BB8FF" opacity="0.8">
        <rect x="16" y="128" width="4" height="4" /><rect x="26" y="140" width="4" height="4" /><rect x="16" y="152" width="4" height="4" />
        <rect x="48" y="110" width="4" height="4" /><rect x="56" y="126" width="4" height="4" /><rect x="48" y="144" width="4" height="4" />
        <rect x="196" y="102" width="4" height="4" /><rect x="204" y="118" width="4" height="4" /><rect x="196" y="136" width="4" height="4" />
        <rect x="220" y="132" width="4" height="4" /><rect x="168" y="138" width="4" height="4" />
      </g>
      <g fill="#F2A93B" opacity="0.85">
        <rect x="56" y="110" width="4" height="4" /><rect x="204" y="102" width="4" height="4" /><rect x="76" y="142" width="4" height="4" /><rect x="168" y="150" width="4" height="4" />
      </g>
      {/* holographic shield */}
      <g filter="url(#biz-soft)">
        <path d="M120 26L164 43V88C164 118 145 138 120 150 95 138 76 118 76 88V43Z" fill="rgba(5,16,30,0.92)" stroke="url(#biz-shield)" strokeWidth="4.5" strokeLinejoin="round" />
      </g>
      <path d="M112 84V71a8 8 0 0 1 16 0V84" fill="none" stroke="#BFE6FF" strokeWidth="5" strokeLinecap="round" />
      <rect x="105" y="82" width="30" height="27" rx="6" fill="#2E9BE6" stroke="#EAF6FF" strokeWidth="1.2" />
      <circle cx="120" cy="93" r="3.6" fill="#04263E" /><rect x="118.5" y="95" width="3" height="8" rx="1.4" fill="#04263E" />
      {/* stage rings */}
      <ellipse cx="120" cy="172" rx="84" ry="15" fill="rgba(46,155,230,0.12)" stroke="rgba(46,155,230,0.6)" strokeWidth="1.6" />
      <ellipse cx="120" cy="172" rx="58" ry="9" fill="none" stroke="url(#biz-gold)" strokeWidth="1.6" opacity="0.9" />
      <ellipse cx="120" cy="88" rx="86" ry="22" fill="none" stroke="url(#biz-gold)" strokeWidth="1.4" opacity="0.7" transform="rotate(-12 120 88)" />
    </svg>
  );
}

/** Audience card artwork — academy: laptop + holographic graduation cap. */
export function AcademyArt() {
  return (
    <svg viewBox="0 0 240 210" aria-hidden="true">
      <defs>
        <radialGradient id="aca-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#2E9BE6" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#0F6FBE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#040B18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aca-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E4A6E" />
          <stop offset="100%" stopColor="#081A2E" />
        </linearGradient>
        <linearGradient id="aca-cap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D6EEFF" />
          <stop offset="45%" stopColor="#4FB8FF" />
          <stop offset="100%" stopColor="#1B84CC" />
        </linearGradient>
        <filter id="aca-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="122" cy="100" r="96" fill="url(#aca-glow)" />
      {/* laptop base */}
      <path d="M46 146H198L218 174H26Z" fill="#071426" stroke="rgba(95,180,245,0.55)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M62 152H186L194 163H54Z" fill="rgba(46,155,230,0.14)" />
      {/* laptop screen */}
      <rect x="58" y="56" width="126" height="90" rx="7" fill="#081A2E" stroke="url(#aca-cap)" strokeWidth="3.5" />
      <rect x="66" y="64" width="110" height="74" rx="3" fill="url(#aca-screen)" />
      {/* code lines on screen */}
      <g fill="rgba(160,210,245,0.55)">
        <rect x="74" y="74" width="34" height="3.4" rx="1.7" />
        <rect x="82" y="83" width="46" height="3.4" rx="1.7" />
        <rect x="82" y="92" width="28" height="3.4" rx="1.7" />
        <rect x="74" y="101" width="40" height="3.4" rx="1.7" />
        <rect x="74" y="116" width="24" height="3.4" rx="1.7" />
      </g>
      <g fill="#F2A93B" opacity="0.85">
        <rect x="128" y="74" width="20" height="3.4" rx="1.7" />
        <rect x="138" y="92" width="26" height="3.4" rx="1.7" />
        <rect x="120" y="116" width="28" height="3.4" rx="1.7" />
      </g>
      {/* holographic graduation cap */}
      <g filter="url(#aca-soft)">
        <path d="M122 22L172 44L122 66L72 44Z" fill="url(#aca-cap)" stroke="#EAF6FF" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M94 55V74C94 83 150 83 150 74V55" fill="rgba(46,155,230,0.28)" stroke="url(#aca-cap)" strokeWidth="2.6" />
        <path d="M172 44V62" stroke="#F2A93B" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <circle cx="172" cy="66" r="4" fill="#F2A93B" filter="url(#aca-soft)" />
      {/* floating rings */}
      <ellipse cx="122" cy="112" rx="92" ry="34" fill="none" stroke="rgba(46,155,230,0.35)" strokeWidth="1.4" strokeDasharray="5 7" />
      <ellipse cx="122" cy="178" rx="98" ry="14" fill="none" stroke="rgba(46,155,230,0.5)" strokeWidth="1.6" />
    </svg>
  );
}

const SERVICE_THEMES: Record<string, { a: string; b: string; glow: string }> = {
  vapt: { a: "#081A2E", b: "#0E3A5E", glow: "#2E9BE6" },
  "ethical-hacking": { a: "#040B18", b: "#0C3454", glow: "#1E9BD7" },
  "bug-bounty": { a: "#081A2E", b: "#104266", glow: "#F2A93B" },
  "network-security": { a: "#040B18", b: "#0C3C5A", glow: "#1E9BD7" },
  soc: { a: "#061426", b: "#0A3A5E", glow: "#F2A93B" },
  "incident-response": { a: "#081A2E", b: "#0C3A54", glow: "#F2A93B" },
};

/** 16:9 service card scene, keyed by service slug. */
export function ServiceArt({ slug }: { slug: string }) {
  const t = SERVICE_THEMES[slug] ?? SERVICE_THEMES.vapt;
  const p = slug.replace(/[^a-z]/g, "");
  const id = (n: string) => `${p}-${n}`;
  return (
    <svg viewBox="0 0 480 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id("bg")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.a} />
          <stop offset="55%" stopColor={t.b} />
          <stop offset="100%" stopColor={t.a} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor={t.glow} stopOpacity="0.42" />
          <stop offset="55%" stopColor={t.glow} stopOpacity="0.12" />
          <stop offset="100%" stopColor={t.a} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("neon")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E3F3FF" />
          <stop offset="45%" stopColor="#2E9BE6" />
          <stop offset="100%" stopColor="#0D5FA3" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD9A0" />
          <stop offset="55%" stopColor="#F2A93B" />
          <stop offset="100%" stopColor="#B87418" />
        </linearGradient>
        <linearGradient id={id("metal")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A8D8F5" />
          <stop offset="45%" stopColor="#2A7FB8" />
          <stop offset="100%" stopColor="#0D2E48" />
        </linearGradient>
        <pattern id={id("dots")} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="rgba(110,195,255,0.18)" />
        </pattern>
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id={id("sheen")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE6FF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#BFE6FF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("face")} cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#1B4568" />
          <stop offset="70%" stopColor="#0A1E36" />
          <stop offset="100%" stopColor="#02070F" />
        </radialGradient>
        <clipPath id={id("screen-clip")}><rect x="178" y="196" width="124" height="42" rx="5" /></clipPath>
      </defs>

      <rect width="480" height="260" fill={id ? `url(#${id("bg")})` : t.a} />
      <rect width="480" height="260" fill={`url(#${id("dots")})`} opacity="0.7" />
      <ellipse cx="240" cy="128" rx="230" ry="130" fill={`url(#${id("glow")})`} />
      <g stroke="rgba(110,195,255,0.1)" strokeWidth="1" fill="none">
        <path d="M0 210H480M0 236H480M0 184H480" />
        <path d="M60 260L200 160M420 260L280 160M240 260V160" />
      </g>

      {slug === "vapt" && (
        <g>
          <ellipse className="svc-aura" cx="240" cy="128" rx="165" ry="112" fill={`url(#${id("glow")})`} />
          <circle className="svc-spin" cx="240" cy="130" r="122" fill="none" stroke="rgba(242,169,59,0.45)" strokeWidth="1.6" strokeDasharray="5 12" />
          <g opacity="0.7" fill="rgba(8,28,52,0.85)" stroke="rgba(95,180,245,0.4)" strokeWidth="1.4">
            <rect x="34" y="128" width="54" height="92" rx="6" /><rect x="46" y="116" width="30" height="12" rx="4" />
            <rect x="392" y="128" width="54" height="92" rx="6" /><rect x="404" y="116" width="30" height="12" rx="4" />
            <rect x="88" y="156" width="52" height="64" rx="6" />
            <rect x="340" y="156" width="52" height="64" rx="6" />
          </g>
          <g fill="#5BB8FF" opacity="0.85">
            <circle cx="48" cy="146" r="3.2" /><circle cx="62" cy="146" r="3.2" />
            <circle cx="406" cy="146" r="3.2" /><circle cx="420" cy="146" r="3.2" />
            <rect x="48" y="160" width="26" height="4" rx="2" /><rect x="48" y="172" width="18" height="4" rx="2" />
            <rect x="406" y="160" width="26" height="4" rx="2" /><rect x="406" y="172" width="18" height="4" rx="2" />
          </g>
          <g fill="#F2A93B" opacity="0.85"><circle cx="76" cy="146" r="3.2" /><circle cx="434" cy="146" r="3.2" /></g>
          <g filter={`url(#${id("soft")})`}>
            <path d="M240 28L312 56V126C312 174 282 204 240 222 198 204 168 174 168 126V56Z" fill="rgba(5,16,30,0.92)" stroke={`url(#${id("neon")})`} strokeWidth="5" strokeLinejoin="round" />
            <path d="M240 44L298 66V126C298 164 275 188 240 204 205 188 182 164 182 126V66Z" fill="none" stroke="rgba(160,210,245,0.32)" strokeWidth="1.6" />
          </g>
          <path d="M227 124V108a13 13 0 0 1 26 0V124" fill="none" stroke="#CDEBFF" strokeWidth="6.5" strokeLinecap="round" />
          <rect x="217" y="120" width="46" height="40" rx="9" fill="#F2A93B" stroke="#EAF6FF" strokeWidth="1.4" />
          <circle cx="240" cy="136" r="5.4" fill="#04263E" /><rect x="237.6" y="140" width="4.8" height="12" rx="2.2" fill="#04263E" />
          <g fill="none" stroke={`url(#${id("gold")})`} strokeWidth="2" opacity="0.85">
            <ellipse className="svc-orbit" cx="240" cy="140" rx="118" ry="34" transform="rotate(-15 240 140)" />
          </g>
          <ellipse cx="240" cy="224" rx="112" ry="17" fill="rgba(46,155,230,0.14)" stroke="rgba(46,155,230,0.65)" strokeWidth="1.8" />
          <ellipse cx="240" cy="224" rx="70" ry="10" fill="none" stroke="#F2A93B" strokeWidth="1.6" opacity="0.8" />
        </g>
      )}

      {slug === "ethical-hacking" && (
        <g>
          <ellipse className="svc-aura" cx="240" cy="148" rx="178" ry="112" fill={`url(#${id("glow")})`} />
          {/* code panels */}
          <g fill="rgba(5,16,30,0.82)" stroke="rgba(95,180,245,0.3)" strokeWidth="1.4">
            <rect x="24" y="40" width="112" height="136" rx="8" />
            <rect x="344" y="40" width="112" height="136" rx="8" />
          </g>
          <g fill="rgba(160,210,245,0.55)">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={36 + (i % 3) * 8} y={56 + i * 14} width={70 - (i % 3) * 14} height="4" rx="2" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={356 + (i % 3) * 8} y={56 + i * 14} width={70 - ((i + 1) % 3) * 16} height="4" rx="2" fill={i % 3 === 0 ? "#F2A93B" : "rgba(160,210,245,0.55)"} />
            ))}
          </g>
          {/* normal professional person */}
          <g className="svc-figure">
            {/* ears + neck */}
            <circle cx="205" cy="122" r="6" fill="#E8B48C" />
            <circle cx="275" cy="122" r="6" fill="#E8B48C" />
            <rect x="229" y="148" width="22" height="26" rx="7" fill="#E8B48C" />
            {/* face */}
            <path d="M240 76C218 76 205 94 205 118 205 143 220 162 240 162 260 162 275 143 275 118 275 94 262 76 240 76Z" fill="#F2C49B" stroke="rgba(255,220,180,0.65)" strokeWidth="1.6" />
            <ellipse cx="240" cy="160" rx="10" ry="4" fill="rgba(0,0,0,0.16)" />
            {/* hair */}
            <path d="M203 118C201 86 219 64 243 64 267 64 281 86 277 116 272 96 260 86 240 86 220 86 209 98 203 118Z" fill="#3B2A20" />
            <path d="M214 92C226 78 248 74 264 84" fill="none" stroke="#6B4E35" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            {/* brows, eyes, nose, smile, blush */}
            <path d="M218 113Q228 107 238 112M242 112Q252 107 262 113" fill="none" stroke="#3B2A20" strokeWidth="2.4" strokeLinecap="round" />
            <g className="svc-eyes">
              <ellipse cx="228" cy="123" rx="3.6" ry="4.6" fill="#1F2430" /><ellipse cx="252" cy="123" rx="3.6" ry="4.6" fill="#1F2430" />
              <circle cx="229.3" cy="121.4" r="1.2" fill="#FFFFFF" /><circle cx="253.3" cy="121.4" r="1.2" fill="#FFFFFF" />
            </g>
            <path d="M240 127C238 133 237 136 240 138" fill="none" stroke="#C98F62" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M230 147C236 152 244 152 250 147" fill="none" stroke="#7C4234" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="217" cy="137" rx="5" ry="3" fill="rgba(244,140,120,0.35)" />
            <ellipse cx="263" cy="137" rx="5" ry="3" fill="rgba(244,140,120,0.35)" />
            {/* blazer + shirt */}
            <path d="M132 260C136 206 170 172 240 170 310 172 344 206 348 260Z" fill="#14406E" stroke="rgba(125,196,255,0.55)" strokeWidth="2.4" />
            <path d="M218 174L240 212 262 174 251 169 240 187 229 169Z" fill="#E8F1F8" />
            <path d="M218 174L240 212 227 216 205 185Z" fill="#0C2A48" stroke="rgba(125,196,255,0.4)" strokeWidth="1.5" />
            <path d="M262 174L240 212 253 216 275 185Z" fill="#0C2A48" stroke="rgba(125,196,255,0.4)" strokeWidth="1.5" />
            <path d="M176 214C172 228 172 242 176 254M304 214C308 228 308 242 304 254" fill="none" stroke="rgba(160,210,245,0.35)" strokeWidth="1.8" />
            {/* laptop */}
            <path d="M166 232H314L336 258H144Z" fill="#0E3A56" stroke="rgba(110,195,255,0.65)" strokeWidth="2.2" />
            <rect x="178" y="196" width="124" height="42" rx="5" fill="#0B2E4C" stroke="#2E9BE6" strokeWidth="2.4" />
            <rect x="186" y="203" width="108" height="28" rx="2" fill="rgba(46,155,230,0.22)" />
            <g clipPath={`url(#${id("screen-clip")})`}><polygon points="196,238 246,196 278,196 228,238" fill="rgba(255,255,255,0.07)" /></g>
            <g fill="#BFE6FF"><rect x="194" y="210" width="34" height="3.4" rx="1.7" /><rect x="194" y="219" width="52" height="3.4" rx="1.7" /><rect x="254" y="210" width="26" height="3.4" rx="1.7" fill="#F2A93B" /></g>
            <g fill="rgba(160,210,245,0.5)"><circle cx="216" cy="249" r="1.6" /><circle cx="228" cy="249" r="1.6" /><circle cx="240" cy="249" r="1.6" /><circle cx="252" cy="249" r="1.6" /><circle cx="264" cy="249" r="1.6" /></g>
          </g>
          {/* shield badge right */}
          <g filter={`url(#${id("soft")})`}>
            <path d="M400 132L432 145V172C432 194 418 208 400 216 382 208 368 194 368 172V145Z" fill="rgba(5,16,30,0.9)" stroke={`url(#${id("neon")})`} strokeWidth="3.4" strokeLinejoin="round" />
          </g>
          <path d="M392 172l6 6 11-12" fill="none" stroke="#BFE6FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {slug === "bug-bounty" && (
        <g>
          <ellipse className="svc-aura" cx="222" cy="118" rx="148" ry="112" fill={`url(#${id("glow")})`} />
          <circle className="svc-spin-rev" cx="222" cy="118" r="100" fill="none" stroke="rgba(242,169,59,0.45)" strokeWidth="1.6" strokeDasharray="5 12" />
          <g fill="rgba(5,16,30,0.75)" stroke="rgba(95,180,245,0.28)" strokeWidth="1.4">
            <rect x="28" y="44" width="104" height="62" rx="7" />
            <rect x="28" y="120" width="104" height="62" rx="7" />
            <rect x="348" y="44" width="104" height="62" rx="7" />
            <rect x="348" y="120" width="104" height="62" rx="7" />
          </g>
          <g fill="rgba(160,210,245,0.5)">
            <rect x="40" y="58" width="56" height="4" rx="2" /><rect x="40" y="70" width="76" height="4" rx="2" /><rect x="40" y="82" width="44" height="4" rx="2" />
            <rect x="40" y="134" width="66" height="4" rx="2" /><rect x="40" y="146" width="48" height="4" rx="2" /><rect x="40" y="158" width="72" height="4" rx="2" />
            <rect x="360" y="58" width="64" height="4" rx="2" /><rect x="360" y="70" width="44" height="4" rx="2" /><rect x="360" y="82" width="72" height="4" rx="2" />
            <rect x="360" y="134" width="52" height="4" rx="2" /><rect x="360" y="146" width="70" height="4" rx="2" /><rect x="360" y="158" width="40" height="4" rx="2" />
          </g>
          <g fill="#F2A93B" opacity="0.75"><rect x="100" y="70" width="16" height="4" rx="2" /><rect x="404" y="146" width="22" height="4" rx="2" /></g>
          {/* magnifier */}
          <g filter={`url(#${id("soft")})`}>
            <circle cx="222" cy="118" r="84" fill="rgba(4,30,21,0.85)" stroke={`url(#${id("gold")})`} strokeWidth="7" />
            <circle cx="222" cy="118" r="72" fill="none" stroke="rgba(140,210,245,0.4)" strokeWidth="1.6" />
            <path d="M285 182L346 238" stroke={`url(#${id("metal")})`} strokeWidth="16" strokeLinecap="round" />
            <path d="M285 182L346 238" stroke="#EAF6FF" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          </g>
          {/* bug */}
          <g fill="none" stroke="#7CC4FF" strokeWidth="3.2" strokeLinecap="round">
            <path d="M222 92V146" />
            <path d="M196 104L206 114M248 104L238 114M190 126H204M254 126H240M194 150L206 140M250 150L238 140" />
            <path d="M206 92L214 82M238 92L230 82" />
          </g>
          <ellipse cx="222" cy="126" rx="22" ry="28" fill="rgba(46,155,230,0.34)" stroke="#E3F3FF" strokeWidth="2.6" />
          <circle cx="222" cy="96" r="13" fill="#0B2E48" stroke="#E3F3FF" strokeWidth="2.4" />
          <g fill="#F2A93B"><circle cx="222" cy="112" r="3.4" /><circle cx="222" cy="130" r="3.4" /></g>
        </g>
      )}

      {slug === "network-security" && (
        <g>
          <ellipse className="svc-aura" cx="240" cy="122" rx="158" ry="112" fill={`url(#${id("glow")})`} />
          <circle className="svc-spin" cx="240" cy="122" r="112" fill="none" stroke="rgba(125,196,255,0.45)" strokeWidth="1.6" strokeDasharray="5 12" />
          {/* globe */}
          <g>
            <circle cx="240" cy="122" r="92" fill="rgba(5,16,30,0.82)" stroke={`url(#${id("neon")})`} strokeWidth="3.4" filter={`url(#${id("soft")})`} />
            <g fill="none" stroke="rgba(110,195,255,0.38)" strokeWidth="1.5">
              <circle cx="240" cy="122" r="62" /><circle cx="240" cy="122" r="30" />
              <ellipse cx="240" cy="122" rx="92" ry="30" /><ellipse cx="240" cy="122" rx="92" ry="62" />
              <ellipse cx="240" cy="122" rx="30" ry="92" /><ellipse cx="240" cy="122" rx="62" ry="92" />
              <path d="M148 122H332M240 30V214" />
            </g>
            <g fill="#8FD4FF">
              <circle cx="196" cy="80" r="4" /><circle cx="286" cy="72" r="3.4" /><circle cx="316" cy="122" r="4" />
              <circle cx="204" cy="170" r="3.6" /><circle cx="276" cy="168" r="4" /><circle cx="240" cy="122" r="5" fill="#F2A93B" />
            </g>
            <g fill="none" stroke="rgba(242,169,59,0.65)" strokeWidth="1.8">
              <path d="M196 80L286 72 316 122M204 170L276 168M196 80L204 170" />
            </g>
          </g>
          {/* server stacks */}
          <g fill="rgba(6,20,38,0.92)" stroke="rgba(95,180,245,0.5)" strokeWidth="1.8">
            <rect x="26" y="150" width="72" height="26" rx="5" /><rect x="26" y="120" width="72" height="26" rx="5" /><rect x="26" y="90" width="72" height="26" rx="5" />
            <rect x="382" y="150" width="72" height="26" rx="5" /><rect x="382" y="120" width="72" height="26" rx="5" /><rect x="382" y="90" width="72" height="26" rx="5" />
          </g>
          <g fill="#5BB8FF">
            <circle cx="40" cy="103" r="3" /><circle cx="40" cy="133" r="3" /><circle cx="40" cy="163" r="3" />
            <circle cx="396" cy="103" r="3" /><circle cx="396" cy="133" r="3" /><circle cx="396" cy="163" r="3" />
          </g>
          <g fill="#F2A93B"><circle cx="84" cy="103" r="3" /><circle cx="84" cy="133" r="3" /><circle cx="84" cy="163" r="3" /><circle cx="440" cy="103" r="3" /><circle cx="440" cy="133" r="3" /><circle cx="440" cy="163" r="3" /></g>
          <g stroke="rgba(110,195,255,0.55)" strokeWidth="1.8" fill="none" strokeDasharray="5 6">
            <path d="M98 108L150 118M382 108L330 118M98 160L156 140M382 160L324 140" />
          </g>
          {/* cloud lock */}
          <g filter={`url(#${id("soft")})`}>
            <path d="M204 44C204 28 220 20 232 26 238 12 262 10 270 28 286 26 296 38 292 50 286 58 274 60 264 60H214C202 60 196 52 204 44Z" fill="rgba(6,20,38,0.95)" stroke={`url(#${id("neon")})`} strokeWidth="2.6" strokeLinejoin="round" />
          </g>
          <path d="M242 38V32a8 8 0 0 1 16 0V38" fill="none" stroke="#BFE6FF" strokeWidth="3.4" strokeLinecap="round" />
          <rect x="238" y="36" width="24" height="18" rx="4" fill="#2E9BE6" stroke="#EAF6FF" strokeWidth="1" />
        </g>
      )}

      {slug === "soc" && (
        <g>
          <ellipse className="svc-aura" cx="240" cy="108" rx="208" ry="104" fill={`url(#${id("glow")})`} />
          <g fill="#F2A93B" className="svc-blink"><circle cx="122" cy="20" r="5" /><circle cx="358" cy="20" r="5" /></g>
          <g fill="#7CC4FF" className="svc-blink-2"><circle cx="240" cy="16" r="4" /></g>
          {/* monitors */}
          <g>
            <rect x="130" y="26" width="220" height="128" rx="8" fill="#061426" stroke="rgba(95,200,240,0.65)" strokeWidth="2.6" />
            <rect x="140" y="36" width="200" height="108" rx="4" fill="rgba(10,74,86,0.55)" />
            <rect x="30" y="62" width="88" height="86" rx="7" fill="#061426" stroke="rgba(95,200,240,0.5)" strokeWidth="2.2" />
            <rect x="362" y="62" width="88" height="86" rx="7" fill="#061426" stroke="rgba(95,200,240,0.5)" strokeWidth="2.2" />
          </g>
          {/* world map dots on main screen */}
          <g fill="#7CC4FF" opacity="0.85">
            {[
              [166, 58], [176, 54], [186, 58], [172, 68], [184, 68], [190, 78], [168, 82],
              [218, 52], [230, 50], [242, 54], [252, 48], [262, 54], [236, 64], [248, 66], [258, 62],
              [284, 58], [296, 54], [306, 62], [292, 68], [304, 74], [278, 74], [312, 72],
              [182, 100], [192, 110], [186, 120], [270, 108], [282, 118], [296, 112], [310, 104],
            ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.8" />)}
          </g>
          <g stroke="rgba(95,200,240,0.3)" strokeWidth="1">
            <path d="M140 36V144M190 36V144M240 36V144M290 36V144M340 36V144M140 62H340M140 90H340M140 118H340" />
          </g>
          <g fill="none" stroke="rgba(242,169,59,0.85)" strokeWidth="1.8">
            <path d="M154 132L176 118 196 126 218 106 240 114 262 96 286 108 310 88 330 98" />
          </g>
          {/* side panels */}
          <g fill="rgba(95,200,240,0.55)">
            {[0, 1, 2, 3].map((i) => <rect key={i} x="40" y={74 + i * 14} width={70 - (i % 2) * 22} height="4" rx="2" />)}
            {[0, 1, 2, 3].map((i) => <rect key={i} x="372" y={74 + i * 14} width={66 - (i % 2) * 18} height="4" rx="2" />)}
          </g>
          <g fill="#F2A93B"><rect x="414" y="74" width="24" height="4" rx="2" /><rect x="372" y="130" width="40" height="4" rx="2" /></g>
          {/* console + analyst silhouette */}
          <path d="M0 260V238H480V260Z" fill="#030A16" />
          <g className="svc-figure">
            {/* ears + neck */}
            <circle cx="215" cy="202" r="4" fill="#E8B48C" />
            <circle cx="265" cy="202" r="4" fill="#E8B48C" />
            <rect x="233" y="214" width="14" height="16" rx="4" fill="#E8B48C" />
            {/* blazer + shirt */}
            <path d="M184 260C188 232 210 220 240 220 270 220 292 232 296 260Z" fill="#14406E" stroke="rgba(125,196,255,0.5)" strokeWidth="1.8" />
            <path d="M228 222L240 238 252 222 246 220 240 229 234 220Z" fill="#E8F1F8" />
            <path d="M228 222L240 238 234 240 220 228Z" fill="#0C2A48" stroke="rgba(125,196,255,0.4)" strokeWidth="1.2" />
            <path d="M252 222L240 238 246 240 260 228Z" fill="#0C2A48" stroke="rgba(125,196,255,0.4)" strokeWidth="1.2" />
            {/* face */}
            <path d="M240 180C226 180 217 190 217 203 217 218 227 229 240 229 253 229 263 218 263 203 263 190 254 180 240 180Z" fill="#F2C49B" stroke="rgba(255,220,180,0.5)" strokeWidth="1.2" />
            {/* hair */}
            <path d="M215 202C213 184 224 172 241 172 258 172 267 184 265 200 262 188 254 182 240 182 226 182 218 190 215 202Z" fill="#3B2A20" />
            <path d="M222 184C230 176 244 174 254 180" fill="none" stroke="#6B4E35" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            {/* brows, eyes, nose, smile, blush */}
            <path d="M226 198Q231 195 236 197M244 197Q249 195 254 198" fill="none" stroke="#3B2A20" strokeWidth="1.8" strokeLinecap="round" />
            <g className="svc-eyes">
              <ellipse cx="231" cy="203" rx="2.4" ry="3" fill="#1F2430" /><ellipse cx="249" cy="203" rx="2.4" ry="3" fill="#1F2430" />
              <circle cx="231.9" cy="202" r="0.9" fill="#FFFFFF" /><circle cx="249.9" cy="202" r="0.9" fill="#FFFFFF" />
            </g>
            <path d="M240 206C239 210 238.5 212 240 213" fill="none" stroke="#C98F62" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M234 218C237 221 243 221 246 218" fill="none" stroke="#7C4234" strokeWidth="1.6" strokeLinecap="round" />
            <ellipse cx="224" cy="212" rx="3.2" ry="1.8" fill="rgba(244,140,120,0.35)" />
            <ellipse cx="256" cy="212" rx="3.2" ry="1.8" fill="rgba(244,140,120,0.35)" />
          </g>
          <g fill="rgba(95,200,240,0.5)"><rect x="10" y="238" width="52" height="3.4" rx="1.7" /><rect x="418" y="238" width="52" height="3.4" rx="1.7" /></g>
        </g>
      )}

      {slug === "incident-response" && (
        <g>
          <ellipse className="svc-aura" cx="240" cy="138" rx="178" ry="102" fill={`url(#${id("glow")})`} />
          <circle className="svc-spin-rev" cx="240" cy="135" r="110" fill="none" stroke="rgba(242,169,59,0.4)" strokeWidth="1.6" strokeDasharray="5 12" />
          <g fill="rgba(5,16,30,0.8)" stroke="rgba(95,180,245,0.32)" strokeWidth="1.4">
            <rect x="28" y="44" width="104" height="96" rx="8" />
            <rect x="348" y="44" width="104" height="96" rx="8" />
          </g>
          <g fill="rgba(160,210,245,0.5)">
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="40" y={58 + i * 14} width={72 - (i % 2) * 22} height="4" rx="2" />)}
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="360" y={58 + i * 14} width={68 - (i % 2) * 20} height="4" rx="2" />)}
          </g>
          <g fill="#F2A93B" opacity="0.85"><rect x="88" y="58" width="24" height="4" rx="2" /><rect x="360" y="100" width="36" height="4" rx="2" /></g>
          {/* warning triangle */}
          <g filter={`url(#${id("soft")})`}>
            <path d="M240 34L362 214H118Z" fill="rgba(6,20,38,0.9)" stroke={`url(#${id("gold")})`} strokeWidth="7" strokeLinejoin="round" />
            <path d="M240 60L338 200H142Z" fill="none" stroke="rgba(242,169,59,0.34)" strokeWidth="1.6" />
          </g>
          <rect x="231" y="100" width="18" height="66" rx="9" fill="#FFC46B" filter={`url(#${id("soft")})`} />
          <circle cx="240" cy="186" r="11" fill="#FFC46B" filter={`url(#${id("soft")})`} />
          <g fill="none" stroke="rgba(242,169,59,0.55)" strokeWidth="2">
            <ellipse cx="240" cy="216" rx="118" ry="18" />
            <ellipse cx="240" cy="216" rx="74" ry="11" stroke="rgba(46,155,230,0.65)" />
          </g>
          <g fill="#BFE6FF"><circle cx="122" cy="216" r="3.4" /><circle cx="358" cy="216" r="3.4" /></g>
        </g>
      )}

      {/* shared polish: top sheen, ambient particles, corner frame */}
      <rect width="480" height="110" fill={`url(#${id("sheen")})`} />
      <g className="svc-twinkle" fill="#8FD4FF">
        <circle cx="52" cy="42" r="2" /><circle cx="150" cy="26" r="1.6" /><circle cx="330" cy="34" r="1.8" /><circle cx="428" cy="52" r="2" /><circle cx="96" cy="208" r="1.6" /><circle cx="392" cy="216" r="1.8" />
      </g>
      <g fill="none" stroke="rgba(125,196,255,0.55)" strokeWidth="2">
        <path d="M12 30V12h18M450 12h18v18M468 230v18h-18M30 248H12v-18" />
      </g>
    </svg>
  );
}
