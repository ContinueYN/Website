/*
  event-horizon by kevin9327 — https://github.com/kevin9327/event-horizon
  Inlined and adapted as a local ES module with small adaptations: blue-violet palette, camera roll,
  and quality tiers (render scale / steps / DPR cap / fps cap / bloom
  levels) driven by the Skills black hole controller, and the lower
  secondary lensed image suppressed so no white arch forms under
  the hole (see shadeDisk).

  MIT License

  Copyright (c) 2026 kevin9327

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
*/
// event-horizon — zero-dependency WebGL2 black hole

// src/shaders/common.js
// Shared GLSL helpers (hash, value noise, fbm, colour).
const COMMON = /* glsl */`
#define PI 3.14159265359
#define TAU 6.28318530718
float hash11(float p){ p = fract(p*.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); p3 += dot(p3, p3.yzx+33.33); return fract((p3.xx+p3.yz)*p3.zy); }
float hash13(vec3 p3){ p3 = fract(p3*.1031); p3 += dot(p3, p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3*vec3(.1031,.1030,.0973)); p3 += dot(p3, p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vnoise2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float vnoise3(vec3 p){ vec3 i=floor(p), f=fract(p); vec3 u=f*f*(3.-2.*f);
  return mix(mix(mix(hash13(i),hash13(i+vec3(1,0,0)),u.x), mix(hash13(i+vec3(0,1,0)),hash13(i+vec3(1,1,0)),u.x),u.y),
             mix(mix(hash13(i+vec3(0,0,1)),hash13(i+vec3(1,0,1)),u.x), mix(hash13(i+vec3(0,1,1)),hash13(i+vec3(1,1,1)),u.x),u.y), u.z); }
float fbm2(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
float fbm3(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
// Approximate blackbody colour (linear RGB, normalised) for temperature in Kelvin, 1000..40000.
vec3 blackbody(float T){
  T = clamp(T, 1000., 40000.) / 100.;
  vec3 c;
  c.r = T <= 66. ? 1. : clamp(1.29293618606 * pow(T-60., -0.1332047592), 0., 1.);
  c.g = T <= 66. ? clamp(0.39008157876*log(T) - 0.63184144378, 0., 1.) : clamp(1.12989086089 * pow(T-60., -0.0755148492), 0., 1.);
  c.b = T >= 66. ? 1. : (T <= 19. ? 0. : clamp(0.54320678911*log(T-10.) - 1.19625408914, 0., 1.));
  return pow(c, vec3(2.2)); // sRGB-ish -> linear
}
`;

// src/shaders/sky.js
// Background sky seen by rays that escape to infinity. dir is a unit vector (world space, y up).
// Rich, seamless deep-space sky: layered stars, a tilted Milky Way band and faint emission nebulae.
const SKY = /* glsl */`
uniform float uStarDensity;   // 0..2, default 1
uniform float uNebula;        // 0..2, default 1

float skyPixAngle(){ return 2.0 * tan(0.5 * uFov) / uRes.y; }

// Stellar colour: mostly yellow-white, with a few red and blue stars.
float starTemp(float u){
  float T = 5000.0 + 3200.0 * u;
  T += (u > 0.88) ? (u - 0.88) / 0.12 * 4000.0 : 0.0;
  T -= (u < 0.14) ? (0.14 - u) / 0.14 * 2400.0 : 0.0;
  return T;
}

// One candidate per lattice corner of the containing 3D cell. Stars are jittered
// inside their cell so the gaussian fits without clipping -> seamless, no grid seam.
vec3 starsLattice(vec3 d, float sc, float prob, float corePx, float haloPx, float haloW,
                  float gain, float seed, float bandD){
  float pix = skyPixAngle();
  float sigC = sc * corePx * pix;
  float sigH = sc * haloPx * pix;
  vec3 p = d * sc;
  vec3 base = floor(p);
  vec3 f = p - base;
  float dens = clamp(prob * (0.55 + 1.9 * bandD) * uStarDensity, 0.0, 0.85);
  vec3 col = vec3(0.0);
  for(int i=0;i<2;i++) for(int j=0;j<2;j++) for(int k=0;k<2;k++){
    vec3 id = base + vec3(float(i), float(j), float(k));
    vec3 h = hash33(id + vec3(seed));
    if(h.x >= dens) continue;
    vec3 h2 = hash33(id + vec3(seed + 31.7, seed + 67.1, seed + 11.3));
    vec3 off = (h2 - 0.5) * 0.44;
    vec3 dd = f - vec3(float(i), float(j), float(k)) - off;
    float r2 = dot(dd, dd);
    float b = gain * (0.10 + 1.25 * pow(h.y, 3.0));
    float g = exp(-r2 / (2.0 * sigC * sigC)) + haloW * exp(-r2 / (2.0 * sigH * sigH));
    col += blackbody(starTemp(h.z)) * b * g;
  }
  return col;
}

vec3 skyColor(vec3 d){
  vec3 N = normalize(vec3(0.58, 0.81, 0.0));       // band pole, ~35 deg off the disk axis; band passes behind the hole for the main views
  vec3 e1 = normalize(vec3(N.z, 0.0, -N.x));        // in-plane galactic axes
  vec3 e2 = cross(N, e1);
  float bN = dot(d, N);
  float lon = atan(dot(d, e2), dot(d, e1));

  float nA = (0.50 * vnoise3(d * 2.7 + vec3(4.7, 1.9, 8.1))
           + 0.25 * vnoise3(d * 5.4 + vec3(9.4, 3.8, 16.2))
           + 0.125 * vnoise3(d * 10.8 + vec3(18.8, 7.6, 32.4))) / 0.875;
  float nB = fbm3(d * 6.3 + vec3(17.3, 31.1, 5.9));  // dust / filaments
  float nC = vnoise3(d * 14.0 + vec3(3.1, 22.7, 11.3));

  float lon0 = atan(-e2.z, -e1.z);                  // galactic core sits behind the hole (dir -z)
  float core = pow(clamp(0.5 + 0.5 * cos(lon - lon0), 0.0, 1.0), 2.0);
  float broad = exp(-pow(bN / 0.30, 2.0));
  float ridge = exp(-pow(bN / 0.105, 2.0));
  float clump = 0.45 + 1.1 * nA;

  float rid = 1.0 - abs(2.0 * nB - 1.0);
  float dust = smoothstep(0.50, 0.90, rid) * (0.65 + 0.35 * nC);
  dust *= exp(-pow(bN / 0.19, 2.0));
  float lanes = mix(1.0, 0.16, clamp(dust, 0.0, 1.0));

  float bandI = broad * (0.010 + 0.010 * nA)
              + ridge * (0.012 + 0.024 * clump * (0.45 + 0.85 * core));
  bandI *= lanes * 1.9;

  // Reference palette: the band stays blue-white through to violet,
  // never warm — deep blue at the edges, pale blue-violet at the core.
  vec3 cool = vec3(0.34, 0.48, 1.10);
  vec3 warm = vec3(0.72, 0.74, 1.12);
  float wmix = clamp(0.08 + 0.72 * core + 0.38 * (nA - 0.5) + 0.22 * nC, 0.0, 1.0);
  vec3 bandCol = mix(cool, warm, wmix) * bandI;

  // Deep-blue space itself, a touch lighter overhead, violet below.
  vec3 col = vec3(0.003, 0.007, 0.030)
           + vec3(0.004, 0.010, 0.034) * clamp(0.5 + 0.5 * d.y, 0.0, 1.0)
           + vec3(0.016, 0.006, 0.034) * clamp(0.5 - 0.5 * d.y, 0.0, 1.0)
           + bandCol;

  // Emission nebulae: indigo, violet, blue; low intensity, filamentary.
  float nf = 0.78 * nB + 0.30 * nC;
  float fil = pow(clamp(1.0 - abs(2.0 * nf - 1.0), 0.0, 1.0), 2.0);
  float cl = 0.40 + 0.90 * nA;
  vec3 c1 = normalize(vec3(-0.85, -0.15, 0.50));
  vec3 c2 = normalize(vec3(0.42, -0.30, -0.86));
  vec3 c3 = normalize(vec3(0.15, 0.65, -0.75));
  float m1 = smoothstep(0.38, 0.10, length(d - c1));
  float m2 = smoothstep(0.34, 0.08, length(d - c2));
  float m3 = smoothstep(0.32, 0.07, length(d - c3));
  float f = 0.30 + 0.90 * fil;
  col += uNebula * (vec3(0.10, 0.22, 0.95) * (m1 * f * cl) * 0.030
                  + vec3(0.42, 0.20, 0.90) * (m2 * f * cl) * 0.028
                  + vec3(0.16, 0.36, 1.00) * (m3 * f * cl) * 0.026);

  // Stars, denser along the band and dimmed behind its dust lanes.
  float bandD = 0.7 * broad + 0.9 * ridge;
  vec3 starCol = starsLattice(d, 95.0, 0.075, 0.90, 1.8, 0.015, 0.62, 3.1, bandD)
               + starsLattice(d, 58.0, 0.020, 1.05, 2.1, 0.04, 1.50, 17.7, bandD)
               + starsLattice(d, 30.0, 0.0050, 1.25, 3.2, 0.12, 4.50, 41.9, bandD);
  col += starCol * (1.0 - 0.55 * clamp(dust, 0.0, 1.0));

  return col;
}
`;

// src/shaders/disk.js
// Thin accretion disk in the y=0 plane, emission in the disk rest frame.
// diskLocal(r, phi, t) returns vec4(temperatureK, intensity, opacity, unused).
// The tracer applies Doppler beaming + gravitational redshift; this function only gives local structure.
const DISK = /* glsl */`
uniform float uDiskInner;
uniform float uDiskOuter;
uniform float uDiskTemp;
uniform float uDiskGain;

float dFbm(vec2 p){
  float s = 0.0, a = 0.5;
  for(int i=0;i<2;i++){
    s += a * vnoise2(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return s;
}

vec3 diskLayer(float lr, float ca, float sa, float broad, float seed){
  vec2 pf = vec2(ca, sa) * 8.00 + vec2(0.94, -0.34) * lr * 80.0
          + vec2(4.3, 8.1) + seed;
  float fine = dFbm(pf);
  float ridge = clamp(1.0 - abs(2.0 * fine - 1.0), 0.0, 1.0);
  float streak = ridge * ridge * ridge;

  float clump = smoothstep(0.30, 0.64, broad);
  float h0    = smoothstep(0.42, 0.82, broad);
  float hot   = h0 * h0 * h0;
  float lane  = smoothstep(0.22, 0.52, broad);

  float dens  = 0.02 + 0.85 * streak + 0.16 * clump + 0.08 * lane;
  float emis  = 0.04 + 1.85 * streak + 0.50 * clump + 1.65 * hot;
  return vec3(dens, emis, hot);
}

vec4 diskLocal(float r, float phi, float t){
  float x = (r - uDiskInner) / (uDiskOuter - uDiskInner);
  if(x < 0.0 || x > 1.0) return vec4(0.0);

  const float P = 5.2;
  float ph = mod(t / P, 1.0);
  float age1 = ph * P;
  float age2 = mod(ph + 0.5, 1.0) * P;
  float s1 = sin(PI * age1 / P);
  float s2 = sin(PI * age2 / P);
  float q1 = s1 * s1, q2 = s2 * s2;
  float w1 = q1 * q1, w2 = q2 * q2;
  float ws = w1 + w2;
  w1 /= ws; w2 /= ws;

  float lr = log(r);
  float omega = 10.0 / (r * sqrt(r));
  float t1 = phi - omega * age1 + 3.0 * lr;
  float t2 = phi - omega * age2 + 3.0 * lr;
  float c1 = cos(t1), d1 = sin(t1), c2 = cos(t2), d2 = sin(t2);
  vec2 pb = 1.25 * (w1 * vec2(c1, d1) + w2 * vec2(c2, d2))
          + vec2(0.90, -0.44) * lr * 2.8;
  float broad = vnoise2(pb);
  vec3 L1 = diskLayer(lr, c1, d1, broad, 0.0);
  vec3 L2 = diskLayer(lr, c2, d2, broad, 0.0);
  float dens = w1 * L1.x + w2 * L2.x;
  float emis = w1 * L1.y + w2 * L2.y;
  float hot  = w1 * L1.z + w2 * L2.z;

  float y = sqrt(uDiskInner / max(r, uDiskInner));
  float profRaw = pow(uDiskInner / max(r, uDiskInner), 0.75)
                * pow(max(1.0 - y, 0.0), 0.25);
  float prof = profRaw / 0.488;

  float rimIn = smoothstep(uDiskInner - 0.03, uDiskInner + 0.10, r);
  float rim = rimIn * exp(-max(r - uDiskInner, 0.0) * 3.2);

  float edgeIn = smoothstep(0.0, 0.035, x);
  float fence = max(1.0 - x, 0.0);
  float wid = 0.15 + 0.13 * smoothstep(0.15, 0.85, dens);
  float eOut = clamp(fence / wid, 0.0, 1.0);
  float edgeOut = eOut * sqrt(eOut);
  float edge = edgeIn * edgeOut;

  // High temperature floor: the outer vortex stays blue-white like the
  // reference instead of cooling to yellow at the rim.
  float T = uDiskTemp * (0.42 + 0.82 * pow(prof, 2.20));
  T += uDiskTemp * 1.10 * rim;
  T += uDiskTemp * 0.08 * (hot - 0.32);
  T = max(T, 900.0);

  float I = uDiskGain * (0.95 * pow(prof, 5.5) + 3.0 * rim) * emis * edge;
  float op = clamp(0.17 + 0.83 * dens, 0.0, 1.0) * edge * (0.25 + 0.75 * clamp(prof, 0.0, 1.0));
  return vec4(T, I, op, 0.0);
}
`;

// src/shaders/trace.js
// Scene pass: traces null geodesics around a Schwarzschild black hole (r_s = 1) and writes linear HDR colour.



const TRACE_VS = /* glsl */`#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos*.5+.5; gl_Position = vec4(aPos,0.,1.); }`;

const TRACE_FS = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv; out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCamPos;
uniform mat3 uCamBasis;   // columns: right, up, forward
uniform float uFov;       // vertical field of view, radians
uniform int uSteps;       // max integration steps (e.g. 300)
uniform float uDoppler;   // 0 = no relativistic colour/brightness shift, 1 = physical
uniform float uLensing;   // 0 = straight rays (debug), 1 = GR
uniform float uExposure;
uniform vec3 uDiskTint;   // theme palette tint applied to the accretion disk
uniform vec3 uDiskTint2;  // secondary pastel tint (light glass mode)
uniform float uCollapse; uniform float uHoleR;
uniform float uGlass;     // 1 = translucent liquid-glass core with pastel vortex
${COMMON}
${SKY}
${DISK}

vec3 shadeDisk(vec3 hp, vec3 vel, float side, int crossing, out float alpha){
  float r = length(hp.xz);
  float phi = atan(hp.z, hp.x);
  vec4 L = diskLocal(r, phi, uTime);
  alpha = L.z;
  if(alpha <= 0.) return vec3(0.);
  // No white arch under the hole. side is the signed screen distance
  // from the disk's major axis (the diagonal band): positive toward
  // the lensed arch over the top, negative below it. Below the axis,
  // later plane crossings are the secondary lensed image (the lower
  // arch and lower photon ring) and are removed outright; the first
  // crossing on the near side is the front disk, kept only where it
  // hugs the shadow as the diagonal band and feathered away further
  // out, so below the band the sky falls off to deep blue with just
  // bloom and the violet rim. The upper arch is untouched.
  float atten = 1.;
  if(side < 0.){
    float below = smoothstep(0., .10, -side);
    if(crossing > 0) atten = 1. - below;
    else if(dot(hp, uCamPos) > 0.) atten = mix(1., 1. - smoothstep(3.6, 5.6, r), below);
    if(atten <= 0.){ alpha = 0.; return vec3(0.); }
  }
  // orbital velocity (static observer frame), direction of +phi
  vec3 vdir = vec3(-hp.z, 0., hp.x) / max(r, 1e-4);
  float beta = clamp(sqrt(0.5 / max(r - 1., 0.05)), 0., 0.95);
  float gam = inversesqrt(1. - beta*beta);
  float cosT = dot(vdir, -normalize(vel));            // photon heads back toward the camera
  float dop = 1. / (gam * (1. - beta * cosT));
  float grav = sqrt(max(1. - 1./r, 0.02));
  float g = mix(1., dop * grav, uDoppler);
  float T = L.x * g;
  float I = L.y * pow(g, 3.5);
  alpha *= atten;
  if(uGlass > 0.5){
    // light theme: white + light blue + light pink pastel vortex
    float tune = 0.5 + 0.5 * sin(phi * 2.0 - uTime * 0.6 + r * 1.7 + (T / max(uDiskTemp, 1.0)) * 2.6);
    vec3 pastel = mix(uDiskTint, uDiskTint2, smoothstep(0.18, 0.82, tune));
    float wh = smoothstep(0.95, 1.45, T / max(uDiskTemp, 1.0));
    vec3 hue = mix(pastel, vec3(1.0), wh * 0.78);
    float lum = dot(blackbody(T), vec3(0.2126, 0.7152, 0.0722));
    // lift the low-emission lanes so the whole vortex stays pastel, not charcoal
    float glow = sqrt(max(I, 0.0)) * 0.52 + I * 0.78;
    glow = max(glow, 0.5);
    // keep the pastel colour un-attenuated: coverage (alpha) fades at the rim,
    // so the vortex dissolves into light instead of a dark outline
    return hue * (0.55 + 0.75 * lum) * glow;
  }
  return blackbody(T) * I * atten * uDiskTint;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - .5*uRes) / uRes.y;
  // Pull the existing disk into a spiral. Inner rays turn faster than the outer rim.
  if (uCollapse > 0.) {
    float radius = length(uv) / max(uHoleR, 1e-4);
    float twist = 8.0 * uCollapse / (1.0 + 0.42 * radius * radius);
    float cs = cos(twist), sn = sin(twist);
    uv = mat2(cs, sn, -sn, cs) * uv;
    uv *= 1.0 + 0.32 * uCollapse * smoothstep(1.0, 3.8, radius);
  }
  // screen direction of the disk normal (world +y): dot with uv gives
  // the signed distance from the band axis, roll included
  vec2 n2 = vec2(uCamBasis[0].y, uCamBasis[1].y);
  float side = dot(uv, n2 / max(length(n2), 1e-4));
  float tf = tan(.5*uFov) * 2.;
  vec3 dir = normalize(uCamBasis * vec3(uv * tf, 1.));
  vec3 pos = uCamPos;
  vec3 vel = dir;
  float h2 = dot(cross(pos, vel), cross(pos, vel));
  vec3 col = vec3(0.);
  float trans = 1.;
  bool captured = false;
  int crossing = 0;
  float minR = 1e9;
  for(int i = 0; i < 1000; i++){
    if(i >= uSteps) break;
    float r2 = dot(pos, pos); float r = sqrt(r2);
    minR = min(minR, r);
    if(r < 1.0){ captured = true; break; }
    if(r > 80. && dot(pos, vel) > 0.) break;
    float dt = clamp(0.045 * r, 0.012, 2.5);
    // keep steps small while close to the disk plane so the crossing is precise
    dt = min(dt, max(abs(pos.y) * .6, .03) + .02*r);
    vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r) * uLensing;
    vel += acc * dt;
    vec3 np = pos + vel * dt;
    if(pos.y * np.y < 0.){
      float f = pos.y / (pos.y - np.y);
      vec3 hp = mix(pos, np, f);
      float a; vec3 e = shadeDisk(hp, vel, side, crossing, a);
      crossing++;
      col += trans * e * a;
      trans *= 1. - a;
      if(trans < .01) break;
    }
    pos = np;
  }
  // 透明背景：逃逸光线不绘制深空背景，只保留黑洞阴影与吸积盘
  // glass mode tags captured pixels (alpha 2) so the composite can tell the
  // true shadow apart from disk light passing in front of it
  float alpha = captured ? (uGlass > 0.5 ? 2.0 : 1.0) : 1.0 - trans;
  outColor = vec4(col * uExposure, alpha);
}`;

// src/shaders/post.js
// Post-processing: physically-based bloom (downsample/upsample chain) + filmic composite.
// BASELINE shaders; renderer.js wires: DOWN (src->half), UP (additive tent upsample), COMPOSITE (scene + bloom -> screen).
const POST_VS = /* glsl */`#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos*.5+.5; gl_Position = vec4(aPos,0.,1.); }`;

// 13-tap downsample (Jimenez 2014). uSrcTexel = 1/source size.
const DOWN_FS = /* glsl */`#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uSrc; uniform vec2 uSrcTexel; uniform int uFirst;
vec3 s(vec2 off){ return texture(uSrc, vUv + off*uSrcTexel).rgb; }
float luma(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }
void main(){
  vec3 a=s(vec2(-2,2)), b=s(vec2(0,2)), c=s(vec2(2,2)), d=s(vec2(-2,0)), e=s(vec2(0,0)), f=s(vec2(2,0)),
       g=s(vec2(-2,-2)), h=s(vec2(0,-2)), i=s(vec2(2,-2)), j=s(vec2(-1,1)), k=s(vec2(1,1)), l=s(vec2(-1,-1)), m=s(vec2(1,-1));
  vec3 r;
  if(uFirst == 1){ // Karis average on first pass to kill fireflies
    vec3 g0=(a+b+d+e)*.25, g1=(b+c+e+f)*.25, g2=(d+e+g+h)*.25, g3=(e+f+h+i)*.25, g4=(j+k+l+m)*.25;
    float w0=1./(1.+luma(g0)), w1=1./(1.+luma(g1)), w2=1./(1.+luma(g2)), w3=1./(1.+luma(g3)), w4=1./(1.+luma(g4));
    r = (g0*w0*.125 + g1*w1*.125 + g2*w2*.125 + g3*w3*.125 + g4*w4*.5) / (w0*.125+w1*.125+w2*.125+w3*.125+w4*.5);
  } else {
    r = e*.125 + (a+c+g+i)*.03125 + (b+d+f+h)*.0625 + (j+k+l+m)*.125;
  }
  o = vec4(max(r, 0.), 1.);
}`;

// 3x3 tent upsample, blended additively onto the next larger mip.
const UP_FS = /* glsl */`#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uSrc; uniform vec2 uSrcTexel; uniform float uRadius;
void main(){
  vec2 d = uSrcTexel * uRadius;
  vec3 c = texture(uSrc, vUv).rgb*4.
    + (texture(uSrc, vUv+vec2(-d.x,0)).rgb + texture(uSrc, vUv+vec2(d.x,0)).rgb + texture(uSrc, vUv+vec2(0,-d.y)).rgb + texture(uSrc, vUv+vec2(0,d.y)).rgb)*2.
    + texture(uSrc, vUv+vec2(-d.x,-d.y)).rgb + texture(uSrc, vUv+vec2(d.x,-d.y)).rgb + texture(uSrc, vUv+vec2(-d.x,d.y)).rgb + texture(uSrc, vUv+vec2(d.x,d.y)).rgb;
  o = vec4(c/16., 1.);
}`;

const COMPOSITE_FS = /* glsl */`#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uScene; uniform sampler2D uBloom; uniform vec2 uRes;
uniform float uBloomStrength; uniform float uTime; uniform float uGrain; uniform float uVignette;
uniform vec3 uGlowTint; uniform vec3 uHighTint; uniform vec3 uShadowTint;
uniform vec3 uDiskTint; uniform vec3 uDiskTint2;
uniform float uGlass; uniform float uHoleR; uniform float uCollapse;

const float PI = 3.14159265;
const float CA_MAX_PX = 1.5;        // max radial chroma offset at 1080p corners
const float HALO_MIX = 0.32;        // widen the bloom's soft halo
const float ANAMORPHIC_GAIN = 0.5;  // streak ~= 4% at default bloom 0.08
const float ANAMORPHIC_MAX = 0.05;
const float GRAIN_SHADOW = 1.15;
const float GRAIN_HIGHLIGHT = 0.30;
const float DITHER = 1.0/255.0;
const float FILM_EXPOSURE = 2.25;   // compensate the Hill curve's slower midtone

float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// Compact FXAA on the traced scene (colour + coverage) so the shadow
// silhouette and disk edges stay smooth at interactive resolutions.
vec4 fxaaScene(vec2 uv, vec2 tx){
  vec4 cM = texture(uScene, uv);
  vec4 cN = texture(uScene, uv + vec2(0.0, tx.y));
  vec4 cS = texture(uScene, uv - vec2(0.0, tx.y));
  vec4 cE = texture(uScene, uv + vec2(tx.x, 0.0));
  vec4 cW = texture(uScene, uv - vec2(tx.x, 0.0));
  float lM = luma(cM.rgb) + cM.a;
  float lN = luma(cN.rgb) + cN.a;
  float lS = luma(cS.rgb) + cS.a;
  float lE = luma(cE.rgb) + cE.a;
  float lW = luma(cW.rgb) + cW.a;
  float lMin = min(lM, min(min(lN, lS), min(lE, lW)));
  float lMax = max(lM, max(max(lN, lS), max(lE, lW)));
  float range = lMax - lMin;
  if (range < 0.015 + lMax * 0.06) return cM;
  float gH = abs(lN + lS - 2.0 * lM);
  float gV = abs(lE + lW - 2.0 * lM);
  float w = clamp(max(gH, gV) / max(range, 1e-3), 0.0, 1.0) * 0.55;
  vec4 blur = gH > gV ? (cE + cW + cM * 2.0) * 0.25 : (cN + cS + cM * 2.0) * 0.25;
  return mix(cM, blur, w);
}

// Translucent liquid-glass sphere replacing the opaque shadow in light mode.
// n is the offset from the hole centre (1.0 = shadow edge in screen space).
vec3 liquidGlass(vec2 n, float g, out float ga){
  vec2 dir = n / max(g, 1e-4);
  float light = dot(dir, normalize(vec2(-0.52, 0.85)));
  vec3 body = mix(uDiskTint, vec3(1.0), 0.58);
  float pink = smoothstep(0.05, 0.95, dot(dir, normalize(vec2(0.60, -0.80))));
  body = mix(body, mix(uDiskTint2, vec3(1.0), 0.50), pink * 0.62);
  float rim = smoothstep(0.55, 0.98, g);
  // bright caustic band just inside the rim, stronger toward the light
  float band = exp(-pow((g - 0.80) / 0.07, 2.0)) * (0.28 + 0.72 * smoothstep(-0.55, 0.85, light));
  // crisp specular crescent on the lit rim
  float spec = smoothstep(0.78, 0.93, g) * smoothstep(1.0, 0.90, g) * smoothstep(0.10, 0.90, light);
  float hi = clamp(spec * 0.9 + band * 0.52 + rim * 0.10, 0.0, 1.35);
  vec3 c = body * (0.80 + 0.18 * (1.0 - g)) + vec3(1.0) * hi;
  // faint iridescent edge: blue on one side, pink on the other
  c += mix(mix(uDiskTint, vec3(1.0), 0.3), mix(uDiskTint2, vec3(1.0), 0.3), 0.5 + 0.5 * dir.x) * (rim * 0.16);
  c *= mix(1.0, 0.88, smoothstep(0.84, 1.0, g));
  ga = clamp(0.16 + 0.28 * pow(g, 2.4) + hi * 0.46, 0.0, 0.94);
  return c;
}

// ACES fitted (Stephen Hill): smooth shoulder, less early clipping than plain ACES.
vec3 acesHill(vec3 x){
  const mat3 inMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777);
  const mat3 outMat = mat3(
    1.60475, -0.10208, -0.00327,
   -0.53108,  1.10813, -0.07276,
   -0.07367, -0.00605,  1.07602);
  x = inMat * x;
  vec3 a = x * (x + 0.0245786) - 0.000090537;
  vec3 b = x * (0.983729 * x + 0.4329510) + 0.238081;
  x = a / b;
  x = outMat * x;
  return clamp(x, 0., 1.);
}
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float grainNoise(vec2 p, float t){
  float a = h12(p + vec2(0., 3.7) + t*vec2(17.13, 9.71));
  float b = h12(p*1.37 + vec2(41.9, 7.3) - t*vec2(5.27, 23.11));
  return a + b - 1.0; // triangular, zero mean
}
void main(){
  vec2 res = uRes;
  vec2 p = (vUv - 0.5) * res;
  float r = length(p) / max(0.5*length(res), 1.0);
  vec2 dir = p / max(length(p), 1e-4);
  // captured shadow pixels (raw HDR: pure black, full coverage)
  float coreMask = 0.0;
  if(uGlass > 0.5){
    // screen-space shadow disc (exact circle of radius uHoleR); bright disk
    // light crossing in front of the shadow stays on top of the glass
    vec4 rawC = texture(uScene, vUv);
    float gC = length((vUv - 0.5) * vec2(res.x / res.y, 1.0) / max(uHoleR, 1e-4));
    float inHole = 1.0 - smoothstep(0.995, 1.03, gC);
    float frontDisk = smoothstep(0.05, 0.11, luma(rawC.rgb));
    coreMask = inHole * (1.0 - frontDisk);
  }
  // 3) subtle radial chromatic aberration, sampled from the anti-aliased scene
  vec2 tx = 1.0 / vec2(textureSize(uScene, 0));
  float caAmp = CA_MAX_PX * (res.y / 1080.0) * r * r;
  vec4 sG = fxaaScene(vUv, tx);
  vec4 sR = fxaaScene(vUv + dir * caAmp / res, tx);
  vec4 sB = fxaaScene(vUv - dir * caAmp / res, tx);
  vec3 c = vec3(sR.r, sG.g, sB.b);
  float sceneA = clamp(sG.a, 0.0, 1.0);
  float rawMax = max(sG.r, max(sG.g, sG.b));
  if(uGlass > 0.5){
    // the tracer emits premultiplied coverage; undo it so the pastel vortex
    // keeps its colour where coverage fades instead of collapsing to charcoal
    c = vec3(
      sR.r / max(clamp(sR.a, 0.0, 1.0), 0.04),
      sG.g / max(sceneA, 0.04),
      sB.b / max(clamp(sB.a, 0.0, 1.0), 0.04)
    );
    c = min(c, vec3(4.0));
  }
  vec3 bloomRaw = texture(uBloom, vUv).rgb;
  float bloomLum = max(bloomRaw.r, max(bloomRaw.g, bloomRaw.b));

  float s = clamp(uBloomStrength, 0., 1.);
  // bloom tinted to the active theme palette so the glow hugging the vortex
  // rim falls off blue-violet, as in the reference
  vec3 b = bloomRaw * uGlowTint;

  // 1) wide soft halo: 8-tap ring on the bloom mip, energy-preserving mix
  vec2 hs = 10.0 * vec2(1.0/res.x, 1.0/res.y);
  vec3 halo = texture(uBloom, vUv + vec2(hs.x, 0.)).rgb + texture(uBloom, vUv - vec2(hs.x, 0.)).rgb
            + texture(uBloom, vUv + vec2(0., hs.y)).rgb + texture(uBloom, vUv - vec2(0., hs.y)).rgb
            + texture(uBloom, vUv + hs*0.7071).rgb + texture(uBloom, vUv - hs*0.7071).rgb
            + texture(uBloom, vUv + vec2(hs.x, -hs.y)*0.7071).rgb
            + texture(uBloom, vUv + vec2(-hs.x, hs.y)*0.7071).rgb;
  b = mix(b, halo*0.125, HALO_MIX);

  // gentle anamorphic horizontal streak: 9 taps, very subtle
  vec2 st = vec2(6.0/res.x, 0.0);
  vec3 streak = texture(uBloom, vUv + st*4.0).rgb + texture(uBloom, vUv + st*3.0).rgb
              + texture(uBloom, vUv + st*2.0).rgb + texture(uBloom, vUv + st).rgb
              + texture(uBloom, vUv).rgb
              + texture(uBloom, vUv - st).rgb + texture(uBloom, vUv - st*2.0).rgb
              + texture(uBloom, vUv - st*3.0).rgb + texture(uBloom, vUv - st*4.0).rgb;
  c = mix(c, b, s);
  c += streak * (1.0/9.0) * min(s * ANAMORPHIC_GAIN, ANAMORPHIC_MAX);

  // 2) filmic tonemap + grading
  c *= FILM_EXPOSURE;
  c = acesHill(c);
  float l = luma(c);
  vec3 chroma = c - vec3(l);
  c = clamp(vec3(l) + chroma * (1.04 + 0.06*smoothstep(0.45, 0.95, l)), 0., 1.);
  c = pow(c, vec3(1.0/2.2));

  // glass mode: where the traced scene is empty, bloom supplies a pastel halo
  // colour so the coverage alpha never composites as dark smoke
  if(uGlass > 0.5){
    vec3 halo = acesHill(b * (FILM_EXPOSURE * 1.6));
    halo = pow(clamp(halo, 0., 1.), vec3(1.0/2.2));
    float empty = 1.0 - smoothstep(0.004, 0.035, rawMax);
    c = mix(c, max(c, halo), empty);
  }

  // 透明背景画面的覆盖率：黑洞阴影 / 吸积盘不透明，外圈只留柔和辉光
  float ld = luma(c);
  float brightA = smoothstep(0.06, 0.26, ld);
  float glowA = smoothstep(0.025, 0.4, bloomLum);
  float alpha = uGlass > 0.5
    ? clamp(max(sceneA, glowA), 0., 1.)
    : clamp(max(sceneA, max(brightA, glowA)), 0., 1.);

  // lifted theme-tinted blacks (only inside the opaque hole) + theme highlights
  c += uShadowTint * (1.0 - smoothstep(0.0, 0.34, ld));
  c *= mix(vec3(1.0), uHighTint, smoothstep(0.45, 1.0, ld));

  // light theme: swap the opaque shadow for a translucent liquid-glass sphere
  if(coreMask > 0.001){
    vec2 n = (vUv - 0.5) * vec2(res.x / res.y, 1.0) / max(uHoleR, 1e-4);
    float g = length(n);
    float ga;
    vec3 glass = liquidGlass(n, g, ga) + b * 0.22;
    c = mix(c, glass, coreMask);
    alpha = mix(alpha, ga, coreMask);
  }

  // Eclipse the glass core in both palettes; preserve the warped disk outside it.
  if (uCollapse > 0.) {
    float radius = length(p) / max(uHoleR * res.y, 1e-4);
    float shadow = uCollapse * (1.0 - smoothstep(0.96, 1.03, radius));
    float rim = uCollapse * exp(-abs(radius - 1.0) * 12.0);
    c = mix(c, vec3(0.003, 0.005, 0.022), shadow) + rim * uGlowTint;
    alpha = max(alpha, max(shadow, rim));
  }

  // 5) natural cos^4 vignette, aspect aware
  float aspect = res.x / res.y;
  vec2 vq = (vUv - 0.5) * vec2(aspect, 1.0);
  float vr = length(vq) / max(0.5*length(vec2(aspect, 1.0)), 1e-4);
  float cv = cos(clamp(vr, 0., 1.) * PI * 0.5);
  float vig = cv*cv; vig *= vig;
  c *= mix(1.0, vig, clamp(uVignette, 0., 1.));

  // 4) fine grain + 8-bit dither, masked to visible pixels so the page shows through cleanly
  float t = floor(uTime * 24.0);
  float g = grainNoise(gl_FragCoord.xy, t);
  float w = mix(GRAIN_SHADOW, GRAIN_HIGHLIGHT, smoothstep(0.0, 0.62, luma(c)));
  c += g * uGrain * w * 0.7 * alpha;
  vec3 d = vec3(h12(gl_FragCoord.xy + vec2(11.3, 0.7)),
                h12(gl_FragCoord.xy + vec2(53.1, 9.2)),
                h12(gl_FragCoord.xy + vec2(87.7, 21.5))) - 0.5;
  c += d * DITHER * alpha;
  c = clamp(c, 0., 1.);
  o = vec4(c * alpha, alpha);
}`;

// src/renderer.js
// WebGL2 renderer: scene (geodesic tracer) -> HDR target -> bloom chain -> filmic composite.


const DEFAULTS = {
  steps: 300, doppler: 0.85, lensing: 1, exposure: 1.0,
  diskInner: 3.0, diskOuter: 14.0, diskTemp: 6500, diskGain: 1.0,
  starDensity: 1.0, nebula: 1.0,
  bloom: 0.08, bloomRadius: 1.0, grain: 0.035, vignette: 0.55,
  fov: 55, scale: 1.0, bloomLevels: 6,
  diskTint: [1, 1, 1], glowTint: [0.82, 0.86, 1.18],
  highTint: [0.97, 0.99, 1.05], shadowTint: [0.004, 0.009, 0.026],
  diskTint2: [1, 0.78, 0.88], glass: 0, collapse: 0,
};

function compile(gl, type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s); const lines = src.split('\n');
    const m = /0:(\d+)/.exec(log); const ln = m ? +m[1] : 0;
    throw new Error('shader compile error: ' + log + '\n' + lines.slice(Math.max(0, ln - 4), ln + 2).map((l, i) => (ln - 3 + i) + ': ' + l).join('\n'));
  }
  return s;
}
function program(gl, vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs)); gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'aPos'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link error: ' + gl.getProgramInfoLog(p));
  const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
  return { p, u };
}

class Renderer {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opts.preserveDrawingBuffer, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 not available');
    this.gl = gl;
    this.half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    gl.getExtension('OES_texture_float_linear');
    this.trace = program(gl, TRACE_VS, TRACE_FS);
    this.down = program(gl, POST_VS, DOWN_FS);
    this.up = program(gl, POST_VS, UP_FS);
    this.comp = program(gl, POST_VS, COMPOSITE_FS);
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.targets = null; this.size = [0, 0];
  }
  _target(w, h) {
    const gl = this.gl; const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, this.half ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, this.half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return { tex, fb, w, h };
  }
  _resize(w, h, scale, bloomLevels) {
    const levels = Math.max(2, Math.min(7, bloomLevels || 6));
    const sw = Math.max(2, Math.round(w * scale)), sh = Math.max(2, Math.round(h * scale));
    if (this.targets && this.size[0] === w && this.size[1] === h && this.scale === scale && this.bloomLevels === levels) return;
    const gl = this.gl;
    if (this.targets) for (const t of [this.targets.scene, ...this.targets.mips]) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fb); }
    const mips = []; let mw = sw, mh = sh;
    for (let i = 0; i < levels && mw > 8 && mh > 8; i++) { mw = Math.max(1, mw >> 1); mh = Math.max(1, mh >> 1); mips.push(this._target(mw, mh)); }
    this.targets = { scene: this._target(sw, sh), mips }; this.size = [w, h]; this.scale = scale; this.bloomLevels = levels;
  }
  _draw(prog, target, uniforms) {
    const gl = this.gl; gl.useProgram(prog.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fb : null);
    gl.viewport(0, 0, target ? target.w : this.canvas.width, target ? target.h : this.canvas.height);
    let unit = 0;
    for (const [k, v] of Object.entries(uniforms)) {
      const loc = prog.u[k]; if (loc == null) continue;
      if (v && v.tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.tex); gl.uniform1i(loc, unit++); }
      else if (typeof v === 'number') (k === 'uSteps' || k === 'uFirst') ? gl.uniform1i(loc, v) : gl.uniform1f(loc, v);
      else if (v.length === 2) gl.uniform2fv(loc, v); else if (v.length === 3) gl.uniform3fv(loc, v); else if (v.length === 9) gl.uniformMatrix3fv(loc, false, v);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /** cam: {pos:[x,y,z], target:[x,y,z], roll (rad), fov (deg)}; p: params (see DEFAULTS); time in seconds */
  render(time, cam, params = {}) {
    const p = { ...DEFAULTS, ...params };
    const w = this.canvas.width, h = this.canvas.height; this._resize(w, h, p.scale, p.bloomLevels);
    const { scene, mips } = this.targets;
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const basis = cameraBasis(cam.pos, cam.target || [0, 0, 0], cam.roll || 0);
    const camD = Math.max(1, Math.hypot(cam.pos[0], cam.pos[1], cam.pos[2]));
    const holeR = (2.598 / camD) / (2 * Math.tan((cam.fov ?? p.fov) * Math.PI / 360));
    this._draw(this.trace, scene, {
      uRes: [scene.w, scene.h], uTime: time, uCamPos: cam.pos, uCamBasis: basis, uFov: (cam.fov ?? p.fov) * Math.PI / 180,
      uSteps: p.steps, uDoppler: p.doppler, uLensing: p.lensing, uExposure: p.exposure,
      uDiskInner: p.diskInner, uDiskOuter: p.diskOuter, uDiskTemp: p.diskTemp, uDiskGain: p.diskGain,
      uCollapse: p.collapse, uHoleR: holeR,
      uStarDensity: p.starDensity, uNebula: p.nebula, uDiskTint: p.diskTint, uDiskTint2: p.diskTint2, uGlass: p.glass,
    });
    let src = scene;
    mips.forEach((m, i) => { this._draw(this.down, m, { uSrc: src, uSrcTexel: [1 / src.w, 1 / src.h], uFirst: i === 0 ? 1 : 0 }); src = m; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = mips.length - 1; i > 0; i--) this._draw(this.up, mips[i - 1], { uSrc: mips[i], uSrcTexel: [1 / mips[i].w, 1 / mips[i].h], uRadius: p.bloomRadius });
    gl.disable(gl.BLEND);
    this._draw(this.comp, null, {
      uScene: scene, uBloom: mips[0], uRes: [w, h], uBloomStrength: p.bloom, uTime: time,
      uGrain: p.grain, uVignette: p.vignette,
      uGlowTint: p.glowTint, uHighTint: p.highTint, uShadowTint: p.shadowTint,
      uDiskTint: p.diskTint, uDiskTint2: p.diskTint2, uGlass: p.glass, uHoleR: holeR, uCollapse: p.collapse,
    });
  }
}

function cameraBasis(pos, target, roll) {
  const f = norm(sub(target, pos));
  let r = norm(cross(f, [0, 1, 0])); if (!isFinite(r[0])) r = [1, 0, 0];
  let u = cross(r, f);
  const c = Math.cos(roll), s = Math.sin(roll);
  const r2 = add(scale(r, c), scale(u, s)), u2 = add(scale(u, c), scale(r, -s));
  return [...r2, ...u2, ...f];
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };

// src/presets.js
// Curated looks for the renderer. Each preset also carries sensible camera defaults.
// diskTemp is the peak rest-frame temperature (Kelvin); exposure is the tracer multiplier.
const PRESETS = {
  interstellar: {
    diskTemp: 4800, diskGain: 1.15, exposure: 0.42, doppler: 0.35,
    bloom: 0.12, bloomRadius: 1.1, nebula: 0.75, starDensity: 1.0,
    diskInner: 3.0, diskOuter: 14.0, grain: 0.03, vignette: 0.5,
    distance: 26, elevation: 8, fov: 55,
  },
  quasar: {
    diskTemp: 11000, diskGain: 2.2, exposure: 0.36, doppler: 1.0,
    bloom: 0.14, bloomRadius: 1.3, nebula: 1.35, starDensity: 1.2,
    diskInner: 3.0, diskOuter: 16.0, grain: 0.035, vignette: 0.58,
    distance: 24, elevation: 14, fov: 52,
  },
  ember: {
    diskTemp: 3300, diskGain: 1.35, exposure: 0.46, doppler: 0.5,
    bloom: 0.14, bloomRadius: 1.2, nebula: 0.7, starDensity: 0.8,
    diskInner: 3.0, diskOuter: 12.0, grain: 0.045, vignette: 0.62,
    distance: 22, elevation: 5, fov: 60,
  },
  ice: {
    diskTemp: 12000, diskGain: 0.95, exposure: 0.3, doppler: 0.7,
    bloom: 0.1, bloomRadius: 1.0, nebula: 0.25, starDensity: 1.35,
    diskInner: 3.0, diskOuter: 15.0, grain: 0.03, vignette: 0.52,
    distance: 27, elevation: 10, fov: 55,
  },
  noir: {
    diskTemp: 7200, diskGain: 0.9, exposure: 0.58, doppler: 0.0,
    bloom: 0.05, bloomRadius: 1.0, nebula: 0.1, starDensity: 1.15,
    diskInner: 3.0, diskOuter: 13.0, grain: 0.055, vignette: 0.72,
    distance: 25, elevation: 4, fov: 56,
  },
};

// src/event-horizon.js
const QUALITY = {
  low: { scale: 0.5, steps: 160 },
  medium: { scale: 0.75, steps: 240 },
  high: { scale: 1.0, steps: 300 },
};
const OBSERVED = ['preset', 'distance', 'elevation', 'fov', 'auto-rotate', 'interactive', 'quality', 'disk-temp', 'doppler', 'bloom', 'exposure', 'paused'];
const CAMERA_KEYS = ['distance', 'elevation', 'azimuth', 'fov'];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const num = (v, d) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };

const TEMPLATE = `
<style>
  :host { display: block; position: relative; width: 100%; height: 100%; background: transparent; overflow: hidden; touch-action: none; }
  canvas { display: block; width: 100%; height: 100%; background: transparent; cursor: grab; }
  canvas:active { cursor: grabbing; }
  .fallback { position: absolute; inset: 0; display: grid; place-items: center; padding: 2rem; box-sizing: border-box;
    color: #c7c4bd; background: radial-gradient(circle at 50% 42%, #12100d 0%, #050505 70%);
    font: 13px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; text-align: center; letter-spacing: .02em; }
  .fallback strong { display: block; margin-bottom: .45rem; color: #ece6d8; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; font-size: 11px; }
  [hidden] { display: none !important; }
</style>
<canvas part="canvas" aria-label="Real-time black hole renderer"></canvas>
<div class="fallback" hidden><div><strong>event-horizon</strong>WebGL2 is unavailable in this browser.<br>Enable hardware acceleration or try a current browser.</div></div>
`;

function presetParts(name) {
  const src = PRESETS[name] || PRESETS.interstellar || {};
  const params = { ...src };
  const camera = {};
  for (const k of CAMERA_KEYS) if (k in params) { camera[k] = params[k]; delete params[k]; }
  return { params, camera };
}

class EventHorizonElement extends HTMLElement {
  static get observedAttributes() { return OBSERVED; }

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = TEMPLATE;
    this.canvas = root.querySelector('canvas');
    this._fallback = root.querySelector('.fallback');
    this._renderer = null;
    this._connected = false;
    this._ready = false;
    this._params = { ...DEFAULTS };
    this._camera = { distance: 26, elevation: 8, azimuth: 0, fov: 55, roll: 0 };
    this._qualityName = 'medium';
    this._baseScale = QUALITY.medium.scale;
    this._dprCap = 0;   // 0 = derive from quality; setTier overrides
    this._fpsCap = 0;   // 0 = uncapped; setTier overrides
    this._lastDraw = 0;
    this._autoRotate = 3;
    this._interactive = true;
    this._paused = false;
    this._visible = true;
    this._docHidden = typeof document !== 'undefined' && document.hidden;
    this._reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._time = 0;
    this._raf = 0;
    this._last = 0;
    this._dragging = false;
    this._pointers = new Map();
    this._pinch = 0;
    this._azVel = 0;
    this._elVel = 0;
    this._moveAt = 0;
    this._qStart = 0;
    this._qCount = 0;
    this._qTotal = 0;
    this._onTick = this._onTick.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._onVisibility = this._onVisibility.bind(this);
  }

  connectedCallback() {
    if (this._connected) return;
    this._connected = true;
    this._syncAttributes();
    this._syncSize();
    this._observe();
    this._listen();
    try {
      this._renderer = new Renderer(this.canvas, { preserveDrawingBuffer: true });
      // A paused element defers its first frame: the page controller
      // picks a quality tier first, so no throwaway full-cost frame
      // is ever rendered at the wrong settings.
      if (!this._paused) this._draw(this._time);
    } catch (err) { this._failed(err); return; }
    this._ready = true;
    this.dispatchEvent(new CustomEvent('ready', {
      detail: { renderer: this._renderer, params: this.params, camera: this.camera },
      bubbles: true, composed: true,
    }));
    this._updateLoop();
  }

  disconnectedCallback() {
    this._connected = false;
    this._ready = false;
    this._stop();
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
    if (this._io) { this._io.disconnect(); this._io = null; }
    document.removeEventListener('visibilitychange', this._onVisibility);
    if (this._onResize) { window.removeEventListener('resize', this._onResize); this._onResize = null; }
    const c = this.canvas;
    c.removeEventListener('pointerdown', this._onPointerDown);
    c.removeEventListener('pointermove', this._onPointerMove);
    c.removeEventListener('pointerup', this._onPointerUp);
    c.removeEventListener('pointercancel', this._onPointerUp);
    c.removeEventListener('wheel', this._onWheel);
    this._destroyRenderer();
  }

  _failed(err) {
    this._stop();
    this._destroyRenderer();
    this._ready = false;
    if (this._fallback) {
      this._fallback.hidden = false;
      if (!/WebGL2/i.test(String(err && err.message))) {
        const line = document.createElement('div');
        line.style.marginTop = '.8rem';
        line.style.opacity = '.72';
        line.textContent = String((err && err.message) || err);
        this._fallback.querySelector('div').appendChild(line);
      }
    }
    this.dispatchEvent(new CustomEvent('error', { detail: { error: err }, bubbles: true, composed: true }));
  }

  _destroyRenderer() {
    if (!this._renderer) return;
    const gl = this._renderer.gl;
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
    this._renderer = null;
  }

  _syncSize() {
    if (!this.isConnected) return;
    // layout size, not the transformed bounding rect: an ancestor scale
    // animation would otherwise shrink the render buffer permanently
    const cw = Math.max(1, Math.round(this.clientWidth || 1));
    const ch = Math.max(1, Math.round(this.clientHeight || 1));
    const dprCap = this._dprCap || 1.5 * this._baseScale;
    const dpr = clamp(typeof devicePixelRatio === 'number' ? devicePixelRatio : 1, 0.5, dprCap);
    const w = Math.max(2, Math.round(cw * dpr));
    const h = Math.max(2, Math.round(ch * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  _observe() {
    this._ro = new ResizeObserver(() => { this._syncSize(); this._drawOnDemand(); });
    this._ro.observe(this);
    if (typeof IntersectionObserver !== 'undefined') {
      this._io = new IntersectionObserver((entries) => {
        this._visible = entries.some((e) => e.isIntersecting);
        this._updateLoop();
      }, { threshold: 0.01 });
      this._io.observe(this);
    }
    document.addEventListener('visibilitychange', this._onVisibility);
    this._onResize = () => { this._syncSize(); this._drawOnDemand(); };
    window.addEventListener('resize', this._onResize);
  }

  _onVisibility() {
    this._docHidden = document.hidden;
    this._updateLoop();
  }

  _syncAttributes() {
    const qn = (this.getAttribute('quality') || 'medium').toLowerCase();
    this._setQuality(qn, false);
    this._applyPreset(this.getAttribute('preset') || 'interstellar', false);
    for (const name of OBSERVED) {
      if (name === 'preset' || name === 'quality') continue;
      if (this.hasAttribute(name)) this._applyAttribute(name, this.getAttribute(name), false);
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (!this._connected || oldValue === newValue) return;
    if (name === 'preset') {
      this._applyPreset(newValue || 'interstellar', false);
      for (const attr of OBSERVED) {
        if (attr !== 'preset' && this.hasAttribute(attr)) this._applyAttribute(attr, this.getAttribute(attr), false);
      }
      this._drawOnDemand();
    } else {
      this._applyAttribute(name, newValue);
    }
    this._updateLoop();
  }

  _applyPreset(name, redraw = true) {
    const { params, camera } = presetParts(name);
    this._params = { ...DEFAULTS, ...params };
    this._params.steps = (QUALITY[this._qualityName] || QUALITY.medium).steps;
    this._params.scale = this._baseScale;
    this._camera = { distance: 26, elevation: 8, azimuth: 0, fov: 55, roll: (this._camera && this._camera.roll) || 0, ...camera };
    if (redraw) this._drawOnDemand();
  }

  _setQuality(name, redraw = true) {
    const q = QUALITY[name] || QUALITY.medium;
    this._qualityName = QUALITY[name] ? name : 'medium';
    this._baseScale = q.scale;
    this._params.steps = q.steps;
    this._params.scale = q.scale;
    this._syncSize();
    if (redraw) this._drawOnDemand();
  }

  _applyAttribute(name, value, redraw = true) {
    switch (name) {
      case 'preset': this._applyPreset(value || 'interstellar', redraw); break;
      case 'distance': this._camera.distance = clamp(num(value, this._camera.distance), 4, 100); break;
      case 'elevation': this._camera.elevation = clamp(num(value, this._camera.elevation), -85, 85); break;
      case 'fov': this._camera.fov = clamp(num(value, this._camera.fov), 20, 100); break;
      case 'auto-rotate': this._autoRotate = value === '' ? 3 : clamp(num(value, 3), 0, 90); break;
      case 'interactive': this._interactive = !(value === 'false' || value === '0'); break;
      case 'quality': this._setQuality(value || 'medium', redraw); return;
      case 'disk-temp': this._params.diskTemp = clamp(num(value, this._params.diskTemp), 1000, 20000); break;
      case 'doppler': this._params.doppler = clamp(num(value, this._params.doppler), 0, 1); break;
      case 'bloom': this._params.bloom = clamp(num(value, this._params.bloom), 0, 1); break;
      case 'exposure': this._params.exposure = clamp(num(value, this._params.exposure), 0.01, 4); break;
      case 'paused':
        this._paused = this.hasAttribute('paused');
        this._updateLoop();
        return;
      default: return;
    }
    if (redraw) this._drawOnDemand();
  }

  _updateLoop() {
    if (!this._renderer) return;
    if (!this._paused && this._visible && !this._docHidden) this._start();
    else this._stop();
  }

  _start() {
    if (this._raf || !this._renderer) return;
    this._last = 0;
    this._qStart = 0;
    this._qCount = 0;
    this._qTotal = 0;
    this._raf = requestAnimationFrame(this._onTick);
  }

  _stop() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._last = 0;
    this._azVel = 0;
    this._elVel = 0;
  }

  _onTick(ms) {
    if (!this._renderer) { this._raf = 0; return; }
    if (this._paused || !this._visible || this._docHidden) { this._raf = 0; return; }
    const now = ms / 1000;
    let dt = this._last ? now - this._last : 0;
    dt = clamp(dt, 0, 0.1);
    this._last = now;
    this._time += dt;
    if (!this._dragging) {
      if (this._autoRotate && !this._reduced) this._camera.azimuth += this._autoRotate * dt;
      if (Math.abs(this._azVel) > 0.15 || Math.abs(this._elVel) > 0.15) {
        this._camera.azimuth += this._azVel * dt;
        this._camera.elevation = clamp(this._camera.elevation + this._elVel * dt, -85, 85);
        const decay = Math.exp(-4.5 * dt);
        this._azVel *= decay;
        this._elVel *= decay;
      }
    }
    // Frame-rate cap for the low tiers: time and rotation keep
    // advancing, but the expensive ray trace runs less often.
    if (this._fpsCap && now - this._lastDraw < 1 / this._fpsCap - 0.002) {
      this._raf = requestAnimationFrame(this._onTick);
      return;
    }
    this._lastDraw = now;
    try { this._draw(this._time); } catch (err) { this._failed(err); return; }
    // Once compressed, spin the cached image with the orbit instead of tracing it again.
    this._raf = this._params.collapse === 1 ? 0 : requestAnimationFrame(this._onTick);
  }

  // Quality tiers are owned by the page-level controller (it measures
  // real frame rate and steps between tiers with hysteresis), so the
  // element no longer rescales itself behind its back.
  setTier(tier) {
    if (!tier) return this;
    if (tier.scale != null) { this._baseScale = tier.scale; this._params.scale = tier.scale; }
    if (tier.steps != null) this._params.steps = tier.steps;
    if (tier.bloomLevels != null) this._params.bloomLevels = tier.bloomLevels;
    this._dprCap = tier.dpr || 0;
    this._fpsCap = tier.fps || 0;
    this._lastDraw = 0;
    this._syncSize();
    this._drawOnDemand();
    return this;
  }

  _position() {
    const d = this._camera.distance;
    const el = this._camera.elevation * Math.PI / 180;
    const az = this._camera.azimuth * Math.PI / 180;
    const ce = Math.cos(el);
    return [d * ce * Math.sin(az), d * Math.sin(el), d * ce * Math.cos(az)];
  }

  _draw(time) {
    this._renderer.render(time, { pos: this._position(), target: [0, 0, 0], fov: this._camera.fov, roll: (this._camera.roll || 0) * Math.PI / 180 }, this._params);
  }

  _drawOnDemand() {
    if (!this._renderer || !this._visible || this._docHidden) return;
    try { this._draw(this._time); } catch (err) { this._failed(err); }
  }

  _listen() {
    const c = this.canvas;
    c.addEventListener('pointerdown', this._onPointerDown);
    c.addEventListener('pointermove', this._onPointerMove);
    c.addEventListener('pointerup', this._onPointerUp);
    c.addEventListener('pointercancel', this._onPointerUp);
    c.addEventListener('wheel', this._onWheel, { passive: false });
  }

  _pointerDistance() {
    const p = [...this._pointers.values()];
    if (p.length < 2) return 0;
    return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
  }

  _onPointerDown(e) {
    if (!this._interactive || (e.pointerType === 'mouse' && e.button !== 0)) return;
    this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
    if (this._pointers.size === 1) {
      this._dragging = true;
      this._azVel = 0;
      this._elVel = 0;
      this._moveAt = performance.now();
    } else {
      this._pinch = this._pointerDistance();
    }
    e.preventDefault();
  }

  _onPointerMove(e) {
    const prev = this._pointers.get(e.pointerId);
    if (!prev) return;
    const x = e.clientX, y = e.clientY;
    if (this._pointers.size === 1) {
      const now = performance.now();
      const dt = Math.max(8, now - this._moveAt) / 1000;
      const dx = x - prev.x, dy = y - prev.y, k = 0.22;
      this._camera.azimuth -= dx * k;
      this._camera.elevation = clamp(this._camera.elevation + dy * k, -85, 85);
      this._azVel = clamp(-dx * k / dt, -240, 240);
      this._elVel = clamp(dy * k / dt, -180, 180);
      this._moveAt = now;
      this._drawOnDemand();
    }
    this._pointers.set(e.pointerId, { x, y });
    if (this._pointers.size >= 2) {
      const d = this._pointerDistance();
      if (this._pinch > 0 && d > 0) {
        this._camera.distance = clamp(this._camera.distance * this._pinch / d, 4, 100);
        this._drawOnDemand();
      }
      this._pinch = d;
    }
    e.preventDefault();
  }

  _onPointerUp(e) {
    this._pointers.delete(e.pointerId);
    try { this.canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (this._pointers.size === 0) {
      this._dragging = false;
      if (performance.now() - this._moveAt > 90) { this._azVel = 0; this._elVel = 0; }
    } else if (this._pointers.size === 1) {
      this._dragging = true;
      this._moveAt = performance.now();
      this._azVel = 0;
      this._elVel = 0;
      this._pinch = 0;
    } else {
      this._pinch = this._pointerDistance();
    }
  }

  _onWheel(e) {
    if (!this._interactive) return;
    e.preventDefault();
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
    this._camera.distance = clamp(this._camera.distance * Math.exp(dy * 0.0012), 4, 100);
    this._drawOnDemand();
  }

  // Scroll samples share the running renderer's frame budget, even on the low tier.
  set collapse(value) {
    if (value === this._params.collapse) return;
    this._params.collapse = value;
    this._updateLoop();
  }

  get params() { return { ...this._params }; }
  set params(v) {
    if (v && typeof v === 'object') {
      Object.assign(this._params, v);
      this._drawOnDemand();
    }
  }

  get camera() { return { ...this._camera }; }

  setParams(v) { this.params = v; return this; }

  setPreset(name) {
    this._applyPreset(name || 'interstellar');
    return this;
  }

  setCamera(c = {}) {
    if (!c || typeof c !== 'object') return this;
    if (c.distance != null) this._camera.distance = clamp(num(c.distance, this._camera.distance), 4, 100);
    if (c.elevation != null) this._camera.elevation = clamp(num(c.elevation, this._camera.elevation), -85, 85);
    if (c.azimuth != null) this._camera.azimuth = num(c.azimuth, this._camera.azimuth);
    if (c.fov != null) this._camera.fov = clamp(num(c.fov, this._camera.fov), 20, 100);
    if (c.roll != null) this._camera.roll = clamp(num(c.roll, this._camera.roll || 0), -60, 60);
    this._drawOnDemand();
    return this;
  }

  renderFrame(t) {
    this._time = Number.isFinite(+t) ? +t : this._time;
    if (this._renderer) {
      this._draw(this._time);
      this._renderer.gl.finish();
    }
    return this;
  }

  async screenshot() {
    if (!this._renderer) throw new Error('event-horizon is not ready');
    this._draw(this._time);
    this._renderer.gl.finish();
    if (this.canvas.toBlob) {
      return await new Promise((resolve, reject) => this.canvas.toBlob((b) => b ? resolve(b) : reject(new Error('screenshot failed')), 'image/png'));
    }
    const data = this.canvas.toDataURL('image/png');
    return await (await fetch(data)).blob();
  }
}

let horizonSeq = 0;

export function defineEventHorizon() {
  if (typeof customElements === 'undefined') return 'event-horizon';
  const existing = customElements.get('event-horizon');
  if (!existing) {
    customElements.define('event-horizon', EventHorizonElement);
    return 'event-horizon';
  }
  if (existing === EventHorizonElement) return 'event-horizon';
  // Dev HMR keeps the custom-element registry across module reloads; register
  // the fresh module's class under a unique tag so new shaders take effect.
  let name = '';
  do {
    horizonSeq += 1;
    name = `event-horizon-${horizonSeq}`;
  } while (customElements.get(name));
  customElements.define(name, EventHorizonElement);
  return name;
}
