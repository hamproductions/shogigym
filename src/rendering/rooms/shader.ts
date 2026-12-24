import { UNIT } from './kit'
import { COARSE, FINE } from './tiles'

export const PORTALS = 4
export const LAMPS = 3
export const BLOCKS = 24
const LAYERS = FINE.length + COARSE.length
const METRE = UNIT.toFixed(5)

export const vertexShader = /* glsl */ `
attribute vec4 aTint;
attribute vec4 aMat;
uniform float uLife;
varying vec3 vAt;
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
varying vec4 vTint;
flat varying vec4 vMat;
void main() {
  vec3 p = position;
  if (mod(floor(aMat.w / 4.0), 2.0) > 0.5) {
    float phase = p.x * 0.31 + p.z * 0.23 + p.y * 0.17;
    p.x += sin(uLife * 1.3 + phase) * 0.1;
    p.y += sin(uLife * 1.7 + phase * 1.3) * 0.07;
  }
  vAt = p / ${METRE};
  vNormal = normal;
  vUv = uv;
  vTint = aTint;
  vMat = aMat;
  vEye = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz) / ${METRE};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const uniforms = /* glsl */ `
precision highp sampler2DArray;
uniform sampler2DArray uFine;
uniform sampler2DArray uCoarse;
uniform sampler2D uSoft;
uniform float uBump[${LAYERS}];
uniform float uSheen[${LAYERS}];
uniform vec3 uIndoorUp;
uniform vec3 uIndoorDown;
uniform vec3 uOutdoorUp;
uniform vec3 uOutdoorDown;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;
uniform float uCorner;
uniform vec4 uPortal[${PORTALS}];
uniform vec3 uPortalFacing[${PORTALS}];
uniform vec3 uPortalColor[${PORTALS}];
uniform vec4 uLamp[${LAMPS}];
uniform vec3 uLampColor[${LAMPS}];
uniform vec4 uLampShade;
uniform float uLampShadeY;
uniform vec3 uSun;
uniform vec3 uSunColor;
uniform vec4 uGate;
uniform vec2 uEave;
uniform vec4 uCanopy;
uniform float uCanopyX;
uniform vec3 uPaper;
uniform vec3 uKey;
uniform vec4 uKeyAt;
uniform vec4 uHaze;
uniform vec4 uBlock[${BLOCKS}];
uniform vec4 uBlockHalf[${BLOCKS}];
uniform int uBlocks;
uniform float uLife;
varying vec3 vAt;
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
varying vec4 vTint;
flat varying vec4 vMat;
`

const shadows = /* glsl */ `
float flag(float bit) {
  return step(0.5, mod(floor(vMat.w / bit), 2.0));
}

float boxDistance(vec3 p, vec4 centre, vec4 size) {
  vec3 d = abs(p - centre.xyz) - size.xyz;
  return length(max(d, 0.0)) + min(max(d.x, max(d.y, d.z)), 0.0) - centre.w;
}

float contact(vec3 p, vec3 toLight) {
  float open = 1.0;
  for (int i = 0; i < ${BLOCKS}; i++) {
    if (i >= uBlocks) break;
    float lift = max(uBlock[i].y + uBlockHalf[i].y - p.y, 0.0);
    float near = max(boxDistance(p, uBlock[i], uBlockHalf[i]), 0.0);
    float edge = 0.8 * exp(-near / 0.018) + 0.47 * exp(-near / 0.09);
    float soft = exp(-max(boxDistance(p + toLight * lift * 0.8, uBlock[i], uBlockHalf[i]), 0.0) / (0.06 + lift * 0.3));
    open *= 1.0 - uBlockHalf[i].w * (0.3 * edge + 0.36 * soft);
  }
  return open;
}

float corner(vec3 p, vec3 n) {
  vec3 lo = max(p - uRoomMin, 0.0);
  vec3 hi = max(uRoomMax - p, 0.0);
  vec3 free = 1.0 - abs(n);
  float inside = step(uRoomMin.x - 0.05, p.x) * step(p.x, uRoomMax.x + 0.05) * step(uRoomMin.z - 0.05, p.z) * step(p.z, uRoomMax.z + 0.05);
  vec3 dark = (exp(-lo / 0.42) + exp(-hi / 0.42)) * free;
  float rise = mix(1.0, 0.62, smoothstep(0.9, uRoomMax.y, p.y));
  return (1.0 - inside * uCorner * min(dark.x + dark.y * 0.8 + dark.z, 1.0)) * mix(1.0, rise, inside);
}

float leaves(vec3 p) {
  if (uCanopy.w <= 0.0 || p.x > uCanopyX) return 1.0;
  float far = uCanopyX - p.x;
  vec3 q = p + uSun * (far / uSun.x);
  float crown = 1.0 - smoothstep(0.5, 1.0, length((q.zy - uCanopy.xy) / uCanopy.zw));
  vec2 at = q.zy * 0.83 + vec2(sin(uLife * 0.7), cos(uLife * 0.9)) * 0.005;
  float blur = 0.6 + far * 0.45;
  float spots = texture(uSoft, at, blur).b + texture(uSoft, at.yx * 1.63 + 0.31, blur).b * 0.7;
  float twig = 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.03 + far * 0.004, abs(texture(uSoft, q.zy * 0.21, blur).r - 0.5)));
  return mix(1.0, smoothstep(0.2, 0.85, spots) * twig, crown * 0.9);
}

float sunlight(vec3 p) {
  if (uSunColor.r + uSunColor.g <= 0.0) return 0.0;
  float lit = 1.0;
  float t = (uGate.x - p.x) / uSun.x;
  if (t > 0.0) {
    vec3 h = p + uSun * t;
    float soft = 0.004 + t * 0.012;
    lit *= smoothstep(0.1, 0.18, t);
    lit *= smoothstep(uGate.y - soft, uGate.y + soft, h.z) * (1.0 - smoothstep(uGate.z - soft, uGate.z + soft, h.z));
    lit *= 1.0 - smoothstep(uGate.w - soft, uGate.w + soft, h.y);
    lit *= smoothstep(-soft, soft, h.y);
  }
  float te = (uEave.x - p.x) / uSun.x;
  if (te > 0.0) {
    float soft = 0.01 + te * 0.012;
    lit *= 1.0 - smoothstep(uEave.y - soft, uEave.y + soft, p.y + uSun.y * te);
  }
  return lit * leaves(p);
}
`

const main = /* glsl */ `
void main() {
  vec4 tile = vMat.x < ${FINE.length}.0 ? texture(uFine, vec3(vUv, vMat.x)) : texture(uCoarse, vec3(vUv, vMat.x - ${FINE.length}.0));
  vec2 soft = texture(uSoft, vAt.xz * 0.31 + vAt.y * 0.19).rg;
  vec3 albedo = tile.rgb * vTint.rgb * (0.86 + 0.28 * soft.r);
  int layer = int(vMat.x + 0.5);

  vec3 n = normalize(vNormal);
  vec3 dpdx = dFdx(vAt);
  vec3 dpdy = dFdy(vAt);
  vec3 r1 = cross(dpdy, n);
  vec3 r2 = cross(n, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dFdx(tile.a) * r1 + dFdy(tile.a) * r2);
  vec3 along = dpdx * dFdy(vUv.y) - dpdy * dFdx(vUv.y);
  n = normalize(abs(det) * n - uBump[layer] * grad);

  vec3 p = vAt;
  vec3 toEye = vEye - p;
  float range = length(toEye);
  vec3 v = toEye / range;
  float outside = smoothstep(uGate.x - 0.02, uGate.x + 0.3, p.x);
  float ao = vTint.a * corner(p, n);
  vec3 key = uKeyAt.w > 0.5 ? normalize(uKeyAt.xyz - p) : uKey;
  float open = mix(1.0, contact(p, key), flag(1.0));

  vec3 up = mix(uIndoorUp, uOutdoorUp * mix(0.5, 1.0, smoothstep(uEave.x - 1.3, uEave.x + 0.4, p.x)), outside);
  vec3 down = mix(uIndoorDown, uOutdoorDown, outside);
  vec3 light = mix(down, up, n.y * 0.5 + 0.5) * ao * mix(1.0, open, 0.8);

  for (int i = 0; i < ${PORTALS}; i++) {
    vec3 d = uPortal[i].xyz - p;
    float r2 = dot(d, d);
    vec3 l = d * inversesqrt(r2);
    float facing = max(dot(-l, uPortalFacing[i]), 0.0);
    light += uPortalColor[i] * max((dot(n, l) + 0.3) / 1.3, 0.0) * facing / (r2 + uPortal[i].w) * (1.0 - outside) * ao * open;
  }
  for (int i = 0; i < ${LAMPS}; i++) {
    vec3 d = uLamp[i].xyz - p;
    float r2 = dot(d, d);
    vec3 l = d * inversesqrt(r2);
    float shade = 1.0;
    if (i == 0 && uLampShade.z > 0.0 && p.y < uLampShadeY - 0.01) {
      vec3 q = p + d * ((uLampShadeY - p.y) / d.y);
      vec2 e = abs(q.xz - uLampShade.xy) - uLampShade.zw;
      shade = smoothstep(-0.03, 0.09, max(e.x, e.y));
    }
    light += uLampColor[i] * max((dot(n, l) + 0.15) / 1.15, 0.0) / (r2 + uLamp[i].w) * shade * ao * mix(1.0, open, 0.6);
  }
  float sun = sunlight(p);
  vec3 sunColor = uSunColor * sun;
  float foliage = flag(8.0);
  light += sunColor * mix(max(dot(n, uSun), 0.0) * open, 0.45 + 0.3 * abs(dot(n, uSun)), foliage);

  float paper = flag(2.0);
  vec3 through = uPaper * (0.5 + 0.26 * smoothstep(0.0, 1.7, p.y)) + uSunColor * sunlight(vec3(uGate.x + 0.05, p.yz)) * 0.42;
  light = mix(light, through + light * 0.3, paper);

  float cloth = flag(16.0);
  float fuzz = pow(1.0 - abs(dot(n, v)), 2.5);
  light *= 1.0 + cloth * (fuzz * 0.9 - 0.1);
  vec3 color = albedo * (light + vMat.z);
  vec3 keyLight = (uPortalColor[0] * 0.25 + uLampColor[0] * 0.5 + sunColor * 0.6) * (1.0 - 0.6 * outside) + up * 0.6;
  float across = dot(normalize(along), normalize(vec3(key.x * 0.5, 1.0, key.z * 0.5) + v));
  color += albedo * keyLight * pow(max(1.0 - across * across, 0.0), 8.0) * uSheen[layer] * ao * open * (1.0 - cloth);
  float gloss = vMat.y * (0.6 + 0.8 * tile.a);
  float shine = pow(max(dot(n, normalize(key + v)), 0.0), mix(12.0, 90.0, vMat.y));
  float rim = pow(1.0 - max(dot(n, v), 0.0), 5.0);
  color += gloss * keyLight * (shine * 0.55 + rim * 0.35) * ao * open;
  color = mix(color, uHaze.rgb, (1.0 - exp(-range * uHaze.a)) * outside);

  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export const fragmentShader = uniforms + shadows + main
