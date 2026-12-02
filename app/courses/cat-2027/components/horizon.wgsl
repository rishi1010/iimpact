// CAT 2027 hero background: "Horizon".
//
// A log-spiral line engraving whose eye sits below the bottom edge, so the
// lines rise like rays over a horizon. Line weight and colour are read from
// the homepage's hero-bg.png (bound as `img`), which also revolves slowly.
// On load (`intro` 0 -> 1) the spiral unwinds and the horizon lifts.

struct Params {
  res: vec2f,
  time: f32,
  intro: f32,
  dpr: f32,
}
@group(0) @binding(0) var<uniform> p: Params;
@group(0) @binding(1) var img: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;

const TAU: f32 = 6.28318530718;
const IMG_ASPECT: f32 = 1.5;
const NAVY: vec3f = vec3f(0.133, 0.161, 0.345);
const ORANGE: vec3f = vec3f(0.949, 0.408, 0.157);

fn rot2(v: vec2f, a: f32) -> vec2f {
  let c = cos(a);
  let s = sin(a);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

// Screen uv (top-left origin) -> hero-bg uv: cover-fit, revolved around the
// screen centre. The sampler mirror-repeats, so corners never go empty.
fn heroUV(uv: vec2f, angle: f32, zoom: f32) -> vec2f {
  let sa = p.res.x / p.res.y;
  var q = (uv - 0.5) * vec2f(sa, 1.0);
  q = rot2(q, angle) / zoom;
  let k = max(1.0, sa / IMG_ASPECT);
  return vec2f(q.x / (IMG_ASPECT * k), q.y / k) + 0.5;
}

fn hero(uv: vec2f) -> vec3f {
  return textureSampleLevel(img, smp, uv, 0.0).rgb;
}

// 9-tap blur of the background. Line weight is read from this, so grain and
// compression noise in the image never reach the line edges.
fn heroSoft(uv: vec2f) -> vec3f {
  let r = 0.011;
  let d = r * 0.7071;
  var acc = hero(uv) * 0.2;
  acc += (hero(uv + vec2f(r, 0.0)) + hero(uv - vec2f(r, 0.0)) + hero(uv + vec2f(0.0, r)) + hero(uv - vec2f(0.0, r))) * 0.12;
  acc += (hero(uv + vec2f(d, d)) + hero(uv - vec2f(d, d)) + hero(uv + vec2f(d, -d)) + hero(uv - vec2f(-d, d))) * 0.08;
  return acc;
}

fn luma(c: vec3f) -> f32 {
  return dot(c, vec3f(0.299, 0.587, 0.114));
}

// 0 = the cool (purple) side of the image, 1 = the warm (orange) side.
fn warmth(c: vec3f) -> f32 {
  return smoothstep(-0.12, 0.2, c.r - c.b);
}

// Twist is wound tighter while intro < 1, so the spiral unwinds on load.
fn unwind(base: f32) -> f32 {
  return base * (1.0 + (1.0 - p.intro) * 2.5);
}

// Log-spiral line field around `pivot`. f is the line coordinate, fw its
// analytic pixel footprint (fwidth would spike on the atan seam), r the
// aspect-correct distance from the pivot.
struct Spiral { f: f32, fw: f32, r: f32 }

fn spiral(uv: vec2f, pivot: vec2f, lines: f32, twist: f32, phase: f32) -> Spiral {
  let sa = p.res.x / p.res.y;
  let d = (uv - pivot) * vec2f(sa, 1.0);
  let r = max(length(d), 1e-4);
  let a = atan2(d.y, d.x);
  let f = a / TAU * lines + log(r) * twist + phase;
  let ga = vec2f(-d.y, d.x) / (r * r * p.res.y);
  let gr = d / (r * r * p.res.y);
  let fw = min(length(ga * (lines / TAU) + gr * twist), 0.5);
  return Spiral(f, fw, r);
}

// Anti-aliased coverage of a line of half-width w (0..0.5) in spiral space.
fn lineCov(s: Spiral, w: f32) -> f32 {
  let dist = abs(fract(s.f) - 0.5);
  return clamp((w - dist) / max(s.fw, 1e-4) + 0.5, 0.0, 1.0) * smoothstep(0.0, 0.04, w);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let rise = mix(1.75, 1.18, p.intro);
  let pivot = vec2f(0.5, rise);
  let s = spiral(uv, pivot, 140.0, unwind(4.5), -p.time * 0.25);
  let c = heroSoft(heroUV(uv, p.time * 0.04, 1.2));
  var ink = clamp((1.0 - luma(c)) * 1.7 + 0.1, 0.0, 1.0) * p.intro;
  // Lines thin out towards the top, leaving clean sky for the headline.
  ink = ink * smoothstep(0.05, 0.75, uv.y);
  let line = lineCov(s, ink * 0.36);
  let glow = mix(vec3f(0.62, 0.52, 1.0), vec3f(1.0, 0.56, 0.26), warmth(c));
  let sky = mix(vec3f(0.043, 0.051, 0.13), NAVY * 0.85, uv.y);
  var col = mix(sky, glow, line * 0.9);
  col = col + ORANGE * 0.12 * smoothstep(0.55, 1.0, uv.y) * p.intro;
  return vec4f(col, 1.0);
}
