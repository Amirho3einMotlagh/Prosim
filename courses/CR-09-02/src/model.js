/* CR-09-02 v0.1.0. SI kernel: Q m³/s, H m, rho kg/m³, power W. */
(function(root){'use strict';
const g=9.80665, hPerFt=.3048, qPerGpm=.003785411784/60, qPerCfs=.028316846592;
const base=Object.freeze({h0:42,b:0,a:.003*3600**2,qMax:100/3600});
const defaults=Object.freeze({speed:100,z:12,pipe:12,valve:4,rho:998});
const ranges=Object.freeze({speed:[60,110],z:[0,48],pipe:[2,35],valve:[0,30],rho:[950,1050]});
function pump(q,r,c=base){return r*r*c.h0-r*c.b*q-c.a*q*q;}
function system(q,s,k){return s+k*q*q;}
function resistance(f,L,D,minor){if(![f,L,D,minor].every(Number.isFinite)||f<0||L<0||D<=0||minor<0)throw Error('Invalid resistance inputs');const A=Math.PI*D*D/4;return (f*L/D+minor)/(2*g*A*A);}
function solve({r,s,k,c=base,rho=998}){
 if(!c||![r,s,k,rho,c.h0,c.a,c.b,c.qMax].every(Number.isFinite)||r<=0||s<0||k<0||rho<=0||c.h0<=0||c.a<=0||c.b<0||c.qMax<=0)return {status:'invalid'};
 const max=r*c.qMax, gap=q=>pump(q,r,c)-system(q,s,k);
 if(gap(0)<=0)return {status:'no-forward',shutoff:pump(0,r,c)};
 if(gap(max)>0)return {status:'outside-domain',shutoff:pump(0,r,c)};
 let lo=0,hi=max;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(gap(mid)>0)lo=mid;else hi=mid;}
 const q=(lo+hi)/2,h=pump(q,r,c),hs=system(q,s,k);
 if(h<0)return {status:'outside-domain',shutoff:pump(0,r,c)};
 return {status:'ok',q,h,hs,loss:k*q*q,power:rho*g*q*h,residual:h-hs,shutoff:pump(0,r,c),fraction:q/max};
}
function lab(p){if(!p||Object.keys(ranges).some(key=>!Number.isFinite(p[key])||p[key]<ranges[key][0]||p[key]>ranges[key][1]))return {status:'invalid'};const r=p.speed/100,k=(p.pipe+p.valve)/(60/3600)**2;return {...solve({r,s:p.z,k,rho:p.rho}),r,k,s:p.z};}
function customary({h0,b=0,a,qMax,s,k,unit='gpm'}){const u=unit==='cfs'?qPerCfs:qPerGpm;return {r:1,s:s*hPerFt,k:k*hPerFt/u**2,c:{h0:h0*hPerFt,b:b*hPerFt/u,a:a*hPerFt/u**2,qMax:qMax*u}};}
function compareAt(target,p=defaults){const q=target/3600;if(!Number.isFinite(q)||q<=0)return null;const kPipe=p.pipe/(60/3600)**2;const hSystem=system(q,p.z,kPipe);const extra=pump(q,1)-hSystem;const r=Math.sqrt((hSystem+base.a*q*q)/base.h0);if(extra<0||r<.6||r>1.1||q>base.qMax||q>r*base.qMax)return null;return {throttleHead:pump(q,1),speedHead:hSystem,extraValve:extra,speed:r*100,throttlePower:p.rho*g*q*pump(q,1),speedPower:p.rho*g*q*hSystem};}
const api={g,base,defaults,ranges,pump,system,resistance,solve,lab,customary,compareAt,hPerFt,qPerGpm,qPerCfs};if(typeof module!=='undefined')module.exports=api;else root.PumpModel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
