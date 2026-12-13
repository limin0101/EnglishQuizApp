/**
 * ===================================================================
 * @file svg-assets.js
 * @description 動態與靜態 SVG 向量圖形庫 (已同步 Practice TEST 1 新卷 10 圖)
 * ===================================================================
 */

// 動態時鐘 SVG 生成器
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

// 地圖建築名稱：兩個字以上自動換行，並依方塊寬度自動縮小字體，避免超出方塊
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

// 動態街景地圖 SVG 生成器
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

// 靜態真題插圖 Practice 1 (對應 GRAM Test B Practice TEST 1 Q1~Q10)
window.p1SvgImages = {
  // Q1: 臥室床頭櫃上有檯燈，牆上掛三幅畫，床上有枕頭
  q1: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fefce8"/><rect x="35" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><circle cx="51" cy="41" r="8" fill="#facc15"/><rect x="77" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><polygon points="82,52 93,34 104,52" fill="#22c55e"/><rect x="119" y="25" width="32" height="32" fill="#ffffff" stroke="#475569" stroke-width="3"/><polygon points="135,31 138,39 146,39 140,44 142,52 135,47 128,52 130,44 124,39 132,39" fill="#f59e0b"/><rect x="35" y="95" width="145" height="65" fill="#92400e" rx="6"/><rect x="42" y="105" width="131" height="45" fill="#38bdf8" rx="4"/><rect x="48" y="96" width="42" height="20" fill="#ffffff" stroke="#cbd5e1" rx="6"/><rect x="198" y="112" width="60" height="48" fill="#b45309" rx="4"/><line x1="205" y1="136" x2="251" y2="136" stroke="#78350f" stroke-width="2"/><rect x="224" y="94" width="8" height="18" fill="#475569"/><polygon points="210,94 246,94 238,68 218,68" fill="#fbbf24" stroke="#d97706" stroke-width="2"/></svg>`,
  // Q2: 街景：SUPERMARKET 緊鄰 POST OFFICE，右側為 HOSPITAL
  q2: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#ecfdf5"/><rect x="12" y="62" width="84" height="90" fill="#0284c7" rx="6"/><text x="54" y="100" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">SUPER-</text><text x="54" y="115" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">MARKET</text><rect x="104" y="68" width="84" height="84" fill="#f59e0b" rx="6"/><text x="146" y="104" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">POST</text><text x="146" y="119" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">OFFICE</text><rect x="196" y="45" width="92" height="107" fill="#ef4444" rx="6"/><circle cx="242" cy="70" r="12" fill="#ffffff"/><rect x="239" y="63" width="6" height="14" fill="#ef4444"/><rect x="235" y="67" width="14" height="6" fill="#ef4444"/><text x="242" y="112" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">HOSPITAL</text><line x1="8" y1="162" x2="292" y2="162" stroke="#94a3b8" stroke-width="4"/></svg>`,
  // Q3: 三位小朋友在電影院捧著爆米花開懷大笑（看喜劇片）
  q3: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#1e293b"/><rect x="25" y="85" width="75" height="90" fill="#991b1b" rx="8"/><rect x="112" y="85" width="75" height="90" fill="#991b1b" rx="8"/><rect x="200" y="85" width="75" height="90" fill="#991b1b" rx="8"/><circle cx="62" cy="78" r="22" fill="#fed7aa"/><path d="M52,82 Q62,94 72,82" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="46" y="118" width="32" height="36" fill="#ef4444" rx="4"/><circle cx="56" cy="114" r="6" fill="#fef08a"/><circle cx="64" cy="112" r="7" fill="#fef08a"/><circle cx="71" cy="115" r="5" fill="#fef08a"/><circle cx="150" cy="76" r="22" fill="#fed7aa"/><path d="M140,80 Q150,92 160,80" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="138" y="116" width="24" height="36" fill="#38bdf8" rx="4"/><line x1="150" y1="100" x2="154" y2="116" stroke="#ffffff" stroke-width="3"/><circle cx="238" cy="78" r="22" fill="#fed7aa"/><path d="M228,82 Q238,94 248,82" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><rect x="222" y="118" width="32" height="36" fill="#ef4444" rx="4"/><circle cx="232" cy="114" r="6" fill="#fef08a"/><circle cx="240" cy="112" r="7" fill="#fef08a"/><circle cx="247" cy="115" r="5" fill="#fef08a"/></svg>`,
  // Q4: 餐廳室內牆上有紅色禁菸標誌
  q4: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><rect x="20" y="135" width="90" height="12" fill="#b45309" rx="3"/><rect x="190" y="135" width="90" height="12" fill="#b45309" rx="3"/><line x1="65" y1="147" x2="65" y2="180" stroke="#78350f" stroke-width="6"/><line x1="235" y1="147" x2="235" y2="180" stroke="#78350f" stroke-width="6"/><circle cx="150" cy="82" r="54" fill="#ffffff" stroke="#dc2626" stroke-width="10"/><line x1="112" y1="44" x2="188" y2="120" stroke="#dc2626" stroke-width="10"/><rect x="114" y="77" width="54" height="10" fill="#ffffff" stroke="#94a3b8"/><rect x="164" y="77" width="18" height="10" fill="#d97706"/></svg>`,
  // Q5: 男孩在浴室洗手台前刷牙
  q5: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#e0f2fe"/><rect x="220" y="55" width="34" height="52" fill="#38bdf8" rx="4"/><rect x="30" y="135" width="240" height="65" fill="#94a3b8" rx="8"/><ellipse cx="150" cy="142" rx="48" ry="15" fill="#e2e8f0"/><circle cx="140" cy="68" r="28" fill="#fed7aa"/><path d="M114,58 Q140,34 166,58" fill="#78350f"/><circle cx="132" cy="64" r="3" fill="#1e293b"/><circle cx="148" cy="64" r="3" fill="#1e293b"/><rect x="108" y="96" width="64" height="42" fill="#3b82f6" rx="10"/><rect x="142" y="74" width="40" height="6" fill="#0284c7" rx="3" transform="rotate(-10 142 74)"/><circle cx="136" cy="76" r="5" fill="#ffffff"/></svg>`,
  // Q6: 全家在餐桌前拿筷子吃麵條
  q6: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fffbeb"/><circle cx="75" cy="58" r="22" fill="#fed7aa"/><circle cx="150" cy="52" r="20" fill="#fed7aa"/><circle cx="225" cy="58" r="22" fill="#fed7aa"/><rect x="25" y="108" width="250" height="75" fill="#fde68a" rx="10"/><path d="M40,125 Q75,168 110,125 Z" fill="#dc2626"/><path d="M115,120 Q150,168 185,120 Z" fill="#ef4444"/><path d="M190,125 Q225,168 260,125 Z" fill="#dc2626"/><path d="M122,118 Q138,108 150,118 Q162,108 178,118" stroke="#facc15" stroke-width="5" fill="none"/><line x1="158" y1="86" x2="142" y2="118" stroke="#78350f" stroke-width="3"/><line x1="166" y1="86" x2="148" y2="118" stroke="#78350f" stroke-width="3"/></svg>`,
  // Q7: 公園草地上：男孩在畫畫，女孩在放風箏
  q7: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="125" fill="#bae6fd"/><rect y="125" width="300" height="75" fill="#86efac"/><polygon points="225,25 255,48 225,75 200,48" fill="#f43f5e"/><line x1="225" y1="75" x2="185" y2="122" stroke="#475569" stroke-width="2"/><circle cx="185" cy="108" r="14" fill="#fed7aa"/><rect x="175" y="122" width="20" height="34" fill="#ec4899" rx="5"/><circle cx="95" cy="102" r="16" fill="#fed7aa"/><rect x="78" y="118" width="34" height="36" fill="#0284c7" rx="6"/><rect x="52" y="142" width="44" height="28" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><circle cx="74" cy="156" r="6" fill="#facc15"/><line x1="100" y1="132" x2="82" y2="152" stroke="#fed7aa" stroke-width="4"/></svg>`,
  // Q8: 女孩坐在電腦前滿頭問號，螢幕出現錯誤警示
  q8: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><rect x="45" y="65" width="95" height="68" fill="#334155" rx="6"/><rect x="53" y="73" width="79" height="52" fill="#0284c7"/><rect x="75" y="133" width="35" height="10" fill="#475569"/><rect x="58" y="143" width="70" height="8" fill="#64748b" rx="3"/><text x="92" y="106" font-size="22" font-weight="bold" fill="#fef08a" text-anchor="middle">!</text><circle cx="205" cy="95" r="24" fill="#fed7aa"/><rect x="183" y="120" width="44" height="48" fill="#ec4899" rx="8"/><text x="172" y="55" font-size="22" font-weight="bold" fill="#dc2626">?</text><text x="202" y="45" font-size="26" font-weight="bold" fill="#dc2626">?</text><text x="234" y="58" font-size="22" font-weight="bold" fill="#dc2626">?</text></svg>`,
  // Q9: 臥室裡有床、衣架、收音機與一張沙發
  q9: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#eff6ff"/><rect x="20" y="88" width="95" height="68" fill="#38bdf8" rx="6"/><rect x="26" y="76" width="35" height="18" fill="#ffffff" stroke="#cbd5e1" rx="5"/><rect x="140" y="96" width="132" height="54" fill="#f59e0b" rx="10"/><rect x="148" y="70" width="116" height="36" fill="#d97706" rx="8"/><rect x="135" y="92" width="18" height="58" fill="#b45309" rx="6"/><rect x="259" y="92" width="18" height="58" fill="#b45309" rx="6"/><rect x="210" y="25" width="46" height="28" fill="#64748b" rx="4"/><circle cx="223" cy="39" r="6" fill="#cbd5e1"/><circle cx="243" cy="39" r="6" fill="#cbd5e1"/></svg>`,
  // Q10: 手錶指向 10 點 10 分 (ten past ten)
  q10: generateClockSvg(10, 10)
};

// 靜態真題插圖 Practice 2 (保留不動)
window.p2SvgImages = {
  q1: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#f8fafc"/><rect x="40" y="55" width="220" height="40" fill="#78350f" rx="6"/><rect x="40" y="95" width="220" height="80" fill="#38bdf8" rx="4"/><rect x="60" y="80" width="75" height="35" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="8"/><rect x="165" y="80" width="75" height="35" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" rx="8"/></svg>`,
  q2: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#f1f5f9"/><rect x="230" y="70" width="45" height="100" fill="#64748b" rx="4"/><circle cx="185" cy="85" r="14" fill="#fed7aa"/><rect x="175" y="100" width="20" height="50" fill="#3b82f6" rx="4"/><circle cx="130" cy="85" r="14" fill="#fed7aa"/><rect x="120" y="100" width="20" height="50" fill="#ef4444" rx="4"/><circle cx="75" cy="85" r="14" fill="#fed7aa"/><rect x="65" y="100" width="20" height="50" fill="#10b981" rx="4"/></svg>`,
  q3: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#ecfdf5"/><rect x="30" y="60" width="115" height="95" fill="#0284c7" rx="8"/><text x="87" y="100" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">SUPER-</text><text x="87" y="120" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">MARKET</text><rect x="155" y="60" width="115" height="95" fill="#f59e0b" rx="8"/><text x="212" y="100" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">POST</text><text x="212" y="120" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">OFFICE</text></svg>`,
  q4: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><rect x="60" y="55" width="90" height="65" fill="#334155" rx="4"/><rect x="68" y="63" width="74" height="49" fill="#0284c7"/><text x="105" y="96" font-size="28" font-weight="bold" fill="#ef4444" text-anchor="middle">?</text><circle cx="205" cy="85" r="22" fill="#fed7aa"/><line x1="190" y1="120" x2="190" y2="85" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/><rect x="185" y="115" width="40" height="45" fill="#ec4899" rx="6"/></svg>`,
  q5: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fdf4ff"/><circle cx="150" cy="95" r="42" fill="#fed7aa"/><path d="M128,82 Q136,76 144,82" stroke="#1e293b" stroke-width="3" fill="none"/><path d="M156,82 Q164,76 172,82" stroke="#1e293b" stroke-width="3" fill="none"/><ellipse cx="150" cy="112" rx="14" ry="18" fill="#991b1b"/></svg>`,
  q6: generateClockSvg(4, 45),
  q7: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#eff6ff"/><rect x="25" y="85" width="90" height="70" fill="#38bdf8" rx="4"/><rect x="140" y="95" width="130" height="50" fill="#f59e0b" rx="8"/><rect x="145" y="70" width="120" height="35" fill="#d97706" rx="6"/></svg>`,
  q8: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fef2f2"/><circle cx="150" cy="100" r="65" fill="#ffffff" stroke="#dc2626" stroke-width="12"/><line x1="104" y1="55" x2="196" y2="145" stroke="#dc2626" stroke-width="12"/><rect x="105" y="95" width="65" height="12" fill="#ffffff" stroke="#94a3b8"/><rect x="165" y="95" width="20" height="12" fill="#d97706"/></svg>`,
  q9: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fdf4ff"/><rect x="30" y="130" width="240" height="15" fill="#78350f" rx="3"/><rect x="130" y="110" width="60" height="30" fill="#ffffff" stroke="#cbd5e1" rx="2"/><circle cx="95" cy="75" r="24" fill="#fed7aa"/><rect x="70" y="100" width="50" height="40" fill="#0284c7" rx="8"/><line x1="105" y1="110" x2="145" y2="118" stroke="#fed7aa" stroke-width="5"/></svg>`,
  q10: `<svg viewBox="0 0 300 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="200" fill="#fffbeb"/><path d="M80,110 Q150,180 220,110 Z" fill="#dc2626"/><path d="M90,105 Q120,95 150,110 Q180,95 210,105" stroke="#facc15" stroke-width="5" fill="none"/><line x1="160" y1="50" x2="135" y2="105" stroke="#78350f" stroke-width="3"/><line x1="170" y1="50" x2="140" y2="105" stroke="#78350f" stroke-width="3"/></svg>`
};