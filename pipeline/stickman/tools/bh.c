// bh.c - a physically traced Schwarzschild black hole with a thin accretion disk (the "real 3D" black hole of the
// stickman Short). Units: Schwarzschild radius r_s = 1 (M = 1/2). Light rays are integrated backwards from the camera
// with x'' = -1.5 h^2 x / r^5 (h = |x cross v|), which gives the exact Schwarzschild null-geodesic orbits.
//  pass 1 (once): every sub-sample (2x2 per pixel) is traced: up to 3 crossings of the disk plane inside the disk
//                 (radius, angle, redshift g), the lensed star field where it escapes, or black where it is captured.
//  pass 2 (per frame): the disk gas texture turns (inner rings faster) and is shaded with Doppler + gravitational shift.
//  The gas uses a two-phase blend over the clip length T, so frame T equals frame 0 exactly (a seamless loop).
// usage: bh <size> <frames> <fps> <T seconds> [preview.ppm]   -> raw RGB24 frames on stdout (or one PPM preview)
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>

typedef struct { double x, y, z; } V;
static inline V v3(double x, double y, double z) { V a = {x, y, z}; return a; }
static inline V vadd(V a, V b) { return v3(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V vsub(V a, V b) { return v3(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V vmul(V a, double s) { return v3(a.x * s, a.y * s, a.z * s); }
static inline double vdot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V vcross(V a, V b) { return v3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline double vlen(V a) { return sqrt(vdot(a, a)); }
static inline V vnorm(V a) { return vmul(a, 1.0 / vlen(a)); }

#define SS 2
#define MAXH 3
static const double RIN = 3.0, ROUT = 11.5, DCAM = 24.0, EL = 8.5 * M_PI / 180, FOV = 52 * M_PI / 180, ROLL = -6 * M_PI / 180;
typedef struct { float r[MAXH], phi[MAXH], g[MAXH]; uint8_t n; } Hit;

// ---------------- noise ----------------
static inline uint32_t hash3(int x, int y, int z) {
  uint32_t h = (uint32_t)x * 374761393u + (uint32_t)y * 668265263u + (uint32_t)z * 2246822519u;
  h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16);
}
static inline float h01(int x, int y, int z) { return (hash3(x, y, z) & 0xffffff) / 16777215.0f; }
static float vnoise(double x, double y, double z) {
  int ix = (int)floor(x), iy = (int)floor(y), iz = (int)floor(z);
  double fx = x - ix, fy = y - iy, fz = z - iz;
  double ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), uz = fz * fz * (3 - 2 * fz);
  double a = h01(ix, iy, iz), b = h01(ix + 1, iy, iz), c = h01(ix, iy + 1, iz), d = h01(ix + 1, iy + 1, iz);
  double e = h01(ix, iy, iz + 1), f = h01(ix + 1, iy, iz + 1), g = h01(ix, iy + 1, iz + 1), h = h01(ix + 1, iy + 1, iz + 1);
  double k0 = a + (b - a) * ux, k1 = c + (d - c) * ux, k2 = e + (f - e) * ux, k3 = g + (h - g) * ux;
  double l0 = k0 + (k1 - k0) * uy, l1 = k2 + (k3 - k2) * uy;
  return (float)(l0 + (l1 - l0) * uz);
}
static float fbm(double x, double y, double z, int oct) {
  float s = 0, a = 0.5f, n = 0;
  for (int i = 0; i < oct; i++) { s += a * vnoise(x, y, z); n += a; x *= 2.03; y *= 2.03; z *= 2.03; a *= 0.5f; }
  return s / n;
}

// ---------------- the star field (where a ray escapes) ----------------
static void sky(V d, float *c) {
  c[0] = c[1] = c[2] = 0;
  const int L[3] = {48, 110, 230}; const float dens[3] = {0.035f, 0.025f, 0.02f}, br[3] = {1.6f, 0.9f, 0.5f};
  for (int l = 0; l < 3; l++) {
    V p = vmul(d, L[l]); int ix = (int)floor(p.x), iy = (int)floor(p.y), iz = (int)floor(p.z);
    for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) for (int dz = -1; dz <= 1; dz++) {
      int cx = ix + dx, cy = iy + dy, cz = iz + dz; uint32_t h = hash3(cx, cy, cz + 7919 * l);
      if ((h & 0xffff) / 65535.0f > dens[l]) continue;
      V s = vnorm(v3(cx + h01(cx, cy, cz + 11) , cy + h01(cx, cy, cz + 23), cz + h01(cx, cy, cz + 37)));
      double dd = vlen(vsub(d, s)) / 0.00075; if (dd > 4) continue;
      float k = br[l] * expf((float)(-dd * dd)) * (0.25f + powf(h01(cx, cy, cz + 51), 6.0f) * 3.0f);
      float tint = h01(cx, cy, cz + 63);
      c[0] += k * (tint < 0.3f ? 0.75f : 1.0f); c[1] += k * 0.92f; c[2] += k * (tint > 0.75f ? 0.7f : 1.05f);
    }
  }
  float neb = fbm(d.x * 2.1 + 5, d.y * 2.1, d.z * 2.1, 5);
  V gal = vnorm(v3(0.35, 0.88, 0.32)); double gb = vdot(d, gal);
  float band = expf((float)(-gb * gb / 0.035)) * (0.35f + fbm(d.x * 6, d.y * 6 + 3, d.z * 6, 5));
  float n2 = fmaxf(0, neb - 0.45f) * 2.2f;
  c[0] += 0.045f * band + 0.05f * n2; c[1] += 0.04f * band + 0.018f * n2; c[2] += 0.05f * band + 0.075f * n2;
}

// ---------------- pass 1: trace one ray ----------------
static void trace(V o, V d, Hit *h, float *bg) {
  V x = o, v = d; V hv = vcross(x, v); double h2 = vdot(hv, hv), lam = -hv.y;
  h->n = 0; bg[0] = bg[1] = bg[2] = 0;
  for (int it = 0; it < 6000; it++) {
    double r = vlen(x);
    if (r < 1.0005) return;                                     // captured: black
    if (r > 40 && vdot(x, v) > 0) { sky(vnorm(v), bg); return; }  // escaped: lensed sky
    double dt = (r < 7 ? 0.03 : 0.07) * r;
#define ACC(p) vmul(p, -1.5 * h2 / pow(vdot(p, p), 2.5))
    V k1x = v, k1v = ACC(x);
    V k2x = vadd(v, vmul(k1v, dt / 2)), k2v = ACC(vadd(x, vmul(k1x, dt / 2)));
    V k3x = vadd(v, vmul(k2v, dt / 2)), k3v = ACC(vadd(x, vmul(k2x, dt / 2)));
    V k4x = vadd(v, vmul(k3v, dt)), k4v = ACC(vadd(x, vmul(k3x, dt)));
    V xn = vadd(x, vmul(vadd(vadd(k1x, vmul(k2x, 2)), vadd(vmul(k3x, 2), k4x)), dt / 6));
    V vn = vadd(v, vmul(vadd(vadd(k1v, vmul(k2v, 2)), vadd(vmul(k3v, 2), k4v)), dt / 6));
    if ((x.y > 0) != (xn.y > 0) && h->n < MAXH) {
      double s = x.y / (x.y - xn.y); V xc = vadd(x, vmul(vsub(xn, x), s)); double rc = sqrt(xc.x * xc.x + xc.z * xc.z);
      if (rc >= RIN * 0.97 && rc <= ROUT) {
        double om = sqrt(0.5 / (rc * rc * rc));
        h->r[h->n] = (float)rc; h->phi[h->n] = (float)atan2(xc.x, xc.z);
        h->g[h->n] = (float)(sqrt(1 - 1.5 / rc) / (1 - om * lam)); h->n++;
      }
    }
    x = xn; v = vn;
  }
}

// ---------------- the disk gas (a polar texture, periodic in angle) ----------------
#define NR 448
#define NP 2048
static float TEX[NR][NP];
static void make_tex(void) {
  #pragma omp parallel for schedule(dynamic, 4)
  for (int i = 0; i < NR; i++) {
    double r = RIN + (ROUT - RIN) * i / (NR - 1);
    for (int j = 0; j < NP; j++) {
      double a = 2 * M_PI * j / NP, R0 = 2.6;
      double w = fbm(cos(a) * R0 * 1.3 + 3, sin(a) * R0 * 1.3, r * 1.1, 3);  // a slow warp so the streaks wander
      float n = fbm(cos(a) * R0 + 11, sin(a) * R0 + 4, r * 5.2 + w * 2.2, 6);
      float rings = 0.5f + 0.5f * sinf((float)(r * 7.3 + w * 4.0));
      TEX[i][j] = 0.62f * n + 0.38f * rings * n * 1.6f;
    }
  }
  float mn = 1e9, mx = -1e9;  // normalise to 0..1
  for (int i = 0; i < NR; i++) for (int j = 0; j < NP; j++) { if (TEX[i][j] < mn) mn = TEX[i][j]; if (TEX[i][j] > mx) mx = TEX[i][j]; }
  for (int i = 0; i < NR; i++) for (int j = 0; j < NP; j++) TEX[i][j] = (TEX[i][j] - mn) / (mx - mn);
}
static inline float tex(float r, double phi) {
  float fr = (r - RIN) / (ROUT - RIN) * (NR - 1); if (fr < 0) fr = 0; if (fr > NR - 1.001f) fr = NR - 1.001f;
  double fp = phi / (2 * M_PI); fp -= floor(fp); fp *= NP;
  int i = (int)fr, j = (int)fp; float u = fr - i, w = (float)(fp - j); int j1 = (j + 1) % NP;
  return (TEX[i][j] * (1 - w) + TEX[i][j1] * w) * (1 - u) + (TEX[i + 1][j] * (1 - w) + TEX[i + 1][j1] * w) * u;
}
static double FMAX;
static inline double flux(double r) { return r <= RIN ? 0 : (1 / (r * r * r)) * (1 - sqrt(RIN / r)); }

// temperature ramp: deep red -> orange -> warm white -> blue white
static inline void ramp(float T, float *c) {
  static const float K[5][4] = {{0.0f, 0.5f, 0.08f, 0.02f}, {0.6f, 0.95f, 0.34f, 0.06f}, {0.95f, 1.0f, 0.6f, 0.2f}, {1.25f, 1.0f, 0.88f, 0.66f}, {1.7f, 0.8f, 0.88f, 1.0f}};
  if (T <= K[0][0]) { c[0] = K[0][1]; c[1] = K[0][2]; c[2] = K[0][3]; return; }
  for (int k = 1; k < 5; k++) if (T <= K[k][0]) {
    float u = (T - K[k - 1][0]) / (K[k][0] - K[k - 1][0]);
    for (int q = 0; q < 3; q++) c[q] = K[k - 1][q + 1] + (K[k][q + 1] - K[k - 1][q + 1]) * u; return;
  }
  c[0] = K[4][1]; c[1] = K[4][2]; c[2] = K[4][3];
}

static double TL;  // loop length (s)
static void disk(float r, float phi, float g, double t, float *emis, float *alpha) {
  double tau = fmod(t, TL); if (tau < 0) tau += TL; double w = tau / TL;
  double om = 0.95 * pow(RIN / r, 1.5);                    // visual angular speed (rad/s): inner gas laps the outer
  float n1 = tex(r, phi - om * tau), n2 = tex(r, phi - om * (tau - TL));
  float m = 0.5f, k = (float)sqrt((1 - w) * (1 - w) + w * w);
  float n = m + ((n1 - m) * (float)(1 - w) + (n2 - m) * (float)w) / k; if (n < 0) n = 0; if (n > 1) n = 1;
  float in = (r - RIN) / 0.45f; in = in < 0 ? 0 : in > 1 ? 1 : in; in = in * in * (3 - 2 * in);
  float out = (ROUT - r) / 3.2f; out = out < 0 ? 0 : out > 1 ? 1 : out; out = out * out * (3 - 2 * out);
  *alpha = (0.32f + 0.9f * n) * in * out; if (*alpha > 1) *alpha = 1;
  float f = (float)(flux(r) / FMAX), Tr = powf(f, 0.25f);
  float To = Tr * powf(g, 0.8f), B = f * powf(g, 2.6f) * (0.45f + 1.1f * n) * 3.2f;
  float c[3]; ramp(To, c);
  emis[0] = c[0] * B; emis[1] = c[1] * B; emis[2] = c[2] * B;
}

int main(int argc, char **argv) {
  if (argc < 5) { fprintf(stderr, "usage: bh size frames fps T [preview.ppm]\n"); return 1; }
  int S = atoi(argv[1]), NF = atoi(argv[2]); double FPS = atof(argv[3]); TL = atof(argv[4]);
  const char *prev = argc > 5 ? argv[5] : NULL;
  FMAX = 0; for (double r = RIN; r < ROUT; r += 0.001) if (flux(r) > FMAX) FMAX = flux(r);
  make_tex();
  V C = v3(0, DCAM * sin(EL), DCAM * cos(EL)), fwd = vnorm(vmul(C, -1));
  V right = vnorm(vcross(fwd, v3(0, 1, 0))), up = vcross(right, fwd);
  V r2 = vadd(vmul(right, cos(ROLL)), vmul(up, sin(ROLL))), u2 = vsub(vmul(up, cos(ROLL)), vmul(right, sin(ROLL)));
  double th = tan(FOV / 2);
  int N = S * S; Hit *H = malloc(sizeof(Hit) * N * SS * SS); float *BG = calloc((size_t)N * 3, sizeof(float));
  #pragma omp parallel for schedule(dynamic, 2)
  for (int j = 0; j < S; j++) for (int i = 0; i < S; i++) {
    float acc[3] = {0, 0, 0};
    for (int b = 0; b < SS; b++) for (int a = 0; a < SS; a++) {
      double u = ((i + (a + 0.5) / SS) / S) * 2 - 1, vv = 1 - ((j + (b + 0.5) / SS) / S) * 2;
      V d = vnorm(vadd(fwd, vadd(vmul(r2, u * th), vmul(u2, vv * th))));
      float bg[3]; trace(C, d, &H[(j * S + i) * SS * SS + b * SS + a], bg);
      acc[0] += bg[0]; acc[1] += bg[1]; acc[2] += bg[2];
    }
    for (int q = 0; q < 3; q++) BG[(j * S + i) * 3 + q] = acc[q] / (SS * SS);
  }
  fprintf(stderr, "traced %dx%d\n", S, S);
  uint8_t *img = malloc((size_t)N * 3);
  for (int fr = 0; fr < NF; fr++) {
    double t = fr / FPS;
    #pragma omp parallel for schedule(static)
    for (int p = 0; p < N; p++) {
      float acc[3] = {0, 0, 0};
      for (int s = 0; s < SS * SS; s++) {
        Hit *h = &H[p * SS * SS + s]; float c[3] = {BG[p * 3], BG[p * 3 + 1], BG[p * 3 + 2]};
        for (int k = h->n - 1; k >= 0; k--) {
          float e[3], al; disk(h->r[k], h->phi[k], h->g[k], t, e, &al);
          for (int q = 0; q < 3; q++) c[q] = c[q] * (1 - al) + e[q] * al;
        }
        for (int q = 0; q < 3; q++) acc[q] += c[q];
      }
      for (int q = 0; q < 3; q++) {
        float x = acc[q] / (SS * SS); x = 1 - expf(-x * 1.15f); x = powf(x, 1 / 2.2f);
        int v = (int)(x * 255 + 0.5f); img[p * 3 + q] = (uint8_t)(v > 255 ? 255 : v);
      }
    }
    if (prev) { FILE *f = fopen(prev, "wb"); fprintf(f, "P6\n%d %d\n255\n", S, S); fwrite(img, 1, (size_t)N * 3, f); fclose(f); return 0; }
    fwrite(img, 1, (size_t)N * 3, stdout);
  }
  return 0;
}
