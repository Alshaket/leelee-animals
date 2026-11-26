/* Leelee's World — original SVG art */
function svg(inner) {
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

function cowSvg() {
  return svg(`
    <ellipse cx="60" cy="64" rx="34" ry="28" fill="#fffaf0"/>
    <ellipse cx="44" cy="58" rx="8" ry="7" fill="#3a2a1a"/>
    <ellipse cx="74" cy="72" rx="7" ry="6" fill="#3a2a1a"/>
    <ellipse cx="28" cy="50" rx="8" ry="12" fill="#fffaf0"/>
    <ellipse cx="92" cy="50" rx="8" ry="12" fill="#fffaf0"/>
    <ellipse cx="28" cy="50" rx="4" ry="7" fill="#ffc1cc"/>
    <ellipse cx="92" cy="50" rx="4" ry="7" fill="#ffc1cc"/>
    <path d="M40 30 l-4 -12 l8 4 z" fill="#d4a373"/>
    <path d="M80 30 l4 -12 l-8 4 z" fill="#d4a373"/>
    <ellipse cx="60" cy="76" rx="16" ry="11" fill="#f7a1b5"/>
    <circle cx="54" cy="76" r="2.2" fill="#5a3040"/>
    <circle cx="66" cy="76" r="2.2" fill="#5a3040"/>
    <circle cx="48" cy="54" r="4.2" fill="#2a1a0a"/>
    <circle cx="72" cy="54" r="4.2" fill="#2a1a0a"/>
    <circle cx="46.8" cy="52.6" r="1.4" fill="#fff"/>
    <circle cx="70.8" cy="52.6" r="1.4" fill="#fff"/>
  `);
}
function dogSvg() {
  return svg(`
    <ellipse cx="34" cy="62" rx="14" ry="22" fill="#c9843a" transform="rotate(-18 34 62)"/>
    <ellipse cx="86" cy="62" rx="14" ry="22" fill="#c9843a" transform="rotate(18 86 62)"/>
    <ellipse cx="60" cy="66" rx="32" ry="28" fill="#e8a85a"/>
    <ellipse cx="60" cy="78" rx="16" ry="12" fill="#f3d7a8"/>
    <ellipse cx="60" cy="86" rx="7" ry="8" fill="#ff8fa3"/>
    <ellipse cx="60" cy="72" rx="5.5" ry="4" fill="#2a1a0a"/>
    <circle cx="48" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="72" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="46.7" cy="56.5" r="1.5" fill="#fff"/>
    <circle cx="70.7" cy="56.5" r="1.5" fill="#fff"/>
  `);
}
function catSvg() {
  return svg(`
    <path d="M28 28 L42 52 L22 54 Z" fill="#f4a261"/>
    <path d="M92 28 L98 54 L78 52 Z" fill="#f4a261"/>
    <path d="M32 34 L40 50 L28 51 Z" fill="#ffc1cc"/>
    <path d="M88 34 L92 51 L80 50 Z" fill="#ffc1cc"/>
    <ellipse cx="60" cy="68" rx="32" ry="28" fill="#f4a261"/>
    <ellipse cx="48" cy="62" rx="7" ry="4" fill="#e76f51"/>
    <ellipse cx="72" cy="62" rx="7" ry="4" fill="#e76f51"/>
    <path d="M42 78 Q60 88 78 78" fill="none" stroke="#2a1a0a" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M18 68 h20 M18 76 h20 M82 68 h20 M82 76 h20" stroke="#2a1a0a" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#ff8fa3"/>
    <circle cx="48" cy="60" r="4.2" fill="#2a1a0a"/>
    <circle cx="72" cy="60" r="4.2" fill="#2a1a0a"/>
    <circle cx="46.8" cy="58.6" r="1.4" fill="#fff"/>
    <circle cx="70.8" cy="58.6" r="1.4" fill="#fff"/>
  `);
}
function duckSvg() {
  return svg(`
    <ellipse cx="56" cy="76" rx="30" ry="24" fill="#ffc300"/>
    <ellipse cx="46" cy="78" rx="14" ry="11" fill="#f5a800"/>
    <circle cx="74" cy="50" r="22" fill="#ffd60a"/>
    <ellipse cx="96" cy="52" rx="15" ry="8" fill="#ff9f1c"/>
    <ellipse cx="100" cy="50" rx="7" ry="3.2" fill="#f77f00"/>
    <circle cx="78" cy="44" r="4.6" fill="#2a1a0a"/>
    <circle cx="76.6" cy="42.5" r="1.5" fill="#fff"/>
    <ellipse cx="48" cy="100" rx="9" ry="5.5" fill="#ff9f1c"/>
    <ellipse cx="68" cy="102" rx="9" ry="5.5" fill="#ff9f1c"/>
  `);
}
function pigSvg() {
  return svg(`
    <ellipse cx="30" cy="46" rx="10" ry="14" fill="#ff8fab"/>
    <ellipse cx="90" cy="46" rx="10" ry="14" fill="#ff8fab"/>
    <ellipse cx="30" cy="46" rx="5" ry="8" fill="#ffc2d4"/>
    <ellipse cx="90" cy="46" rx="5" ry="8" fill="#ffc2d4"/>
    <ellipse cx="60" cy="66" rx="34" ry="28" fill="#ff9ebb"/>
    <ellipse cx="60" cy="76" rx="16" ry="11" fill="#ffb3c6"/>
    <ellipse cx="54" cy="76" rx="2.6" ry="3.4" fill="#c05270"/>
    <ellipse cx="66" cy="76" rx="2.6" ry="3.4" fill="#c05270"/>
    <circle cx="48" cy="58" r="4.2" fill="#2a1a0a"/>
    <circle cx="72" cy="58" r="4.2" fill="#2a1a0a"/>
    <circle cx="46.8" cy="56.6" r="1.4" fill="#fff"/>
    <circle cx="70.8" cy="56.6" r="1.4" fill="#fff"/>
  `);
}
function sheepSvg() {
  return svg(`
    <circle cx="38" cy="50" r="16" fill="#fff"/>
    <circle cx="82" cy="50" r="16" fill="#fff"/>
    <circle cx="42" cy="78" r="16" fill="#fff"/>
    <circle cx="78" cy="78" r="16" fill="#fff"/>
    <circle cx="60" cy="44" r="16" fill="#fff"/>
    <circle cx="60" cy="84" r="15" fill="#fff"/>
    <circle cx="60" cy="66" r="20" fill="#f7f7fb"/>
    <ellipse cx="60" cy="70" rx="16" ry="15" fill="#3a2a1a"/>
    <ellipse cx="36" cy="58" rx="7" ry="10" fill="#3a2a1a"/>
    <ellipse cx="84" cy="58" rx="7" ry="10" fill="#3a2a1a"/>
    <circle cx="54" cy="68" r="3.6" fill="#fff"/>
    <circle cx="66" cy="68" r="3.6" fill="#fff"/>
    <circle cx="54" cy="68" r="1.8" fill="#2a1a0a"/>
    <circle cx="66" cy="68" r="1.8" fill="#2a1a0a"/>
    <ellipse cx="60" cy="78" rx="4.5" ry="3" fill="#ff8fab"/>
  `);
}
function horseSvg() {
  return svg(`
    <path d="M36 30 C 22 42, 22 78, 34 96 L 50 86 C 42 70, 40 48, 52 36 Z" fill="#5a3214"/>
    <ellipse cx="54" cy="30" rx="8" ry="15" fill="#c9854a"/>
    <ellipse cx="74" cy="30" rx="8" ry="15" fill="#c9854a"/>
    <ellipse cx="54" cy="32" rx="3.4" ry="8" fill="#e8c39e"/>
    <ellipse cx="74" cy="32" rx="3.4" ry="8" fill="#e8c39e"/>
    <ellipse cx="66" cy="64" rx="28" ry="30" fill="#c9854a"/>
    <path d="M66 38 Q 61 64 66 82 Q 71 64 66 38 Z" fill="#fff8ee"/>
    <ellipse cx="66" cy="88" rx="16" ry="12" fill="#e8c39e"/>
    <ellipse cx="60" cy="88" rx="2.8" ry="3.4" fill="#3a2a1a"/>
    <ellipse cx="72" cy="88" rx="2.8" ry="3.4" fill="#3a2a1a"/>
    <circle cx="54" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="76" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="52.7" cy="56.5" r="1.5" fill="#fff"/>
    <circle cx="74.7" cy="56.5" r="1.5" fill="#fff"/>
  `);
}
function lionSvg() {
  return svg(`
    <circle cx="36" cy="36" r="16" fill="#e85d04"/>
    <circle cx="84" cy="36" r="16" fill="#e85d04"/>
    <circle cx="28" cy="62" r="16" fill="#e85d04"/>
    <circle cx="92" cy="62" r="16" fill="#e85d04"/>
    <circle cx="40" cy="88" r="16" fill="#e85d04"/>
    <circle cx="80" cy="88" r="16" fill="#e85d04"/>
    <circle cx="60" cy="30" r="15" fill="#f48c06"/>
    <circle cx="60" cy="94" r="14" fill="#f48c06"/>
    <circle cx="60" cy="64" r="28" fill="#ffd166"/>
    <ellipse cx="60" cy="74" rx="10" ry="8" fill="#f4a261"/>
    <ellipse cx="60" cy="74" rx="4" ry="3.2" fill="#9a4a1a"/>
    <path d="M52 80 q8 8 16 0" fill="none" stroke="#9a4a1a" stroke-width="2" stroke-linecap="round"/>
    <circle cx="49" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="71" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="47.7" cy="56.5" r="1.5" fill="#fff"/>
    <circle cx="69.7" cy="56.5" r="1.5" fill="#fff"/>
  `);
}
function elephantSvg() {
  return svg(`
    <ellipse cx="24" cy="64" rx="16" ry="24" fill="#9aa3c7"/>
    <ellipse cx="96" cy="64" rx="16" ry="24" fill="#9aa3c7"/>
    <ellipse cx="24" cy="64" rx="10" ry="16" fill="#c5c9e8"/>
    <ellipse cx="96" cy="64" rx="10" ry="16" fill="#c5c9e8"/>
    <ellipse cx="60" cy="64" rx="30" ry="26" fill="#b0b6d6"/>
    <path d="M70 78 q8 22 0 34 q-10 2 -10 -8 q6 -10 4 -26" fill="#9aa3c7"/>
    <circle cx="48" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="70" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="46.7" cy="56.5" r="1.5" fill="#fff"/>
    <circle cx="68.7" cy="56.5" r="1.5" fill="#fff"/>
  `);
}
function monkeySvg() {
  return svg(`
    <circle cx="28" cy="52" r="16" fill="#7a4a1f"/>
    <circle cx="92" cy="52" r="16" fill="#7a4a1f"/>
    <circle cx="28" cy="52" r="10" fill="#e8b892"/>
    <circle cx="92" cy="52" r="10" fill="#e8b892"/>
    <ellipse cx="60" cy="68" rx="30" ry="26" fill="#a15c2a"/>
    <ellipse cx="46" cy="64" rx="11" ry="12" fill="#f3d0b0"/>
    <ellipse cx="74" cy="64" rx="11" ry="12" fill="#f3d0b0"/>
    <ellipse cx="60" cy="80" rx="14" ry="12" fill="#f3d0b0"/>
    <circle cx="46" cy="64" r="4.2" fill="#2a1a0a"/>
    <circle cx="74" cy="64" r="4.2" fill="#2a1a0a"/>
    <circle cx="44.8" cy="62.6" r="1.4" fill="#fff"/>
    <circle cx="72.8" cy="62.6" r="1.4" fill="#fff"/>
    <ellipse cx="60" cy="80" rx="5" ry="3.5" fill="#5a3040"/>
  `);
}
function frogSvg() {
  return svg(`
    <ellipse cx="60" cy="74" rx="36" ry="24" fill="#6aae1e"/>
    <circle cx="40" cy="44" r="16" fill="#7bcb4d"/>
    <circle cx="80" cy="44" r="16" fill="#7bcb4d"/>
    <circle cx="40" cy="44" r="9" fill="#fff"/>
    <circle cx="80" cy="44" r="9" fill="#fff"/>
    <circle cx="42" cy="45" r="5" fill="#2a1a0a"/>
    <circle cx="82" cy="45" r="5" fill="#2a1a0a"/>
    <circle cx="40.5" cy="43" r="1.6" fill="#fff"/>
    <circle cx="80.5" cy="43" r="1.6" fill="#fff"/>
    <path d="M44 80 q16 12 32 0" fill="none" stroke="#2d6a12" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="32" cy="86" rx="10" ry="6" fill="#5c9a18"/>
    <ellipse cx="88" cy="86" rx="10" ry="6" fill="#5c9a18"/>
  `);
}
function chickenSvg() {
  return svg(`
    <ellipse cx="60" cy="72" rx="30" ry="24" fill="#fff8ee"/>
    <circle cx="66" cy="50" r="20" fill="#fff8ee"/>
    <path d="M58 28 q4 -14 10 -2 q6 -12 10 2 q-10 4 -20 0z" fill="#e63946"/>
    <ellipse cx="86" cy="52" rx="12" ry="7" fill="#ff9f1c"/>
    <path d="M62 58 q4 8 -2 10 q8 -1 8 -10z" fill="#e63946"/>
    <circle cx="68" cy="46" r="4.2" fill="#2a1a0a"/>
    <circle cx="66.8" cy="44.6" r="1.4" fill="#fff"/>
    <ellipse cx="50" cy="92" rx="7" ry="5" fill="#ff9f1c"/>
    <ellipse cx="66" cy="94" rx="7" ry="5" fill="#ff9f1c"/>
  `);
}


function mascotSvg() {
  return svg(`
    <circle cx="36" cy="38" r="15" fill="#e85d04"/>
    <circle cx="84" cy="38" r="15" fill="#e85d04"/>
    <circle cx="26" cy="62" r="15" fill="#e85d04"/>
    <circle cx="94" cy="62" r="15" fill="#e85d04"/>
    <circle cx="40" cy="88" r="15" fill="#e85d04"/>
    <circle cx="80" cy="88" r="15" fill="#e85d04"/>
    <circle cx="60" cy="30" r="14" fill="#f48c06"/>
    <circle cx="60" cy="94" r="13" fill="#f48c06"/>
    <circle cx="60" cy="64" r="27" fill="#ffd166"/>
    <ellipse cx="60" cy="74" rx="10" ry="8" fill="#f4a261"/>
    <ellipse cx="60" cy="74" rx="4" ry="3.2" fill="#9a4a1a"/>
    <path d="M51 81 q9 8 18 0" fill="none" stroke="#9a4a1a" stroke-width="2" stroke-linecap="round"/>
    <circle cx="49" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="71" cy="58" r="4.4" fill="#2a1a0a"/>
    <circle cx="47.7" cy="56.5" r="1.5" fill="#fff"/>
    <circle cx="69.7" cy="56.5" r="1.5" fill="#fff"/>
  `);
}

function appleSvg() {
  return svg(`
    <path d="M60 28 q6 10 0 16" fill="none" stroke="#6b3f24" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="72" cy="34" rx="12" ry="7" fill="#7bcb4d" transform="rotate(20 72 34)"/>
    <circle cx="48" cy="70" r="26" fill="#e63946"/>
    <circle cx="70" cy="70" r="24" fill="#f04a58"/>
    <ellipse cx="42" cy="58" rx="8" ry="12" fill="#ff8a94" opacity="0.7"/>
  `);
}
function ballSvg() {
  return svg(`
    <circle cx="60" cy="64" r="34" fill="#e63946"/>
    <ellipse cx="46" cy="50" rx="12" ry="16" fill="#ff8a94" opacity="0.85"/>
    <circle cx="42" cy="46" r="5" fill="#fff" opacity="0.7"/>
    <ellipse cx="60" cy="104" rx="20" ry="5" fill="rgba(0,0,0,0.12)"/>
  `);
}
function grapesSvg() {
  return svg(`
    <path d="M60 20 q8 18 18 22" fill="none" stroke="#2d6a12" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="70" cy="28" rx="10" ry="6" fill="#7bcb4d" transform="rotate(-20 70 28)"/>
    <circle cx="48" cy="58" r="13" fill="#7b2cbf"/>
    <circle cx="70" cy="56" r="13" fill="#9b5de5"/>
    <circle cx="38" cy="78" r="13" fill="#9b5de5"/>
    <circle cx="60" cy="76" r="14" fill="#7b2cbf"/>
    <circle cx="80" cy="78" r="13" fill="#5a189a"/>
    <circle cx="50" cy="96" r="12" fill="#5a189a"/>
    <circle cx="70" cy="96" r="12" fill="#7b2cbf"/>
  `);
}
function iceCreamSvg() {
  return svg(`
    <path d="M40 68 L60 112 L80 68 Z" fill="#e0a15a"/>
    <path d="M48 72 L60 100 L72 72 Z" fill="#c9854a"/>
    <circle cx="48" cy="54" r="18" fill="#ffb3c6"/>
    <circle cx="72" cy="54" r="18" fill="#fff"/>
    <circle cx="60" cy="40" r="18" fill="#9bf6ff"/>
    <circle cx="60" cy="28" r="5" fill="#ff8fab"/>
  `);
}
function juiceSvg() {
  return svg(`
    <path d="M38 40 h44 l-6 64 h-32 z" fill="#ffe0a8"/>
    <path d="M40 52 h40 l-5 50 h-30 z" fill="#ff9f1c"/>
    <rect x="36" y="34" width="48" height="10" rx="3" fill="#f4d58d"/>
    <rect x="78" y="16" width="6" height="36" rx="3" fill="#e63946"/>
    <circle cx="81" cy="16" r="5" fill="#e63946"/>
  `);
}
function kiteSvg() {
  return svg(`
    <path d="M60 16 L92 60 L60 80 L28 60 Z" fill="#4d96ff"/>
    <path d="M60 16 L92 60 L60 60 Z" fill="#ff6b6b"/>
    <path d="M60 16 L28 60 L60 60 Z" fill="#4d96ff"/>
    <path d="M60 60 L92 60 L60 80 Z" fill="#ffd93d"/>
    <path d="M60 60 L28 60 L60 80 Z" fill="#6bcb77"/>
    <path d="M60 80 q10 10 6 20 q12 6 8 16" fill="none" stroke="#e85d04" stroke-width="3" stroke-linecap="round"/>
    <circle cx="66" cy="100" r="4" fill="#ff6b6b"/>
    <circle cx="76" cy="114" r="4" fill="#ffd93d"/>
  `);
}
function nestSvg() {
  return svg(`
    <ellipse cx="60" cy="78" rx="40" ry="22" fill="#c9854a"/>
    <ellipse cx="60" cy="72" rx="32" ry="14" fill="#8a5a2b"/>
    <ellipse cx="48" cy="70" rx="12" ry="16" fill="#fff6c2"/>
    <ellipse cx="70" cy="70" rx="12" ry="16" fill="#fff0a8"/>
  `);
}
function octopusSvg() {
  return svg(`
    <path d="M28 78 q-6 24 8 32" fill="none" stroke="#c77dff" stroke-width="10" stroke-linecap="round"/>
    <path d="M44 86 q0 28 12 28" fill="none" stroke="#9b5de5" stroke-width="10" stroke-linecap="round"/>
    <path d="M76 86 q0 28 -12 28" fill="none" stroke="#c77dff" stroke-width="10" stroke-linecap="round"/>
    <path d="M92 78 q6 24 -8 32" fill="none" stroke="#9b5de5" stroke-width="10" stroke-linecap="round"/>
    <path d="M36 84 q8 22 0 30" fill="none" stroke="#7b2cbf" stroke-width="10" stroke-linecap="round"/>
    <path d="M84 84 q-8 22 0 30" fill="none" stroke="#7b2cbf" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="60" cy="56" rx="32" ry="28" fill="#9b5de5"/>
    <circle cx="48" cy="52" r="8" fill="#fff"/>
    <circle cx="72" cy="52" r="8" fill="#fff"/>
    <circle cx="50" cy="53" r="4" fill="#2a1a0a"/>
    <circle cx="74" cy="53" r="4" fill="#2a1a0a"/>
    <path d="M50 70 q10 8 20 0" fill="none" stroke="#5a189a" stroke-width="3" stroke-linecap="round"/>
  `);
}
function queenSvg() {
  return svg(`
    <path d="M28 54 L36 28 L50 48 L60 22 L70 48 L84 28 L92 54 Z" fill="#ffd23f"/>
    <circle cx="36" cy="28" r="5" fill="#e63946"/>
    <circle cx="60" cy="22" r="6" fill="#4d96ff"/>
    <circle cx="84" cy="28" r="5" fill="#e63946"/>
    <rect x="28" y="54" width="64" height="12" rx="3" fill="#f4a261"/>
    <circle cx="60" cy="86" r="26" fill="#ffd166"/>
    <ellipse cx="60" cy="98" rx="14" ry="8" fill="#f4a261"/>
    <circle cx="50" cy="82" r="4" fill="#2a1a0a"/>
    <circle cx="70" cy="82" r="4" fill="#2a1a0a"/>
    <circle cx="48.8" cy="80.6" r="1.3" fill="#fff"/>
    <circle cx="68.8" cy="80.6" r="1.3" fill="#fff"/>
    <path d="M52 94 q8 6 16 0" fill="none" stroke="#9a4a1a" stroke-width="2" stroke-linecap="round"/>
  `);
}
function rainbowSvg() {
  return svg(`
    <path d="M18 92 a42 42 0 0 1 84 0" fill="none" stroke="#e63946" stroke-width="8" stroke-linecap="round"/>
    <path d="M26 92 a34 34 0 0 1 68 0" fill="none" stroke="#ff9f1c" stroke-width="8" stroke-linecap="round"/>
    <path d="M34 92 a26 26 0 0 1 52 0" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
    <path d="M42 92 a18 18 0 0 1 36 0" fill="none" stroke="#6bcb77" stroke-width="8" stroke-linecap="round"/>
    <path d="M50 92 a10 10 0 0 1 20 0" fill="none" stroke="#4d96ff" stroke-width="8" stroke-linecap="round"/>
    <circle cx="24" cy="96" r="8" fill="#fff"/>
    <circle cx="96" cy="96" r="8" fill="#fff"/>
  `);
}
function sunSvg() {
  return svg(`
    <g stroke="#ffb703" stroke-width="6" stroke-linecap="round">
      <path d="M60 12 v12 M60 96 v12 M12 60 h12 M96 60 h12 M24 24 l8 8 M88 88 l8 8 M24 96 l8 -8 M88 24 l8 -8"/>
    </g>
    <circle cx="60" cy="60" r="26" fill="#ffd23f"/>
    <circle cx="52" cy="54" r="3.5" fill="#2a1a0a"/>
    <circle cx="68" cy="54" r="3.5" fill="#2a1a0a"/>
    <path d="M50 68 q10 10 20 0" fill="none" stroke="#e85d04" stroke-width="3" stroke-linecap="round"/>
  `);
}
function treeSvg() {
  return svg(`
    <rect x="52" y="72" width="16" height="32" rx="4" fill="#8a5a2b"/>
    <circle cx="40" cy="62" r="22" fill="#3ea016"/>
    <circle cx="80" cy="62" r="22" fill="#3ea016"/>
    <circle cx="60" cy="42" r="24" fill="#5cc02a"/>
    <circle cx="60" cy="62" r="18" fill="#7bcb4d"/>
  `);
}
function umbrellaSvg() {
  return svg(`
    <path d="M18 64 Q18 28 60 28 Q102 28 102 64 Z" fill="#e63946"/>
    <path d="M18 64 Q30 52 40 64 Q50 52 60 64 Q70 52 80 64 Q90 52 102 64 Z" fill="#c1121f"/>
    <path d="M60 28 v60" stroke="#6b3f24" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 88 q16 14 20 0" fill="none" stroke="#6b3f24" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="28" r="5" fill="#ffd23f"/>
  `);
}
function vanSvg() {
  return svg(`
    <rect x="16" y="50" width="88" height="36" rx="8" fill="#4d96ff"/>
    <path d="M58 50 h46 v22 H58 Z" fill="#c8ecff"/>
    <rect x="62" y="54" width="18" height="14" rx="3" fill="#7ec8ff"/>
    <rect x="82" y="54" width="16" height="14" rx="3" fill="#7ec8ff"/>
    <circle cx="36" cy="88" r="10" fill="#2a1a0a"/>
    <circle cx="36" cy="88" r="5" fill="#ddd"/>
    <circle cx="86" cy="88" r="10" fill="#2a1a0a"/>
    <circle cx="86" cy="88" r="5" fill="#ddd"/>
    <rect x="22" y="58" width="14" height="10" rx="2" fill="#ffd23f"/>
  `);
}
function whaleSvg() {
  return svg(`
    <ellipse cx="58" cy="66" rx="38" ry="24" fill="#4d96ff"/>
    <path d="M90 58 L114 44 L108 66 L114 86 L90 74 Z" fill="#3a7bd5"/>
    <circle cx="36" cy="60" r="5" fill="#2a1a0a"/>
    <circle cx="34.8" cy="58.6" r="1.6" fill="#fff"/>
    <path d="M28 70 q6 8 14 4" fill="none" stroke="#2a5f9e" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 42 q-2 -16 10 -18" fill="none" stroke="#7ec8ff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="70" cy="22" r="4" fill="#c8ecff"/>
    <circle cx="78" cy="14" r="3" fill="#c8ecff"/>
  `);
}
function xylophoneSvg() {
  return svg(`
    <rect x="18" y="36" width="84" height="16" rx="4" fill="#ff6b6b"/>
    <rect x="22" y="54" width="76" height="14" rx="4" fill="#ffd23f"/>
    <rect x="26" y="70" width="68" height="14" rx="4" fill="#6bcb77"/>
    <rect x="30" y="86" width="60" height="14" rx="4" fill="#4d96ff"/>
    <circle cx="28" cy="44" r="3" fill="#fff"/>
    <circle cx="92" cy="44" r="3" fill="#fff"/>
    <path d="M84 18 l8 22" stroke="#6b3f24" stroke-width="4" stroke-linecap="round"/>
    <circle cx="82" cy="16" r="6" fill="#e63946"/>
  `);
}
function yarnSvg() {
  return svg(`
    <circle cx="58" cy="58" r="32" fill="#ff85a1"/>
    <path d="M38 40 q20 10 40 0 q-8 20 4 36 q-24 4 -40 16 q8 -20 -4 -36 q20 -4 32 -16" fill="none" stroke="#c05270" stroke-width="3" stroke-linecap="round"/>
    <path d="M48 30 q16 28 8 52" fill="none" stroke="#c05270" stroke-width="3"/>
    <path d="M70 32 q-8 30 6 50" fill="none" stroke="#c05270" stroke-width="3"/>
    <path d="M86 70 q20 20 10 36" fill="none" stroke="#ff85a1" stroke-width="5" stroke-linecap="round"/>
  `);
}
function zebraSvg() {
  return svg(`
    <ellipse cx="32" cy="52" rx="8" ry="16" fill="#f7f7fb" transform="rotate(-16 32 52)"/>
    <ellipse cx="88" cy="52" rx="8" ry="16" fill="#f7f7fb" transform="rotate(16 88 52)"/>
    <ellipse cx="32" cy="52" rx="3" ry="8" fill="#2a1a0a" transform="rotate(-16 32 52)"/>
    <ellipse cx="88" cy="52" rx="3" ry="8" fill="#2a1a0a" transform="rotate(16 88 52)"/>
    <ellipse cx="60" cy="68" rx="30" ry="28" fill="#f7f7fb"/>
    <path d="M42 48 q4 8 0 16 M52 42 q4 10 0 20 M68 42 q-4 10 0 20 M78 48 q-4 8 0 16" fill="none" stroke="#2a1a0a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="84" rx="12" ry="8" fill="#2a1a0a"/>
    <circle cx="48" cy="62" r="4.2" fill="#2a1a0a"/>
    <circle cx="72" cy="62" r="4.2" fill="#2a1a0a"/>
    <circle cx="46.8" cy="60.6" r="1.4" fill="#fff"/>
    <circle cx="70.8" cy="60.6" r="1.4" fill="#fff"/>
  `);
}
function xraySvg() {
  return svg(`
    <rect x="22" y="18" width="76" height="84" rx="10" fill="#d9e8ff"/>
    <rect x="22" y="18" width="76" height="84" rx="10" fill="none" stroke="#4d96ff" stroke-width="6"/>
    <path d="M60 30 v20 M50 40 h20" stroke="#2a1a0a" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="60" cy="78" rx="16" ry="20" fill="#9bb7e0"/>
    <rect x="52" y="58" width="16" height="22" rx="3" fill="#9bb7e0"/>
  `);
}

function letterGlyph(ch, color) {
  const c = color || "#3a2a1a";
  return svg(`
    <text x="60" y="86" text-anchor="middle" font-size="92" font-weight="800"
      font-family="ui-rounded, system-ui, -apple-system, 'Segoe UI', sans-serif"
      fill="${c}">${ch}</text>
  `);
}

function starSvg() {
  return svg(`
    <path d="M60 16 L70 46 L102 48 L78 68 L86 100 L60 82 L34 100 L42 68 L18 48 L50 46 Z" fill="#ffd23f" stroke="#e38b00" stroke-width="3" stroke-linejoin="round"/>
  `);
}

function magSvg() {
  return svg(`
    <circle cx="50" cy="50" r="26" fill="#c8ecff" stroke="#3a2a1a" stroke-width="8"/>
    <path d="M70 70 L96 100" stroke="#3a2a1a" stroke-width="12" stroke-linecap="round"/>
  `);
}

function questionSvg() {
  return svg(`
    <circle cx="60" cy="60" r="40" fill="#ff6b6b"/>
    <text x="60" y="80" text-anchor="middle" font-size="72" font-weight="800"
      font-family="ui-rounded, system-ui, sans-serif" fill="#fff">?</text>
  `);
}

function replaySvg() {
  return svg(`
    <circle cx="60" cy="60" r="40" fill="#5cc02a"/>
    <path d="M76 48 a22 22 0 1 0 2 20" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <path d="M74 34 l6 18 l-18 -2 Z" fill="#fff"/>
  `);
}

function bookSvg() {
  return svg(`
    <rect x="14" y="22" width="44" height="80" rx="8" fill="#4d96ff"/>
    <rect x="62" y="22" width="44" height="80" rx="8" fill="#ff6b6b"/>
    <rect x="56" y="22" width="8" height="80" fill="#ffd23f"/>
    <path d="M72 40 l6 10 l12 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  `);
}

function pawSvg() {
  return svg(`
    <ellipse cx="60" cy="78" rx="24" ry="20" fill="#8a5a2b"/>
    <circle cx="32" cy="46" r="12" fill="#8a5a2b"/>
    <circle cx="52" cy="34" r="12" fill="#8a5a2b"/>
    <circle cx="76" cy="36" r="12" fill="#8a5a2b"/>
    <circle cx="92" cy="52" r="12" fill="#8a5a2b"/>
  `);
}

window.LeeleeArt = {
  svg: svg,
  cow: cowSvg, dog: dogSvg, cat: catSvg, duck: duckSvg, pig: pigSvg,
  sheep: sheepSvg, horse: horseSvg, lion: lionSvg, elephant: elephantSvg,
  monkey: monkeySvg, frog: frogSvg, chicken: chickenSvg,
  mascot: mascotSvg,
  apple: appleSvg, ball: ballSvg, grapes: grapesSvg, iceCream: iceCreamSvg,
  juice: juiceSvg, kite: kiteSvg, nest: nestSvg, octopus: octopusSvg,
  queen: queenSvg, rainbow: rainbowSvg, sun: sunSvg, tree: treeSvg,
  umbrella: umbrellaSvg, van: vanSvg, whale: whaleSvg, xylophone: xylophoneSvg,
  yarn: yarnSvg, zebra: zebraSvg, xray: xraySvg,
  letter: letterGlyph, star: starSvg, mag: magSvg, question: questionSvg,
  replay: replaySvg, book: bookSvg, paw: pawSvg
};


function haySvg() {
  return svg(`
    <ellipse cx="60" cy="86" rx="40" ry="16" fill="#e0a15a"/>
    <path d="M28 86 q16 -54 8 -70" stroke="#f4d58d" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M44 88 q8 -60 0 -72" stroke="#e8c56b" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M60 88 q0 -64 6 -74" stroke="#f4d58d" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M74 88 q-6 -58 8 -72" stroke="#d4a373" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M88 86 q-12 -50 6 -68" stroke="#e8c56b" stroke-width="8" stroke-linecap="round" fill="none"/>
  `);
}
function boneSvg() {
  return svg(`
    <rect x="30" y="52" width="60" height="16" rx="8" fill="#fff6e8" stroke="#6b3f24" stroke-width="4"/>
    <circle cx="28" cy="48" r="13" fill="#fff6e8" stroke="#6b3f24" stroke-width="4"/>
    <circle cx="28" cy="72" r="13" fill="#fff6e8" stroke="#6b3f24" stroke-width="4"/>
    <circle cx="92" cy="48" r="13" fill="#fff6e8" stroke="#6b3f24" stroke-width="4"/>
    <circle cx="92" cy="72" r="13" fill="#fff6e8" stroke="#6b3f24" stroke-width="4"/>
    <rect x="34" y="54" width="52" height="12" rx="6" fill="#fff6e8"/>
  `);
}
function fishSvg() {
  return svg(`
    <ellipse cx="58" cy="60" rx="32" ry="18" fill="#4d96ff"/>
    <path d="M88 60 L112 42 L108 60 L112 78 Z" fill="#3a7bd5"/>
    <circle cx="42" cy="56" r="4" fill="#2a1a0a"/>
    <circle cx="41" cy="54.5" r="1.3" fill="#fff"/>
    <path d="M58 46 q8 0 8 0" stroke="#3a7bd5" stroke-width="3"/>
  `);
}
function breadSvg() {
  return svg(`
    <ellipse cx="60" cy="64" rx="38" ry="26" fill="#e8c39e"/>
    <ellipse cx="60" cy="60" rx="30" ry="18" fill="#f3d7a8"/>
    <path d="M42 56 q8 -8 0 2 M60 52 q8 -8 0 2 M76 56 q8 -8 0 2" fill="none" stroke="#d4a373" stroke-width="3" stroke-linecap="round"/>
  `);
}
function cornSvg() {
  return svg(`
    <ellipse cx="60" cy="64" rx="18" ry="40" fill="#ffd23f"/>
    <g fill="#ffe66d">
      <circle cx="52" cy="44" r="4"/><circle cx="68" cy="44" r="4"/>
      <circle cx="52" cy="58" r="4"/><circle cx="68" cy="58" r="4"/>
      <circle cx="52" cy="72" r="4"/><circle cx="68" cy="72" r="4"/>
      <circle cx="60" cy="50" r="4"/><circle cx="60" cy="64" r="4"/><circle cx="60" cy="78" r="4"/>
    </g>
    <path d="M48 28 Q60 8 72 28" fill="#3ea016"/>
    <path d="M40 86 Q28 70 44 60" fill="#5cc02a"/>
    <path d="M80 86 Q92 70 76 60" fill="#5cc02a"/>
  `);
}
function steakSvg() {
  return svg(`
    <ellipse cx="60" cy="62" rx="36" ry="28" fill="#c1121f"/>
    <ellipse cx="58" cy="62" rx="22" ry="16" fill="#ff8a94"/>
    <path d="M40 54 q10 8 0 16 M52 48 q10 10 0 20 M64 48 q10 10 0 20" fill="none" stroke="#e63946" stroke-width="3" stroke-linecap="round"/>
  `);
}
function peanutSvg() {
  return svg(`
    <ellipse cx="48" cy="72" rx="18" ry="22" fill="#e0a15a" transform="rotate(-20 48 72)"/>
    <ellipse cx="72" cy="50" rx="16" ry="20" fill="#e8c56b" transform="rotate(-20 72 50)"/>
    <g fill="#c9854a">
      <circle cx="44" cy="70" r="2.2"/><circle cx="52" cy="76" r="2.2"/>
      <circle cx="70" cy="48" r="2.2"/><circle cx="76" cy="54" r="2.2"/>
    </g>
  `);
}
function bananaSvg() {
  return svg(`
    <path d="M28 40 Q20 80 48 100 Q90 110 100 70 Q86 86 60 86 Q36 78 36 48 Z" fill="#ffd23f"/>
    <path d="M32 46 Q28 76 50 94" fill="none" stroke="#e8c56b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="30" cy="38" rx="8" ry="6" fill="#5cc02a"/>
  `);
}
function flySvg() {
  return svg(`
    <ellipse cx="44" cy="50" rx="16" ry="10" fill="#c8ecff" opacity="0.85"/>
    <ellipse cx="76" cy="50" rx="16" ry="10" fill="#c8ecff" opacity="0.85"/>
    <ellipse cx="60" cy="62" rx="14" ry="16" fill="#3a2a1a"/>
    <circle cx="54" cy="58" r="2.5" fill="#fff"/>
    <circle cx="66" cy="58" r="2.5" fill="#fff"/>
  `);
}
function barnSvg() {
  return svg(`
    <path d="M16 58 L60 18 L104 58 V104 H16 Z" fill="#e63946"/>
    <rect x="16" y="58" width="88" height="46" fill="#c1121f"/>
    <rect x="46" y="70" width="28" height="34" fill="#6b3f24"/>
    <path d="M46 70 L60 58 L74 70 Z" fill="#6b3f24"/>
    <rect x="24" y="68" width="14" height="12" fill="#fff0a8"/>
    <rect x="82" y="68" width="14" height="12" fill="#fff0a8"/>
  `);
}
function doghouseSvg() {
  return svg(`
    <path d="M18 64 L60 22 L102 64 V104 H18 Z" fill="#d4a373"/>
    <rect x="18" y="64" width="84" height="40" fill="#c9854a"/>
    <path d="M60 22 L108 64 H92 L60 36 Z" fill="#8a5a2b"/>
    <ellipse cx="60" cy="104" rx="18" ry="22" fill="#6b3f24"/>
  `);
}
function pondSvg() {
  return svg(`
    <ellipse cx="60" cy="70" rx="48" ry="28" fill="#4d96ff"/>
    <ellipse cx="60" cy="70" rx="36" ry="18" fill="#7ec8ff"/>
    <path d="M36 64 q10 6 20 0" fill="none" stroke="#c8ecff" stroke-width="3" stroke-linecap="round"/>
    <path d="M64 76 q8 5 16 0" fill="none" stroke="#c8ecff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="28" cy="86" rx="10" ry="6" fill="#5cc02a"/>
    <ellipse cx="92" cy="88" rx="12" ry="6" fill="#3ea016"/>
  `);
}
function caveSvg() {
  return svg(`
    <path d="M10 104 Q16 28 60 20 Q104 28 110 104 Z" fill="#8a8a9a"/>
    <path d="M28 104 Q32 50 60 44 Q88 50 92 104 Z" fill="#3a2a1a"/>
    <circle cx="30" cy="40" r="6" fill="#b0b0c0"/>
  `);
}
function coopSvg() {
  return svg(`
    <rect x="22" y="50" width="76" height="54" rx="4" fill="#f3d7a8"/>
    <path d="M18 54 L60 22 L102 54 Z" fill="#e63946"/>
    <rect x="48" y="70" width="24" height="34" fill="#8a5a2b"/>
    <rect x="30" y="62" width="14" height="10" fill="#7ec8ff"/>
    <rect x="76" y="62" width="14" height="10" fill="#7ec8ff"/>
  `);
}
function cushionSvg() {
  return svg(`
    <ellipse cx="60" cy="70" rx="46" ry="28" fill="#ff8fab"/>
    <ellipse cx="60" cy="66" rx="36" ry="20" fill="#ffb3c6"/>
    <circle cx="32" cy="56" r="6" fill="#ff85a1"/>
    <circle cx="88" cy="56" r="6" fill="#ff85a1"/>
  `);
}
function bushSvg() {
  return svg(`
    <circle cx="40" cy="70" r="28" fill="#3ea016"/>
    <circle cx="80" cy="70" r="28" fill="#3ea016"/>
    <circle cx="60" cy="48" r="30" fill="#5cc02a"/>
    <circle cx="60" cy="70" r="22" fill="#7bcb4d"/>
  `);
}
function handSvg() {
  return svg(`
    <path d="M52 108 V58 a8 8 0 0 1 16 0 v22
             M68 80 V46 a8 8 0 0 1 16 0 v30
             M84 82 V54 a8 8 0 0 1 16 0 v30
             M100 84 V62 a8 8 0 0 1 14 6 V108
             M52 80 C 28 80 28 108 48 108 H104 V108"
          fill="#ffd6a5" stroke="#c9854a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M52 58 V36 a8 8 0 0 1 16 0 v22" fill="#ffd6a5" stroke="#c9854a" stroke-width="4" stroke-linejoin="round"/>
  `);
}
function heartSvg() {
  return svg(`
    <path d="M60 100 C 20 70 16 40 36 28 C 48 20 60 30 60 42 C 60 30 72 20 84 28 C 104 40 100 70 60 100 Z" fill="#ff6b6b"/>
  `);
}
function balloonSvg(color) {
  const c = color || "#ff6b6b";
  return svg(`
    <ellipse cx="60" cy="48" rx="32" ry="40" fill="${c}"/>
    <ellipse cx="48" cy="36" rx="10" ry="14" fill="#fff" opacity="0.35"/>
    <path d="M60 88 L56 94 L64 94 Z" fill="${c}"/>
    <path d="M60 94 q8 10 0 20 q-8 10 0 18" fill="none" stroke="#6b3f24" stroke-width="3" stroke-linecap="round"/>
  `);
}

window.LeeleeArt.hay = haySvg;
window.LeeleeArt.bone = boneSvg;
window.LeeleeArt.fish = fishSvg;
window.LeeleeArt.bread = breadSvg;
window.LeeleeArt.corn = cornSvg;
window.LeeleeArt.steak = steakSvg;
window.LeeleeArt.peanut = peanutSvg;
window.LeeleeArt.banana = bananaSvg;
window.LeeleeArt.fly = flySvg;
window.LeeleeArt.barn = barnSvg;
window.LeeleeArt.doghouse = doghouseSvg;
window.LeeleeArt.pond = pondSvg;
window.LeeleeArt.cave = caveSvg;
window.LeeleeArt.coop = coopSvg;
window.LeeleeArt.cushion = cushionSvg;
window.LeeleeArt.bush = bushSvg;
window.LeeleeArt.hand = handSvg;
window.LeeleeArt.heart = heartSvg;
window.LeeleeArt.balloon = balloonSvg;
