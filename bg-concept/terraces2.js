/* Variant 3, the three impulse concepts (Olga 07.12) — a draft beside terraces.js (which stays the published one until a choice).
   Built on terraces.js: the same terraces, gradient, grade and grain; the strips flatter (bend WAVE .18; tilt .08, half of the
   .16 of the first draft of this file, which itself was .2 in terraces.js). The flag colours are reduced to one each — Russia: ultramarine, India: saffron — and NEVER run side by
   side as two parallel stripes (that would read as another country's flag). The colour comes only as light: a coloured reflex on
   the light edges of the terraces and a soft glow, the reflex that stays on the other faces after it passes.
   ?mode=a «Встреча»   — two lights rise from opposite sides, far apart: ultramarine from the lower left, saffron from the lower
                         right; they draw together across the strips, meet at the seam and merge into one clear white-turquoise light
                         that rises up along the seam. Two countries coming together, and their meeting becomes the shared growth.
   ?mode=b «Два берега» — one wave of light rises over the whole screen; its colour depends on the side: ultramarine on the far left,
                         saffron on the far right, clear white-turquoise in the middle where the two sides meet. The colours are half
                         a screen apart with light between them — two shores and a bridge.
   ?mode=c «Диалог»    — the waves take turns: an ultramarine wave, then a saffron one, then a brighter common white-turquoise wave
                         — call, answer, agreement. The two colours are never on the screen at the same time.
   Olga 07.12, after «Диалог»: the light must run the whole length and read as one gesture with a core, not small patches at a side.
   ?mode=d «Клин»     — two long streams of light, comets with long tails, rise along the terraces through the whole screen:
                         ultramarine from the lower left, saffron from the lower right; their paths draw together and meet at the top
                         in one white light — a wedge pointing up — that goes on rising along the seam.
   ?mode=e «Сцепка»   — the gesture of the logo: the two streams rise and their paths cross like the two hooked hands of the sign;
                         each colour flows along its stream towards white at the head (the colour-run of the logo), and where they
                         cross they light up white together.
   ?mode=f «Прилив»   — colour rises like a tide through the whole height of the strips: ultramarine fills the strips on the left,
                         saffron those on the right, from the bottom up, the body of each fading behind its rising edge; at the top
                         the two edges turn towards the seam and meet in white light there.
   All three: the cycles are not even (about 10.5 and 13 s in turn), the rise starts slowly and surges.
   ?mode=g «Разговор» (Olga 07.12: a looser sibling of «Диалог») — the same idea, whole-width waves of light in turn, but
                         spoken, not counted: the waves overlap like voices in a conversation (the next one rises while the last
                         one still glows above), come at uneven intervals, and each has a broad, gently curving front instead of a
                         straight band; behind the front a long afterglow stays on the faces of the terraces and slowly fades. Where
                         an ultramarine and a saffron wave overlap, their light turns into the clear common white-turquoise.
   Variations of «Диалог» (Olga 07.12, instead of «Разговор»):
   ?mode=h «Дыхание»  — «Диалог» without the tilt (as first shown), the breathing deeper and slower, and with depth: when a light comes
                         nearer it grows, brightens and the light edges of the terraces sharpen in it; when it draws back it shrinks,
                         dims and the edges go soft — like a focus pull.
   ?mode=i «Перелив»  — one light at a time, and it changes colour as it rises, always through the clear common light: ultramarine at
                         the bottom → clear white-turquoise in the middle → saffron at the top; the next rise goes back the other way.
                         The two colours are never on the screen together — one light passing from one country to the other.
   ?mode=j «Глубина»  — the lights do not run across the screen: each comes up out of the depth somewhere, swells towards us while
                         drifting slowly upwards, and sinks back; ultramarine, saffron and the common light in turn, at uneven moments
                         and in different places.
   Variations of «Перелив» (Olga 07.12: the colours should stay longer, the clear light only a passage):
   ?mode=k «Перелив · цвет дольше» — the same rises; ultramarine and saffron each hold about 40 % of the way, the clear light is a
                         short passage in the middle.
   ?mode=l «Перелив · вспышка»     — no neutral phase at all: the colour holds almost to the middle and turns into the other one
                         through a brief brightening of the light, a flash at the moment of the turn.
   ?mode=m «Перелив · медленно»    — slower rises (14 and 17 s); the light lingers around the middle of the screen, breathing, and
                         turns there; the colours hold long on the way in and out.
   window.TERRACES_MODE(m) switches live (0 a … 9 j, 10 k, 11 l, 12 m). Other tuning as in terraces.js. */
(function () {
  var host = document.getElementById('hbg') || document.querySelector('[data-terraces]'); if (!host) return;
  var q = new URLSearchParams(location.search);
  function num(k, d) { var v = parseFloat(q.get(k)); return isFinite(v) ? v : d; }
  var WAVE = num('wave', .18),   // the resting bend of the strips (the still picture had .8)
    SWAY = num('sway', 1.15),   // how much they move
    LIVE = num('live', 1.45),   // how fast they sway (1 = the first animated version)
    FLOW = num('flow', 1),      // strength of the impulse
    SPEED = num('speed', 1), MODE = { a: 0, b: 1, c: 2, d: 3, e: 4, f: 5, g: 6, h: 7, i: 8, j: 9, k: 10, l: 11, m: 12 }[q.get('mode') || host.getAttribute('data-mode')] || 0; // the page can set it: data-mode="k"
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = host.querySelector('canvas') || host.appendChild(document.createElement('canvas'));
  cv.style.width = '100%'; cv.style.height = '100%';
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) return;

  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;',
    'uniform vec2 R;uniform float T,TS,DPR,SC,SLOPE,NORM,RIGHTX,PORT,WAVE,SWAY,FLOW,MODE;',
    'const int K=16;',
    'float ss(float a,float b,float v){float t=clamp((v-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}',
    /* the turquoise layers of different depth (as TL in bg.js) */
    'vec3 TL(int i){if(i==0)return vec3(8.,88.,102.);if(i==1)return vec3(11.,106.,118.);if(i==2)return vec3(9.,96.,110.);return vec3(13.,116.,126.);}',
    'int imod(int a,int m){return a-(a/m)*m;}',
    /* a comet of light: d — distance across its path, w — its half-width, hb — the head (b, rising), tail — length behind (below) */
    'float comet(float d,float w,float b,float hb,float tail){float x=exp(-d*d/(w*w));float al=b>hb?exp(-(b-hb)/tail):exp(-pow((hb-b)/.05,2.));return x*al;}',
    /* one wave of «Разговор»: started at st, lasting 8.6 s; a broad curving front with a long afterglow below it */
    'float talk(float tc,float st,float u,float b,float T){float p=(tc-st)/8.6;if(p<0.||p>1.)return 0.;',
    ' float e=mix(p*p*(3.-2.*p),pow(p,1.5),.5),ctr=1.38-e*1.95+.06*sin(u*.3+st*1.3)+.025*sin(u*.85-T*.35+st);',
    ' float dv=b-ctr,f=dv<0.?exp(-pow(dv/.085,2.)):.4*exp(-pow(dv/.085,2.))+.6*exp(-dv/.45);',
    ' return f*ss(0.,.07,p)*(1.-ss(.78,1.,p));}',
    /* a light of «Глубина»: rises from the depth at (x0, y0) at time st, 6.4 s long */
    'float deep(float tc,float st,float x0,float y0,float s0,float b,float W0,float T){float p=(tc-st)/6.4;if(p<0.||p>1.)return 0.;',
    ' float sw=sin(3.14159*p),z=.62+.5*sw+.06*sin(T*1.3+st);float y=y0-.22*p;',
    ' float dx=(s0-x0)/(5.*W0*z),dy=(b-y)/(.26*z);return exp(-(dx*dx+dy*dy))*sw*(.95+.3*sin(T*.9+st*2.));}',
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
    /* the cascade: each layer a step lower than its left neighbour — soft cast shadow, a light top edge; flatter past the flags */
    ' float calm=PORT>.5?.5+.5*ss(.4,.8,b):.45+.55*ss(.1,.55,a);',
    ' float dl=s0-lo,dr=hi-s0,fl=k>=1?max(.38,1.-.14*float(k)):1.;',
    ' float mult=1.-.3*fl*exp(-dl/(15.*(fl<1.?.8:1.)*SC))*calm;',
    ' if(dr<1.6)mult+=.15*fl*calm*(1.-dr/1.6);',
    ' mult*=1.-.08*float(k+K)/float(2*K);',
    ' vec3 c=col*mult;',
    /* the coloured light: L its strength, tint its colour */
    ' float W0=60.*SC;vec3 UM=vec3(40.,72.,226.),SF=vec3(246.,136.,30.),WT=vec3(104.,206.,200.);',
    ' float L=0.,rk=1.,gw=0.;vec3 tint=WT;float hw=PORT>.5?.2:.3,bi=b+(a-.75)*.06;',
    ' if(MODE<.5){', /* «Встреча» */
    '  float ph=fract(T/9.),pa=ss(0.,.55,ph),cy=mix(1.2,.52,pa),dA=mix(8.,.8,pa)*W0,fade=1.-ss(.5,.62,ph);',
    '  float gB=exp(-pow((s0+dA)/(2.4*W0),2.)-pow((b-cy)/.24,2.))*fade,gS=exp(-pow((s0-dA)/(2.4*W0),2.)-pow((b-cy)/.24,2.))*fade;',
    '  float pm=ss(.5,1.,ph),cm=mix(.52,-.45,pm),gM=exp(-pow(s0/(3.2*W0),2.)-pow((b-cm)/.3,2.))*ss(.48,.6,ph)*(1.-ss(.92,1.,ph))*1.35;',
    '  L=gB+gS+gM;tint=(UM*gB+SF*gS+WT*gM)/max(L,1e-3);',
    ' }else if(MODE<1.5){', /* «Два берега» */
    '  float ph=fract(T/8.),ctr=1.3-ph*1.75,dv=(bi-ctr)/hw;L=exp(-dv*dv);',
    '  float sd=clamp(s0<0.?s0/(10.*W0):s0/(3.2*W0),-1.,1.);',
    '  L*=s0<0.?mix(.55,1.,exp(-pow(s0/(9.*W0),2.))):1.;tint=sd<0.?mix(WT,UM,ss(.15,.9,-sd)):mix(WT,SF,ss(.15,.9,sd));',
    ' }else if(MODE<2.5){', /* «Диалог» — restored exactly as first shown (Olga 07.12: the first one was the strongest): whole-width waves
       take turns — ultramarine, saffron, then a brighter common white-turquoise — strongest around the seam */
    /* Olga 07.12, on the restored «Диалог»: the light tilted (rising to the right, with the lean of the terraces); the saffron one
       softer, broader and slower; every light breathes — it seems to come nearer and draw back: a little larger and brighter, then
       smaller and fainter — without changing its shape. The cycle is slower (16.5 s). */
    '  float ph=fract(T/16.5)*3.,wi=floor(ph),p=fract(ph),sf=(wi>.5&&wi<1.5)?1.:0.;',
    '  float ctr=1.36-ss(0.,.86+.14*sf,p)*1.86;',
    '  float br=.5+.5*sin(T*1.1+wi*2.1)*cos(T*.43+1.3),z=.86+.28*br;', /* nearer ↔ farther */
    '  float bt=b+(a-.75)*.2,hwc=(PORT>.5?.2:.3)*(1.+.25*sf)*z,dv=(bt-ctr)/hwc;',
    '  L=exp(-dv*dv)*(wi>1.5?1.25:1.)*(sf>.5?.8:1.)*(.68+.46*br)*mix(.22,1.,exp(-pow(s0/(8.*W0*z),2.)));tint=wi<.5?UM:(wi<1.5?SF:WT);',
    ' }else{',
    '  float tc=mod(T,23.5),st=tc<10.5?0.:10.5,dur=tc<10.5?6.6:7.6,p=(tc-st)/dur;',
    '  float pk=clamp(p,0.,1.),e=mix(pk*pk*(3.-2.*pk),pow(pk,1.6),.5),on=1.-ss(.9,1.,p);',
    '  float hb=1.25-e*1.65,u=s0/W0,ww=(PORT>.5?1.:1.35)*W0;',
    '  vec3 hwB=vec3(150.,190.,255.),hwS=vec3(255.,214.,150.);',
    '  if(MODE>8.5&&MODE<9.5){', /* «Глубина» */
    '   float t3=mod(T,31.);float lu=deep(t3,0.,-3.*W0,.72,s0,b,W0,T)+deep(t3,16.2,-5.*W0,.62,s0,b,W0,T);',
    '   float ls=deep(t3,5.6,1.2*W0,.78,s0,b,W0,T)+deep(t3,21.,.4*W0,.66,s0,b,W0,T);',
    '   float lw=deep(t3,10.6,-1.*W0,.7,s0,b,W0,T)+deep(t3,26.,-2.2*W0,.74,s0,b,W0,T)+deep(t3+31.,26.,-2.2*W0,.74,s0,b,W0,T);',
    '   ls*=.85;lw*=1.15;L=lu+ls+lw;tint=(UM*lu+SF*ls+WT*lw)/max(L,1e-3);',
    '  }else if(MODE>7.5){', /* «Перелив» and its variations */
    '   float slow=MODE>11.5?1.:0.,d1=slow>.5?14.:9.5,d2=slow>.5?17.:11.;', /* Olga 07.12: the light comes more often — shorter rises */
    '   float t2=mod(T,d1+d2),dir=t2<d1?0.:1.,p=dir<.5?t2/d1:(t2-d1)/d2;',
    '   float q2=2.*p-1.,el=.5+.5*sign(q2)*pow(abs(q2),1.6);', /* «медленно»: the light lingers around the middle */
    '   float ctr=slow>.5?1.36-el*1.86:1.18-mix(p,ss(0.,1.,p),.55)*1.45,', /* starts at the bottom edge, leaves just past the top: no empty screen in between */
    '        br=.5+.5*sin(T*.9+dir*2.)*cos(T*.37+1.),z=.86+.28*br;',
    '   float bt=b+(a-.75)*.1,dv=(bt-ctr)/((PORT>.5?.3:.44)*z),on=slow>.5?ss(0.,.08,p)*(1.-ss(.86,1.,p)):ss(0.,.05,p)*(1.-ss(.9,1.,p));',
    '   vec3 lo3=dir<.5?UM:SF,hi3=dir<.5?SF:UM;', /* bottom colour → clear light → top colour */
    '   vec4 tr=MODE<8.5?vec4(.12,.48,.52,.88):(MODE<10.5?vec4(.36,.49,.51,.64):(MODE<11.5?vec4(.46,.5,.5,.54):vec4(.36,.48,.52,.64)));',
    '   float wk=MODE>10.5&&MODE<11.5?.55:1.;', /* «вспышка»: the turn only half-way to the clear light, carried by the flash */
    '   tint=mix(mix(lo3,mix(lo3,WT,wk),ss(tr.x,tr.y,p)),hi3,ss(tr.z,tr.w,p));',
    '   float fls=MODE>10.5&&MODE<11.5?.55*exp(-pow((p-.5)/.045,2.)):0.;',
    '   L=exp(-dv*dv)*on*(.7+.42*br)*(1.+.2*(1.-abs(p-.5)*2.)+fls)*mix(.4,1.,exp(-pow(s0/(11.*W0*z),2.)));gw=1.;',
    '  }else if(MODE>6.5){', /* «Дыхание» */
    '   float ph=fract(T/16.5)*3.,wi=floor(ph),p=fract(ph),sf=(wi>.5&&wi<1.5)?1.:0.;',
    '   float ctr=1.36-ss(0.,.86+.14*sf,p)*1.86;',
    '   float br=.5+.5*sin(T*.72+wi*2.1)*cos(T*.29+1.3),z=.78+.44*br;', /* deeper, slower breathing */
    '   float dv=(bi-ctr)/((PORT>.5?.2:.3)*(1.+.25*sf)*z);',
    '   L=exp(-dv*dv)*(wi>1.5?1.25:1.)*(sf>.5?.8:1.)*(.52+.68*br)*mix(.22,1.,exp(-pow(s0/(8.*W0*z),2.)));',
    '   tint=wi<.5?UM:(wi<1.5?SF:WT);rk=.35+1.15*br;', /* nearer: the edges sharpen in the light; farther: they go soft */
    '  }else if(MODE>5.5){', /* «Разговор» */
    '   float t4=mod(T,40.),lu=0.,ls=0.;',
    '   lu+=talk(t4,0.,u,b,T)+talk(t4,13.8,u,b,T)+talk(t4,27.5,u,b,T)+talk(t4+40.,27.5,u,b,T);',
    '   ls+=talk(t4,6.4,u,b,T)+talk(t4,18.6,u,b,T)+talk(t4,32.2,u,b,T)+talk(t4+40.,32.2,u,b,T);',
    '   float wgt=mix(.35,1.,exp(-pow(s0/(9.*W0),2.)));lu*=wgt;ls*=wgt*.82;',
    '   L=lu+ls;float ov=clamp(min(lu,ls)*2.2/max(L,1e-3),0.,1.);',
    '   tint=mix((UM*lu+SF*ls)/max(L,1e-3),WT,ov);L=min(L,1.25);',
    '  }else if(MODE<3.5){', /* «Клин» */
    '   float xB=-(PORT>.5?2.6:8.)*W0*pow(ss(.1,1.05,b),.8),xS=(PORT>.5?2.6:3.8)*W0*ss(.1,1.05,b);',
    '   float gB=comet(s0-xB,ww,b,hb,.95)*on,gS=comet(s0-xS,ww*.95,b,hb+.03,.9)*on*.92;',
    '   float meet=ss(.42,.18,hb),gM=exp(-u*u/2.2)*exp(-pow((b-hb)/.16,2.))*meet*on*1.3;',
    '   gB*=1.-.85*meet*ss(.3,.05,b);gS*=1.-.85*meet*ss(.3,.05,b);',
    '   float hB=exp(-pow((b-hb)/.08,2.));',
    '   L=gB+gS+gM;tint=(mix(UM,hwB,hB*.45)*gB+mix(vec3(250.,124.,34.),hwS,hB*.4)*gS+WT*1.25*gM)/max(L,1e-3);',
    '  }else if(MODE<4.5){', /* «Сцепка» */
    '   float A=(PORT>.5?2.4:5.5)*W0;',
    '   float xB=-A+A*1.3*ss(.9,.25,b)+.4*W0*sin(b*5.+T*.6),xS=A*.62-A*1.*ss(.95,.3,b)+.4*W0*sin(b*5.3-T*.55+1.);',
    '   float gB=comet(s0-xB,ww,b,hb,.95)*on,gS=comet(s0-xS,ww*.95,b,hb+.05,.9)*on*.92;',
    '   float xcr=exp(-pow((xB-xS)/(1.6*W0),2.)),gX=min(gB,gS)*xcr*2.2;',
    '   float runB=ss(1.,.15,b),runS=ss(1.,.2,b);', /* the colour-run along each stream, deeper below, lighter towards the top */
    '   L=gB+gS+gX;tint=(mix(UM*.85,hwB,runB*.55)*gB+mix(vec3(236.,110.,30.),hwS,runS*.5)*gS+WT*1.3*gX)/max(L,1e-3);',
    '  }else{', /* «Прилив» */
    '   float tw=ss(.45,.1,hb),lv=hb+.07*sin(u*.8+T*.7)+.03*sin(u*2.1-T*.5);', /* a soft, meandering rising edge */
    '   float body=b>lv?exp(-(b-lv)/.5):exp(-pow((lv-b)/.1,2.));',
    '   float cB=-(PORT>.5?2.4:5.5)*W0*(1.-.8*tw),cS=(PORT>.5?2.2:2.6)*W0*(1.-.8*tw);', /* near the top both turn towards the seam */
    '   float inB=exp(-pow(abs(s0-cB)/((PORT>.5?1.6:2.6)*W0),3.)),inS=exp(-pow(abs(s0-cS)/((PORT>.5?1.3:1.5)*W0),3.));',
    '   float gBl=inB*body*on*.9,gSl=inS*body*on*.8;',
    '   float gM=exp(-u*u/1.6)*exp(-pow((b-lv)/.14,2.))*tw*on*1.25;',
    '   L=gBl+gSl+gM;tint=(UM*gBl+vec3(250.,124.,34.)*gSl+WT*gM)/max(L,1e-3);',
    '  }',
    ' }',
    ' L*=FLOW;',
    /* the light lifts the relief a little, sets the light edges on fire in its colour, and leaves a soft glow on the faces */
    ' float eR=exp(-dr/(2.2*SC)),eL=exp(-dl/(3.*SC));',
    ' float seam=(k==-1||k==0)?1.15:1.;',
    /* warm light on a cool surface: the turquoise is first quieted where the light falls, so the saffron stays warm instead of
       mixing into olive */
    /* «Перелив» (gw): a glow, a hint of colour — the colour softened towards the light of the turquoise, the faces only lightly tinted,
       the rest given as light (Olga 07.12: too open, too bright, too sharp-edged) */
    ' if(gw>.5)tint=mix(tint,mix(vec3(118.,196.,192.),vec3(240.,200.,160.),ss(0.,60.,tint.r-tint.b)),.3);', /* cool colours soften towards the turquoise light, warm ones towards warm light */
    ' float warm=ss(0.,60.,tint.r-tint.b),mx=min(1.,L*(gw>.5?.28:.55)*seam);c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),mx*.75*warm);',
    ' c=mix(c,tint*(.42+.55*mult),mx);c+=tint*.13*L*gw;', /* the faces take the colour of the light (not added to the turquoise) */
    ' c+=tint*(eR*.75+eL*.2)*L*.85*fl*rk*(1.-.35*gw);', /* the two seam strips — the meeting line — hold a little more of it */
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
  var U = {}; ['R', 'T', 'TS', 'DPR', 'SC', 'SLOPE', 'NORM', 'RIGHTX', 'PORT', 'WAVE', 'SWAY', 'FLOW', 'MODE'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  function frame(tsec) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
    var w = Math.round(W * dpr), h = Math.round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h);
    var port = W < H * 1.05, s = port ? W / 900 : Math.min(W / 1440, H / 760), sc = Math.max(.75, s);
    var slope = (port ? .05 : .08) * W / H, norm = Math.sqrt(1 + slope * slope);
    gl.uniform2f(U.R, w, h); gl.uniform1f(U.T, tsec); gl.uniform1f(U.TS, tsec * LIVE); gl.uniform1f(U.DPR, dpr); gl.uniform1f(U.SC, sc);
    gl.uniform1f(U.SLOPE, slope); gl.uniform1f(U.NORM, norm); gl.uniform1f(U.RIGHTX, W - (53 + 62 + 71 + 80 + 89) * sc * norm);
    gl.uniform1f(U.PORT, port ? 1 : 0); gl.uniform1f(U.WAVE, WAVE); gl.uniform1f(U.SWAY, RM ? 0 : SWAY); gl.uniform1f(U.FLOW, FLOW); gl.uniform1f(U.MODE, MODE);
    if (RM) gl.uniform1f(U.T, MODE === 0 ? 5.4 : MODE === 1 ? 3.9 : MODE === 2 ? 11.5 : MODE === 6 ? 4.4 : MODE === 7 ? 3.4 : MODE === 8 ? 5.5 : MODE === 9 ? 3.2 : MODE >= 10 ? 3.3 : 4.6); // reduced motion: a still frame with the light on screen
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  var t0 = performance.now(), vis = true, run = false;
  window.TERRACES_MODE = function (m) { MODE = m; frame((performance.now() - t0) / 1000 * SPEED); };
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
