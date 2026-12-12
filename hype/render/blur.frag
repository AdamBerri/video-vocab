#version 430
out vec4 col;
uniform sampler2D frame;
uniform vec2 res,blade;
uniform float pulse,spin;
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 vec2 p=uv-.5;
 vec2 v=blade+p*pulse+vec2(-p.y,p.x)*spin;
 vec3 c=texture(frame,uv).rgb;
 if(length(v)>.0002){
   float jitter=fract(dot(gl_FragCoord.xy,vec2(.6663,.475)))-.5;
   for(int i=0;i<17;i++)c+=texture(frame,clamp(uv+v*((float(i)+jitter)/16.-.5),0.,1.)).rgb;
   c/=18.;
 }
 col=vec4(c,1.);
}
