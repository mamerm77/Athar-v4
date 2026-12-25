/* SANAD living form (3.40): one compact, linked cloud of points. No ring, no figure, no face.
   Original drawing. States come only from real agent events: idle, listen, think, speak, act; beat() pulses for a spoken word or a tasbih count. */
window.SanadOrb = function (host) {
  'use strict';
  const cv = document.createElement('canvas'); cv.className = 'snd-cv'; cv.setAttribute('aria-hidden', 'true'); host.appendChild(cv);
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { cv.remove(); return null; }
  const mq = matchMedia('(prefers-reduced-motion:reduce)');
  /*            bloom energy speed squeeze */
  const T = { idle: [0, 0, .3, 1], listen: [.1, .3, .7, .8], think: [.42, .16, 1.9, .9], speak: [.9, .3, .7, 1.02], act: [.3, .5, 2.2, .86] };
  let st = 'idle', b = 0, e = 0, sp = .3, q = 1, t = Math.random() * 20, kick = 0, last = 0, run = false, big = false, light = false, lean = [0, 0], ln = [0, 0], stop = false, saver = false;
  const V = `attribute vec4 a;uniform float t,b,e,px,q,lt;uniform vec2 ln;varying vec3 c;varying float o;
vec4 pm(vec4 x){return mod(((x*34.)+1.)*x,289.);}
float N(vec3 v){const vec2 C=vec2(1./6.,1./3.);vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx),g=step(x0.yzx,x0.xyz),l=1.-g,i1=min(g,l.zxy),i2=max(g,l.zxy),x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-.5;i=mod(i,289.);
vec4 p=pm(pm(pm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.)),j=p-49.*floor(p/49.),x_=floor(j/7.),y_=floor(j-7.*x_),x=x_*(2./7.)+.5/7.-1.,y=y_*(2./7.)+.5/7.-1.,h=1.-abs(x)-abs(y),b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw),s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.)),a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);vec4 n=1.79284291-.85373472*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));p0*=n.x;p1*=n.y;p2*=n.z;p3*=n.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m*=m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
void main(){vec3 p=a.xyz;float n=N(p*1.05+vec3(0.,t*.35,t*.2));vec3 r0=p*(.6+.12*n+.02*sin(t*1.3));
vec3 w=vec3(N(p*.8+vec3(t*.36,3.1,0.)),N(p*.8+vec3(7.7,t*.32,1.)),N(p*.8+vec3(1.3,9.2,t*.34)));
vec3 f=vec3(N(w*1.7+p*.6+t*.2),N(w.yzx*1.7+p*.6+4.),N(w.zxy*1.7+p*.6+8.));
vec3 z=(r0*mix(1.,.72,b)+(w*.46+f*.1)*b*(1.+e*.4)+(a.w-.5)*p*.04*b)*q*(1.+e*.07);
float r=length(z);z*=.8/max(.8,r);
float s=t*.22;z.xz=mat2(cos(s),-sin(s),sin(s),cos(s))*z.xz;
z.xy+=ln*(.12+.3*max(0.,dot(normalize(z.xy+.001),normalize(ln+.0001))))*step(.01,length(ln));
float d=1./(2.5-z.z*.5);gl_Position=vec4(z.xy*d*2.4,0.,1.);
vec3 cy=mix(vec3(.3,.86,1.),vec3(.0,.42,.55),lt),am=mix(vec3(1.,.66,.26),vec3(.78,.36,.02),lt);
float rr=length(z)+.14*n;float up=.5+.5*p.y+n*.2;
vec3 rest=mix(cy,am,smoothstep(.2,.95,up)),live=mix(am,cy,smoothstep(.22,.62,rr));
c=mix(rest,live,b);float edge=1.-abs(normalize(r0).z);
o=mix(.16+.42*pow(edge,2.5),.34+.3*e*smoothstep(.6,0.,rr),b)*mix(1.,1.5,lt);
gl_PointSize=px*(1.05+.7*a.w)*(1.+.25*z.z)*(1.+.2*b);}`;
  const F = 'precision mediump float;varying vec3 c;varying float o;void main(){float d=length(gl_PointCoord-.5);float m=min(1.,smoothstep(.5,.12,d)*o);gl_FragColor=vec4(c*m,m*.7);}';
  const mk = (y, s) => { const x = gl.createShader(y); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const P = gl.createProgram(); gl.attachShader(P, mk(gl.VERTEX_SHADER, V)); gl.attachShader(P, mk(gl.FRAGMENT_SHADER, F)); gl.linkProgram(P);
  if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { cv.remove(); return null; }
  gl.useProgram(P);
  const weak = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 2, MAX = weak ? 9000 : 32000, SMALL = weak ? 1800 : 3600, A = new Float32Array(MAX * 4);
  /* a shuffled spiral, so any first part of the list is still an even ball */
  const step = 7919; for (let k = 0; k < MAX; k++) { const i = (k * step) % MAX, y = 1 - 2 * (i + .5) / MAX, r = Math.sqrt(1 - y * y), g = i * 2.399963; A.set([Math.cos(g) * r, y, Math.sin(g) * r, Math.random()], k * 4); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, A, gl.STATIC_DRAW); const la = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = {}; ['t', 'b', 'e', 'px', 'q', 'lt', 'ln'].forEach(n => { U[n] = gl.getUniformLocation(P, n); });
  const draw = k => { const g = T[st] || T.idle, f = Math.min(1, k * 5); b += (g[0] - b) * k; kick *= 1 - .09 * Math.min(1, k * 20); e += (g[1] + kick - e) * f; sp += (g[2] - sp) * k; q += (g[3] - q) * f; ln[0] += (lean[0] - ln[0]) * f; ln[1] += (lean[1] - ln[1]) * f;
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(U.t, t); gl.uniform1f(U.b, b); gl.uniform1f(U.e, e); gl.uniform1f(U.q, q); gl.uniform1f(U.lt, light ? 1 : 0); gl.uniform2f(U.ln, ln[0], ln[1]); gl.uniform1f(U.px, big ? Math.max(1.2, cv.width / 330) : Math.max(1.5, cv.width / 74)); gl.drawArrays(gl.POINTS, 0, big ? MAX : SMALL); };
  const still = () => mq.matches || saver;
  const size = () => { const d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || !h) return; if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; draw(still() ? 1 : 0); };
  const loop = n => { if (!run) return; requestAnimationFrame(loop); const gap = big || st !== 'idle' || kick > .05 ? 0 : 40; if (n - last < gap) return; const dt = Math.min(.05, last ? (n - last) / 1000 : .016); last = n; t += dt * (1 + sp * 1.2); draw(1 - Math.pow(.03, dt)); };
  let seen = true; const go = () => { const v = seen && !document.hidden && !still() && !stop; if (v && !run) { run = true; last = 0; requestAnimationFrame(loop); } else if (!v) { run = false; draw(1); } };
  const io = new IntersectionObserver(x => { seen = x[x.length - 1].isIntersecting; go(); }); io.observe(cv); document.addEventListener('visibilitychange', go); mq.addEventListener && mq.addEventListener('change', go);
  new ResizeObserver(size).observe(cv);
  cv.addEventListener('webglcontextlost', () => { stop = true; run = false; });
  try { navigator.getBattery && navigator.getBattery().then(B => { const f = () => { saver = !B.charging && B.level < .15; go(); }; f(); B.addEventListener('levelchange', f); B.addEventListener('chargingchange', f); }).catch(() => {}); } catch (x) {}
  return { el: cv, set(s) { st = T[s] ? s : 'idle'; if (still()) { b = T[st][0]; draw(1); } }, state: () => st, beat(x = 1) { kick = Math.min(1.3, kick + x * .55); }, lean(x, y) { lean = [x, y]; }, light(v) { light = v; if (!run) draw(1); }, to(h, isBig) { big = !!isBig; h.appendChild(cv); size(); go(); }, frame(n = 40) { for (let i = 0; i < n; i++) { t += .02; draw(.15); } } };
};
