import React, { useId, useMemo } from 'react';

function WheatStalk({
  x,
  y,
  height,
  lean,
  scale = 1,
  stemColor,
  grainLight,
  grainDark,
  leafColor,
  headTilt = 0,
}) {
  const tipX = x + lean;
  const tipY = y - height;
  const ctrlX = x + lean * 0.42;
  const ctrlY = y - height * 0.56;

  const leaf1Y = y - height * 0.32;
  const leaf1X = x + lean * 0.22;
  const leaf2Y = y - height * 0.54;
  const leaf2X = x + lean * 0.44;

  const headAngle = (Math.atan2(tipX - ctrlX, ctrlY - tipY) * 180) / Math.PI + headTilt;
  const spikelets = [0, 1, 2, 3, 4, 5];

  return (
    <g>
      <path
        d={`M ${x.toFixed(1)} ${y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
        fill="none"
        stroke={stemColor}
        strokeWidth={2.5 * scale}
        strokeLinecap="round"
      />
      <path
        d={`M ${leaf1X.toFixed(1)} ${leaf1Y.toFixed(1)} Q ${(leaf1X - 30 * scale).toFixed(1)} ${(leaf1Y - 22 * scale).toFixed(1)} ${(leaf1X - 50 * scale).toFixed(1)} ${(leaf1Y + 10 * scale).toFixed(1)} Q ${(leaf1X - 24 * scale).toFixed(1)} ${(leaf1Y - 10 * scale).toFixed(1)} ${leaf1X.toFixed(1)} ${(leaf1Y + 5 * scale).toFixed(1)} Z`}
        fill={leafColor}
        opacity="0.92"
      />
      <path
        d={`M ${leaf2X.toFixed(1)} ${leaf2Y.toFixed(1)} Q ${(leaf2X + 32 * scale).toFixed(1)} ${(leaf2Y - 24 * scale).toFixed(1)} ${(leaf2X + 54 * scale).toFixed(1)} ${(leaf2Y + 6 * scale).toFixed(1)} Q ${(leaf2X + 26 * scale).toFixed(1)} ${(leaf2Y - 12 * scale).toFixed(1)} ${leaf2X.toFixed(1)} ${(leaf2Y + 5 * scale).toFixed(1)} Z`}
        fill={leafColor}
        opacity="0.88"
      />
      <g transform={`translate(${tipX.toFixed(1)} ${tipY.toFixed(1)}) rotate(${headAngle.toFixed(1)}) scale(${scale})`}>
        {spikelets.map((i) => {
          const sy = -i * 12.2;
          const taper = 1 - i * 0.09;
          return (
            <g key={i} transform={`translate(0 ${sy.toFixed(1)})`}>
              <path
                d={`M 0 0 C ${(-8.5 * taper).toFixed(1)} -2 ${(-11.5 * taper).toFixed(1)} -10 ${(-4 * taper).toFixed(1)} -17 C 0 -11 -1 -4 0 0 Z`}
                fill={i % 2 === 0 ? grainLight : grainDark}
              />
              <path
                d={`M 0 -2 C ${(8.5 * taper).toFixed(1)} -4 ${(11.5 * taper).toFixed(1)} -12 ${(4 * taper).toFixed(1)} -19 C 0 -13 1 -6 0 -2 Z`}
                fill={i % 2 === 0 ? grainDark : grainLight}
              />
              <path
                d={`M ${(-4 * taper).toFixed(1)} -16 Q ${(-8.5 * taper).toFixed(1)} -28 ${(-11.5 * taper).toFixed(1)} -37`}
                fill="none"
                stroke={grainLight}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.62"
              />
              <path
                d={`M ${(4 * taper).toFixed(1)} -18 Q ${(8.5 * taper).toFixed(1)} -30 ${(11.5 * taper).toFixed(1)} -39`}
                fill="none"
                stroke={grainLight}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.62"
              />
            </g>
          );
        })}
        <path
          d="M 0 -72 C -4.2 -81 -2.2 -90 0 -95 C 2.4 -90 4.2 -81 0 -72 Z"
          fill={grainLight}
        />
        <line x1="0" y1="-94" x2="0" y2="-116" stroke={grainLight} strokeWidth="0.9" strokeLinecap="round" opacity="0.68" />
      </g>
    </g>
  );
}

function FieldScene({ uid }) {
  const rows = useMemo(() => {
    const vpX = 460;
    const vpY = 260;
    const list = [];
    for (let i = -18; i <= 18; i++) {
      const topX = vpX + i * 26;
      const spread = i * 95;
      const midX = vpX + spread * 0.44;
      const midY = vpY + 114;
      const endX = vpX + spread * 1.18;
      const endY = 515;
      list.push({ i, topX, vpY, midX, midY, endX, endY });
    }
    return list;
  }, []);

  const backWheat = [
    { x: 38, y: 520, height: 196, lean: 24, scale: 0.72, stemColor: '#56643f', grainLight: '#c8a662', grainDark: '#9e7c3e', leafColor: '#485d3d', headTilt: 6 },
    { x: 108, y: 518, height: 222, lean: -14, scale: 0.78, stemColor: '#626d42', grainLight: '#d4b26a', grainDark: '#a68240', leafColor: '#506441', headTilt: -4 },
    { x: 186, y: 522, height: 170, lean: 20, scale: 0.68, stemColor: '#4d5c3a', grainLight: '#bfa05c', grainDark: '#94733a', leafColor: '#3f5336', headTilt: 8 },
    { x: 318, y: 524, height: 146, lean: -18, scale: 0.6, stemColor: '#4b5b39', grainLight: '#b99958', grainDark: '#8c6d37', leafColor: '#3c5034', headTilt: -6 },
    { x: 524, y: 524, height: 154, lean: 14, scale: 0.62, stemColor: '#50603c', grainLight: '#c19f5c', grainDark: '#93733a', leafColor: '#405437', headTilt: 5 },
    { x: 642, y: 522, height: 194, lean: -22, scale: 0.74, stemColor: '#5c6940', grainLight: '#cfb069', grainDark: '#a27e3d', leafColor: '#4b603e', headTilt: -5 },
    { x: 716, y: 520, height: 224, lean: 18, scale: 0.8, stemColor: '#677045', grainLight: '#dbb970', grainDark: '#ab8642', leafColor: '#546844', headTilt: 4 },
    { x: 774, y: 522, height: 182, lean: -26, scale: 0.72, stemColor: '#505f3b', grainLight: '#c4a25e', grainDark: '#96743b', leafColor: '#425638', headTilt: -7 },
  ];

  const frontWheat = [
    { x: 16, y: 524, height: 256, lean: 38, scale: 1.0, stemColor: '#4b5f39', grainLight: '#e3c47f', grainDark: '#b88d42', leafColor: '#3c5636', headTilt: 8 },
    { x: 84, y: 526, height: 292, lean: -16, scale: 1.08, stemColor: '#5f6f42', grainLight: '#ecd08f', grainDark: '#c5994d', leafColor: '#4e6741', headTilt: -5 },
    { x: 156, y: 528, height: 230, lean: 30, scale: 0.94, stemColor: '#485b37', grainLight: '#d8b56b', grainDark: '#a8813c', leafColor: '#395233', headTilt: 9 },
    { x: 242, y: 528, height: 188, lean: -12, scale: 0.82, stemColor: '#54663d', grainLight: '#cfa961', grainDark: '#9f7839', leafColor: '#445c3a', headTilt: -4 },
    { x: 598, y: 528, height: 204, lean: 14, scale: 0.86, stemColor: '#53643d', grainLight: '#d6b268', grainDark: '#a47d3b', leafColor: '#435a39', headTilt: 5 },
    { x: 682, y: 526, height: 274, lean: -24, scale: 1.04, stemColor: '#617044', grainLight: '#e8c984', grainDark: '#be9348', leafColor: '#4f6842', headTilt: -6 },
    { x: 752, y: 526, height: 244, lean: -32, scale: 0.98, stemColor: '#4d6039', grainLight: '#dfc079', grainDark: '#b2873f', leafColor: '#3d5636', headTilt: -8 },
  ];

  return (
    <svg
      className="cc-scene-svg"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-f-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#263c33" />
          <stop offset="30%" stopColor="#566b59" />
          <stop offset="62%" stopColor="#b09a6e" />
          <stop offset="86%" stopColor="#dec086" />
          <stop offset="100%" stopColor="#ede0be" />
        </linearGradient>
        <radialGradient id={`${uid}-f-sun`} cx="58%" cy="51%" r="36%">
          <stop offset="0%" stopColor="#f4e8c6" stopOpacity="0.92" />
          <stop offset="22%" stopColor="#e8c884" stopOpacity="0.62" />
          <stop offset="56%" stopColor="#cfa664" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#b09a6e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-f-cloud`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0e3c3" stopOpacity="0.3" />
          <stop offset="60%" stopColor="#e6d2a4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#d9c088" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-f-hill1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7b8669" />
          <stop offset="100%" stopColor="#4f644b" />
        </linearGradient>
        <linearGradient id={`${uid}-f-hill2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#526748" />
          <stop offset="100%" stopColor="#2d422c" />
        </linearGradient>
        <linearGradient id={`${uid}-f-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b29654" />
          <stop offset="28%" stopColor="#777641" />
          <stop offset="66%" stopColor="#3c5232" />
          <stop offset="100%" stopColor="#1b2d20" />
        </linearGradient>
        <linearGradient id={`${uid}-f-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8d6ab" stopOpacity="0" />
          <stop offset="48%" stopColor="#ebd8ad" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#d4b77d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-f-vignette`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#142118" stopOpacity="0.12" />
          <stop offset="62%" stopColor="#142118" stopOpacity="0" />
          <stop offset="100%" stopColor="#142118" stopOpacity="0.58" />
        </linearGradient>
      </defs>

      {/* Golden-hour sky */}
      <rect width="800" height="310" fill={`url(#${uid}-f-sky)`} />
      <rect width="800" height="330" fill={`url(#${uid}-f-sun)`} />
      <circle cx="464" cy="236" r="32" fill="#f2e6c4" opacity="0.76" />

      {/* Soft diffused cloud bands */}
      <ellipse cx="190" cy="112" rx="190" ry="20" fill={`url(#${uid}-f-cloud)`} />
      <ellipse cx="640" cy="128" rx="170" ry="18" fill={`url(#${uid}-f-cloud)`} />
      <ellipse cx="380" cy="158" rx="220" ry="16" fill={`url(#${uid}-f-cloud)`} />

      {/* Hazy distant hills */}
      <path d="M -10 244 Q 110 196 240 222 Q 360 246 470 212 Q 590 178 710 216 Q 770 232 810 220 L 810 290 L -10 290 Z" fill={`url(#${uid}-f-hill1)`} opacity="0.76" />
      <rect y="196" width="800" height="84" fill={`url(#${uid}-f-haze)`} />
      <path d="M -10 262 Q 140 222 290 248 Q 410 268 540 240 Q 680 212 810 250 L 810 305 L -10 305 Z" fill={`url(#${uid}-f-hill2)`} />
      <path d="M -10 262 Q 140 222 290 248 Q 410 268 540 240 Q 680 212 810 250" fill="none" stroke="#dfc48a" strokeWidth="1.4" opacity="0.34" />

      {/* Full-width perspective crop field plane */}
      <path d="M 0 260 L 800 260 L 800 500 L 0 500 Z" fill={`url(#${uid}-f-ground)`} />

      {/* Alternating golden/olive crop rows spanning edge-to-edge */}
      <g opacity="0.52">
        {rows.map(({ i, topX, vpY, midX, midY, endX, endY }) => {
          if (i % 2 !== 0) return null;
          const nextTop = topX + 26;
          const nextEnd = endX + 95 * 1.18;
          return (
            <path
              key={`band-${i}`}
              d={`M ${topX} ${vpY} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY} L ${nextEnd.toFixed(1)} ${endY} Q ${(midX + 42).toFixed(1)} ${midY.toFixed(1)} ${nextTop} ${vpY} Z`}
              fill={i < 0 ? '#bd9c52' : '#cba95e'}
              opacity="0.2"
            />
          );
        })}
      </g>
      <g fill="none" strokeLinecap="round">
        {rows.map(({ i, topX, vpY, midX, midY, endX, endY }) => (
          <path
            key={`furrow-${i}`}
            d={`M ${topX} ${vpY} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY}`}
            stroke={i % 2 === 0 ? '#233622' : '#d8b970'}
            strokeWidth={i % 2 === 0 ? 2.2 : 1.0}
            opacity={i % 2 === 0 ? 0.44 : 0.3}
          />
        ))}
      </g>

      {/* Seamless golden mist hugging the horizon */}
      <rect y="232" width="800" height="62" fill={`url(#${uid}-f-haze)`} />

      {/* Midground wheat stalks */}
      <g opacity="0.86">
        {backWheat.map((stalk, idx) => (
          <WheatStalk key={`b-${idx}`} {...stalk} />
        ))}
      </g>

      {/* Detailed foreground wheat stalks */}
      <g>
        {frontWheat.map((stalk, idx) => (
          <WheatStalk key={`f-${idx}`} {...stalk} />
        ))}
      </g>

      <rect width="800" height="500" fill={`url(#${uid}-f-vignette)`} />
    </svg>
  );
}

function TreeCluster({ x, y, scale = 1, dark, mid, light }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2" y="0" width="4" height="12" rx="1" fill="#3a2f24" />
      <circle cx="-11" cy="-2" r="11" fill={dark} />
      <circle cx="10" cy="-1" r="10" fill={dark} />
      <circle cx="0" cy="-8" r="14" fill={mid} />
      <circle cx="-5" cy="-12" r="7" fill={light} opacity="0.62" />
    </g>
  );
}

function ValleyScene({ uid }) {
  return (
    <svg
      className="cc-scene-svg"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-v-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b4236" />
          <stop offset="38%" stopColor="#5c7868" />
          <stop offset="76%" stopColor="#b9c3ab" />
          <stop offset="100%" stopColor="#e8e0cc" />
        </linearGradient>
        <radialGradient id={`${uid}-v-glow`} cx="26%" cy="28%" r="44%">
          <stop offset="0%" stopColor="#f0e7ce" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#d4c9a8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#b9c3ab" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-v-river`} x1="0.4" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#c4d0bf" />
          <stop offset="38%" stopColor="#86a498" />
          <stop offset="74%" stopColor="#587a71" />
          <stop offset="100%" stopColor="#3c5c54" />
        </linearGradient>
        <radialGradient id={`${uid}-v-mist-puff`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#edf0e4" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#e5dec8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#e5dec8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-v-mist-band`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8e2d0" stopOpacity="0" />
          <stop offset="48%" stopColor="#eaeadc" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#e8e2d0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-v-vignette`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#142118" stopOpacity="0.1" />
          <stop offset="68%" stopColor="#142118" stopOpacity="0" />
          <stop offset="100%" stopColor="#142118" stopOpacity="0.54" />
        </linearGradient>
      </defs>

      {/* Morning sky */}
      <rect width="800" height="250" fill={`url(#${uid}-v-sky)`} />
      <rect width="800" height="270" fill={`url(#${uid}-v-glow)`} />

      {/* Distant misty mountain ridges */}
      <path d="M -10 194 Q 140 128 290 166 Q 430 202 580 140 Q 700 94 810 152 L 810 270 L -10 270 Z" fill="#526a5a" opacity="0.72" />
      <rect y="146" width="800" height="84" fill={`url(#${uid}-v-mist-band)`} />
      <path d="M -10 218 Q 170 162 340 200 Q 490 234 650 174 Q 740 142 810 176 L 810 310 L -10 310 Z" fill="#3b5341" />

      {/* Rolling valley basin base */}
      <path d="M -10 238 Q 190 204 400 240 Q 610 276 810 220 L 810 510 L -10 510 Z" fill="#2b4531" />

      {/* Patchwork plots meeting the riverbanks seamlessly */}
      <path d="M -10 236 Q 130 214 274 242 L 222 324 Q 98 312 -10 334 Z" fill="#4f6d4a" />
      <path d="M 274 242 Q 350 226 420 234 L 388 320 Q 304 310 222 324 Z" fill="#b49a5d" />
      <path d="M -10 334 Q 98 312 222 324 L 246 418 Q 112 402 -10 432 Z" fill="#895c48" />
      <path d="M 222 324 Q 312 310 398 326 L 384 416 Q 314 404 246 418 Z" fill="#6f875c" />
      <path d="M -10 432 Q 116 402 254 426 L 222 508 L -10 508 Z" fill="#355238" />
      <path d="M 246 418 Q 326 404 398 422 L 368 508 L 222 508 Z" fill="#c3aa6f" />

      <path d="M 412 232 Q 586 218 810 212 L 810 314 Q 638 304 396 332 Z" fill="#778e63" />
      <path d="M 396 332 Q 642 304 810 314 L 810 406 Q 644 388 428 416 Z" fill="#3a583d" />
      <path d="M 428 416 Q 618 388 742 402 L 710 508 L 392 508 Z" fill="#b89a5c" />
      <path d="M 742 402 L 810 398 L 810 508 L 710 508 Z" fill="#7c5342" />

      {/* Cultivated furrows following plot slopes */}
      <g fill="none" strokeLinecap="round" opacity="0.34">
        <path d="M 8 264 Q 118 248 258 268 M 2 284 Q 116 268 244 288 M -4 306 Q 108 290 228 310" stroke="#2d442d" strokeWidth="1.6" />
        <path d="M 268 262 Q 332 252 406 262 M 250 282 Q 320 272 396 282 M 234 302 Q 308 292 386 302" stroke="#7d6636" strokeWidth="1.4" />
        <path d="M 8 358 Q 108 338 226 352 M 14 380 Q 116 360 234 374 M 20 402 Q 122 382 242 396" stroke="#5b3b2d" strokeWidth="1.8" />
        <path d="M 232 350 Q 308 338 384 352 M 238 372 Q 310 360 382 374 M 244 394 Q 310 382 376 396" stroke="#455b39" strokeWidth="1.5" />
        <path d="M 426 264 Q 596 244 794 238 M 420 286 Q 598 266 798 262 M 412 308 Q 598 288 802 288" stroke="#4c613e" strokeWidth="1.5" />
        <path d="M 412 356 Q 630 330 800 340 M 418 378 Q 632 352 802 362 M 424 398 Q 632 372 804 382" stroke="#233927" strokeWidth="1.7" />
        <path d="M 428 438 Q 592 418 726 430 M 418 462 Q 588 442 720 454 M 408 486 Q 582 466 714 478" stroke="#7e6535" strokeWidth="1.8" />
      </g>

      {/* Soft winding river emerging naturally from the distant ridge */}
      <path
        d="M 420 226 C 438 256 346 288 366 330 C 388 372 478 386 446 432 C 420 468 354 482 324 512 L 424 512 C 452 476 508 456 502 418 C 494 372 406 356 394 324 C 384 294 466 258 438 226 Z"
        fill="#d9d1ba"
        opacity="0.34"
      />
      <path
        d="M 424 226 C 440 256 354 288 372 330 C 394 372 480 388 450 432 C 426 468 364 482 338 512 L 414 512 C 442 476 496 458 490 420 C 482 374 398 356 388 324 C 378 294 456 258 434 226 Z"
        fill={`url(#${uid}-v-river)`}
      />
      <path
        d="M 382 336 C 402 366 454 384 446 418 M 404 452 C 388 474 366 490 356 504"
        fill="none"
        stroke="#e6e9dc"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.38"
      />

      {/* Soft morning mist puffs drifting naturally across the valley */}
      <ellipse cx="428" cy="236" rx="220" ry="26" fill={`url(#${uid}-v-mist-puff)`} />
      <ellipse cx="260" cy="256" rx="210" ry="22" fill={`url(#${uid}-v-mist-puff)`} opacity="0.72" />
      <ellipse cx="560" cy="264" rx="220" ry="22" fill={`url(#${uid}-v-mist-puff)`} opacity="0.64" />
      <ellipse cx="320" cy="340" rx="240" ry="24" fill={`url(#${uid}-v-mist-puff)`} opacity="0.62" />
      <ellipse cx="510" cy="390" rx="220" ry="22" fill={`url(#${uid}-v-mist-puff)`} opacity="0.52" />

      {/* Trees and hedgerows along field edges */}
      <g>
        <TreeCluster x={176} y={322} scale={0.78} dark="#1b3022" mid="#2f4f35" light="#6c8d64" />
        <TreeCluster x={210} y={326} scale={0.62} dark="#1b3022" mid="#29452f" light="#5f8058" />
        <TreeCluster x={338} y={316} scale={0.68} dark="#1b3022" mid="#2d4c33" light="#6d8f66" />
        <TreeCluster x={506} y={332} scale={0.85} dark="#1a2f21" mid="#2e4e34" light="#6b8e62" />
        <TreeCluster x={542} y={326} scale={0.66} dark="#1a2f21" mid="#26422c" light="#5a7c54" />
        <TreeCluster x={658} y={312} scale={0.74} dark="#1c3123" mid="#325238" light="#739468" />
        <TreeCluster x={242} y={422} scale={1.1} dark="#16281c" mid="#26422c" light="#5c7e55" />
        <TreeCluster x={278} y={426} scale={0.88} dark="#16281c" mid="#2c4a32" light="#6a8b60" />
        <TreeCluster x={516} y={428} scale={1.06} dark="#16281c" mid="#28442e" light="#63845a" />
        <TreeCluster x={720} y={404} scale={0.96} dark="#182b1e" mid="#2c4b32" light="#6d8d61" />
        <TreeCluster x={74} y={432} scale={1.18} dark="#15251a" mid="#243e29" light="#52724c" />
      </g>

      <rect width="800" height="500" fill={`url(#${uid}-v-vignette)`} />
    </svg>
  );
}

function LeafScene({ uid }) {
  const heroLeftPath =
    'M 88 518 C 110 402 184 282 326 206 C 414 158 492 146 566 154 C 520 226 450 296 362 348 C 266 404 176 452 88 518 Z';
  const heroRightPath =
    'M 464 522 C 476 426 532 320 634 246 C 696 200 756 178 814 172 L 814 334 C 742 384 652 442 544 522 Z';
  const secLeafPath =
    'M 10 -20 C 120 48 210 144 274 268 C 176 238 92 174 34 86 C 14 54 0 18 10 -20 Z';

  const heroVeinsLeft = [
    'M 164 402 Q 134 362 110 344',
    'M 212 348 Q 178 302 152 282',
    'M 262 308 Q 224 258 196 236',
    'M 314 274 Q 278 226 250 206',
    'M 368 244 Q 336 200 310 182',
    'M 424 218 Q 396 180 374 166',
    'M 476 196 Q 454 168 436 156',
    'M 164 402 Q 214 416 266 404',
    'M 212 348 Q 266 362 320 348',
    'M 262 308 Q 318 320 372 304',
    'M 314 274 Q 370 284 422 266',
    'M 368 244 Q 422 252 468 232',
    'M 424 218 Q 470 222 510 202',
  ];

  const heroVeinsRight = [
    'M 526 446 Q 574 418 626 410',
    'M 564 394 Q 618 362 674 352',
    'M 608 344 Q 664 310 722 300',
    'M 656 296 Q 714 264 770 254',
    'M 526 446 Q 492 418 470 412',
    'M 564 394 Q 528 364 504 356',
    'M 608 344 Q 572 312 548 302',
    'M 656 296 Q 624 268 602 256',
  ];

  const secVeins = [
    'M 72 56 Q 116 48 148 64',
    'M 118 104 Q 168 98 198 118',
    'M 166 154 Q 216 150 242 172',
    'M 72 56 Q 54 96 60 124',
    'M 118 104 Q 98 142 106 168',
    'M 166 154 Q 146 188 156 212',
  ];

  return (
    <svg
      className="cc-scene-svg"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-l-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#142118" />
          <stop offset="52%" stopColor="#1e3425" />
          <stop offset="100%" stopColor="#28422f" />
        </linearGradient>
        <radialGradient id={`${uid}-l-sun`} cx="82%" cy="16%" r="58%">
          <stop offset="0%" stopColor="#dfc07e" stopOpacity="0.28" />
          <stop offset="48%" stopColor="#8fa880" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#1e3425" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-l-hero-top`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1f3726" />
          <stop offset="48%" stopColor="#3c6242" />
          <stop offset="86%" stopColor="#759668" />
          <stop offset="100%" stopColor="#b5c69c" />
        </linearGradient>
        <linearGradient id={`${uid}-l-hero-bot`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#16291c" />
          <stop offset="52%" stopColor="#2d4c33" />
          <stop offset="100%" stopColor="#587b53" />
        </linearGradient>
        <linearGradient id={`${uid}-l-sec`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6c8b61" />
          <stop offset="58%" stopColor="#35553b" />
          <stop offset="100%" stopColor="#192c1e" />
        </linearGradient>
        <linearGradient id={`${uid}-l-midrib`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#c5d0b5" stopOpacity="0.7" />
          <stop offset="65%" stopColor="#dce2c9" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e8e0c4" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id={`${uid}-l-vignette`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#142118" stopOpacity="0.16" />
          <stop offset="64%" stopColor="#142118" stopOpacity="0" />
          <stop offset="100%" stopColor="#142118" stopOpacity="0.48" />
        </linearGradient>
        <filter id={`${uid}-l-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5.5" />
        </filter>
        <clipPath id={`${uid}-l-clip-left`}>
          <path d={heroLeftPath} />
        </clipPath>
        <clipPath id={`${uid}-l-clip-right`}>
          <path d={heroRightPath} />
        </clipPath>
        <clipPath id={`${uid}-l-clip-sec`}>
          <path d={secLeafPath} />
        </clipPath>
      </defs>

      {/* Calm deep botanical backdrop */}
      <rect width="800" height="500" fill={`url(#${uid}-l-bg)`} />
      <rect width="800" height="500" fill={`url(#${uid}-l-sun)`} />

      {/* Single grouped depth-blur layer (lightweight on mobile GPUs) */}
      <g filter={`url(#${uid}-l-blur)`} opacity="0.58">
        <path d="M 380 510 C 370 360 470 190 690 80 C 740 240 660 410 470 510 Z" fill="#2c4933" />
        <path d="M -30 340 C 70 180 230 80 410 30 C 370 190 240 320 40 380 Z" fill="#294430" />
        <circle cx="640" cy="112" r="46" fill="#dfc486" opacity="0.28" />
        <circle cx="548" cy="168" r="24" fill="#a6bf98" opacity="0.22" />
        <circle cx="290" cy="96" r="32" fill="#c7d0b0" opacity="0.16" />
      </g>

      {/* Secondary soft mid-depth leaf with clipped veins */}
      <g opacity="0.82">
        <path d={secLeafPath} fill={`url(#${uid}-l-sec)`} />
        <g clipPath={`url(#${uid}-l-clip-sec)`}>
          <path d="M 18 -4 Q 146 112 266 258" fill="none" stroke="#cad4b8" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
          <g fill="none" stroke="#cad4b8" strokeWidth="1.05" strokeLinecap="round" opacity="0.26">
            {secVeins.map((d, idx) => (
              <path key={`sv-${idx}`} d={d} />
            ))}
          </g>
        </g>
      </g>

      {/* Hero broad crop leaf (lower-left arching toward golden light) */}
      <g>
        <path d={heroLeftPath} fill={`url(#${uid}-l-hero-bot)`} />
        <g clipPath={`url(#${uid}-l-clip-left)`}>
          <path
            d="M 88 518 C 110 402 184 282 326 206 C 414 158 492 146 566 154 C 468 202 362 254 262 318 C 194 362 136 430 88 518 Z"
            fill={`url(#${uid}-l-hero-top)`}
          />
          <g fill="none" stroke="#d5dec6" strokeWidth="1.25" strokeLinecap="round" opacity="0.34">
            {heroVeinsLeft.map((d, idx) => (
              <path key={`lv-${idx}`} d={d} />
            ))}
          </g>
          <path
            d="M 106 492 Q 254 314 552 162"
            fill="none"
            stroke={`url(#${uid}-l-midrib)`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <ellipse cx="294" cy="246" rx="7.5" ry="5.5" fill="#182b1e" opacity="0.3" />
          <ellipse cx="292" cy="244" rx="7" ry="5" fill="#bfd0b0" opacity="0.46" />
          <circle cx="290" cy="242" r="1.8" fill="#f0ead8" opacity="0.84" />

          <ellipse cx="386" cy="264" rx="5.2" ry="4" fill="#182b1e" opacity="0.28" />
          <ellipse cx="385" cy="262.5" rx="4.8" ry="3.7" fill="#bfd0b0" opacity="0.44" />
          <circle cx="383.5" cy="261.5" r="1.3" fill="#f0ead8" opacity="0.82" />
        </g>
        <path
          d="M 88 518 C 110 402 184 282 326 206 C 414 158 492 146 566 154"
          fill="none"
          stroke="#d9c082"
          strokeWidth="1.5"
          opacity="0.46"
        />
      </g>

      {/* Foreground right broad crop leaf with clipped veins */}
      <g>
        <path d={heroRightPath} fill={`url(#${uid}-l-hero-bot)`} />
        <g clipPath={`url(#${uid}-l-clip-right)`}>
          <path
            d="M 464 522 C 476 426 532 320 634 246 C 696 200 756 178 814 172 L 814 218 C 712 266 616 330 538 418 C 508 452 484 488 464 522 Z"
            fill={`url(#${uid}-l-hero-top)`}
            opacity="0.92"
          />
          <g fill="none" stroke="#d5dec6" strokeWidth="1.2" strokeLinecap="round" opacity="0.32">
            {heroVeinsRight.map((d, idx) => (
              <path key={`rv-${idx}`} d={d} />
            ))}
          </g>
          <path
            d="M 484 504 Q 618 320 806 184"
            fill="none"
            stroke={`url(#${uid}-l-midrib)`}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <ellipse cx="634" cy="306" rx="6.2" ry="4.6" fill="#182b1e" opacity="0.28" />
          <ellipse cx="632.5" cy="304.5" rx="5.8" ry="4.2" fill="#c6d4b6" opacity="0.46" />
          <circle cx="631" cy="303" r="1.5" fill="#f0ead8" opacity="0.82" />
        </g>
        <path
          d="M 464 522 C 476 426 532 320 634 246 C 696 200 756 178 814 172"
          fill="none"
          stroke="#d9c082"
          strokeWidth="1.3"
          opacity="0.4"
        />
      </g>

      <rect width="800" height="500" fill={`url(#${uid}-l-vignette)`} />
    </svg>
  );
}

export function Scene({ variant = 'field', className = '' }) {
  const rawId = useId();
  const uid = `cc${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const classes = ['cc-scene', `cc-scene--${variant}`, className].filter(Boolean).join(' ');

  return (
    <div className={classes} data-scene={variant} aria-hidden="true">
      {variant === 'valley' ? (
        <ValleyScene uid={uid} />
      ) : variant === 'leaf' ? (
        <LeafScene uid={uid} />
      ) : (
        <FieldScene uid={uid} />
      )}
    </div>
  );
}

export default Scene;
