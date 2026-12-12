#version 430
out vec4 color;
uniform vec2 res;
uniform int kind;
uniform float t;
uniform vec3 attitude,focus;
uniform float size,spread,phase,lighting;
uniform vec2 move;
uniform vec3 paper,ink;
uniform sampler2D label,display,word;
uniform vec4 typebox;
uniform float typealpha;
const float PI=3.14159265359;
const vec3 orange=vec3(1.0,.235,.022);
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float noise(vec2 n){return fract(52.982*fract(dot(n,vec2(.06711056,.00583715))));}
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec2 nearer(vec2 a,vec2 b){return b.x<a.x?b:a;}
float box2(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return min(max(d.x,d.y),0.)+length(max(d,0.))-r;}
float slab(vec2 d,float height,float r){vec2 q=d-vec2(0,height)+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float rounded(vec3 p,vec3 b,float r,float e){return slab(vec2(box2(p.xy,b.xy,r),abs(p.z)),b.z,e);}
float cylinder(vec3 p,float rad,float depth,float r){return slab(vec2(length(p.xy)-rad,abs(p.z)),depth,r);}
vec3 coords(vec3 p){p.xy=rot(attitude.z)*p.xy;p.xz=rot(attitude.y)*p.xz;p.yz=rot(attitude.x)*p.yz;return p;}
vec2 sdf(vec3 p){
 float e=spread;
 vec2 d=vec2(rounded(p-vec3(0,0,-.105-e*1.19),vec3(1.316,1.57,.158),.153,.059),3.);
 d=nearer(d,vec2(rounded(p-vec3(0,0,.055-.29*e),vec3(1.285,1.54,.041),.136,.021),8.));
 vec3 f=p-vec3(0,0,.185+e*.32);
 d=nearer(d,vec2(rounded(f,vec3(1.32,1.58,.092),.16,.036),1.));
 vec3 q=f-vec3(0,0,.095+.09*e);
 vec3 screen=q-vec3(-.367,.845,0);
 d=nearer(d,vec2(rounded(screen,vec3(.796,.29,.03),.058,.019),2.));
 vec3 a=q-vec3(-.44,-.13,.012+.49*e);
 d=nearer(d,vec2(cylinder(a,.687,.034,.017),6.));
 a.z-=.116+e*.44;
 d=nearer(d,vec2(cylinder(a,.642,.104,.026),4.));
 a.z-=.103;
 d=nearer(d,vec2(cylinder(a,.59,.022,.017),5.));
 vec3 dial=q-vec3(.855,.847,.103+e*.94);
 d=nearer(d,vec2(cylinder(dial,.261,.139,.026),7.));
 vec3 button=q-vec3(.702,-.072,.048+e*.84);
 button.xy=abs(button.xy)-vec2(.236,.268);
 d=nearer(d,vec2(rounded(button,vec3(.192,.198,.084),.055,.029),9.));
 vec3 pad=q-vec3(0,-1.127,.062+e*1.16);
 pad.x=abs(abs(pad.x)-.6)-.3;
 d=nearer(d,vec2(rounded(pad,vec3(.262,.237,.096),.062,.039),10.));
 return d;
}
vec3 normal(vec3 p){
 vec2 h=vec2(.0009,0);
 return normalize(vec3(sdf(p+h.xyy).x-sdf(p-h.xyy).x,sdf(p+h.yxy).x-sdf(p-h.yxy).x,sdf(p+h.yyx).x-sdf(p-h.yyx).x));
}
vec3 studio(vec3 ray,float r){
 vec3 u=normalize(vec3(ray.x*.85+ray.y*.31,ray.y-ray.x*.22,ray.z));
 float k=.04+r*.5;
 float side=smoothstep(.73-k,.755+k,u.x)*(1.-smoothstep(.88-k,.9+k,u.x));
 float top=smoothstep(.4-k,.48+k,u.y)*(1.-smoothstep(.56-k,.59+k,u.y));
 float back=smoothstep(-.74-k,-.72+k,u.z)*(1.-smoothstep(-.68-k,-.66+k,u.z));
 float key=smoothstep(.29-r,.98+r,dot(normalize(vec3(-.6,.84,.44)),u));
 return vec3(.032,.044,.066)+vec3(1.3,1.35,1.43)*(side*.86+top*.8+key*.85)+vec3(.8,.84,1.)*back*.6+vec3(1.,.85,.67)*pow(max(0.,-u.y),5.)*.57+max(0.,-u.x)*vec3(.24,.27,.3);
}
float line(float d,float w){return 1.-smoothstep(w,w+.002,abs(d));}
float circles(vec2 p, float n){return .5+.5*cos(atan(p.y,p.x)*n);}
float iso(float x,float width){return 1.-smoothstep(0.,width,abs(x));}
vec3 shade(vec3 p,vec3 rd,int m){
 vec3 n=normal(p),l=coords(normalize(vec3(-.43,.83,.74))),r=reflect(rd,n);
 float rim=pow(1.-sat(dot(-rd,n)),3.);
 float occ=1.;
 for(int j=1;j<=3;j++){float h=float(j)*.066;occ-=max(0.,h-sdf(p+n*h).x)*1.9;}
 float shadow=1.;
 for(int i=1;i<6;i++){float h=float(i)*.071;shadow=min(shadow,clamp(2.*sdf(p+l*h+n*.015).x/h,.2,1.));}
 float key=pow(max(0.,dot(n,l)),.7)*.7;
 float diffuse=.29+key*mix(.32,1.,shadow)+.145*n.y+.11*n.z;
 float speck=noise(floor(p.xy*1750.))-.5;
 vec3 glint=studio(r,.18);
 vec3 base=vec3(.76,.774,.795)*diffuse+glint*.18+speck*.043;
 vec3 matte=vec3(.057,.065,.083)*diffuse+glint*.073;
 vec3 raw=matte;
 vec3 q=p-vec3(0,0,.28+.41*spread);
 vec2 wheel=p.xy-vec2(-.44,-.13);
 float rad=length(wheel);
 if(m==1){
  raw=base;
  float logo=texture(label,p.xy*vec2(.5/1.32,-.5/1.58)+.5).r;
  if(n.z>.9)raw=mix(raw,vec3(.048,.054,.059),logo);
  if(abs(p.x-.86)<.27&&abs(p.y-.845)<.008)raw=matte;
  vec2 screw=abs(p.xy)-vec2(1.227,1.486);
  if(length(screw)<.035&&n.z>.82){
    raw=.26+.44*studio(normalize(r+vec3(screw*24.,0.)),.1);
    if(abs(screw.x+screw.y)<.008)raw*=.18;
  }
 }
 if(m==2){
  vec2 s=(p.xy-vec2(-.367,.845))*vec2(.5/.79,-.5/.29)+.5;
  raw=matte*.63+r.z*vec3(.003,.007,.014);
  float digits=texture(display,s).r;
  vec2 uv=(s-vec2(.343,.34))/vec2(.611,.54);float j=floor(uv.x*40.);
  float amp=.18+.58*pow(abs(sin(j*.22+t*7.)*.72+.25*sin(t*27.-j*.5)),1.)+.15*sin(j*.89+t*15.);
  float dotgrid=step(.09,fract(uv.x*40.))*step(.16,fract(uv.y*13.));
  if(n.z>.93){
   if(min(uv.x,uv.y)>0.&&max(uv.x,uv.y)<1.)raw+=vec3(1.32,.31,.035)*dotgrid*step(1.-uv.y,amp);
   raw+=vec3(.97,.98,.9)*digits;
   raw+=.045*smoothstep(.2,.24,s.x+.26*s.y);
  }
 }
 if(m==3){raw=matte*1.85+glint*.1; if(abs(n.x)>.9&&abs(p.y)<.59)raw*=1.-.83*line(fract(23.*p.y)-.5,.198)*step(abs(q.z+.39+spread*1.60),.066);}
 if(m==4||m==7){
   vec2 u=(m==4)?wheel:(p.xy-vec2(.855,.847));
   float ridge=circles(u,m==4?146.:55.);
   vec3 side=studio(normalize(r+vec3(normalize(u)*(.4*ridge-.2),0.)),.03)*(.48+.55*ridge)+.125;
   if(m==4)raw=side+smoothstep(.34,.87,n.z)*.17;
   if(m==7){
    raw=orange*(diffuse+.2)*mix(.65+ridge*.35,1.,max(0.,n.z))+side*.108;
    if(n.z>.97){u=rot(.48+phase*.34)*u;raw=mix(raw,vec3(.055),line(u.x,.012)*step(.112,u.y));}
   }
 }
 if(m==5){
   vec2 u=rot(-phase)*wheel;
   float grain=.5+.5*cos(rad*939.);
   float rays=pow(abs(dot(normalize(wheel),normalize(vec2(-.5,.68)+rd.xy*.68))),6.);
   raw=(vec3(.078,.085,.098)+glint*.05+.19*rays+.018*grain)*(.82+diffuse*.26);
   if(rad>.505)raw=mix(raw,vec3(.83),pow(circles(u,68.),23.)*.94*step(rad,.546));
   if(rad>.395&&rad<.398)raw+=.15;
   if(rad>.545&&n.z<.7)raw+=glint*.6;
   if(length(u-vec2(0,.474))<.019)raw=orange;
   if(rad<.151)raw=vec3(.046)+glint*.055;
   if(box2(vec2(abs(u.x),u.y)-vec2(.037,0.),vec2(.014,.068),.01)<0.)raw=vec3(.98);
 }
 if(m==6)raw=matte*.38;
 if(m==8){
  raw=vec3(.057,.125,.12)*diffuse;
  vec2 u=fract(p.xy*vec2(8.,13.))-.5;
  if(box2(u,vec2(.35,.28),.06)<0.)raw=matte*1.35;
  if(abs(u.x)>.422)raw=vec3(.93,.64,.22)*.79;
 }
 if(m==9){
  bool top=p.y>-.072;
  vec2 uv=vec2(abs(p.x-.702)-.236,abs(p.y+.072)-.268);
  raw=(p.x>.7?matte*1.17:base*.82);
  if(n.z>.96){
   float icon=line(uv.y,.012)*step(abs(uv.x),.065);
   if(top)icon=max(icon,line(uv.x,.012)*step(abs(uv.y),.066));
   if(p.x>.7)icon=top?line(length(uv)-.052,.011):line(length(uv),.046);
   raw=mix(raw,p.x>.7?(top?vec3(.95):orange):vec3(.05),icon);
  }
 }
 if(m==10){
  raw=p.x>.6?orange*(diffuse+.2)+glint*.07:matte*1.13;
  vec2 u=vec2(mod(p.x+.001,.6)-.3,p.y+1.127);
  if(n.z>.92){
    float icon=0.;
    if(p.x>.6){if(u.x>-.057&&u.x<.1-abs(u.y)*1.47)icon=1.;}
    else if(p.x>0.)icon=step(max(abs(u.x),abs(u.y)),.062);
    else{u.x*=p.x<-.6?-1.:1.;if(u.x<.05-abs(u.y)*1.43&&u.x>-.057||abs(u.x-.072)<.012&&abs(u.y)<.075)icon=1.;}
    raw=mix(raw,p.x>.6?vec3(.07):vec3(.85),icon);
  }
 }
 raw=raw*clamp(occ,.23,1.)+.36*rim*glint+.018*speck;
 if(kind==11){
    float wave=exp(-13.*sq(p.x+(.52*p.y)-lighting));
    raw=raw*(.105+1.4*wave)+.45*rim*glint+.18*wave*glint;
    if(m==2)raw+=.44*vec3(.97,.39,.04)*texture(display,(p.xy-vec2(-.367,.845))*vec2(.5/.79,-.5/.29)+.5).r;
 }
 return raw;
}
vec3 machine(vec3 ro,vec3 rd,vec3 bg){
 vec3 box=vec3(1.33,1.59,.66+spread*1.76);vec3 inv=1./rd;
 vec3 lb=(-box-ro)*inv,hb=(box-ro)*inv,nearv=min(lb,hb),farv=max(lb,hb);
 float start=max(max(nearv.x,nearv.y),nearv.z),end=min(min(farv.x,farv.y),farv.z);
 if(end<start)return bg;
 float dist=start;vec3 p;
 for(int i=0;i<85;i++){
  p=ro+dist*rd;
  vec2 h=sdf(p);
  if(h.x<.0008)return shade(p,rd,int(h.y));
  dist+=h.x;
  if(dist>end+.002)break;
 }
 return bg;
}
vec3 back(vec2 uv){
 float v=1.-.26*length(uv)+.11*uv.y-.05*uv.x;
 vec3 bg=paper*v;
 vec2 st=(uv-typebox.xy)/typebox.zw*vec2(1.,-1.)+.5;
 if(min(st.x,st.y)>0.&&max(st.x,st.y)<1.)bg=mix(bg,ink,texture(word,st).r*typealpha);
 return bg;
}
float sampleWord(vec2 uv,vec4 area){
  vec2 m=(uv-area.xy)/area.zw*vec2(1.,-1.)+.5;
  if(min(m.x,m.y)<0.||max(m.x,m.y)>1.)return 0.;
  return textureLod(word,m,clamp(log2(1900./(res.y*area.z)),0.,5.)).r;
}
float ringD(vec3 p){
 float a=atan(p.y,p.x);
 vec2 q=vec2(length(p.xy)-.967,p.z-.126*cos(3.*a+.7));
 q=rot(1.5*a+.45)*q;
 return box2(q,vec2(.325,.255),.124)*.79;
}
vec3 chrome(vec3 ro,vec3 rd,vec3 bg){
 float dp=dot(ro,rd);
 float delta=dp*dp-dot(ro,ro)+2.42;
 if(delta<0.)return bg;
 float k=-dp-sqrt(delta);
 vec3 p;float d=0.;
 for(int i=0;i<78;i++){
   p=ro+k*rd;
   d=ringD(p);
   if(d<.0005)break;
   k+=d;
   if(k>2.1-dp)return bg;
 }
 if(d>.003)return bg;
 vec2 e=vec2(.0007,0.);
 vec3 n=normalize(vec3(ringD(p+e.xyy),ringD(p+e.yxy),ringD(p+e.yyx))-d);
 float a=atan(p.y,p.x),j=cos(a*132.);
 n=normalize(n+vec3(-sin(a),cos(a),0.)*.14*sin(a*132.)*smoothstep(-.4,.85,j));
 vec3 rr=reflect(rd,n);
 float fine=pow(.5+.5*cos(a*132.),7.);
 vec3 light=studio(rr,.003);
 vec3 metal=light*mix(vec3(.73,.85,1.03),vec3(.65,.45,1.9),pow(sat(.43+.75*rr.x),2.))+.069;
 metal=mix(metal,vec3(.91,.99,1.17),pow(1.-abs(dot(n,rd)),4.));
 metal+=vec3(.33,.31,.66)*smoothstep(.82,.9,rr.z);
 metal*=.97-.36*fine;
 metal+=.025*noise(p.xy*800.);
 return metal;
}
float starD(vec3 p){
 float a=PI*.25;
 float dist=10.;
 for(int j=0;j<4;j++){
 dist=min(dist,rounded(p,vec3(.95,.146,.135),.03,.027));p.xy=rot(a)*p.xy;
 }
 return dist;
}
vec3 star(vec3 ro,vec3 rd,vec3 bg){
 float k=6.55;vec3 p;
 for(int i=0;i<56;i++){
   p=ro+k*rd;float d=starD(p);
   if(d<.0006){
    if(lighting>1.)return vec3(1.);
    vec2 e=vec2(.0007,0.);
    vec3 n=normalize(vec3(starD(p+e.xyy),starD(p+e.yxy),starD(p+e.yyx))-d);
    vec3 r=reflect(rd,n);
    vec3 col=orange*(.36+.77*max(0.,dot(n,coords(normalize(vec3(.6,.7,.94))))))+.23*studio(r,.24)+.026*noise(p.xy*1100.);
    col+=.087*pow(.5+.5*cos(p.x*490.),2.);
    return col;
   }
   k+=d;if(k>9.6)break;
 }
 return bg;
}
vec3 disc(vec2 uv, vec3 bg){
 float d=length(uv),a=atan(uv.y,uv.x)+phase;
 float radius=size;
 if(d>radius)return bg;
 float u=d/radius;
 float m=a-phase;
 float shine=pow(abs(cos(m-.4)),13.)+.3*pow(abs(cos(m-1.12)),33.);
 vec3 col=vec3(.04,.041,.051)+vec3(.32,.34,.4)*shine*(.5+.5*u);
 col+=.044*pow(abs(cos(u*706.)),3.);
 if(abs(u-.79)<.007||abs(u-.52)<.01||abs(u-.957)<.01)col*=.48;
 if(u>.987)col=vec3(.11)+shine*.62;
 if(u<.361){
   col=orange*(.9+u*.2);
   vec2 r=rot(-phase)*uv/radius;
   col=mix(col,vec3(.027),sampleWord(r,vec4(0.,.15,.47,.133)));
   if(u<.12&&u>.117)col=vec3(.12);
   if(u<.037)col=vec3(.016);
 }
 return col;
}
vec3 tunnel(vec2 p){
 float radius=max(.002,length(p));
 float a=(atan(p.y,p.x)/PI+1.)*.5;
 vec3 col=vec3(.014,.02,.052)+vec3(.23,.28,.96)*exp(-radius*6.);
 float r=.029/(radius+.0001);
 for(int i=0;i<3;i++){
    float n=121.+float(i)*77., id=floor(a*n);
    float rnd=noise(vec2(id,2.5+float(i)));
    float z=fract(r+phase*(.56+.17*i)+rnd*4.2);
    float streak=smoothstep(0.,.48,1.-abs(fract(a*n)-.5)*2.-.36);
    streak*=1.-smoothstep(.002,.025+spread*.12,abs(z-.45));
    streak*=smoothstep(.022,.19,radius);
    vec3 hue=mix(vec3(.24,.39,1.05),vec3(.94,.94,1.),pow(rnd,4.));
    col+=hue*streak*(.14+.98*rnd);
 }
 col+=vec3(.23,.41,1.)*exp(-abs(p.y)*58.)*spread;
 col+=vec3(.73,.78,1.)*exp(-radius*17.)*(1.+spread*5.);
 return col;
}
vec3 getFrame(vec2 uv){
 vec3 bg=back(uv);
 vec3 ro=coords(vec3(0,0,8.))+focus;
 vec3 rd=coords(normalize(vec3((uv-move)*size,-8.)));
 if(kind==1)return bg;
 if(kind==2)return chrome(ro,rd,bg);
 if(kind==3)return disc(uv-move,bg);
 if(kind==4)return bg;
 if(kind==5){
    float wave=lighting>0.&&lighting<.975?1.:0.;
    if(wave>0.)bg=mix(bg,vec3(.095,.072,.04),.33*(1.-smoothstep(.004,.007,abs(length(uv-move)-lighting))));
    return star(ro,rd,bg);
 }
 if(kind==7){
   vec2 p=uv;
   float u0=(p.x-typebox.x)/typebox.z+.5; float i=step(.2,u0)+step(.427,u0)+step(.612,u0)+step(.818,u0);
   float u=sat((t-.53-.046*i)*3.9);
   p.y-=pow(1.-u,3.)*-.39;
   float w=sampleWord(p,typebox)*step(-.158,uv.y)*step(-.41,uv.x);
   vec3 c=mix(bg,ink,w);
   for(int j=0;j<5;j++){
     float b=float(j),y=sat((t-.085-b*.052)*4.3);
     float h=(.083+.173*(1.-abs(b-2.)/2.))*(1.-pow(1.-y,3.))*(1.+.2*sin(14.*y)*sin(PI*y));
     float mark=box2(uv-vec2(-.598+.067*(b-2.),0.),vec2(.024,h+.0001),.023);
     if(y>0.)c=mix(c,orange,1.-smoothstep(-.0006,.0006,mark));
   }
   return c;
 }
 if(kind==9){
    float mask=sampleWord(uv,typebox);
    if(mask<.001)return paper;
    vec3 body=chrome(ro,rd,vec3(.34,.245,.96));
    return mix(paper,body,mask);
 }
 if(kind==10)return tunnel(uv);
 return machine(ro,rd,bg);
}
void main(){
 vec2 uv=(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)-.5*res)/res.y;
 vec3 rgb=getFrame(uv);
 color=vec4(rgb+(noise(gl_FragCoord.xy)-.5)*.012,1.);
}
