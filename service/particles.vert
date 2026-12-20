#version 300 es
precision highp float;
precision highp int;
// Adjacent keyframes share one particle order. xy = twelfths of a pixel,
// rgb = square-root encoded radiance, w = radius. Seeds preserve shape motion.
layout(location=0) in vec2 posA;
layout(location=1) in vec4 colorA;
layout(location=2) in float seedA;
layout(location=3) in vec2 posB;
layout(location=4) in vec4 colorB;
layout(location=5) in float seedB;
uniform sampler2D seeds;
uniform int scene;
uniform vec2 viewport;
uniform vec4 mapA, mapB;
uniform vec4 cubes[4];
uniform float opacity;
uniform float time, progress, sizeFactor, assemble;
uniform bool mobile, still;
out vec3 light;
const float TAU=6.2831853;
float sat(float v){return clamp(v,0.,1.);}
float sq(float x){return x*x;}
float wave(float x){return .5+.5*sin(x);}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 ramp(float t){
  return mix(mix(vec3(.14,.33,1),vec3(.64,.41,.99),sat(t*2.)),vec3(1,.23,.096),sat(2.*t-1.));
}
struct Point {vec2 xy;vec3 tint;float radius;};
Point pose(int k,vec2 xy,vec4 rgba,int id,vec4 layoutMap){
  vec2 p=xy/12.-2048.;
  vec3 color=rgba.rgb*rgba.rgb*6.;
  float radius=rgba.w*1.9921875;
  ivec2 ref=ivec2((id%368)*2,id/368);
  vec4 a=texelFetch(seeds,ref,0), b=texelFetch(seeds,ref+ivec2(1,0),0);
  float u=(float(id%368)+.5)/368., v=(float(id/368)+.5)/148.;
  float t=time+3.;
  if(k==0){
    float sec=time+3.;
    float arrive=still?1.:smoothstep(.03+.42*a.z,1.24+.42*a.z+.74*b.w,assemble);
    float free=1.-arrive, lat=3.14159*(v-.5), angle=TAU*u+sec*.51+.052*sin(7.*lat+sec*2.6);
    float z=cos(lat)*sin(angle);
    vec2 n=rot(.33*sin(sec*1.32)+.18*sin(sec*2.05))*vec2(cos(lat)*cos(angle),sin(lat));
    float X=n.x,Y=n.y;
    float r=.986+.036*sin(3.28*sec)+.044*sin(9.*Y-4.*X+3.4*sec)+.028*cos(16.*X+6.*z+3.*sec)
       +.021*sin(22.*z+12.*Y+4.1*sec)+.009*sin(27.*X-20.*Y+sec*3.7);
    float halo=pow(a.y,9.);
    vec2 d=n*r*vec2(555,438)*(1.+halo*(.52+.21*sin(5.*lat+3.*angle+sec)+.07*b.y));
    d=rot(free*(.64+.37*b.z))*d*(1.+vec2(.58,.48)*free)+free*b.xy*vec2(490,325);
    p=vec2(720,495)+d*vec2(.98,.882);
    float rim=exp(-6.*z*z);
    float pulse=.85+.31*cos(angle*21.+2.4*sec)+.17*sin(sec*4.+X*9.+Y*6.);
    float glow=(.032+1.68*rim)*(.32+a.x)*(.2+cos(lat))*pulse*(1.82-1.36*halo)+halo*(.24+.27*a.x);
    float dust=(.32+1.95*pow(a.w,5.))*(.72+.28*sin(4.*sec+b.w*TAU));
    // Leave a clear center for wrapped phone titles and the guarantee.
    vec2 edge=abs(p-vec2(720,471))/(mobile?vec2(451,316):vec2(384,262));
    float mask=smoothstep(.96,1.27,pow(dot(edge*edge,edge*edge),.25));
    color=ramp(.49+.34*X-.46*Y+.13*sin(sec*1.57))*.72*mix(dust,glow,arrive)*mask*(1.+.52*sin(3.14159*arrive))*smoothstep(78.,174.,p.y);
    color*=1.-smoothstep(855.,945.,p.y);
    radius=.50+.27*a.y+.42*free*b.w;
  }else if(k==2 && id%11<3){
    float i=float(id%5),j=float((id/5)%3+1),f=fract(a.y+.41*t),g=1.-f;
    vec2 start=vec2(123.+i*151.,196.-5.6*sq(i-2.)),end=vec2(123.+mod(i+j,5.)*151.,58.);
    float skew=(i-2.)*17.;
    vec2 mid1=vec2(start.x+skew,42.+j*27.+12.*sin(2.*t+j)),mid2=vec2(end.x-skew,210.-j*46.);
    p=vec2(566,397)+g*g*g*start+3.*g*g*f*mid1+3.*g*f*f*mid2+f*f*f*end+b.xy*(2.+pow(a.x,8.)*15.+5.*a.w*a.w);
    color=ramp(i*.25)*(.23+.45*sq(a.z))*(.48+1.45*pow(wave(1.26*t-1.256*i),6.))*smoothstep(0.,.11,min(f,g));
  }else if(k==1 || k==2 || k==6 || k==8){
    float i=float(id%(k==2?5:k==6?2:1));
    float head=smoothstep(0.,78.,(k==1?700.:k==2?706.:729.)-p.y);
    float phase=time*1.65+i*1.78;
    p+=head*vec2(4.*sin(phase),2.6*cos(phase*1.4))+vec2(sin(time+a.x*TAU),cos(time+a.y*TAU))*.88;
    color*=.94+.17*sin(t*2.+a.x*40.)+.55*pow(wave(.078*p.y+phase*2.),6.);
  }else if(k==3){
    float side=id%2==1?1.:-1.,angle=TAU*a.x+.34*t,ang=angle+.042*sin(3.*angle+t);
    float spread=2.5+pow(b.w,8.)*39.,glow;
    vec2 d;
    if(a.y<.74){
      float f=a.y<.15?1.:a.z,R=8.+150.*pow(sin(1.570796*f),1.27);
      d=vec2(R*cos(ang),side*161.*f+.164*R*sin(ang));
      glow=(.35+.63*sq(cos(ang)))*(f==1.?.7:.56);
    }else if(a.y<.955){
      float s=sqrt(a.z),fill=wave(.64*time),r=side<0.?132.-60.*fill:90.+46.*fill;
      d=vec2(s*r*cos(ang),(side<0.?-109.+49.*fill+21.*pow(1.-s,3.):119.-48.*fill+s*(42.+48.*fill))+.164*r*s*sin(ang));
      spread=2.4+pow(b.w,8.)*12.;glow=.46;
    }else{
      float f=fract(a.z+.95*t);
      d=vec2(sin(ang)*1.3,-53.+183.*f*f);
      spread=1.3+sq(f)*5.+pow(b.w,8.)*8.;glow=.74*smoothstep(0.,.12,min(f-.12,1.-f));
    }
    p=vec2(990,330)+d+b.xy*spread;
    color=ramp(.5+d.y/465.+d.x/680.)*((.23+1.18*a.w)*glow);
  }else if(k==4){
    float f=float(id%9)/8.,q=pow(a.z,8.),w=b.w-.5;
    float ang=TAU*a.x+t*.27,h=TAU*f+.07*w,phi=ang*2.+h;
    float m=133.+115.*cos(ang*3.+h*.7+1.2*f+t*.28)+28.*cos(ang*5.+h*2.)+w*11.;
    float x=m*cos(phi),y=(m+25.)*sin(phi),z=139.*sin(ang*3.+h*.7);
    float d=.32+.29*sin(h*2.+.7*t);
    vec2 result=rot(h*.45+.24*t)*vec2(x,y*cos(d)-z*sin(d));
    float shine=.24+.46*sq(wave(ang*4.+h))+.7*pow(wave(ang*7.-h),8.);
    p=vec2(1020,477)+vec2(1.04,1)*result+vec2(24.*sin(3.*h),35.*cos(4.*h))+b.xy*(1.+q*50.+3.*sq(w));
    color=ramp(.5+.4*sin(h*1.09+ang*.42)+.17*result.x/230.)*(shine*1.97*(.8+.37*z/140.)*(.85-.56*q)*(.19+1.47*sq(a.w)));
  }else if(k==5 || k==11){
    int stage=k==5?0:id%4;
    if(k==5 && id%8==3)p+=vec2(-122.,125.)*smoothstep(.12,.88,wave(time*.88-1.57));
    p.y+=5.*sin(time*1.3+float(stage));
    p+=vec2(sin(time+a.x*TAU),cos(time+a.z*TAU))*1.5;
    color*=.96+.21*sin(2.*t+a.x*TAU);
    if(k==11)layoutMap=cubes[stage];
  }else if(k==7){
    float f=fract(a.x+.22*t),l=float(id%5),w=pow(1.-f,.86);
    float y=599.+15.*sin(8.*f-1.3*t)+w*((l-2.)*36.*cos(7.*f+l*.46-t)+26.*sin(12.*f+l-t)+sin(21.*f+l+t)*11.);
    p=vec2(10.+560.*f,y+b.y*(4.+w*(8.+38.*pow(a.y,8.))));
    color=ramp(l*.25)*smoothstep(0.,.15,min(f,1.-f))*(.09+.21*a.w);
  }else if(k==9){
    bool rung=a.x<.165;
    float y=(u-.5)*1090.;
    y=rung?round(y/35.)*35.:y+(a.y-.5)*10.;
    float angle=y*(3.14159/397.)+t*.6732;
    float r=(rung?2.*a.z-1.:a.z<.5?-1.:1.)*137.;
    vec2 noise=rung?vec2(4,3.2):vec2(17,16)*(1.+pow(b.w,10.)*4.);
    float z=cos(angle)*r+b.z*noise.x;
    p=vec2(1062,450)+1450./(1450.-z)*(vec2(sin(angle)*r,y+.06*z)+b.xy*noise);
    float nearZ=sat(.5+z/319.);
    color=mix(mix(vec3(.07,.16,1),vec3(.21,.32,1),nearZ),vec3(.91,.81,1),pow(a.y,4.)*.34);
    color=mix(color,vec3(1,.25,.11)*color.b*.92,smoothstep(.47,.51,a.z)*.85);
    color*=(rung?1.05:1.34)*(.85+.15*sin(3.*t+TAU*a.x))*(.35+.65*nearZ)*(.21+pow(a.w,3.)*1.8);
    color*=smoothstep(715.,803.,p.x)*smoothstep(78.,168.,p.y)*smoothstep(0.,60.,900.-p.y);
    radius=.59+.31*nearZ+.26*a.y;
  }else if(k==10){
    float d=v*v*1.75+.03,x=(u-.5)*2.36,xp=x*(.93+d*.69),s=(17.+t)*.73;
    p.y=584.+265.*pow(d,1.6)+129.*xp*xp-60.*d+28.*sin(5.*x+d*8.-s)+15.*sin(10.*x-d*13.+s)
      +7.*cos(21.*x+d*22.-s*1.3)+4.*sin(37.*x-d*26.+s)+3.*sin(57.*x+35.*d-s)+5.*d*sin(15.*x+2.*s);
    color*=1.-smoothstep(800.,960.,p.y);
  }
  return Point(layoutMap.xy+p*layoutMap.zw,color,radius);
}
void main(){
  float lag=.465*fract(float(gl_VertexID)*.618034);
  float f=smoothstep(lag,lag+.535,progress);
  Point a=pose(scene,posA,colorA,int(seedA),mapA),b=a;
  if(scene<11 && f>0.) b=pose(scene+1,posB,colorB,int(seedB),mapB);
  else if(scene==11)b.tint=vec3(0.);
  vec2 p=mix(a.xy,b.xy,f);
  gl_Position=vec4(p/viewport*vec2(2,-2)+vec2(-1,1),0,1);
  float diameter=mix(a.radius,b.radius,f)*sizeFactor*5.6;
  gl_PointSize=max(2.1,diameter);
  light=opacity*mix(a.tint,b.tint,f)*sq(diameter/gl_PointSize)*.36;
}
