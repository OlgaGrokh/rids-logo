/* «Террасы, два флага, справа, градиент» (bg.js mode 38) — animated, in WebGL (Olga 07.12).
   The picture is the same: the same layers, slope, soft shadows and light edges, the same deep gradient under the turquoise
   layers, the same cinematic grade and grain. What changes:
   - the strips move: the seam and every boundary sway with slow travelling waves (soft and smooth, not too much);
     at rest they are a little straighter than in the still picture;
   - the gradient and the light do NOT move — the picture lives through the movement of the lines;
   - only the two flag strips carry moving colour: their colours flow slowly from the bottom up.
   Olga 07.12, second pass: the strips straighter at rest (WAVE .3) and the sway a little livelier (faster, a touch wider);
   the two flag strips are in the colour of the common gradient now; a soft impulse rises over the whole screen from the bottom
   up (every ~8 s) — a faint light on all strips, and on the two flag strips it lights the flag colours as it passes
   (white-blue-red / saffron-white-green, top to bottom inside the impulse), then they fade back into the gradient.
   Reads as growth: the two countries rising together.
   Olga 07.12, third pass: the impulse more expressive and no literal flag bands — a wave of light with a brighter front lifts
   the relief and sets the light edges of the terraces on fire; on the two strips the flag colours come as light, not as a flag:
   soft spots of blue, red and white light / saffron, green and warm white light, shimmering and rising faster than the wave,
   glowing from within the strips and spilling onto their neighbours.
   Host: #hbg (hero-N.html of drafts/v3-hero-bg) or any element with [data-terraces]. Reduced motion → a still frame.
   Tuning from the URL for the draft: ?wave=.3&sway=1.15&live=1.45&flow=1&speed=1 */
(function () {
  var host = document.getElementById('hbg') || document.querySelector('[data-terraces]'); if (!host) return;
  var q = new URLSearchParams(location.search);
  function num(k, d) { var v = parseFloat(q.get(k)); return isFinite(v) ? v : d; }
  var WAVE = num('wave', .3),   // the resting bend of the strips (the still picture had .8)
    SWAY = num('sway', 1.15),   // how much they move
    LIVE = num('live', 1.45),   // how fast they sway (1 = the first animated version)
    FLOW = num('flow', 1),      // strength of the impulse
    SPEED = num('speed', 1);
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = host.querySelector('canvas') || host.appendChild(document.createElement('canvas'));
  cv.style.width = '100%'; cv.style.height = '100%';
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) return;

  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 R;uniform float T,TS,DPR,SC,SLOPE,NORM,RIGHTX,PORT,WAVE,SWAY,FLOW;',
    'const int K=16;',
    'float ss(float a,float b,float v){float t=clamp((v-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}',
    /* the turquoise layers of different depth (as TL in bg.js) */
    'vec3 TL(int i){if(i==0)return vec3(8.,88.,102.);if(i==1)return vec3(11.,106.,118.);if(i==2)return vec3(9.,96.,110.);return vec3(13.,116.,126.);}',
    'int imod(int a,int m){return a-(a/m)*m;}',
    'float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}',
    'vec3 layerCol(int k,float b){',
    ' int jj=k<0?-k-1:k;vec3 tq=TL(imod(jj+(k<0?1:3),4));if(k<0)return tq;',
    ' vec3 deep=imod(jj,2)==1?vec3(10.,78.,119.):vec3(7.,60.,98.);if(jj>6)deep=imod(jj,2)==1?vec3(8.,56.,92.):vec3(7.,44.,75.);',
    ' return mix(tq,deep,min(1.,(float(jj)-.5)/5.));}',
    'void main(){',
    ' vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);', /* device px, y down */
    ' float W=R.x/DPR,H=R.y/DPR,X=fc.x/DPR,a=fc.x/R.x,b=fc.y/R.y,t=TS;',
    /* the seam: its resting bend (WAVE) and a slow travelling sway */
    ' float ph=(b-.5)*3.14159;',
    ' float wv0=WAVE*(W*.028*sin(ph*2.4)+W*.012*sin(ph*5.2))',
    '   +SWAY*(W*.010*sin(ph*2.0-t*.31)+W*.005*sin(ph*3.6+t*.23+1.3));',
    ' float sx=RIGHTX+(.45-b)*SLOPE*H+wv0*.6;',
    ' float s0=(X-sx)/NORM;',
    /* walk the boundaries outwards from the seam (each a little wider, breathing along the seam and in time) */
    ' float lo=0.,hi=0.;int k=0;bool found=false;',
    ' if(s0>=0.){float p=0.,prev=0.;',
    '  for(int j=1;j<=K;j++){float fj=float(j);',
    '   p+=(44.+9.*fj)*SC*(1.+.3*WAVE*sin(b*4.1+fj*2.1+2.)+.06*SWAY*sin(b*3.3+fj*1.7-t*.27));',
    '   float bd=p+9.*WAVE*SC*sin(b*6.1+fj*1.7)+6.*SWAY*SC*sin(b*5.2+fj*1.1-t*.42+fj*.6);',
    '   if(!found&&s0<bd){lo=prev;hi=bd;k=j-1;found=true;}prev=bd;}',
    '  if(!found){lo=prev;hi=1e5;k=K-1;}',
    ' }else{float p=0.,prev=0.;',
    '  for(int j=1;j<=K;j++){float fj=float(j);',
    '   p+=(44.+9.*fj)*SC*(1.+.3*WAVE*sin(b*4.7+fj*1.3)+.06*SWAY*sin(b*3.1+fj*2.3-t*.25));',
    '   float bd=-p+9.*WAVE*SC*sin(b*7.3+fj)+6.*SWAY*SC*sin(b*4.8+fj*1.3-t*.38+fj*.5);',
    '   if(!found&&s0>bd){lo=bd;hi=prev;k=-j;found=true;}prev=bd;}',
    '  if(!found){lo=-1e5;hi=prev;k=-K;}',
    ' }',
    ' vec3 col;',
    ' {', /* one deep gradient under all the layers, the flag strips too — fixed on the screen */
    '  float asp=W/H,gt=clamp((a*.62+b*.38)*1.05-.05,0.,1.);',
    '  vec3 gc=gt<.5?mix(vec3(5.,58.,76.),vec3(12.,112.,122.),ss(0.,.5,gt)):mix(vec3(12.,112.,122.),vec3(8.,54.,98.),ss(.5,1.,gt));',
    '  gc=mix(gc,vec3(7.,40.,72.),ss(.78,1.08,gt));',
    '  float glz=exp(-(pow((a-.78)*asp*.55,2.)+pow(b-.3,2.))/.16);',
    '  col=mix(gc,vec3(26.,156.,156.),glz*.3);}',
    /* the impulse: a wave of light rises from below the bottom to above the top, then a pause; slightly tilted along the strips;
       a brighter leading front */
    ' float ph2=fract(T/8.),ctr=1.3-ph2*1.75,hw=PORT>.5?.2:.3;',
    ' float bi=b+(a-.75)*.06,dv=(bi-ctr)/hw,env=exp(-dv*dv)*FLOW;',
    ' float front=exp(-pow((bi-(ctr-hw*.5))/(hw*.32),2.))*FLOW;',
    /* the cascade: each layer a step lower than its left neighbour — soft cast shadow, a light top edge; flatter past the flags */
    ' float calm=PORT>.5?.5+.5*ss(.4,.8,b):.45+.55*ss(.1,.55,a);',
    ' float dl=s0-lo,dr=hi-s0,fl=k>=1?max(.38,1.-.14*float(k)):1.;',
    ' float mult=1.-.3*fl*exp(-dl/(15.*(fl<1.?.8:1.)*SC))*calm;',
    ' if(dr<1.6)mult+=.15*fl*calm*(1.-dr/1.6);',
    ' mult*=1.-.08*float(k+K)/float(2*K);',
    ' vec3 c=col*mult;',
    /* the wave lifts the relief: a little more light, and the light edges of the terraces catch fire as it passes */
    ' c*=1.+.10*env;',
    ' float eR=exp(-dr/(2.2*SC)),eL=exp(-dl/(3.*SC));',
    ' c+=vec3(70.,190.,185.)*(eR*.55+eL*.15)*(env*.55+front*.95)*fl;',
    /* the flag light — not the flags drawn, but light in their colours: soft spots that shimmer and rise faster than the wave,
       glowing from within the two strips and spilling onto their neighbours */
    ' vec2 np=vec2(s0/(70.*SC),b*2.4+T*.55);',
    ' float n1=vn(np+vec2(0.,T*.12)),n2=vn(np*1.6+vec2(5.2,T*.3)),n3=vn(np*.7+vec2(-3.1,T*.18));',
    ' float lit=ss(.06,.7,env),shim=.62+.38*n3,spot=.6+.4*ss(.25,.8,n2*.6+n3*.6);',
    ' float m1=n1*.65+clamp(dv*.5+.5,0.,1.)*.35;',  /* a loose tendency only: blue / saffron leading, red / green behind */
    ' float sRU=k==-1?1.:(k==-2?exp(-dr/(22.*SC)):(k==0?.5*exp(-dl/(10.*SC)):0.));',
    ' float sIN=k==0?1.:(k==1?exp(-dl/(22.*SC)):(k==-1?.5*exp(-dr/(10.*SC)):0.));',
    ' vec3 lr=mix(vec3(42.,104.,245.),vec3(245.,44.,72.),ss(.4,.6,m1));lr=mix(lr,vec3(235.,242.,255.),ss(.6,.95,n2)*.7);',
    ' vec3 li=mix(vec3(255.,162.,38.),vec3(26.,200.,118.),ss(.4,.6,m1+.04));li=mix(li,vec3(255.,244.,220.),ss(.6,.95,n2)*.7);',
    ' float iRU=lit*sRU*spot*shim,iIN=lit*sIN*spot*shim;',
    ' if(k==-1)c=mix(c,lr*(.82+.3*mult),iRU);else c+=lr*iRU*.32;',
    ' if(k==0)c=mix(c,li*(.82+.3*mult),iIN);else c+=li*iIN*.32;',
    /* the cinematic grade: richer colour, a cool-turquoise key light from the upper right, deep tone-on-tone corners, soft S-curve */
    ' float lu=(c.r+c.g+c.b)/3.;c+=(c-lu)*.16;',
    ' float asp3=W/H,kx=(a-.9)*asp3,ky=b-.05,key=exp(-(kx*kx+ky*ky)/.55);c+=vec3(26.,58.,60.)*key;',
    ' float vx=(a-.62)*asp3*.7,vy=b-.45,vg=min(1.,(vx*vx+vy*vy)*.9),dk=1.-.42*vg;c*=vec3(dk,dk*(1.+.04*vg),dk*(1.+.1*vg));',
    ' c=clamp(c/255.,0.,1.);c=(c*c*(3.-2.*c))*.35+c*.65;',
    /* the grain: the fine weave of the still picture */
    ' float cell=max(2.,floor(1.6*DPR+.5));float w=mod(floor(fc.x/cell)+floor(fc.y/cell),2.);',
    ' float md=1.+(w>.5?.045:-.045)*(.4+.6*calm);c*=vec3(md,md,w>.5?md:md*1.02);',
    ' gl_FragColor=vec4(c,1.);}'
  ].join('\n');

  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(o)); return null; } return o; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return;
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr);
  var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'T', 'TS', 'DPR', 'SC', 'SLOPE', 'NORM', 'RIGHTX', 'PORT', 'WAVE', 'SWAY', 'FLOW'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  function frame(tsec) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
    var w = Math.round(W * dpr), h = Math.round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h);
    var port = W < H * 1.05, s = port ? W / 900 : Math.min(W / 1440, H / 760), sc = Math.max(.75, s);
    var slope = (port ? .12 : .2) * W / H, norm = Math.sqrt(1 + slope * slope);
    gl.uniform2f(U.R, w, h); gl.uniform1f(U.T, tsec); gl.uniform1f(U.TS, tsec * LIVE); gl.uniform1f(U.DPR, dpr); gl.uniform1f(U.SC, sc);
    gl.uniform1f(U.SLOPE, slope); gl.uniform1f(U.NORM, norm); gl.uniform1f(U.RIGHTX, W - (53 + 62 + 71 + 80 + 89) * sc * norm);
    gl.uniform1f(U.PORT, port ? 1 : 0); gl.uniform1f(U.WAVE, WAVE); gl.uniform1f(U.SWAY, RM ? 0 : SWAY); gl.uniform1f(U.FLOW, FLOW);
    if (RM) gl.uniform1f(U.T, 3.9); // reduced motion: a still frame with the impulse in the middle, the flags lit
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  var t0 = performance.now(), vis = true, run = false;
  window.TERRACES_AT = function (sec) { frame(sec); }; // for checks: draw the frame at a given time
  // on the bg-concept page the layer is hidden when another variant is chosen: keep time, skip the drawing
  function active() { var h = host.closest && host.closest('#hero[data-bg]'); return !h || !host.getAttribute('data-v') || h.getAttribute('data-bg') === host.getAttribute('data-v'); }
  function loop(now) { if (!vis || document.hidden) { run = false; return; } if (active()) frame((now - t0) / 1000 * SPEED); requestAnimationFrame(loop); }
  function go() { if (RM) { frame(0); return; } if (!run && vis && !document.hidden) { run = true; requestAnimationFrame(loop); } }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; go(); }).observe(cv);
  document.addEventListener('visibilitychange', go);
  addEventListener('resize', function () { frame((performance.now() - t0) / 1000 * SPEED); });
  frame(0); go();
})();
