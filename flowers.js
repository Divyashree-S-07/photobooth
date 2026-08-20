// Hand-drawn-style flower illustrations in the blush/lavender palette.
// Each is a small flat SVG, exported as a ready-to-use data URL.

const FLOWER_SVGS = {

  daisy: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      ${[0,45,90,135,180,225,270,315].map(a=>`
        <ellipse transform="rotate(${a}) translate(0,-16)" rx="7.5" ry="15"
          fill="#FFFFFF" stroke="#F0C3D0" stroke-width="1.4"/>
      `).join('')}
      <circle r="10" fill="#F6C667" stroke="#E0A94F" stroke-width="1.4"/>
      <circle cx="-3" cy="-2" r="1.4" fill="#E0A94F" opacity=".6"/>
      <circle cx="3" cy="1" r="1.2" fill="#E0A94F" opacity=".6"/>
      <circle cx="0" cy="4" r="1.3" fill="#E0A94F" opacity=".6"/>
    </g>
  </svg>`,

  blossom: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      ${[0,72,144,216,288].map(a=>`
        <path transform="rotate(${a})" d="M0,-4 C7,-10 9,-20 0,-24 C-9,-20 -7,-10 0,-4 Z"
          fill="#FFC7D6" stroke="#E79DB4" stroke-width="1"/>
        <path transform="rotate(${a})" d="M0,-16 L-1.6,-13 L1.6,-13 Z" fill="#FFC7D6"/>
      `).join('')}
      <circle r="5" fill="#F6C667"/>
      <circle cx="-1" cy="-1" r="1" fill="#B85A75"/>
      <circle cx="1.5" cy="0.5" r="1" fill="#B85A75"/>
      <circle cx="0" cy="2" r="1" fill="#B85A75"/>
    </g>
  </svg>`,

  rose: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,34)">
      <circle r="17" fill="#E7899E"/>
      <circle r="13.5" fill="#EFA1B4"/>
      <path d="M -13,-2 C -8,-11 8,-11 13,-2 C 8,-6 -8,-6 -13,-2 Z" fill="#F6B9C8"/>
      <circle r="10" fill="#F3ADC0"/>
      <path d="M -9,0 C -5,-7 5,-7 9,0 C 5,-3 -5,-3 -9,0 Z" fill="#FBD1DD"/>
      <circle r="5.5" fill="#FBD1DD"/>
      <path d="M -8,16 C -10,22 -4,26 0,20 C 4,26 10,22 8,16 C 5,20 -5,20 -8,16 Z" fill="#8FAE84"/>
    </g>
  </svg>`,

  tulip: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,30)">
      <path d="M0,26 C0,10 0,10 0,2" stroke="#8FAE84" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M0,16 C6,14 10,20 6,24 C3,20 1,18 0,16 Z" fill="#8FAE84"/>
      <path d="M-11,2 C-11,-9 -6,-17 0,-21 C-3,-13 -3,-5 -3,2 Z" fill="#D6607D"/>
      <path d="M11,2 C11,-9 6,-17 0,-21 C3,-13 3,-5 3,2 Z" fill="#D6607D"/>
      <path d="M-5,2 C-5,-11 -2,-19 0,-22 C2,-19 5,-11 5,2 Z" fill="#EE84A0"/>
    </g>
  </svg>`,

  sunflower: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`
        <path transform="rotate(${a})" d="M0,-9 L4,-22 L0,-27 L-4,-22 Z" fill="#F6C667" stroke="#E0A03F" stroke-width=".8"/>
      `).join('')}
      <circle r="10.5" fill="#8B5E3C"/>
      ${[[-3,-3],[3,-2],[0,3],[-4,2],[4,3],[0,-5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#6E4A2E"/>`).join('')}
    </g>
  </svg>`,

  sprig: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M0,20 C0,4 0,-4 0,-20" stroke="#8FAE84" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${[[-1,6,-1],[1,-2,1],[-1,-10,-1]].map(([dir,y,rot])=>`
        <ellipse transform="translate(${dir*9},${y}) rotate(${dir*40+rot})" rx="8" ry="4"
          fill="#9CC08C" stroke="#7FA37E" stroke-width="1"/>
      `).join('')}
    </g>
  </svg>`,

  bow: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M-4,0 C-10,-14 -26,-14 -28,-2 C-26,8 -12,6 -4,0 Z" fill="#F6B9C8" stroke="#E7899E" stroke-width="1.2"/>
      <path d="M4,0 C10,-14 26,-14 28,-2 C26,8 12,6 4,0 Z" fill="#F6B9C8" stroke="#E7899E" stroke-width="1.2"/>
      <circle r="6" fill="#E7899E"/>
      <path d="M-3,4 L-9,16 L-2,12 Z" fill="#F3ADC0"/>
      <path d="M3,4 L9,16 L2,12 Z" fill="#F3ADC0"/>
    </g>
  </svg>`,

  star: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M0,-22 L6,-7 L22,-7 L9,3 L14,18 L0,9 L-14,18 L-9,3 L-22,-7 L-6,-7 Z"
        fill="#F6C667" stroke="#E0A94F" stroke-width="1.4" stroke-linejoin="round"/>
    </g>
  </svg>`,

  heart: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M0,18 C-18,4 -22,-10 -10,-16 C-3,-19 0,-12 0,-9 C0,-12 3,-19 10,-16 C22,-10 18,4 0,18 Z"
        fill="#EE84A0" stroke="#D6607D" stroke-width="1.4"/>
    </g>
  </svg>`,

  butterfly: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M-2,-2 C-8,-20 -26,-18 -24,-4 C-22,6 -10,4 -2,-2 Z" fill="#FBD1DD" stroke="#EFA1B4" stroke-width="1"/>
      <path d="M-2,2 C-6,16 -20,16 -20,6 C-20,-2 -10,0 -2,2 Z" fill="#FBD1DD" stroke="#EFA1B4" stroke-width="1"/>
      <path d="M2,-2 C8,-20 26,-18 24,-4 C22,6 10,4 2,-2 Z" fill="#FBD1DD" stroke="#EFA1B4" stroke-width="1"/>
      <path d="M2,2 C6,16 20,16 20,6 C20,-2 10,0 2,2 Z" fill="#FBD1DD" stroke="#EFA1B4" stroke-width="1"/>
      <rect x="-1.4" y="-6" width="2.8" height="16" rx="1.4" fill="#B85A75"/>
    </g>
  </svg>`,

  lily: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      ${[0,60,120,180,240,300].map(a=>`
        <path transform="rotate(${a})" d="M0,-2 C4,-14 3,-24 0,-27 C-3,-24 -4,-14 0,-2 Z"
          fill="#F3ADC0" stroke="#E7899E" stroke-width="1"/>
      `).join('')}
      <circle r="3.5" fill="#F6C667"/>
    </g>
  </svg>`,

  sparkle: `
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <g transform="translate(32,32)">
      <path d="M0,-24 C1,-6 6,-1 24,0 C6,1 1,6 0,24 C-1,6 -6,1 -24,0 C-6,-1 -1,-6 0,-24 Z" fill="#FFFFFF" stroke="#F6C667" stroke-width="1"/>
      <circle cx="14" cy="-14" r="2.4" fill="#F6C667"/>
    </g>
  </svg>`,

  gingham: `
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
    <rect width="16" height="16" fill="#FFFDFB"/>
    <rect width="16" height="8" fill="#FFC9D8" opacity=".55"/>
    <rect width="8" height="16" fill="#FFC9D8" opacity=".55"/>
  </svg>`
};

function flowerDataUrl(name){
  const svg = FLOWER_SVGS[name].trim();
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
