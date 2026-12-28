// The Relational Fluency scenes, from that app's tryout page (server/tryout.html
// in Cornell-AI-Ready-Workforce/relational-fluency). Static markup only.
// One change: the elevator's floor number sits above the call buttons here,
// because these shorter cards cut off the top of the doors.
import { withSiteBasePath } from "@/lib/site-path";

const art = (name: string) => withSiteBasePath(`/images/cases/rf-scenes/${name}`);

const img = (name: string, x: number, y: number, w: number, h: number, extra = '') => `<image href="${art(name)}" x="${x}" y="${y}" width="${w}" height="${h}"${extra}/>`;
const back = (id: string) => img(`${id}-back.webp`, 0, 0, 2000, 1125);
// mid and front run past the picture, so a shift shows no edge.
const over = (name: string) => img(`${name}.webp`, -60, 0, 2120, 1205);
// A moving part: `vars` set its size and timing, `origin` is what it turns about.
const move = (cls: string, body: string, vars = '', origin = '') =>
  `<g class="${cls}" style="${origin ? `transform-origin:${origin};` : ''}${vars}">${body}</g>`;
const cloud = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" fill="#fff" d="M0 40C-4 24 14 16 28 20C32 2 66-4 80 14C96 4 122 10 122 28C142 26 150 40 140 46H8C3 46 1 44 0 40Z"/>`;
const bird = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="wing"><path fill="none" stroke="#3f5468" stroke-width="5" stroke-linecap="round" d="M-22 4Q-11-10 0 2Q11-10 22 4"/></g></g>`;

const CELLS_X = [891, 973, 1055, 1137, 1218, 1300, 1383, 1463], CELLS_Y = [233, 293, 357, 421, 485, 549];
const calendar = () => CELLS_Y.slice(1).map((y1, row) => CELLS_X.slice(1).map((x1, col) => {
  const k = row * 7 + col, x = CELLS_X[col], y = CELLS_Y[row];
  return `<rect class="cell" style="--dl:${(k * .17 - 4).toFixed(2)}s" x="${x + 7}" y="${y + 7}" width="${x1 - x - 14}" height="${y1 - y - 14}" rx="7" fill="${k % 9 === 4 ? '#c0674a' : k % 5 === 2 ? '#8a9b7c' : '#7593b0'}"/>`;
}).join('')).join('');

const steam = (x: number, dl: number) => `<path class="steam" style="--dl:${dl}s" d="M${x} 905c-22-28 20-44 0-74s14-42 2-66" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
const tuft = (x: number, y: number, k: number, fill: string) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${fill}"><circle r="22"/><circle cx="30" cy="8" r="18"/><circle cx="10" cy="28" r="17"/><circle cx="-24" cy="18" r="15"/><circle cx="6" cy="-24" r="15"/></g>`;

// Each scene is [wall and window, people and table, the person in front].
// Anything classed `main` is what speeds up on hover.
const SCENES: Record<string, () => string[]> = {
  S3A: () => [
    back('s3a')
      + `<g mask="url(#rf-s3a-sky)" class="main">${move('cloud', cloud(30, 34, 1.7), '--t:15s;--dl:-6s')}${move('cloud', cloud(10, 165, 1.2), '--t:11s;--dl:-2s')}`
      + `${move('flock', bird(0, 120, 1.5) + bird(58, 96, 1.2) + bird(96, 142, 1.1))}</g>`
      + move('sunlight', img('sun.webp', 520, 20, 500, 615), '--x:520px;--y:30px;--t:7s')
      + move('sway', img('s3a-plant2.webp', 330, 255, 200, 275), '--a:4.5deg;--t:2.9s', '420px 340px')
      + move('sway', img('s3a-plant.webp', 1720, 215, 280, 357), '--a:3.2deg;--t:3.4s;--dl:-1s', '1930px 571px'),
    over('s3a-mid')
      + `<g class="main">${move('sheet', img('s3a-paper1.webp', 385, 574, 132, 57), '--t:2.6s', '505px 612px')}`
      + `${move('sheet', img('s3a-paper2.webp', 789, 567, 205, 54), '--t:3.1s;--dl:-1.2s', '975px 600px')}`
      + `${move('sheet', img('s3a-paper3.webp', 1430, 560, 199, 50), '--t:2.3s;--dl:-.6s', '1605px 594px')}`
      + `${move('fall', img('s3a-paper2.webp', 1110, 385, 160, 42), '', '1190px 406px')}</g>`,
    over('s3a-front'),
  ],
  S1A: () => [
    back('s1a')
      + move('sunlight', img('sun.webp', 960, 520, 330, 520), '--x:200px;--y:-60px;--t:5s')
      + move('sway', img('s1a-plant.webp', 1002, 395, 120, 275), '--a:3.5deg;--t:3.1s', '1040px 668px')
      + move('sway', img('s1a-plant2.webp', 1132, 450, 68, 82), '--a:7deg;--t:2.4s;--dl:-1s', '1165px 528px')
      + `<g class="main"><g clip-path="url(#rf-s1a-door)">${move('doorline', '<rect x="1700" y="0" width="210" height="150" fill="url(#rf-shine)"/>')}</g>`
      + '<g transform="translate(1912 470) scale(.55)"><rect x="-70" y="-30" width="140" height="58" rx="10" fill="#4a5360"/>'
      + [['1', 0], ['2', -2.4], ['3', -1.2]].map(([n, dl]) => `<text class="digit d${n}" style="--dl:${dl}s" x="16" y="17" text-anchor="middle" font-size="48" font-weight="700" font-family="system-ui,sans-serif" fill="#ffc766">${n}</text>`).join('')
      + '<path class="pulse" style="--t:.6s" d="M-48 12-32-16-16 12Z" fill="#ffc766"/></g>'
      + '<circle class="pulse" style="--t:1.2s" cx="1958" cy="612" r="30" fill="url(#rf-glow)"/></g>',
    over('s1a-mid'),
    over('s1a-front'),
  ],
  S2A: () => [
    back('s2a')
      + `<g mask="url(#rf-s2a-glass)" class="main">${move('foliage', img('s2a-trees.webp', 0, 0, 470, 620), '--t:2.7s')}`
      + move('foliage', tuft(60, 70, 1.5, '#9fad72') + tuft(370, 130, 1.2, '#b3bd82'), '--t:2.1s;--dl:-.8s')
      + move('foliage', tuft(20, 190, 1.1, '#b9c28b') + tuft(415, 290, 1.4, '#a6b47a') + tuft(130, 20, 1, '#b3bd82'), '--t:1.8s;--dl:-1.3s')
      + '</g>'
      + `<g class="main">${move('sway', img('leafshade.webp', 570, -60, 640, 710), '--a:5deg;--t:3.2s', '590px -40px')}</g>`,
    over('s2a-mid')
      + `<g class="main">${move('sway', img('s2a-plant.webp', 1522, 600, 288, 285), '--a:4deg;--t:2.6s', '1690px 728px')}</g>`,
    over('s2a-front'),
  ],
  S4A: () => [
    back('s4a')
      + move('lamp', img('s4a-lamp.webp', 400, 0, 310, 236)
        + '<ellipse class="pulse" style="--t:1.8s" cx="556" cy="250" rx="250" ry="120" fill="url(#rf-glow)"/>', '', '556px 0px')
      + `<g class="main">${calendar()}</g>`
      + move('sway', img('s4a-plant.webp', 1490, 332, 222, 244), '--a:5deg;--t:2.8s', '1600px 572px'),
    over('s4a-mid')
      + move('sway', img('s4a-plant2.webp', 488, 826, 298, 224), '--a:4deg;--t:3.3s;--dl:-1s', '680px 910px')
      + `<g class="main">${steam(1582, 0)}${steam(1616, -1.2)}${steam(1646, -2.4)}</g>`,
    over('s4a-front'),
  ],
};

// Shared definitions each scene needs.
const DEFS: Record<string, string> = {
  S3A: `<mask id="rf-s3a-sky" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="330"> <image href="${art('s3a-sky.png')}" width="340" height="330"/> </mask>`,
  S2A: `<mask id="rf-s2a-glass" maskUnits="userSpaceOnUse" x="0" y="0" width="470" height="620"> <image href="${art('s2a-glass.png')}" width="470" height="620"/> </mask>`,
  S1A: `<clipPath id="rf-s1a-door"><path d="M1708 243 1903 132V993L1708 880Z"/></clipPath> <linearGradient id="rf-shine" x1="0" y1="0" x2="0" y2="1"> <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/> </linearGradient> <radialGradient id="rf-glow"> <stop offset="0" stop-color="#ffe9ae" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9ae" stop-opacity="0"/> </radialGradient>`,
  S4A: `<radialGradient id="rf-glow"> <stop offset="0" stop-color="#ffe9ae" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9ae" stop-opacity="0"/> </radialGradient>`,
};

// The tryout page's own three depths.
const DEPTHS = [["back", 0.35], ["mid", 0.9], ["front", 1.7]] as const;

export function relationalScene(id: string, viewBox: string): string {
  const layers = SCENES[id]()
    .map((body, i) => `<g class="L" style="--d:${DEPTHS[i][1]}"><g class="rise-${DEPTHS[i][0]}">${body}</g></g>`)
    .join("");
  return `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">`
    + `<defs>${DEFS[id]}</defs><g class="bleed">${layers}</g></svg>`;
}

export const relationalImages = (markup: string) => [...markup.matchAll(/href="([^"]+\.(?:webp|png))"/g)].map((m) => m[1]);
