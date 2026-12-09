import { services } from "@/content/site";

const paths = [
  "M13 4h34v48H13zM16 10h28M16 44h28M27 48h6M35 17h29v35H54",
  "M7 7h60v42H7zM7 17h60M14 12h2m4 0h2m4 0h2M14 24h21v17H14zm29 0h16m-16 6h16m-16 6h11",
  "m8 18 28-13 29 13-29 13zm0 9 28 13 29-13M8 36l28 13 29-13M36 31v17",
  "M8 44h14V32h15V20h15V8h14M15 40v7m15-19v7m15-19v7m15-19v7",
  "M9 28h16l10-17h20l11 17-11 17H35L25 28m10-17v34m20-34-10 17 10 17M25 28h41",
  "m12 17 13-8 13 8v16l-13 8-13-8zm13 8 13-8m-13 8-13-8m13 8v16m13-12 14-8 13 8v16l-13 8-13-8V31m13 6 13-8m-13 8-13-8m13 8v16",
];

export function CapabilityDiagrams() {
  return (
    <ul className="capability-diagrams">
      {services.map(({ title }, index) => <li key={title}>
        <svg viewBox="0 0 74 58" fill="none" aria-hidden="true">
          <path d={paths[index]} stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
        </svg>
        <span>{title}</span>
      </li>)}
    </ul>
  );
}
