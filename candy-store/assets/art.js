/* Illustrated candy art (inline SVG) used until real product photos are added.
   candyArt(kind, color) returns an <svg> string. Kinds: peppermint, lollipop, gummy, chocolate, sour, gift, wrapped, jar. */
(function () {
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt)).toString(16).padStart(2, "0");
    return "#" + c(n >> 16) + c((n >> 8) & 255) + c(n & 255);
  };
  const swirl = (cx, cy, r, col) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`;
    for (let i = 0; i < 8; i += 2) {
      const a1 = (i / 8) * Math.PI * 2, a2 = ((i + 1) / 8) * Math.PI * 2;
      s += `<path d="M${cx} ${cy} L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}Z" fill="${col}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${shade(col, -40)}" stroke-width="3"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="#fff"/>
      <ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.45}" rx="${r * 0.28}" ry="${r * 0.12}" fill="#fff" opacity=".6" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.45})"/>`;
  };
  const shadow = `<ellipse cx="100" cy="176" rx="58" ry="8" fill="#000" opacity=".08"/>`;
  const K = {
    peppermint: (c) => `${shadow}
      <path d="M52 100 L14 70 Q8 100 14 130Z" fill="${c}"/><path d="M148 100 L186 70 Q192 100 186 130Z" fill="${c}"/>
      <path d="M52 100 L14 70 Q22 100 14 130Z" fill="${shade(c, -35)}" opacity=".5"/><path d="M148 100 L186 70 Q178 100 186 130Z" fill="${shade(c, -35)}" opacity=".5"/>
      ${swirl(100, 100, 52, c)}`,
    wrapped: (c) => `${shadow}
      <path d="M58 100 L22 74 L30 100 L22 126Z" fill="${shade(c, 30)}"/><path d="M142 100 L178 74 L170 100 L178 126Z" fill="${shade(c, 30)}"/>
      <ellipse cx="100" cy="100" rx="48" ry="36" fill="${c}"/><ellipse cx="100" cy="108" rx="44" ry="26" fill="${shade(c, -30)}" opacity=".35"/>
      <ellipse cx="84" cy="86" rx="16" ry="7" fill="#fff" opacity=".55"/>`,
    lollipop: (c) => `${shadow}<rect x="96" y="110" width="8" height="66" rx="4" fill="#f3e9e9" stroke="#d9caca"/>
      ${swirl(100, 74, 50, c)}`,
    gummy: (c) => `${shadow}
      <g fill="${c}"><circle cx="78" cy="46" r="14"/><circle cx="122" cy="46" r="14"/><circle cx="100" cy="66" r="32"/>
      <ellipse cx="100" cy="124" rx="40" ry="44"/><circle cx="62" cy="104" r="14"/><circle cx="138" cy="104" r="14"/>
      <circle cx="74" cy="160" r="16"/><circle cx="126" cy="160" r="16"/></g>
      <ellipse cx="100" cy="132" rx="26" ry="28" fill="#fff" opacity=".18"/>
      <circle cx="89" cy="62" r="4" fill="${shade(c, -90)}"/><circle cx="111" cy="62" r="4" fill="${shade(c, -90)}"/>
      <ellipse cx="100" cy="74" rx="6" ry="4" fill="${shade(c, -90)}"/><ellipse cx="84" cy="50" rx="10" ry="5" fill="#fff" opacity=".45"/>`,
    chocolate: (c) => `${shadow}
      <g transform="rotate(-12 100 100)"><rect x="46" y="34" width="108" height="140" rx="10" fill="#6b3a24"/>
      ${[0, 1, 2].map((r) => [0, 1].map((k) => `<rect x="${56 + k * 48}" y="${44 + r * 36}" width="40" height="28" rx="4" fill="#8a4d31"/><rect x="${56 + k * 48}" y="${44 + r * 36}" width="40" height="6" rx="3" fill="#a8623f"/>`).join("")).join("")}
      <path d="M40 112 H160 V180 H40Z" fill="${c}"/><rect x="40" y="112" width="120" height="10" fill="${shade(c, -30)}"/>
      <text x="100" y="156" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="#fff">甘い</text></g>`,
    sour: (c) => `${shadow}
      <path d="M30 140 C50 80 80 160 100 100 S150 60 170 110" fill="none" stroke="${c}" stroke-width="26" stroke-linecap="round"/>
      <path d="M30 140 C50 80 80 160 100 100 S150 60 170 110" fill="none" stroke="#ffd93d" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 0" opacity=".9" transform="translate(0 -6)"/>
      ${Array.from({ length: 18 }, (_, i) => `<circle cx="${32 + i * 8}" cy="${92 + ((i * 37) % 50)}" r="2.2" fill="#fff" opacity=".9"/>`).join("")}`,
    gift: (c) => `${shadow}
      <rect x="40" y="82" width="120" height="92" rx="8" fill="${c}"/><rect x="34" y="66" width="132" height="28" rx="6" fill="${shade(c, 20)}"/>
      <rect x="92" y="66" width="16" height="108" fill="#fff"/><rect x="40" y="94" width="120" height="8" fill="${shade(c, -35)}" opacity=".35"/>
      <path d="M100 66 C80 30 52 44 70 62Z M100 66 C120 30 148 44 130 62Z" fill="#fff" stroke="${shade(c, -30)}" stroke-width="3"/>`,
    jar: (c) => `${shadow}
      <rect x="62" y="28" width="76" height="20" rx="6" fill="${c}"/>
      <path d="M58 52 H142 Q158 60 158 84 V160 Q158 176 142 176 H58 Q42 176 42 160 V84 Q42 60 58 52Z" fill="#e9f6ff" stroke="#bcd9ea" stroke-width="3"/>
      ${[["#ed1b24", 70, 150], ["#ffb300", 100, 156], ["#2bb39a", 130, 148], ["#e85d9a", 84, 126], ["#7a5cff", 116, 124], ["#ed1b24", 128, 104], ["#ffb300", 72, 102], ["#2bb39a", 100, 98]]
        .map(([col, x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${col}"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".5"/>`).join("")}
      <rect x="54" y="64" width="10" height="90" rx="5" fill="#fff" opacity=".7"/>`,
  };
  window.candyArt = (kind, color = "#ed1b24") =>
    `<svg viewBox="0 0 200 200" role="img" aria-hidden="true">${(K[kind] || K.wrapped)(color)}</svg>`;
})();
