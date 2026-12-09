const traces = [
  "M516 421C516 515 521 548 592 548H827",
  "M516 421V524C516 558 547 581 585 581H801",
  "M516 421V548C516 590 540 614 586 614H772",
];

const strands = Array.from({ length: 24 }, (_, step) => ({
  // Two sweeps converge at the same origin before the paths split to the products.
  canopy: `M914 ${-60 + step * 10}C${752 + step * 5} ${-36 + step * 11} ${786 - step * 3} ${135 + step * 10} 678 ${161 + step * 7}S${545 + step * 2} ${207 + step * 8} 516 ${415 + step * .4}`,
  bank: `M38 ${225 + step * 8}C${192 + step * 3} ${235 + step * 8} 195 ${78 + step * 9} 310 ${95 + step * 9}S${469 + step * .4} ${179 + step * 8} 516 ${415 + step * .4}`,
}));

export function RootField() {
  return (
    <div className="root-scene" aria-hidden="true">
      <div className="root-light" />
      <svg className="root-field" viewBox="0 0 900 665" fill="none" focusable="false">
        <defs>
          <linearGradient id="root-filament" x1="88" y1="372" x2="826" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".41" stopColor="currentColor" stopOpacity=".36" />
            <stop offset=".65" stopColor="currentColor" stopOpacity=".98" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".24" />
          </linearGradient>
          <linearGradient id="root-plane" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".44" stopColor="currentColor" stopOpacity=".14" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#root-plane)" strokeWidth=".65">
          <path d="M42 258h858M20 304h880M0 359h900M0 424h900M0 507h900M0 616h900" />
          <path d="M328 218 144 650m240-432-88 432m156-432-14 432m78-432 73 432m-9-432 157 432m-91-432 280 432" />
        </g>
        <g className="root-strands" stroke="url(#root-filament)" strokeWidth=".9">
          {strands.map(({ canopy, bank }, index) => <path key={canopy} d={canopy + bank} opacity={index % 6 === 0 ? .85 : .38 + index / 110} />)}
        </g>
        <g stroke="currentColor" strokeWidth="1.1">
          {traces.map((path) => <path key={path} d={path} opacity=".38" />)}
          {traces.map((path) => <path key={path} d={path} pathLength="1" data-root-trace />)}
        </g>
        <g fill="currentColor">
          <circle cx="516" cy="427" r="3.1" />
          <circle cx="827" cy="548" r="2.6" /><circle cx="801" cy="581" r="2.4" /><circle cx="772" cy="614" r="2.4" />
          <circle cx="660" cy="424" r="1.5" opacity=".62" /><circle cx="315" cy="359" r="1.6" opacity=".6" />
        </g>
      </svg>
    </div>
  );
}

export function TerritoryContours() {
  return (
    <svg className="territory-contours" viewBox="0 0 1120 390" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        {Array.from({ length: 13 }, (_, step) =>
          <path key={step} opacity={.18 + (12 - step) * .03}
            d={`M0 ${397 + step * 7}C174 ${363 + step * 8} 197 ${289 + step * 9} 332 ${297 + step * 7}S487 ${378 + step * 6} 615 ${295 + step * 8} 744 ${145 + step * 8} 851 ${127 + step * 11} 998 ${224 + step * 8} 1120 ${68 + step * 16}`} />,
        )}
      </g>
    </svg>
  );
}
