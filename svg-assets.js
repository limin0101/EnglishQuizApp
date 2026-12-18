/**
 * ===================================================================
 * @file svg-assets.js
 * @description 動態與靜態 SVG 向量圖形庫 (聽力 P1 + 閱讀 P1 & P2)
 * ===================================================================
 */

function generateClockSvg(hour, minute) {
  const minuteAngle = minute * 6;
  const hourAngle = (hour % 12) * 30 + (minute / 60) * 30;
  const mRad = ((minuteAngle - 90) * Math.PI) / 180;
  const hRad = ((hourAngle - 90) * Math.PI) / 180;
  const mx = 150 + 60 * Math.cos(mRad);
  const my = 100 + 60 * Math.sin(mRad);
  const hx = 150 + 40 * Math.cos(hRad);
  const hy = 100 + 40 * Math.sin(hRad);

  return `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#f8fafc"/>
    <circle cx="150" cy="100" r="75" fill="#ffffff" stroke="#3b82f6" stroke-width="6"/>
    <text x="150" y="42" font-size="14" font-weight="bold" text-anchor="middle" fill="#334155">12</text>
    <text x="212" y="105" font-size="14" font-weight="bold" text-anchor="middle" fill="#334155">3</text>
    <text x="150" y="166" font-size="14" font-weight="bold" text-anchor="middle" fill="#334155">6</text>
    <text x="88" y="105" font-size="14" font-weight="bold" text-anchor="middle" fill="#334155">9</text>
    <line x1="150" y1="100" x2="${mx}" y2="${my}" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
    <line x1="150" y1="100" x2="${hx}" y2="${hy}" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="150" cy="100" r="7" fill="#1e293b"/>
  </svg>`;
}

function mapLabelSvg(name, cx, boxWidth) {
  const lines = name === "SUPERMARKET" ? ["SUPER-", "MARKET"] : name.split(" ");
  const longest = Math.max(...lines.map(w => w.length));
  const fontSize = Math.min(12, Math.floor((boxWidth - 10) / (longest * 0.68)));
  const lineGap = fontSize + 3;
  const firstY = 107 - ((lines.length - 1) * lineGap) / 2 + fontSize / 3;
  return lines.map((w, idx) =>
    `<text x="${cx}" y="${firstY + idx * lineGap}" font-size="${fontSize}" font-weight="bold" fill="#ffffff" text-anchor="middle">${w}</text>`
  ).join("");
}

function generateMapSvg(centerPlace, leftPlace, rightPlace) {
  return `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#ecfdf5"/>
    <rect x="15" y="65" width="80" height="85" fill="#94a3b8" rx="6"/>
    ${mapLabelSvg(leftPlace, 55, 80)}
    <rect x="105" y="65" width="90" height="85" fill="#0284c7" rx="6"/>
    ${mapLabelSvg(centerPlace, 150, 90)}
    <rect x="205" y="65" width="80" height="85" fill="#f59e0b" rx="6"/>
    ${mapLabelSvg(rightPlace, 245, 80)}
    <line x1="10" y1="165" x2="290" y2="165" stroke="#cbd5e1" stroke-width="4"/>
    <text x="150" y="42" font-size="13" font-weight="bold" fill="#0f766e" text-anchor="middle">STREET MAP VIEW</text>
  </svg>`;
}

window.p1SvgImages = {
  q1: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fefce8"/><rect x="35" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><circle cx="51" cy="41" r="8" fill="#facc15"/><rect x="77" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><polygon points="82,52 93,34 104,52" fill="#22c55e"/><rect x="119" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><polygon points="135,31 138,39 146,39 140,44 142,52 135,47 128,52 130,44 124,39 132,39" fill="#f59e0b"/><rect x="35" y="95" width="145" height="65" fill="#92400e" rx="6"/><rect x="42" y="105" width="131" height="45" fill="#38bdf8" rx="4"/><rect x="48" y="96" width="42" height="20" fill="#ffffff" stroke="#cbd5e1" rx="6"/><rect x="198" y="112" width="60" height="48" fill="#b45309" rx="4"/><line x1="205" y1="136" x2="251" y2="136" stroke="#78350f" stroke-width="2"/><rect x="224" y="94" width="8" height="18" fill="#475569"/><polygon points="210,94 246,94 238,68 218,68" fill="#fbbf24" stroke="#d97706" stroke-width="2"/></svg>`,
  q2: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#ecfdf5"/><rect x="12" y="62" width="84" height="90" fill="#0284c7" rx="6"/><text x="54" y="100" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">SUPER-</text><text x="54" y="115" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">MARKET</text><rect x="104" y="68" width="84" height="84" fill="#f59e0b" rx="6"/><text x="146" y="104" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">POST</text><text x="146" y="119" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">OFFICE</text><rect x="196" y="45" width="92" height="107" fill="#ef4444" rx="6"/><circle cx="242" cy="70" r="12" fill="#ffffff"/><rect x="239" y="63" width="6" height="14" fill="#ef4444"/><rect x="235" y="67" width="14" height="6" fill="#ef4444"/><text x="242" y="112" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">HOSPITAL</text><line x1="8" y1="162" x2="292" y2="162" stroke="#94a3b8" stroke-width="4"/></svg>`,
  q3: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1e293b"/><rect x="25" y="85" width="75" height="90" fill="#991b1b" rx="8"/><rect x="112" y="85" width="75" height="90" fill="#991b1b" rx="8"/><rect x="200" y="85" width="75" height="90" fill="#991b1b" rx="8"/><circle cx="62" cy="78" r="22" fill="#fed7aa"/><path d="M51,73 Q55,68 59,73" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M65,73 Q69,68 73,73" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M52,82 Q62,94 72,82" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="46" y="118" width="32" height="36" fill="#ef4444" rx="4"/><circle cx="56" cy="114" r="6" fill="#fef08a"/><circle cx="64" cy="112" r="7" fill="#fef08a"/><circle cx="71" cy="115" r="5" fill="#fef08a"/><circle cx="150" cy="76" r="22" fill="#fed7aa"/><path d="M139,71 Q143,66 147,71" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M153,71 Q157,66 161,71" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M140,80 Q150,92 160,80" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="138" y="116" width="24" height="36" fill="#38bdf8" rx="4"/><line x1="150" y1="100" x2="154" y2="116" stroke="#ffffff" stroke-width="3"/><circle cx="238" cy="78" r="22" fill="#fed7aa"/><path d="M227,73 Q231,68 235,73" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M241,73 Q245,68 249,73" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M228,82 Q238,94 248,82" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="222" y="118" width="32" height="36" fill="#ef4444" rx="4"/><circle cx="232" cy="114" r="6" fill="#fef08a"/><circle cx="240" cy="112" r="7" fill="#fef08a"/><circle cx="247" cy="115" r="5" fill="#fef08a"/></svg>`,
  q4: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><rect x="14" y="122" width="10" height="58" fill="#92400e" rx="2"/><rect x="14" y="150" width="22" height="8" fill="#92400e" rx="2"/><rect x="106" y="122" width="10" height="58" fill="#92400e" rx="2"/><rect x="94" y="150" width="22" height="8" fill="#92400e" rx="2"/><rect x="28" y="140" width="74" height="10" fill="#b45309" rx="3"/><line x1="65" y1="150" x2="65" y2="180" stroke="#78350f" stroke-width="6"/><ellipse cx="65" cy="137" rx="16" ry="4" fill="#ffffff" stroke="#cbd5e1"/><rect x="184" y="122" width="10" height="58" fill="#92400e" rx="2"/><rect x="184" y="150" width="22" height="8" fill="#92400e" rx="2"/><rect x="276" y="122" width="10" height="58" fill="#92400e" rx="2"/><rect x="264" y="150" width="22" height="8" fill="#92400e" rx="2"/><rect x="198" y="140" width="74" height="10" fill="#b45309" rx="3"/><line x1="235" y1="150" x2="235" y2="180" stroke="#78350f" stroke-width="6"/><ellipse cx="235" cy="137" rx="16" ry="4" fill="#ffffff" stroke="#cbd5e1"/><circle cx="150" cy="76" r="50" fill="#ffffff" stroke="#dc2626" stroke-width="10"/><line x1="115" y1="41" x2="185" y2="111" stroke="#dc2626" stroke-width="10"/><rect x="116" y="71" width="50" height="10" fill="#ffffff" stroke="#94a3b8"/><rect x="162" y="71" width="18" height="10" fill="#d97706"/></svg>`,
  q5: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#e0f2fe"/><rect x="220" y="55" width="34" height="52" fill="#38bdf8" rx="4"/><rect x="30" y="135" width="240" height="65" fill="#94a3b8" rx="8"/><ellipse cx="150" cy="142" rx="48" ry="15" fill="#e2e8f0"/><circle cx="140" cy="68" r="28" fill="#fed7aa"/><path d="M114,58 Q140,34 166,58" fill="#78350f"/><circle cx="132" cy="64" r="3" fill="#1e293b"/><circle cx="148" cy="64" r="3" fill="#1e293b"/><rect x="108" y="96" width="64" height="42" fill="#3b82f6" rx="10"/><rect x="142" y="74" width="40" height="6" fill="#0284c7" rx="3" transform="rotate(-10 142 74)"/><circle cx="136" cy="76" r="5" fill="#ffffff"/></svg>`,
  q6: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fffbeb"/><circle cx="75" cy="58" r="22" fill="#fed7aa"/><circle cx="150" cy="52" r="20" fill="#fed7aa"/><circle cx="225" cy="58" r="22" fill="#fed7aa"/><rect x="25" y="108" width="250" height="75" fill="#fde68a" rx="10"/><path d="M40,125 Q75,168 110,125 Z" fill="#dc2626"/><path d="M115,120 Q150,168 185,120 Z" fill="#ef4444"/><path d="M190,125 Q225,168 260,125 Z" fill="#dc2626"/><path d="M48,122 Q62,114 75,122 Q88,114 102,122" stroke="#facc15" stroke-width="4" fill="none"/><path d="M122,118 Q138,108 150,118 Q162,108 178,118" stroke="#facc15" stroke-width="5" fill="none"/><path d="M198,122 Q212,114 225,122 Q238,114 252,122" stroke="#facc15" stroke-width="4" fill="none"/><line x1="158" y1="86" x2="142" y2="118" stroke="#78350f" stroke-width="3"/><line x1="166" y1="86" x2="148" y2="118" stroke="#78350f" stroke-width="3"/></svg>`,
  q7: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="125" fill="#bae6fd"/><rect y="125" width="300" height="75" fill="#86efac"/><polygon points="225,25 255,48 225,75 200,48" fill="#f43f5e"/><line x1="225" y1="75" x2="185" y2="122" stroke="#475569" stroke-width="2"/><circle cx="185" cy="108" r="14" fill="#fed7aa"/><rect x="175" y="122" width="20" height="34" fill="#ec4899" rx="5"/><circle cx="95" cy="102" r="16" fill="#fed7aa"/><rect x="78" y="118" width="34" height="36" fill="#0284c7" rx="6"/><rect x="52" y="142" width="44" height="28" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><circle cx="74" cy="156" r="6" fill="#facc15"/><line x1="100" y1="132" x2="82" y2="152" stroke="#fed7aa" stroke-width="4"/></svg>`,
  q8: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><rect x="45" y="65" width="95" height="68" fill="#334155" rx="6"/><rect x="53" y="73" width="79" height="52" fill="#0284c7"/><rect x="75" y="133" width="35" height="10" fill="#475569"/><rect x="58" y="143" width="70" height="8" fill="#64748b" rx="3"/><text x="92" y="106" font-size="22" font-weight="bold" fill="#fef08a" text-anchor="middle">!</text><circle cx="205" cy="95" r="24" fill="#fed7aa"/><circle cx="196" cy="92" r="3" fill="#1e293b"/><circle cx="212" cy="92" r="3" fill="#1e293b"/><path d="M198,106 Q204,102 210,106" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="183" y="120" width="44" height="48" fill="#ec4899" rx="8"/><text x="172" y="55" font-size="22" font-weight="bold" fill="#dc2626">?</text><text x="202" y="45" font-size="26" font-weight="bold" fill="#dc2626">?</text><text x="234" y="58" font-size="22" font-weight="bold" fill="#dc2626">?</text></svg>`,
  q9: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#eff6ff"/><rect x="20" y="88" width="95" height="68" fill="#38bdf8" rx="6"/><rect x="26" y="76" width="35" height="18" fill="#ffffff" stroke="#cbd5e1" rx="5"/><rect x="140" y="96" width="132" height="54" fill="#f59e0b" rx="10"/><rect x="148" y="70" width="116" height="36" fill="#d97706" rx="8"/><rect x="135" y="92" width="18" height="58" fill="#b45309" rx="6"/><rect x="259" y="92" width="18" height="58" fill="#b45309" rx="6"/><rect x="195" y="53" width="76" height="6" fill="#78350f" rx="2"/><rect x="210" y="25" width="46" height="28" fill="#64748b" rx="4"/><circle cx="223" cy="39" r="6" fill="#cbd5e1"/><circle cx="243" cy="39" r="6" fill="#cbd5e1"/></svg>`,
  q10: generateClockSvg(10, 10)
};

window.readingSvgImages = {
  q91_94: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0f172a"/>
    <rect x="75" y="6" width="150" height="188" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="4"/>
    <text x="150" y="23" font-size="11" font-weight="bold" fill="#f8fafc" text-anchor="middle" letter-spacing="2">JOHN SMITH</text>
    <rect x="85" y="45" width="18" height="105" fill="#334155"/>
    <rect x="108" y="32" width="14" height="118" fill="#475569"/>
    <rect x="178" y="36" width="16" height="114" fill="#475569"/>
    <rect x="198" y="50" width="17" height="100" fill="#334155"/>
    <line x1="150" y1="28" x2="115" y2="150" stroke="#38bdf8" stroke-width="1.5" opacity="0.45"/>
    <line x1="150" y1="28" x2="185" y2="150" stroke="#38bdf8" stroke-width="1.5" opacity="0.45"/>
    <ellipse cx="112" cy="68" rx="14" ry="5" fill="#38bdf8"/>
    <ellipse cx="188" cy="78" rx="14" ry="5" fill="#f59e0b"/>
    <circle cx="150" cy="84" r="10" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
    <polygon points="136,142 142,95 158,95 164,142" fill="#020617"/>
    <circle cx="150" cy="108" r="3" fill="#fef08a"/>
    <text x="150" y="162" font-size="8.5" font-weight="bold" fill="#facc15" text-anchor="middle">IN THEATER JANUARY 9th</text>
    <text x="150" y="185" font-size="22" font-weight="bold" fill="#e2e8f0" text-anchor="middle" letter-spacing="3">ROIEP</text>
  </svg>`,

  q95_97: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#f1f5f9"/>
    <rect x="20" y="140" width="260" height="60" fill="#cbd5e1"/>
    <rect x="40" y="55" width="120" height="95" fill="#78350f" rx="6"/>
    <rect x="46" y="75" width="108" height="70" fill="#38bdf8" rx="4"/>
    <rect x="65" y="65" width="68" height="22" fill="#ffffff" stroke="#94a3b8" stroke-width="2" rx="6"/>
    <rect x="190" y="112" width="56" height="8" fill="#92400e" rx="3"/>
    <line x1="218" y1="120" x2="218" y2="152" stroke="#78350f" stroke-width="5"/>
    <line x1="202" y1="152" x2="234" y2="152" stroke="#78350f" stroke-width="4"/>
    <rect x="214" y="96" width="8" height="16" fill="#475569"/>
    <polygon points="198,96 238,96 230,72 206,72" fill="#facc15" stroke="#d97706" stroke-width="2"/>
    <circle cx="165" cy="166" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
    <polygon points="165,158 171,163 169,170 161,170 159,163" fill="#1e293b"/>
    <rect x="245" y="138" width="38" height="28" fill="#d97706" rx="3"/>
  </svg>`,

  q98_100: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#f8fafc"/>
    <rect x="8" y="14" width="66" height="172" fill="#ffffff" stroke="#334155" stroke-width="2" rx="4"/>
    <circle cx="41" cy="48" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="41" y="53" font-size="11" font-weight="bold" fill="#15803d" text-anchor="middle">DRY</text>
    <text x="41" y="96" font-size="9.5" font-weight="bold" fill="#15803d" text-anchor="middle">"Do" dry</text>
    <text x="41" y="110" font-size="9.5" font-weight="bold" fill="#15803d" text-anchor="middle">your</text>
    <text x="41" y="124" font-size="9.5" font-weight="bold" fill="#15803d" text-anchor="middle">hands</text>
    <rect x="80" y="14" width="66" height="172" fill="#ffffff" stroke="#334155" stroke-width="2" rx="4"/>
    <circle cx="113" cy="48" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="113" y="53" font-size="10" font-weight="bold" fill="#15803d" text-anchor="middle">FLUSH</text>
    <text x="113" y="96" font-size="9" font-weight="bold" fill="#15803d" text-anchor="middle">"Do" flush</text>
    <text x="113" y="110" font-size="9" font-weight="bold" fill="#15803d" text-anchor="middle">the toilet</text>
    <text x="113" y="124" font-size="9" font-weight="bold" fill="#15803d" text-anchor="middle">after use</text>
    <rect x="152" y="14" width="66" height="172" fill="#ffffff" stroke="#334155" stroke-width="2" rx="4"/>
    <circle cx="185" cy="48" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="174" y1="37" x2="196" y2="59" stroke="#dc2626" stroke-width="2.5"/>
    <text x="185" y="96" font-size="9" font-weight="bold" fill="#b91c1c" text-anchor="middle">"Don't" stand</text>
    <text x="185" y="110" font-size="9" font-weight="bold" fill="#b91c1c" text-anchor="middle">on the</text>
    <text x="185" y="124" font-size="9" font-weight="bold" fill="#b91c1c" text-anchor="middle">toilet</text>
    <rect x="224" y="14" width="68" height="172" fill="#ffffff" stroke="#334155" stroke-width="2" rx="4"/>
    <circle cx="258" cy="48" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="247" y1="37" x2="269" y2="59" stroke="#dc2626" stroke-width="2.5"/>
    <text x="258" y="96" font-size="8.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">"Don't" leave</text>
    <text x="258" y="110" font-size="8.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">the water</text>
    <text x="258" y="124" font-size="8.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">running</text>
  </svg>`
};

window.reading2SvgImages = {
  q91_93: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#cbd5e1"/>
    <rect x="0" y="54" width="300" height="16" fill="#64748b"/>
    <rect x="0" y="124" width="300" height="16" fill="#64748b"/>
    <rect x="92" y="0" width="12" height="200" fill="#64748b"/>
    <rect x="196" y="0" width="12" height="200" fill="#64748b"/>
    <text x="150" y="65" font-size="8" font-weight="bold" fill="#ffffff" text-anchor="middle">Green Street</text>
    <text x="46" y="135" font-size="7.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Main Street</text>
    <text x="254" y="135" font-size="7.5" font-weight="bold" fill="#ffffff" text-anchor="middle">King Street</text>
    <rect x="8" y="8" width="80" height="42" fill="#22c55e" rx="4"/>
    <text x="48" y="33" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">PARK</text>
    <rect x="108" y="8" width="84" height="42" fill="#0284c7" rx="4"/>
    <text x="150" y="33" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">SCHOOL</text>
    <rect x="212" y="8" width="80" height="42" fill="#f59e0b" rx="4"/>
    <text x="252" y="33" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">LIBRARY</text>
    <rect x="8" y="74" width="80" height="46" fill="#475569" rx="4"/>
    <text x="48" y="101" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">BANK</text>
    <rect x="108" y="74" width="84" height="46" fill="#ef4444" rx="4"/>
    <text x="150" y="101" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">HOSPITAL</text>
    <rect x="212" y="74" width="80" height="46" fill="#d97706" rx="4"/>
    <text x="252" y="101" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">BAKERY</text>
    <rect x="8" y="144" width="80" height="48" fill="#6366f1" rx="4"/>
    <text x="48" y="172" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">HOTEL</text>
    <rect x="108" y="144" width="84" height="48" fill="#0ea5e9" rx="4"/>
    <text x="150" y="166" font-size="9" font-weight="bold" fill="#ffffff" text-anchor="middle">SUPER-</text>
    <text x="150" y="179" font-size="9" font-weight="bold" fill="#ffffff" text-anchor="middle">MARKET</text>
    <rect x="212" y="144" width="80" height="48" fill="#a855f7" rx="4"/>
    <text x="252" y="172" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">CAFE</text>
  </svg>`,

  q94_96: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="105" fill="#bae6fd"/>
    <rect y="105" width="300" height="95" fill="#86efac"/>
    <circle cx="272" cy="24" r="14" fill="#facc15"/>
    <rect x="18" y="96" width="64" height="14" fill="#92400e" rx="2"/>
    <rect x="22" y="110" width="56" height="8" fill="#78350f"/>
    <circle cx="48" cy="78" r="10" fill="#fed7aa"/>
    <rect x="40" y="88" width="16" height="22" fill="#ec4899" rx="3"/>
    <rect x="38" y="92" width="14" height="9" fill="#ffffff" stroke="#334155"/>
    <rect x="34" y="54" width="28" height="13" fill="#ffffff" rx="3" stroke="#64748b"/>
    <text x="48" y="64" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Lily</text>
    <circle cx="116" cy="94" r="9" fill="none" stroke="#334155" stroke-width="2"/>
    <circle cx="144" cy="94" r="9" fill="none" stroke="#334155" stroke-width="2"/>
    <line x1="116" y1="94" x2="132" y2="82" stroke="#334155" stroke-width="2"/>
    <line x1="132" y1="82" x2="144" y2="94" stroke="#334155" stroke-width="2"/>
    <circle cx="130" cy="64" r="9" fill="#fed7aa"/>
    <rect x="122" y="73" width="14" height="16" fill="#0284c7" rx="3"/>
    <rect x="115" y="40" width="30" height="13" fill="#ffffff" rx="3" stroke="#64748b"/>
    <text x="130" y="50" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Tom</text>
    <rect x="208" y="72" width="22" height="72" fill="#78350f"/>
    <circle cx="218" cy="52" r="36" fill="#16a34a"/>
    <circle cx="218" cy="48" r="9" fill="#fed7aa"/>
    <rect x="210" y="57" width="16" height="15" fill="#f59e0b" rx="3"/>
    <rect x="202" y="24" width="32" height="12" fill="#ffffff" rx="3" stroke="#64748b"/>
    <text x="218" y="33" font-size="7.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Mike</text>
    <circle cx="236" cy="96" r="8" fill="#fed7aa"/>
    <rect x="230" y="104" width="10" height="18" fill="#a855f7" rx="2"/>
    <rect x="242" y="88" width="32" height="13" fill="#ffffff" rx="3" stroke="#64748b"/>
    <text x="258" y="98" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Lucy</text>
    <circle cx="48" cy="146" r="10" fill="#fed7aa"/>
    <rect x="38" y="156" width="20" height="24" fill="#3b82f6" rx="4"/>
    <text x="48" y="132" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Derek</text>
    <circle cx="132" cy="138" r="9" fill="#fed7aa"/>
    <rect x="124" y="147" width="16" height="22" fill="#f97316" rx="3"/>
    <text x="132" y="124" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">Ben</text>
    <ellipse cx="242" cy="176" rx="48" ry="18" fill="#38bdf8"/>
    <circle cx="230" cy="170" r="6" fill="#ffffff"/>
    <circle cx="256" cy="178" r="6" fill="#ffffff"/>
  </svg>`,

  q97_100: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#1e293b"/>
    <text x="150" y="18" font-size="11" font-weight="bold" fill="#facc15" text-anchor="middle">HAPPY KIDS CINEMA - MOVIE SCHEDULE</text>
    <rect x="6" y="26" width="288" height="148" fill="#ffffff" rx="3"/>
    <rect x="6" y="26" width="288" height="20" fill="#334155"/>
    <text x="39" y="39" font-size="7" font-weight="bold" fill="#f8fafc" text-anchor="middle">MOVIE</text>
    <text x="89" y="39" font-size="6.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">MON</text>
    <text x="124" y="39" font-size="6.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">TUE</text>
    <text x="159" y="39" font-size="6.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">WED</text>
    <text x="194" y="39" font-size="6.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">THU</text>
    <text x="229" y="39" font-size="6.5" font-weight="bold" fill="#f8fafc" text-anchor="middle">FRI</text>
    <text x="269" y="39" font-size="6.5" font-weight="bold" fill="#facc15" text-anchor="middle">WKND</text>
    <line x1="6" y1="71" x2="294" y2="71" stroke="#cbd5e1"/>
    <line x1="6" y1="96" x2="294" y2="96" stroke="#cbd5e1"/>
    <line x1="6" y1="121" x2="294" y2="121" stroke="#cbd5e1"/>
    <line x1="6" y1="146" x2="294" y2="146" stroke="#cbd5e1"/>
    <text x="39" y="57" font-size="6.2" font-weight="bold" fill="#0f172a" text-anchor="middle">Space Adventure</text>
    <text x="89" y="56" font-size="6" fill="#0f172a" text-anchor="middle">10:00 AM</text><text x="89" y="65" font-size="6" fill="#0f172a" text-anchor="middle">2:00 PM</text>
    <text x="124" y="60" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="159" y="56" font-size="6" fill="#0f172a" text-anchor="middle">10:00 AM</text><text x="159" y="65" font-size="6" fill="#0f172a" text-anchor="middle">2:00 PM</text>
    <text x="194" y="60" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="229" y="56" font-size="6" fill="#0f172a" text-anchor="middle">10:00 AM</text><text x="229" y="65" font-size="6" fill="#0f172a" text-anchor="middle">2:00 PM</text>
    <text x="269" y="54" font-size="5.5" fill="#0f172a" text-anchor="middle">10:00 AM</text><text x="269" y="61" font-size="5.5" fill="#0f172a" text-anchor="middle">1:00 PM</text><text x="269" y="68" font-size="5.5" fill="#0f172a" text-anchor="middle">4:00 PM</text>
    <text x="39" y="85" font-size="6.2" font-weight="bold" fill="#0f172a" text-anchor="middle">The Lion Kingdom</text>
    <text x="89" y="85" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="124" y="81" font-size="6" fill="#0f172a" text-anchor="middle">11:30 AM</text><text x="124" y="90" font-size="6" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="159" y="85" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="194" y="81" font-size="6" fill="#0f172a" text-anchor="middle">11:30 AM</text><text x="194" y="90" font-size="6" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="229" y="85" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="269" y="79" font-size="5.5" fill="#0f172a" text-anchor="middle">11:30 AM</text><text x="269" y="86" font-size="5.5" fill="#0f172a" text-anchor="middle">2:30 PM</text><text x="269" y="93" font-size="5.5" fill="#0f172a" text-anchor="middle">5:30 PM</text>
    <text x="39" y="110" font-size="6.2" font-weight="bold" fill="#0284c7" text-anchor="middle">Fairy Tale Friends</text>
    <text x="89" y="110" font-size="6" font-weight="bold" fill="#0284c7" text-anchor="middle">1:30 PM</text>
    <text x="124" y="110" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="159" y="110" font-size="6" fill="#0f172a" text-anchor="middle">1:30 PM</text>
    <text x="194" y="110" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="229" y="110" font-size="6" fill="#0f172a" text-anchor="middle">1:30 PM</text>
    <text x="269" y="106" font-size="5.8" fill="#0f172a" text-anchor="middle">12:30 PM</text><text x="269" y="115" font-size="5.8" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="39" y="135" font-size="6.2" font-weight="bold" fill="#b45309" text-anchor="middle">Pirate Island</text>
    <text x="89" y="135" font-size="6" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="124" y="135" font-size="6" fill="#0f172a" text-anchor="middle">1:30 PM</text>
    <text x="159" y="135" font-size="6" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="194" y="135" font-size="6" fill="#0f172a" text-anchor="middle">1:30 PM</text>
    <text x="229" y="135" font-size="6" fill="#0f172a" text-anchor="middle">3:30 PM</text>
    <text x="269" y="129" font-size="5.5" font-weight="bold" fill="#b45309" text-anchor="middle">11:00 AM</text><text x="269" y="136" font-size="5.5" font-weight="bold" fill="#b45309" text-anchor="middle">2:00 PM</text><text x="269" y="143" font-size="5.5" font-weight="bold" fill="#b45309" text-anchor="middle">5:00 PM</text>
    <text x="39" y="161" font-size="6.2" font-weight="bold" fill="#15803d" text-anchor="middle">Robot Rescue</text>
    <text x="89" y="161" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="124" y="157" font-size="6" font-weight="bold" fill="#15803d" text-anchor="middle">10:00 AM</text><text x="124" y="166" font-size="6" font-weight="bold" fill="#15803d" text-anchor="middle">2:00 PM</text>
    <text x="159" y="161" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="194" y="157" font-size="6" font-weight="bold" fill="#15803d" text-anchor="middle">10:00 AM</text><text x="194" y="166" font-size="6" font-weight="bold" fill="#15803d" text-anchor="middle">2:00 PM</text>
    <text x="229" y="161" font-size="7" fill="#64748b" text-anchor="middle">-</text>
    <text x="269" y="155" font-size="5.5" fill="#0f172a" text-anchor="middle">10:30 AM</text><text x="269" y="162" font-size="5.5" fill="#0f172a" text-anchor="middle">1:30 PM</text><text x="269" y="169" font-size="5.5" fill="#0f172a" text-anchor="middle">4:30 PM</text>
    <text x="150" y="189" font-size="6.5" fill="#e2e8f0" text-anchor="middle">Tickets at the counter • Arrive 10 mins before movie starts</text>
  </svg>`
};
