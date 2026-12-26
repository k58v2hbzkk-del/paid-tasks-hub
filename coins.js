/* Five stacks of 3D coins on a plain 2D canvas: one coin for each dollar before a first cash-out. */
(function(){
var c=document.getElementById('coins'),x=c.getContext('2d'),W,H,D,N=[1,3,5,10,20],X=[-2.15,-1.12,-.08,.97,2.08],TH=.135,R=.47,yaw=.18,drag=0,vel=0,t0,last=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=true;
var Q=[],k=0;for(var r=0;r<20;r++)for(var s=0;s<5;s++)if(r<N[s])Q.push({s:s,l:r,d:.25+(k++)*.085,a:(r*7+s*3)%5-2});var END=Q[Q.length-1].d+1;
var P=.34,cp=Math.cos(P),sp=Math.sin(P);
function pr(a,cy,sy,m,ox,oy){var X1=a[0]*cy+a[2]*sy,Z=-a[0]*sy+a[2]*cy,Y=a[1]*cp-Z*sp,z=a[1]*sp+Z*cp,f=9/(9-z);return[ox+X1*m*f,oy-Y*m*f,z,f]}
function coin(p,n,m){var rr=R*m*p[3],mi=Math.max(.02,Math.abs(n[2]))*rr,an=Math.atan2(-n[1],n[0])+Math.PI/2,sg=n[2]<0?-1:1,h=TH*m*p[3]*.94,dx=n[0]*h*sg,dy=-n[1]*h*sg,g;
 var ux=Math.cos(an)*rr,uy=Math.sin(an)*rr;
 g=x.createLinearGradient(p[0]-ux,p[1]-uy,p[0]+ux,p[1]+uy);g.addColorStop(0,'#5b3506');g.addColorStop(.22,'#e9b144');g.addColorStop(.4,'#fff0b8');g.addColorStop(.56,'#bf8020');g.addColorStop(1,'#4a2a04');
 x.fillStyle=g;x.beginPath();x.ellipse(p[0],p[1],rr,mi,an,0,7);x.fill();x.beginPath();x.moveTo(p[0]-ux,p[1]-uy);x.lineTo(p[0]+ux,p[1]+uy);x.lineTo(p[0]+ux+dx,p[1]+uy+dy);x.lineTo(p[0]-ux+dx,p[1]-uy+dy);x.fill();
 var a=p[0]+dx,b=p[1]+dy;g=x.createLinearGradient(a-rr,b-mi,a+rr,b+mi);g.addColorStop(0,'#ffeaa6');g.addColorStop(.5,'#f0b73f');g.addColorStop(1,'#a76a12');x.fillStyle=g;x.beginPath();x.ellipse(a,b,rr,mi,an,0,7);x.fill();
 x.strokeStyle='rgba(70,38,2,.75)';x.lineWidth=Math.max(1,m*.018);x.stroke();x.strokeStyle='rgba(110,64,6,.6)';x.beginPath();x.ellipse(a,b,rr*.76,mi*.76,an,0,7);x.stroke();
 if(mi>rr*.2){x.save();x.translate(a,b);x.rotate(an);x.scale(1,mi/rr);x.rotate(-an);x.fillStyle='#7c4a08';x.font='800 '+rr*1.02+'px Onest,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,rr*.05);x.restore()}}
function draw(t,y){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);var m=Math.min(W/5.75,H/4.05),ox=W/2,oy=H-m*.98,cy=Math.cos(y),sy=Math.sin(y),L=[];
 for(var s=0;s<5;s++){var b=pr([X[s],0,0],cy,sy,m,ox,oy);x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(b[0],b[1]+m*.05,R*m*1.2*b[3],R*m*.45*b[3],0,0,7);x.fill()}
 Q.forEach(function(q){var u=t-q.d;if(u<0)return;var f=Math.min(1,u/.5),h=(1-f*f)*2.6,n,o=q.a*.012,p=pr([X[q.s]+o,q.l*TH+h,o],cy,sy,m,ox,oy);
  if(f>=1){var bo=Math.max(0,1-(u-.5)*5),w=Math.sin(bo*9)*bo*.12;n=[w,Math.sqrt(1-w*w),0]}else{var e=(1-f)*(5+q.a);n=[Math.sin(e)*.6,Math.cos(e),Math.sin(e)*.8]}
  var a=n[0]*cy+n[2]*sy,z=-n[0]*sy+n[2]*cy;L.push([p,[a,n[1]*cp-z*sp,n[1]*sp+z*cp],q.l,q.s,f])});
 L.sort(function(a,b){return a[3]===b[3]?a[2]-b[2]:a[0][2]-a[2]*TH*sp-(b[0][2]-b[2]*TH*sp)});L.forEach(function(l){coin(l[0],l[1],m)});
 x.fillStyle='#fff3d6';x.font='750 '+Math.max(17,m*.31)+'px Onest,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';for(s=0;s<5;s++){b=pr([X[s],0,0],cy,sy,m,ox,oy);x.fillText('$'+N[s],b[0],b[1]+m*.72)}}
function size(){D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(t0===undefined?0:(performance.now()-t0)/1000,yaw)}
function loop(n){requestAnimationFrame(loop);if(!seen||n-last<15)return;last=n;if(t0===undefined)t0=n;var t=(n-t0)/1000;if(!drag){yaw+=vel;vel*=.94;yaw+=(Math.sin(t*.55)*.24-yaw)*.02}draw(t,yaw)}
var px,mv;c.onpointerdown=function(e){drag=1;px=e.clientX;mv=0;c.setPointerCapture(e.pointerId)};c.onpointermove=function(e){if(!drag)return;var d=e.clientX-px;px=e.clientX;mv+=Math.abs(d);yaw=Math.max(-.75,Math.min(.75,yaw+d*.006));vel=d*.003;if(calm)draw(99,yaw)};
c.onpointerup=function(){drag=0;if(mv<6&&!calm)t0=performance.now()};c.onpointercancel=function(){drag=0};
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(c);
addEventListener('resize',size);size();window.coinsAt=function(t,y){seen=false;calm=true;draw(t,y)};
var go=function(){if(calm){t0=-1e6;draw(99,yaw)}else requestAnimationFrame(loop)};document.fonts?document.fonts.load('800 40px Onest').then(go,go):go();
})();
