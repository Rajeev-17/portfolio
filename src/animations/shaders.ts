/** Pass 1: draws one rounded photo card into the off-screen strip. */
export const cardVertex = `
attribute vec2 a_pos;
uniform vec4 u_rect;   // x, y, width, height in strip pixels
uniform vec2 u_strip;
varying vec2 v_px;
varying vec2 v_size;
void main() {
  v_px = a_pos * u_rect.zw;
  v_size = u_rect.zw;
  gl_Position = vec4((u_rect.xy + v_px) / u_strip * 2.0 - 1.0, 0.0, 1.0);
}`

export const cardFragment = `
precision mediump float;
uniform sampler2D u_photo;
uniform float u_radius;
uniform vec2 u_cover;   // crop, like object-fit: cover
uniform float u_focus;  // 0 = grey neighbour, 1 = centred and in colour
varying vec2 v_px;
varying vec2 v_size;
void main() {
  vec2 middle = v_size * 0.5;
  vec2 corner = abs(v_px - middle) - middle + u_radius;
  float dist = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - u_radius;
  float mask = clamp(0.5 - dist, 0.0, 1.0);
  vec3 color = texture2D(u_photo, (v_px / v_size - 0.5) * u_cover + 0.5).rgb;
  float grey = dot(color, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(mix(vec3(grey), color, u_focus) * mask, mask);
}`

/** Pass 2: copies the strip to the screen, bending both edges like liquid. */
export const lensVertex = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos * 2.0 - 1.0, 0.0, 1.0); }`

export const lensFragment = `
precision highp float;
uniform sampler2D u_strip;
uniform vec2 u_view;    // canvas size in CSS pixels
uniform float u_edge;   // width of each lens
uniform float u_bleed;  // extra strip drawn beyond each side
uniform float u_dpr;
uniform float u_time;

const float STRETCH = 0.2;                       // slowest sampling speed inside the lens
const vec3 DISPERSION = vec3(-0.3, 0.0, 0.35);   // how far each colour channel reaches
const int TAPS = 11;

// Cubic remap of 0..1 that first stretches the image, then races past the edge.
// x: position to sample. y: strip pixels squeezed into one screen pixel.
vec2 lens(float t, float dispersion) {
  float overshoot = u_bleed / u_edge * (1.0 + dispersion);
  float a = 3.0 * (1.0 - STRETCH);
  float k = (sqrt(a * a + 4.0 * overshoot * a) - a) / (2.0 * overshoot);
  float c = a / (k * k);
  return vec2(t + c * t * t * (t - k), 1.0 + c * t * (3.0 * t - 2.0 * k));
}

vec4 strip(vec2 p) {
  return texture2D(u_strip, vec2((p.x + u_bleed) / (u_view.x + 2.0 * u_bleed), p.y / u_view.y));
}

// Horizontal blur. Jitter turns the taps into grain instead of visible copies.
vec4 streak(vec2 p, float radius, float jitter) {
  vec4 sum = vec4(0.0);
  float weights = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float o = (float(i) + jitter) / float(TAPS - 1) * 2.0 - 1.0;
    float w = 1.0 - 0.6 * abs(o);
    sum += strip(p + vec2(o * radius, 0.0)) * w;
    weights += w;
  }
  return sum / weights;
}

void main() {
  vec2 p = gl_FragCoord.xy / u_dpr;
  bool left = p.x < u_edge;
  bool right = p.x > u_view.x - u_edge;
  if (!left && !right) { gl_FragColor = strip(p); return; }

  float side = left ? -1.0 : 1.0;
  float inner = left ? u_edge : u_view.x - u_edge;
  float depth = (p.x - inner) * side;
  float t = clamp(depth / u_edge, 0.0, 1.0);

  // Ease the lens in, so straight lines curve away with no visible seam.
  float e = clamp(t / 0.35, 0.0, 1.0);
  e = e * e * e * (e * (e * 6.0 - 15.0) + 10.0);

  float y = p.y + 4.0 * t * e * sin(p.y * 0.045 + u_time * 1.6 + depth * 0.03);
  float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;

  vec2 r = lens(t, DISPERSION.r);
  vec2 g = lens(t, DISPERSION.g);
  vec2 b = lens(t, DISPERSION.b);
  float radius = (18.0 * t * t + 14.0 * max(g.y - 1.0, 0.0)) * e;
  vec3 x = mix(vec3(p.x), inner + side * u_edge * vec3(r.x, g.x, b.x), e);

  vec4 red = streak(vec2(x.r, y), radius, jitter);
  vec4 green = streak(vec2(x.g, y), radius, jitter);
  vec4 blue = streak(vec2(x.b, y), radius, jitter);
  float alpha = max(max(red.a, green.a), blue.a);
  gl_FragColor = vec4(red.r, green.g, blue.b, alpha) * (1.0 - smoothstep(0.7, 1.0, t));
}`
