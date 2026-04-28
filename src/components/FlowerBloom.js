import React from 'react';
import '../styles/FlowerBloom.css';

const FlowerBloom = () => {
  return (
    <div className="flower-bloom-scene" aria-hidden="true">
      <div className="scene-glow" />
      <div className="sparkles">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} className={`sparkle sparkle-${index + 1}`} />
        ))}
      </div>
      <div className="floating-petals">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index} className={`petal-float petal-float-${index + 1}`} />
        ))}
      </div>

      <svg className="rose-growth" viewBox="0 0 800 520" preserveAspectRatio="xMidYMax meet" role="presentation">
        <ellipse className="ground-shadow" cx="400" cy="470" rx="250" ry="38" />
        <path className="vine-swish vine-left" d="M195 472 C 220 452, 242 440, 266 436" />
        <path className="vine-swish vine-right" d="M604 472 C 576 452, 554 440, 530 436" />

        <g className="meadow-flower mf-1" transform="translate(238 454)">
          <path className="meadow-stem" d="M0 0 C 3 -24, -2 -49, 1 -74" />
          <circle className="stem-node" cx="1" cy="-74" r="2.2" />
          <g className="wildflower-anchor" transform="translate(1 -74)">
            <g className="wildflower-head">
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(0) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(55) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(110) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(165) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(220) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(275) translate(0 -11)" />
              <circle className="wild-center" r="5" />
            </g>
          </g>
        </g>

        <g className="meadow-flower mf-2" transform="translate(558 456)">
          <path className="meadow-stem" d="M0 0 C -2 -26, 4 -48, 0 -72" />
          <circle className="stem-node" cx="0" cy="-72" r="2.2" />
          <g className="wildflower-anchor" transform="translate(0 -72)">
            <g className="wildflower-head magenta">
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(0) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(60) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(120) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(180) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(240) translate(0 -11)" />
              <ellipse className="wild-petal" rx="6" ry="13" transform="rotate(300) translate(0 -11)" />
              <circle className="wild-center" r="5" />
            </g>
          </g>
        </g>

        <g className="meadow-flower mf-3" transform="translate(178 462)">
          <path className="meadow-stem" d="M0 0 C 0 -18, 1 -34, -1 -50" />
          <circle className="stem-node" cx="-1" cy="-50" r="2" />
          <circle className="bud" cx="-1" cy="-50" r="8" />
        </g>

        <g className="meadow-flower mf-4" transform="translate(622 462)">
          <path className="meadow-stem" d="M0 0 C 0 -18, -1 -34, 1 -52" />
          <circle className="stem-node" cx="1" cy="-52" r="2" />
          <circle className="bud" cx="1" cy="-52" r="8" />
        </g>

        <g className="baby-breath bb-left">
          <path className="baby-stem" d="M285 446 C 278 420, 286 402, 295 390" />
          <path className="baby-branch" d="M295 390 C 298 385, 302 382, 304 380" />
          <path className="baby-branch" d="M295 390 C 293 392, 292 392, 292 392" />
          <path className="baby-branch" d="M295 390 C 297 396, 299 401, 300 404" />
          <circle className="stem-node" cx="295" cy="390" r="1.8" />
          <circle className="baby-dot" cx="304" cy="380" r="4" />
          <circle className="baby-dot" cx="292" cy="392" r="3.5" />
          <circle className="baby-dot" cx="300" cy="404" r="3" />
        </g>

        <g className="baby-breath bb-right">
          <path className="baby-stem" d="M516 446 C 523 420, 515 402, 505 390" />
          <path className="baby-branch" d="M505 390 C 502 385, 499 383, 497 382" />
          <path className="baby-branch" d="M505 390 C 507 392, 509 393, 510 394" />
          <path className="baby-branch" d="M505 390 C 503 396, 501 401, 500 405" />
          <circle className="stem-node" cx="505" cy="390" r="1.8" />
          <circle className="baby-dot" cx="497" cy="382" r="4" />
          <circle className="baby-dot" cx="510" cy="394" r="3.5" />
          <circle className="baby-dot" cx="500" cy="405" r="3" />
        </g>

        <g className="stem stem-left">
          <path d="M330 468 C 300 360, 290 300, 312 230" />
          <path className="leaf-connector" d="M299 318 C 290 302, 282 288, 278 270" />
          <path className="leaf-petiole" d="M299 318 C 292 310, 286 300, 281 290" />
          <circle className="stem-node leaf-node" cx="278" cy="270" r="2.6" />
          <path className="leaf" d="M278 270 C 248 286, 246 326, 305 340 C 313 311, 302 284, 278 270 Z" />
        </g>

        <g className="stem stem-right">
          <path d="M470 468 C 500 365, 515 300, 490 235" />
          <path className="leaf-connector" d="M505 326 C 514 311, 523 297, 530 282" />
          <path className="leaf-petiole" d="M505 326 C 512 318, 520 308, 527 298" />
          <circle className="stem-node leaf-node" cx="530" cy="282" r="2.6" />
          <path className="leaf" d="M530 282 C 557 298, 552 336, 500 350 C 493 321, 507 295, 530 282 Z" />
        </g>

        <g className="stem stem-main">
          <path d="M400 468 C 390 365, 400 300, 400 205" />
          <path className="leaf-connector" d="M392 330 C 382 314, 368 298, 350 286" />
          <path className="leaf-connector" d="M407 300 C 418 294, 429 289, 440 286" />
          <path className="leaf-petiole" d="M392 330 C 381 320, 368 309, 355 299" />
          <path className="leaf-petiole" d="M407 300 C 417 296, 428 293, 438 291" />
          <circle className="stem-node leaf-node" cx="350" cy="286" r="2.6" />
          <circle className="stem-node leaf-node" cx="440" cy="286" r="2.6" />
          <path className="leaf leaf-left-main" d="M350 286 C 320 305, 334 345, 388 355 C 392 329, 379 301, 350 286 Z" />
          <path className="leaf leaf-right-main" d="M440 286 C 466 268, 494 282, 492 318 C 462 326, 439 313, 440 286 Z" />
        </g>

        <g className="rose-anchor" transform="translate(312 230)">
          <circle className="stem-node rose-node" r="2.8" />
          <g className="rose rose-left">
            <circle className="rose-core" r="10" />
            <ellipse className="petal p1" rx="10" ry="22" transform="rotate(-25) translate(0 -16)" />
            <ellipse className="petal p2" rx="10" ry="22" transform="rotate(15) translate(0 -18)" />
            <ellipse className="petal p3" rx="9" ry="20" transform="rotate(58) translate(0 -16)" />
            <ellipse className="petal p4" rx="9" ry="20" transform="rotate(-70) translate(0 -15)" />
          </g>
        </g>

        <g className="rose-anchor" transform="translate(490 235)">
          <circle className="stem-node rose-node" r="2.8" />
          <g className="rose rose-right">
            <circle className="rose-core" r="10" />
            <ellipse className="petal p1" rx="10" ry="22" transform="rotate(-20) translate(0 -16)" />
            <ellipse className="petal p2" rx="10" ry="22" transform="rotate(20) translate(0 -18)" />
            <ellipse className="petal p3" rx="9" ry="20" transform="rotate(65) translate(0 -14)" />
            <ellipse className="petal p4" rx="9" ry="20" transform="rotate(-65) translate(0 -14)" />
          </g>
        </g>

        <g className="rose-anchor" transform="translate(400 205)">
          <circle className="stem-node rose-node" r="3.4" />
          <g className="rose rose-main">
            <circle className="rose-core" r="13" />
            <ellipse className="petal p1" rx="14" ry="30" transform="rotate(0) translate(0 -24)" />
            <ellipse className="petal p2" rx="14" ry="30" transform="rotate(28) translate(0 -24)" />
            <ellipse className="petal p3" rx="14" ry="30" transform="rotate(-28) translate(0 -24)" />
            <ellipse className="petal p4" rx="12" ry="26" transform="rotate(60) translate(0 -22)" />
            <ellipse className="petal p5" rx="12" ry="26" transform="rotate(-60) translate(0 -22)" />
            <ellipse className="petal p6" rx="11" ry="24" transform="rotate(92) translate(0 -20)" />
            <ellipse className="petal p7" rx="11" ry="24" transform="rotate(-92) translate(0 -20)" />
            <ellipse className="petal p8" rx="10" ry="21" transform="rotate(130) translate(0 -18)" />
            <ellipse className="petal p9" rx="10" ry="21" transform="rotate(-130) translate(0 -18)" />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default FlowerBloom;
