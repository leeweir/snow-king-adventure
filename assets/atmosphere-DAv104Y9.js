import{k as T,h as Me,p as ke,c as ae}from"./swing-CRGoWqmX.js";import{U as ve,aL as le,y as ue,C as Ce,h as O,ac as Pe,aD as je,ae as de,at as Te,S as Fe,B as fe,ad as K,E as ge,Q as oe,aA as me,av as Ie,aw as Be,ax as Re,ay as We,al as te,x as He,I as Ue,au as Ee,g as we,aB as Le,ab as Ne,X as he,c as ye,ap as Se,K as be,aq as _e,az as De,i as Ge,V as ze}from"./three-C6hDw4jb.js";import"./rui-map-BgeToGTf.js";import"./gltf-D42lzWnO.js";import"./rapier-OnF19VgH.js";const{sin:Oe,cos:ne,PI:ie,hypot:Ve}=Math,E=15087422,pe=10100278,P=16773848,se=16776438,Ae=12877906,_=15908487,H=617325,xe=4241576,F=2635845,U=8098712,Q=11532012,Z=16772268;function J(s,l){const t=[],i=[],u=[],o=[],r=[],a=new Ce,e=new O,n=new O(0,1,0),c=new Pe,v=new je(1,10,7),d=new de(1,1,1,10);function x(M,h,m,k,w,C,y,I,R,p){const{position:S,normal:A,uv:f}=M.attributes,b=t.length/3;a.setHex(h);for(let g=0;g<S.count;g++)if(e.set(S.getX(g)*C,S.getY(g)*y,S.getZ(g)*I),R&&e.applyQuaternion(R),t.push(m+e.x,k+e.y,w+e.z),e.set(A.getX(g)/C,A.getY(g)/y,A.getZ(g)/I).normalize(),R&&e.applyQuaternion(R),i.push(e.x,e.y,e.z),u.push(a.r,a.g,a.b),p){const[N,Y,j,W]=p;r.push((N+j*f.getX(g))/2048,1-(Y+W*(1-f.getY(g)))/1024)}for(const g of M.index.array)o.push(b+g)}function z(M,h,m,k,w,C,y,I){x(c,M,h,m,k,w,C,y,I&&new oe().setFromEuler(new Ie(...I)))}function V(M,h,m,k,w,C=w,y=w){x(v,M,h,m,k,w,C,y)}function $(M,h,m,k,w,C,y=w){y===w?x(d,M,h,m,k,w,C,w):x(new de(w,y,C,14),M,h,m,k,1,1,1)}function B(M,h,m,k,w,C,y,I){const R=new O(w-h,C-m,y-k),p=R.length();x(d,M,(h+w)/2,(m+C)/2,(k+y)/2,I,p,I,new oe().setFromUnitVectors(n,R.normalize()))}function q(M,h,m,k,w,C,y){x(new me,16777215,M,h,m,k,w,1,new oe().setFromAxisAngle(n,C),y)}function L(M){const h=new fe;h.setIndex(o),h.setAttribute("position",new K(t,3)),h.setAttribute("normal",new K(i,3)),h.setAttribute("color",new K(u,3)),r.length&&h.setAttribute("uv",new K(r,2));const m=new ge(h,l);return m.name=M,s.add(m),m}return{box:z,ball:V,post:$,rail:B,label:q,finish:L}}function Ye(s){const l=document.createElement("canvas");l.width=s?1024:2048,l.height=l.width/2;const t=l.getContext("2d");s&&t.scale(.5,.5);const i=(a,e,n,c,v,d=750)=>{t.textAlign="center",t.fillStyle=v,t.font=d+" "+c+'px "PingFang SC", "Microsoft YaHei", sans-serif',t.fillText(a,e,n)};function u(a,e,n,c,v){t.save(),t.translate(a,e),t.scale(n,n),t.fillStyle="#efa855",t.beginPath(),t.moveTo(-61,3),t.lineTo(61,3),t.lineTo(0,135),t.fill(),t.save(),t.clip(),t.strokeStyle="#b86a32",t.lineWidth=5;for(let d=-4;d<5;d++)for(const x of[-1,1])t.beginPath(),t.moveTo(d*25,0),t.lineTo(d*25+95*x,134),t.stroke();t.restore();for(let d=0;d<4;d++)t.fillStyle=d%2?v:c,t.beginPath(),t.ellipse(-4*d,-d*34,75-13*d,32,-.11,0,ie*2),t.fill();t.restore()}t.fillStyle="#dc2637",t.fillRect(0,0,2048,1024),u(176,157,.94,"#fffdf3","#ffcab8"),i("冰 淇 淋 驿 站",896,228,193,"#fffbed",850),i("明珠广场",1732,143,74,"#fff9d7"),i("PEARL PLAZA",1732,219,45,"#ffdbb1"),t.fillStyle="#ffceab",t.fillRect(1446,70,5,180),[["草莓雪顶","STRAWBERRY","#ffded7","#ef6581"],["海盐香草","SEA SALT  ·  VANILLA","#feecd0","#edc88d"],["青柠抹茶","MATCHA  ·  LIME","#cbefe4","#77c499"],["榛果可可","HAZELNUT  ·  COCOA","#efdbca","#ac6548"]].forEach(([a,e,n,c],v)=>{const d=v*512;t.fillStyle=n,t.fillRect(d,320,512,512),u(d+256,494,1.1,"#fffdf2",c),i(a,d+256,735,77,"#382334"),i(e,d+256,791,30,"#94554d",550)}),t.fillStyle="#096563",t.fillRect(0,832,2048,192),i("现制甜筒    ·    SOFT SERVE",512,952,66,"#fff3d7"),i("取 餐    PICK UP",1536,960,90,"#fff3d7");const r=new Te(l);return r.colorSpace=Fe,r.anisotropy=4,r}function Xe({box:s,ball:l,post:t,rail:i},u,o,r){s(11376256,0,-.02,0,14.1,.1,10.1);for(let e=0;e<14;e++)for(let n=0;n<10;n++)s((e+n)%2?15193533:15590606,e-6.5,.033,n-4.5,.989,.01,.989);s(P,0,2.75,-4.875,14,5.5,.25),s(P,-6.875,2.75,-3,.25,5.5,4),s(pe,-6.875,2.75,4.75,.25,5.5,.5),s(E,-6.877,2.75,4.75,.34,5.45,.42),s(H,6.875,.63,0,.25,1.26,10),o.box(Q,6.88,2.95,0,.04,3.4,10);for(let e=0;e<=5;e++)s(F,6.875,2.91,e*1.94-4.83,.23,4.8,.135);s(H,6.875,4.93,0,.25,1.06,10),s(pe,0,5.71,0,14.5,.4,10.5),s(P,0,5.45,0,14,.13,10);for(let e=-14;e<=14;e++)s(_,.465*e,5.309,0,.22,.16,9.65);for(const e of[-5.5,-1.6,1.6,5.5])for(const n of[-1.1,2.3])t(F,e,4.8,n,.028,1.2),t(H,e,4.25,n,.09,.32,.34),u.ball(Z,e,4.08,n,.255,.126,.255);s(Ae,1.5,.59,-4.22,8.2,1.08,1),s(F,1.5,1.176,-4.21,8.31,.11,1.07);for(let e=0;e<4;e++){const n=-1.53+2.02*e;s(H,n,3.45,-4.62,1.96,1.96,.22),r.label(n,3.45,-4.49,1.83,1.83,0,[e*512+4,324,504,504])}for(const e of[-1.62,-.42,4.5]){s(U,e,1.774,-4.2,.91,1.09,.77),s(F,e,1.74,-3.79,.72,.73,.09),u.box(Q,e,2.016,-3.73,.34,.085,.04);for(const n of[-.21,0,.21])i(U,e+n,1.85,-3.74,e+n,1.75,-3.58,.047),l(E,e+n,1.85,-3.57,.069)}for(const e of[1.23,1.81]){s(_,2,e,-4.12,3.04,.067,.57);for(let n=0;n<10;n++){const c=.73+n*.279;t(n%2?se:E,c,e+.21,-4.11,.114,.35,.087);for(let v=0;v<3;v++)t(P,c,e+.39-v*.036,-4.11,.119,.013)}}s(xe,-6.69,1.39,-3,.14,2.71,3.9);for(const e of[1.35,2.34,3.33]){s(_,-6.4,e,-3,.61,.066,3.81);for(let n=0;n<9;n++){const c=n*.38-4.53;t([P,E,H][n%3],-6.39,e+.263,c,.153,.46),t(se,-6.39,e+.5,c,.162,.056),t(_,-6.39,e+.32,c,.154,.13)}}s(H,1.5,.544,-2.1,8.2,1.02,1.26),s(F,1.5,.139,-2.1,8.27,.18,1.32);for(let e=0;e<65;e++)s(xe,e*.125-2.5,.63,-1.46,.054,.77,.064);s(P,1.5,1.058,-2.1,8.34,.122,1.41),u.box(Z,1.5,.958,-1.419,8.1,.021,.025),r.label(.31,.61,-1.41,3.28,.54,0,[5,838,1014,180]),r.label(4.01,.61,-1.41,2.43,.45,0,[1029,838,1014,180]),s(U,.56,1.151,-2.08,4.01,.088,1.06);const a=[16748440,11522932,16370291,P,8409410,16766900,13876207];for(let e=0;e<a.length;e++){const n=e*.55-1.09;s(F,n,1.196,-2.08,.51,.058,.88);for(let c=0;c<3;c++)l(a[e],n,1.247,-2.37+.284*c,.219,.118,.184)}for(const e of[-1.435,2.548])s(U,e,1.443,-2.08,.057,.54,1.07),s(U,e,1.64,-1.582,.057,.095,.09);o.box(Q,.555,1.434,-1.58,3.94,.493,.028),o.box(Q,.555,1.69,-2.08,4,.025,1.05),u.box(se,.555,1.675,-1.58,4,.046,.044),t(F,-2.044,1.269,-1.78,.051,.31),s(F,-2.044,1.495,-1.78,.7,.422,.08,[-.23,0,0]),u.box(Q,-2.044,1.51,-1.73,.61,.328,.018,[-.23,0,0]);for(let e=0;e<5;e++){const n=3.12+e*.42;t(H,n,1.219,-1.97,.078,.2),t(_,n,1.45,-1.97,.139,.362,.048);for(let c=0;c<4;c++)l(a[e],n-.009*c,1.64+c*.088,-1.97,.162-c*.036,.089,.161-c*.031)}}function Ze({box:s,post:l,ball:t},i,u){for(const o of[-1,1])s(E,o*7.008,5.126,0,.29,1.362,10.35),s(E,0,5.126,o*5.012,14.21,1.362,.29),i.box(P,0,5.825,o*5.142,14.4,.055,.054),i.box(P,o*7.142,5.825,0,.055,.055,10.4),u.label(0,5.126,o*5.17,8.1,1.25,o>0?0:ie,[3,3,2042,312]),u.label(o*7.167,5.126,0,7.61,1.193,o*ie/2,[3,3,2042,312]);for(let o=0;o<31;o++){const r=(o-15)*.456,a=o%2?P:E;s(a,r,4.317,5.113,.455,.093,1.495,[.212,0,0]),s(a,r,4.09,5.82,.455,.193,.078),t(a,r,4.02,5.82,.227,.142,.04),o%2||i.ball(Z,r,3.944,5.89,.046)}for(let o=0;o<30;o++)s(o%2?_:Ae,o*.47-6.8,2.183,-5.052,.172,4.44,.121);for(let o=0;o<14;o++)s(_,-7.043,2.21,-4.9+o*.285,.127,4.42,.155);for(const o of[-6.875,6.875])for(let r=0;r<7;r++)l(r%2?P:E,o,.32+.62*r,4.813,.206,.62)}function $e({box:s,post:l,rail:t,ball:i},u){for(const[o,r,a]of Me){const e=o-T.x,n=r-T.z;for(const c of[0,a/2-.11,.11-a/2])l(F,e+c,.562,n,.072,1.075),l(U,e+c,.07,n,.149,.11),l(P,e+c,.811,n,.075,.116);for(const c of[1.04,.514])t(c>.6?16676658:U,e-a/2,c,n,e+a/2,c,n,.067);for(const c of[-1,1]){for(let v=0;v<3;v++){const d=e+c*(a*.5-.36-.31*v);t(P,d-.069,1.04,n,d+.069,1.04,n,.071)}u.ball(Z,e+c*(a/2-.11),1.11,n,.075,.053,.075)}}for(const o of[-36,13])for(const r of[-10,2,13]){l(F,o,2.23,r,.069,4.48,.128),l(U,o,.16,r,.229,.322),l(H,o,3.95,r,.324,.15,.152),u.post(Z,o,4.31,r,.419,.596,.317),l(F,o,4.73,r,.076,.25,.53),i(U,o,4.903,r,.086),s(F,o,3.55,r+.56,.054,.054,1.19),s(E,o,2.827,r+.6,.071,1.387,.928);for(const a of[-1,1]){const e=o+a*.047;s(_,e,2.598,r+.6,.037,.377,.237,[.22,0,0]);for(let n=0;n<3;n++)i(P,e,2.85+n*.142,r+.6,.033,.125,.271-.058*n)}}for(const[o,r]of[[-6,-3],[8.1,-.8],[8.1,-3],[-36,5],[13,5],[-36,-7],[13,-7]]){s(P,o,.331,r,1.217,.642,1.95),s(H,o,.596,r,1.239,.097,1.969),s(5717812,o,.663,r,1.113,.054,1.88);for(let a=0;a<16;a++){const e=a*7.13,n=o+.376*ne(e),c=r+.754*Oe(e);i(a%2?4752206:8825946,n,.806,c,.231,.245+.076*ne(5*e),.206),i([P,16741003,Z][a%3],n,1.065+.072*ne(5*e),c,.083,.064,.079)}}}function Qe(s,l){const t=new ve;t.name="明珠广场 · 冰淇淋驿站",t.position.set(T.x,T.y,T.z),s.add(t);const i=J(t,new le({vertexColors:!0,shininess:20,specular:2367520})),u=J(t,new ue({vertexColors:!0})),o=J(t,new le({vertexColors:!0,opacity:.21,transparent:!0,depthWrite:!1})),r=J(t,new ue({vertexColors:!0,map:Ye(l)}));return Xe(i,u,o,r),Ze(i,u,r),$e(i,u),i.finish("驿站 · 建筑与街景"),u.finish("驿站 · 灯光"),o.finish("驿站 · 橱窗"),r.finish("驿站 · 招牌和菜单"),a=>{const e=a.position;t.visible=Ve(e.x-T.x,e.y-T.y,e.z-T.z)<450}}const{cos:qe,sin:ee,PI:X,hypot:ce}=Math,Ke=X*2;function Je(s,l){const t=s.getObjectByName("Pedestrians");if(!t)return()=>{};const i=t.children[0].material,{data:u,width:o}=i.uniforms.uPose.value.image,r=l?10:16,a=[[-416.54,-354.17,-X/2,1.02],[-421.81,-351.46,X/2,.95],[-415.49,-351.31,X*.61,.99]],e=r+a.length,n=new Float32Array(o*e*4),c=new Be(n,o,e,Re,We),v={...i.uniforms,uPose:{value:c},uClose:{value:!1}},d=new te({uniforms:v,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He}),x=new ve;x.name="明珠广场 · 游客",s.add(x);const z=new Map;function V(p){if(z.has(p))return z.get(p);const S=t.children[p].geometry,A=new De;A.setIndex(S.index);for(const[b,g]of Object.entries(S.attributes))b!=="actor"&&A.setAttribute(b,g);A.setAttribute("actor",new Ge(new Float32Array(e),1).setUsage(Se));const f=new ge(A,d);return f.frustumCulled=f.visible=!1,x.add(f),z.set(p,f),f}const $=V(12),B=[],q=[[4,0],[9,9],[3,72],[8,27],[5,36],[0,18]];for(let p=0;p<e;p++){const[S,A]=q[p%q.length];n.set(u.subarray(A*o*4,(A+1)*o*4),p*o*4),p===0&&n.set([.93,.21,.24,1],156),B.push({type:S,seed:p*2.5347,speed:p%2?1.29:1.156,size:a[p]?.[3]??.94+.093*ee(p*14.5),near:V(S)})}const L=new Ue(new me(1.23,.87).rotateX(-X/2),new te({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      void main() {
        p=uv-.5;
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      void main() {gl_FragColor=vec4(.085,.078,.104,.4*exp(-19.*dot(p,p)));}`}),e);L.frustumCulled=!1,x.add(L);const M=[0,1].map(p=>{const S=[];for(let f=0;f<20;f++){const b=f*Ke/20;S.push(new O(-432+(25.5+p*1.76)*qe(b),4.093,-351+(12.28+p*1.49)*ee(b)))}const A=new Ee(S,!0);return{path:A,length:A.getLength()}}),h=new O,m=new O,k=new we,w=new Le,C=new Ne(h,2.6),y=[],I=l?3:5,R=(p,S)=>B[p].distance-B[S].distance;return(p,S)=>{const A=S.position;if(x.visible=ce(A.x-T.x,A.z-T.z,A.y-T.y)<145,!!x.visible){w.setFromProjectionMatrix(k.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)),L.count=0,y.length=0;for(const f of z.values())f.geometry.instanceCount=0;for(let f=0;f<e;f++){const b=B[f];let g,N=p;if(f<a.length){const[j,W,D]=a[f];h.set(j,4.123,W),g=D+.083*ee(p*.9+f);const G=1.218+.398*(b.speed-1.03)+.077*(b.seed*.57%1)-(b.type%2?.042:0);N=(.033-b.seed*.63+.004*ee(1.51*p+f))*G*b.size/b.speed}else{const j=f%2,{path:W,length:D}=M[j],G=he.euclideanModulo((f-a.length)/r+(j?-1:1)*b.speed*N/D,1);W.getPointAt(G,h),W.getTangentAt(G,m),g=Math.atan2(-m.z,m.x)+(j?X:0)}const Y=S.userData.courier;if(Y&&f>=a.length&&Y.y<7){const j=h.x-Y.x,W=h.z-Y.z,D=ce(j,W);if(D<2.6){const G=1.38*(1-he.smoothstep(D,0,2.6))/Math.max(.001,D);h.x+=j*G,h.z+=W*G}}if(w.intersectsSphere(C)){b.distance=h.distanceTo(A),y.push(f),ke(n,f,b,N,h.x,h.z,g,o);for(let j=0;j<13;j++)n[f*o*4+j*12+7]+=h.y-10.613;L.setMatrixAt(L.count++,k.makeRotationY(g).setPosition(h.x,h.y+.009,h.z))}}y.sort(R);for(let f=0;f<y.length;f++){const b=y[f],g=B[b],N=(f<I&&g.distance<(l?13:18)?g.near:$).geometry;N.attributes.actor.array[N.instanceCount++]=b}L.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0;for(const f of z.values())f.visible=f.geometry.instanceCount>0,f.visible&&(f.geometry.attributes.actor.needsUpdate=!0)}}}function et(s,l,t){const i=l.getObjectByName("近光灯");if(!i)return()=>{};const u=new fe,o=new ye(new Float32Array(i.instanceMatrix.count*12),3);o.setUsage(Se),u.setAttribute("position",o);const r=new be(u,new te({uniforms:t,transparent:!0,depthWrite:!1,blending:_e,vertexShader:`
      uniform float uHeight, uNight;
      varying vec3 light;
      void main() {
        vec4 p=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        float meters=max(1.,-p.z);
        gl_PointSize=clamp(1.15*uHeight/meters,4.,58.);
        light=((gl_VertexID&2)==0 ? vec3(.59,.83,1.) : vec3(1.,.044,.018))*
          (1.-smoothstep(110.,218.,meters))*uNight;
      }`,fragmentShader:`
      varying vec3 light;
      void main() {
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        float glow=.44*exp(-19.*r)+.95*exp(-240.*r)+.18*exp(-52.*abs(p.y)-18.*r);
        gl_FragColor=vec4(light,glow);
      }`}));r.frustumCulled=r.visible=!1,s.add(r);const a=new O,e=new we;return()=>{if(r.visible=i.visible&&t.uNight.value>.08,!r.visible)return;let n=0;for(let c=0;c<i.count;c++){i.getMatrixAt(c,e);const v=e.elements,x=ce(v[8],v[10])>8;for(const z of[1,-1]){const V=z*(x?5.41:2.46)-(x?9.15:6.23),$=z>0?x?1.06:.57:x?1.18:.81;for(const B of[-1,1])a.set(V/8,$-.025,B*(x?.99/9.5:.584/6.6)).applyMatrix4(e),o.setXYZ(n++,a.x,a.y,a.z)}}o.needsUpdate=!0,u.setDrawRange(0,n)}}const tt=`
uniform vec2 uWeather;
#define dome clearSky
#define aerial cityAir
`+ae+`
#undef dome
#undef aerial
vec3 dome(vec3 d) {
  float h = max(0., d.y);
  vec3 c = clearSky(d);
  if (uWeather.x > 0.) {
    vec2 uv = vec2(.168 - atan(-d.z,d.x)/(2.*PI), acos(clamp(h,0.,1.))*2./PI);
    float cloud = textureLod(uSky, uv, .2).r;
    float sun = max(0.,dot(d,normalize(vec3(-.89,.128,.45))));
    vec3 horizon = mix(vec3(.99,.516,.349),vec3(1.,.781,.398),pow(sun,3.));
    vec3 duskSky = mix(vec3(.173,.248,.493),vec3(.733,.47,.577),exp(-h*3.65));
    duskSky = mix(duskSky,horizon,exp(-h*10.));
    float plume = smoothstep(.32,.87,cloud)*smoothstep(.024,.22,h);
    duskSky = mix(duskSky, mix(vec3(1.,.598,.356),vec3(.91,.668,.664),h), .75*plume);
    duskSky += vec3(1.,.618,.267)*(.235*pow(sun,24.)+.66*pow(sun,1124.));
    duskSky += vec3(.9,.85,.7)*smoothstep(.99972,.9998,sun);
    return duskSky;
  }
  if (uWeather.y > 0.) {
    vec3 frost = mix(vec3(.468,.59,.753),vec3(.881,.929,.998),exp(-h*3.6));
    return mix(frost,vec3(.935,.957,1.),.67*smoothstep(.36,.81,c.r));
  }
  if (uNight > .98 && h > .08) {
    // The moon and sparse stars also appear in the glass of the towers.
    float moon = max(0.,dot(d,normalize(vec3(-.805,.39,-.44))));
    c += vec3(.43,.604,.774)*(.24*pow(moon,255.)+1.5*smoothstep(.9996,.99969,moon));
    vec2 space = d.xz / (h+.35) * 148.;
    float grain = hash21(floor(space));
    float star = 1.-smoothstep(.012,.16,length(fract(space)-.5));
    c += vec3(.83,.955,1.)*step(.982,grain)*star*smoothstep(.08,.61,h);
  }
  return c;
}
vec3 aerial(vec3 color, float meters) {
  if (uWeather.x > 0.) {
    vec3 warm = color * vec3(1.27,.954,.893);
    warm += vec3(.092,.027,.014) * smoothstep(.13,.86,color.r);
    return mix(warm,vec3(.93,.542,.41),1.-exp(-meters*(.000096+.000000061*meters)));
  }
  if (uWeather.y > 0.) {
    float l = dot(color,vec3(.23,.63,.14));
    vec3 cold = mix(color,vec3(l),.17)*vec3(.935,1.034,1.13);
    return mix(cold,vec3(.835,.904,.97),1.-exp(-meters*(.00032+.000000098*meters)));
  }
  return cityAir(color,meters);
}
`,ot=`
  if(uWeather.y > .5 && n.y>.43 && id>=28) {
    float flakes=texture2D(uStone,vWorld.xz*.057).g;
    float cap=smoothstep(.47,.94,n.y) * (id==52?.15:.47+.41*flakes);
    vec3 snow=vec3(.842,.911,.985)*(.68+.32*sun)*ao;
    c=mix(c,snow,cap);
  }
`;function nt(s,l){const t=new Set;s.traverse(({material:i})=>{!i?.isShaderMaterial||t.has(i)||(t.add(i),i.fragmentShader.includes(ae)&&(i.uniforms.uWeather=l,i.fragmentShader=i.fragmentShader.replace(ae,tt),i.fragmentShader.includes("float groundShadow(")&&(i.fragmentShader=i.fragmentShader.replace("c=mix(c,night,uNight)*ao;","$&"+ot)),i.needsUpdate=!0))})}function st(s,l,t){const i=t?3700:7800,u=new Float32Array(i*3);let o=71081;for(let e=0;e<u.length;e++)o=Math.imul(1664525,o)+1013904223>>>0,u[e]=42*o/4294967296;const r=new fe;r.setAttribute("position",new ye(u,3));const a=new be(r,new te({uniforms:{uTime:l.uTime,uHeight:l.uHeight,uShop:{value:new ze(T.x,T.z)}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime, uHeight;
      uniform vec2 uShop;
      varying float sparkle;
      void main() {
        float size=fract(position.x*.994+position.y*.381);
        float a=uTime*(.65+size*.28)+position.z;
        vec3 drift=vec3(.53*uTime+.62*sin(a),-uTime*(.9+size*1.43),.43*cos(a*.78));
        vec3 delta=mod(position+drift-cameraPosition+21.,42.)-21.;
        vec3 p=cameraPosition+delta;
        float radius=length(delta);
        sparkle=(.36+size*.6)*smoothstep(.7,3.,radius)*(1.-smoothstep(13.,21.,radius));
        vec2 wall=abs(p.xz-uShop);
        if(p.y<4.05 || (p.y<10. && wall.x<7.25 && wall.y<5.25))sparkle=0.;
        vec4 eye=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((.018+.047*size)*uHeight/max(1.,-eye.z),1.7,14.);
      }`,fragmentShader:`
      varying float sparkle;
      void main() {
        float glow=1.-smoothstep(.04,.49,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.955,.987,1.,glow*sparkle);
      }`}));return a.name="明珠雪 · 近景",a.frustumCulled=!1,a.renderOrder=9,a.visible=!1,s.add(a),a}const re={day:[0,15070207,14271920,16773599,1.97,2.05],sunset:[.43,16771040,13282245,16757102,1.95,2.45],night:[1,12377343,12229051,16768447,1.54,1.48],snow:[.17,15070975,12967666,16774378,2.28,1.59]};function lt({scene:s,street:l,camera:t,uniforms:i,compact:u,ambient:o,key:r}){const a={value:new ze};nt(s,a);const e=st(s,i,u),n=Qe(l,u),c=Je(s,u),v=et(s,l,i);let d=re.day;function x(z){Object.hasOwn(re,z)&&(d=re[z],a.value.set(+(z==="sunset"),+(z==="snow")),e.visible=z==="snow",i.uNight.value=d[0],o.color.setHex(d[1]),o.groundColor.setHex(d[2]),r.color.setHex(d[3]),r.position.set(-.6392,z==="sunset"?.22:.7042,.3077))}return{set:x,get night(){return d[0]},update(z){o.intensity=d[4],r.intensity=d[5],n(t),c(z,t),v()}}}export{lt as atmosphere};
