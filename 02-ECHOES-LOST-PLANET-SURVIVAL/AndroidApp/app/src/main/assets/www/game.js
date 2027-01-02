(()=>{var qh=0,$l=1,Yh=2;var Tr=1,$h=2,Cs=3,Dn=0,Xt=1,ji=2,_n=0,Ps=1,wr=2,Jl=3,Zl=4,Jh=5;var jn=100,Zh=101,Kh=102,jh=103,Qh=104,eu=200,tu=201,iu=202,nu=203,Kl=204,jl=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,Aa=0,Ra=1,Ca=2,vs=3,Pa=4,Ia=5,La=6,Da=7,io=0,fu=1,pu=2,Qi=0,Ql=1,ec=2,tc=3,Er=4,ic=5,nc=6,sc=7;var rc=300,yn=301,Nn=302,Ar=303,Rr=304,Na=1e3,qi=1001,Ua=1002,St=1003,no=1004;var ac=1005;var ai=1006,mu=1007;var Qn=1008;var hi=1009,oc=1010,lc=1011,Is=1012,so=1013,zi=1014,_i=1015,qt=1016,ro=1017,ao=1018,es=1020,cc=35902,hc=35899,uc=1021,dc=1022,Gi=1023,Yi=1026,en=1027,oo=1028,lo=1029,Un=1030,co=1031;var ho=1033,Cr=33776,Pr=33777,Ir=33778,Lr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,xo=37492,_o=37496,yo=37488,vo=37489,Dr=37490,bo=37491,So=37808,Mo=37809,To=37810,wo=37811,Eo=37812,Ao=37813,Ro=37814,Co=37815,Po=37816,Io=37817,Lo=37818,Do=37819,No=37820,Uo=37821,Fo=36492,Oo=36494,Bo=36495,ko=36283,zo=36284,Nr=36285,Go=36286;var Ks=2300,Fa=2301,wa=2302,Bl=2303,kl=2400,zl=2401,Gl=2402;var gu=3200;var Ur=0,xu=1,vn="",si="srgb",js="srgb-linear",Qs="linear",lt="srgb";var Ea=7680;var _u=519,yu=512,vu=513,bu=514,fc=515,Su=516,Mu=517,pc=518,mc=519,Tu=35044;var gc="300 es",Ti=2e3,bs=2001;function ef(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tf.Float16Array=Float16Array);function nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){let s=er("canvas");return s.style.display="block",s}var mh={},Ss=null;function xc(...s){let e="THREE."+s.shift();Ss?Ss("log",e,...s):console.log(e,...s)}function Eu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function He(...s){s=Eu(s);let e="THREE."+s.shift();if(Ss)Ss("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ge(...s){s=Eu(s);let e="THREE."+s.shift();if(Ss)Ss("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function wi(...s){let e=s.join(" ");e in mh||(mh[e]=!0,He(...s))}function Au(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ru={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[vs]:Ia,[Ra]:Ra,[La]:Ca,[Da]:Da,[Ia]:vs},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,Js=Math.PI/180,qn=180/Math.PI;function Ls(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function _c(s,e){return(s%e+e)%e}function sf(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function rf(s,e,t){return s!==e?(t-s)/(e-s):0}function Zs(s,e,t){return(1-t)*s+t*e}function af(s,e,t,i){return Zs(s,e,1-Math.exp(-t*i))}function of(s,e=1){return e-Math.abs(_c(s,e*2)-e)}function lf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function uf(s,e){return s+Math.random()*(e-s)}function df(s){return s*(.5-Math.random())}function ff(s){s!==void 0&&(gh=s);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pf(s){return s*Js}function mf(s){return s*qn}function gf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function xf(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Fr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function _f(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*p,o*h,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Pu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var vc={DEG2RAD:Js,RAD2DEG:qn,generateUUID:Ls,clamp:Qe,euclideanModulo:_c,mapLinear:sf,inverseLerp:rf,lerp:Zs,damp:af,pingpong:of,smoothstep:lf,smootherstep:cf,randInt:hf,randFloat:uf,randFloatSpread:df,seededRandom:ff,degToRad:pf,radToDeg:mf,isPowerOfTwo:gf,ceilPowerOfTwo:xf,floorPowerOfTwo:Fr,setQuaternionFromProperEuler:_f,normalize:Pu,denormalize:Cu},wc=class wc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var Pe=wc,oi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||h!==m){let g=l*u+c*p+h*m+d*y;g<0&&(u=-u,p=-p,m=-m,y=-y,g=-g);let f=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);f=Math.sin(f*_)/b,o=Math.sin(o*_)/b,l=l*f+u*o,c=c*f+p*o,h=h*f+m*o,d=d*f+y*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+m*o,d=d*f+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-o*p,e[t+2]=c*m+h*p+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),p=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ec=class Ec{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;var O=Ec,gl=new O,xh=new oi,Ac=class Ac{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],y=n[0],g=n[3],f=n[6],_=n[1],b=n[4],M=n[7],A=n[2],w=n[5],x=n[8];return r[0]=a*y+o*_+l*A,r[3]=a*g+o*b+l*w,r[6]=a*f+o*M+l*x,r[1]=c*y+h*_+d*A,r[4]=c*g+h*b+d*w,r[7]=c*f+h*M+d*x,r[2]=u*y+p*_+m*A,r[5]=u*g+p*b+m*w,r[8]=u*f+p*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=t*d+i*u+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(n*c-h*i)*y,e[2]=(o*i-n*a)*y,e[3]=u*y,e[4]=(h*t-n*l)*y,e[5]=(n*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Xe=Ac,xl=new Xe,_h=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yf(){let s={enabled:!0,workingColorSpace:js,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(n.r=dn(n.r),n.g=dn(n.g),n.b=dn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(n.r=ys(n.r),n.g=ys(n.g),n.b=ys(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vn?Qs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[js]:{primaries:e,whitePoint:i,transfer:Qs,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}var it=yf();function dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rs,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=er("canvas")),rs.width=e.width,rs.height=e.height;let n=rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=dn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dn(t[i]/255)*255):t[i]=dn(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vf=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_l(n[a].image)):r.push(_l(n[a]))}else r=_l(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function _l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var bf=0,yl=new O,li=class s extends $i{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=qi,n=qi,r=ai,a=Qn,o=Gi,l=hi,c=s.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ls(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=rc;li.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,A=(f+1)/2,w=(h+u)/4,x=(d+y)/4,T=(m+g)/4;return b>M&&b>A?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=w/i,r=x/i):M>A?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=w/n,r=T/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=x/r,n=T/r),this.set(i,n,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var pt=Rc,Ba=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Ba{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tr=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=St,this.minFilter=St,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=St,this.minFilter=St,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var to=class to{constructor(e,t,i,n,r,a,o,l,c,h,d,u,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,d,u,p,m,y,g)}set(e,t,i,n,r,a,o,l,c,h,d,u,p,m,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,m=c*h,y=c*d;t[0]=u+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sf,e,Mf)}lookAt(e,t,i){let n=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Tn.crossVectors(i,pi),Tn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Tn.crossVectors(i,pi)),Tn.normalize(),Kr.crossVectors(pi,Tn),n[0]=Tn.x,n[4]=Kr.x,n[8]=pi.x,n[1]=Tn.y,n[5]=Kr.y,n[9]=pi.y,n[2]=Tn.z,n[6]=Kr.z,n[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],m=i[2],y=i[6],g=i[10],f=i[14],_=i[3],b=i[7],M=i[11],A=i[15],w=n[0],x=n[4],T=n[8],C=n[12],E=n[1],N=n[5],D=n[9],P=n[13],F=n[2],k=n[6],W=n[10],V=n[14],j=n[3],q=n[7],Q=n[11],xe=n[15];return r[0]=a*w+o*E+l*F+c*j,r[4]=a*x+o*N+l*k+c*q,r[8]=a*T+o*D+l*W+c*Q,r[12]=a*C+o*P+l*V+c*xe,r[1]=h*w+d*E+u*F+p*j,r[5]=h*x+d*N+u*k+p*q,r[9]=h*T+d*D+u*W+p*Q,r[13]=h*C+d*P+u*V+p*xe,r[2]=m*w+y*E+g*F+f*j,r[6]=m*x+y*N+g*k+f*q,r[10]=m*T+y*D+g*W+f*Q,r[14]=m*C+y*P+g*V+f*xe,r[3]=_*w+b*E+M*F+A*j,r[7]=_*x+b*N+M*k+A*q,r[11]=_*T+b*D+M*W+A*Q,r[15]=_*C+b*P+M*V+A*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],y=e[7],g=e[11],f=e[15],_=l*p-c*u,b=o*p-c*d,M=o*u-l*d,A=a*p-c*h,w=a*u-l*h,x=a*d-o*h;return t*(y*_-g*b+f*M)-i*(m*_-g*A+f*w)+n*(m*b-y*A+f*x)-r*(m*M-y*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],g=e[14],f=e[15],_=t*o-i*a,b=t*l-n*a,M=t*c-r*a,A=i*l-n*o,w=i*c-r*o,x=n*c-r*l,T=h*y-d*m,C=h*g-u*m,E=h*f-p*m,N=d*g-u*y,D=d*f-p*y,P=u*f-p*g,F=_*P-b*D+M*N+A*E-w*C+x*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(o*P-l*D+c*N)*k,e[1]=(n*D-i*P-r*N)*k,e[2]=(y*x-g*w+f*A)*k,e[3]=(u*w-d*x-p*A)*k,e[4]=(l*E-a*P-c*C)*k,e[5]=(t*P-n*E+r*C)*k,e[6]=(g*M-m*x-f*b)*k,e[7]=(h*x-u*M+p*b)*k,e[8]=(a*D-o*E+c*T)*k,e[9]=(i*E-t*D-r*T)*k,e[10]=(m*w-y*M+f*_)*k,e[11]=(d*M-h*w-p*_)*k,e[12]=(o*C-a*N-l*T)*k,e[13]=(t*N-i*C+n*T)*k,e[14]=(y*b-m*A-g*_)*k,e[15]=(h*A-d*b+u*_)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,m=r*d,y=a*h,g=a*d,f=o*d,_=l*c,b=l*h,M=l*d,A=i.x,w=i.y,x=i.z;return n[0]=(1-(y+f))*A,n[1]=(p+M)*A,n[2]=(m-b)*A,n[3]=0,n[4]=(p-M)*w,n[5]=(1-(u+f))*w,n[6]=(g+_)*w,n[7]=0,n[8]=(m+b)*x,n[9]=(g-_)*x,n[10]=(1-(u+y))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=as.set(n[0],n[1],n[2]).length(),o=as.set(n[4],n[5],n[6]).length(),l=as.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,h=1/o,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),p=(i+n)/(i-n),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ti)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===bs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),p=-(i+n)/(i-n),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ti)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===bs)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};to.prototype.isMatrix4=!0;var nt=to,as=new O,Li=new nt,Sf=new O(0,0,0),Mf=new O(1,1,1),Tn=new O,Kr=new O,pi=new O,vh=new nt,bh=new oi,ci=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tf=0,Sh=new O,os=new oi,on=new nt,jr=new O,Vs=new O,wf=new O,Ef=new oi,Mh=new O(1,0,0),Th=new O(0,1,0),wh=new O(0,0,1),Eh={type:"added"},Af={type:"removed"},ls={type:"childadded",child:null},vl={type:"childremoved",child:null},bl=!0,Sl=!0,Wt=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new ci,i=new oi,n=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=bl,this.matrixWorldAutoUpdate=Sl,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jr.copy(e):jr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Vs,jr,this.up):on.lookAt(jr,Vs,this.up),this.quaternion.setFromRotationMatrix(on),n&&(on.extractRotation(n.matrixWorld),os.setFromRotationMatrix(on),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),ls.child=e,this.dispatchEvent(ls),ls.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl=e}};Wt.DEFAULT_UP=new O(0,1,0);var Ke=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Ml(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=it.workingColorSpace){if(e=_c(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ml(a,r,e+1/3),this.g=Ml(a,r,e),this.b=Ml(a,r,e-1/3)}return it.colorSpaceToWorking(this,n),this}setStyle(e,t=si){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=Iu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return it.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,n=Qt.g,r=Qt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=si){it.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,n=Qt.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Gn),Di.s===0&&(Di.h=Gn.h),Gn.s===0&&(Gn.h=Di.h);let i=Zs(Di.h,Gn.h,t),n=Zs(Di.s,Gn.s,t),r=Zs(Di.l,Gn.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new re;re.NAMES=Iu;var nr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new O,ln=new O,Tl=new O,cn=new O,cs=new O,hs=new O,Ah=new O,wl=new O,El=new O,Al=new O,Rl=new pt,Cl=new pt,Pl=new pt,rr=class s{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ni.subVectors(e,t),n.cross(Ni);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ni.subVectors(n,t),ln.subVectors(i,t),Tl.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(ln),l=Ni.dot(Tl),c=ln.dot(ln),h=ln.dot(Tl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Pl,r.z),a}static isFrontFacing(e,t,i,n){return Ni.subVectors(i,t),ln.subVectors(e,t),Ni.cross(ln).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Ni.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;cs.subVectors(n,i),hs.subVectors(r,i),wl.subVectors(e,i);let l=cs.dot(wl),c=hs.dot(wl);if(l<=0&&c<=0)return t.copy(i);El.subVectors(e,n);let h=cs.dot(El),d=hs.dot(El);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(cs,a);Al.subVectors(e,r);let p=cs.dot(Al),m=hs.dot(Al);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(hs,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Ah.subVectors(r,n),o=(d-h)/(d-h+(p-m)),t.copy(n).addScaledVector(Ah,o);let f=1/(g+y+u);return a=y*f,o=u*f,t.copy(i).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ws),ea.subVectors(this.max,Ws),us.subVectors(e.a,Ws),ds.subVectors(e.b,Ws),fs.subVectors(e.c,Ws),!Il(Cf,us,ds,fs,ea)))return!1;wn.subVectors(ds,us),En.subVectors(fs,ds),Hn.subVectors(us,fs);let t=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Hn.z,Hn.y,wn.z,0,-wn.x,En.z,0,-En.x,Hn.z,0,-Hn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Hn.y,Hn.x,0];return Il(t,us,ds,fs,ea)?(ta.crossVectors(wn,En),t=[ta.x,ta.y,ta.z],Il(t,us,ds,fs,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hn=[new O,new O,new O,new O,new O,new O,new O,new O],Ui=new O,Qr=new Ji,us=new O,ds=new O,fs=new O,wn=new O,En=new O,Hn=new O,Ws=new O,ea=new O,ta=new O,Vn=new O,Cf=[1,0,0,0,1,0,0,0,1];function Il(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Vn.fromArray(s,r);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=e.dot(Vn),c=t.dot(Vn),h=i.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pt=new O,ia=new Pe,Pf=0,ri=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}};var ar=class extends ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var or=class extends ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends ri{constructor(e,t,i){super(new Float32Array(e),t,i)}},If=new Ji,Xs=new O,Ll=new O,fn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):If.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Xs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Ll)),this.expandByPoint(Xs.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lf=0,Mi=new nt,Dl=new Wt,ps=new O,mi=new Ji,qs=new Ji,Wi=new O,na=new O,sa=new O,It=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ef(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,mi.min),sa.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(na),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(na.addVectors(mi.min,qs.min),sa.addVectors(mi.max,qs.max),mi.expandByPoint(na),mi.expandByPoint(sa)):(mi.expandByPoint(qs.min),mi.expandByPoint(qs.max))}mi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Wi.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wi.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(e,c),Wi.add(ps)),n=Math.max(n,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let h=new O,d=new O,u=new O,p=new Pe,m=new Pe,y=new Pe,g=new O,f=new O;function _(C,E,N){c[C]=c[E]=c[N]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,N),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),m.sub(p),y.sub(p);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(D),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(D),o[C].add(g),o[E].add(g),o[N].add(g),l[C].add(f),l[E].add(f),l[N].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,E=b.length;C<E;++C){let N=b[C],D=N.start,P=N.count;for(let F=D,k=Math.min(e.count,D+P);F<k;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new O,A=new O,w=new O,x=new O;function T(C){w.fromBufferAttribute(n,C),x.copy(w);let E=o[C];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,E);let D=A.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,E=i.count;C<E;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ri(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let f=0;f<h;f++)u[m++]=c[p++]}return new ri(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new O,Df=new O,Nf=new Xe,Fi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Nl.subVectors(i,t).cross(Df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nf.getNormalMatrix(e),n=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Uf=0,Zi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Ps,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var un=new O,Ul=new O,ra=new O,aa=new O,lr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ul.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),l=-aa.dot(ra),c=aa.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ul).addScaledVector(ra,u),p}intersectSphere(e,t){if(e.radius<0)return null;un.subVectors(e.center,this.origin);let i=un.dot(this.direction),n=un.dot(un)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,f=i.x-a.x,_=i.y-a.y,b=i.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(h),x,T,C,E,N,D,P,F,k,W,V,j;if(M>=A&&M>=w?(C=l,D=d,k=m,j=f,l>=0?(x=c,T=h,E=u,N=p,P=y,F=g,W=_,V=b):(x=h,T=c,E=p,N=u,P=g,F=y,W=b,V=_)):A>=w?(C=c,D=u,k=y,j=_,c>=0?(x=h,T=l,E=p,N=d,P=g,F=m,W=b,V=f):(x=l,T=h,E=d,N=p,P=m,F=g,W=f,V=b)):(C=h,D=p,k=g,j=b,h>=0?(x=l,T=c,E=d,N=u,P=m,F=y,W=f,V=_):(x=c,T=l,E=u,N=d,P=y,F=m,W=_,V=f)),C===0)return null;let q=x/C,Q=T/C,xe=1/C,we=E-q*D,Ne=N-Q*D,Y=P-q*k,ge=F-Q*k,Ee=W-q*j,Ue=V-Q*j,be=Ee*ge-Ue*Y,Ye=we*Ue-Ne*Ee,Rt=Y*Ne-ge*we;if(n){if(be<0||Ye<0||Rt<0)return null}else if((be<0||Ye<0||Rt<0)&&(be>0||Ye>0||Rt>0))return null;let Be=be+Ye+Rt;if(Be===0)return null;let ct=xe*(be*D+Ye*k+Rt*j);return(Be>0?ct<0:ct>0)?null:this.at(ct/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rh=new nt,Wn=new lr,oa=new fn,Ch=new O,la=new O,ca=new O,ha=new O,Ph=new O,Ih=new O,Lh=new O,ua=new Pe,da=new Pe,fa=new Pe,Fl=new pt,pa=new pt,Dh=new O,ma=new O,at=class extends Wt{constructor(e=new It,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],a=n.morphAttributes[e],o=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){pa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Fl.fromBufferAttribute(a[c],t),o?pa.addScaledVector(Fl,d):pa.addScaledVector(Fl.sub(i),d))}i.add(pa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),Wn.copy(e.ray).recast(e.near),!(oa.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(oa,Ch)===null||Wn.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),Wn.copy(e.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],f=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,A=b;M<A;M+=3){let w=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);n=ga(this,f,e,i,c,h,d,w,x,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){let _=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);n=ga(this,a,e,i,c,h,d,_,b,M),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],f=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,A=b;M<A;M+=3){let w=M,x=M+1,T=M+2;n=ga(this,f,e,i,c,h,d,w,x,T),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){let _=g,b=g+1,M=g+2;n=ga(this,a,e,i,c,h,d,_,b,M),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function Ff(s,e,t,i,n,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Dn,o),l===null)return null;ma.copy(o),ma.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:s}}function ga(s,e,t,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,la),s.getVertexAttribute("position",l,ca),s.getVertexAttribute("position",c,ha);let h=Ff(s,e,t,i,la,ca,ha,Dh);if(h){let d=new O;rr.getBarycoord(Dh,la,ca,ha,d),n&&(s.getVertexAttribute("uv",o,ua),s.getVertexAttribute("uv",l,da),s.getVertexAttribute("uv",c,fa),h.uv=new Pe().addScaledVector(ua,d.x).addScaledVector(da,d.y).addScaledVector(fa,d.z)),r&&(s.getVertexAttribute("uv1",o,ua),s.getVertexAttribute("uv1",l,da),s.getVertexAttribute("uv1",c,fa),h.uv1=new Pe().addScaledVector(ua,d.x).addScaledVector(da,d.y).addScaledVector(fa,d.z)),a&&(s.getVertexAttribute("normal",o,Ph),s.getVertexAttribute("normal",l,Ih),s.getVertexAttribute("normal",c,Lh),h.normal=new O().addScaledVector(Ph,d.x).addScaledVector(Ih,d.y).addScaledVector(Lh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};rr.getNormal(la,ca,ha,u.normal),h.face=u,h.barycoord=d}return h}var cr=class extends li{constructor(e=null,t=1,i=1,n,r,a,o,l,c=St,h=St,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends ri{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new nt,Nh=new nt,xa=[],Uh=new Ji,Of=new nt,Ys=new at,$s=new fn,Ki=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Of)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Uh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),$s.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(i),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ms),Nh.multiplyMatrices(i,ms),Ys.matrixWorld=Nh,Ys.raycast(e,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=r,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(n*this.count),n,this.count,oo,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xn=new fn,Bf=new Pe(.5,.5),_a=new O,Rn=class{constructor(e=new Fi,t=new Fi,i=new Fi,n=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],y=r[9],g=r[10],f=r[11],_=r[12],b=r[13],M=r[14],A=r[15];if(n[0].setComponents(c-a,p-h,f-m,A-_).normalize(),n[1].setComponents(c+a,p+h,f+m,A+_).normalize(),n[2].setComponents(c+o,p+d,f+y,A+b).normalize(),n[3].setComponents(c-o,p-d,f-y,A-b).normalize(),i)n[4].setComponents(l,u,g,M).normalize(),n[5].setComponents(c-l,p-u,f-g,A-M).normalize();else if(n[4].setComponents(c-l,p-u,f-g,A-M).normalize(),t===Ti)n[5].setComponents(c+l,p+u,f+g,A+M).normalize();else if(t===bs)n[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(e){Xn.center.set(0,0,0);let t=Bf.distanceTo(e.center);return Xn.radius=.7071067811865476+t,Xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(_a.x=n.normal.x>0?e.max.x:e.min.x,_a.y=n.normal.y>0?e.max.y:e.min.y,_a.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fh=new nt,za=class s{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];Fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Rn),i[n].setFromProjectionMatrix(Fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Rn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Yn=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new nt,Hl=new lr,ya=new fn,va=new O,ws=class extends Wt{constructor(e=new It,t=new Yn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(n),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Oh.copy(n).invert(),Hl.copy(e.ray).applyMatrix4(Oh);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,y=p;m<y;m++){let g=c.getX(m);va.fromBufferAttribute(d,g),Bh(va,g,l,n,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,y=p;m<y;m++)va.fromBufferAttribute(d,m),Bh(va,m,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bh(s,e,t,i,n,r,a){let o=Hl.distanceSqToPoint(s);if(o<t){let l=new O;Hl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends li{constructor(e=[],t=yn,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var pn=class extends li{constructor(e,t,i=zi,n,r,a,o=St,l=St,c,h=Yi,d=1){if(h!==Yi&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends pn{constructor(e,t=zi,i=yn,n,r,a=St,o=St,l,c=Yi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class s extends It{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function m(y,g,f,_,b,M,A,w,x,T,C){let E=M/x,N=A/T,D=M/2,P=A/2,F=w/2,k=x+1,W=T+1,V=0,j=0,q=new O;for(let Q=0;Q<W;Q++){let xe=Q*N-P;for(let we=0;we<k;we++){let Ne=we*E-D;q[y]=Ne*_,q[g]=xe*b,q[f]=F,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[f]=w>0?1:-1,h.push(q.x,q.y,q.z),d.push(we/x),d.push(1-Q/T),V+=1}}for(let Q=0;Q<T;Q++)for(let xe=0;xe<x;xe++){let we=u+xe+k*Q,Ne=u+xe+k*(Q+1),Y=u+(xe+1)+k*(Q+1),ge=u+(xe+1)+k*Q;l.push(we,Ne,ge),l.push(Ne,Y,ge),j+=6}o.addGroup(p,j,C),p+=j,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pr=class s extends It{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=i*2+r,y=n+1,g=new O,f=new O;for(let _=0;_<=m;_++){let b=0,M=0,A=0,w=0;if(_<=i){let C=_/i,E=C*Math.PI/2;M=-h-e*Math.cos(E),A=e*Math.sin(E),w=-e*Math.cos(E),b=C*d}else if(_<=i+r){let C=(_-i)/r;M=-h+C*t,A=e,w=0,b=d+C*u}else{let C=(_-i-r)/i,E=C*Math.PI/2;M=h+e*Math.sin(E),A=e*Math.cos(E),w=e*Math.sin(E),b=d+u+C*d}let x=Math.max(0,Math.min(1,b/p)),T=0;_===0?T=-.5/n:_===m&&(T=.5/n);for(let C=0;C<=n;C++){let E=C/n,N=E*Math.PI*2,D=Math.sin(N),P=Math.cos(N);f.x=-A*P,f.y=M,f.z=A*D,o.push(f.x,f.y,f.z),g.set(-A*P,w,A*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+T,x)}if(_>0){let C=(_-1)*y;for(let E=0;E<n;E++){let N=C+E,D=C+E+1,P=_*y+E,F=_*y+E+1;a.push(N,D,P),a.push(D,F,P)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mr=class s extends It{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,h=new Pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gi=class s extends It{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,y=[],g=i/2,f=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function _(){let M=new O,A=new O,w=0,x=(t-e)/i;for(let T=0;T<=r;T++){let C=[],E=T/r,N=E*(t-e)+e;for(let D=0;D<=n;D++){let P=D/n,F=P*l+o,k=Math.sin(F),W=Math.cos(F);A.x=N*k,A.y=-E*i+g,A.z=N*W,d.push(A.x,A.y,A.z),M.set(k,x,W).normalize(),u.push(M.x,M.y,M.z),p.push(P,1-E),C.push(m++)}y.push(C)}for(let T=0;T<n;T++)for(let C=0;C<r;C++){let E=y[C][T],N=y[C+1][T],D=y[C+1][T+1],P=y[C][T+1];(e>0||C!==0)&&(h.push(E,N,P),w+=3),(t>0||C!==r-1)&&(h.push(N,D,P),w+=3)}c.addGroup(f,w,0),f+=w}function b(M){let A=m,w=new Pe,x=new O,T=0,C=M===!0?e:t,E=M===!0?1:-1;for(let D=1;D<=n;D++)d.push(0,g*E,0),u.push(0,E,0),p.push(.5,.5),m++;let N=m;for(let D=0;D<=n;D++){let F=D/n*l+o,k=Math.cos(F),W=Math.sin(F);x.x=C*W,x.y=g*E,x.z=C*k,d.push(x.x,x.y,x.z),u.push(0,E,0),w.x=k*.5+.5,w.y=W*.5*E+.5,p.push(w.x,w.y),m++}for(let D=0;D<n;D++){let P=A+D,F=N+D;M===!0?h.push(F,F+1,P):h.push(F+1,F,P),T+=3}c.addGroup(f,T,M===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class s extends gi{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class s extends It{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new O,M=new O,A=new O;for(let w=0;w<t.length;w+=3)p(t[w+0],b),p(t[w+1],M),p(t[w+2],A),l(b,M,A,_)}function l(_,b,M,A){let w=A+1,x=[];for(let T=0;T<=w;T++){x[T]=[];let C=_.clone().lerp(M,T/w),E=b.clone().lerp(M,T/w),N=w-T;for(let D=0;D<=N;D++)D===0&&T===w?x[T][D]=C:x[T][D]=C.clone().lerp(E,D/N)}for(let T=0;T<w;T++)for(let C=0;C<2*(w-T)-1;C++){let E=Math.floor(C/2);C%2===0?(u(x[T][E+1]),u(x[T+1][E]),u(x[T][E])):(u(x[T][E+1]),u(x[T+1][E+1]),u(x[T+1][E]))}}function c(_){let b=new O;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new O;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;a.push(M,1-A)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let b=a[_+0],M=a[_+2],A=a[_+4],w=Math.max(b,M,A),x=Math.min(b,M,A);w>.9&&x<.1&&(b<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function p(_,b){let M=_*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function m(){let _=new O,b=new O,M=new O,A=new O,w=new Pe,x=new Pe,T=new Pe;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),A.copy(_).add(b).add(M).divideScalar(3);let N=g(A);y(w,E+0,_,N),y(x,E+2,b,N),y(T,E+4,M,N)}}function y(_,b,M,A){A<0&&_.x===1&&(a[b]=_.x-1),M.x===0&&M.z===0&&(a[b]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},mn=class s extends $n{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Bi=class s extends $n{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var gn=class s extends $n{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Jn=class s extends It{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let _=f*u-a;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-_,0),y.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let b=_+c*f,M=_+c*(f+1),A=_+1+c*(f+1),w=_+1+c*f;p.push(b,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ei=class s extends It{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,p=[],m=[],y=[],g=[];for(let f=0;f<=i;f++){let _=[],b=f/i,M=a+b*o,A=e*Math.cos(M),w=Math.sqrt(e*e-A*A),x=0;f===0&&a===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let C=T/t,E=n+C*r;d.x=-w*Math.cos(E),d.y=A,d.z=w*Math.sin(E),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(C+x,1-b),_.push(c++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let b=h[f][_+1],M=h[f][_],A=h[f+1][_],w=h[f+1][_+1];(f!==0||a>0)&&p.push(b,M,w),(f!==i-1||l<Math.PI)&&p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Zn=class s extends $n{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ai=class s extends It{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new O,p=new O,m=new O;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let f=0;f<=n;f++){let _=f/n*r;p.x=(e+t*Math.cos(g))*Math.cos(_),p.y=(e+t*Math.cos(g))*Math.sin(_),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/n),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=n;g++){let f=(n+1)*y+g-1,_=(n+1)*(y-1)+g-1,b=(n+1)*(y-1)+g,M=(n+1)*y+g;l.push(f,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ts(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(kh(n))n.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(kh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ti(s){let e={};for(let t=0;t<s.length;t++){let i=ts(s[t]);for(let n in i)e[n]=i[n]}return e}function kh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function kf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var is={clone:ts,merge:ti},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ki=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gr=class extends ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xr=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ur,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Cn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Cn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:r=e,o=2*t-i;break;case Gl:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:a=e,l=2*i-t;break;case Gl:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),y=m*m,g=y*m,f=-u*g+2*u*y-u*m,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,b=(-1-p)*g+(1.5+p)*y+.5*m,M=p*g-p*y;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+_*a[c+A]+b*a[l+A]+M*a[d+A];return r}},Xa=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},qa=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ya=class extends Cn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(n-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],f=p*u+m*2,_=d[f],b=d[f+1],M=e*u+m*2,A=h[M],w=h[M+1],x=Vf(i,t,_,A,n);r[m]=Lu(x,y,b,w,g)}return r}};function Lu(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Hf(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Vf(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=Lu(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Hf(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),ba(e.settings)&&(i.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;ba(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;ba(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&nf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,ba(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function zh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Gh(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Fa;var Pn=class extends xi{constructor(e,t,i){super(e,t,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=Ks;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};$a.prototype.ValueTypeName="color";var Ja=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};Ja.prototype.ValueTypeName="number";var Za=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends xi{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Ks;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new ja,Qa=class{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yr=class extends Ln{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ol=new nt,Hh=new O,Vh=new O,Es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rn,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ol,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new O,Ma=new oi,Xi=new O,vr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,Ma,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ma,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sa,Ma,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ma,Xi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},An=new O,Wh=new Pe,Xh=new Pe,Vt=class extends vr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qn*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,Xh),t.subVectors(Xh,Wh)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vl=class extends Es{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=qn*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},As=class extends Ln{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wl=class extends Es{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},xn=class extends Ln{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Kn=class extends vr{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Es{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Ln{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sr=class extends Ln{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var xs=-90,_s=1,Rs=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Vt(xs,_s,e,t);n.layers=this.layers,this.add(n);let r=new Vt(xs,_s,e,t);r.layers=this.layers,this.add(r);let a=new Vt(xs,_s,e,t);a.layers=this.layers,this.add(a);let o=new Vt(xs,_s,e,t);o.layers=this.layers,this.add(o);let l=new Vt(xs,_s,e,t);l.layers=this.layers,this.add(l);let c=new Vt(xs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},eo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Mr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wf(){this._document.hidden===!1&&this.reset()}var Sc="\\[\\]\\.:\\/",Xf=new RegExp("["+Sc+"]","g"),Mc="[^"+Sc+"]",qf="[^"+Sc.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),$f=/(WCOD+)?/.source.replace("WCOD",qf),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),Zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Kf=new RegExp("^"+Yf+$f+Jf+Zf+"$"),jf=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],ql=class{constructor(e,t,i){let n=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xf,"")}static parseTrackName(e){let t=Kf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);jf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(i)||Ta.includes(t.objectIndex)||Ta.includes(n)||Ta.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=ql;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var Cc=class Cc{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};Cc.prototype.isMatrix2=!0;var Yl=Cc;function Tc(s,e,t,i){let n=Qf(i);switch(t){case uc:return s*e;case oo:return s*e/n.components*n.byteLength;case lo:return s*e/n.components*n.byteLength;case Un:return s*e*2/n.components*n.byteLength;case co:return s*e*2/n.components*n.byteLength;case dc:return s*e*3/n.components*n.byteLength;case Gi:return s*e*4/n.components*n.byteLength;case ho:return s*e*4/n.components*n.byteLength;case Cr:case Pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(s,16)*Math.max(e,8)/4;case uo:case po:return Math.max(s,8)*Math.max(e,8)/2;case go:case xo:case yo:case vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _o:case Dr:case bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ko:case zo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Nr:case Go:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(s){switch(s){case hi:case oc:return{byteLength:1,components:1};case Is:case lc:case qt:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case zi:case so:case _i:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function td(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tp(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let p=0;for(let m=1;m<u.length;m++){let y=u[p],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ep=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Yp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,l0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,h0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,g0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,E0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:ip,alphahash_pars_fragment:np,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:dp,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:yp,clipping_planes_vertex:vp,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:Mp,color_vertex:Tp,common:wp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:$p,lights_toon_pars_fragment:Jp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Kp,lights_physical_fragment:jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:im,lightprobes_pars_fragment:nm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:Mm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Nm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:km,shadowmask_pars_fragment:zm,skinbase_vertex:Gm,skinning_pars_vertex:Hm,skinning_vertex:Vm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:Zm,uv_pars_fragment:Km,uv_pars_vertex:jm,uv_vertex:Qm,worldpos_vertex:e0,background_vert:t0,background_frag:i0,backgroundCube_vert:n0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:a0,depth_vert:o0,depth_frag:l0,distance_vert:c0,distance_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:y0,meshmatcap_frag:v0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:M0,meshphong_frag:T0,meshphysical_vert:w0,meshphysical_frag:E0,meshtoon_vert:A0,meshtoon_frag:R0,points_vert:C0,points_frag:P0,shadow_vert:I0,shadow_frag:L0,sprite_vert:D0,sprite_frag:N0},kr=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ur(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ei(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:_n});r.uniforms.tEquirect.value=t;let a=new at(n,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=ai),new Rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Wo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new at(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===yn||e.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xo(s,e,t){return new kr(s,{minFilter:Qn,generateMipmaps:e,type:qt,colorSpace:js,depthBuffer:t})}function Ns(s,e,t){return new Lt({name:s,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Xt,blending:_n,depthTest:!1,depthWrite:!1})}function Nu(s){return Ns(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uu(s){return Ns(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U0=256,Fu=256,F0=512,Lc=class{constructor(e){this._cubeMapGenerator=new Wo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Fr(6/r),16),U0),o=Math.min(2*a,Fu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Xo(a,!1,!1),i.texture.minFilter=ai);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=O0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===yn||e.mapping===Nn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fr(n),Fu),F0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function O0(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},nn={basic:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ti([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ti([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ti([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new re(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ti([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ti([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ti([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ti([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ti([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ti([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:ti([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:ti([ve.lights,ve.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};nn.physical={uniforms:ti([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ho={r:0,b:0,g:0},B0=new nt,id=new Xe;id.set(-1,0,0,0,1,0,0,0,1);function k0(s,e,t,i,n,r){let a=new re(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,m=null;function y(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let x=w.mapping;(x===yn||x===Nn||x===Ar||x===Rr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=e.get(w)}return w}function g(A){let w=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==T){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Lc(s)),x.renderTarget=m.fromTexture(w,T,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function f(A){let w=!1,x=y(A);x===null?b(a,o):x&&x.isColor&&(b(x,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new at(new Ei(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:ts(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=it.getTransfer(x.colorSpace)!==lt,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new Jn(2,2),new Lt({name:"BackgroundMaterial",uniforms:ts(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,w){A.getRGB(Ho,bc(s)),t.buffers.color.setClear(Ho.r,Ho.g,Ho.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:f,addToRenderList:_,dispose:M}}function z0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(N,D,P,F,k){let W=!1,V=d(N,F,P,D);r!==V&&(r=V,c(r.object)),W=p(N,F,P,k),W&&m(N,F,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(N,D,P,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,D,P,F){let k=F.wireframe===!0,W=i[D.id];W===void 0&&(W={},i[D.id]=W);let V=N.isInstancedMesh===!0?N.id:0,j=W[V];j===void 0&&(j={},W[V]=j);let q=j[P.id];q===void 0&&(q={},j[P.id]=q);let Q=q[k];return Q===void 0&&(Q=u(l()),q[k]=Q),Q}function u(N){let D=[],P=[],F=[];for(let k=0;k<t;k++)D[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:F,object:N,attributes:{},index:null}}function p(N,D,P,F){let k=r.attributes,W=D.attributes,V=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let xe=k[q],we=W[q];if(we===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(we=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(we=N.instanceColor)),xe===void 0||xe.attribute!==we||we&&xe.data!==we.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(N,D,P,F){let k={},W=D.attributes,V=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let xe=W[q];xe===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor));let we={};we.attribute=xe,xe&&xe.data&&(we.data=xe.data),k[q]=we,V++}r.attributes=k,r.attributesNum=V,r.index=F}function y(){let N=r.newAttributes;for(let D=0,P=N.length;D<P;D++)N[D]=0}function g(N){f(N,0)}function f(N,D){let P=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;P[N]=1,F[N]===0&&(s.enableVertexAttribArray(N),F[N]=1),k[N]!==D&&(s.vertexAttribDivisor(N,D),k[N]=D)}function _(){let N=r.newAttributes,D=r.enabledAttributes;for(let P=0,F=D.length;P<F;P++)D[P]!==N[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function b(N,D,P,F,k,W,V){V===!0?s.vertexAttribIPointer(N,D,P,k,W):s.vertexAttribPointer(N,D,P,F,k,W)}function M(N,D,P,F){y();let k=F.attributes,W=P.getAttributes(),V=D.defaultAttributeValues;for(let j in W){let q=W[j];if(q.location>=0){let Q=k[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let xe=Q.normalized,we=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let Y=Ne.buffer,ge=Ne.type,Ee=Ne.bytesPerElement,Ue=ge===s.INT||ge===s.UNSIGNED_INT||Q.gpuType===so;if(Q.isInterleavedBufferAttribute){let be=Q.data,Ye=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Rt=Q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Be=0;Be<q.locationSize;Be++)f(q.location+Be,be.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Be=0;Be<q.locationSize;Be++)g(q.location+Be);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Be=0;Be<q.locationSize;Be++)b(q.location+Be,we/q.locationSize,ge,xe,Ye*Ee,(Rt+we/q.locationSize*Be)*Ee,Ue)}else{if(Q.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)f(q.location+be,Q.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let be=0;be<q.locationSize;be++)b(q.location+be,we/q.locationSize,ge,xe,we*Ee,we/q.locationSize*be*Ee,Ue)}}else if(V!==void 0){let xe=V[j];if(xe!==void 0)switch(xe.length){case 2:s.vertexAttrib2fv(q.location,xe);break;case 3:s.vertexAttrib3fv(q.location,xe);break;case 4:s.vertexAttrib4fv(q.location,xe);break;default:s.vertexAttrib1fv(q.location,xe)}}}}_()}function A(){C();for(let N in i){let D=i[N];for(let P in D){let F=D[P];for(let k in F){let W=F[k];for(let V in W)h(W[V].object),delete W[V];delete F[k]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let D=i[N.id];for(let P in D){let F=D[P];for(let k in F){let W=F[k];for(let V in W)h(W[V].object),delete W[V];delete F[k]}}delete i[N.id]}function x(N){for(let D in i){let P=i[D];for(let F in P){let k=P[F];if(k[N.id]===void 0)continue;let W=k[N.id];for(let V in W)h(W[V].object),delete W[V];delete k[N.id]}}}function T(N){for(let D in i){let P=i[D],F=N.isInstancedMesh===!0?N.id:0,k=P[F];if(k!==void 0){for(let W in k){let V=k[W];for(let j in V)h(V[j].object),delete V[j];delete k[W]}delete P[F],Object.keys(P).length===0&&delete i[D]}}}function C(){E(),a=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function G0(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Gi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hi&&x!==_i&&!T&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:w}}function V0(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Fi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=s.get(d);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,M=f.clippingState||null;l.value=M,M=h(m,u,b,p);for(let A=0;A!==b;++A)M[A]=t[A];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let f=p+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,M=p;b!==y;++b,M+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Ou=256,W0=3,X0=20,nd=256,sd=16,q0=3,Y0=new O,$0=new re,qo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=Y0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor($0));let g=new Rs(i,n,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ou,Fr(e))}_fromTexture(e,t){e.mapping===yn||e.mapping===Nn?this._setSize(e.image.length===0?Ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Xo(e,!1,!1),i=Math.log2(e)-W0;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=Z0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-q0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function J0(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z0(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K0(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function j0(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ar||p===Rr)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new kr(m.height);return y.fromEquirectangularTexture(s,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Ar||p===Rr,y=p===yn||p===Nn;if(m||y){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new qo(s)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new qo(s)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Ar?u.mapping=yn:p===Rr&&(u.mapping=Nn),u}function l(u){let p=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Q0(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&wi("WebGLRenderer: "+i+" extension not supported."),n}}}function eg(s,e,t,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,b=g.count>=65535?or:ar,M=new b(Math.ceil(_/3)*6,1),A=M.array;if(y!==null){let x=y.array;f=y.version;for(let T=0,C=0;T<_;T+=3){let E=x[T+0],N=x[T+1],D=x[T+2];A[C++]=E,A[C++]=N,A[C++]=N,A[C++]=D,A[C++]=D,A[C++]=E}}else{f=g.version;for(let x=0,T=0;x<_;x+=3){let C=x+0,E=x+1,N=x+2;A[T++]=C,A[T++]=E,A[T++]=E,A[T++]=N,A[T++]=N,A[T++]=C}}M.version=f;let w=r.get(m);w&&e.remove(w),r.set(m,M)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in n){let y=n[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function tg(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(s.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];t.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ig(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ng(s,e,t){let i=new WeakMap,n=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*d),x=new tr(w,M,A,d);x.type=_i,x.needsUpdate=!0;let T=b*4;for(let E=0;E<d;E++){let N=g[E],D=f[E],P=_[E],F=M*A*4*E;for(let k=0;k<N.count;k++){let W=k*T;p===!0&&(n.fromBufferAttribute(N,k),w[F+W+0]=n.x,w[F+W+1]=n.y,w[F+W+2]=n.z,w[F+W+3]=0),m===!0&&(n.fromBufferAttribute(D,k),w[F+W+4]=n.x,w[F+W+5]=n.y,w[F+W+6]=n.z,w[F+W+7]=0),y===!0&&(n.fromBufferAttribute(P,k),w[F+W+8]=n.x,w[F+W+9]=n.y,w[F+W+10]=n.z,w[F+W+11]=P.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new Pe(M,A)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function sg(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var rg={[Ql]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[nc]:"AGX_TONE_MAPPING",[sc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function ag(s,e,t,i,n,r){let a=new Ut(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new It;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new at(h,d),p=new Kn(-1,1,1,-1,0,1),m=null,y=null,g=!1,f,_=null,b=[],M=!1,A=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let T=0;T<b.length;T++){let C=b[T];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,T=a.height;b.length>0&&o===null&&(o=new Ut(x,T,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Ut(x,T,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&b.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new pn(x,T),r===!0&&(c.format=en,c.type=es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<b.length;E++){let N=b[E];N.setSize&&N.setSize(x,T),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Qi&&b.length===0)return!1;if(_=x,x!==null){let T=x.width,C=x.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return M===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Qi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=f,g=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let C=a,E=o;for(let N=0;N<b.length;N++){let D=b[N];D.enabled!==!1&&(D.render(w,E,C,T),D.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,d.defines={},it.getTransfer(m)===lt&&(d.defines.SRGB_TRANSFER="");let N=rg[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(_),w.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var rd=new li,ad=new pn(1,1),od=new dr(1),ld=new tr,cd=new ka,hd=new ur,Bu=[],ku=[],zu=new Float32Array(16),Gu=new Float32Array(9),Hu=new Float32Array(4);function Us(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Bu[n];if(r===void 0&&(r=new Float32Array(n),Bu[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ft(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function $o(s,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function og(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function ug(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Hu.set(i),s.uniformMatrix2fv(this.addr,!1,Hu),Ot(t,i)}}function dg(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Gu.set(i),s.uniformMatrix3fv(this.addr,!1,Gu),Ot(t,i)}}function fg(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;zu.set(i),s.uniformMatrix4fv(this.addr,!1,zu),Ot(t,i)}}function pg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function _g(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function Jo(s){return s.version===0&&(s.compareFunction=mc,s.needsUpdate=!0),s}function Sg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jo(ad):r=rd,t.setTexture2D(e||r,n)}function Mg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||cd,n)}function Tg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jo(od):r=hd,t.setTextureCube(e||r,n)}function wg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ld,n)}function Eg(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return vg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(s,e){s.uniform1fv(this.addr,e)}function Rg(s,e){let t=Us(e,this.size,2);s.uniform2fv(this.addr,t)}function Cg(s,e){let t=Us(e,this.size,3);s.uniform3fv(this.addr,t)}function Pg(s,e){let t=Us(e,this.size,4);s.uniform4fv(this.addr,t)}function Ig(s,e){let t=Us(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lg(s,e){let t=Us(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Dg(s,e){let t=Us(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ng(s,e){s.uniform1iv(this.addr,e)}function Ug(s,e){s.uniform2iv(this.addr,e)}function Fg(s,e){s.uniform3iv(this.addr,e)}function Og(s,e){s.uniform4iv(this.addr,e)}function Bg(s,e){s.uniform1uiv(this.addr,e)}function kg(s,e){s.uniform2uiv(this.addr,e)}function zg(s,e){s.uniform3uiv(this.addr,e)}function Gg(s,e){s.uniform4uiv(this.addr,e)}function Hg(s,e,t){let i=this.cache,n=e.length,r=$o(t,n);Ft(i,r)||(s.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Jo(ad):a=rd;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Vg(s,e,t){let i=this.cache,n=e.length,r=$o(t,n);Ft(i,r)||(s.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||cd,r[a])}function Wg(s,e,t){let i=this.cache,n=e.length,r=$o(t,n);Ft(i,r)||(s.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Jo(od):a=hd;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function Xg(s,e,t){let i=this.cache,n=e.length,r=$o(t,n);Ft(i,r)||(s.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||ld,r[a])}function qg(s){switch(s){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return kg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Dc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}},Nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Vu(s,e){s.seq.push(e),s.map[e.id]=e}function Yg(s,e,t){let i=s.name,n=i.length;for(Pc.lastIndex=0;;){let r=Pc.exec(i),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Vu(t,c===void 0?new Dc(o,s,e):new Nc(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Uc(o),Vu(t,d)),t=d}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Wu(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var $g=37297,Jg=0;function Zg(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xu=new Xe;function Kg(s){it._getMatrix(Xu,it.workingColorSpace,s);let e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case Qs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qu(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zg(s.getShaderSource(e),o)}else return r}function jg(s,e){let t=Kg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qg={[Ql]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[Er]:"ACESFilmic",[nc]:"AgX",[sc]:"Neutral",[ic]:"Custom"};function ex(s,e){let t=Qg[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new O;function tx(){it.getLuminanceCoefficients(Vo);let s=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function nx(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sx(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Br(s){return s!==""}function Yu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $u(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(s){return s.replace(rx,ax)}function ax(s,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(s){return s.replace(ox,lx)}function lx(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Zu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var cx={[Tr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function hx(s){return cx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[Nn]:"ENVMAP_MODE_REFRACTION"};function dx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fx={[io]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function px(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":fx[s.combine]||"ENVMAP_BLENDING_NONE"}function mx(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dx(t),d=px(t),u=ix(t),p=nx(r),m=n.createProgram(),y,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(y=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Qi?ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Fc(a),a=Yu(a,t),a=$u(a,t),o=Fc(o),o=Yu(o,t),o=$u(o,t),a=Ju(a),o=Ju(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+y+a,b=f+g+o,M=Wu(n,n.VERTEX_SHADER,_),A=Wu(n,n.FRAGMENT_SHADER,b);n.attachShader(m,M),n.attachShader(m,A),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function w(E){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(M)||"",P=n.getShaderInfoLog(A)||"",F=N.trim(),k=D.trim(),W=P.trim(),V=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,M,A);else{let q=qu(n,M,"vertex"),Q=qu(n,A,"fragment");Ge("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+q+`
`+Q)}else F!==""?He("WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(j=!1);j&&(E.diagnostics={runnable:V,programLog:F,vertexShader:{log:k,prefix:y},fragmentShader:{log:W,prefix:g}})}n.deleteShader(M),n.deleteShader(A),x=new Ds(n,m),T=sx(n,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,$g)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var gx=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bc(e),t.set(e,i)),i}},Bc=class{constructor(e){this.id=gx++,this.code=e,this.usedTimes=0}};function xx(s){return s===Un||s===Dr||s===Nr}function _x(s,e,t,i,n,r){let a=new ir,o=new Oc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,C,E,N,D){let P=E.fog,F=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||k,W),j=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xe=Q!==void 0?Q.length:0,we=0;F.morphAttributes.position!==void 0&&(we=1),F.morphAttributes.normal!==void 0&&(we=2),F.morphAttributes.color!==void 0&&(we=3);let Ne,Y,ge,Ee;if(j){let ye=nn[j];Ne=ye.vertexShader,Y=ye.fragmentShader}else{Ne=x.vertexShader,Y=x.fragmentShader;let ye=o.getVertexShaderStage(x),Je=o.getFragmentShaderStage(x);o.update(x,ye,Je),ge=ye.id,Ee=Je.id}let Ue=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ye=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,Be=!!x.map,ct=!!x.matcap,xt=!!V,et=xt&&V.isPMREMTexture===!0,Gt=!!x.aoMap,wt=!!x.lightMap,yi=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Ci=!!x.displacementMap,Ht=!!x.emissiveMap,fi=!!x.metalnessMap,vi=!!x.roughnessMap,bi=x.anisotropy>0,B=x.clearcoat>0,Si=x.diffuseRoughness>0,yt=x.dispersion>0,vt=x.retroreflectivity>0,he=x.iridescence>0,Dt=x.sheen>0,ke=x.transmission>0,qe=bi&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,v=B&&!!x.clearcoatNormalMap,z=B&&!!x.clearcoatRoughnessMap,ee=Si&&!!x.diffuseRoughnessMap,K=he&&!!x.iridescenceMap,le=he&&!!x.iridescenceThicknessMap,ue=Dt&&!!x.sheenColorMap,J=Dt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ce=!!x.specularColorMap,Ae=!!x.specularIntensityMap,L=ke&&!!x.transmissionMap,$=ke&&!!x.thicknessMap,te=!!x.gradientMap,ae=!!x.alphaMap,me=x.alphaTest>0,_e=!!x.alphaHash,ze=!!x.extensions,ie=Qi;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=s.toneMapping);let $e=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Le={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:Y,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&N.instanceColor!==null,instancingMorph:Ye&&N.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:ct,envMap:xt,envMapMode:xt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?$e.length-1:null,envMapSize:et?$e[0].width:null,aoMap:Gt,lightMap:wt,bumpMap:yi,normalMap:_t,displacementMap:Ci,emissiveMap:Ht,normalMapObjectSpace:_t&&x.normalMapType===xu,normalMapTangentSpace:_t&&x.normalMapType===Ur,packedNormalMap:_t&&x.normalMapType===Ur&&xx(x.normalMap.format),metalnessMap:fi,roughnessMap:vi,anisotropy:bi,anisotropyMap:qe,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Si,diffuseRoughnessMap:ee,dispersion:yt,retroreflection:vt,iridescence:he,iridescenceMap:K,iridescenceThicknessMap:le,sheen:Dt,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ce,specularIntensityMap:Ae,transmission:ke,transmissionMap:L,thicknessMap:$,gradientMap:te,opaque:x.transparent===!1&&x.blending===Ps&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:_e,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:Gt&&p(x.aoMap.channel),lightMapUv:wt&&p(x.lightMap.channel),bumpMapUv:yi&&p(x.bumpMap.channel),normalMapUv:_t&&p(x.normalMap.channel),displacementMapUv:Ci&&p(x.displacementMap.channel),emissiveMapUv:Ht&&p(x.emissiveMap.channel),metalnessMapUv:fi&&p(x.metalnessMap.channel),roughnessMapUv:vi&&p(x.roughnessMap.channel),anisotropyMapUv:qe&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:ce&&p(x.specularColorMap.channel),specularIntensityMapUv:Ae&&p(x.specularIntensityMap.channel),transmissionMapUv:L&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:ae&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||bi),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Be||ae),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ji,flipSided:x.side===Xt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(T,x),f(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function f(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=u[x.type],C;if(T){let E=nn[T];C=is.clone(E.uniforms)}else C=x.uniforms;return C}function b(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new mx(s,T,x,n),c.push(C),h.set(T,C)),C}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function yx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function vx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ku(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ju(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,y,g,f){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:f},s[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=f),e++,_}function l(u,p,m,y,g,f,_){_.reversedDepth===!0&&(g=-g);let b=o(u,p,m,y,g,f);m.transmission>0?i.push(b):m.transparent===!0?n.push(b):t.push(b)}function c(u,p,m,y,g,f){let _=o(u,p,m,y,g,f);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):t.unshift(_)}function h(u,p){t.length>1&&t.sort(u||vx),i.length>1&&i.sort(p||Ku),n.length>1&&n.sort(p||Ku)}function d(){for(let u=e,p=s.length;u<p;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function bx(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new ju,s.set(i,[a])):n>=r.length?(a=new ju,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new re};break;case"SpotLight":t={position:new O,direction:new O,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Mx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Tx=0;function wx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ex(s){let e=new Sx,t=Mx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,r=new nt,a=new nt;function o(c){let h=0,d=0,u=0,p=0,m=0,y=0,g=0,f=0,_=0,b=0,M=0,A=0,w=0,x=0,T=0,C=0;c.sort(wx);for(let N=0,D=c.length;N<D;N++){let P=c[N],F=P.color,k=P.intensity,W=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Un?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*k,d+=F.g*k,u+=F.b*k;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=V;let xe=q.getViewportCount();for(let we=0;we<xe;we++)i.sunShadowMatrix[y+we]=q.getMatrix(we),i.sunShadowCascade[y+we]=q._cascadeData[we];y+=xe,m++}i.sun[p]=j,p++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=P.shadow.matrix,A++}i.directional[g]=j,g++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(F).multiplyScalar(k),j.distance=W,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[_]=j;let q=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=V,x++}_++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=j,b++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let q=P.shadow,Q=t.get(P);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[f]=Q,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=P.shadow.matrix,w++}i.point[f]=j,f++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(k),j.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=j,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==f||E.spotLength!==_||E.rectAreaLength!==b||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==A||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=f,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=g,E.pointLength=f,E.spotLength=_,E.rectAreaLength=b,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=A,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=T,i.version=Tx++)}function l(c,h){let d=0,u=0,p=0,m=0,y=0,g=0,f=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(f),u++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function Qu(s){let e=new Ex(s),t=[],i=[],n=[];function r(d){h.camera=d,t.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Qu(s),e.set(n,[o])):r>=a.length?(o=new Qu(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Px=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ix=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ed=new nt,Or=new O,Ic=new O;function Lx(s,e,t){let i=new Rn,n=new Pe,r=new Pe,a=new pt,o=new Ha,l=new Va,c={},h=t.maxTextureSize,d={[Dn]:Xt,[Xt]:Dn,[ji]:ji},u=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let f=this.type;this.render=function(w,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===$h&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let C=s.getRenderTarget(),E=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),D=s.state;D.setBlending(_n),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=f!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=w.length;F<k;F++){let W=w[F],V=W.shadow;if(V===void 0){He("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let j=V.getFrameExtents();n.multiply(j),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,V.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Cs){if(W.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ut(n.x,n.y,{format:Un,type:qt,minFilter:ai,magFilter:ai,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new pn(n.x,n.y,_i),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=Yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St}else W.isPointLight?(V.map=new kr(n.x),V.map.depthTexture=new dr(n.x,zi)):(V.map=new Ut(n.x,n.y),V.map.depthTexture=new pn(n.x,n.y,zi)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=Yi,this.type===Tr?(V.map.depthTexture.compareFunction=q?pc:fc,V.map.depthTexture.minFilter=ai,V.map.depthTexture.magFilter=ai):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=St,V.map.depthTexture.magFilter=St);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,T);let xe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let we=0;we<Q;we++){let Ne=V.getCamera(we);if(W.isPointLight){let Y=V.camera,ge=V.matrix,Ee=W.distance||Y.far;Ee!==Y.far&&(Y.far=Ee,Y.updateProjectionMatrix()),Or.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Or),Ic.copy(Y.position),Ic.add(Px[we]),Y.up.copy(Ix[we]),Y.lookAt(Ic),Y.updateMatrixWorld(),ge.makeTranslation(-Or.x,-Or.y,-Or.z),ed.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ed,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,we),s.clear();else{we===0&&(s.setRenderTarget(V.map),s.clear());let Y=V.getViewport(we);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=V.getFrustum(we),M(x,T,Ne,W,xe,this.type)}V.isPointLightShadow!==!0&&this.type===Cs&&_(V,T),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(C,E,N)};function _(w,x){let T=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ut(n.x,n.y,{format:Un,type:qt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,T,u,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,T,p,y,null)}function b(w,x,T,C){let E=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)E=N;else if(E=T.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,P=x.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let k=F[P];k===void 0&&(k=E.clone(),F[P]=k,x.addEventListener("dispose",A)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Cs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=s.properties.get(E);D.light=T}return E}function M(w,x,T,C,E,N){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Cs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let F=e.update(w),k=w.material;if(Array.isArray(k)){let W=F.groups;for(let V=0,j=W.length;V<j;V++){let q=W[V],Q=k[q.materialIndex];if(Q&&Q.visible){let xe=b(w,Q,C,N);w.onBeforeShadow(s,w,x,T,F,xe,q),s.renderBufferDirect(T,null,F,xe,w,q),w.onAfterShadow(s,w,x,T,F,xe,q)}}}else if(k.visible){let W=b(w,k,C,N);w.onBeforeShadow(s,w,x,T,F,W,null),s.renderBufferDirect(T,null,F,W,w,null),w.onAfterShadow(s,w,x,T,F,W,null)}}let P=w.children;for(let F=0,k=P.length;F<k;F++)M(P[F],x,T,C,E,N)}function A(w){w.target.removeEventListener("dispose",A);for(let T in c){let C=c[T],E=w.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Dx(s,e){function t(){let L=!1,$=new pt,te=null,ae=new pt(0,0,0,0);return{setMask:function(me){te!==me&&!L&&(s.colorMask(me,me,me,me),te=me)},setLocked:function(me){L=me},setClear:function(me,_e,ze,ie,$e){$e===!0&&(me*=ie,_e*=ie,ze*=ie),$.set(me,_e,ze,ie),ae.equals($)===!1&&(s.clearColor(me,_e,ze,ie),ae.copy($))},reset:function(){L=!1,te=null,ae.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,te=null,ae=null,me=null;return{setReversed:function(_e){if($!==_e){let ze=e.get("EXT_clip_control");_e?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),$=_e;let ie=me;me=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(_e){_e?be(s.DEPTH_TEST):Ye(s.DEPTH_TEST)},setMask:function(_e){te!==_e&&!L&&(s.depthMask(_e),te=_e)},setFunc:function(_e){if($&&(_e=Ru[_e]),ae!==_e){switch(_e){case Aa:s.depthFunc(s.NEVER);break;case Ra:s.depthFunc(s.ALWAYS);break;case Ca:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case Ia:s.depthFunc(s.GEQUAL);break;case La:s.depthFunc(s.GREATER);break;case Da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ae=_e}},setLocked:function(_e){L=_e},setClear:function(_e){me!==_e&&(me=_e,$&&(_e=1-_e),s.clearDepth(_e))},reset:function(){L=!1,te=null,ae=null,me=null,$=!1}}}function n(){let L=!1,$=null,te=null,ae=null,me=null,_e=null,ze=null,ie=null,$e=null;return{setTest:function(Le){L||(Le?be(s.STENCIL_TEST):Ye(s.STENCIL_TEST))},setMask:function(Le){$!==Le&&!L&&(s.stencilMask(Le),$=Le)},setFunc:function(Le,ye,Je){(te!==Le||ae!==ye||me!==Je)&&(s.stencilFunc(Le,ye,Je),te=Le,ae=ye,me=Je)},setOp:function(Le,ye,Je){(_e!==Le||ze!==ye||ie!==Je)&&(s.stencilOp(Le,ye,Je),_e=Le,ze=ye,ie=Je)},setLocked:function(Le){L=Le},setClear:function(Le){$e!==Le&&(s.clearStencil(Le),$e=Le)},reset:function(){L=!1,$=null,te=null,ae=null,me=null,_e=null,ze=null,ie=null,$e=null}}}let r=new t,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],y=null,g=!1,f=null,_=null,b=null,M=null,A=null,w=null,x=null,T=new re(0,0,0),C=0,E=!1,N=null,D=null,P=null,F=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=j>=2);let Q=null,xe={},we=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),Y=new pt().fromArray(we),ge=new pt().fromArray(Ne);function Ee(L,$,te,ae){let me=new Uint8Array(4),_e=s.createTexture();s.bindTexture(L,_e),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<te;ze++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ae,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D($+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return _e}let Ue={};Ue[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(s.DEPTH_TEST),a.setFunc(vs),_t(!1),Ci($l),be(s.CULL_FACE),wt(_n);function be(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ye(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Rt(L,$){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===$&&u[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),u[s.DRAW_FRAMEBUFFER]=$,u[s.READ_FRAMEBUFFER]=$,!0):u[L]===$?!1:(s.bindFramebuffer(L,$),u[L]=$,!0)}function Be(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function ct(L,$){let te=m,ae=!1;if(L){te=p.get($),te===void 0&&(te=[],p.set($,te));let me=L.textures;if(te.length!==me.length||te[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,ze=me.length;_e<ze;_e++)te[_e]=s.COLOR_ATTACHMENT0+_e;te.length=me.length,ae=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,ae=!0);ae&&s.drawBuffers(te)}function xt(L){return y!==L?(s.useProgram(L),y=L,!0):!1}let et={[jn]:s.FUNC_ADD,[Zh]:s.FUNC_SUBTRACT,[Kh]:s.FUNC_REVERSE_SUBTRACT};et[jh]=s.MIN,et[Qh]=s.MAX;let Gt={[eu]:s.ZERO,[tu]:s.ONE,[iu]:s.SRC_COLOR,[Kl]:s.SRC_ALPHA,[lu]:s.SRC_ALPHA_SATURATE,[au]:s.DST_COLOR,[su]:s.DST_ALPHA,[nu]:s.ONE_MINUS_SRC_COLOR,[jl]:s.ONE_MINUS_SRC_ALPHA,[ou]:s.ONE_MINUS_DST_COLOR,[ru]:s.ONE_MINUS_DST_ALPHA,[cu]:s.CONSTANT_COLOR,[hu]:s.ONE_MINUS_CONSTANT_COLOR,[uu]:s.CONSTANT_ALPHA,[du]:s.ONE_MINUS_CONSTANT_ALPHA};function wt(L,$,te,ae,me,_e,ze,ie,$e,Le){if(L===_n){g===!0&&(Ye(s.BLEND),g=!1);return}if(g===!1&&(be(s.BLEND),g=!0),L!==Jh){if(L!==f||Le!==E){if((_!==jn||A!==jn)&&(s.blendEquation(s.FUNC_ADD),_=jn,A=jn),Le)switch(L){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ge("WebGLState: Invalid blending: ",L);break}else switch(L){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jl:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",L);break}b=null,M=null,w=null,x=null,T.set(0,0,0),C=0,f=L,E=Le}return}me=me||$,_e=_e||te,ze=ze||ae,($!==_||me!==A)&&(s.blendEquationSeparate(et[$],et[me]),_=$,A=me),(te!==b||ae!==M||_e!==w||ze!==x)&&(s.blendFuncSeparate(Gt[te],Gt[ae],Gt[_e],Gt[ze]),b=te,M=ae,w=_e,x=ze),(ie.equals(T)===!1||$e!==C)&&(s.blendColor(ie.r,ie.g,ie.b,$e),T.copy(ie),C=$e),f=L,E=!1}function yi(L,$){L.side===ji?Ye(s.CULL_FACE):be(s.CULL_FACE);let te=L.side===Xt;$&&(te=!te),_t(te),L.blending===Ps&&L.transparent===!1?wt(_n):wt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):Ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Ci(L){L!==qh?(be(s.CULL_FACE),L!==D&&(L===$l?s.cullFace(s.BACK):L===Yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ye(s.CULL_FACE),D=L}function Ht(L){L!==P&&(V&&s.lineWidth(L),P=L)}function fi(L,$,te){L?(be(s.POLYGON_OFFSET_FILL),(F!==$||k!==te)&&(F=$,k=te,a.getReversed()&&($=-$,te=-te),s.polygonOffset($,te))):Ye(s.POLYGON_OFFSET_FILL)}function vi(L){L?be(s.SCISSOR_TEST):Ye(s.SCISSOR_TEST)}function bi(L){L===void 0&&(L=s.TEXTURE0+W-1),Q!==L&&(s.activeTexture(L),Q=L)}function B(L,$,te){te===void 0&&(Q===null?te=s.TEXTURE0+W-1:te=Q);let ae=xe[te];ae===void 0&&(ae={type:void 0,texture:void 0},xe[te]=ae),(ae.type!==L||ae.texture!==$)&&(Q!==te&&(s.activeTexture(te),Q=te),s.bindTexture(L,$||Ue[L]),ae.type=L,ae.texture=$)}function Si(){let L=xe[Q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{s.compressedTexImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function vt(){try{s.compressedTexImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function he(){try{s.texSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function ke(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function qe(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function v(){try{s.texStorage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function z(){try{s.texImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}}function ee(){try{s.texImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}}function K(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function le(L,$){d[L]!==$&&(s.pixelStorei(L,$),d[L]=$)}function ue(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function J(L){ge.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function Z(L,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let ae=te.get(L);ae===void 0&&(ae=s.getUniformBlockIndex($,L.name),s.uniformBlockBinding($,ae,ae),te.set(L,ae))}function ce(L,$,te){let me=c.get($).get(L);l[me]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,me,te),l[me]=te)}function Ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,xe={},u={},l={},p=new WeakMap,m=[],y=null,g=!1,f=null,_=null,b=null,M=null,A=null,w=null,x=null,T=new re(0,0,0),C=0,E=!1,N=null,D=null,P=null,F=null,k=null,Y.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Ye,bindFramebuffer:Rt,getBoundFramebuffer:Be,drawBuffers:ct,useProgram:xt,setBlending:wt,setMaterial:yi,setFlipSided:_t,setCullFace:Ci,setLineWidth:Ht,setPolygonOffset:fi,setScissorTest:vi,activeTexture:bi,bindTexture:B,unbindTexture:Si,compressedTexImage2D:yt,compressedTexImage3D:vt,texImage2D:z,texImage3D:ee,pixelStorei:le,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:v,texSubImage2D:he,texSubImage3D:Dt,compressedTexSubImage2D:ke,compressedTexSubImage3D:qe,scissor:ue,viewport:J,reset:Ae}}function Nx(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,v){return g?new OffscreenCanvas(R,v):er("canvas")}function _(R,v,z){let ee=1,K=qe(R);if((K.width>z||K.height>z)&&(ee=z/Math.max(K.width,K.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ee*K.width),ue=Math.floor(ee*K.height);u===void 0&&(u=f(le,ue));let J=v?f(le,ue):u;return J.width=le,J.height=ue,J.getContext("2d").drawImage(R,0,0,le,ue),He("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+ue+")."),J}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function b(R){return R.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,v,z,ee,K,le=!1){if(R!==null){if(s[R]!==void 0)return s[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===s.RED&&(z===s.FLOAT&&(J=s.R32F),z===s.HALF_FLOAT&&(J=s.R16F),z===s.UNSIGNED_BYTE&&(J=s.R8),z===s.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),z===s.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),v===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.R8UI),z===s.UNSIGNED_SHORT&&(J=s.R16UI),z===s.UNSIGNED_INT&&(J=s.R32UI),z===s.BYTE&&(J=s.R8I),z===s.SHORT&&(J=s.R16I),z===s.INT&&(J=s.R32I)),v===s.RG&&(z===s.FLOAT&&(J=s.RG32F),z===s.HALF_FLOAT&&(J=s.RG16F),z===s.UNSIGNED_BYTE&&(J=s.RG8),z===s.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),z===s.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RG8UI),z===s.UNSIGNED_SHORT&&(J=s.RG16UI),z===s.UNSIGNED_INT&&(J=s.RG32UI),z===s.BYTE&&(J=s.RG8I),z===s.SHORT&&(J=s.RG16I),z===s.INT&&(J=s.RG32I)),v===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGB8UI),z===s.UNSIGNED_SHORT&&(J=s.RGB16UI),z===s.UNSIGNED_INT&&(J=s.RGB32UI),z===s.BYTE&&(J=s.RGB8I),z===s.SHORT&&(J=s.RGB16I),z===s.INT&&(J=s.RGB32I)),v===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),z===s.UNSIGNED_INT&&(J=s.RGBA32UI),z===s.BYTE&&(J=s.RGBA8I),z===s.SHORT&&(J=s.RGBA16I),z===s.INT&&(J=s.RGBA32I)),v===s.RGB&&(z===s.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),z===s.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),v===s.RGBA){let Z=le?Qs:it.getTransfer(K);z===s.FLOAT&&(J=s.RGBA32F),z===s.HALF_FLOAT&&(J=s.RGBA16F),z===s.UNSIGNED_BYTE&&(J=Z===lt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),z===s.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,v){let z;return R?v===null||v===zi||v===es?z=s.DEPTH24_STENCIL8:v===_i?z=s.DEPTH32F_STENCIL8:v===Is&&(z=s.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zi||v===es?z=s.DEPTH_COMPONENT24:v===_i?z=s.DEPTH_COMPONENT32F:v===Is&&(z=s.DEPTH_COMPONENT16),z}function T(R,v){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==ai?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){let v=new WeakRef(R);i.get(R).__ref=v,m.add(v),y.register(R,v,v)}function E(R){let v=i.get(R).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function N(R){P(R.target)}function D(R){F(R.target)}function P(R){R.removeEventListener("dispose",N),E(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function F(R){R.removeEventListener("dispose",D),E(R),j(R)}function k(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):P(v))}m.clear(),d.clear()}function W(R){let v=i.get(R);if(v.__webglInit===void 0)return;let z=R.source,ee=p.get(z);if(ee){let K=ee[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(R),Object.keys(ee).length===0&&p.delete(z)}i.remove(R)}function V(R){let v=i.get(R);s.deleteTexture(v.__webglTexture);let z=R.source,ee=p.get(z);delete ee[v.__cacheKey],a.memory.textures--}function j(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let le=0;le<v.__webglFramebuffer[K].length;le++)s.deleteFramebuffer(v.__webglFramebuffer[K][le]);else s.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)s.deleteFramebuffer(v.__webglFramebuffer[K]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ee=R.textures;for(let K=0,le=ee.length;K<le;K++){let ue=i.get(ee[K]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ee[K])}i.remove(R)}let q=0;function Q(){q=0}function xe(){return q}function we(R){q=R}function Ne(){let R=q;return R>=n.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,R}function Y(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ge(R,v){let z=i.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let ee=R.image;if(ee===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(z,R,v);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+v)}function Ee(R,v){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){wt(z,R,v);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+v)}function Ue(R,v){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){wt(z,R,v);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+v)}function be(R,v){let z=i.get(R);if(R.version>0&&z.__version!==R.version){yi(z,R,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+v)}let Ye={[Na]:s.REPEAT,[qi]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},Rt={[St]:s.NEAREST,[no]:s.NEAREST_MIPMAP_NEAREST,[ac]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[mu]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},Be={[yu]:s.NEVER,[mc]:s.ALWAYS,[vu]:s.LESS,[fc]:s.LEQUAL,[bu]:s.EQUAL,[pc]:s.GEQUAL,[Su]:s.GREATER,[Mu]:s.NOTEQUAL};function ct(R,v){let z=v.magFilter,ee=v.minFilter;if(v.type===_i&&v.format!==Yi&&v.format!==en&&e.has("OES_texture_float_linear")===!1&&((z!==St||ee!==St&&ee!==no)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=St,ee=ee!==St&&ee!==ai&&v.mipmaps.length>0?no:St),s.texParameteri(R,s.TEXTURE_WRAP_S,Ye[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ye[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ye[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Rt[z]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Rt[ee]),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===St||v.minFilter!==ac&&v.minFilter!==Qn||v.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function xt(R,v){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",N),C(v));let ee=v.source,K=p.get(ee);K===void 0&&(K={},p.set(ee,K));let le=Y(v);if(le!==R.__cacheKey){K[le]===void 0&&(K[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[le].usedTimes++;let ue=K[R.__cacheKey];ue!==void 0&&(K[R.__cacheKey].usedTimes--,ue.usedTimes===0&&V(v)),R.__cacheKey=le,R.__webglTexture=K[le].texture}return z}function et(R,v,z){return Math.floor(Math.floor(R/z)/v)}function Gt(R,v,z,ee){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,z,ee,v.data);else{le.sort((Ae,L)=>Ae.start-L.start);let ue=0;for(let Ae=1;Ae<le.length;Ae++){let L=le[ue],$=le[Ae],te=L.start+L.count,ae=et($.start,v.width,4),me=et(L.start,v.width,4);$.start<=te+1&&ae===me&&et($.start+$.count-1,v.width,4)===ae?L.count=Math.max(L.count,$.start+$.count-L.start):(++ue,le[ue]=$)}le.length=ue+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Ae=0,L=le.length;Ae<L;Ae++){let $=le[Ae],te=Math.floor($.start/4),ae=Math.ceil($.count/4),me=te%v.width,_e=Math.floor(te/v.width),ze=ae,ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(s.TEXTURE_2D,0,me,_e,ze,ie,z,ee,v.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function wt(R,v,z){let ee=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=s.TEXTURE_3D);let K=xt(R,v),le=v.source;t.bindTexture(ee,R.__webglTexture,s.TEXTURE0+z);let ue=i.get(le);if(le.version!==ue.__version||K===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=it.getPrimaries(it.workingColorSpace),$e=v.colorSpace===vn?null:it.getPrimaries(v.colorSpace),Le=v.colorSpace===vn||ie===$e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=_(v.image,!1,n.maxTextureSize);Z=ke(v,Z);let ce=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),L=w(v.internalFormat,ce,Ae,v.normalized,v.colorSpace,v.isVideoTexture);ct(ee,v);let $,te=v.mipmaps,ae=v.isVideoTexture!==!0,me=ue.__version===void 0||K===!0,_e=le.dataReady,ze=T(v,Z);if(v.isDepthTexture)L=x(v.format===en,v.type),me&&(ae?t.texStorage2D(s.TEXTURE_2D,1,L,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,L,Z.width,Z.height,0,ce,Ae,null));else if(v.isDataTexture)if(te.length>0){ae&&me&&t.texStorage2D(s.TEXTURE_2D,ze,L,te[0].width,te[0].height);for(let ie=0,$e=te.length;ie<$e;ie++)$=te[ie],ae?_e&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,$.width,$.height,ce,Ae,$.data):t.texImage2D(s.TEXTURE_2D,ie,L,$.width,$.height,0,ce,Ae,$.data);v.generateMipmaps=!1}else ae?(me&&t.texStorage2D(s.TEXTURE_2D,ze,L,Z.width,Z.height),_e&&Gt(v,Z,ce,Ae)):t.texImage2D(s.TEXTURE_2D,0,L,Z.width,Z.height,0,ce,Ae,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,L,te[0].width,te[0].height,Z.depth);for(let ie=0,$e=te.length;ie<$e;ie++)if($=te[ie],v.format!==Gi)if(ce!==null)if(ae){if(_e)if(v.layerUpdates.size>0){let Le=Tc($.width,$.height,v.format,v.type);for(let ye of v.layerUpdates){let Je=$.data.subarray(ye*Le/$.data.BYTES_PER_ELEMENT,(ye+1)*Le/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,ye,$.width,$.height,1,ce,Je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Z.depth,ce,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,L,$.width,$.height,Z.depth,0,$.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Z.depth,ce,Ae,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,L,$.width,$.height,Z.depth,0,ce,Ae,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(s.TEXTURE_2D,ze,L,te[0].width,te[0].height);for(let ie=0,$e=te.length;ie<$e;ie++)$=te[ie],v.format!==Gi?ce!==null?ae?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,$.width,$.height,ce,$.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,L,$.width,$.height,0,$.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?_e&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,$.width,$.height,ce,Ae,$.data):t.texImage2D(s.TEXTURE_2D,ie,L,$.width,$.height,0,ce,Ae,$.data)}else if(v.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,L,Z.width,Z.height,Z.depth),_e)if(v.layerUpdates.size>0){let ie=Tc(Z.width,Z.height,v.format,v.type);for(let $e of v.layerUpdates){let Le=Z.data.subarray($e*ie/Z.data.BYTES_PER_ELEMENT,($e+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$e,Z.width,Z.height,1,ce,Ae,Le)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ae,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,ce,Ae,Z.data);else if(v.isData3DTexture)ae?(me&&t.texStorage3D(s.TEXTURE_3D,ze,L,Z.width,Z.height,Z.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ae,Z.data)):t.texImage3D(s.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,ce,Ae,Z.data);else if(v.isFramebufferTexture){if(me)if(ae)t.texStorage2D(s.TEXTURE_2D,ze,L,Z.width,Z.height);else{let ie=Z.width,$e=Z.height;for(let Le=0;Le<ze;Le++)t.texImage2D(s.TEXTURE_2D,Le,L,ie,$e,0,ce,Ae,null),ie>>=1,$e>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ie=s.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),d.add(v),ie.onpaint=Je=>{let Ct=Je.changedElements;for(let Pi of d)Ct.includes(Pi.image)&&(Pi.needsUpdate=!0)},ie.requestPaint();return}let $e;try{$e=ie.getElementImageDefaultSize(Z)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ie.requestPaint();return}let Le=Math.ceil($e.width),ye=Math.ceil($e.height);if(Le===0||ye===0)return;(me||R.__width!==Le||R.__height!==ye)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Le,ye,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Le,R.__height=ye),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Le,height:ye}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&me){let ie=qe(te[0]);t.texStorage2D(s.TEXTURE_2D,ze,L,ie.width,ie.height)}for(let ie=0,$e=te.length;ie<$e;ie++)$=te[ie],ae?_e&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ce,Ae,$):t.texImage2D(s.TEXTURE_2D,ie,L,ce,Ae,$);v.generateMipmaps=!1}else if(ae){if(me){let ie=qe(Z);t.texStorage2D(s.TEXTURE_2D,ze,L,ie.width,ie.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Ae,Z)}else t.texImage2D(s.TEXTURE_2D,0,L,ce,Ae,Z);b(v)&&v.mipmapsAutoUpdate===!0&&M(ee),ue.__version=le.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function yi(R,v,z){if(v.image.length!==6)return;let ee=xt(R,v),K=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let le=i.get(K);if(K.version!==le.__version||ee===!0){t.activeTexture(s.TEXTURE0+z);let ue=it.getPrimaries(it.workingColorSpace),J=v.colorSpace===vn?null:it.getPrimaries(v.colorSpace),Z=v.colorSpace===vn||ue===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Ae=v.image[0]&&v.image[0].isDataTexture,L=[];for(let ye=0;ye<6;ye++)!ce&&!Ae?L[ye]=_(v.image[ye],!0,n.maxCubemapSize):L[ye]=Ae?v.image[ye].image:v.image[ye],L[ye]=ke(v,L[ye]);let $=L[0],te=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),me=w(v.internalFormat,te,ae,v.normalized,v.colorSpace),_e=v.isVideoTexture!==!0,ze=le.__version===void 0||ee===!0,ie=K.dataReady,$e=T(v,$);ct(s.TEXTURE_CUBE_MAP,v);let Le;if(v.isDepthTexture){if(me=x(v.format===en,v.type),ze)if(_e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let ye=0;ye<6;ye++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,$.width,$.height,0,te,ae,null)}else if(ce){_e&&ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,me,$.width,$.height);for(let ye=0;ye<6;ye++){Le=L[ye].mipmaps;for(let Je=0;Je<Le.length;Je++){let Ct=Le[Je];v.format!==Gi?te!==null?_e?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,Ct.width,Ct.height,te,Ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,me,Ct.width,Ct.height,0,Ct.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,Ct.width,Ct.height,te,ae,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,me,Ct.width,Ct.height,0,te,ae,Ct.data)}}}else{if(Le=v.mipmaps,_e&&ze){Le.length>0&&$e++;let ye=qe(L[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,me,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){_e?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,L[ye].width,L[ye].height,te,ae,L[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,L[ye].width,L[ye].height,0,te,ae,L[ye].data);for(let Je=0;Je<Le.length;Je++){let Pi=Le[Je].image[ye].image;_e?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,Pi.width,Pi.height,te,ae,Pi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,me,Pi.width,Pi.height,0,te,ae,Pi.data)}}else{_e?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te,ae,L[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,me,te,ae,L[ye]);for(let Je=0;Je<Le.length;Je++){let Ct=Le[Je];_e?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,te,ae,Ct.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,me,te,ae,Ct.image[ye])}}}b(v)&&v.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),le.__version=K.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function _t(R,v,z,ee,K,le){let ue=r.convert(z.format,z.colorSpace),J=r.convert(z.type),Z=w(z.internalFormat,ue,J,z.normalized,z.colorSpace),ce=i.get(v),Ae=i.get(z);if(Ae.__renderTarget=v,!ce.__hasExternalTextures){let L=Math.max(1,v.width>>le),$=Math.max(1,v.height>>le);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,le,Z,L,$,v.depth,0,ue,J,null):t.texImage2D(K,le,Z,L,$,0,ue,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),he(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,K,Ae.__webglTexture,0,vt(v)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,K,Ae.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ci(R,v,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer){let ee=v.depthTexture,K=ee&&ee.isDepthTexture?ee.type:null,le=x(v.stencilBuffer,K),ue=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(v),le,v.width,v.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(v),le,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,le,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,R)}else{let ee=v.textures;for(let K=0;K<ee.length;K++){let le=ee[K],ue=r.convert(le.format,le.colorSpace),J=r.convert(le.type),Z=w(le.internalFormat,ue,J,le.normalized,le.colorSpace);he(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(v),Z,v.width,v.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(v),Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(R,v,z){let ee=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let le=ee?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),ee?be(v.depthTexture,0):ge(v.depthTexture,0);let ue=K.__webglTexture,J=vt(v),Z=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ce=v.depthTexture.format===en?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yi)he(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,Z,ue,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ce,Z,ue,0);else if(v.depthTexture.format===en)he(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,Z,ue,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ce,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(R){let v=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ee=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",K)};ee.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=ee}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)Ht(v.__webglFramebuffer[ee],R,ee);else R.texture.mipmaps.length>0?Ht(v.__webglFramebuffer[0],R,0):Ht(v.__webglFramebuffer,R,0);else if(z){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=s.createRenderbuffer(),Ci(v.__webglDepthbuffer[ee],R,!1);else{let K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ci(v.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function vi(R,v,z){let ee=i.get(R);v!==void 0&&_t(ee.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&fi(R)}function bi(R){let v=R.texture,z=i.get(R),ee=i.get(v);R.addEventListener("dispose",D),C(R);let K=R.textures,le=R.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=v.version,a.memory.textures++),le){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[J][Z]=s.createFramebuffer()}else z.__webglFramebuffer[J]=s.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[J]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(ue)for(let J=0,Z=K.length;J<Z;J++){let ce=i.get(K[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&he(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let Z=K[J];z.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ce=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),L=w(Z.internalFormat,ce,Ae,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),$=vt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,z.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ci(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),ct(s.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)_t(z.__webglFramebuffer[J][Z],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else _t(z.__webglFramebuffer[J],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(v)?M(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,Z=K.length;J<Z;J++){let ce=K[J],Ae=i.get(ce),L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,Ae.__webglTexture),ct(L,ce),_t(z.__webglFramebuffer,R,ce,s.COLOR_ATTACHMENT0+J,L,0),b(ce)&&M(L)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ee.__webglTexture),ct(J,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)_t(z.__webglFramebuffer[Z],R,v,s.COLOR_ATTACHMENT0,J,Z);else _t(z.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,J,0);b(v)?M(J):v.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&fi(R)}function B(R){let v=R.textures;for(let z=0,ee=v.length;z<ee;z++){let K=v[z];if(b(K)&&K.mipmapsAutoUpdate===!0){let le=A(R),ue=i.get(K).__webglTexture;t.bindTexture(le,ue),M(le),t.unbindTexture()}}}let Si=[];function yt(R){if(R.samples>0){if(he(R)===!1){let v=R.textures,z=R.width,ee=R.height,K=s.COLOR_BUFFER_BIT,le=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=i.get(R),J=v.length>1;if(J)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Ae=i.get(v[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,z,ee,0,0,z,ee,K,s.NEAREST),l===!0&&(Si.length=0,Si.push(s.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Si.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Ae=i.get(v[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function vt(R){return Math.min(n.maxSamples,R.samples)}function he(R){let v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Dt(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function ke(R,v){let z=R.colorSpace,ee=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==js&&z!==vn&&(it.getTransfer(z)===lt?(ee!==Gi||K!==hi)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",z)),v}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=xe,this.setTextureUnits=we,this.setTexture2D=ge,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=be,this.rebindTextures=vi,this.setupRenderTarget=bi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=he,this.dispose=k}function Ux(s,e){function t(i,n=vn){let r,a=it.getTransfer(n);if(i===hi)return s.UNSIGNED_BYTE;if(i===ro)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ao)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===oc)return s.BYTE;if(i===lc)return s.SHORT;if(i===Is)return s.UNSIGNED_SHORT;if(i===so)return s.INT;if(i===zi)return s.UNSIGNED_INT;if(i===_i)return s.FLOAT;if(i===qt)return s.HALF_FLOAT;if(i===uc)return s.ALPHA;if(i===dc)return s.RGB;if(i===Gi)return s.RGBA;if(i===Yi)return s.DEPTH_COMPONENT;if(i===en)return s.DEPTH_STENCIL;if(i===oo)return s.RED;if(i===lo)return s.RED_INTEGER;if(i===Un)return s.RG;if(i===co)return s.RG_INTEGER;if(i===ho)return s.RGBA_INTEGER;if(i===Cr||i===Pr||i===Ir||i===Lr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===fo||i===po||i===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===xo||i===_o||i===yo||i===vo||i===Dr||i===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===xo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yo)return r.COMPRESSED_R11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dr)return r.COMPRESSED_RG11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===So||i===Mo||i===To||i===wo||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Io)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Oo||i===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===zo||i===Nr||i===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Lt({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends $i{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new kc,f={},_=t.getContextAttributes(),b=null,M=null,A=[],w=[],x=new Pe,T=null,C=null,E=new Vt;E.viewport=new pt;let N=new Vt;N.viewport=new pt;let D=[E,N],P=new eo,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=A[Y];return ge===void 0&&(ge=new Ts,A[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=A[Y];return ge===void 0&&(ge=new Ts,A[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=A[Y];return ge===void 0&&(ge=new Ts,A[Y]=ge),ge.getHandSpace()};function W(Y){let ge=w.indexOf(Y.inputSource);if(ge===-1)return;let Ee=A[ge];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",j);for(let Y=0;Y<A.length;Y++){let ge=w[Y];ge!==null&&(w[Y]=null,A[Y].disconnect(ge))}F=null,k=null,g.reset();for(let Y in f)delete f[Y];if(e.setRenderTarget(b),p=null,u=null,d=null,n=null,M=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",V),n.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=_.stencil?en:Yi,Ue=_.stencil?es:zi);let Ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ye),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ut(u.textureWidth,u.textureHeight,{format:Gi,type:hi,depthTexture:new pn(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,Ee),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ut(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ne.setContext(n),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let ge=0;ge<Y.removed.length;ge++){let Ee=Y.removed[ge],Ue=w.indexOf(Ee);Ue>=0&&(w[Ue]=null,A[Ue].disconnect(Ee))}for(let ge=0;ge<Y.added.length;ge++){let Ee=Y.added[ge],Ue=w.indexOf(Ee);if(Ue===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=w.length){w.push(Ee),Ue=Ye;break}else if(w[Ye]===null){w[Ye]=Ee,Ue=Ye;break}if(Ue===-1)break}let be=A[Ue];be&&be.connect(Ee)}}function q(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let ge=Y.near,Ee=Y.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),P.near=N.near=E.near=ge,P.far=N.far=E.far=Ee,(F!==P.near||k!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=Y.layers.mask|6,E.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Ue=Y.parent,be=P.cameras;q(P,Ue);for(let Ye=0;Ye<be.length;Ye++)q(be[Ye],Ue);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,P,Ue)};function Q(Y,ge,Ee){Ee===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Y){return f[Y]};let xe=null;function we(Y,ge){if(h=ge.getViewerPose(c||a),m=ge,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ue=!1;Ee.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let Be=0;Be<Ee.length;Be++){let ct=Ee[Be],xt=null;if(p!==null)xt=p.getViewport(ct);else{let Gt=d.getViewSubImage(u,ct);xt=Gt.viewport,Be===0&&(e.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(M))}let et=D[Be];et===void 0&&(et=new Vt,et.layers.enable(Be),et.viewport=new pt,D[Be]=et),et.matrix.fromArray(ct.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ct.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(xt.x,xt.y,xt.width,xt.height),Be===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(et)}let be=n.enabledFeatures;if(be&&be.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Be=d.getDepthInformation(Ee[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,n.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<Ee.length;Be++){let ct=Ee[Be].camera;if(ct){let xt=f[ct];xt||(xt=new fr,f[ct]=xt);let et=d.getCameraImage(ct);xt.sourceTexture=et}}}}for(let Ee=0;Ee<A.length;Ee++){let Ue=w[Ee],be=A[Ee];Ue!==null&&be!==void 0&&be.update(Ue,ge,c||a)}xe&&xe(Y,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Ne=new td;Ne.setAnimationLoop(we),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Bx=new nt,ud=new Xe;ud.set(-1,0,0,0,1,0,0,0,1);function kx(s,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,bc(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,_,b,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,_,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Xt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Xt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function zx(s,e,t,i){let n={},r={};function a(_,b){let M=b.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,b){let M=n[_.id];M===void 0&&(m(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=s.createBuffer(),M=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=n[_.id],M=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,x=M.length;w<x;w++){let T=M[w];if(Array.isArray(T))for(let C=0,E=T.length;C<E;C++)h(T[C],w,C,A);else h(T,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,M,A){if(u(_,b,M,A)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let E=x[C],N=y(E,!0);d(E,_.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function u(_,b,M,A){let w=_.value,x=b+"_"+M;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let T=A[x],C=!1;for(let E=0;E<w.length;E++)p(w[E],T,E)===!0&&(C=!0);return C}return p(w,A,x)}function p(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let A=b[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let b=_.uniforms,M=0,A=16;for(let x=0,T=b.length;x<T;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,N=C.length;E<N;E++){let D=C[E],P=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[x])||Array.isArray(D.value),k=M;for(let V=0,j=P.length;V<j;V++){let q=P[V],Q=y(q,F),xe=M%A,we=xe%Q.boundary,Ne=xe+we;M+=we,Ne!==0&&A-Ne<Q.storage&&(M+=A-Ne),V===0&&(k=M),M+=Q.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((M-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function y(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let b=_.target;b.removeEventListener("dispose",g),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function f(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:f}}var Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tn=null;function Hx(){return tn===null&&(tn=new cr(Gx,16,16,Un,qt),tn.name="DFG_LUT",tn.minFilter=ai,tn.magFilter=ai,tn.wrapS=qi,tn.wrapT=qi,tn.generateMipmaps=!1,tn.needsUpdate=!0),tn}var Yo=class{constructor(e={}){let{canvas:t=wu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=hi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,g=new Set([ho,co,lo]),f=new Set([hi,zi,Is,es,ro,ao]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,x=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,D=null,P=null,F=null,k=null;this._outputColorSpace=si;let W=0,V=0,j=null,q=-1,Q=null,xe=new pt,we=new pt,Ne=null,Y=new re(0),ge=0,Ee=t.width,Ue=t.height,be=1,Ye=null,Rt=null,Be=new pt(0,0,Ee,Ue),ct=new pt(0,0,Ee,Ue),xt=!1,et=new Rn,Gt=new za,wt=!1,yi=!1,_t=new nt,Ci=new O,Ht=new pt,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vi=!1;function bi(){return j===null?be:1}let B=i;function Si(S,U){return t.getContext(S,U)}let yt,vt,he,Dt,ke,qe,R,v,z,ee,K,le,ue,J,Z,ce,Ae,L,$,te,ae,me,_e;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){let U="webgl2";if(B=Si(U,S),B===null)throw Si(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(S){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ge("WebGLRenderer: "+S.message),S}function ze(){yt=new Q0(B),yt.init(),ae=new Ux(B,yt),vt=new H0(B,yt,e,ae),he=new Dx(B,yt),vt.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),P=B.createFramebuffer(),F=B.createFramebuffer(),k=B.createFramebuffer(),Dt=new ig(B),ke=new yx,qe=new Nx(B,yt,he,ke,vt,ae,Dt),R=new j0(E),v=new tp(B),me=new z0(B,v),z=new eg(B,v,Dt,me),ee=new sg(B,z,v,me,Dt),L=new ng(B,vt,qe),Z=new V0(ke),K=new _x(E,R,yt,vt,me,Z),le=new kx(E,ke),ue=new bx,J=new Ax(yt),Ae=new k0(E,R,he,ee,m,l),ce=new Lx(E,ee,vt),_e=new zx(B,Dt,vt,he),$=new G0(B,yt,Dt),te=new tg(B,yt,Dt),Dt.programs=K.programs,E.capabilities=vt,E.extensions=yt,E.properties=ke,E.renderLists=ue,E.shadowMap=ce,E.state=he,E.info=Dt}y!==hi&&(C=new ag(y,t.width,t.height,o,n,r));let ie=new zc(E,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=yt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=yt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(S){S===void 0||S===be||(be=S,this.setSize(Ee,Ue,!1))},this.getSize=function(S){return S.set(Ee,Ue)},this.setSize=function(S,U,X=!0){if(ie.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Ue=U,t.width=Math.floor(S*be),t.height=Math.floor(U*be),X===!0&&(t.style.width=S+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Ee*be,Ue*be).floor()},this.setDrawingBufferSize=function(S,U,X){Ee=S,Ue=U,be=X,t.width=Math.floor(S*X),t.height=Math.floor(U*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(y===hi){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(xe)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,U,X,G){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,U,X,G),he.viewport(xe.copy(Be).multiplyScalar(bi()).round())},this.getScissor=function(S){return S.copy(ct)},this.setScissor=function(S,U,X,G){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,U,X,G),he.scissor(we.copy(ct).multiplyScalar(bi()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(S){he.setScissorTest(xt=S)},this.setOpaqueSort=function(S){Ye=S},this.setTransparentSort=function(S){Rt=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let G=0;if(S){let H=!1;if(j!==null){let de=j.texture.format;H=g.has(de)}if(H){let de=j.texture.type,Re=f.has(de),fe=Ae.getClearColor(),Se=Ae.getClearAlpha(),Fe=fe.r,We=fe.g,tt=fe.b;Re?(_[0]=Fe,_[1]=We,_[2]=tt,_[3]=Se,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Fe,b[1]=We,b[2]=tt,b[3]=Se,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Ae.dispose(),ue.dispose(),J.dispose(),qe.dispose(),ke.dispose(),R.dispose(),ee.dispose(),z.dispose(),me.dispose(),_e.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",rh),ie.removeEventListener("sessionend",ah),Bn.stop()};function $e(S){S.preventDefault(),xc("WebGLRenderer: Context Lost."),N=!0}function Le(){xc("WebGLRenderer: Context Restored."),N=!1;let S=Dt.autoReset,U=ce.enabled,X=ce.autoUpdate,G=ce.needsUpdate,H=ce.type;ze(),Dt.autoReset=S,ce.enabled=U,ce.autoUpdate=X,ce.needsUpdate=G,ce.type=H}function ye(S){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Je(S){let U=S.target;U.removeEventListener("dispose",Je),Ct(U)}function Ct(S){Pi(S),ke.remove(S)}function Pi(S){let U=ke.get(S).programs;U!==void 0&&(U.forEach(function(X){K.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,G,H,de){U===null&&(U=fi);let Re=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=Kd(S,U,X,G,H);he.setMaterial(G,Re);let Se=X.index,Fe=1;if(G.wireframe===!0){if(Se=z.getWireframeAttribute(X),Se===void 0)return;Fe=2}let We=X.drawRange,tt=X.attributes.position,Ie=We.start*Fe,je=(We.start+We.count)*Fe;de!==null&&(Ie=Math.max(Ie,de.start*Fe),je=Math.min(je,(de.start+de.count)*Fe)),Se!==null?(Ie=Math.max(Ie,0),je=Math.min(je,Se.count)):tt!=null&&(Ie=Math.max(Ie,0),je=Math.min(je,tt.count));let Et=je-Ie;if(Et<0||Et===1/0)return;me.setup(H,G,fe,X,Se);let ft,ut=$;if(Se!==null&&(ft=v.get(Se),ut=te,ut.setIndex(ft)),H.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*bi()),ut.setMode(B.LINES)):ut.setMode(B.TRIANGLES);else if(H.isLine){let Zt=G.linewidth;Zt===void 0&&(Zt=1),he.setLineWidth(Zt*bi()),H.isLineSegments?ut.setMode(B.LINES):H.isLineLoop?ut.setMode(B.LINE_LOOP):ut.setMode(B.LINE_STRIP)}else H.isPoints?ut.setMode(B.POINTS):H.isSprite&&ut.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ut.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Zt=H._multiDrawStarts,Ce=H._multiDrawCounts,ni=H._multiDrawCount,ot=Se?v.get(Se).bytesPerElement:1,kn=ke.get(G).currentProgram.getUniforms();for(let Kt=0;Kt<ni;Kt++)kn.setValue(B,"_gl_DrawID",Kt),ut.render(Zt[Kt]/ot,Ce[Kt])}else if(H.isInstancedMesh)ut.renderInstances(Ie,Et,H.count);else if(X.isInstancedBufferGeometry){let Zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Zt);ut.renderInstances(Ie,Et,Ce)}else ut.render(Ie,Et)};function sh(S,U,X,G){D!==null&&S.isNodeMaterial&&D.setObject(G,S),wt===!0&&Z.setState(S,X,!1),S.transparent===!0&&S.side===ji&&S.forceSinglePass===!1?(S.side=Xt,S.needsUpdate=!0,Hs(S,U,G),S.side=Dn,S.needsUpdate=!0,Hs(S,U,G),S.side=ji):Hs(S,U,G)}this.compile=function(S,U,X=null){X===null&&(X=S),D!==null&&D.renderStart(S,U,X),w=J.get(X),w.init(U),T.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),yi=this.localClippingEnabled,wt=Z.init(this.clippingPlanes,yi),wt===!0&&Z.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(w.state.shadowsArray,X,U);let G=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Re=0;Re<de.length;Re++){let fe=de[Re];sh(fe,X,U,H),G.add(fe)}else sh(de,X,U,H),G.add(de)}),w=T.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(S,U,X=null){let G=this.compile(S,U,X);return new Promise(H=>{function de(){if(G.forEach(function(Re){let Se=ke.get(Re).currentProgram;(Se===void 0||Se.isReady())&&G.delete(Re)}),G.size===0){H(S);return}setTimeout(de,10)}yt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let pl=null;function Jd(S){pl&&pl(S)}function rh(){Bn.stop()}function ah(){Bn.start()}let Bn=new td;Bn.setAnimationLoop(Jd),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(S){pl=S,ie.setAnimationLoop(S),S===null?Bn.stop():Bn.start()},ie.addEventListener("sessionstart",rh),ie.addEventListener("sessionend",ah),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(S,U);let X=ie.enabled===!0&&ie.isPresenting===!0,G=C!==null&&(j===null||X)&&C.begin(E,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,U,j),w=J.get(S,T.length),w.init(U),w.state.textureUnits=qe.getTextureUnits(),T.push(w),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Gt.setFromArrayCamera(U):et.setFromProjectionMatrix(_t,Ti,U.reversedDepth),yi=this.localClippingEnabled,wt=Z.init(this.clippingPlanes,yi),A=ue.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Re=E.xr.getDepthSensingMesh();Re!==null&&ml(Re,U,-1/0,E.sortObjects)}ml(S,U,0,E.sortObjects),A.finish(),D!==null&&D.updateLights(w.state.lightsArray),E.sortObjects===!0&&A.sort(Ye,Rt),vi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,vi&&Ae.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),wt===!0&&Z.beginShadows();let H=w.state.shadowsArray;if(ce.render(H,S,U),wt===!0&&Z.endShadows(),(G&&C.hasRenderPass())===!1){let Re=A.opaque,fe=A.transmissive;if(w.setupLights(),U.isArrayCamera){let Se=U.cameras;if(fe.length>0)for(let Fe=0,We=Se.length;Fe<We;Fe++){let tt=Se[Fe];lh(Re,fe,S,tt)}vi&&Ae.render(S);for(let Fe=0,We=Se.length;Fe<We;Fe++){let tt=Se[Fe];oh(A,S,tt,tt.viewport)}}else fe.length>0&&lh(Re,fe,S,U),vi&&Ae.render(S),oh(A,S,U)}j!==null&&V===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),G&&C.end(E),S.isScene===!0&&S.onAfterRender(E,S,U),me.resetDefaultState(),q=-1,Q=null,T.pop(),T.length>0?(w=T[T.length-1],qe.setTextureUnits(w.state.textureUnits),wt===!0&&Z.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,D!==null&&D.renderEnd()};function ml(S,U,X,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Re=U.isArrayCamera?Gt:et;if(!S.frustumCulled||S.intersectsFrustum(Re)){G&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let fe=ee.update(S),Se=S.material;Se.visible&&A.push(S,fe,Se,X,Ht.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Re=U.isArrayCamera?Gt:et;if(!S.frustumCulled||S.intersectsFrustum(Re)){let fe=ee.update(S),Se=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ht.copy(fe.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Se)){let Fe=fe.groups;for(let We=0,tt=Fe.length;We<tt;We++){let Ie=Fe[We],je=Se[Ie.materialIndex];je&&je.visible&&A.push(S,fe,je,X,Ht.z,Ie,U)}}else Se.visible&&A.push(S,fe,Se,X,Ht.z,null,U)}}}let de=S.children;for(let Re=0,fe=de.length;Re<fe;Re++)ml(de[Re],U,X,G)}function oh(S,U,X,G){let{opaque:H,transmissive:de,transparent:Re}=S;w.setupLightsView(X),wt===!0&&Z.setGlobalState(E.clippingPlanes,X),G&&he.viewport(xe.copy(G)),H.length>0&&Jr(H,U,X),de.length>0&&Jr(de,U,X),Re.length>0&&Jr(Re,U,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function lh(S,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Ie=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ut(1,1,{generateMipmaps:!0,type:Ie?qt:hi,minFilter:Qn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let de=w.state.transmissionRenderTarget[G.id],Re=G.viewport||xe;de.setSize(Re.z*E.transmissionResolutionScale,Re.w*E.transmissionResolutionScale);let fe=E.getRenderTarget(),Se=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(de),E.getClearColor(Y),ge=E.getClearAlpha(),ge<1&&E.setClearColor(16777215,.5),E.clear(),vi&&Ae.render(X);let We=E.toneMapping;E.toneMapping=Qi;let tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),wt===!0&&Z.setGlobalState(E.clippingPlanes,G),Jr(S,X,G),qe.updateMultisampleRenderTarget(de),qe.updateRenderTargetMipmap(de),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let je=0,Et=U.length;je<Et;je++){let ft=U[je],{object:ut,geometry:Zt,material:Ce,group:ni}=ft;if(Ce.side===ji&&ut.layers.test(G.layers)){let ot=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,ch(ut,X,G,Zt,Ce,ni),Ce.side=ot,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(qe.updateMultisampleRenderTarget(de),qe.updateRenderTargetMipmap(de))}E.setRenderTarget(fe,Se,Fe),E.setClearColor(Y,ge),tt!==void 0&&(G.viewport=tt),E.toneMapping=We}function Jr(S,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,de=S.length;H<de;H++){let Re=S[H],{object:fe,geometry:Se,group:Fe}=Re,We=Re.material;We.allowOverride===!0&&G!==null&&(We=G),fe.layers.test(X.layers)&&ch(fe,U,X,Se,We,Fe)}}function ch(S,U,X,G,H,de){D!==null&&H.isNodeMaterial&&D.setObject(S,H),S.onBeforeRender(E,U,X,G,H,de),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(E,U,X,G,S,de),H.transparent===!0&&H.side===ji&&H.forceSinglePass===!1?(H.side=Xt,H.needsUpdate=!0,E.renderBufferDirect(X,U,G,H,S,de),H.side=Dn,H.needsUpdate=!0,E.renderBufferDirect(X,U,G,H,S,de),H.side=ji):E.renderBufferDirect(X,U,G,H,S,de),S.onAfterRender(E,U,X,G,H,de)}function hh(S){let U=0;for(let X of S)X.texture!==null&&U++;return U}function Hs(S,U,X){U.isScene!==!0&&(U=fi);let G=ke.get(S),H=w.state.lights,de=w.state.shadowsArray,Re=H.state.version,fe=K.getParameters(S,H.state,de,U,X,w.state.lightProbeGridArray),Se=K.getProgramCacheKey(fe),Fe=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=R.get(S.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",Je),Fe=new Map,G.programs=Fe,G.programVariants=new Map);let tt=Fe.get(Se);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Re)return dh(S,fe),tt}else fe.uniforms=K.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,X,fe),S.onBeforeCompile(fe,E),tt=K.acquireProgram(fe,Se),Fe.set(Se,tt),G.uniforms=fe.uniforms;let Ie=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),dh(S,fe),G.needsLights=Qd(S),G.lightsStateVersion=Re,G.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=hh(w.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function Zd(S,U,X,G,H){let de=ke.get(S),Re=de.currentProgram.id+","+G+","+H,fe=de.programVariants.get(Re);return fe===void 0?(fe=Hs(S,U,X),de.programVariants.set(Re,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=G,de.toneMapping=H),fe}function uh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Ds.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function dh(S,U){let X=ke.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Kd(S,U,X,G,H){U.isScene!==!0&&(U=fi),qe.resetTextureUnits();let de=U.fog,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,fe=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:it.workingColorSpace,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=R.get(G.envMap||Re,Se),We=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color,ft=Qi;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=E.toneMapping);let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Zt=ut!==void 0?ut.length:0,Ce=ke.get(G),ni=w.state.lights;if(wt===!0&&(yi===!0||S!==Q)){let mt=S===Q&&G.id===q;Z.setState(G,S,mt)}let ot=!1,kn=!1;G.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ni.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Fe||G.fog===!0&&Ce.fog!==de||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Z.numPlanes||Ce.numIntersection!==Z.numIntersection)||Ce.vertexAlphas!==We||Ce.vertexTangents!==tt||Ce.morphTargets!==Ie||Ce.morphNormals!==je||Ce.morphColors!==Et||Ce.morphTargetsCount!==Zt||Ce.numLightProbeGrids!==hh(w.state.lightProbeGridArray)?ot=!0:(Ce.outputColorSpace!==fe||Ce.toneMapping!==ft)&&(kn=!0):(ot=!0,Ce.__version=G.version);let Kt=Ce.currentProgram;(ot===!0||kn===!0)&&(Kt=kn===!0?Zd(G,U,H,fe,ft):Hs(G,U,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Kt,Ce));let Zr=!1,Mn=!1,zn=!1,st=Kt.getUniforms(),Bt=Ce.uniforms;if(he.useProgram(Kt.program)&&(Zr=!0,Mn=!0,zn=!0),G.id!==q&&(q=G.id,Mn=!0),Zr||Q!==S){he.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),st.setValue(B,"projectionMatrix",S.projectionMatrix),st.setValue(B,"viewMatrix",S.matrixWorldInverse);let Nt=st.map.cameraPosition;Nt!==void 0&&Nt.setValue(B,Ci.setFromMatrixPosition(S.matrixWorld)),vt.logarithmicDepthBuffer&&st.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&st.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,Mn=!0,zn=!0)}if(Ce.needsLights&&(ni.state.sunShadowMap.length>0&&st.setValue(B,"sunShadowMap",ni.state.sunShadowMap,qe),ni.state.directionalShadowMap.length>0&&st.setValue(B,"directionalShadowMap",ni.state.directionalShadowMap,qe),ni.state.spotShadowMap.length>0&&st.setValue(B,"spotShadowMap",ni.state.spotShadowMap,qe),ni.state.pointShadowMap.length>0&&st.setValue(B,"pointShadowMap",ni.state.pointShadowMap,qe)),H.isSkinnedMesh){st.setOptional(B,H,"bindMatrix"),st.setOptional(B,H,"bindMatrixInverse");let mt=H.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),st.setValue(B,"boneTexture",mt.boneTexture,qe))}H.isBatchedMesh&&(st.setOptional(B,H,"batchingTexture"),st.setValue(B,"batchingTexture",H._matricesTexture,qe),st.setOptional(B,H,"batchingIdTexture"),st.setValue(B,"batchingIdTexture",H._indirectTexture,qe),st.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&st.setValue(B,"batchingColorTexture",H._colorsTexture,qe));let Ii=X.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&L.update(H,X,Kt),(Mn||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,st.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Bt.envMapIntensity.value=U.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Hx()),Mn){if(st.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ce.needsLights&&jd(Bt,zn),de&&G.fog===!0&&le.refreshFogUniforms(Bt,de),le.refreshMaterialUniforms(Bt,G,be,Ue,w.state.transmissionRenderTarget[S.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let mt=M,Nt=0;for(let Vi of w.state.lightProbeGridArray)Vi.texture!==null&&(mt.textures[Nt]=Vi.texture,mt.min[Nt]=Vi.boundingBox.min,mt.max[Nt]=Vi.boundingBox.max,mt.resolution[Nt]=Vi.resolution,mt.intensity[Nt]=Vi.intensity,Nt++);for(let Vi in mt)mt[Vi].length=Nt;Bt.probesSH.value=mt.textures,Bt.probesMin.value=mt.min,Bt.probesMax.value=mt.max,Bt.probesResolution.value=mt.resolution,Bt.probesIntensity.value=mt.intensity}Ds.upload(B,uh(Ce),Bt,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ds.upload(B,uh(Ce),Bt,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&st.setValue(B,"center",H.center),st.setValue(B,"modelViewMatrix",H.modelViewMatrix),st.setValue(B,"normalMatrix",H.normalMatrix),st.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let mt=G.uniformsGroups;for(let Nt=0,Vi=mt.length;Nt<Vi;Nt++){let ph=mt[Nt];_e.update(ph,Kt),_e.bind(ph,Kt)}}return Kt}function jd(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Qd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,U,X){let G=ke.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(S.texture).__webglTexture=U,ke.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=ke.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,X=0){j=S,W=U,V=X;let G=null,H=!1,de=!1;if(S){let fe=ke.get(S);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(B.FRAMEBUFFER,fe.__webglFramebuffer),xe.copy(S.viewport),we.copy(S.scissor),Ne=S.scissorTest,he.viewport(xe),he.scissor(we),he.setScissorTest(Ne),q=-1;return}else if(fe.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(fe.__hasExternalTextures)qe.rebindTextures(S,ke.get(S.texture).__webglTexture,ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(fe.__boundDepthTexture!==We){if(We!==null&&ke.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let Fe=ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?G=Fe[U][X]:G=Fe[U],H=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?G=ke.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[X]:G=Fe,xe.copy(S.viewport),we.copy(S.scissor),Ne=S.scissorTest}else xe.copy(Be).multiplyScalar(be).round(),we.copy(ct).multiplyScalar(be).round(),Ne=xt;if(X!==0&&(G=P),he.bindFramebuffer(B.FRAMEBUFFER,G)&&he.drawBuffers(S,G),he.viewport(xe),he.scissor(we),he.setScissorTest(Ne),H){let fe=ke.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,X)}else if(de){let fe=U;for(let Se=0;Se<S.textures.length;Se++){let Fe=ke.get(S.textures[Se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Se,Fe.__webglTexture,X,fe)}}else if(S!==null&&X!==0){let fe=ke.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,X)}q=-1};function fh(S){let U=ke.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=vt.textureFormatReadable(S.format),U.__typeReadable=vt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,X,G,H,de,Re,fe=0){if(!(S&&S.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se){let Fe=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,Se);try{let We=S.textures[fe],tt=We.format,Ie=We.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let je=fh(We);if(je.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&X>=0&&X<=S.height-H&&B.readPixels(U,X,G,H,ae.convert(tt),ae.convert(Ie),de)}finally{he.bindFramebuffer(B.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,G,H,de,Re,fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se)if(U>=0&&U<=S.width-G&&X>=0&&X<=S.height-H){let Fe=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,Se);let We=S.textures[fe],tt=We.format,Ie=We.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let je=fh(We);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,de.byteLength,B.STREAM_READ),B.readPixels(U,X,G,H,ae.convert(tt),ae.convert(Ie),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(B.READ_FRAMEBUFFER,Fe);let ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Au(B,ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,de),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Et),B.deleteSync(ft),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let G=Math.pow(2,-X),H=Math.floor(S.image.width*G),de=Math.floor(S.image.height*G),Re=U!==null?U.x:0,fe=U!==null?U.y:0;qe.setTexture2D(S,0),he.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Re,fe,H,de),he.unbindTexture()},this.copyTextureToTexture=function(S,U,X=null,G=null,H=0,de=0){let Re,fe,Se,Fe,We,tt,Ie,je,Et,ft=S.isCompressedTexture?S.mipmaps[de]:S.image;if(X!==null)Re=X.max.x-X.min.x,fe=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Fe=X.min.x,We=X.min.y,tt=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-H);Re=Math.floor(S.width*st),fe=Math.floor(S.height*st),S.isDataArrayTexture?Se=ft.depth:S.isData3DTexture?Se=Math.floor(ft.depth*st):Se=1,Fe=0,We=0,tt=0}G!==null?(Ie=G.x,je=G.y,Et=G.z):(Ie=0,je=0,Et=0);let ut=ae.convert(U.format),Zt=ae.convert(U.type),Ce;U.isData3DTexture?(qe.setTexture3D(U,0),Ce=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Ce=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Ce=B.TEXTURE_2D),he.activeTexture(B.TEXTURE0),he.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),he.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),he.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let ni=he.getParameter(B.UNPACK_ROW_LENGTH),ot=he.getParameter(B.UNPACK_IMAGE_HEIGHT),kn=he.getParameter(B.UNPACK_SKIP_PIXELS),Kt=he.getParameter(B.UNPACK_SKIP_ROWS),Zr=he.getParameter(B.UNPACK_SKIP_IMAGES);he.pixelStorei(B.UNPACK_ROW_LENGTH,ft.width),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft.height),he.pixelStorei(B.UNPACK_SKIP_PIXELS,Fe),he.pixelStorei(B.UNPACK_SKIP_ROWS,We),he.pixelStorei(B.UNPACK_SKIP_IMAGES,tt);let Mn=S.isDataArrayTexture||S.isData3DTexture,zn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let st=ke.get(S),Bt=ke.get(U),Ii=ke.get(st.__renderTarget),mt=ke.get(Bt.__renderTarget);he.bindFramebuffer(B.READ_FRAMEBUFFER,Ii.__webglFramebuffer),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Nt=0;Nt<Se;Nt++)Mn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(S).__webglTexture,H,tt+Nt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(U).__webglTexture,de,Et+Nt)),B.blitFramebuffer(Fe,We,Fe+Re,We+fe,Ie,je,Ie+Re,je+fe,B.DEPTH_BUFFER_BIT,B.NEAREST);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||ke.has(S)){let st=ke.get(S),Bt=ke.get(U);he.bindFramebuffer(B.READ_FRAMEBUFFER,F),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Ii=0;Ii<Se;Ii++)Mn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,st.__webglTexture,H,tt+Ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,st.__webglTexture,H),zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,de,Et+Ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,de),H!==0?B.blitFramebuffer(Fe,We,Fe+Re,We+fe,Ie,je,Ie+Re,je+fe,B.COLOR_BUFFER_BIT,B.NEAREST):zn?B.copyTexSubImage3D(Ce,de,Ie,je,Et+Ii,Fe,We,Re,fe):B.copyTexSubImage2D(Ce,de,Ie,je,Fe,We,Re,fe);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zn?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ce,de,Ie,je,Et,Re,fe,Se,ut,Zt,ft.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ce,de,Ie,je,Et,ft.width,ft.height,Se,ut,ft.data):B.texSubImage3D(Ce,de,Ie,je,Et,Re,fe,Se,ut,Zt,ft):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,de,Ie,je,Re,fe,ut,Zt,ft.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,de,Ie,je,ft.width,ft.height,ut,ft.data):B.texSubImage2D(B.TEXTURE_2D,de,Ie,je,Re,fe,ut,Zt,ft);he.pixelStorei(B.UNPACK_ROW_LENGTH,ni),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ot),he.pixelStorei(B.UNPACK_SKIP_PIXELS,kn),he.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),he.pixelStorei(B.UNPACK_SKIP_IMAGES,Zr),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ce),he.unbindTexture()},this.initRenderTarget=function(S){ke.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){W=0,V=0,j=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Os={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vx=new Kn(-1,1,1,-1,0,1),Gc=class extends It{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},Wx=new Gc,Bs=class{constructor(e){this._mesh=new at(Wx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ks=class extends Hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=is.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zr=class extends Hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Zo=class extends Hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ko=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ks(Os),this.copyPass.material.blending=_n,this.timer=new Mr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zr!==void 0&&(a instanceof zr?i=!0:a instanceof Zo&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jo=class extends Hi{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new re}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var dd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var zs=class s extends Hi{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(r,a,{type:qt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ut(r,a,{type:qt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ut(r,a,{type:qt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=dd;this.highPassUniforms=is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(Os.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:Os.vertexShader,fragmentShader:Os.fragmentShader,premultipliedAlpha:!0,blending:wr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new re,this._oldClearAlpha=1,this._basic=new Mt,this._fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Lt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};zs.BlurDirectionX=new Pe(1,0);zs.BlurDirectionY=new Pe(0,1);var fd={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Qo=class extends ks{constructor(){super(fd)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var Ve={radius:114,glideRadius:110,lake:{x:-42,z:36,r:17.2,waterY:-.85}},bt={crash:{x:0,z:22,r:15,h:.2},facility:{x:40,z:36,r:20,h:.8},ruins:{x:0,z:-54,r:19,h:.6},cavern:{x:68,z:4,r:15,h:.5},forest:{x:-45,z:-18,r:27,h:null}},ui=[{id:"crash",name:"Crash Landing Zone",x:0,z:22,r:24,temp:0,color:"#d98b4a",desc:"Wreckage of the ISV Ariadne. Emergency supplies are scattered across the sand."},{id:"forest",name:"Bioluminescent Forest",x:-45,z:-18,r:29,temp:-4,color:"#35d39a",desc:"Glowing flora pulse in slow waves. Rich in plants, berries and skittish grazers."},{id:"peaks",name:"Obsidian Peaks",x:44,z:-30,r:26,temp:-24,color:"#9aa2c8",desc:"Jagged black mountains. Copper, rare minerals and the territorial Thornback Warden."},{id:"lake",name:"Helix Lake",x:-42,z:36,r:24,temp:-8,color:"#3bb7e8",desc:"A glassy alien lake. Fresh water, cold air and slippery shores."},{id:"facility",name:"Helios Research Facility",x:40,z:36,r:22,temp:2,color:"#c4c9d6",desc:"The abandoned human lab. Terminals, parts and the logs of the lost expedition."},{id:"ruins",name:"Ancient Alien Ruins",x:0,z:-54,r:24,temp:10,color:"#b58cff",desc:"Monoliths older than any map. A resonance conduit and a dormant signal obelisk."},{id:"cavern",name:"Crystal Cavern",x:68,z:4,r:20,temp:-16,color:"#6f7bff",desc:"A dark crystal hollow. Voidglass, energy crystals and night creatures."}];function Gr(s,e){let t=ui[0],i=1e9;for(let n of ui){let r=Math.hypot(s-n.x,e-n.z)/n.r;r<i&&(i=r,t=n)}return t}var Oe={wreck:{x:0,z:27,scan:"wreck"},beacon:{x:5,z:18,scan:"beacon"},terminal_a:{x:39,z:35,scan:"lab_terminal"},terminal_b:{x:44.5,z:38.5,scan:"lab_terminal"},lab_core:{x:42,z:41,scan:"lab_terminal"},ruins_device:{x:0,z:-53,scan:"ruins_device"},signal_obelisk:{x:5,z:-58,scan:"signal_obelisk"},monolith_a:{x:-7,z:-58,scan:"ruins_monolith"},monolith_b:{x:8,z:-48,scan:"ruins_monolith"},monolith_c:{x:-9,z:-47,scan:"ruins_monolith"},echo_lab:{x:47.5,z:32.5,scan:"expedition_cache"},echo_cavern:{x:69,z:5.5,scan:"expedition_cache"},echo_ruins:{x:-10.5,z:-55.5,scan:"expedition_cache"}},Yt=[{id:"m01",title:"Survive the Crash",marker:{x:-6.5,z:16},desc:"The Ariadne is gone. Collect the three emergency supply crates scattered around the wreck.",objective:{type:"pickup",target:"emergency_supply",count:3,label:"Emergency supply crates recovered"},reward:{water:1,glow_berries:2},rewardText:"Water x1, Glow Berries x2"},{id:"m02",title:"Find Oxygen Supplies",marker:{x:6.5,z:26},desc:"Your suit tank is leaking. Search the forward wreck for two emergency oxygen canisters.",objective:{type:"pickup",target:"oxygen_canister",count:2,label:"Oxygen canisters collected"},reward:{medkit:1,copper_ore:1},rewardText:"Medical Kit x1, Copper Ore x1"},{id:"m03",title:"Collect Basic Resources",marker:{x:-14,z:6},desc:"Nothing gets built from sand. Gather six raw resources: iron, copper, crystals, plants or organic fiber.",objective:{type:"pickup",target:"raw_resource",count:6,label:"Raw resources gathered"},reward:{energy_cell:1},rewardText:"Energy Cell x1"},{id:"m04",title:"Build Your First Habitat",marker:{x:0,z:8},desc:"Set up a foothold. Open the Build menu, place a Habitat Module on open ground.",objective:{type:"build",target:"habitat",count:1,label:"Habitat Module constructed"},reward:{electronic_component:1,iron_ore:2},rewardText:"Electronic Component x1, Iron Ore x2"},{id:"m05",title:"Activate the Communication Beacon",marker:{x:5,z:18},desc:"The ship beacon still has power. Bring an Energy Cell to the beacon console beside the wreck and activate it.",objective:{type:"interact",target:"beacon",count:1,label:"Ship beacon activated"},reward:{rare_mineral:1,energy_crystal:1},rewardText:"Rare Mineral x1, Energy Crystal x1"},{id:"m06",title:"Investigate the Abandoned Laboratory",marker:{x:39,z:35},desc:"A human signal comes from Helios Station to the south-east. Craft a Repair Tool, then wake two lab terminals.",objective:{type:"interact",target:"lab_terminal",count:2,label:"Lab terminals restored"},reward:{rare_mineral:2,electronic_component:2},rewardText:"Rare Mineral x2, Electronic Component x2"},{id:"m07",title:"Scan the Unknown Creature",marker:{dynamic:"glimmer_stalker"},desc:"Something quiet and luminous watches you from the ruins. Find the Glimmer Stalker and scan it with your scanner (F).",objective:{type:"scan",target:"glimmer_stalker",count:1,label:"Glimmer Stalker scanned"},reward:{oxygen_canister:1,medkit:1},rewardText:"Oxygen Canister x1, Medical Kit x1"},{id:"m08",title:"Explore the Ancient Ruins",marker:{x:0,z:-53},desc:"The ruins lie to the north. Examine the resonance conduit at the centre of the monolith circle.",objective:{type:"interact",target:"ruins_device",count:1,label:"Resonance conduit examined"},reward:{rare_mineral:2,oxygen_canister:1},rewardText:"Rare Mineral x2, Oxygen Canister x1"},{id:"m09",title:"Discover the Mysterious Signal",marker:{x:5,z:-58},desc:"The conduit woke the obelisk. Touch the Signal Obelisk and trace the source of the transmission.",objective:{type:"interact",target:"signal_obelisk",count:1,label:"Signal source decoded"},reward:{suit_upgrade:1},rewardText:"Suit Upgrade x1"},{id:"m10",title:"Uncover the Lost Expedition",marker:{dynamic:"echo_log"},desc:"Three echo logs hold the fate of the first team: one at Helios Station, one in the Crystal Cavern, one in the ruins. Recover all three.",objective:{type:"interact",target:"echo_log",count:3,label:"Echo logs recovered"},reward:{medkit:2,oxygen_canister:2},rewardText:"Rescue signal decoded. Distress message prepared."}],Gs={grazer:{name:"Dewback Grazer",kind:"passive",scan:"grazer",health:45,damage:0,speed:3.2,runSpeed:6.2,detect:6.5,attackRange:0,size:1,body:6539168,accent:13172602,desc:"A gentle herd herbivore. It grazes on glow moss and bolts when startled."},warden:{name:"Thornback Warden",kind:"defensive",scan:"warden",health:80,damage:12,speed:2.4,runSpeed:5.4,detect:5.5,attackRange:3.2,size:1.25,body:9072474,accent:16757322,desc:"Armoured and territorial. It warns with a low rumble, then charges if you stay close."},sprinter:{name:"Sickle Sprinter",kind:"small_predator",scan:"sprinter",health:32,damage:8,speed:3.6,runSpeed:8.6,detect:14,attackRange:2.2,size:.75,body:11032025,accent:16735646,desc:"A pack hunter of the forest edge. Fast, fragile and relentless once it has your scent."},cragmaw:{name:"Cragmaw",kind:"large_predator",scan:"cragmaw",health:150,damage:22,speed:2.8,runSpeed:6.4,detect:16,attackRange:3.6,size:1.7,body:4936808,accent:16739133,desc:"Apex hunter of the Obsidian Peaks. Heavy steps, heavy jaws, short temper."},nightshade:{name:"Night Shade",kind:"night",scan:"nightshade",health:60,damage:14,speed:3.4,runSpeed:7.9,detect:10,attackRange:2.5,size:1.05,body:1844039,accent:8255999,desc:"A shadow that grows bold after dusk. Light and noise draw it closer."},glimmer_stalker:{name:"Glimmer Stalker",kind:"mysterious",scan:"glimmer_stalker",health:90,damage:0,speed:3,runSpeed:6.6,detect:11,attackRange:0,size:1.15,body:14209791,accent:8255999,desc:"A rare, curious species that follows travellers at a distance. Harmless unless cornered."}},pd=[{species:"grazer",x:-42,z:-12,r:11,count:3},{species:"grazer",x:-30,z:-28,r:10,count:2},{species:"warden",x:34,z:-20,r:9,count:2},{species:"warden",x:56,z:-30,r:8,count:1},{species:"sprinter",x:-38,z:-10,r:8,count:3},{species:"sprinter",x:14,z:-36,r:10,count:2},{species:"cragmaw",x:48,z:-40,r:8,count:1},{species:"cragmaw",x:72,z:8,r:8,count:1},{species:"nightshade",x:-6,z:-38,r:12,count:2},{species:"nightshade",x:60,z:16,r:9,count:2},{species:"glimmer_stalker",x:-2,z:-37,r:9,count:1}],sn={iron_ore:{name:"Ferro-Clast Deposit",cat:"Geology",text:"Oxidised iron cluster. Common near the crash site and rich in the Obsidian Peaks."},copper_ore:{name:"Cuprite Vein",cat:"Geology",text:"High-purity copper with traces of an unknown superconductor."},rare_mineral:{name:"Voidglass Shard",cat:"Geology",text:"Violet crystal that resonates at 42 Hz. Found in caverns and peaks."},energy_crystal:{name:"Resonance Crystal",cat:"Geology",text:"Stores charge without decay. The ruins appear to grow these crystals."},alien_plant:{name:"Lumen Frond",cat:"Biology",text:"Bioluminescent frond. Its sap speeds tissue repair in human subjects."},organic_material:{name:"Mycelial Fiber",cat:"Biology",text:"Tough glowing mycelium. Strong enough to seal a suit or a habitat."},glow_berries:{name:"Duskberry Cluster",cat:"Biology",text:"Edible violet berries. High sugar and water content. Safe for humans."},water_source:{name:"Helix Lake Water",cat:"Hydrology",text:"Alkaline but drinkable after suit filtration. Cold enough to chill a suit quickly."},oxygen_canister:{name:"Ariadne O2 Canister",cat:"Human Tech",text:"Emergency oxygen bottle from the ISV Ariadne. Standard suit fitting."},emergency_supply:{name:"Emergency Supply Crate",cat:"Human Tech",text:"Dropped from the Ariadne during entry. Contains water and a ration pack."},scavenge_parts:{name:"Scavenged Components",cat:"Human Tech",text:"Avionics and frame parts recovered from the wreck. Useful for crafting."},wreck:{name:"ISV Ariadne Wreckage",cat:"Human Tech",text:"Exploration vessel. Hull breach on atmospheric entry. The bridge is gone; the beacon survived."},beacon:{name:"Subspace Beacon",cat:"Human Tech",text:"Short-range distress transmitter. One energy cell can wake its carrier wave."},lab_terminal:{name:"Helios Lab Terminal",cat:"Human Tech",text:"Research terminal of the first expedition. Its memory is intact but the power bus is damaged."},ruins_monolith:{name:"Echo Monolith",cat:"Xeno-Archaeology",text:"Black stone carved with symbols that repeat every 11 seconds. Predates human arrival by millennia."},ruins_device:{name:"Resonance Conduit",cat:"Xeno-Archaeology",text:"A crystalline console that reacts to touch. It routes power toward the signal obelisk."},signal_obelisk:{name:"Signal Obelisk",cat:"Xeno-Archaeology",text:"The source of the signal that brought humanity here. It has been broadcasting the same message for a very long time."},expedition_cache:{name:"Echo Log Cache",cat:"Human Tech",text:"A sealed data cache from the lost Helios team. Its final entry is still readable."},grazer:{name:"Dewback Grazer",cat:"Biology",text:"Passive herbivore. Lives in small herds and communicates with soft throat pulses."},warden:{name:"Thornback Warden",cat:"Biology",text:"Armoured defender. Holds its ground and charges anything within five metres of its nest."},sprinter:{name:"Sickle Sprinter",cat:"Biology",text:"Pack predator. Hunts by speed and attrition; retreats when badly wounded."},cragmaw:{name:"Cragmaw",cat:"Biology",text:"Apex predator. Sights are rare; survivors report earthquakes before a strike."},nightshade:{name:"Night Shade",cat:"Biology",text:"Nocturnal stalker. Its aggression rises sharply after dark. Bright light disorients it."},glimmer_stalker:{name:"Glimmer Stalker",cat:"Biology",text:"Curious, non-hostile species. It mirrors the movement of travellers and seems to study them."}},md={echo_lab:{title:"Echo Log 01 - Helios Station",text:"Day 31. The signal is not a distress call. It is a map. Dr. Okafor says the obelisk is teaching us a route home. The storms are getting worse and the Cragmaws have started coming down from the peaks. If anyone finds this, take the conduit path north."},echo_cavern:{title:"Echo Log 02 - Crystal Cavern",text:"Day 36. We followed the resonance underground. The voidglass crystals remember our voices and play them back hours later. Okafor stayed behind to stabilise the conduit. I am going back for her."},echo_ruins:{title:"Echo Log 03 - Ancient Ruins",text:"Day 39. We reached the obelisk. It opened a channel to Earth for eleven seconds. Long enough to send coordinates. Long enough to know that someone else will come. If you are reading this, you are the rescue. Finish the message."}},gd="The obelisk answers. A carrier wave climbs into the alien sky, carrying three expedition logs and one new voice. On Earth, a receiver turns toward a small, bright star. You are no longer lost. You are found.";var di=(s,e,t)=>{let i=Math.max(0,Math.min(1,(t-s)/(e-s)));return i*i*(3-2*i)};function el(s,e,t,i,n,r){let a=Math.hypot(e-i.x,t-i.z);if(a>=r)return s;let o=1-di(n,r,a);return s*(1-o)+i.h*o}function De(s,e){let t=Math.sin(s*.045)*1.5+Math.cos(e*.05)*1.4+Math.sin((s+e)*.025)*2+Math.sin(s*.11+e*.07)*.5,i=Math.hypot(s-44,e+30);t+=16*Math.exp(-(i*i)/450),t+=5.5*Math.exp(-((s-52)**2+(e+36)**2)/72),t+=3.5*Math.exp(-((s-34)**2+(e+24)**2)/98);let n=Math.hypot(s+45,e+18);t+=1.15*Math.sin(s*.16)*Math.cos(e*.14)*Math.exp(-(n*n)/1152),t=el(t,s,e,bt.crash,10,16),t=el(t,s,e,bt.facility,16,22),t=el(t,s,e,bt.ruins,13,19),t=el(t,s,e,bt.cavern,10,15);let r=Math.hypot(s-Ve.lake.x,e-Ve.lake.z),a=1-di(5,18,r);return a>0&&(t=t*(1-a)+(-2.95+.12*Math.sin(s*.7)*Math.cos(e*.6))*a),t}function Hr(s,e){let t=Ve.lake;return Math.hypot(s-t.x,e-t.z)<t.r&&De(s,e)<t.waterY}function tl(s,e){let i=De(s+.8,e)-De(s-.8,e),n=De(s,e+.8)-De(s,e-.8);return Math.hypot(i,n)/(2*.8)}function xd(s){let i=new Jn(260,260,132,132);i.rotateX(-Math.PI/2);let n=i.attributes.position,r=new Float32Array(n.count*3),a=new re,o=new re("#255a4b"),l=new re("#3a6e52"),c=new re("#6e5742"),h=new re("#164b3d"),d=new re("#4d4c64"),u=new re("#8d91ad"),p=new re("#4b3e62"),m=new re("#3e4a57"),y=new re("#26304a"),g=new re("#39434a");for(let b=0;b<n.count;b++){let M=n.getX(b),A=n.getZ(b),w=De(M,A);n.setY(b,w);let x=.5+.5*Math.sin(M*.21+Math.sin(A*.13)*2.1)*Math.cos(A*.17+w*.3);a.copy(o).lerp(l,x*.7);let T=Math.hypot(M+45,A+18);a.lerp(h,(1-di(10,34,T))*.85);let C=Math.hypot(M,A-22);a.lerp(c,(1-di(9,23,C))*.9);let E=Math.hypot(M-Ve.lake.x,A-Ve.lake.z);a.lerp(g,(1-di(11,21,E))*.8),a.lerp(d,di(3.5,9,w)),a.lerp(u,di(9.5,16,w)*.9);let N=Math.hypot(M-40,A-36);a.lerp(m,(1-di(11,22,N))*.88);let D=Math.hypot(M,A+54);a.lerp(p,(1-di(9,21,D))*.9);let P=Math.hypot(M-68,A-4);a.lerp(y,(1-di(8,19,P))*.9),w<Ve.lake.waterY&&E<20&&a.lerp(new re("#123244"),.6),r[b*3]=a.r,r[b*3+1]=a.g,r[b*3+2]=a.b}i.setAttribute("color",new ri(r,3)),i.computeVertexNormals();let f=new ki({vertexColors:!0,roughness:.96,metalness:.02}),_=new at(i,f);return _.name="terrain",_.matrixAutoUpdate=!1,s.add(_),_}function _d(s){let e=Ve.lake,t=new mr(e.r+.5,48);t.rotateX(-Math.PI/2);let i=new gr({color:2795204,emissive:473676,roughness:.08,metalness:.05,transmission:.35,thickness:.6,transparent:!0,opacity:.78,depthWrite:!1,envMapIntensity:1.2}),n=new at(t,i);n.position.set(e.x,e.waterY,e.z),n.renderOrder=2,s.add(n);let r=new Oi(.12,2.2,5),a=new Mt({color:7337440,transparent:!0,opacity:.65}),o=new Ki(r,a,46),l=new nt,c=new oi,h=new O,d=0;for(let u=0;u<46;u++){let p=u/46*Math.PI*2,m=e.r+.9+.7*Math.sin(u*4.3),y=e.x+Math.cos(p)*m,g=e.z+Math.sin(p)*m,f=De(y,g)+.9;l.compose(new O(y,f,g),c.setFromEuler(new ci(.12*Math.sin(u),p,.1*Math.cos(u*2))),h.set(1,.8+u%3*.25,1)),o.setMatrixAt(d++,l)}return o.instanceMatrix.needsUpdate=!0,s.add(o),n}function yd(s){let e={topColor:{value:new re("#155a8c")},bottomColor:{value:new re("#e6aa72")}},t=new Lt({uniforms:e,side:Xt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 topColor; uniform vec3 bottomColor; varying vec3 vDir; void main(){ float h = normalize(vDir).y; float t = smoothstep(-0.12, 0.6, h); vec3 col = mix(bottomColor, topColor, t); gl_FragColor = vec4(col, 1.0); }"}),i=new at(new ei(520,32,16),t);i.renderOrder=-10,i.frustumCulled=!1,s.add(i);let n=new It,r=new Float32Array(720*3),a=1337,o=()=>(a=a*16807%2147483647,a/2147483647);for(let m=0;m<720;m++){let y=o()*Math.PI*2,g=.05+o()*.95,f=Math.sqrt(Math.max(0,1-g*g));r[m*3]=Math.cos(y)*f*480,r[m*3+1]=g*480,r[m*3+2]=Math.sin(y)*f*480}n.setAttribute("position",new ri(r,3));let l=new Yn({color:13625087,size:2.1,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),c=new ws(n,l);c.frustumCulled=!1,s.add(c);let h=new Mt({color:16773312,fog:!1}),d=new at(new ei(11,16,12),h);s.add(d);let u=new Mt({color:13623551,fog:!1,transparent:!0,opacity:.9}),p=new at(new ei(7,16,12),u);return s.add(p),{sky:i,stars:c,sun:d,moon:p,uniforms:e}}function vd(s,e=11){let t=new Ke,i=new xr({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),n=new ei(1,7,5),r=[],a=99,o=()=>(a=a*16807%2147483647,a/2147483647);for(let l=0;l<e;l++){let c=new Ke;for(let h=0;h<4;h++){let d=new at(n,i);d.position.set((h-1.5)*7+o()*3,o()*1.8,o()*4-2),d.scale.set(8+o()*6,1.4+o()*1.2,5+o()*4),c.add(d)}c.position.set((o()-.5)*320,54+o()*26,(o()-.5)*320),c.userData.speed=.7+o()*1.2,t.add(c),r.push(c)}return s.add(t),{group:t,clouds:r,mat:i}}function bd(s){let t=new Float32Array(1860),i=4242,n=()=>(i=i*16807%2147483647,i/2147483647);for(let l=0;l<620;l++)t[l*3]=(n()-.5)*44,t[l*3+1]=n()*24,t[l*3+2]=(n()-.5)*44;let r=new It;r.setAttribute("position",new ri(t,3));let a=new Yn({color:10478591,size:.16,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),o=new ws(r,a);return o.frustumCulled=!1,s.add(o),{points:o,material:a,COUNT:620,mode:"clear",arr:t}}function Sd(s){let e=new yr(11065599,3227965,1.2);s.add(e);let t=new br(16773590,2.6);t.position.set(50,80,30),s.add(t),s.add(t.target);let i=new Sr(3821168,.42);return s.add(i),{hemi:e,sun:t,ambient:i}}var il=["Resources","Food","Water","Medical","Tools","Equipment","Special"],ii={iron_ore:{name:"Iron Ore",cat:"Resources",icon:"Fe",desc:"Dense ferrous rock. The backbone of every habitat frame."},copper_ore:{name:"Copper Ore",cat:"Resources",icon:"Cu",desc:"Conductive ore used in wiring, cells and suit upgrades."},rare_mineral:{name:"Rare Mineral",cat:"Resources",icon:"Rm",desc:"A violet voidglass shard. It hums when a scanner is near."},energy_crystal:{name:"Energy Crystal",cat:"Resources",icon:"Ec",desc:"Luminescent crystal that stores a steady charge."},alien_plant:{name:"Alien Plant",cat:"Resources",icon:"Pl",desc:"Soft bioluminescent frond with medicinal sap."},organic_material:{name:"Organic Material",cat:"Resources",icon:"Or",desc:"Tough mycelial fiber. Useful for seals and insulation."},electronic_component:{name:"Electronic Component",cat:"Resources",icon:"Ec",desc:"Salvaged circuits, sensors and wiring from wreckage or old labs. Essential for advanced crafting."},glow_berries:{name:"Glow Berries",cat:"Food",icon:"Gb",desc:"Sweet violet berries. Restores a little food and water.",use:{food:18,water:4}},ration_pack:{name:"Ration Pack",cat:"Food",icon:"Rp",desc:"Compact survivor ration. Restores a large amount of food.",use:{food:42}},water:{name:"Water",cat:"Water",icon:"H2O",desc:"Filtered alien lake water. Safe to drink.",use:{water:38}},medkit:{name:"Medical Kit",cat:"Medical",icon:"+",desc:"Auto-injector pack. Restores 50 health.",use:{health:50}},oxygen_canister:{name:"Oxygen Canister",cat:"Medical",icon:"O2",desc:"Emergency oxygen supply. Restores 55 oxygen.",use:{oxygen:55}},repair_tool:{name:"Repair Tool",cat:"Tools",icon:"Rt",desc:"Laser driver for damaged panels. Needed to wake old terminals."},flashlight:{name:"Flashlight",cat:"Tools",icon:"Fl",desc:"High-power suit lamp. Use it to switch the beam on or off."},scanner:{name:"Scanner",cat:"Tools",icon:"Sc",desc:"Standard issue research scanner. Reads local objects and life forms."},habitat_panel:{name:"Habitat Panel",cat:"Equipment",icon:"Hp",desc:"Sealed wall panel. Required for habitats, labs and storage."},storage_kit:{name:"Storage Kit",cat:"Equipment",icon:"Sk",desc:"Flat-pack container frame for a base storage unit."},thermal_lining:{name:"Thermal Lining",cat:"Equipment",icon:"Tl",desc:"Passive upgrade. Adds 12 points of cold resistance."},suit_upgrade:{name:"Suit Upgrade",cat:"Equipment",icon:"Ae",desc:"Passive upgrade. Cuts oxygen use and hazard damage."},scanner_upgrade:{name:"Scanner Upgrade",cat:"Equipment",icon:"Su",desc:"Passive upgrade. Increases scan range and drone recharge."},energy_cell:{name:"Energy Cell",cat:"Special",icon:"En",desc:"Charged power cell. Runs tools, generators and the ship beacon."},expedition_log:{name:"Expedition Log",cat:"Special",icon:"Log",desc:"Recovered echo log. Open it to read the final entry of the Helios expedition."}},Hc=["iron_ore","copper_ore","rare_mineral","energy_crystal","alien_plant","organic_material"];var bn=[{id:"repair_tool",result:"repair_tool",qty:1,time:1.2,unique:!0,mats:{iron_ore:2,organic_material:1}},{id:"flashlight",result:"flashlight",qty:1,time:1.2,unique:!0,mats:{iron_ore:1,copper_ore:1,energy_cell:1}},{id:"medkit",result:"medkit",qty:1,time:1.4,mats:{alien_plant:2,organic_material:1}},{id:"oxygen_canister",result:"oxygen_canister",qty:1,time:1.4,mats:{water:1,copper_ore:1}},{id:"energy_cell",result:"energy_cell",qty:1,time:1.5,mats:{energy_crystal:1,copper_ore:1,iron_ore:1}},{id:"scanner_upgrade",result:"scanner_upgrade",qty:1,time:2,unique:!0,mats:{rare_mineral:1,electronic_component:1,energy_cell:1}},{id:"habitat_panel",result:"habitat_panel",qty:1,time:1.5,mats:{iron_ore:2,organic_material:2}},{id:"storage_kit",result:"storage_kit",qty:1,time:1.2,mats:{iron_ore:2,organic_material:1,electronic_component:1}},{id:"thermal_lining",result:"thermal_lining",qty:1,time:1.8,unique:!0,mats:{organic_material:2,rare_mineral:1}},{id:"suit_upgrade",result:"suit_upgrade",qty:1,time:2.2,unique:!0,mats:{rare_mineral:1,energy_crystal:1,electronic_component:1}},{id:"ration_pack",result:"ration_pack",qty:1,time:1,mats:{glow_berries:2,organic_material:1}}];bn[1].mats={iron_ore:1,copper_ore:1,energy_cell:1};var kt={habitat:{name:"Habitat Module",icon:"HAB",radius:2.5,cost:{habitat_panel:1,iron_ore:2,copper_ore:1},desc:"Pressurised shelter. Slowly restores oxygen when you stand inside."},storage:{name:"Storage Container",icon:"BOX",radius:1.6,cost:{storage_kit:1,iron_ore:1},desc:"Base locker linked to your suit inventory."},oxygen_generator:{name:"Oxygen Generator",icon:"O2G",radius:1.8,cost:{iron_ore:2,electronic_component:1,energy_cell:1},desc:"Refills oxygen when you are within 5 m."},energy_generator:{name:"Energy Generator",icon:"PWR",radius:1.8,cost:{copper_ore:2,energy_crystal:1,iron_ore:1},desc:"Recharges suit energy within 5 m and warms the air."},crafting_station:{name:"Crafting Station",icon:"CRF",radius:1.7,cost:{iron_ore:2,organic_material:1,electronic_component:1},desc:"Open it to craft items."},research_station:{name:"Research Station",icon:"LAB",radius:2,cost:{habitat_panel:1,copper_ore:1,energy_crystal:1,electronic_component:1},desc:"Open it to review your research database."},light:{name:"Lighting System",icon:"LUX",radius:.8,cost:{energy_crystal:1,iron_ore:1},desc:"A warm lamp for the dark hours."},equipment_station:{name:"Equipment Station",icon:"EQP",radius:1.8,cost:{iron_ore:2,copper_ore:1,energy_cell:1},desc:"Suit service dock. Restores vitals, then recharges for 45 seconds."}},Md=["habitat","storage","oxygen_generator","energy_generator","crafting_station","research_station","light","equipment_station"],Fn=[{id:"maya",name:"Cmdr. Maya Chen",role:"Expedition Commander",suit:3111896,accent:16757575,perk:{oxygenSave:.12},perkLabel:"-12% oxygen use",desc:"Calm under pressure. Her suit recycles air with high efficiency."},{id:"idris",name:"Dr. Idris Vale",role:"Xenobiologist",suit:2333816,accent:12058458,perk:{coldResist:12},perkLabel:"+12 cold resistance",desc:"Used to field work in hostile climates. Insulated suit lining."},{id:"rhea",name:"Eng. Rhea Solis",role:"Field Engineer",suit:14182447,accent:8382463,perk:{energyRegen:.2},perkLabel:"+20% energy recovery",desc:"Keeps moving. Her kinetic harness returns energy faster."},{id:"kito",name:"Scout Kito Aran",role:"Pathfinder",suit:8015830,accent:16769126,perk:{speed:.08},perkLabel:"+8% movement speed",desc:"Fast on rough ground. Built for long-range recon."}],rn={explore:{label:"Explorer",drain:.75,damage:.7,desc:"Gentle survival pressure. Focus on the story."},survival:{label:"Survivor",drain:1,damage:1,desc:"The intended balance of danger and discovery."},hardcore:{label:"Hardcore",drain:1.3,damage:1.35,desc:"Harsh drains and stronger creatures."}};var Xx={iron_ore:"Iron Ore Deposit",copper_ore:"Copper Vein",rare_mineral:"Rare Mineral Cluster",energy_crystal:"Energy Crystal",alien_plant:"Alien Plant",organic_material:"Organic Fiber",glow_berries:"Glow Berry Bush",scavenge_parts:"Wreck Components",emergency_supply:"Emergency Supply Crate",oxygen_canister:"Oxygen Canister",water_source:"Fresh Water",echo_log:"Echo Log Cache"},qx={iron_ore:{iron_ore:1},copper_ore:{copper_ore:1},rare_mineral:{rare_mineral:1},energy_crystal:{energy_crystal:1},alien_plant:{alien_plant:1},organic_material:{organic_material:1},glow_berries:{glow_berries:2},scavenge_parts:{electronic_component:1,iron_ore:1},emergency_supply:{water:1,ration_pack:1},oxygen_canister:{oxygen_canister:1},water_source:{water:1}},se=(s,e,t,i,n={})=>({id:s,kind:e,x:t,z:i,label:n.label||Xx[e]||e,scanKey:n.scanKey||e,yield:n.yield||qx[e]||{},objective:n.objective||(Hc.includes(e)?"raw_resource":e),raw:Hc.includes(e)||!!n.raw,reusable:!!n.reusable,radius:n.radius||2.7}),Vc=[se("supply_1","emergency_supply",-6.5,16),se("supply_2","emergency_supply",6.2,14.8),se("supply_3","emergency_supply",-4.2,22.5),se("o2_1","oxygen_canister",6.5,26),se("o2_2","oxygen_canister",-7,26.5),se("parts_1","scavenge_parts",9.2,21.5,{raw:!0}),se("parts_2","scavenge_parts",-10.2,19.5,{raw:!0}),se("parts_3","scavenge_parts",2.5,32.5,{raw:!0}),se("crash_iron_1","iron_ore",-14,6),se("crash_iron_2","iron_ore",12,4),se("crash_iron_3","iron_ore",-19,-3),se("crash_iron_4","iron_ore",16,11),se("crash_iron_5","iron_ore",-7.5,.5),se("crash_iron_6","iron_ore",23.5,8.5),se("crash_copper_1","copper_ore",22,-7),se("crash_iron_7","iron_ore",-22,12),se("crash_org_1","organic_material",-17,1),se("crash_org_2","organic_material",-24,-9),se("crash_org_3","organic_material",-8,-13),se("crash_crystal_1","energy_crystal",19,16),se("crash_plant_1","alien_plant",-15,-6),se("for_plant_1","alien_plant",-36,-9),se("for_plant_2","alien_plant",-44,-17),se("for_plant_3","alien_plant",-52,-10),se("for_plant_4","alien_plant",-55,-25),se("for_plant_5","alien_plant",-38,-28),se("for_plant_6","alien_plant",-47,-33),se("for_berry_1","glow_berries",-33,-14),se("for_berry_2","glow_berries",-41,-26),se("for_berry_3","glow_berries",-50,-19),se("for_berry_4","glow_berries",-57,-17),se("for_berry_5","glow_berries",-43,-5),se("for_org_1","organic_material",-40,-11),se("for_org_2","organic_material",-48,-24),se("for_org_3","organic_material",-53,-31),se("for_org_4","organic_material",-31,-22),se("for_crystal_1","energy_crystal",-55,-25),se("for_crystal_2","energy_crystal",-38,-31),se("for_crystal_3","energy_crystal",-60,-8),se("for_iron_1","iron_ore",-30,-10),se("for_copper_1","copper_ore",-34,-32),se("lake_water_1","water_source",-25.8,36,{reusable:!0}),se("lake_water_2","water_source",-42,52.3,{reusable:!0}),se("lake_water_3","water_source",-58.2,36,{reusable:!0}),se("lake_water_4","water_source",-42,19.8,{reusable:!0}),se("lake_water_5","water_source",-52.5,24.5,{reusable:!0}),se("lake_plant_1","alien_plant",-29,48),se("lake_plant_2","alien_plant",-53,47),se("lake_org_1","organic_material",-30,22),se("lake_org_2","organic_material",-56,29),se("lake_iron_1","iron_ore",-27,44),se("peak_copper_1","copper_ore",36,-21),se("peak_copper_2","copper_ore",50,-19),se("peak_copper_3","copper_ore",56,-34),se("peak_copper_4","copper_ore",34,-35),se("peak_copper_5","copper_ore",45,-46),se("peak_copper_6","copper_ore",61,-27),se("peak_rare_1","rare_mineral",46,-27),se("peak_rare_2","rare_mineral",38,-40),se("peak_rare_3","rare_mineral",53,-16),se("peak_rare_4","rare_mineral",63,-38),se("peak_iron_1","iron_ore",31,-27),se("peak_iron_2","iron_ore",54,-44),se("peak_crystal_1","energy_crystal",43,-37),se("peak_crystal_2","energy_crystal",59,-21),se("fac_parts_1","scavenge_parts",33,30.5,{raw:!0}),se("fac_parts_2","scavenge_parts",44,28.5,{raw:!0}),se("fac_parts_3","scavenge_parts",54,40,{raw:!0}),se("fac_parts_4","scavenge_parts",29,42,{raw:!0}),se("fac_o2_1","oxygen_canister",49,46),se("fac_crystal_1","energy_crystal",57,35),se("fac_crystal_2","energy_crystal",35,47),se("fac_copper_1","copper_ore",28,34),se("fac_iron_1","iron_ore",56,47),se("ruin_crystal_1","energy_crystal",-5,-46),se("ruin_crystal_2","energy_crystal",6,-49),se("ruin_crystal_3","energy_crystal",-8,-64),se("ruin_crystal_4","energy_crystal",12,-59),se("ruin_rare_1","rare_mineral",10,-65),se("ruin_rare_2","rare_mineral",-13,-48),se("cav_rare_1","rare_mineral",63,-2),se("cav_rare_2","rare_mineral",74,7),se("cav_rare_3","rare_mineral",70,-4),se("cav_rare_4","rare_mineral",62,8),se("cav_rare_5","rare_mineral",76,0),se("cav_copper_1","copper_ore",68,13),se("cav_copper_2","copper_ore",58,6),se("cav_copper_3","copper_ore",75,12),se("cav_crystal_1","energy_crystal",65,9),se("cav_crystal_2","energy_crystal",73,-1),se("cav_crystal_3","energy_crystal",66,-6),se("cav_iron_1","iron_ore",59,-2),se("cav_iron_2","iron_ore",77,5)],tS={x:Ve.lake.x,z:Ve.lake.z};var ne={box:new Ei(1,1,1),octa:new gn(1,0),dodeca:new mn(1,0),ico:new Bi(1,0),cyl:new gi(1,1,1,8),cone:new Oi(1,1,6),sphere:new ei(1,9,7),torus:new Ai(1,.14,6,20),tetra:new Zn(1,0)},Wc=new Map;function pe(s,e=0,t=0,i={}){let n=`${s}-${e}-${t}-${i.metal||0}-${i.opacity||1}`;if(Wc.has(n))return Wc.get(n);let r=new ki({color:s,emissive:e,emissiveIntensity:t,roughness:.78,metalness:i.metal??.12,flatShading:!0});return i.opacity!==void 0&&(r.transparent=!0,r.opacity=i.opacity),Wc.set(n,r),r}var Xc=new Map;function zt(s){return Xc.has(s)||Xc.set(s,new Mt({color:s,toneMapped:!1})),Xc.get(s)}function I(s,e,t,i=[0,0,0],n=1,r=[0,0,0]){let a=new at(e,t);return a.position.set(i[0],i[1],i[2]),Array.isArray(n)?a.scale.set(n[0],n[1],n[2]):a.scale.setScalar(n),a.rotation.set(r[0],r[1],r[2]),s.add(a),a}function Td(s){let e=new Ke,t=new Ke;switch(e.add(t),e.userData.spin=t,s){case"emergency_supply":I(e,ne.box,pe(14256701,5909512,.5,{metal:.3}),[0,.42,0],[1.25,.8,.9]),I(e,ne.box,pe(2764856),[0,.86,0],[1.32,.12,.96]),I(e,ne.box,zt(16765286),[0,.5,.46],[.62,.16,.04]),I(e,ne.cyl,pe(1798097,932469,.7),[-.38,.3,0],[.17,.6,.17],[0,0,.3]),I(e,ne.cyl,pe(1798097,932469,.7),[.38,.3,0],[.17,.6,.17],[0,0,-.3]);break;case"oxygen_canister":I(e,ne.cyl,pe(7330047,1933224,.9,{metal:.4}),[0,.85,0],[.34,1.45,.34]),I(e,ne.cyl,pe(15267839),[0,.85,0],[.355,.22,.355]),I(e,ne.cyl,pe(2765888),[0,1.67,0],[.16,.24,.16]),I(e,ne.box,zt(10482943),[0,1.85,0],[.5,.08,.14]);break;case"iron_ore":I(e,ne.dodeca,pe(9071192,3808786,.25,{metal:.35}),[0,.42,0],[.62,.5,.56],[.3,.5,.1]),I(e,ne.dodeca,pe(7296071,3020302,.2,{metal:.35}),[.48,.26,.22],[.4,.34,.4],[.8,.2,.5]),I(e,ne.dodeca,pe(10910815,4859928,.25,{metal:.4}),[-.42,.22,-.18],[.34,.3,.36],[.1,.9,.2]),I(e,ne.dodeca,zt(16758891),[.1,.74,.1],[.12,.1,.12]);break;case"copper_ore":I(e,ne.dodeca,pe(11820860,4856328,.35,{metal:.45}),[0,.4,0],[.56,.46,.52],[.2,.2,.4]),I(e,ne.dodeca,pe(4033130,932650,.3),[.4,.25,.25],[.36,.3,.36],[.5,.6,.2]),I(e,ne.octa,zt(16752474),[0,.76,0],[.2,.3,.2]);break;case"rare_mineral":I(e,ne.octa,pe(9399295,5909462,1.5),[0,.85,0],[.36,.95,.36],[0,.4,.18]),I(e,ne.octa,pe(13019391,9067775,1.8),[.36,.45,.18],[.24,.6,.24],[.2,.2,-.35]),I(e,ne.octa,pe(8018152,4858552,1.4),[-.34,.35,-.1],[.2,.5,.2],[-.2,.7,.3]),I(e,ne.dodeca,pe(3814736),[0,.12,0],[.56,.2,.5]);break;case"energy_crystal":I(e,ne.octa,pe(5629695,1877718,1.7),[0,.95,0],[.34,1.05,.34],[.06,.2,.14]),I(e,ne.octa,pe(9433343,3917546,1.8),[-.34,.5,.12],[.22,.62,.22],[.25,.4,.4]),I(e,ne.octa,pe(4574696,1413308,1.5),[.34,.42,-.14],[.2,.52,.2],[-.3,.3,-.4]),I(e,ne.dodeca,pe(2899794,665656,.3),[0,.14,0],[.55,.22,.5]);break;case"alien_plant":I(e,ne.cyl,pe(3120252,871484,.5),[0,.42,0],[.055,.84,.055]),I(e,ne.cone,pe(5234864,2076294,.9),[0,.98,0],[.46,.32,.46],[Math.PI,0,0]),I(e,ne.sphere,zt(12255210),[0,1.2,0],[.16,.2,.16]),I(e,ne.cone,pe(8088831,4864726,.9),[.3,.55,.1],[.28,.2,.3],[Math.PI,0,.5]);break;case"organic_material":I(e,ne.cyl,pe(8378024,2063194,.7),[0,.22,0],[.36,.44,.36]),I(e,ne.sphere,pe(10286534,3585411,.9),[0,.5,0],[.46,.22,.46]),I(e,ne.sphere,pe(7529909,2266731,.8),[.44,.22,.12],[.26,.16,.26]),I(e,ne.sphere,pe(6410144,1932889,.8),[-.36,.18,-.26],[.22,.14,.22]);break;case"glow_berries":I(e,ne.sphere,pe(1924172,668458,.5),[0,.45,0],[.55,.42,.55]);for(let[i,n,r]of[[.32,.62,.28],[-.28,.7,.16],[.05,.78,-.26],[-.2,.42,-.38],[.38,.36,-.2]])I(e,ne.sphere,zt(14257151),[i,n,r],.12);break;case"scavenge_parts":I(e,ne.box,pe(9344934,1713712,.15,{metal:.6}),[0,.28,0],[.9,.22,.64],[.1,.3,.3]),I(e,ne.cyl,pe(12749390,4860432,.4,{metal:.6}),[.22,.5,.08],[.22,.36,.22],[.4,0,.4]),I(e,ne.box,pe(3291976),[-.26,.5,-.1],[.42,.1,.42],[.4,.6,.2]),I(e,ne.sphere,zt(16757844),[-.24,.58,-.08],.07);break;case"water_source":I(t,ne.torus,zt(7334399),[0,.08,0],[.62,.62,.62],[Math.PI/2,0,0]),I(e,ne.torus,zt(12121855),[0,.05,0],[.36,.36,.36],[Math.PI/2,0,0]),I(e,ne.sphere,zt(9434111),[.2,.28,.1],[.08,.14,.08]),I(e,ne.sphere,zt(9434111),[-.16,.4,-.12],[.06,.1,.06]);break;default:I(e,ne.octa,zt(16777215),[0,.5,0],.45)}return e}var wd=new Mt({color:5501605,transparent:!0,opacity:.55,depthWrite:!1}),Yx=new Mt({color:16732013,transparent:!0,opacity:.55,depthWrite:!1});function qc(s,e=!1){let t=new Ke,i=pe(9082278,1318954,.15,{metal:.55}),n=pe(3423820,791323,.2,{metal:.45}),r=pe(14279663,1714744,.25,{metal:.2}),a=pe(5891839,1743560,1.6,{metal:.2}),o=pe(16757844,12081680,1.6),l=pe(7467688,1942366,1.3);switch(s){case"habitat":I(t,ne.cyl,n,[0,.22,0],[2.45,.44,2.45]),I(t,ne.sphere,r,[0,.42,0],[2.2,1.9,2.2]),I(t,ne.torus,i,[0,.55,0],[2.14,2.14,2.14],[Math.PI/2,0,0]),I(t,ne.box,n,[0,.95,2.02],[.95,1.5,.35],[-.12,0,0]),I(t,ne.box,a,[0,1.18,2.21],[.62,.55,.06]),I(t,ne.cyl,i,[1.35,1.65,-.7],[.16,1.5,.16]),I(t,ne.sphere,o,[1.35,2.5,-.7],.16);for(let c of[-2.1,-.9,.9,2.1])I(t,ne.box,a,[Math.sin(c)*1.75,1.25,Math.cos(c)*1.75],[.5,.24,.08],[0,c,0]);break;case"storage":I(t,ne.box,n,[0,.16,0],[2,.32,1.6]),I(t,ne.box,pe(4943238,862780,.25,{metal:.4}),[0,.92,0],[1.85,1.25,1.42]),I(t,ne.box,r,[0,1.58,0],[1.95,.12,1.52]),I(t,ne.box,a,[0,1.05,.72],[.95,.14,.04]),I(t,ne.box,pe(16757844,9059848,.7),[0,.72,.72],[.4,.26,.05]);break;case"oxygen_generator":I(t,ne.cyl,n,[0,.16,0],[1.55,.32,1.55]),I(t,ne.cyl,pe(6540776,1134699,.6,{metal:.35}),[-.48,1.25,0],[.48,1.85,.48]),I(t,ne.cyl,pe(6540776,1134699,.6,{metal:.35}),[.48,1.25,0],[.48,1.85,.48]),I(t,ne.sphere,r,[-.48,2.2,0],[.48,.3,.48]),I(t,ne.sphere,r,[.48,2.2,0],[.48,.3,.48]),I(t,ne.torus,a,[0,1.35,0],[.82,.82,.82],[Math.PI/2,0,0]),I(t,ne.box,zt(12187647),[0,2.65,0],[.7,.1,.22]);break;case"energy_generator":I(t,ne.box,n,[0,.2,0],[2,.4,1.8]),I(t,ne.box,pe(12749390,4860432,.35,{metal:.55}),[-.55,1.05,0],[.8,1.3,1.3]),I(t,ne.cyl,i,[.55,1.3,0],[.5,1.8,.5]),I(t,ne.torus,o,[.55,1.6,0],[.62,.62,.62],[Math.PI/2,0,0]),I(t,ne.torus,o,[.55,2.15,0],[.42,.42,.42],[Math.PI/2,0,0]),I(t,ne.sphere,zt(16765562),[.55,2.55,0],.17);break;case"crafting_station":I(t,ne.box,n,[0,.2,0],[2,.4,1.3]),I(t,ne.box,i,[0,.95,0],[1.9,.16,1.15]),I(t,ne.box,pe(3951708),[0,1.45,-.38],[1.8,.9,.18]),I(t,ne.box,a,[0,1.55,-.28],[1.05,.34,.04]),I(t,ne.cyl,o,[-.55,1.35,.2],[.1,.7,.1],[.4,0,.2]),I(t,ne.box,r,[.35,1.1,.25],[.55,.14,.36],[.1,.4,.05]),I(t,ne.box,zt(16762475),[.35,1.42,.22],[.2,.08,.2]);break;case"research_station":I(t,ne.cyl,n,[0,.18,0],[1.85,.36,1.85]),I(t,ne.box,pe(14673906,1714744,.2,{metal:.3}),[0,.85,0],[1.7,1,1.15]),I(t,ne.box,pe(1855352,816824,1.2),[0,1.08,.6],[1.15,.5,.06],[-.3,0,0]),I(t,ne.cyl,i,[-.55,2.2,-.2],[.1,2.2,.1]),I(t,ne.sphere,r,[-.55,3.25,-.2],[.9,.24,.9],[.5,0,.3]),I(t,ne.sphere,zt(10482943),[-.55,3.38,-.16],.16);break;case"light":I(t,ne.cyl,n,[0,.15,0],[.65,.3,.65]),I(t,ne.cyl,i,[0,1.65,0],[.12,3,.12]),I(t,ne.box,n,[0,3.2,0],[.9,.2,.55]),I(t,ne.box,zt(16771238),[0,3.08,0],[.7,.08,.4]);break;case"equipment_station":I(t,ne.cyl,n,[0,.18,0],[1.8,.36,1.8]),I(t,ne.box,i,[0,1.45,-.55],[1.7,2.3,.3]),I(t,ne.box,pe(2503487),[0,1.1,.05],[1.05,.14,.95],[.08,0,0]),I(t,ne.box,l,[0,1.65,-.36],[1,.4,.05]),I(t,ne.cyl,o,[-.55,1.85,-.38],[.12,.6,.12],[0,0,.25]),I(t,ne.cyl,a,[.55,1.85,-.38],[.12,.6,.12],[0,0,-.25]),I(t,ne.sphere,zt(12124111),[0,2.15,.05],.22);break;default:I(t,ne.box,i,[0,.5,0],[1,1,1])}return e&&(t.traverse(c=>{c.isMesh&&(c.material=wd,c.renderOrder=5)}),t.userData.isGhost=!0),t}function Ed(s,e){s.traverse(t=>{t.isMesh&&(t.material=e?wd:Yx)})}var Me={box:new Ei(1,1,1),cyl:new gi(1,1,1,10),cone:new Oi(1,1,8),dodeca:new mn(1,0),octa:new gn(1,0),sphere:new ei(1,10,8),torus:new Ai(1,.12,6,22),ico:new Bi(1,1),tetra:new Zn(1,0)},$t=s=>new Mt({color:s,toneMapped:!1});function $x(s){let e=s;return()=>(e=e*16807%2147483647,e/2147483647)}function Yc(){let s=new Ke;return I(s,Me.box,pe(2765888,927284,.4,{metal:.4}),[0,.22,0],[.62,.44,.46],[.8,.3,0]),I(s,Me.box,$t(16762967),[.06,.46,.02],[.36,.06,.26],[.8,.3,0]),I(s,Me.torus,$t(16765562),[-.3,.55,-.1],[.2,.2,.2],[Math.PI/2,0,0]),s}function Ad(s){let{scene:e}=s,t=$x(2027);{let i=Oe.wreck.x,n=Oe.wreck.z,r=De(i,n),a=new Ke;a.position.set(i,r,n),a.rotation.y=.55;let o=pe(5397095,1054752,.12,{metal:.62}),l=pe(2962494,527378,.15,{metal:.55}),c=pe(1776930,2363400,.35,{metal:.3}),h=pe(13924914,5907976,.5,{metal:.3});I(a,Me.cyl,o,[0,1.7,0],[2.25,5.4,2.25],[0,0,Math.PI/2]),I(a,Me.cone,o,[6.8,1.55,0],[2.25,3,2.25],[0,0,-Math.PI/2]),I(a,Me.cyl,c,[-5.8,1.35,.4],[2.05,1.6,2.05],[0,0,Math.PI/2+.08]),I(a,Me.cyl,pe(14279404,1713712,.2,{metal:.3}),[1.6,1.7,0],[2.29,.55,2.29],[0,0,Math.PI/2]),I(a,Me.cyl,h,[-2.5,1.7,0],[2.28,.38,2.28],[0,0,Math.PI/2]),I(a,Me.box,l,[.5,1,-4.3],[4.4,.26,5.4],[.12,.05,.38]),I(a,Me.box,o,[-2,1.25,3.2],[3.2,.22,3.4],[-.2,.2,-.5]),I(a,Me.cyl,l,[-2.4,1.25,-3.1],[.95,2,.95],[0,0,Math.PI/2]),I(a,Me.cyl,c,[-3.9,1.25,-3.1],[.62,.5,.62],[0,0,Math.PI/2]),I(a,Me.box,$t(16742981),[2.2,2.8,1.45],[.9,.18,.06],[0,0,0]),I(a,Me.box,$t(6482175),[-.4,2.35,2.02],[.7,.32,.06],[.15,0,0]),I(a,Me.cyl,l,[3,.65,1.6],[.18,1.4,.18],[.4,0,.5]),I(a,Me.cyl,l,[-1.5,.65,1.8],[.18,1.4,.18],[-.4,0,.2]),e.add(a);for(let _ of[-4.4,0,4.4])s.addObstacle(i+Math.cos(.55)*_,n-Math.sin(.55)*_,2.35);let d=[[-10,29,3.2],[11,31,2.4],[-13,22,2],[13,19,2.6],[0,37,3.8],[-17,32,1.8],[17,27,2.2],[8,8,1.6],[-11,8,1.9]];for(let _=0;_<d.length;_++){let[b,M,A]=d[_],w=De(b,M),x=new at(_%2?Me.box:Me.tetra,_%3===0?c:l);x.position.set(b,w+.25+A*.05,M),x.scale.set(A,.22+t()*.3,A*(.5+t()*.5)),x.rotation.set(t()*.8,t()*3,t()*.7),e.add(x)}let u=new Ke,p=Oe.beacon.x,m=Oe.beacon.z,y=De(p,m);u.position.set(p,y,m),u.rotation.y=-.25,I(u,Me.box,l,[0,.5,0],[1.7,1,1.2]),I(u,Me.box,o,[0,1.15,0],[1.85,.22,1.3]),I(u,Me.box,pe(2372159),[0,1.62,-.2],[1.5,.95,.28],[-.35,0,0]);let g=I(u,Me.box,$t(6285567),[0,1.66,-.02],[1.08,.5,.04],[-.35,0,0]);I(u,Me.cyl,o,[-.7,2.65,-.4],[.07,3.2,.07]);let f=I(u,Me.sphere,$t(16757844),[-.7,4.3,-.4],.16);I(u,Me.torus,pe(11820860,3807752,.3,{metal:.6}),[-.7,3,-.4],[.34,.34,.34],[Math.PI/2,0,0]),e.add(u),s.addObstacle(p,m,1.15),s.addInteractable({id:"beacon",kind:"beacon",label:"Activate Ship Beacon",x:p,z:m,radius:3.2,scanKey:"beacon",beaconScreen:g,beaconTip:f}),s.addScanTarget({key:"wreck",x:i,z:n,y:r+2.5,radius:8.5,label:"ISV Ariadne Wreckage"})}{let r=De(42,42.5),a=pe(7832207,1318954,.14,{metal:.55}),o=pe(2634045,593428,.2,{metal:.45}),l=pe(13029596,1582126,.2,{metal:.3}),c=pe(6285567,1542320,1.6),h=pe(16757844,11818508,1.5),d=new Ke;d.position.set(42,r,42.5),I(d,Me.box,o,[0,.2,0],[12.2,.4,8.2]),I(d,Me.box,a,[0,2.6,0],[11.2,4.6,7]),I(d,Me.box,l,[0,5.05,0],[12,.4,7.8]),I(d,Me.box,pe(1798097,801392,.25,{metal:.35}),[0,1.2,3.54],[2,2.4,.16]),I(d,Me.box,c,[0,2.85,3.58],[2.2,.18,.08]);for(let m of[-4,-2.5,2.5,4])I(d,Me.box,pe(1522258,748696,1.1),[m,3.35,3.54],[1.15,.9,.08]);I(d,Me.box,h,[0,4.65,3.56],[3,.22,.1]),I(d,Me.cyl,o,[-4.9,2.5,3.72],[.32,5,.32]),I(d,Me.cyl,o,[4.9,2.5,3.72],[.32,5,.32]),I(d,Me.cyl,o,[3.8,7.2,-1.8],[.12,4,.12]),I(d,Me.sphere,l,[3.8,9,-1.8],[1.15,.3,1.15],[.55,.2,.2]),I(d,Me.sphere,$t(8255999),[3.8,9.25,-1.65],.16),I(d,Me.box,o,[-3.6,5.9,1.6],[2,1.1,1.6]),I(d,Me.cyl,o,[-3.6,6.9,1.6],[.4,1,.4]),e.add(d);for(let m of[-3.8,0,3.8])s.addObstacle(42+m,42.5,3.4);s.addScanTarget({key:"lab_terminal",x:42,z:42.5,y:r+3.2,radius:9.5,label:"Helios Station Main Lab"});for(let[m,y]of[[31,44],[32,39],[52,44]]){let g=De(m,y),f=new Ke;f.position.set(m,g,y),I(f,Me.cyl,o,[0,.7,0],[.14,1.4,.14]),I(f,Me.box,pe(1588324,875164,.85,{metal:.4}),[0,1.55,0],[3.6,.14,2.2],[.45,.2,0]),e.add(f),s.addObstacle(m,y,1.1)}for(let[m,y]of[[32.5,48.5],[50.5,30.5],[28.5,44],[51.5,48.5]]){let g=De(m,y),f=new Ke;f.position.set(m,g,y),f.rotation.y=t()*1.5,I(f,Me.box,pe(5003880,1055782,.2,{metal:.4}),[0,.55,0],[1.5,1.1,1.2]),I(f,Me.box,h,[0,.75,.61],[.8,.16,.04]),e.add(f),s.addObstacle(m,y,1)}let u=(m,y,g,f)=>{let _=De(y,g),b=new Ke;b.position.set(y,_,g),b.rotation.y=f,I(b,Me.box,o,[0,.45,0],[1.35,.9,.85]),I(b,Me.box,a,[0,1,.05],[1.5,.18,1]),I(b,Me.box,pe(2241088),[0,1.55,-.22],[1.35,1,.22],[-.25,0,0]);let M=I(b,Me.box,$t(6482175),[0,1.6,-.08],[1,.62,.04],[-.25,0,0]);I(b,Me.box,h,[.38,1.12,.28],[.32,.08,.3]),e.add(b),s.addObstacle(y,g,1),s.addInteractable({id:m,kind:"lab_terminal",label:"Restore Lab Terminal",x:y,z:g,radius:3.3,scanKey:"lab_terminal",terminalScreen:M})};u("terminal_a",Oe.terminal_a.x,Oe.terminal_a.z,.3),u("terminal_b",Oe.terminal_b.x,Oe.terminal_b.z,-.5);let p=Yc();p.position.set(Oe.echo_lab.x,De(Oe.echo_lab.x,Oe.echo_lab.z),Oe.echo_lab.z),p.rotation.y=.8,e.add(p),s.addInteractable({id:"echo_lab",kind:"echo_log",label:"Recover Echo Log 01",x:Oe.echo_lab.x,z:Oe.echo_lab.z,radius:3,scanKey:"expedition_cache",mesh:p})}{let i=pe(2565437,1575482,.5,{metal:.15}),n=pe(4931440,2363470,.5),r=$t(9403903),a=$t(6482175),o=0,l=-54,c=De(o,l),h=new at(new gi(7,7.5,.35,10),n);h.position.set(o,c+.12,l),e.add(h);let d=new at(new Ai(7.2,.09,5,40),r);d.rotation.x=Math.PI/2,d.position.set(o,c+.34,l),e.add(d);let u=(E,N,D,P)=>{let F=De(N,D),k=new Ke;k.position.set(N,F,D),k.rotation.set(.04,P,.07),I(k,Me.box,i,[0,.35,0],[2.4,.7,1.6]),I(k,Me.box,i,[0,4.1,0],[1.75,7.2,.95]),I(k,Me.cone,i,[0,8.05,0],[1.25,.7,.7],[0,Math.PI/4,0]);for(let W=0;W<4;W++)I(k,Me.box,W%2?r:a,[.15*Math.sin(W*2),1.9+W*1.25,.5],[.55-W*.06,.16,.05],[0,0,.35-W*.22]);I(k,Me.octa,r,[0,8.8,0],[.28,.42,.28]),e.add(k),s.addObstacle(N,D,1.5),s.addScanTarget({key:"ruins_monolith",x:N,z:D,y:F+4.5,radius:4.2,label:"Echo Monolith"})};u("mono_a",Oe.monolith_a.x,Oe.monolith_a.z,.5),u("mono_b",Oe.monolith_b.x,Oe.monolith_b.z,-.7),u("mono_c",Oe.monolith_c.x,Oe.monolith_c.z,1.2);for(let E=0;E<7;E++){let N=E*.9+.4,D=11.5+E%2*1.4,P=o+Math.cos(N)*D,F=l+Math.sin(N)*D,k=De(P,F),W=new at(Me.box,i);W.position.set(P,k+1.3,F),W.scale.set(.95,2.6+E%3*.6,.7),W.rotation.set(.06,N,.1*Math.sin(E)),e.add(W),E%2===0&&s.addObstacle(P,F,.85)}let p=Oe.ruins_device.x,m=Oe.ruins_device.z,y=De(p,m),g=new Ke;g.position.set(p,y,m),I(g,Me.cyl,i,[0,.25,0],[1.35,.5,1.35]),I(g,Me.cyl,n,[0,.75,0],[.8,.55,.8]),I(g,Me.torus,$t(10128639),[0,1.1,0],[.95,.95,.95],[Math.PI/2,0,0]);let f=I(g,Me.octa,pe(13019391,8015103,1.9),[0,2.1,0],[.55,.95,.55]);I(g,Me.torus,$t(6482175),[0,2.1,0],[1,1,1],[.3,0,.4]);let _=new xn(10124543,16,16,1.8);_.position.set(p,y+2.2,m),e.add(_),e.add(g),s.addObstacle(p,m,1.15),s.addInteractable({id:"ruins_device",kind:"ruins_device",label:"Examine Resonance Conduit",x:p,z:m,radius:3.6,scanKey:"ruins_device",conduitCrystal:f,conduitLight:_,conduitRing:g.children[3]});let b=Oe.signal_obelisk.x,M=Oe.signal_obelisk.z,A=De(b,M),w=new Ke;w.position.set(b,A,M),I(w,Me.box,i,[0,.4,0],[3.4,.8,3.4]),I(w,Me.box,n,[0,1.05,0],[2.7,.5,2.7]),I(w,Me.box,i,[0,5.6,0],[2.05,8.6,2.05]),I(w,Me.cone,i,[0,10.5,0],[1.58,1.6,1.58],[0,Math.PI/4,0]);for(let E=0;E<5;E++)I(w,Me.box,E%2?$t(6482175):$t(10128639),[0,2.6+E*1.45,1.04],[.9-E%2*.3,.2,.05]),I(w,Me.box,E%2?$t(6482175):$t(10128639),[1.04,2.6+E*1.45,0],[.05,.2,.9-E%2*.3]);let x=I(w,Me.octa,$t(10482943),[0,12.5,0],[.65,1,.65]),T=new xn(6478079,22,24,1.7);T.position.set(b,A+7,M),e.add(T),e.add(w),s.addObstacle(b,M,1.9),s.addInteractable({id:"signal_obelisk",kind:"signal_obelisk",label:"Touch Signal Obelisk",x:b,z:M,radius:4,scanKey:"signal_obelisk",obeliskOrb:x,obeliskLight:T});let C=Yc();C.position.set(Oe.echo_ruins.x,De(Oe.echo_ruins.x,Oe.echo_ruins.z),Oe.echo_ruins.z),C.rotation.y=-.6,e.add(C),s.addInteractable({id:"echo_ruins",kind:"echo_log",label:"Recover Echo Log 03",x:Oe.echo_ruins.x,z:Oe.echo_ruins.z,radius:3,scanKey:"expedition_cache",mesh:C})}{let r=pe(1844024,725028,.35),a=pe(2765648,1055292,.35);for(let c=0;c<18;c++){let h=c/18*Math.PI*2;if(Math.abs((h-Math.PI+Math.PI*3)%(Math.PI*2)-Math.PI)<.55)continue;let u=13.2+c%3*1.1,p=68+Math.cos(h)*u,m=4+Math.sin(h)*u,y=De(p,m),g=2.4+c%4*.55,f=new at(Me.dodeca,c%2?r:a);if(f.position.set(p,y+g*.72,m),f.scale.set(g,g*(1.2+c%3*.3),g*.9),f.rotation.set(t(),t()*3,t()),e.add(f),s.addObstacle(p,m,g*.78),c%2===0){let _=new at(Me.octa,new Mt({color:c%4===0?11766271:6744319,toneMapped:!1})),b=11+t()*3,M=h+.12;_.position.set(68+Math.cos(M)*b,De(68+Math.cos(M)*b,4+Math.sin(M)*b)+.9,4+Math.sin(M)*b),_.scale.set(.42,1.5+t(),.42),_.rotation.set(.25*t(),t()*3,.3*t()),e.add(_)}}for(let[c,h,d]of[[56.8,8.8,7.5],[56.5,-1,6.5]]){let u=De(c,h),p=new at(Me.cone,r);p.position.set(c,u+d/2,h),p.scale.set(1.7,d,1.7),e.add(p),s.addObstacle(c,h,1.3)}let o=new xn(9071871,34,34,1.6);o.position.set(68,De(68,4)+6,4),e.add(o);let l=Yc();l.position.set(Oe.echo_cavern.x,De(Oe.echo_cavern.x,Oe.echo_cavern.z),Oe.echo_cavern.z),l.rotation.y=1.1,e.add(l),s.addInteractable({id:"echo_cavern",kind:"echo_log",label:"Recover Echo Log 02",x:Oe.echo_cavern.x,z:Oe.echo_cavern.z,radius:3,scanKey:"expedition_cache",mesh:l})}}var Jx=(s,e,t)=>Math.max(e,Math.min(t,s));function Rd(s){let e=s;return()=>(e=e*16807%2147483647,e/2147483647)}var nl=class{constructor(e,t={}){this.scene=e,this.quality=t.quality||"medium",this.elapsed=0,this.obstacles=[],this.interactables=[],this.scanTargets=[],this.nodes=[],this.buildings=new Map,this.ghost=null,this.weather="clear",this.playerPos=new O,this.terrain=xd(e),this.water=_d(e),this.sky=yd(e);let i=this.quality==="low"?6:this.quality==="medium"?9:12;this.cloudData=vd(e,i),this.weatherFx=bd(e),this.lights=Sd(e),e.fog=new nr(8231592,.012),e.background=new re(659488),this.buildFlora(),Ad(this),this.buildNodes(),this.buildSkyDomeDetails()}addObstacle(e,t,i){this.obstacles.push({x:e,z:t,r:i})}addScanTarget(e){this.scanTargets.push(e)}addInteractable(e){this.interactables.push({radius:3,...e})}buildFlora(){let e=Rd(7731),t=[],i=[[bt.crash.x,bt.crash.z,16],[bt.facility.x,bt.facility.z,22],[bt.ruins.x,bt.ruins.z,19],[bt.cavern.x,bt.cavern.z,15]],n=(D,P,F=0)=>{if(Math.hypot(D,P)>Ve.radius-5||Math.hypot(D-Ve.lake.x,P-Ve.lake.z)<19+F)return!0;for(let[k,W,V]of i)if(Math.hypot(D-k,P-W)<V+F)return!0;for(let k of Vc)if(Math.hypot(D-k.x,P-k.z)<2.6+F)return!0;for(let k of Object.values(Oe))if(Math.hypot(D-k.x,P-k.z)<4.2+F)return!0;return!1},r=this.quality==="low"?85:135,a=0;for(;t.length<r&&a++<3e3;){let D=e()*Math.PI*2,P=Math.sqrt(e())*34,F=bt.forest.x+Math.cos(D)*P,k=bt.forest.z+Math.sin(D)*P;n(F,k,.3)||tl(F,k)>.85||t.push({x:F,z:k,forest:!0,s:.85+e()*.65,yaw:e()*6.28})}let o=this.quality==="low"?32:62;for(a=0;t.length<r+o&&a++<3e3;){let D=e()*Math.PI*2,P=24+e()*82,F=Math.cos(D)*P,k=Math.sin(D)*P;n(F,k,.5)||Math.hypot(F-bt.forest.x,k-bt.forest.z)<36||De(F,k)>8.5||tl(F,k)>1.15||t.push({x:F,z:k,forest:!1,s:.8+e()*.7,yaw:e()*6.28})}let l=new gi(.22,.44,6,5),c=new ki({color:4207693,roughness:.95,flatShading:!0}),h=new Bi(2.4,0),d=new ki({color:16777215,emissive:1195066,emissiveIntensity:.55,roughness:.85,flatShading:!0}),u=new Ki(l,c,t.length),p=new Ki(h,d,t.length),m=new nt,y=new oi,g=new ci,f=new re,_=[2068346,2601114,4157398,6635716,2985902,9065176,3055738];for(let D=0;D<t.length;D++){let P=t[D],F=De(P.x,P.z);y.setFromEuler(g.set(0,P.yaw,0)),m.compose(new O(P.x,F+3*P.s,P.z),y,new O(P.s,P.s,P.s)),u.setMatrixAt(D,m),y.setFromEuler(g.set((e()-.5)*.2,P.yaw,(e()-.5)*.2)),m.compose(new O(P.x,F+6.3*P.s,P.z),y,new O(P.s*1.15,P.s*1.25,P.s*1.15)),p.setMatrixAt(D,m),P.forest?f.setHex(_[Math.floor(e()*_.length)]).multiplyScalar(.85+e()*.4):f.setHex(e()>.5?3112820:3895183).multiplyScalar(.8+e()*.3),p.setColorAt(D,f),Math.hypot(P.x,P.z)<Ve.radius-1&&!P.forest?this.addObstacle(P.x,P.z,.6*P.s):P.forest&&this.addObstacle(P.x,P.z,.55*P.s)}u.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),u.frustumCulled=!1,p.frustumCulled=!1,this.scene.add(u,p);let b=this.quality==="low"?110:190,M=new ei(.2,6,4),A=new Mt({color:8255974,toneMapped:!1}),w=new Mt({color:13667327,toneMapped:!1}),x=new Ki(M,A,b/2),T=new Ki(M,w,b/2),C=0,E=0,N=0;for(;(C<b/2||E<b/2)&&!(N++>4e3);){let D,P;if(N%3===0){let W=e()*6.28,V=3+e()*34;D=bt.forest.x+Math.cos(W)*V,P=bt.forest.z+Math.sin(W)*V}else{let W=e()*6.28,V=8+e()*96;D=Math.cos(W)*V,P=Math.sin(W)*V}if(Math.hypot(D-Ve.lake.x,P-Ve.lake.z)<18||Math.hypot(D-bt.crash.x,P-bt.crash.z)<13||Math.hypot(D-bt.facility.x,P-bt.facility.z)<18)continue;let F=De(D,P)+.25+e()*.25,k=.7+e()*1.5;m.compose(new O(D,F,P),y.identity(),new O(k,k*.8,k)),N%2===0&&C<b/2?x.setMatrixAt(C++,m):E<b/2?T.setMatrixAt(E++,m):C<b/2&&x.setMatrixAt(C++,m)}for(let D=C;D<b/2;D++)x.setMatrixAt(D,new nt().makeScale(0,0,0));for(let D=E;D<b/2;D++)T.setMatrixAt(D,new nt().makeScale(0,0,0));x.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,x.frustumCulled=!1,T.frustumCulled=!1,this.scene.add(x,T)}buildSkyDomeDetails(){let e=new Ai(130,2.2,6,64,Math.PI*.72),t=new Mt({color:9418495,transparent:!0,opacity:.16,fog:!1,depthWrite:!1}),i=new at(e,t);i.position.set(-80,210,-300),i.rotation.set(.9,.3,.5),this.scene.add(i),this.skyArc=i}buildNodes(){let e=Rd(312);for(let t of Vc){let i=De(t.x,t.z);t.kind==="water_source"&&(i=Ve.lake.waterY+.04);let n=Td(t.kind);n.position.set(t.x,i,t.z),n.rotation.y=e()*6.28,this.scene.add(n),this.nodes.push({...t,mesh:n,baseY:i,index:this.nodes.length,collected:!1})}this.nodeById=new Map(this.nodes.map(t=>[t.id,t]))}setNodeCollected(e,t){if(e.collected=t,!e.reusable&&(e.mesh.visible=!t,e.collision)){let i=this.obstacles.indexOf(e.collision);i>=0&&this.obstacles.splice(i,1),e.collision=null}}hideInteractable(e){let t=this.interactables.find(i=>i.id===e);t&&(t.hidden=!0,t.mesh&&(t.mesh.visible=!1))}showGhost(e){this.hideGhost(),this.ghost=qc(e,!0),this.scene.add(this.ghost)}updateGhost(e,t,i,n){this.ghost&&(this.ghost.position.set(e,De(e,t),t),this.ghost.rotation.y=i,Ed(this.ghost,n))}hideGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost=null)}addBuilding(e){if(this.buildings.has(e.id))return;let t=kt[e.type];if(!t)return;let i=De(e.x,e.z),n=qc(e.type,!1);if(n.position.set(e.x,i,e.z),n.rotation.y=e.yaw||0,this.scene.add(n),this.buildings.set(e.id,{mesh:n,def:t}),this.addObstacle(e.x,e.z,t.radius),["light","energy_generator","oxygen_generator","habitat"].includes(e.type)){let r={light:16766346,energy_generator:16747082,oxygen_generator:6482175,habitat:10475775},a={light:22,energy_generator:9,oxygen_generator:7,habitat:6},o={light:3,energy_generator:2,oxygen_generator:2,habitat:2.2},l=new xn(r[e.type],a[e.type],e.type==="light"?18:10,1.8);l.position.set(e.x,i+o[e.type],e.z),this.scene.add(l),this.buildings.get(e.id).light=l}}collide(e,t,i=.45){let n=e,r=t;for(let l=0;l<2;l++)for(let c of this.obstacles){let h=n-c.x,d=r-c.z;if(Math.abs(h)>i+c.r||Math.abs(d)>i+c.r)continue;let u=i+c.r,p=h*h+d*d;if(p<u*u){let m=Math.sqrt(p)||.001;n=c.x+h/m*u,r=c.z+d/m*u}}let a=Ve.radius-.5,o=Math.hypot(n,r);return o>a&&(n=n/o*a,r=r/o*a),{x:n,z:r}}canPlaceAt(e,t,i){if(Math.hypot(e,t)>Ve.radius-5)return!1;let n=Ve.lake;if(Math.hypot(e-n.x,t-n.z)<n.r+i*.5||Hr(e,t)||tl(e,t)>.55)return!1;let r=De(e,t);for(let[a,o]of[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])if(Math.abs(De(e+a,t+o)-r)>1.05)return!1;for(let a of this.obstacles)if(Math.hypot(e-a.x,t-a.z)<i+a.r+.35)return!1;return!0}nearestInteractable(e,t){let i=null,n=1e9;for(let r of this.interactables){if(r.hidden)continue;let a=Math.hypot(e-r.x,t-r.z);a<=r.radius&&a<n&&(i=r,n=a)}return i}nearestBuilding(e,t,i){let n=null,r=1e9;for(let a of e.buildings){let o=kt[a.type],l=Math.hypot(t-a.x,i-a.z);l<=o.radius+2&&l<r&&(n=a,r=l)}return n}nearestNode(e,t,i=2.8){let n=null,r=1e9;for(let a of this.nodes){if(a.collected&&!a.reusable)continue;let o=Math.hypot(e-a.x,t-a.z);o<=(a.radius||i)&&o<r&&(n=a,r=o)}return n}getScanTargets(e){let t=[];for(let i of this.scanTargets)t.push({...i,source:"static"});for(let i of this.interactables)!i.hidden&&i.scanKey&&t.push({key:i.scanKey,x:i.x,z:i.z,y:De(i.x,i.z)+1.8,radius:i.radius+1.5,label:i.label,source:"interactable",id:i.id});for(let i of this.nodes)i.collected&&!i.reusable||t.push({key:i.scanKey,x:i.x,z:i.z,y:De(i.x,i.z)+.9,radius:3.4,label:i.label,source:"node",id:i.id});for(let i of e||[])i.dead||t.push({key:i.def.scan,x:i.x,z:i.z,y:i.y+1.2,radius:3.2,label:i.def.name,source:"creature",id:i.uid});return t}setWeather(e){if(["clear","rain","dust"].includes(e)||(e="clear"),this.weather===e)return;this.weather=e;let t=this.weatherFx.material;e==="rain"?(t.color.setHex(10478591),t.size=.13):e==="dust"&&(t.color.setHex(14262374),t.size=.26),this.weatherFx.points.visible=e!=="clear"}updateEnvironment(e,t,i){this.elapsed+=e;let r=(t.dayTime-.25)*Math.PI*2,a=Math.sin(r),o=Math.cos(r);this.sunElevation=a;let l=di(-.08,.22,a),c=1-l,h=Math.max(0,1-Math.abs(a)/.3)*.9;this.dayFactor=l,this.nightFactor=c,this.setWeather(t.weather||"clear");let d=this.sky.uniforms,u=new re,p=new re("#12558a"),m=new re("#e3a56c"),y=new re("#030513"),g=new re("#141c38"),f=new re("#3e2568"),_=new re("#ff8557");u.copy(y).lerp(p,l).lerp(f,h*.75),d.topColor.value.copy(u),u.copy(g).lerp(m,l).lerp(_,h*.8),d.bottomColor.value.copy(u);let b=new re().copy(d.bottomColor.value).lerp(new re("#6e8e9c"),.45);this.weather==="rain"&&b.lerp(new re("#3f5b6e"),.8),this.weather==="dust"&&b.lerp(new re("#a9764a"),.82),b.lerp(new re("#0a1024"),c*.72),this.scene.fog.color.copy(b),this.scene.background.copy(b);let M=.01+c*.006;this.weather==="rain"&&(M=.024),this.weather==="dust"&&(M=.038),this.scene.fog.density=M;let A=new O(o*.85,Math.max(a,-.2),.35).normalize(),w=a>.04?A:new O(-.35,.72,-.5).normalize();this.lights.sun.position.copy(w).multiplyScalar(95),a>.04?(this.lights.sun.color.copy(new re("#ff9b63")).lerp(new re("#fff3dc"),di(.04,.45,a)),this.lights.sun.intensity=.5+2.6*l):(this.lights.sun.color.setHex(9349375),this.lights.sun.intensity=.58),this.lights.hemi.color.copy(new re("#31407a")).lerp(new re("#a9d9ff"),l),this.lights.hemi.groundColor.copy(new re("#121a2b")).lerp(new re("#384a42"),l),this.lights.hemi.intensity=.55+.8*l,this.lights.ambient.intensity=.34+.22*l,this.sky.sun.position.copy(A).multiplyScalar(430),this.sky.sun.visible=a>-.12,this.sky.sun.material.color.copy(new re("#ff8a57")).lerp(new re("#fff4cf"),di(0,.35,a)),this.sky.moon.position.copy(A).multiplyScalar(-430),this.sky.moon.visible=a<.2,this.sky.stars.material.opacity=Jx((.35-l)*1.5,0,.95),this.skyArc&&(this.skyArc.material.opacity=.05+c*.2),this.cloudData.mat.color.copy(new re("#2a3352")).lerp(new re("#ffffff"),l),this.cloudData.mat.opacity=.38+l*.27;for(let C of this.cloudData.clouds)C.position.x+=C.userData.speed*e,C.position.x>175&&(C.position.x=-175);this.water.position.y=Ve.lake.waterY+Math.sin(this.elapsed*.7)*.025,this.water.rotation.z=Math.sin(this.elapsed*.23)*.006;let x=this.weatherFx;x.points.position.copy(i),x.mode!==this.weather&&(x.mode=this.weather);let T=this.weather==="rain"?.6:this.weather==="dust"?.5:0;if(x.material.opacity+=(T-x.material.opacity)*Math.min(1,e*2.2),x.material.opacity>.01){let C=x.arr;for(let E=0;E<x.COUNT;E++){let N=E*3;this.weather==="rain"?(C[N+1]-=21*e,C[N]+=2.4*e,C[N+1]<-3&&(C[N+1]+=25,C[N]=(Math.random()-.5)*44,C[N+2]=(Math.random()-.5)*44)):(C[N]+=(8+3*Math.sin(this.elapsed*.8+E))*e,C[N+2]+=2.5*e,C[N+1]-=.45*e,C[N]>23&&(C[N]-=46,C[N+2]=(Math.random()-.5)*44,C[N+1]=(Math.random()-.2)*20),C[N+1]<-3&&(C[N+1]+=22))}x.points.geometry.attributes.position.needsUpdate=!0}for(let C=0;C<this.nodes.length;C++){let E=this.nodes[C];if(!E.mesh.visible)continue;let N=E.mesh.userData.spin;N&&(N.rotation.y+=e*(E.kind.includes("crystal")||E.kind==="rare_mineral"?.9:E.kind==="water_source"?.5:.25)),E.mesh.position.y=E.baseY+Math.sin(this.elapsed*2+C*1.7)*(E.kind==="water_source"?.02:.055)}for(let C of this.interactables)if(!C.hidden){if(C.beaconTip){let E=1+.25*Math.sin(this.elapsed*4);C.beaconTip.scale.setScalar(.16*E)}C.obeliskOrb&&(C.obeliskOrb.rotation.y+=e*.6,C.obeliskOrb.position.y=12.5+Math.sin(this.elapsed*1.4)*.25),C.conduitCrystal&&(C.conduitCrystal.rotation.y+=e*.7,C.conduitCrystal.position.y=2.1+Math.sin(this.elapsed*1.8)*.16),C.conduitLight&&(C.conduitLight.intensity=14+4*Math.sin(this.elapsed*2.2))}}};var oe={box:new Ei(1,1,1),sphere:new ei(1,10,8),ico:new Bi(1,0),dodeca:new mn(1,0),cyl:new gi(1,1,1,7),cone:new Oi(1,1,6),octa:new gn(1,0),torus:new Ai(1,.12,6,20),capsule:new pr(1,1,3,7)},Sn=s=>new Mt({color:s,toneMapped:!1}),Zx=(s,e,t)=>Math.max(e,Math.min(t,s)),Cd=(s,e,t)=>{let i=(e-s+Math.PI*3)%(Math.PI*2)-Math.PI;return s+i*Math.min(1,t)},sl=class{constructor(e){this.scene=e,this.root=new Ke,e.add(this.root),this.body=null,this.parts=null,this.phase=0,this.action=null,this.actionTime=0,this.light=new As(16773328,14,26,.62,.7,1.4),this.light.position.set(0,2,0),e.add(this.light),e.add(this.light.target),this.moving=0}setCharacter(e){this.body&&this.root.remove(this.body);let t=new Ke,i=pe(e.suit,661542,.25,{metal:.35}),n=pe(2107187,395790,.2,{metal:.45}),r=pe(14148076,1450540,.2,{metal:.2}),a=pe(e.accent,e.accent,.9),o=Sn(8254463),l=new Ke;l.position.y=1.32,t.add(l),I(l,oe.box,i,[0,0,0],[.62,.72,.38]),I(l,oe.box,r,[0,.12,.2],[.42,.26,.06]),I(l,oe.box,n,[0,-.34,0],[.66,.16,.42]),I(l,oe.box,a,[0,.05,-.26],[.5,.58,.2]),I(l,oe.cyl,a,[.2,.3,-.3],[.05,.36,.05]);let c=new Ke;c.position.set(0,1.98,0),t.add(c),I(c,oe.sphere,r,[0,0,0],[.31,.33,.31]),I(c,oe.box,i,[0,.22,-.02],[.42,.12,.4]),I(c,oe.sphere,o,[0,.02,.21],[.23,.16,.16]),I(c,oe.box,n,[-.3,.02,0],[.09,.2,.22]),I(c,oe.box,a,[.31,.05,0],[.06,.12,.1]);let h=g=>{let f=new Ke;return f.position.set(g*.17,.86,0),t.add(f),I(f,oe.box,i,[0,-.28,0],[.23,.58,.26]),I(f,oe.box,n,[0,-.66,.06],[.26,.3,.34]),I(f,oe.box,a,[0,-.42,.14],[.16,.1,.04]),f},d=g=>{let f=new Ke;return f.position.set(g*.42,1.58,0),t.add(f),I(f,oe.box,i,[0,-.27,0],[.18,.58,.2]),I(f,oe.sphere,n,[0,-.6,.02],[.14,.15,.14]),I(f,oe.box,a,[0,-.12,0],[.2,.1,.22]),I(f,oe.box,r,[g*.11,-.3,0],[.05,.2,.16]),f},u=h(-1),p=h(1),m=d(-1),y=d(1);I(y,oe.box,n,[0,-.62,.14],[.16,.16,.2]),I(y,oe.box,Sn(6550271),[0,-.6,.25],[.1,.08,.03]),this.body=t,this.root.add(t),this.parts={torso:l,head:c,legL:u,legR:p,armL:m,armR:y}}triggerAction(e){this.action=e,this.actionTime=0}update(e,t){if(!this.parts)return;this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.body.visible=!t.firstPerson,this.actionTime=Math.max(0,this.actionTime-e),this.actionTime<=0&&(this.action=null);let{torso:i,head:n,legL:r,legR:a,armL:o,armR:l}=this.parts,c=t.speed||0;this.moving=vc.lerp(this.moving,c>.25?1:0,Math.min(1,e*10));let h=Zx((c-4.2)/3.2,0,1),d=c>4.2?11.5:7.2;this.phase+=e*d*(c>.25?.65+h*.45:.45);let u=(.42+h*.32)*this.moving,p=0,m=0,y=0,g=0,f=0;if(t.grounded?(r.rotation.x=Math.sin(this.phase)*u+p,a.rotation.x=-Math.sin(this.phase)*u+m,o.rotation.x=-Math.sin(this.phase)*u*.85+y,l.rotation.x=Math.sin(this.phase)*u*.85+g):(r.rotation.x=-.5,a.rotation.x=.35,o.rotation.x=-.7,l.rotation.x=-.5),t.crouch&&(f=.22,r.rotation.x-=.45,a.rotation.x-=.45),this.body.position.y=(t.grounded?Math.abs(Math.sin(this.phase))*.035*this.moving:0)-(t.crouch?.28:0),this.body.scale.y=t.crouch?.86:1,h>.2&&(f+=.12*h),i.rotation.x=f,n.rotation.x=-f*.6,o.rotation.z=.08,l.rotation.z=-.08,this.action==="collect"){let A=Math.sin((1-this.actionTime/.7)*Math.PI);i.rotation.x=.55*A,l.rotation.x=-1.25*A,o.rotation.x=-.9*A,this.body.position.y-=.12*A}else if(this.action==="scan"){let A=Math.sin((1-this.actionTime/.9)*Math.PI);l.rotation.x=-1.45*A,l.rotation.z=-.22*A,n.rotation.x=-.12*A}else if(this.action==="interact"){let A=Math.sin((1-this.actionTime/.6)*Math.PI);l.rotation.x=-1.15*A,l.rotation.z=-.1*A}else if(this.action==="craft"){let A=Math.sin((1-this.actionTime/.8)*Math.PI);l.rotation.x=-.95*A,o.rotation.x=-.7*A}let _=Math.sin(t.yaw),b=Math.cos(t.yaw);this.light.position.set(t.x+_*.45,t.y+(t.crouch?1.3:1.75),t.z+b*.45),this.light.target.position.set(t.x+_*12,t.y+(t.crouch?.9:1.2),t.z+b*12);let M=t.nightFactor||0;this.light.intensity=t.flashlightOn?42:2+M*16,this.light.distance=t.flashlightOn?38:22,this.light.angle=t.flashlightOn?.52:.6,this.light.color.setHex(t.flashlightOn?16773839:12577279)}},rl=class{constructor(e){this.scene=e,this.group=new Ke;let t=pe(14936562,1846332,.3,{metal:.5}),i=pe(3160648,791064,.3,{metal:.5});I(this.group,oe.sphere,t,[0,0,0],[.34,.27,.4]),I(this.group,oe.octa,Sn(8255999),[0,.02,.34],[.14,.12,.08]),I(this.group,oe.box,i,[0,-.14,-.05],[.42,.1,.5]),this.ring=new Ke,this.group.add(this.ring),I(this.ring,oe.torus,Sn(6285567),[0,0,0],[.56,.56,.56],[Math.PI/2,0,0]);for(let n of[0,2.094,4.188])I(this.ring,oe.box,i,[Math.cos(n)*.56,0,Math.sin(n)*.56],[.42,.06,.18],[0,-n,.2]);I(this.ring,oe.octa,Sn(10482943),[.56,0,0],[.08,.05,.08]),e.add(this.group),this.pos=new O(0,3,0),this.vel=new O,this.mode="follow",this.target=null,this.hover=0,this.scanned=!1,this.returnTimer=0,this.bob=0,this.light=new As(12576511,0,22,.58,.65,1.5),e.add(this.light),e.add(this.light.target)}startAssist(e){this.mode="assist",this.target=e,this.hover=0,this.scanned=!1,this.returnTimer=0}endAssist(){this.mode="return",this.returnTimer=.9,this.target=null}update(e,t,i){this.bob+=e;let n=Math.sin(i.yaw),r=Math.cos(i.yaw),a=new O;this.mode==="assist"&&this.target?a.set(this.target.x-.6,De(this.target.x,this.target.z)+3,this.target.z-.6):(a.set(t.x-n*1.3+r*.95,t.y+2.35+Math.sin(this.bob*2.2)*.12,t.z-r*1.3-n*.95),this.mode==="return"&&(this.returnTimer-=e,this.returnTimer<=0&&(this.mode="follow")));let o=Math.min(1,e*(this.mode==="assist"?3.2:4.5));this.pos.lerp(a,o),this.group.position.copy(this.pos),this.ring.rotation.y+=e*1.8,this.ring.rotation.x=Math.sin(this.bob*1.3)*.12,this.group.rotation.y=Cd(this.group.rotation.y,i.yaw,e*3);let l=null;this.mode==="assist"&&this.target&&this.pos.distanceTo(a)<1.4&&(this.hover+=e,this.hover>1.5&&!this.scanned&&(this.scanned=!0,l={scanDone:!0,key:this.target.key,id:this.target.id,label:this.target.label},this.returnTimer=.7,this.mode="return",this.target=null));let c=!!i.droneLight;return this.light.intensity=c?8+(i.nightFactor||0)*26+(this.mode==="assist"?12:0):0,this.light.position.copy(this.pos),this.light.position.y-=.15,this.light.target.position.set(this.pos.x+n*2.5,this.pos.y-4,this.pos.z+r*2.5),l}};function Kx(s){let e=new Ke,t=pe(s.body,s.body,.32,{metal:.1}),i=pe(1776938,526868,.2),n=Sn(s.accent),r=pe(14209216,3156e3,.2),a={legs:[],body:e},o=1.25,l=[.72,.62,1.05],c=.85,h=.16,d=.55,u=s.kind;u==="passive"?(l=[.72,.66,1.05],o=1.18,c=.95,h=.14,d=.62):u==="defensive"?(l=[.9,.72,1.2],o=1.02,c=.68,h=.21,d=.7):u==="small_predator"?(l=[.52,.46,.9],o=.95,c=.82,h=.1,d=.52):u==="large_predator"?(l=[1.05,.82,1.55],o=1.45,c=1,h=.28,d=.92):u==="night"?(l=[.6,.52,1.05],o=1.1,c=.88,h=.11,d=.58):u==="mysterious"&&(l=[.56,.62,1],o=1.4,c=1.12,h=.1,d=.5);let p=new Ke;p.position.y=o,e.add(p),a.hull=p,I(p,oe.ico,t,[0,0,0],l),I(p,oe.sphere,t,[0,-.08,l[2]*.72],[l[0]*.72,l[1]*.68,l[0]*.65]);let m=new Ke;if(m.position.set(0,.15,l[2]*.82),p.add(m),a.neck=m,u==="passive"){I(m,oe.cyl,t,[0,.25,.16],[.17,.72,.17],[.75,0,0]),I(m,oe.sphere,t,[0,.6,.42],[.26,.24,.34]),I(m,oe.sphere,Sn(1450538),[0,.62,.72],[.14,.12,.1]),I(m,oe.sphere,n,[-.16,.74,.4],.055),I(m,oe.sphere,n,[.16,.74,.4],.055),I(m,oe.cone,r,[-.15,.86,.34],[.05,.28,.05],[-.3,0,-.25]),I(m,oe.cone,r,[.15,.86,.34],[.05,.28,.05],[-.3,0,.25]);for(let f=0;f<3;f++)I(p,oe.sphere,n,[0,l[1]*.85-f*.08,.35-f*.38],[.12,.08,.16])}else if(u==="defensive"){I(m,oe.sphere,t,[0,.05,.32],[.42,.36,.46]),I(m,oe.sphere,i,[0,0,.66],[.26,.22,.2]),I(m,oe.cone,r,[-.36,.3,.32],[.13,.7,.13],[-.5,0,-.7]),I(m,oe.cone,r,[.36,.3,.32],[.13,.7,.13],[-.5,0,.7]),I(m,oe.sphere,n,[-.24,.12,.6],.065),I(m,oe.sphere,n,[.24,.12,.6],.065);for(let f=0;f<5;f++)I(p,oe.cone,r,[f%2?.32:-.32,l[1]*.9,.6-f*.34],[.17,.55,.17],[-.15,0,f%2?.25:-.25]);I(p,oe.box,i,[0,l[1]*.55,-.2],[l[0]*1.25,.18,l[2]*1.3])}else if(u==="small_predator"){I(m,oe.sphere,t,[0,.08,.24],[.32,.28,.38]),I(m,oe.cone,i,[0,0,.56],[.16,.32,.16],[Math.PI/2,0,0]),I(m,oe.sphere,n,[-.18,.16,.42],.055),I(m,oe.sphere,n,[.18,.16,.42],.055),I(m,oe.cone,r,[-.16,.3,.2],[.06,.42,.06],[-.5,0,-.5]),I(m,oe.cone,r,[.16,.3,.2],[.06,.42,.06],[-.5,0,.5]),I(p,oe.cone,n,[0,l[1]*.8,.2],[.08,.5,.08],[-.5,0,0]);for(let f of[-1,1])I(m,oe.box,r,[f*.25,-.18,.46],[.07,.42,.12],[.9,0,f*.45])}else if(u==="large_predator"){I(m,oe.sphere,t,[0,.08,.42],[.62,.52,.66]),I(m,oe.box,i,[0,-.06,.86],[.62,.3,.52]),I(m,oe.box,r,[0,.24,.86],[.66,.16,.45]);for(let f of[-1,1])I(m,oe.cone,r,[f*.3,.36,.8],[.1,.3,.1],[0,0,-f*.3]),I(m,oe.cone,r,[f*.22,-.24,.98],[.09,.36,.09],[Math.PI,0,0]),I(m,oe.sphere,n,[f*.44,.22,.56],.09);for(let f=0;f<5;f++)I(p,oe.cone,r,[0,l[1]*.92,.9-f*.52],[.22,.72,.22],[-.2,0,0]);I(p,oe.box,i,[0,.2,-.1],[l[0]*1.2,.2,l[2]*1.2])}else if(u==="night"){I(m,oe.sphere,pe(1317430,728132,.5),[0,.08,.26],[.3,.26,.4]),I(m,oe.sphere,n,[-.18,.16,.44],.06),I(m,oe.sphere,n,[.18,.16,.44],.06);for(let f=0;f<4;f++)I(p,oe.cone,n,[0,l[1]*.85,.55-f*.4],[.07,.5,.07],[-.55,0,0]);I(p,oe.sphere,Sn(1712708),[-l[0]*.6,.1,0],[.18,.5,.6]),I(p,oe.sphere,Sn(1712708),[l[0]*.6,.1,0],[.18,.5,.6])}else{I(m,oe.cyl,t,[0,.34,.12],[.13,.85,.13],[.65,0,0]),I(m,oe.sphere,t,[0,.76,.38],[.25,.22,.36]),I(m,oe.sphere,n,[-.16,.84,.5],.06),I(m,oe.sphere,n,[.16,.84,.5],.06),I(m,oe.torus,n,[0,.48,.2],[.2,.2,.2],[Math.PI/2,0,0]);for(let f=0;f<4;f++)I(p,oe.octa,n,[0,l[1]*.95+.05,.55-f*.38],[.08,.22,.08])}let y=new Ke;y.position.set(0,.05,-l[2]*.88),p.add(y),a.tail=y,u==="passive"?I(y,oe.sphere,t,[0,0,-.16],[.13,.13,.26]):u==="large_predator"?(I(y,oe.cone,t,[0,.05,-.75],[.3,1.7,.3],[-Math.PI/2,0,0]),I(y,oe.cone,r,[0,.05,-1.8],[.14,.7,.14],[-Math.PI/2,0,0])):u==="mysterious"?(I(y,oe.cyl,t,[0,.25,-.5],[.07,1.15,.07],[1,0,0]),I(y,oe.octa,n,[0,.8,-1],[.16,.32,.16]),I(y,oe.torus,n,[0,.48,-.62],[.2,.2,.2],[.6,0,0])):u==="night"?(I(y,oe.cyl,t,[0,.1,-.5],[.08,1.1,.08],[1.2,0,0]),I(y,oe.octa,n,[0,.55,-1],[.09,.24,.09])):u==="small_predator"?(I(y,oe.cone,i,[0,.08,-.55],[.11,1.1,.11],[-Math.PI/2-.25,0,0]),I(y,oe.octa,n,[0,.22,-1.1],[.09,.2,.09])):I(y,oe.cone,i,[0,.02,-.3],[.16,.62,.16],[-Math.PI/2,0,0]);let g=u==="large_predator"||u==="defensive"?.52:.34;for(let f of[-1,1])for(let _ of[-1,1]){let b=new Ke;b.position.set(f*g*l[0]/.72,c,_*d),e.add(b),I(b,oe.cyl,t,[0,-c*.46,0],[h*1.15,c*.92,h*1.15]),I(b,oe.box,i,[0,-c*.95,.06],[h*2,c*.16,h*2.5]),(u==="passive"||u==="mysterious")&&I(b,oe.sphere,n,[0,-c*.25,.02],[h*1.4,c*.12,h*1.4]);let M=b;M.userData.phase=f*_>0?0:Math.PI,a.legs.push(M)}return{group:e,parts:a,bodyY:o,legH:c}}var $c=class{constructor(e,t,i,n,r,a,o=Math.random){this.scene=e,this.species=t,this.def=Gs[t],this.uid=a,this.home={x:i,z:n},this.homeR=r;let l=Kx(this.def);this.mesh=l.group,this.parts=l.parts,this.mesh.scale.setScalar(this.def.size),e.add(this.mesh),this.x=i,this.z=n,this.y=De(i,n),this.yaw=o()*Math.PI*2,this.targetYaw=this.yaw,this.state="idle",this.stateTimer=1+o()*3,this.thinkTimer=.1+o()*.4,this.target=null,this.health=this.def.health,this.maxHealth=this.def.health,this.phase=o()*6,this.speedNow=0,this.attackCd=0,this.dead=!1,this.detected=!1,this.alerted=!1,this.growlCd=2+o()*4,this.rng=Pd(a*977+13),this.wander(),this.startIdle(o()*2)}startIdle(e){this.state="idle",this.stateTimer=e??1.6+this.rng()*3.4,this.speedNow=0}wander(){let e=this.rng()*Math.PI*2,t=2+this.rng()*this.homeR,i=this.home.x+Math.cos(e)*t,n=this.home.z+Math.sin(e)*t,r=Math.hypot(i,n);return r>Ve.radius-5&&(i*=(Ve.radius-6)/r,n*=(Ve.radius-6)/r),this.target={x:i,z:n},this.target}enter(e,t){this.state=e,this.stateTimer=t??1,e==="detect"&&(this.alerted=!0,this.detected=!0),e==="idle"&&(this.detected=!1,this.alerted=!1),(e==="patrol"||e==="explore")&&this.wander(),e==="return"&&(this.target={x:this.home.x,z:this.home.z}),e==="flee"&&(this.target=null)}pickFleeTarget(e,t){let i=this.x-e,n=this.z-t,r=Math.hypot(i,n)||1;i/=r,n/=r;let a=this.x+i*16+(this.home.x-this.x)*.35,o=this.z+n*16+(this.home.z-this.z)*.35,l=Math.hypot(a,o);return l>Ve.radius-6&&(a*=(Ve.radius-7)/l,o*=(Ve.radius-7)/l),{x:a,z:o}}face(e,t,i,n=5){this.targetYaw=Math.atan2(e-this.x,t-this.z),this.yaw=Cd(this.yaw,this.targetYaw,i*n)}moveToward(e,t,i,n){let r=e-this.x,a=t-this.z,o=Math.hypot(r,a);if(o<.25)return this.speedNow=0,!0;this.face(e,t,n,6);let l=this.x+r/o*i*n,c=this.z+a/o*i*n;return Math.hypot(l,c)<Ve.radius-3&&(this.x=l,this.z=c),this.speedNow=i,!1}update(e,t){if(this.dead)return;let{playerPos:i,nightFactor:n=0,playerCrouch:r=!1,damagePlayer:a,sfx:o}=t,l=this.def,c=i.x-this.x,h=i.z-this.z,d=Math.hypot(c,h)||.001,u=n>.55,p=l.detect;u&&(p*=l.kind==="night"?1.55:.82),r&&(p*=.62),t.weather==="dust"&&(p*=.78),l.kind==="night"&&!u&&(p*=.45);let m=!t.playerSheltered||d<4;if(this.stateTimer-=e,this.attackCd=Math.max(0,this.attackCd-e),this.growlCd-=e,this.thinkTimer-=e,this.state==="idle"||this.state==="patrol"||this.state==="explore"&&l.kind!=="mysterious"||this.state==="return"){let _=l.kind==="small_predator"||l.kind==="large_predator"||l.kind==="night"&&u,b=l.kind==="defensive"?p*.62:(l.kind==="mysterious",p);if(m&&d<b&&(l.kind==="passive"?this.enter("detect",.45):l.kind==="mysterious"?this.enter("detect",.7):_?(this.state!=="return"||d<p*.8)&&this.enter("detect",.55):l.kind==="defensive"&&d<l.attackRange+1.2&&this.enter("detect",.65)),this.stateTimer<=0)if(this.state==="return")this.enter("idle",1.5+this.rng()*2.5);else{let M=this.rng();M<.45?(this.enter("patrol"),this.state="patrol"):M<.78?(this.enter("explore"),this.state="explore"):(this.state="idle",this.stateTimer=1.5+this.rng()*3)}}if(this.state==="idle")this.speedNow=0;else if(this.state==="patrol"||this.state==="explore")this.stateTimer-=e,this.target||this.wander(),this.moveToward(this.target.x,this.target.z,l.speed*(l.kind==="night"&&!u?.6:.78),e)&&(this.target=null,this.stateTimer=Math.min(this.stateTimer,this.state==="patrol"?.5+this.rng()*1.3:1)),this.stateTimer<=0&&this.enter("idle",1.2+this.rng()*2.2);else if(this.state==="detect"){if(this.speedNow=0,this.face(i.x,i.z,e,8),this.growlCd<=0&&(o&&o(l.kind==="passive"?"creature_chirp":"creature_alert",{species:this.species,dist:d}),this.growlCd=2.5),this.stateTimer<=0)if(l.kind==="passive")this.enter("flee",4.2),this.target=this.pickFleeTarget(i.x,i.z),o&&o("creature_flee",{dist:d});else if(l.kind==="mysterious"){let _=Math.atan2(this.z-i.z,this.x-i.x)+(this.rng()-.5)*.7,b=6.5+this.rng()*2.5,M=i.x+Math.cos(_)*b,A=i.z+Math.sin(_)*b,w=Math.hypot(M,A);w>Ve.radius-8&&(M*=(Ve.radius-9)/w,A*=(Ve.radius-9)/w),this.target={x:M,z:A},this.state="explore",this.stateTimer=5.5,this.alerted=!1}else l.kind==="defensive"?d<l.attackRange+1.6?this.enter("chase",6):this.enter("return",20):l.kind==="night"&&!u?this.enter("idle",2.5):this.enter("chase",12)}else if(this.state==="chase"){let _=l.kind==="defensive"?this.homeR+6:this.homeR+24;Math.hypot(this.x-this.home.x,this.z-this.home.z)>_||d>p*2.1?this.enter("return",25):d<=l.attackRange?this.enter("attack",1.1):(this.moveToward(i.x,i.z,l.runSpeed*(u&&l.kind==="night"?1.08:1)*(l.kind==="defensive"?.9:1),e),l.kind==="small_predator"&&this.health<this.maxHealth*.35&&(this.enter("flee",4.5),this.target=this.pickFleeTarget(i.x,i.z)),this.growlCd<=0&&(o&&o("creature_hunt",{species:this.species,dist:d}),this.growlCd=3))}else if(this.state==="attack")if(this.speedNow=0,this.face(i.x,i.z,e,10),d>l.attackRange*1.45)this.enter("chase",8);else{if(this.attackCd<=0){this.attackCd=1.45,this.stateTimer=.75;let _=0;t.playerInvulnerable||a&&a(l.damage,l,this.x,this.z),o&&o("creature_attack",{species:this.species,dist:d})}this.stateTimer<=0&&(l.kind==="defensive"&&(d>l.attackRange*1.1||this.rng()<.35)?this.enter("chase",4):this.enter("chase",8))}else this.state==="flee"?(this.target||(this.target=this.pickFleeTarget(i.x,i.z)),d<3&&(this.target=this.pickFleeTarget(i.x,i.z)),this.moveToward(this.target.x,this.target.z,l.runSpeed*(l.kind==="night"&&!u?.7:1),e),this.stateTimer<=0&&(this.enter("return",22),this.health=Math.min(this.maxHealth,this.health+15))):this.state==="return"&&(Math.hypot(this.x-this.home.x,this.z-this.home.z)<1.2||this.stateTimer<=0?(this.x=this.x,this.enter("idle",1.2+this.rng()*2)):this.moveToward(this.home.x,this.home.z,l.speed*1.05,e));(this.state==="patrol"||this.state==="explore")&&this.speedNow===0&&this.stateTimer>0&&(this.speedNow=0),this.y=De(this.x,this.z);let y=l.kind==="large_predator"||l.kind==="defensive"?.06:.035;this.mesh.position.set(this.x,this.y+Math.abs(Math.sin(this.phase))*y*(this.speedNow>.2?1:.2),this.z),this.mesh.rotation.y=this.yaw;let g=this.speedNow>.2?this.speedNow>l.speed?2.35:1.85:.9;this.phase+=e*g*(this.speedNow>.2?2.1:.8);let f=this.speedNow>.2?1:0;for(let _ of this.parts.legs){let b=f?Math.sin(this.phase+_.userData.phase)*(this.speedNow>l.speed?.72:.48):0;_.rotation.x+=(b-_.rotation.x)*Math.min(1,e*10)}if(this.parts.tail&&(this.parts.tail.rotation.y=Math.sin(this.phase*.7+this.uid)*(f?.25:.12),this.parts.tail.rotation.x=-.1+Math.sin(this.phase*.9)*.08),this.parts.neck){let _=this.state==="detect"||this.state==="chase"||this.state==="attack";this.parts.neck.rotation.x=(_?-.15:.05)+Math.sin(this.phase*.5+this.uid)*.06}this.parts.hull&&(this.parts.hull.rotation.z=f?Math.sin(this.phase)*.035:0)}};function Pd(s){let e=Math.abs(Math.floor(s))%2147483646+1;return()=>(e=e*16807%2147483647,e/2147483647)}function Id(s){let e=[],t=1;for(let i of pd){let n=Pd(i.x*31+i.z*17+5);for(let r=0;r<i.count;r++){let a=i.x,o=i.z;for(let c=0;c<20;c++){let h=n()*Math.PI*2,d=Math.sqrt(n())*i.r;if(a=i.x+Math.cos(h)*d,o=i.z+Math.sin(h)*d,Math.hypot(a,o)<Ve.radius-6&&Math.hypot(a-Ve.lake.x,o-Ve.lake.z)>20)break}let l=new $c(s,i.species,a,o,i.r,t++,n);e.push(l)}}return e}var al=[{dur:4.2,cap:"Deep space. A signal without a source. A ship without a choice."},{dur:4.2,cap:"The exploration vessel ISV Ariadne leaves the last relay behind."},{dur:4.4,cap:"The signal leads to an unnamed world at the edge of the chart."},{dur:4.4,cap:"Atmospheric entry. The hull begins to fail."},{dur:4.4,cap:"Hull breach. Altitude loss. All hands to the escape pods."},{dur:4.6,cap:"Impact. The Ariadne breaks apart across an alien shore."},{dur:4.6,cap:"You wake beneath an orange sky. The suit reboots. You are alive."},{dur:4.4,cap:"The air is thin. The forest glows. Nothing here is on your charts."},{dur:5,cap:"Survive. Explore. Build. Find a way to call home."}];function jx(s=180){let e=[],t=918273,i=()=>(t=t*16807%2147483647,t/2147483647);for(let n=0;n<s;n++)e.push({x:i()*1280,y:i()*720,r:.5+i()*1.8,p:i()*6.28,s:.5+i()*2});return e}var Qx=jx(),Vr=(s,e,t,i,n,r)=>{s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+i,t,e+i,t+n,r),s.arcTo(e+i,t+n,e,t+n,r),s.arcTo(e,t+n,e,t,r),s.arcTo(e,t,e+i,t,r),s.closePath()},ns=s=>s*s*(3-2*s),ss=s=>Math.max(0,Math.min(1,s)),ol=class{constructor(e,{onFinish:t,audio:i}={}){this.canvas=e,this.ctx=e.getContext("2d"),this.onFinish=t,this.audio=i,this.index=0,this.t=0,this.active=!1,this.last=0,this.raf=0,this.finished=!1,this._loop=this._loop.bind(this)}start(e=0){this.active=!0,this.finished=!1,this.index=e,this.t=0,this.last=performance.now(),this.resize(),cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(this._loop)}stop(){this.active=!1,cancelAnimationFrame(this.raf)}resize(){let e=Math.min(window.devicePixelRatio||1,1.5),t=this.canvas.clientWidth||window.innerWidth,i=this.canvas.clientHeight||window.innerHeight;this.canvas.width=Math.floor(t*e),this.canvas.height=Math.floor(i*e)}next(){this.active&&(this.index+=1,this.t=0,this.index>=al.length&&this.finish())}skip(){this.active&&this.finish()}finish(){this.finished||(this.finished=!0,this.active=!1,cancelAnimationFrame(this.raf),this.onFinish&&this.onFinish())}_loop(e){if(!this.active)return;let t=Math.min(.06,(e-this.last)/1e3);this.last=e,this.t+=t,this.draw(),!(this.t>=al[this.index].dur&&(this.next(),!this.active))&&(this.raf=requestAnimationFrame(this._loop))}draw(){let e=this.ctx,t=1280,i=720,n=this.canvas.width/t,r=this.canvas.height/i;e.setTransform(n,0,0,r,0,0),e.clearRect(0,0,t,i);let a=al[this.index],o=ss(this.t/a.dur),l=this.t;e.save(),this["scene"+this.index](e,l,o),e.restore();let c=Math.max(1-o/.045,(o-.955)/.045,0);c>0&&(e.fillStyle=`rgba(2,4,10,${ss(c)})`,e.fillRect(0,0,t,i)),e.fillStyle="#02040a",e.fillRect(0,0,t,46),e.fillRect(0,i-46,t,46);let h=ss((o-.08)/.1)*ss((1-o)/.08);e.globalAlpha=h,e.fillStyle="#eaf6ff",e.font='500 24px system-ui, "Segoe UI", Roboto, sans-serif',e.textAlign="center",e.fillText(a.cap,t/2,i-74),e.globalAlpha=1,e.fillStyle="rgba(160,220,255,0.65)",e.font="600 15px system-ui, sans-serif",e.textAlign="left",e.fillText("ISV ARIADNE // MISSION RECORD",44,29),e.textAlign="right",e.fillText(`SCENE ${String(this.index+1).padStart(2,"0")} / 09`,t-44,29),e.fillStyle="rgba(120,200,255,0.18)",e.fillRect(44,40,t-88,3),e.fillStyle="#62e8ff",e.fillRect(44,40,(t-88)*((this.index+o)/al.length),3)}stars(e,t,i=1){e.save();for(let n of Qx)e.globalAlpha=i*(.35+.65*Math.abs(Math.sin(t*n.s+n.p))),e.fillStyle="#d8ecff",e.beginPath(),e.arc(n.x,n.y,n.r,0,6.283),e.fill();e.restore()}ship(e,t,i,n,r=0,a=0){e.save(),e.translate(t,i),e.rotate(r),e.scale(n,n);let o=55+a*30*Math.sin(performance.now()*.05+1),l=e.createLinearGradient(-150,0,-150-o*2.2,0);l.addColorStop(0,"rgba(140,235,255,0.95)"),l.addColorStop(.45,"rgba(70,150,255,0.55)"),l.addColorStop(1,"rgba(70,100,255,0)"),e.fillStyle=l,e.beginPath(),e.moveTo(-145,-12),e.lineTo(-145-o*2,0),e.lineTo(-145,12),e.closePath(),e.fill();let c=e.createLinearGradient(0,-45,0,45);c.addColorStop(0,"#e8eef5"),c.addColorStop(.45,"#9aa9bb"),c.addColorStop(1,"#3a4658"),e.fillStyle=c,e.beginPath(),e.moveTo(170,0),e.lineTo(110,-22),e.lineTo(15,-32),e.lineTo(-55,-42),e.lineTo(-145,-30),e.lineTo(-125,-9),e.lineTo(-150,0),e.lineTo(-125,9),e.lineTo(-145,30),e.lineTo(-55,42),e.lineTo(15,32),e.lineTo(110,22),e.closePath(),e.fill(),e.fillStyle="#26394f",e.beginPath(),e.moveTo(95,-38),e.lineTo(20,-30),e.lineTo(40,-8),e.lineTo(135,-10),e.closePath(),e.fill(),e.fillStyle="#d47a32",e.beginPath(),e.moveTo(-80,-38),e.lineTo(-30,-40),e.lineTo(-38,-30),e.lineTo(-86,-28),e.closePath(),e.fill(),e.fillStyle="#72efff",Vr(e,65,-6,30,8,3),e.fill(),Vr(e,26,-4,22,6,2),e.fill(),Vr(e,-90,-5,42,5,2),e.fill(),e.fillStyle="#1b2c42",Vr(e,-145,-16,18,32,5),e.fill(),e.fillStyle="#7de8ff",Vr(e,-148,-10,5,20,2),e.fill(),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=1.5,e.beginPath(),e.moveTo(112,-21),e.lineTo(-50,-34),e.stroke(),e.restore()}scene0(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#02030b"),n.addColorStop(1,"#071126"),e.fillStyle=n,e.fillRect(0,0,1280,720),this.stars(e,t);let r=870,a=300,o=1+ns(i)*.14;e.save(),e.translate(r,a),e.scale(o,o);let l=e.createRadialGradient(0,0,20,0,0,420);l.addColorStop(0,"rgba(200,90,255,0.42)"),l.addColorStop(.4,"rgba(70,60,200,0.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(-600,-500,1200,1e3);for(let c=0;c<4;c++){let h=(t*55+c*70)%280;e.strokeStyle=`rgba(125,240,255,${.5*(1-h/280)})`,e.lineWidth=2,e.beginPath(),e.arc(-160,40,h,0,6.283),e.stroke()}e.fillStyle="#7df9ff",e.beginPath(),e.arc(-160,40,5,0,6.283),e.fill(),e.restore(),l=e.createRadialGradient(1080,640,60,1080,640,360),l.addColorStop(0,"#2c5c8f"),l.addColorStop(.6,"#122648"),l.addColorStop(1,"#050a18"),e.fillStyle=l,e.beginPath(),e.arc(1080,640,330,0,6.283),e.fill(),e.strokeStyle="rgba(120,220,255,0.35)",e.lineWidth=3,e.beginPath(),e.arc(1080,640,332,3.4,5.9),e.stroke()}scene1(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#030610"),n.addColorStop(1,"#0a1830"),e.fillStyle=n,e.fillRect(0,0,1280,720),this.stars(e,t);let r=e.createLinearGradient(1280,0,760,300);r.addColorStop(0,"rgba(255,170,90,0.5)"),r.addColorStop(1,"rgba(255,170,90,0)"),e.fillStyle=r,e.fillRect(0,0,1280,720),e.save(),e.translate(1030+(1-i)*80,230+Math.sin(t*.8)*4),e.strokeStyle="#9fb6d0",e.lineWidth=3,e.beginPath(),e.arc(0,0,28,0,6.283),e.stroke(),e.beginPath(),e.moveTo(-50,-18),e.lineTo(50,-18),e.moveTo(-42,18),e.lineTo(42,18),e.stroke(),e.fillStyle="#5fe8ff",e.beginPath(),e.arc(0,0,5,0,6.283),e.fill(),e.restore();let a=250+ns(i)*560,o=430+Math.sin(t*1.4)*8-(i-.5)*60,l=e.createLinearGradient(a-420,o,a-100,o);l.addColorStop(0,"rgba(90,160,255,0)"),l.addColorStop(1,"rgba(120,210,255,0.25)"),e.strokeStyle=l,e.lineWidth=6,e.beginPath(),e.moveTo(a-450,o+10),e.lineTo(a-120,o+2),e.stroke(),this.ship(e,a,o,1.35,.03,1),e.fillStyle="rgba(210,235,255,0.65)",e.font="600 16px system-ui, sans-serif",e.textAlign="left",e.fillText("ISV ARIADNE  //  CREW 01  //  RANGE: 41.2 LY",70,640)}scene2(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#02040e"),n.addColorStop(1,"#091328"),e.fillStyle=n,e.fillRect(0,0,1280,720),this.stars(e,t,.8);let r=780-ns(i)*70,a=480,o=310+ns(i)*30;e.save(),e.translate(r,a),e.rotate(-.32),e.strokeStyle="rgba(190,150,255,0.28)",e.lineWidth=26,e.beginPath(),e.ellipse(0,0,560,118,0,0,6.283),e.stroke(),e.strokeStyle="rgba(110,230,255,0.2)",e.lineWidth=9,e.beginPath(),e.ellipse(0,0,610,132,0,0,6.283),e.stroke(),e.restore();let l=e.createRadialGradient(r-120,a-120,20,r,a,o);l.addColorStop(0,"#79d9e8"),l.addColorStop(.35,"#2d7ea8"),l.addColorStop(.7,"#173b72"),l.addColorStop(1,"#07102c"),e.fillStyle=l,e.beginPath(),e.arc(r,a,o,0,6.283),e.fill(),e.save(),e.beginPath(),e.arc(r,a,o-1,0,6.283),e.clip();for(let d=0;d<7;d++)e.strokeStyle=`rgba(120,255,200,${.1+.06*Math.sin(t+d)})`,e.lineWidth=14-d,e.beginPath(),e.ellipse(r-80+d*26,a-90+d*34,160+d*14,26+d*5,-.4+d*.1,0,6.283),e.stroke();e.fillStyle="rgba(5,10,30,0.55)",e.beginPath(),e.arc(r+190,a+80,o,0,6.283),e.fill(),e.restore(),e.save(),e.translate(r,a),e.rotate(-.32),e.strokeStyle="rgba(215,185,255,0.5)",e.lineWidth=18,e.beginPath(),e.ellipse(0,0,560,118,0,.1,Math.PI-.1),e.stroke(),e.restore();let c=200+ns(i)*220,h=300+Math.sin(t)*5;this.ship(e,c,h,.55,-.16,.6),e.fillStyle="rgba(210,235,255,0.65)",e.font="600 16px system-ui, sans-serif",e.textAlign="left",e.fillText("UNCATALOGUED WORLD  //  DESIGNATION: ECHO-7",70,640)}scene3(e,t,i){e.fillStyle="#0a0812",e.fillRect(0,0,1280,720);let n=e.createRadialGradient(640,1400,300,640,1400,1100);n.addColorStop(0,"#e0703a"),n.addColorStop(.35,"#702a2c"),n.addColorStop(.7,"#1a1024"),n.addColorStop(1,"#05040b"),e.fillStyle=n,e.beginPath(),e.arc(640,1500,1080,0,6.283),e.fill();let r=l=>Math.abs(Math.sin(l*127.1+3.7));for(let l=0;l<46;l++){let c=r(l)*1280,h=120+r(l+9)*380,d=(t*(260+r(l+4)*320)+r(l+2)*900)%900-90,u=e.createLinearGradient(c,d,c+140,d-180);u.addColorStop(0,`rgba(255,${110+r(l)*80|0},60,0)`),u.addColorStop(.5,`rgba(255,${150+r(l)*70|0},90,${.35+.4*r(l+5)})`),u.addColorStop(1,"rgba(255,240,190,0)"),e.strokeStyle=u,e.lineWidth=2+r(l+7)*5,e.beginPath(),e.moveTo(c,d),e.lineTo(c+h*.45,d-h*.55),e.stroke()}let a=Math.sin(t*38)*3*(.3+i);e.save(),e.translate(640+a,520+Math.sin(t*31)*2),e.rotate(-.22+Math.sin(t*21)*.015);let o=e.createRadialGradient(0,0,10,0,0,200);o.addColorStop(0,"rgba(255,210,140,0.9)"),o.addColorStop(.35,"rgba(255,110,50,0.55)"),o.addColorStop(1,"rgba(255,80,30,0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,210,0,6.283),e.fill(),e.fillStyle="#1a1a26",e.beginPath(),e.moveTo(55,0),e.quadraticCurveTo(20,-42,-40,-30),e.lineTo(-48,30),e.quadraticCurveTo(15,42,55,0),e.fill(),e.strokeStyle="rgba(255,225,170,0.85)",e.lineWidth=4,e.beginPath(),e.moveTo(55,0),e.quadraticCurveTo(20,-42,-40,-30),e.stroke(),e.fillStyle="rgba(255,230,190,0.8)",e.font="700 15px system-ui, sans-serif",e.fillText("ARIADNE // ENTRY",-76,-48),e.restore(),this.stars(e,t,.5)}scene4(e,t,i){e.fillStyle="#0c0508",e.fillRect(0,0,1280,720);let n=.5+.5*Math.sin(t*9),r=e.createRadialGradient(640,340,40,640,340,760);r.addColorStop(0,`rgba(160,20,30,${.5+n*.25})`),r.addColorStop(.6,"rgba(50,8,16,0.9)"),r.addColorStop(1,"#08030a"),e.fillStyle=r,e.fillRect(0,0,1280,720),e.strokeStyle="rgba(255,90,90,0.22)",e.lineWidth=3;for(let o of[250,340,430])e.beginPath(),e.arc(640,340,o,0,6.283),e.stroke();e.beginPath(),e.moveTo(60,340),e.lineTo(520,340),e.moveTo(760,340),e.lineTo(1220,340),e.moveTo(640,46),e.lineTo(640,120),e.stroke(),e.save(),e.translate(640,300+Math.sin(t*16)*2);let a=1+n*.05;e.scale(a,a),e.fillStyle=`rgba(255,70,70,${.75+n*.25})`,e.beginPath(),e.moveTo(0,-92),e.lineTo(96,70),e.lineTo(-96,70),e.closePath(),e.fill(),e.fillStyle="#1a0508",e.font="900 100px system-ui, sans-serif",e.textAlign="center",e.fillText("!",0,48),e.restore(),e.textAlign="center",e.fillStyle="#ff5a64",e.font="800 46px system-ui, sans-serif",e.fillText("HULL BREACH  //  ALTITUDE LOSS",640,190),e.font='600 21px "Courier New", monospace',e.fillStyle=`rgba(255,170,175,${.65+.3*n})`,e.fillText("O2 PRESSURE 04%   //   GYRO FAIL   //   ESCAPE POD ARMED",640,480),e.fillText("ENTRY ANGLE: CRITICAL      RANGE TO SURFACE: 11.8 KM",640,514),e.fillStyle="rgba(255,255,255,0.035)";for(let o=t*90%8;o<720;o+=8)e.fillRect(0,o,1280,2)}scene5(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#2a1730"),n.addColorStop(.55,"#b54c37"),n.addColorStop(1,"#1a1420"),e.fillStyle=n,e.fillRect(0,0,1280,720);for(let[o,l]of[[250,280],[640,380],[960,250]])for(let c=0;c<7;c++){let h=35+c*22;e.fillStyle=`rgba(28,20,26,${.32-c*.035})`,e.beginPath(),e.arc(o+Math.sin(t*.5+c)*26,560-c*l*.13,h,0,6.283),e.fill()}let r=Math.max(0,1-i*2.2);if(r>0){let o=e.createRadialGradient(640,520,10,640,520,520);o.addColorStop(0,`rgba(255,250,220,${r})`),o.addColorStop(.3,`rgba(255,160,70,${r*.85})`),o.addColorStop(1,"rgba(255,90,40,0)"),e.fillStyle=o,e.fillRect(0,0,1280,720)}e.fillStyle="#1b1424",e.beginPath(),e.moveTo(0,560),e.lineTo(160,500),e.lineTo(330,545),e.lineTo(520,480),e.lineTo(760,560),e.lineTo(950,505),e.lineTo(1120,548),e.lineTo(1280,500),e.lineTo(1280,720),e.lineTo(0,720),e.closePath(),e.fill(),e.fillStyle="#0e0a15",e.beginPath(),e.moveTo(0,620),e.lineTo(240,570),e.lineTo(480,610),e.lineTo(720,575),e.lineTo(1010,620),e.lineTo(1280,580),e.lineTo(1280,720),e.lineTo(0,720),e.closePath(),e.fill();for(let o=0;o<9;o++){let l=ss(i*1.15-o*.045);if(l<=0)continue;let c=640+Math.cos(o*1.9+.4)*(220+o*32)*l,h=550-Math.sin(o*1.1+.5)*260*Math.sin(l*Math.PI)+l*80;e.save(),e.translate(c,h),e.rotate(l*(o+2)*4),e.fillStyle=o%2?"#3b3f52":"#232634",e.fillRect(-13,-7,26+o%3*6,14),e.restore()}let a=ss(i*1.4);a<1&&(e.strokeStyle=`rgba(255,220,180,${.55*(1-a)})`,e.lineWidth=10*(1-a)+1,e.beginPath(),e.ellipse(640,565,120+a*560,24+a*110,0,0,6.283),e.stroke())}scene6(e,t,i){let n=ns(ss((i-.25)/.4));e.fillStyle="#02040a",e.fillRect(0,0,1280,720);let r=.2+n*.8,a=e.createRadialGradient(640,330,80*r,640,340,640);a.addColorStop(0,`rgba(255,170,100,${.42*r})`),a.addColorStop(.4,`rgba(120,70,70,${.3*r})`),a.addColorStop(1,"rgba(2,4,10,0)"),e.fillStyle=a,e.fillRect(0,0,1280,720),e.save(),e.translate(640,360),e.strokeStyle="rgba(170,205,230,0.45)",e.lineWidth=26,e.beginPath(),e.ellipse(0,0,440,270,0,0,6.283),e.stroke(),e.strokeStyle="rgba(90,235,255,0.5)",e.lineWidth=3,e.beginPath(),e.ellipse(0,0,420,250,0,0,6.283),e.stroke(),e.strokeStyle="rgba(230,245,255,0.5)",e.lineWidth=2.5,e.beginPath(),e.moveTo(280,-140),e.lineTo(330,-40),e.lineTo(300,10),e.lineTo(360,70),e.moveTo(330,-40),e.lineTo(410,-20),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,400,234,0,0,6.283),e.clip();let o=e.createLinearGradient(0,-234,0,234);o.addColorStop(0,"#c16a4a"),o.addColorStop(.5,"#5a3c62"),o.addColorStop(1,"#1a1b33"),e.globalAlpha=.5*r,e.fillStyle=o,e.fillRect(-420,-250,840,500),e.globalAlpha=1,e.fillStyle="#161326",e.beginPath(),e.moveTo(-420,160),e.lineTo(-240,70),e.lineTo(-80,130),e.lineTo(90,55),e.lineTo(300,140),e.lineTo(430,110),e.lineTo(430,270),e.lineTo(-420,270),e.closePath(),e.fill(),e.restore(),e.restore();let l=["SUIT OS 7.4 // REBOOTING",`LIFE SUPPORT: ${Math.min(100,Math.floor(n*100))}%`,"O2 SCRUBBER: ONLINE","LOCATION: UNKNOWN"];e.font='600 21px "Courier New", monospace',e.textAlign="left";for(let c=0;c<l.length;c++)i<c*.11||(e.fillStyle=c===3?"#ffb454":"#9ff4ff",e.fillText(l[c],120,170+c*34));e.fillStyle=`rgba(255,180,90,${.6+.3*Math.sin(t*5)})`,e.font='700 18px "Courier New", monospace',e.textAlign="right",e.fillText("WARNING: HULL BREACH DETECTED",1160,640)}scene7(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#1a2f5e"),n.addColorStop(.38,"#b85a5e"),n.addColorStop(.58,"#f0a25e"),n.addColorStop(.61,"#271f3e"),n.addColorStop(1,"#0a0a16"),e.fillStyle=n,e.fillRect(0,0,1280,720);let r=e.createRadialGradient(950,170,20,980,190,150);r.addColorStop(0,"rgba(255,215,170,0.85)"),r.addColorStop(.6,"rgba(220,130,90,0.35)"),r.addColorStop(1,"rgba(160,90,90,0)"),e.fillStyle=r,e.beginPath(),e.arc(980,190,140,0,6.283),e.fill(),e.strokeStyle="rgba(255,230,200,0.32)",e.lineWidth=12,e.beginPath(),e.ellipse(980,190,230,42,-.25,0,6.283),e.stroke(),e.fillStyle="#2b2548",e.beginPath(),e.moveTo(0,470),e.lineTo(120,420),e.lineTo(260,465),e.lineTo(430,395),e.lineTo(600,470),e.lineTo(780,420),e.lineTo(960,480),e.lineTo(1120,430),e.lineTo(1280,470),e.lineTo(1280,720),e.lineTo(0,720),e.closePath(),e.fill();let a=c=>Math.abs(Math.sin(c*91.7+2.3));for(let c=0;c<34;c++){let h=a(c)*1280,d=40+a(c+3)*110,u=540+a(c+7)*90;e.fillStyle="#10152c",e.beginPath(),e.moveTo(h-8,u),e.lineTo(h,u-d),e.lineTo(h+8,u),e.closePath(),e.fill(),e.fillStyle=c%3===0?"#7df9e6":c%3===1?"#c58bff":"#5fe8c0",e.globalAlpha=.45+.4*Math.sin(t*2+c),e.beginPath(),e.arc(h,u-d-4,5+c%3*2,0,6.283),e.fill(),e.globalAlpha=1}e.fillStyle="#0b0d1a",e.beginPath(),e.moveTo(0,610),e.lineTo(300,570),e.lineTo(620,600),e.lineTo(860,560),e.lineTo(1280,600),e.lineTo(1280,720),e.lineTo(0,720),e.closePath(),e.fill(),e.save(),e.translate(830+ns(i)*40,562);let o=.9;e.fillStyle="#04050c",e.beginPath(),e.arc(0,-92*o,18*o,0,6.283),e.fill(),e.fillRect(-17*o,-74*o,34*o,50*o),e.fillRect(-15*o,-26*o,12*o,32*o),e.fillRect(4*o,-26*o,12*o,32*o),e.fillRect(-25*o,-68*o,9*o,40*o),e.fillRect(17*o,-68*o,9*o,40*o),e.fillStyle="#7df3ff",e.globalAlpha=.5+.3*Math.sin(t*3),e.beginPath(),e.arc(3*o,-94*o,9*o,0,6.283),e.fill(),e.globalAlpha=1;let l=e.createLinearGradient(-6,-60,80,40);l.addColorStop(0,"rgba(190,235,255,0.35)"),l.addColorStop(1,"rgba(190,235,255,0)"),e.fillStyle=l,e.beginPath(),e.moveTo(2,-60),e.lineTo(34,-34),e.lineTo(112,2),e.lineTo(38,-8),e.lineTo(2,-46),e.closePath(),e.fill(),e.restore();for(let c=0;c<6;c++)e.fillStyle=`rgba(160,210,230,${.3-c*.04})`,e.beginPath(),e.ellipse(700-c*46,628+c%2*9-c*2,12,5,-.2,0,6.283),e.fill()}scene8(e,t,i){let n=e.createLinearGradient(0,0,0,720);n.addColorStop(0,"#041020"),n.addColorStop(.6,"#0a2638"),n.addColorStop(1,"#050a16"),e.fillStyle=n,e.fillRect(0,0,1280,720),e.save(),e.translate(640,330);for(let o=0;o<5;o++){let l=90+o*70+t*24%70;e.strokeStyle=`rgba(95,232,255,${.22*(1-(l-90)%70/70)})`,e.lineWidth=2,e.beginPath(),e.arc(0,0,l,0,6.283),e.stroke()}let r=e.createRadialGradient(0,0,10,0,0,380);r.addColorStop(0,"rgba(95,232,255,0.2)"),r.addColorStop(1,"rgba(95,232,255,0)"),e.fillStyle=r,e.beginPath(),e.arc(0,0,380,0,6.283),e.fill(),e.strokeStyle="#62e8ff",e.lineWidth=3,e.beginPath(),e.moveTo(-190,20),e.lineTo(-90,20),e.lineTo(-64,-24),e.lineTo(-34,52),e.lineTo(-4,-44),e.lineTo(28,30),e.lineTo(56,4),e.lineTo(86,20),e.lineTo(190,20),e.stroke(),e.fillStyle="#ffb454",e.beginPath(),e.moveTo(0,-170),e.lineTo(16,-140),e.lineTo(0,-110),e.lineTo(-16,-140),e.closePath(),e.fill(),e.restore(),e.textAlign="center",e.fillStyle="#eaf7ff",e.font="800 44px system-ui, sans-serif",e.fillText("SURVIVE.  EXPLORE.  SIGNAL HOME.",640,120+Math.sin(t*1.6)*2),e.font="500 22px system-ui, sans-serif",e.fillStyle="#9fd8ea",e.fillText("Crash site located.  Oxygen low.  The forest is listening.",640,160);let a=["01  RECOVER EMERGENCY SUPPLIES","02  BUILD A HABITAT","03  ACTIVATE THE BEACON"];e.font='600 22px "Courier New", monospace',e.textAlign="left";for(let o=0;o<a.length;o++)i<.15+o*.16||(e.fillStyle=o===0?"#ffcf7a":"#9ff4ff",e.fillText(a[o],380,560+o*36))}};var ll=class{constructor(){this.ctx=null,this.ready=!1,this.musicVol=.7,this.sfxVol=.85,this.scene="menu",this.night=0,this.beepTimer=0,this.breathTimer=0,this.padTimer=0,this.chordIndex=0,this.windFilter=null,this.windGain=null,this.padGain=null,this.padOsc=[],this.muted=!1}init(){if(this.ready){this.resume();return}try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.85,this.master.connect(t.destination),this.musicGain=t.createGain(),this.musicGain.gain.value=.02,this.musicGain.connect(this.master),this.sfxGain=t.createGain(),this.sfxGain.gain.value=this.sfxVol*.8,this.sfxGain.connect(this.master),this.ambGain=t.createGain(),this.ambGain.gain.value=1e-4,this.ambGain.connect(this.master);let i=t.sampleRate*2;this.noiseBuf=t.createBuffer(1,i,t.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let c=0;c<i;c++)n[c]=Math.random()*2-1;let r=t.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=320,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.11,r.connect(this.windFilter).connect(this.windGain).connect(this.ambGain),r.start(),this.padGain=t.createGain(),this.padGain.gain.value=.1;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=420,a.Q.value=1.2,this.padGain.connect(a).connect(this.musicGain);for(let c of[55,82.41,110,164.8]){let h=t.createOscillator();h.type=c>140?"triangle":"sine",h.frequency.value=c;let d=t.createGain();d.gain.value=c>140?.07:.18,h.connect(d).connect(this.padGain),h.start(),this.padOsc.push(h)}let o=t.createOscillator();o.frequency.value=.07;let l=t.createGain();l.gain.value=.045,o.connect(l).connect(this.padGain.gain),o.start(),this.ready=!0,this.setScene(this.scene,!0)}catch{this.ready=!1}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.ready&&this.setScene(this.scene,!0)}setScene(e,t){if(this.scene===e&&!t||(this.scene=e,this.resume(),!this.ready))return;let i=this.ctx.currentTime,n=e==="menu"?.55:e==="game"?.34:.12,r=e==="game"?.42:e==="menu"?.16:.06;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setTargetAtTime(n*this.musicVol,i,.8),this.ambGain.gain.cancelScheduledValues(i),this.ambGain.gain.setTargetAtTime(r*this.musicVol,i,.6),this.sfxGain.gain.setTargetAtTime(this.sfxVol*.8,i,.1)}tone(e,t,i="sine",n=.2,r=0,a=null,o=null){if(this.ready)try{let l=this.ctx,c=l.currentTime+r,h=l.createOscillator();h.type=i,h.frequency.setValueAtTime(e,c),a&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+t);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),c+Math.min(.02,t*.2)),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(d).connect(o||this.sfxGain),h.start(c),h.stop(c+t+.05)}catch{}}noise(e,t=.2,i=800,n=1,r="lowpass",a=0,o=null){if(this.ready)try{let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;let d=l.createBiquadFilter();d.type=r,d.frequency.value=i,d.Q.value=n;let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.015),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(d).connect(u).connect(o||this.sfxGain),h.start(c),h.stop(c+e+.05)}catch{}}sfx(e,t={}){if(!this.ready)return;let i=t.dist??0,n=i>0?Math.max(.12,1-i/30):1;switch(e){case"ui":this.tone(620,.06,"triangle",.11,0,760);break;case"uiOpen":this.tone(380,.09,"sine",.1,0,640),this.tone(640,.1,"sine",.07,.05,820);break;case"deny":this.tone(160,.16,"square",.08,0,110);break;case"collect":this.tone(540,.09,"triangle",.14,0,800),this.tone(800,.12,"sine",.1,.06,1150);break;case"scan":this.tone(360,.55,"sine",.1,0,1100),this.tone(720,.5,"triangle",.05,.05,1600);break;case"scanDone":this.tone(660,.1,"sine",.15,0),this.tone(880,.1,"sine",.15,.1),this.tone(1320,.22,"sine",.13,.2);break;case"drone":this.tone(880,.08,"square",.05,0,990),this.tone(1175,.12,"sine",.08,.09);break;case"craft":this.noise(.12,.12,1800,1.2,"bandpass"),this.tone(320,.14,"triangle",.13,.05,480);break;case"craftDone":[523,659,784,1047].forEach((r,a)=>this.tone(r,.18,"triangle",.13,a*.09));break;case"build":this.noise(.22,.25,180,.8),this.tone(110,.25,"sawtooth",.13,0,70),this.tone(440,.2,"sine",.08,.12,660);break;case"step":this.noise(.055,.075*(t.run?1.3:1),t.run?380:260,.8);break;case"jump":this.tone(240,.16,"sine",.1,0,470);break;case"land":this.noise(.1,.16,140,.7);break;case"splash":this.noise(.25,.12,1200,.6,"bandpass");break;case"damage":this.noise(.2,.25,480,.6),this.tone(150,.22,"sawtooth",.16,0,62);break;case"eat":this.noise(.1,.1,900,1.5,"bandpass"),this.tone(300,.1,"triangle",.08,.06,380);break;case"drink":this.tone(280,.12,"sine",.1,0,420),this.tone(340,.12,"sine",.08,.13,500);break;case"heal":this.tone(440,.35,"sine",.1,0,880),this.tone(660,.35,"triangle",.06,.1,1100);break;case"pickup":this.tone(500,.07,"square",.06,0,700);break;case"mission":[523,659,784,1047,1319].forEach((r,a)=>this.tone(r,.3,"triangle",.14,a*.12)),this.tone(261,.9,"sine",.1,.1);break;case"oxygenWarn":this.tone(980,.1,"square",.08,0),this.tone(980,.1,"square",.08,.16);break;case"breath":this.noise(.7,.035,700,.5,"bandpass");break;case"beacon":[220,330,440,660,880].forEach((r,a)=>this.tone(r,.6,"sine",.1,a*.18));break;case"terminal":this.tone(220,.1,"square",.07,.1,440),this.tone(660,.3,"sine",.08,.25,990);break;case"creature_chirp":this.tone(760+Math.random()*180,.14,"sine",.1*n,0,1180);break;case"creature_flee":this.tone(620,.22,"triangle",.12*n,0,980);break;case"creature_alert":this.tone(140,.4,"sawtooth",.14*n,0,85),this.noise(.35,.08*n,320,1.2,"bandpass");break;case"creature_hunt":this.tone(95,.35,"sawtooth",.12*n,0,140);break;case"creature_attack":this.tone(170,.25,"sawtooth",.2*n,0,65),this.noise(.28,.16*n,500,.7);break;case"thunder":this.noise(1.6,.3,110,.6);break;default:break}}update(e,t){if(!this.ready||!t)return;if(this.padTimer-=e,this.padTimer<=0&&this.scene!=="paused"){this.padTimer=this.scene==="menu"?1.35:2.6;let n=[[220,277.2,329.6,415.3,493.9],[196,246.9,293.7,370,440],[246.9,311.1,370,466.2,554.4]],r=n[this.chordIndex++%n.length];for(let a=0;a<3;a++){let o=r[(a*2+this.chordIndex)%r.length]*(this.scene==="menu"?1:1.5);this.tone(o,2.3,"sine",.035,a*.35,null,this.musicGain)}}if(this.scene!=="game")return;let i=t.vitals;if(this.breathTimer-=e,this.breathTimer<=0){let n=i.oxygen<25?1.3:3.6;this.breathTimer=n,this.noise(n*.22,i.oxygen<25?.06:.028,i.oxygen<25?980:640,.6,"bandpass")}if(i.oxygen<25?(this.beepTimer-=e,this.beepTimer<=0&&(this.beepTimer=1.8,this.sfx("oxygenWarn"))):this.beepTimer=0,this.windFilter){let n=t.weather==="dust"?520:t.weather==="rain"?700:300+this.night*80;this.windFilter.frequency.setTargetAtTime(n+Math.sin(performance.now()*4e-4)*110,this.ctx.currentTime,.8),this.windGain.gain.setTargetAtTime(t.weather==="clear"?.11:.2,this.ctx.currentTime,.8)}}};var Zc="echoes_lps_save_v1",Ld=1,Jt=(s,e,t)=>Math.max(e,Math.min(t,s)),Jc=s=>Math.round(s*100)/100;function Kc(s={}){let e=Fn.some(i=>i.id===s.character)?s.character:"maya",t=rn[s.difficulty]?s.difficulty:"survival";return{version:Ld,character:e,difficulty:t,createdAt:Date.now(),savedAt:Date.now(),player:{x:0,z:9,yaw:0,pitch:-.2},vitals:{health:100,oxygen:100,energy:100,food:100,water:100,temp:50},inventory:{scanner:1},stats:{pickup:{},interact:{},scan:{},build:{},craft:{}},missionIndex:0,completedMissions:[],research:{},buildings:[],nodes:{},discoveredRegions:{crash:!0},flags:{flashlightOn:!1,droneLight:!0,droneAssist:!1,finaleSeen:!1,tutorialSeen:!1},droneBattery:100,weather:"clear",dayTime:.34,playTime:0,craftJob:null}}function cl(s){return Fn.find(e=>e.id===s.character)||Fn[0]}function jc(s){return{oxygenSave:0,coldResist:0,energyRegen:0,speed:0,...cl(s).perk}}function On(s,e){return(s.inventory[e]||0)>0}function Wr(s,e){return s.inventory[e]||0}function Xr(s,e,t=1){return!ii[e]||t<=0?0:(s.inventory[e]=Jt((s.inventory[e]||0)+Math.floor(t),0,999),s.inventory[e])}function hl(s,e,t=1){let i=s.inventory[e]||0;return i<t?!1:(i===t?delete s.inventory[e]:s.inventory[e]=i-t,!0)}function Qc(s,e){for(let[t,i]of Object.entries(e||{}))if((s.inventory[t]||0)<i)return!1;return!0}function Dd(s,e){if(!Qc(s,e))return!1;for(let[t,i]of Object.entries(e))hl(s,t,i);return!0}function Nd(s){return Object.entries(s.inventory).filter(([e,t])=>ii[e]&&t>0).map(([e,t])=>({id:e,qty:t,...ii[e]}))}function ul(s,e){return s.craftJob?{ok:!1,reason:s.craftJob.recipeId===e.id?"Crafting...":"Station busy"}:e.unique&&On(s,e.result)?{ok:!1,reason:"Already owned"}:Qc(s,e.mats)?{ok:!0,reason:""}:{ok:!1,reason:"Missing materials"}}function Ud(s,e){let t=bn.find(n=>n.id===e);if(!t)return{ok:!1,error:"Unknown recipe"};let i=ul(s,t);return i.ok?(Dd(s,t.mats),s.craftJob={recipeId:e,remain:t.time,total:t.time},{ok:!0,recipe:t}):{ok:!1,error:i.reason}}function Fd(s,e){let t=s.craftJob;if(!t||(t.remain-=e,t.remain>0))return null;let i=bn.find(r=>r.id===t.recipeId);if(s.craftJob=null,!i)return null;Xr(s,i.result,i.qty);let n=an(s,"craft",i.result,i.qty);return{recipe:i,missions:n}}function qr(s,e){let t=sn[e];if(!t)return{ok:!1,error:"Nothing to scan"};let i=!s.research[e];i&&(s.research[e]={scannedAt:Date.now()});let n=i?an(s,"scan",e,1):[];return{ok:!0,isNew:i,entry:t,missions:n}}var e_={repair_tool:"Passive tool. Use it at damaged lab terminals.",scanner:"Passive tool. Press SCAN near an object or creature.",habitat_panel:"Construction component. Spend it in the Build menu.",storage_kit:"Construction component. Spend it in the Build menu.",thermal_lining:"Passive upgrade active. It keeps you warmer in cold regions.",suit_upgrade:"Passive upgrade active. It lowers oxygen use and hazard damage.",scanner_upgrade:"Passive upgrade active. Your scan range is longer."};function Od(s,e){let t=ii[e];if(!t)return{ok:!1,error:"Unknown item"};if(Wr(s,e)<=0)return{ok:!1,error:"You do not have that item"};if(e==="flashlight")return s.flags.flashlightOn=!s.flags.flashlightOn,{ok:!0,message:s.flags.flashlightOn?"Flashlight on":"Flashlight off",toggleLight:!0};if(e==="expedition_log")return{ok:!0,message:t.desc,readLog:!0};if(!t.use)return{ok:!0,message:e_[e]||t.desc};let i=!1;for(let[n,r]of Object.entries(t.use))s.vitals[n]<100&&(s.vitals[n]=Jt(s.vitals[n]+r,0,100),i=!0);return i?(hl(s,e,1),{ok:!0,message:`Used ${t.name}`}):{ok:!1,error:"Those vitals are already full"}}function Yr(s){return Yt[s.missionIndex]||null}function dl(s,e){if(!e)return{current:0,count:1,done:!0};let t=e.objective;return{current:Math.min(t.count,s.stats[t.type]?.[t.target]||0),count:t.count,done:(s.stats[t.type]?.[t.target]||0)>=t.count}}function an(s,e,t,i=1){return s.stats[e]||(s.stats[e]={}),s.stats[e][t]=(s.stats[e][t]||0)+i,t_(s)}function t_(s){let e=[],t=0;for(;s.missionIndex<Yt.length&&t++<Yt.length+1;){let i=Yt[s.missionIndex];if(!dl(s,i).done)break;s.completedMissions.push({id:i.id,time:Date.now()}),s.missionIndex+=1;for(let[n,r]of Object.entries(i.reward||{}))Xr(s,n,r);e.push(i),i.id==="m10"&&(s.flags.gameComplete=!0)}return e}function $r(s,e){let t=kt[e];return t?Qc(s,t.cost)?"":"Not enough materials":"Unknown structure"}function eh(s,e,t,i,n=.5){let r=kt[e];if(!r)return"Unknown structure";let a=$r(s,e);if(a)return a;if(Math.hypot(t,i)>Ve.radius-4)return"Too close to the world edge";for(let o of s.buildings){let l=kt[o.type];if(l&&Math.hypot(t-o.x,i-o.z)<r.radius+l.radius+n)return"Too close to another structure"}return""}function Bd(s,e,t,i,n=0){let r=kt[e];if(!r)return{ok:!1,error:"Unknown structure"};let a=eh(s,e,t,i);if(a)return{ok:!1,error:a};Dd(s,r.cost);let o={id:"b"+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36),type:e,x:Jc(t),z:Jc(i),yaw:Jc(n),placedAt:Date.now()};s.buildings.push(o);let l=an(s,"build",e,1);return{ok:!0,building:o,missions:l}}function kd(s,e,t={}){if(e<=0)return{damage:0,died:!1};let i=s.vitals,n=rn[s.difficulty]||rn.survival,r=jc(s),a=On(s,"suit_upgrade"),o=!!t.sprinting;if(s.playTime+=e,t.sheltered||t.nearOxygen)i.oxygen+=10*e;else{let h=.24*(o?1.55:1)*(1-r.oxygenSave)*(a?.8:1)*n.drain;s.weather==="dust"&&(h*=1.18),i.oxygen-=h*e}t.nearEnergy?i.energy+=7*e:o?i.energy-=1.15*e:i.energy+=1.5*(1+r.energyRegen)*(i.food>15?1:.3)*e,i.food-=.075*n.drain*e*(o?1.25:1),i.water-=.115*n.drain*e*(o?1.2:1)*(t.inWater?1.1:1);let l=50;l+=(t.regionTemp||0)*.9,l-=(t.nightFactor||0)*9,s.weather==="rain"&&(l-=6),s.weather==="dust"&&(l-=9),t.inWater&&(l-=7),l+=(On(s,"thermal_lining")?14:0)+r.coldResist,t.nearEnergy&&(l+=18),t.sheltered&&(l+=20),l=Jt(l,0,100),i.temp+=Jt(l-i.temp,-.4*e,.4*e);let c=0;return i.oxygen<=0&&(c+=6),i.food<=0&&(c+=1.2),i.water<=0&&(c+=2),(i.temp<16||i.temp>84)&&(c+=2.2),c>0&&(i.health-=c*n.damage*(a?.8:1)*e),i.health=Jt(i.health,0,100),i.oxygen=Jt(i.oxygen,0,100),i.energy=Jt(i.energy,0,100),i.food=Jt(i.food,0,100),i.water=Jt(i.water,0,100),i.temp=Jt(i.temp,0,100),{damage:c*e,died:i.health<=0}}function zd(s){let e=s.buildings.find(t=>t.type==="habitat");s.player.x=e?e.x+2.5:0,s.player.z=e?e.z+2.5:9,s.vitals.health=60,s.vitals.oxygen=70,s.vitals.energy=60,s.vitals.food=Math.max(s.vitals.food,45),s.vitals.water=Math.max(s.vitals.water,45),s.vitals.temp=50}function Gd(s){return s.savedAt=Date.now(),JSON.stringify(s)}function At(s,e,t,i){return typeof s=="number"&&Number.isFinite(s)?Jt(s,e,t):i}function Hd(s){let e;try{e=typeof s=="string"?JSON.parse(s):s}catch{return null}if(!e||typeof e!="object"||e.version!==Ld||!e.vitals||!e.player||typeof e.inventory!="object")return null;let t=Kc({character:e.character,difficulty:e.difficulty});t.createdAt=At(e.createdAt,0,1e15,Date.now()),t.savedAt=At(e.savedAt,0,1e15,Date.now()),t.player={x:At(e.player.x,-115,115,0),z:At(e.player.z,-115,115,9),yaw:At(e.player.yaw,-1e4,1e4,0),pitch:At(e.player.pitch,-1.3,1.3,-.2)},t.vitals={health:At(e.vitals.health,1,100,100),oxygen:At(e.vitals.oxygen,0,100,100),energy:At(e.vitals.energy,0,100,100),food:At(e.vitals.food,0,100,100),water:At(e.vitals.water,0,100,100),temp:At(e.vitals.temp,0,100,50)},t.inventory={};for(let[i,n]of Object.entries(e.inventory||{}))ii[i]&&typeof n=="number"&&Number.isFinite(n)&&n>0&&(t.inventory[i]=Jt(Math.floor(n),1,999));t.inventory.scanner||(t.inventory.scanner=1);for(let i of["pickup","interact","scan","build","craft"])if(t.stats[i]={},e.stats&&e.stats[i]&&typeof e.stats[i]=="object")for(let[n,r]of Object.entries(e.stats[i]))typeof r=="number"&&Number.isFinite(r)&&r>=0&&(t.stats[i][n]=Math.min(Math.floor(r),9999));if(t.missionIndex=Jt(Math.floor(At(e.missionIndex,0,Yt.length,0)),0,Yt.length),t.completedMissions=Array.isArray(e.completedMissions)?e.completedMissions.filter(i=>i&&Yt.some(n=>n.id===i.id)).map(i=>({id:i.id,time:At(i.time,0,1e15,Date.now())})):[],t.research={},e.research&&typeof e.research=="object")for(let i of Object.keys(e.research))sn[i]&&(t.research[i]={scannedAt:At(e.research[i]?.scannedAt,0,1e15,Date.now())});if(t.buildings=[],Array.isArray(e.buildings))for(let i of e.buildings)!i||!kt[i.type]||!Number.isFinite(i.x)||!Number.isFinite(i.z)||Math.hypot(i.x,i.z)>115||t.buildings.push({id:String(i.id||"b"+t.buildings.length),type:i.type,x:Jt(i.x,-115,115),z:Jt(i.z,-115,115),yaw:At(i.yaw,-1e4,1e4,0),placedAt:At(i.placedAt,0,1e15,Date.now())});if(t.nodes={},e.nodes&&typeof e.nodes=="object")for(let[i,n]of Object.entries(e.nodes))n===!0&&(t.nodes[i]=!0);if(t.discoveredRegions={crash:!0},e.discoveredRegions&&typeof e.discoveredRegions=="object")for(let i of ui)e.discoveredRegions[i.id]===!0&&(t.discoveredRegions[i.id]=!0);if(t.flags={...t.flags},e.flags&&typeof e.flags=="object")for(let i of Object.keys(t.flags))typeof e.flags[i]=="boolean"&&(t.flags[i]=e.flags[i]);return t.droneBattery=At(e.droneBattery,0,100,100),t.weather=["clear","rain","dust"].includes(e.weather)?e.weather:"clear",t.dayTime=At(e.dayTime,0,1,.34),t.playTime=At(e.playTime,0,1e9,0),t.craftJob=null,e.craftJob&&bn.some(i=>i.id===e.craftJob.recipeId)&&(t.craftJob={recipeId:e.craftJob.recipeId,remain:Jt(At(e.craftJob.remain,0,30,.1),0,30),total:Jt(At(e.craftJob.total,.1,30,1),.1,30)}),t}var dt=s=>document.getElementById(s),Vd=s=>"#"+s.toString(16).padStart(6,"0"),ht=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ih={clear:"Clear Skies",rain:"Acid Rain",dust:"Dust Storm"};function th(s,e=!1){return`<div class="${e?"detail-icon":"item-icon"} cat-${s.cat}">${ht(s.icon)}</div>`}function Wd(s,e){return Object.entries(s).map(([t,i])=>{let n=Wr(e,t);return`<span class="chip ${n>=i?"":"miss"}" title="${ht(ii[t]?.name||t)}">${ht(ii[t]?.name||t)} ${n}/${i}</span>`}).join("")}function Xd(s,e){s.innerHTML=Fn.map(i=>`
    <button class="char-card ${i.id===e?"selected":""}" data-action="selectChar" data-id="${i.id}" style="--suit:${Vd(i.suit)};--accent:${Vd(i.accent)}">
      <div class="char-avatar"></div>
      <div class="char-name">${ht(i.name)}</div>
      <div class="char-role">${ht(i.role)}</div>
      <div class="char-perk">${ht(i.perkLabel)}</div>
      <div class="char-desc">${ht(i.desc)}</div>
    </button>`).join("");let t=dt("diffBtns");t&&(t.innerHTML=Object.entries(rn).map(([i,n])=>`<button data-action="selectDiff" data-id="${i}" class="${i===(window.__echoesDiff||"survival")?"active":""}" title="${ht(n.desc)}">${ht(n.label.toUpperCase())}</button>`).join(""))}var fl=class{constructor(e){this.g=e,this.hudAcc=0,this.mapAcc=0}updateHUD(e,t=!1){if(this.hudAcc+=e,!t&&this.hudAcc<.1)return;this.hudAcc=0;let i=this.g,n=i.state;if(!n)return;let r=n.vitals,a=(_,b,M,A)=>{let w=dt(_+"Fill"),x=dt(_+"Val");if(!w)return;w.style.width=Math.max(0,Math.min(100,b))+"%",x.textContent=M;let T=w.closest(".vital");T&&T.classList.toggle("low",!!A)};a("health",r.health,Math.round(r.health),r.health<25),a("oxygen",r.oxygen,Math.round(r.oxygen),r.oxygen<25),a("energy",r.energy,Math.round(r.energy),r.energy<15),a("food",r.food,Math.round(r.food),r.food<20),a("water",r.water,Math.round(r.water),r.water<20);let o=r.temp<22||r.temp>78;a("temp",r.temp,Math.round(r.temp),o);let l=n.player,c=i.playerPos.x,h=i.playerPos.z,d=Gr(c,h);dt("regionName").textContent=i.insideRegion?d.name:"Uncharted Wilds";let u=n.dayTime*24,p=String(Math.floor(u)).padStart(2,"0"),m=String(Math.floor(u%1*60)).padStart(2,"0");dt("envTime").textContent=`${p}:${m}`,dt("envWeather").textContent=ih[n.weather]||"Clear",dt("envDay").textContent="Day "+String(Math.floor(n.playTime/600)+1).padStart(2,"0");let y=Yr(n),g=i.getWaypoint();if(y){let _=dl(n,y);dt("missionIndex").textContent=`${String(n.missionIndex+1).padStart(2,"0")} / ${Yt.length}`,dt("missionTitle").textContent=y.title,dt("missionObjective").textContent=y.objective.label,dt("missionCount").textContent=`${_.current}/${_.count}`,dt("missionFill").style.width=_.current/_.count*100+"%",dt("missionDist").textContent=g?`${y.objective.type==="build"?"Build near you":"Waypoint"} \u2022 ${Math.round(Math.hypot(g.x-c,g.z-h))} m`:"Explore the planet"}else dt("missionIndex").textContent=`${Yt.length} / ${Yt.length}`,dt("missionTitle").textContent="Signal Home",dt("missionObjective").textContent="All missions complete. Continue exploring ECHO-7.",dt("missionCount").textContent="\u2713",dt("missionFill").style.width="100%",dt("missionDist").textContent="Free exploration";dt("droneText").textContent=Math.round(n.droneBattery)+"%",dt("droneFill").style.width=Math.max(0,n.droneBattery)+"%",dt("btnDroneLight").classList.toggle("active",!!n.flags.droneLight),dt("btnDrone").classList.toggle("active",!!n.flags.droneAssist),dt("btnSprint").classList.toggle("active",i.input.sprintToggle),dt("btnCrouch").classList.toggle("active",i.crouch);let f=dt("vignette");f.classList.toggle("low-health",r.health<25),f.classList.toggle("cold",r.temp<25),f.classList.toggle("hot",r.temp>75),dt("lowO2").classList.toggle("show",r.oxygen<25)}renderPanel(e){let t=this.g,i=t.state,n={inventory:["SUIT STORAGE","INVENTORY"],crafting:["FABRICATION","CRAFTING"],build:["HABITAT NETWORK","BASE BUILDING"],map:["NAVIGATION","WORLD MAP"],journal:["EXPEDITION LOG","MISSION JOURNAL"],research:["XENO-DATABASE","RESEARCH DATABASE"],settings:["SYSTEM","SETTINGS"],textModal:["RECOVERED ECHO LOG","ECHO LOG"]},[r,a]=n[e]||["SUIT INTERFACE","PANEL"],o="";return e==="inventory"?o=this.inventoryHTML():e==="crafting"?o=this.craftingHTML():e==="build"?o=this.buildHTML():e==="map"?o=this.mapHTML():e==="journal"?o=this.journalHTML():e==="research"?o=this.researchHTML():e==="settings"?o=this.settingsHTML():e==="textModal"&&(o=`<div class="log-title">${ht(i._logTitle||"")}</div><p class="log-text">${ht(i._logText||"")}</p><div class="panel-actions"><button class="btn primary small" data-action="panelClose">CLOSE</button></div>`),{kicker:r,title:a,body:o,textMode:e==="textModal"}}inventoryHTML(){let e=this.g,t=e.state,i=e.uiState,n=Nd(t),r=["All",...il];r.includes(i.invFilter)||(i.invFilter="All");let a=n.filter(u=>i.invFilter==="All"||u.cat===i.invFilter).sort((u,p)=>il.indexOf(u.cat)-il.indexOf(p.cat)||u.name.localeCompare(p.name));a.some(u=>u.id===i.invSelected)||(i.invSelected=a[0]?.id||null);let o=a.find(u=>u.id===i.invSelected)||null,l=bn.filter(u=>ul(t,u).ok).length,c=r.map(u=>`<button class="tab ${u===i.invFilter?"active":""}" data-action="invFilter" data-id="${u}">${u.toUpperCase()}</button>`).join(""),h=a.map(u=>`<button class="item-card ${u.id===i.invSelected?"selected":""}" data-action="invSelect" data-id="${u.id}">${th(u)}<div class="item-meta"><div class="item-name">${ht(u.name)}</div><div class="item-qty">\xD7 ${u.qty}</div></div></button>`).join(""),d='<div class="empty-state">No items in this category.<br>Explore, collect and craft to fill your pack.</div>';if(o){let u=o.id==="flashlight"?t.flags.flashlightOn?"TURN FLASHLIGHT OFF":"TURN FLASHLIGHT ON":o.id==="expedition_log"?"READ LOG":o.use?"USE ITEM":"INSPECT";d=`<div class="detail-card">
        <div class="detail-top">${th(o,!0)}<div><div class="detail-name">${ht(o.name)}</div><div class="detail-cat">${ht(o.cat)}</div></div></div>
        <div class="detail-qty">IN PACK: ${o.qty}${o.use?" \u2022 CONSUMABLE":" \u2022 REUSABLE"}</div>
        <div class="detail-desc">${ht(o.desc)}</div>
        <button class="btn primary full" data-action="useItem" data-id="${o.id}">${u}</button>
      </div>`}return`<div class="inv-layout">
      <div>
        <div class="tabs">${c}</div>
        <div class="item-grid">${h||'<div class="empty-state">Nothing here yet.</div>'}</div>
        <div class="inv-foot"><span class="note">${n.length} item types \u2022 ${l} recipe${l===1?"":"s"} ready to craft</span>
        <span><button class="btn ghost small" data-action="openCraftingFromInv">CRAFTING \u203A</button></span></div>
      </div>${d}</div>`}craftingHTML(){let e=this.g.state,t=e.craftJob,i="";if(t){let r=bn.find(a=>a.id===t.recipeId);i=`<div class="job-bar"><span>FABRICATING: ${ht(ii[r?.result]?.name||t.recipeId)}</span><div class="bar"><div class="fill" id="craftJobFill" style="width:${Math.round((1-t.remain/t.total)*100)}%"></div></div><span id="craftJobRemain">${Math.max(0,t.remain).toFixed(1)}s</span></div>`}let n=bn.map(r=>{let a=ii[r.result],o=ul(e,r),l=Wd(r.mats,e),c=o.ok?"CRAFT":o.reason==="Already owned"?"OWNED":o.reason==="Crafting..."?"CRAFTING":o.reason==="Station busy"?"BUSY":"MISSING";return`<div class="recipe">${th(a)}<div><div class="recipe-name">${ht(a.name)}${r.qty>1?" \xD7"+r.qty:""}</div><div class="recipe-sub">${r.time.toFixed(1)}s \u2022 ${ht(a.desc)}</div></div><div class="chips">${l}</div><button class="btn small ${o.ok?"primary":"ghost"} ${o.ok?"":"disabled"}" data-action="craft" data-id="${r.id}">${c}</button></div>`}).join("");return`${i}<div class="note" style="margin-bottom:8px">Crafting continues while you explore. Equipment upgrades are passive once crafted.</div>${n}`}buildHTML(){let e=this.g.state,t=Md.map(i=>{let n=kt[i],r=e.buildings.filter(o=>o.type===i).length,a=$r(e,i);return`<div class="build-card"><div class="build-head"><div class="build-icon">${n.icon}</div><div><div class="build-name">${ht(n.name)}</div><div class="note">Built: ${r}${a?"":" \u2022 Ready"}</div></div></div><div class="build-desc">${ht(n.desc)}</div><div class="chips">${Wd(n.cost,e)}</div><button class="btn small ${a?"ghost disabled":"primary"}" data-action="selectBuilding" data-id="${i}">${a?"MISSING MATERIALS":"SELECT & PLACE"}</button></div>`}).join("");return`<div class="note" style="margin-bottom:9px">Choose a structure, then rotate and place it in the world. Obstacles, water and uneven ground block placement. Structures persist in your save. Current structures: <b>${e.buildings.length}</b>.</div><div class="build-grid">${t}</div>`}mapHTML(){let e=this.g.state;return`<div class="map-wrap"><canvas id="mapCanvas" width="900" height="600"></canvas><div class="map-legend">
      <h4>LEGEND</h4>
      <div class="legend-row"><span class="lg player"></span>Your position</div>
      <div class="legend-row"><span class="lg mission"></span>Active mission waypoint</div>
      <div class="legend-row"><span class="lg base"></span>Your base structures</div>
      <div class="legend-row"><span class="lg research"></span>Surveyed research sites</div>
      <div class="legend-row"><span class="lg region"></span>Discovered region</div>
      <p class="note" style="margin:6px 0 0">Unexplored zones stay dark until you enter them. Track the orange diamond to reach your mission objective.</p>
      <div class="map-progress">REGIONS ${ui.filter(i=>e.discoveredRegions[i.id]).length}/${ui.length}<br>STRUCTURES ${e.buildings.length}<br>RESEARCH ${Object.keys(e.research).length}/${Object.keys(sn).length}</div>
    </div></div>`}journalHTML(){let e=this.g,t=e.state,i="";Yt.forEach((h,d)=>{let u=d<t.missionIndex,p=d===t.missionIndex,m=dl(t,h);p?i+=`<div class="mission-item current"><div class="mission-head"><span class="m-status">ACTIVE</span><span class="m-title">${ht(h.title)}</span></div><div class="m-desc">${ht(h.desc)}</div><div class="m-prog"><div class="bar"><div class="fill" style="width:${Math.round(m.current/m.count*100)}%"></div></div><span>${m.current}/${m.count}</span></div><div class="m-reward">Reward: ${ht(h.rewardText)}</div></div>`:u?i+=`<div class="mission-item done"><div class="mission-head"><span class="m-status">\u2713 DONE</span><span class="m-title">${ht(h.title)}</span></div><div class="m-reward" style="margin-left:54px">Reward claimed: ${ht(h.rewardText)}</div></div>`:i+=`<div class="mission-item locked"><div class="mission-head"><span class="m-status">LOCKED</span><span class="m-title">Mission ${String(d+1).padStart(2,"0")}</span></div><div class="m-desc">Complete the previous objective to unlock this mission.</div></div>`});let n=[...new Set(Object.values(Gs).map(h=>h.scan))],r=n.filter(h=>t.research[h]).length,a=ui.filter(h=>t.discoveredRegions[h.id]).length,o=Object.keys(t.research).length,l=Object.keys(sn).length,c=t.buildings.length;return i+=`<div class="optional-box"><h4>OPTIONAL EXPLORATION GOALS</h4>
      <div class="opt-row"><span>Scan every alien species</span><b>${r}/${n.length}</b></div>
      <div class="opt-row"><span>Discover all seven world regions</span><b>${a}/${ui.length}</b></div>
      <div class="opt-row"><span>Complete the research database</span><b>${o}/${l}</b></div>
      <div class="opt-row"><span>Raise a base of five structures</span><b>${Math.min(c,5)}/5</b></div>
    </div>`,i}researchHTML(){let e=this.g.state,t=Object.keys(sn).length,i=Object.keys(e.research).length,n=Object.entries(sn).map(([r,a])=>!e.research[r]?'<div class="research-card locked"><div class="r-cat">UNIDENTIFIED</div><div class="r-name">???</div><div class="r-text">Scan this object or creature in the world to add its entry to the database.</div></div>':`<div class="research-card"><div class="r-cat">${ht(a.cat)}</div><div class="r-name">${ht(a.name)}</div><div class="r-text">${ht(a.text)}</div></div>`).join("");return`<div class="research-meta"><span class="note">Use SCAN near resources, creatures and landmarks. The drone can scan distant objects for you.</span><div class="bar"><div class="fill" style="width:${Math.round(i/t*100)}%"></div></div><span class="note" style="font-family:var(--mono);color:var(--cyan)">${i}/${t}</span></div><div class="research-grid">${n}</div>`}settingsHTML(){let e=this.g.settings,t=(n,r,a)=>`<select data-setting="${n}">${a.map(([o,l])=>`<option value="${o}" ${String(r)===String(o)?"selected":""}>${l}</option>`).join("")}</select>`,i=(n,r,a,o,l,c,h)=>`<div class="set-row"><label>${r}</label><input type="range" data-setting="${n}" min="${o}" max="${l}" step="${c}" value="${a}"><span class="set-val" data-for="${n}">${h(a)}</span></div>`;return`<div class="settings-grid">
      <div class="set-row"><label>Graphics Quality</label>${t("quality",e.quality,[["low","LOW - best performance"],["medium","MEDIUM - balanced"],["high","HIGH - sharpest"]])}</div>
      <div class="set-row"><label>Frame Rate</label>${t("fps",e.fps,[["30","30 FPS - battery saver"],["60","60 FPS - smooth"]])}</div>
      <div class="set-row"><label>Camera View</label>${t("firstPerson",e.firstPerson,[["false","Third Person"],["true","First Person"]])}</div>
      <div class="set-row"><label>Control Layout</label>${t("controlLayout",e.controlLayout,[["right","Right-handed"],["left","Left-handed"]])}</div>
      ${i("music","Music Volume",Math.round(e.music*100),0,100,1,n=>n+"%")}
      ${i("sfx","SFX Volume",Math.round(e.sfx*100),0,100,1,n=>n+"%")}
      ${i("sensitivity","Look Sensitivity",Math.round(e.sensitivity*100),40,200,5,n=>n+"%")}
      ${i("camDistance","Camera Distance",Math.round(e.camDistance*10),45,90,1,n=>(n/10).toFixed(1)+"m")}
      <div class="set-row"><label>Camera Shake</label>${t("cameraShake",e.cameraShake,[["true","On"],["false","Off"]])}</div>
      <div class="set-row"><label>Language</label>${t("language",e.language,[["en","English"]])}</div>
    </div>
    <div class="settings-foot"><span class="note">Changes apply immediately and save automatically. Sliders also work with touch. Language: English is the supported language in v1.0.</span><button class="btn ghost small" data-action="resetSettings">RESET SETTINGS</button></div>`}drawMinimap(e){let t=this.g,i=t.state;if(!i||!e)return;let n=e.getContext("2d"),r=e.width,a=r/2,o=a-3,l=t.playerPos.x,c=t.playerPos.z,h=46,d=(a-8)/h;n.clearRect(0,0,r,r),n.save(),n.beginPath(),n.arc(a,a,o,0,6.283),n.clip(),n.fillStyle="#04111d",n.fillRect(0,0,r,r),n.strokeStyle="rgba(98,232,255,0.07)",n.lineWidth=1;for(let f=-3;f<=3;f++)n.beginPath(),n.moveTo(a+f*34,0),n.lineTo(a+f*34,r),n.stroke(),n.beginPath(),n.moveTo(0,a+f*34),n.lineTo(r,a+f*34),n.stroke();let u=f=>a+(f-l)*d,p=f=>a+(f-c)*d,m=Ve.lake;n.fillStyle="rgba(50,170,215,0.4)",n.beginPath(),n.arc(u(m.x),p(m.z),m.r*d,0,6.283),n.fill();for(let f of ui)i.discoveredRegions[f.id]&&(n.fillStyle=f.color+"22",n.strokeStyle=f.color+"66",n.lineWidth=1.2,n.beginPath(),n.arc(u(f.x),p(f.z),f.r*d,0,6.283),n.fill(),n.stroke());for(let f of i.buildings){n.fillStyle="#62e8ff";let _=u(f.x),b=p(f.z);n.fillRect(_-4,b-4,8,8),n.strokeStyle="#03121c",n.lineWidth=1,n.strokeRect(_-4,b-4,8,8)}let y=this.researchPoints(i);for(let f of y)n.fillStyle="#b58cff",n.beginPath(),n.arc(u(f.x),p(f.z),3.5,0,6.283),n.fill();let g=t.getWaypoint();if(g){let f=(g.x-l)*d,_=(g.z-c)*d,b=Math.hypot(f,_),M=a-12;b>M&&(f=f/b*M,_=_/b*M),n.save(),n.translate(a+f,a+_),n.rotate(Math.PI/4),n.fillStyle="#ffb454",n.fillRect(-5,-5,10,10),n.strokeStyle="#2a1602",n.lineWidth=1.5,n.strokeRect(-5,-5,10,10),n.restore()}n.save(),n.translate(a,a),n.rotate(Math.PI-i.player.yaw),n.fillStyle="#4ff0c0",n.beginPath(),n.moveTo(0,-11),n.lineTo(7.5,8),n.lineTo(0,4),n.lineTo(-7.5,8),n.closePath(),n.fill(),n.strokeStyle="#04141c",n.lineWidth=1.5,n.stroke(),n.restore(),n.restore(),n.strokeStyle="rgba(98,232,255,0.35)",n.lineWidth=3,n.beginPath(),n.arc(a,a,o,0,6.283),n.stroke()}researchPoints(e){let t=[];if(e.research.wreck&&t.push({x:Oe.wreck.x,z:Oe.wreck.z}),e.research.beacon&&t.push({x:Oe.beacon.x,z:Oe.beacon.z}),e.research.lab_terminal&&t.push({x:42,z:42.5}),e.research.ruins_monolith&&t.push({x:-2,z:-56}),e.research.ruins_device&&t.push({x:Oe.ruins_device.x,z:Oe.ruins_device.z}),e.research.signal_obelisk&&t.push({x:Oe.signal_obelisk.x,z:Oe.signal_obelisk.z}),e.research.expedition_cache)for(let i of["echo_lab","echo_cavern","echo_ruins"])e.nodes["int_"+i]||t.push({x:Oe[i].x,z:Oe[i].z});return t}drawMap(e){let t=this.g,i=t.state;if(!i||!e)return;let n=e.getContext("2d"),r=e.width,a=e.height,o=2.38,l=r/2,c=a/2,h=2,d=-6,u=b=>l+(b-h)*o,p=b=>c+(b-d)*o;n.clearRect(0,0,r,a);let m=n.createRadialGradient(l,c,40,l,c,480);m.addColorStop(0,"#0b2438"),m.addColorStop(1,"#030b16"),n.fillStyle=m,n.fillRect(0,0,r,a),n.strokeStyle="rgba(98,232,255,0.07)",n.lineWidth=1;for(let b=-120;b<=120;b+=20)n.beginPath(),n.moveTo(u(b),p(-116)),n.lineTo(u(b),p(110)),n.stroke(),n.beginPath(),n.moveTo(u(-116),p(b)),n.lineTo(u(118),p(b)),n.stroke();n.strokeStyle="rgba(120,210,240,0.35)",n.lineWidth=2,n.setLineDash([10,7]),n.beginPath(),n.arc(u(0),p(0),Ve.radius*o,0,6.283),n.stroke(),n.setLineDash([]);let y=Ve.lake;n.fillStyle="rgba(45,165,215,0.42)",n.strokeStyle="rgba(120,225,255,0.6)",n.lineWidth=2,n.beginPath(),n.arc(u(y.x),p(y.z),y.r*o,0,6.283),n.fill(),n.stroke();for(let b of ui)i.discoveredRegions[b.id]&&(n.fillStyle=b.color+"20",n.strokeStyle=b.color+"88",n.lineWidth=1.6,n.setLineDash([5,5]),n.beginPath(),n.arc(u(b.x),p(b.z),b.r*o,0,6.283),n.fill(),n.stroke(),n.setLineDash([]),n.fillStyle="#dff4ff",n.font="700 15px system-ui, sans-serif",n.textAlign="center",n.shadowColor="#000",n.shadowBlur=6,n.fillText(b.name,u(b.x),p(b.z)+5),n.shadowBlur=0);for(let b of this.researchPoints(i))n.fillStyle="#b58cff",n.beginPath(),n.arc(u(b.x),p(b.z),6,0,6.283),n.fill(),n.strokeStyle="#1a0b34",n.lineWidth=2,n.stroke();for(let b of i.buildings)n.fillStyle="#62e8ff",n.fillRect(u(b.x)-5,p(b.z)-5,10,10),n.strokeStyle="#03121c",n.lineWidth=1.5,n.strokeRect(u(b.x)-5,p(b.z)-5,10,10);let g=t.getWaypoint();if(g){let b=u(g.x),M=p(g.z);n.strokeStyle="rgba(255,180,84,0.45)",n.lineWidth=2,n.beginPath(),n.arc(b,M,18+4*Math.sin(performance.now()*.004),0,6.283),n.stroke(),n.save(),n.translate(b,M),n.rotate(Math.PI/4),n.fillStyle="#ffb454",n.fillRect(-8,-8,16,16),n.strokeStyle="#2a1602",n.lineWidth=2,n.strokeRect(-8,-8,16,16),n.restore(),n.fillStyle="#ffe3b8",n.font="700 13px system-ui, sans-serif",n.textAlign="center",n.shadowColor="#000",n.shadowBlur=6,n.fillText(g.title,b,M-22),n.shadowBlur=0}let f=u(t.playerPos.x),_=p(t.playerPos.z);n.save(),n.translate(f,_),n.rotate(Math.PI-i.player.yaw),n.fillStyle="#4ff0c0",n.beginPath(),n.moveTo(0,-16),n.lineTo(10,11),n.lineTo(0,6),n.lineTo(-10,11),n.closePath(),n.fill(),n.strokeStyle="#03141a",n.lineWidth=2,n.stroke(),n.restore(),n.fillStyle="#4ff0c0",n.font="800 13px system-ui, sans-serif",n.textAlign="center",n.shadowColor="#000",n.shadowBlur=6,n.fillText("YOU",f,_+30),n.shadowBlur=0,n.fillStyle="rgba(255,180,84,0.9)",n.font="800 16px system-ui, sans-serif",n.textAlign="left",n.fillText("N \u2191",18,30),n.fillStyle="rgba(160,200,225,0.65)",n.font='11px "Courier New", monospace',n.fillText("ECHO-7 // SURVEY GRID",18,a-16)}};var Te=s=>document.getElementById(s),Tt=(s,e,t)=>Math.max(e,Math.min(t,s)),i_=(s,e,t)=>{let i=(e-s+Math.PI*3)%(Math.PI*2)-Math.PI;return s+i*Math.min(1,t)},qd=new Set(["inventory","crafting","map","journal","research","build","settings","textModal"]),Yd="echoes_lps_settings_v1",$d={quality:"medium",fps:60,music:.7,sfx:.85,sensitivity:1,camDistance:6.4,firstPerson:!1,cameraShake:!0,controlLayout:"right",language:"en"},n_={habitat:"Habitat Info",storage:"Open Storage",oxygen_generator:"Oxygen Generator Info",energy_generator:"Energy Generator Info",crafting_station:"Use Crafting Station",research_station:"Use Research Station",light:"Lighting Info",equipment_station:"Service Suit"};function s_(){let s={...$d};try{let e=JSON.parse(localStorage.getItem(Yd)||"null");if(e&&typeof e=="object"){["low","medium","high"].includes(e.quality)&&(s.quality=e.quality),[30,60,"30","60"].includes(e.fps)&&(s.fps=Number(e.fps));for(let t of["music","sfx","sensitivity","camDistance"])typeof e[t]=="number"&&Number.isFinite(e[t])&&(s[t]=e[t]);s.music=Tt(s.music,0,1),s.sfx=Tt(s.sfx,0,1),s.sensitivity=Tt(s.sensitivity,.4,2),s.camDistance=Tt(s.camDistance,4.5,9),typeof e.firstPerson=="boolean"&&(s.firstPerson=e.firstPerson),typeof e.cameraShake=="boolean"&&(s.cameraShake=e.cameraShake),["right","left"].includes(e.controlLayout)&&(s.controlLayout=e.controlLayout),typeof e.language=="string"&&(s.language="en")}}catch{}return s}var nh=class{constructor(){this.settings=s_(),this.audio=new ll,this.audio.setVolumes(this.settings.music,this.settings.sfx),this.overlays=[],this.screen="splash",this.mode="boot",this.state=null,this.uiState={invFilter:"All",invSelected:null},this.selectedChar="maya",this.selectedDiff="survival",window.__echoesDiff=this.selectedDiff,this.input={joyX:0,joyY:0,joyId:null,sprintToggle:!1,jumpQueued:!1,keys:{},lookId:null,lookX:0,lookY:0},this.crouch=!1,this.buildMode=null,this.camYaw=0,this.camPitch=.28,this.playerPos=new O(0,De(0,9),9),this.playerY=De(0,9),this.vy=0,this.grounded=!0,this.wasInWater=!1,this.stepDist=0,this.scanCooldown=0,this.interactCooldown=0,this.shake=0,this.weatherTimer=45,this.invulnUntil=0,this.insideRegion=!0,this.currentRegionId="crash",this.lastBack=0,this.lastSave=0,this.saveFlashUntil=0,this.confirmAction=null,this.pendingFinale=!1,this.scanCardTimer=0,this.lastRender=0,this.snapCamera=!0,this.menuTime=0,this.menuState={dayTime:.335,weather:"clear"},this.stationCooldown=new Map,this.nodeCooldown=new Map,this.lastInteractLabel="",this.currentContext=null,this.lastHint="",this.tutorialToastAt=[],this.skipRender=!1,this._tmpV=new O,this._camTarget=new O,this._camDesired=new O,this.loopBound=e=>this.loop(e);try{let e=this.settings.quality;this.renderer=new Yo({canvas:Te("gameCanvas"),antialias:e==="high",powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=si,this.renderer.toneMapping=Er,this.renderer.toneMappingExposure=1.12,this.scene=new sr,this.camera=new Vt(58,1,.1,700),this.world=new nl(this.scene,{quality:e}),this.player=new sl(this.scene),this.player.setCharacter(Fn[0]),this.player.root.visible=!1,this.player.light.intensity=0,this.drone=new rl(this.scene),this.drone.group.visible=!1,this.drone.light.intensity=0,this.creatures=Id(this.scene);for(let t of this.creatures)t.mesh.visible=!1;this.cinematic=new ol(Te("cineCanvas"),{onFinish:()=>this.afterCinematic(),audio:this.audio}),this.composer=null,this.bloomPass=null,this.fxaaPass=null;try{let t=Math.max(320,window.innerWidth),i=Math.max(200,window.innerHeight);this.composer=new Ko(this.renderer),this.composer.addPass(new jo(this.scene,this.camera)),this.bloomPass=new zs(new Pe(t,i),.55,.4,.9),this.composer.addPass(this.bloomPass),this.fxaaPass=new Qo,this.composer.addPass(this.fxaaPass)}catch{this.composer=null}}catch(e){this.showFatal(`ECHOES could not start 3D graphics.

`+(e&&e.message?e.message:String(e))+`

Please update Android System WebView and try again.`);return}this.ui=new fl(this),this.applySettings(!0),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250)),this.bindEvents(),this.bindJoystick(),this.bindLook(),this.bindKeys(),this.refreshMenuState(),this.startSplash(),this.lastRender=performance.now(),requestAnimationFrame(this.loopBound)}showFatal(e){let t=Te("fatalError");if(t){t.textContent=e,t.classList.remove("hidden");for(let i of["screen-splash","screen-menu","screen-charselect","hud"])Te(i)?.classList.add("hidden")}}startSplash(){let e=6;Te("splashFill").style.width=e+"%";let t=[[250,35,"Initializing suit systems..."],[700,62,"Charting alien terrain..."],[1200,88,"Calibrating scanner and drone..."],[1650,100,"Signal locked. Welcome, explorer."]];for(let[i,n,r]of t)setTimeout(()=>{let a=Te("splashFill");a&&(a.style.width=n+"%");let o=Te("splashStatus");o&&(o.textContent=r)},i);setTimeout(()=>{this.screen==="splash"&&(this.refreshMenuState(),this.setScreen("menu"))},2250)}setScreen(e){for(let i of["splash","menu","charselect","cine"]){let n=Te("screen-"+i);n&&n.classList.toggle("hidden",i!==e)}this.screen=e,this.mode=e==="cine"?"cine":e==="game"?"game":e==="charselect"?"charselect":e==="splash"?"splash":"menu",this.overlays=[],this.syncOverlays(),Te("hud").classList.toggle("hidden",e!=="game");let t=e==="game";if(this.player){this.player.root.visible=t,this.drone.group.visible=t,t||(this.player.light.intensity=0,this.drone.light.intensity=0);for(let i of this.creatures)i.mesh.visible=t}t||(this.world?.hideGhost(),this.buildMode=null,Te("buildBar")?.classList.add("hidden"),Te("waypointTag")?.classList.add("hidden"),Te("contextHint")?.classList.add("hidden"),Te("scanCard")?.classList.add("hidden")),this.input.joyX=0,this.input.joyY=0,this.input.joyId=null,this.input.lookId=null,this.input.sprintToggle=!1,this.input.jumpQueued=!1,e==="charselect"&&this.updateCharSelect(),e==="cine"?(this.audio.init(),this.audio.setScene("menu"),this.cinematic.start()):e==="game"?(this.audio.setScene("game"),this.input.jumpQueued=!1):this.audio.setScene("menu"),this.lastRender=performance.now()}refreshMenuState(){let e=null;try{e=localStorage.getItem(Zc)}catch{e=null}let t=Hd(e),i=Te("btnContinue");i&&(i.disabled=!t,i.classList.toggle("disabled",!t));let n=Te("menuMeta");if(n)if(t){let r=cl(t),a=Math.min(t.missionIndex,Yt.length),o=Math.floor(t.playTime),l=String(Math.floor(o/3600)).padStart(2,"0"),c=String(Math.floor(o%3600/60)).padStart(2,"0");n.textContent=`SAVED EXPEDITION \u2022 ${r.name} \u2022 Mission ${a}/${Yt.length} \u2022 ${l}:${c} played \u2022 v1.0.0`}else n.textContent="v1.0.0 \u2022 NEXTGEN GAMES \u2022 Offline Play Ready";return t}updateCharSelect(){window.__echoesDiff=this.selectedDiff,Xd(Te("charCards"),this.selectedChar)}startCinematic(){this.audio.init(),this.setScreen("cine")}afterCinematic(){this.screen==="cine"&&this.startNewGame(this.selectedChar,this.selectedDiff)}startNewGame(e,t){this.audio.init(),this.state=Kc({character:e,difficulty:t}),this.resetWorldForState(this.state),this.setupGame(),this.setScreen("game"),this.saveGame(!0),setTimeout(()=>this.toast("You survived the crash. Follow the orange marker to the emergency supplies.","warn",4.6),500),setTimeout(()=>this.toast("Move with the left stick. Drag the right side to look around.","",4.6),2800),setTimeout(()=>this.toast("Press INTERACT near glowing objects. Open INV, CRAFT and BUILD from the top-right.","",5),6200)}continueGame(){this.audio.init();let e=this.refreshMenuState();if(!e){this.toast("No readable save was found. Start a new expedition.","warn");return}this.state=e,this.resetWorldForState(this.state),this.setupGame(),this.setScreen("game"),this.toast("Expedition resumed. Progress loaded from local save.","good")}resetWorldForState(e){let t=this.world;for(let[,i]of t.buildings)this.scene.remove(i.mesh),i.light&&this.scene.remove(i.light);t.buildings.clear(),t.obstacles=t.obstacles.filter(i=>!i._building);for(let i of e.buildings){t.addBuilding(i);let n=t.obstacles[t.obstacles.length-1];n&&(n._building=!0)}for(let i of t.nodes)i.reusable?(i.collected=!1,i.mesh.visible=!0):t.setNodeCollected(i,!!e.nodes[i.id]);for(let i of t.interactables)i.hidden=i.kind==="echo_log"&&!!e.nodes["int_"+i.id],i.mesh&&(i.mesh.visible=!i.hidden)}setupGame(){let e=this.state;e._dead=!1;let t=cl(e);this.player.setCharacter(t),this.crouch=!1,this.input.sprintToggle=!1,this.input.jumpQueued=!1,this.input.joyX=0,this.input.joyY=0,this.buildMode=null,this.world.hideGhost(),Te("buildBar").classList.add("hidden"),this.playerPos.set(e.player.x,De(e.player.x,e.player.z),e.player.z),this.playerY=De(e.player.x,e.player.z),this.vy=0,this.grounded=!0,this.wasInWater=!1,this.camYaw=e.player.yaw,this.camPitch=this.settings.firstPerson?Tt(e.player.pitch,-.55,.95):Tt(e.player.pitch,.05,.95),!this.settings.firstPerson&&this.camPitch<.05&&(this.camPitch=.28),this.snapCamera=!0,this.shake=0,this.scanCooldown=0,this.interactCooldown=0,this.stepDist=0,this.weatherTimer=40+Math.random()*25,this.lastSave=Date.now(),this.pendingFinale=!1,this.scanCardTimer=0,this.stationCooldown.clear(),this.nodeCooldown.clear(),this.drone.mode="follow",this.drone.target=null,this.drone.pos.set(e.player.x,this.playerY+2.4,e.player.z-1.2),this.drone.group.position.copy(this.drone.pos),Te("scanCard").classList.add("hidden"),Te("saveFlash").classList.add("hidden"),this.overlays=[],this.syncOverlays();for(let i of this.creatures)i.mesh.visible=!0;this.ui.updateHUD(.2,!0),this.world.updateEnvironment(.016,e,this.playerPos)}applySettings(e=!1){let t=this.settings;if(this.renderer){let i={low:1,medium:1.35,high:1.9};if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i[t.quality]||1.35)),this.renderer.toneMappingExposure=t.quality==="low"?1.16:t.quality==="high"?1.08:1.12,this.bloomPass){let n={low:{str:.25,rad:.3,thr:1},medium:{str:.45,rad:.4,thr:.9},high:{str:.6,rad:.5,thr:.85}}[t.quality]||{str:.45,rad:.4,thr:.9};this.bloomPass.strength=n.str,this.bloomPass.radius=n.rad,this.bloomPass.threshold=n.thr}}this.audio.setVolumes(t.music,t.sfx),document.body.classList.toggle("lefty",t.controlLayout==="left"),t.firstPerson&&this.camPitch<-.1,!e&&this.state&&this.ui?.updateHUD(0,!0)}saveSettings(){try{localStorage.setItem(Yd,JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...$d},this.saveSettings(),this.applySettings(),this.renderPanelTop(),this.toast("Settings reset to defaults.","good")}onSettingChange(e){let t=e&&e.dataset?e.dataset.setting:null;if(!t)return;let i=this.settings,n=e.value;t==="quality"?i.quality=["low","medium","high"].includes(n)?n:"medium":t==="fps"?i.fps=Number(n)===30?30:60:t==="music"?i.music=Tt(Number(n)/100,0,1):t==="sfx"?i.sfx=Tt(Number(n)/100,0,1):t==="sensitivity"?i.sensitivity=Tt(Number(n)/100,.4,2):t==="camDistance"?i.camDistance=Tt(Number(n)/10,4.5,9):t==="firstPerson"?(i.firstPerson=n==="true",i.firstPerson||(this.camPitch=Tt(this.camPitch,.08,.95))):t==="cameraShake"?i.cameraShake=n==="true":t==="controlLayout"?i.controlLayout=n==="left"?"left":"right":t==="language"&&(i.language="en"),this.applySettings(),this.saveSettings();let r=document.querySelector(`[data-for="${t}"]`);r&&(t==="music"||t==="sfx"||t==="sensitivity"?r.textContent=Math.round(Number(n))+"%":t==="camDistance"&&(r.textContent=(Number(n)/10).toFixed(1)+"m")),this.mode==="game"&&this.state&&this.audio.sfx("ui")}resize(){if(!this.renderer)return;let e=Math.max(320,window.innerWidth),t=Math.max(200,window.innerHeight);if(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cinematic&&this.cinematic.active&&this.cinematic.resize(),this.composer){let i=Math.max(320,window.innerWidth),n=Math.max(200,window.innerHeight);this.composer.setSize(i,n),this.fxaaPass&&this.fxaaPass.material.uniforms.resolution.value.set(1/i,1/n)}}renderFrame(){this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}pushOverlay(e){this.overlays[this.overlays.length-1]!==e&&(this.overlays.push(e),this.lastBack=0,this.audio.uiOpen?.(),this.audio.sfx("uiOpen"),this.mode==="game"&&this.audio.setScene("paused"),this.syncOverlays())}closeOverlay(){if(!this.overlays.length)return;let e=this.overlays.pop();this.audio.sfx("ui"),this.syncOverlays(),this.mode==="game"&&this.audio.setScene(this.overlays.length?"paused":"game"),e==="textModal"&&this.pendingFinale&&(this.pendingFinale=!1,this.openFinale()),this.buildMode&&this.updateBuildPreview?.()}syncOverlays(){let e=this.overlays[this.overlays.length-1]||null,t=!!e&&qd.has(e),i={pause:"pauseMenu",exitConfirm:"exitConfirm",death:"deathOverlay",finale:"finaleOverlay"};for(let[r,a]of Object.entries(i)){let o=Te(a);o&&o.classList.toggle("hidden",e!==r)}let n=Te("panel");n&&n.classList.toggle("hidden",!t),t&&this.renderPanelTop()}renderPanelTop(){let e=this.overlays[this.overlays.length-1];if(!e||!qd.has(e)||!this.state&&e!=="settings")return;let t=this.ui.renderPanel(e);Te("panelKicker").textContent=t.kicker,Te("panelTitle").textContent=t.title,Te("panelBody").innerHTML=t.body,Te("panel").classList.toggle("panel-text",t.textMode),e==="map"&&this.ui.drawMap(Te("mapCanvas"))}openPanel(e){this.mode!=="game"||!this.state||(e==="build"&&this.buildMode&&this.cancelBuild(),e==="map"?this.pushOverlay(e):this.pushOverlay(e))}openPause(){if(this.mode!=="game"||!this.state)return;let e=this.state,t=Yr(e),i=Te("pauseSummary");i&&(i.innerHTML=`Mission <b>${t?t.title:"Complete"}</b><br>Region <b>${Gr(this.playerPos.x,this.playerPos.z).name}</b> \u2022 Health <b>${Math.round(e.vitals.health)}%</b> \u2022 O\u2082 <b>${Math.round(e.vitals.oxygen)}%</b><br>Autosave is active. Last manual time: <b>${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</b>`),this.pushOverlay("pause"),this.saveGame(!0)}openConfirm(e){this.confirmAction=e,this.lastBack=0,e==="exit"?(Te("exitKicker").textContent="EXIT GAME",Te("exitTitle").textContent="Exit ECHOES?",Te("exitText").textContent="Your local progress is saved automatically. After exiting, press Back on the main menu twice to leave the app.",Te("confirmOk").textContent="EXIT"):(Te("exitKicker").textContent="LEAVE EXPEDITION",Te("exitTitle").textContent="Return to Main Menu?",Te("exitText").textContent="Your expedition is saved first. You can continue from the main menu at any time.",Te("confirmOk").textContent="SAVE & RETURN"),this.pushOverlay("exitConfirm")}executeConfirm(){let e=this.confirmAction;if(this.confirmAction=null,e==="exit"){this.exitApp();return}this.saveGame(!0),this.overlays=[],this.syncOverlays(),this.state=null,this.setScreen("menu"),this.refreshMenuState(),this.toast("Expedition saved. See you on ECHO-7.","good")}exitApp(){if(this.lastBack=0,window.EchoesNative&&typeof window.EchoesNative.exitApp=="function")try{window.EchoesNative.exitApp();return}catch{}this.toast("Close the app or browser tab to exit.","warn")}handleBack(){try{if(this.mode==="cine")return this.cinematic.skip(),!0;if(this.overlays.length)return this.overlays[this.overlays.length-1]==="death"||this.closeOverlay(),!0;if(this.mode==="charselect")return this.audio.sfx("ui"),this.setScreen("menu"),this.refreshMenuState(),!0;if(this.mode==="game"&&this.state)return this.openPause(),!0;if(this.mode==="menu"||this.mode==="splash"){let e=Date.now();return e-this.lastBack<2e3?(this.lastBack=0,this.exitApp(),!0):(this.lastBack=e,this.toast("Press back again to exit","warn",2.2),!0)}return!0}catch{return!0}}loop(e){if(requestAnimationFrame(this.loopBound),!this.renderer)return;let t=1e3/(this.settings.fps===30?30:60);if(e-this.lastRender<t-2)return;let i=Math.min(.06,Math.max(.001,(e-this.lastRender)/1e3));this.lastRender=e,this.mode==="menu"||this.mode==="charselect"||this.mode==="splash"?this.updateMenu(i):this.mode==="game"?this.updateFrame(i,e):this.mode}updateMenu(e){this.menuTime+=e,this.menuState.dayTime=.335+Math.sin(this.menuTime*.012)*.022,this.menuState.weather="clear";let t=.6+this.menuTime*.035,i=0,n=22,r=this._tmpV.set(i,De(i,n)+4.2,n+1);this.camera.position.set(i+Math.cos(t)*25,9.5+Math.sin(this.menuTime*.07)*1.2,n+Math.sin(t)*25),this.camera.lookAt(r),this.world.updateEnvironment(e,this.menuState,this.camera.position),this.skipRender||this.renderFrame()}updateFrame(e,t){let i=this.state;if(!i)return;let n=this.overlays.length===0&&!i._dead;if(n&&this.updateGame(e,t),this.updateCamera(e),this.world.updateEnvironment(n?e:e*.12,i,this.playerPos),this.skipRender||this.renderFrame(),n?(this.updateWaypointTag(),this.updateContextUI()):(Te("waypointTag").classList.add("hidden"),Te("contextHint").classList.add("hidden")),this.ui.updateHUD(e),this.overlays[this.overlays.length-1]==="crafting"&&i.craftJob){let a=Te("craftJobFill"),o=Te("craftJobRemain");a&&(a.style.width=Math.round((1-i.craftJob.remain/i.craftJob.total)*100)+"%"),o&&(o.textContent=Math.max(0,i.craftJob.remain).toFixed(1)+"s")}this.scanCardTimer>0&&(this.scanCardTimer-=e,this.scanCardTimer<=0&&Te("scanCard").classList.add("hidden")),this.saveFlashUntil&&(t<this.saveFlashUntil?Te("saveFlash").classList.remove("hidden"):(Te("saveFlash").classList.add("hidden"),this.saveFlashUntil=0))}updateGame(e,t){let i=this.state,n=i.vitals,r=this.input.keys,a=this.world,o=i.flags;this.scanCooldown=Math.max(0,this.scanCooldown-e),this.interactCooldown=Math.max(0,this.interactCooldown-e),i.dayTime=(i.dayTime+e/540)%1;let l=Fd(i,e);if(l){this.audio.sfx("craftDone");let Ne=ii[l.recipe.result]?.name||l.recipe.result;this.toast(`Crafted: ${Ne} \xD7${l.recipe.qty}`,"good");let Y=this.overlays[this.overlays.length-1];(Y==="crafting"||Y==="inventory")&&this.renderPanelTop(),this.handleMissions(l.missions||[]),this.saveGame(!0)}this.weatherTimer-=e,this.weatherTimer<=0&&this.pickWeather();let c=(r.KeyD||r.ArrowRight&&!1?1:0)-(r.KeyA?1:0),h=(r.KeyS?1:0)-(r.KeyW?1:0);c!==0||h!==0||(c=this.input.joyX,h=this.input.joyY),this.buildMode&&(c=0,h=0);let d=Math.hypot(c,h);d>1&&(c/=d,h/=d,d=1),d<.1&&(c=0,h=0,d=0);let u=-h,p=c;this.buildMode||(r.ArrowLeft&&(this.camYaw+=1.9*e),r.ArrowRight&&(this.camYaw-=1.9*e),r.ArrowUp&&(this.camPitch=Tt(this.camPitch-1*e,this.settings.firstPerson?-.55:.05,.95)),r.ArrowDown&&(this.camPitch=Tt(this.camPitch+1*e,this.settings.firstPerson?-.55:.05,.95)));let m=Hr(this.playerPos.x,this.playerPos.z),y=Ve.lake.waterY-.28,g=m?Math.max(De(this.playerPos.x,this.playerPos.z),y):De(this.playerPos.x,this.playerPos.z),f=d>0&&!this.buildMode,_=(this.input.sprintToggle||r.ShiftLeft||r.ShiftRight||r.ShiftRight)&&!this.crouch&&f&&n.energy>.6;this.input.sprintToggle&&(n.energy<=.6||this.crouch)&&(this.input.sprintToggle=!1);let b=!!_,M=jc(i),A=(this.crouch?2.3:b?7.1:4.45)*(1+M.speed)*(m?.55:1);n.temp<18&&(A*=.9);let w=Math.sin(this.camYaw),x=Math.cos(this.camYaw),T=w*u+-x*p,C=x*u+w*p,E=Math.hypot(T,C);E>1&&(T/=E,C/=E);let N=0;if(f){let Ne=Math.atan2(T,C);this.settings.firstPerson?i.player.yaw=this.camYaw:i.player.yaw=i_(i.player.yaw,Ne,e*12);let Y=this.playerPos.x+T*A*e,ge=this.playerPos.z+C*A*e;if(this.grounded){let Ue=a.collide(Y,ge,.42);this.playerPos.x=Ue.x,this.playerPos.z=Ue.z}else this.playerPos.x=Tt(Y,-Ve.radius,Ve.radius),this.playerPos.z=Tt(ge,-Ve.radius,Ve.radius);N=A*Math.min(1,E||1),this.stepDist+=N*e;let Ee=b?2.4:1.7;this.grounded&&this.stepDist>=Ee&&(this.stepDist=0,this.audio.sfx("step",{run:b}))}this.settings.firstPerson&&(i.player.yaw=this.camYaw);let D=Hr(this.playerPos.x,this.playerPos.z),P=D?Math.max(De(this.playerPos.x,this.playerPos.z),y):De(this.playerPos.x,this.playerPos.z);if(this.input.jumpQueued&&this.grounded&&!this.crouch&&!this.buildMode&&n.energy>=2&&(this.vy=D?5.4:6.9,this.grounded=!1,n.energy=Tt(n.energy-2.5,0,100),this.audio.sfx("jump")),this.input.jumpQueued=!1,this.grounded)this.playerY=P,this.vy=0;else if(this.vy-=18*e,this.playerY+=this.vy*e,this.playerY<=P){let Ne=-this.vy;if(this.playerY=P,this.vy=0,this.grounded=!0,this.audio.sfx("land"),Ne>11.5&&(n.health=Math.max(0,n.health-8),this.flashDamage(),this.shake=.35,this.audio.sfx("damage"),n.health<=0)){this.openDeath();return}}D&&!this.wasInWater&&f&&this.audio.sfx("splash"),this.wasInWater=D,i.player.x=this.playerPos.x,i.player.z=this.playerPos.z,i.player.pitch=this.camPitch,this.playerPos.y=this.playerY;let F=Gr(this.playerPos.x,this.playerPos.z),k=Math.hypot(this.playerPos.x-F.x,this.playerPos.z-F.z)<=F.r*1.06;this.insideRegion=k,this.currentRegionId=F.id,k&&!i.discoveredRegions[F.id]&&(i.discoveredRegions[F.id]=!0,this.toast(`Region discovered: ${F.name}`,"good",3.6),this.audio.sfx("scanDone"),this.saveGame(!0));let W=!1,V=!1,j=!1;for(let Ne of i.buildings){let Y=Math.hypot(this.playerPos.x-Ne.x,this.playerPos.z-Ne.z);Ne.type==="oxygen_generator"&&Y<5.6&&(W=!0),Ne.type==="energy_generator"&&Y<5.6&&(V=!0),Ne.type==="habitat"&&Y<3.6&&(j=!0,W=!0)}let q=a.nightFactor||0;if(kd(i,e,{sprinting:b,regionTemp:F.temp,nightFactor:q,inWater:D,sheltered:j,nearOxygen:W,nearEnergy:V,weather:i.weather}).died){this.openDeath();return}o.droneAssist?i.droneBattery=Tt(i.droneBattery-1.3*e,0,100):i.droneBattery=Tt(i.droneBattery+(On(i,"scanner_upgrade")?3.2:2.3)*e,0,100),i.droneBattery<=0&&o.droneAssist&&(this.drone.endAssist(),o.droneAssist=!1,this.toast("Drone battery depleted. It will recharge automatically.","warn"));let xe=this.drone.update(e,this.playerPos,{yaw:i.player.yaw,nightFactor:q,droneLight:o.droneLight});xe&&xe.scanDone&&(o.droneAssist=!1,this.completeScan(xe.key,!0),this.audio.sfx("drone"));let we={playerPos:{x:this.playerPos.x,z:this.playerPos.z},nightFactor:q,playerCrouch:this.crouch,weather:i.weather,playerSheltered:j,playerInvulnerable:t<this.invulnUntil,damagePlayer:(Ne,Y)=>this.damagePlayer(Ne,Y),sfx:(Ne,Y)=>{this.audio.sfx(Ne,Y)}};for(let Ne of this.creatures)Ne.dead||Math.hypot(Ne.x-this.playerPos.x,Ne.z-this.playerPos.z)>66||Ne.update(e,we);this.player.update(e,{x:this.playerPos.x,y:this.playerY,z:this.playerPos.z,yaw:i.player.yaw,speed:N,grounded:this.grounded,crouch:this.crouch,firstPerson:this.settings.firstPerson,flashlightOn:!!o.flashlightOn,nightFactor:q}),this.buildMode&&this.updateBuildPreview(),t-this.lastSave>12e3&&this.saveGame(!0)}pickWeather(){let e=this.state,t=Math.random(),i=t<.5?"clear":t<.76?"rain":"dust";i===e.weather&&(i=e.weather==="clear"?"dust":"clear"),e.weather=i,this.weatherTimer=i==="clear"?55+Math.random()*55:i==="rain"?36+Math.random()*28:28+Math.random()*24,this.toast(`Weather shifting: ${ih[i]}`,i==="clear"?"":"warn",3.6),i==="rain"&&setTimeout(()=>{this.state&&this.state.weather==="rain"&&this.mode==="game"&&this.audio.sfx("thunder")},1400),this.saveGame(!0)}updateCamera(e){let t=this.state;if(!t)return;let i=this.settings,n=t.player,r=this.playerY+(this.crouch?i.firstPerson?1.16:1.28:i.firstPerson?1.68:1.62);this._camTarget.set(this.playerPos.x,r,this.playerPos.z);let a=Math.sin(this.camYaw),o=Math.cos(this.camYaw),l=this._camDesired;if(i.firstPerson){let c=this._camTarget;this.camera.position.lerp(c,this.snapCamera?1:Math.min(1,e*28));let h=.28-this.camPitch;l.set(c.x+a*Math.cos(h)*10,c.y+Math.sin(h)*10,c.z+o*Math.cos(h)*10),this.camera.lookAt(l)}else{let c=Tt(i.camDistance,4.5,9),h=Tt(this.camPitch,.05,.95),d=this._camTarget.x,u=this._camTarget.y,p=this._camTarget.z;l.set(d-a*c*Math.cos(h),u+.5+c*Math.sin(h),p-o*c*Math.cos(h));let m=1;for(let g=1;g<=10;g++){let f=g/10,_=d+(l.x-d)*f,b=u+(l.y-u)*f,M=p+(l.z-p)*f;if(b<De(_,M)+.55){m=Math.max(.18,(g-1)/10);break}}m<1&&l.set(d+(l.x-d)*m,u+(l.y-u)*m,p+(l.z-p)*m);let y=De(l.x,l.z)+.5;l.y<y&&(l.y=y),this.snapCamera?this.camera.position.copy(l):this.camera.position.lerp(l,1-Math.exp(-e*(m<1?26:13))),l.set(d+a*.9,u+.12,p+o*.9),this.camera.lookAt(l)}if(this.snapCamera=!1,this.shake>.001&&(this.shake=Math.max(0,this.shake-e*1.6),i.cameraShake)){let c=this.shake;this.camera.position.x+=(Math.random()-.5)*c*.55,this.camera.position.y+=(Math.random()-.5)*c*.55,this.camera.position.z+=(Math.random()-.5)*c*.55}}flashDamage(){let e=Te("damageFlash");e&&(e.classList.add("show"),clearTimeout(this._dmgTimer),this._dmgTimer=setTimeout(()=>e.classList.remove("show"),110))}damagePlayer(e,t){if(this.mode!=="game"||this.overlays.length||!this.state||this.state._dead||performance.now()<this.invulnUntil)return;let i=this.state,n=(rn[i.difficulty]||rn.survival).damage*(On(i,"suit_upgrade")?.8:1);i.vitals.health=Math.max(0,i.vitals.health-e*n),i._lastDamage={amount:e,mult:n,health:i.vitals.health,source:t&&t.name?t.name:String(t||""),x:+this.playerPos.x.toFixed(1),z:+this.playerPos.z.toFixed(1)},this.shake=Math.min(.85,this.shake+.45),this.flashDamage(),this.audio.sfx("damage"),i.vitals.health<=0&&this.openDeath()}openDeath(){let e=this.state;!e||e._dead||(e._dead=!0,e.vitals.health=0,e._deathInfo={vitals:{...e.vitals},x:+this.playerPos.x.toFixed(1),z:+this.playerPos.z.toFixed(1),lastDamage:e._lastDamage||null,playTime:+e.playTime.toFixed(1),mission:e.missionIndex,wall:Date.now()},this.buildMode&&this.cancelBuild(),this.pushOverlay("death"),this.audio.sfx("damage"))}respawnPlayer(){let e=this.state;e&&(zd(e),e._dead=!1,this.playerPos.set(e.player.x,De(e.player.x,e.player.z),e.player.z),this.playerY=De(e.player.x,e.player.z),this.vy=0,this.grounded=!0,this.camYaw=e.player.yaw,this.snapCamera=!0,this.invulnUntil=performance.now()+3200,this.overlays=[],this.syncOverlays(),this.audio.setScene("game"),this.audio.sfx("heal"),this.toast(e.buildings.some(t=>t.type==="habitat")?"Suit reboot complete. You wake beside your habitat.":"Suit reboot complete. You wake at the crash camp.","good",4),this.saveGame(!0))}deathToMenu(){this.overlays=[],this.syncOverlays(),this.state=null,this.setScreen("menu"),this.refreshMenuState(),this.toast("Your last save is still available under Continue.","warn",4)}openFinale(){let e=this.state;if(!e)return;e.flags.finaleSeen=!0,e.flags.gameComplete=!0,Te("finaleText").textContent=gd;let t=[...new Set(Object.values(Gs).map(i=>i.scan))];Te("finaleStats").innerHTML=`<div><b>${e.missionIndex}/${Yt.length}</b>Missions</div><div><b>${Object.keys(e.research).length}/${Object.keys(sn).length}</b>Research</div><div><b>${ui.filter(i=>e.discoveredRegions[i.id]).length}/${ui.length}</b>Regions</div><div><b>${e.buildings.length}</b>Structures</div>`,this.pushOverlay("finale"),this.audio.sfx("mission"),this.saveGame(!0)}saveGame(e=!1){let t=this.state;if(!t||t._dead)return!1;try{return localStorage.setItem(Zc,Gd(t)),this.lastSave=Date.now(),e||(this.flashSave(),this.toast("Progress saved locally.","good",2.4)),!0}catch{return e||this.toast("Save failed: device storage is unavailable.","bad",4),!1}}flashSave(){this.saveFlashUntil=performance.now()+1600}toast(e,t="",i=3.2){let n=Te("toasts");if(!n)return;let r=document.createElement("div");for(r.className="toast "+t,r.textContent=e,r.style.setProperty("--life",i+"s"),n.appendChild(r);n.children.length>4;)n.removeChild(n.firstChild);setTimeout(()=>{r.parentNode&&r.parentNode.removeChild(r)},i*1e3+500)}bindEvents(){document.addEventListener("click",e=>{let t=e.target.closest?e.target.closest("[data-action]"):null;t&&(t.disabled||t.classList.contains("disabled")||(this.audio.init(),this.handleAction(t.dataset.action,t)))}),Te("panelBody").addEventListener("input",e=>this.onSettingChange(e.target)),Te("panelBody").addEventListener("change",e=>this.onSettingChange(e.target)),window.addEventListener("blur",()=>{this.mode==="game"&&this.state&&!this.state._dead&&this.overlays.length===0&&this.openPause()})}handleAction(e,t){let i=t&&t.dataset?t.dataset.id:null;switch(e){case"newGame":this.audio.sfx("ui"),this.setScreen("charselect");break;case"continueGame":this.continueGame();break;case"menuSettings":this.pushOverlay("settings");break;case"menuExit":this.openConfirm("exit");break;case"selectChar":this.selectedChar=i,this.audio.sfx("ui"),this.updateCharSelect();break;case"selectDiff":rn[i]&&(this.selectedDiff=i,window.__echoesDiff=i,this.audio.sfx("ui"),this.updateCharSelect());break;case"charBack":this.audio.sfx("ui"),this.setScreen("menu"),this.refreshMenuState();break;case"beginExpedition":this.audio.sfx("ui"),this.startCinematic();break;case"cineSkip":this.cinematic.skip();break;case"cineNext":this.cinematic.next();break;case"inventory":case"crafting":case"map":case"journal":case"research":case"build":this.openPanel(e);break;case"pause":this.audio.sfx("ui"),this.openPause();break;case"resume":this.closeOverlay();break;case"saveGame":this.saveGame(!1);break;case"openSettings":this.pushOverlay("settings");break;case"leaveToMenu":this.audio.sfx("ui"),this.openConfirm("menu");break;case"cancelConfirm":this.closeOverlay();break;case"doConfirm":this.executeConfirm();break;case"respawn":this.respawnPlayer();break;case"deathMenu":this.deathToMenu();break;case"finaleContinue":this.closeOverlay(),this.toast("Free exploration unlocked. The planet still has secrets.","good",3.8);break;case"finaleMenu":this.saveGame(!0),this.overlays=[],this.syncOverlays(),this.state=null,this.setScreen("menu"),this.refreshMenuState();break;case"panelClose":this.closeOverlay();break;case"invFilter":this.uiState.invFilter=i,this.audio.sfx("ui"),this.renderPanelTop();break;case"invSelect":this.uiState.invSelected=i,this.audio.sfx("ui"),this.renderPanelTop();break;case"useItem":this.useItemAction(i);break;case"openCraftingFromInv":this.pushOverlay("crafting");break;case"craft":this.doCraft(i);break;case"selectBuilding":this.chooseBuilding(i);break;case"resetSettings":this.resetSettings();break;case"scan":this.doScan();break;case"drone":this.triggerDrone();break;case"droneLight":this.toggleDroneLight();break;case"interact":this.doInteract();break;case"jump":this.mode==="game"&&!this.overlays.length&&!this.buildMode&&(this.input.jumpQueued=!0);break;case"sprint":this.toggleSprint();break;case"crouch":this.toggleCrouch();break;case"buildRotate":this.rotateBuild();break;case"buildPlace":this.confirmBuild();break;case"buildCancel":this.cancelBuild();break;default:break}}toggleSprint(){this.mode!=="game"||this.overlays.length||this.buildMode||(this.crouch&&(this.crouch=!1),this.input.sprintToggle=!this.input.sprintToggle,this.audio.sfx("ui"))}toggleCrouch(){this.mode!=="game"||this.overlays.length||this.buildMode||(this.crouch=!this.crouch,this.crouch&&(this.input.sprintToggle=!1),this.audio.sfx("ui"))}bindJoystick(){let e=Te("joyBase"),t=Te("joyKnob"),i=r=>{let a=e.getBoundingClientRect(),o=a.left+a.width/2,l=a.top+a.height/2,c=r.clientX-o,h=r.clientY-l,d=a.width*.32,u=Math.hypot(c,h);u>d&&(c=c/u*d,h=h/u*d),this.input.joyX=c/d,this.input.joyY=h/d,t.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${h}px))`},n=r=>{this.input.joyId===r.pointerId&&(this.input.joyId=null,this.input.joyX=0,this.input.joyY=0,t.style.transform="translate(-50%, -50%)")};e.addEventListener("pointerdown",r=>{if(!(this.mode!=="game"||this.overlays.length||this.buildMode||this.input.joyId!==null)){r.preventDefault(),this.input.joyId=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}i(r)}}),e.addEventListener("pointermove",r=>{this.input.joyId===r.pointerId&&(r.preventDefault(),i(r))}),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",n)}bindLook(){let e=Te("gameCanvas");e.addEventListener("pointerdown",i=>{if(!(this.mode!=="game"||this.overlays.length||this.input.lookId!==null)){this.input.lookId=i.pointerId,this.input.lookX=i.clientX,this.input.lookY=i.clientY;try{e.setPointerCapture(i.pointerId)}catch{}}}),e.addEventListener("pointermove",i=>{if(this.input.lookId!==i.pointerId)return;let n=i.clientX-this.input.lookX,r=i.clientY-this.input.lookY;this.input.lookX=i.clientX,this.input.lookY=i.clientY;let a=this.settings.sensitivity;this.camYaw-=n*.0042*a;let o=this.settings.firstPerson?-.55:.05;this.camPitch=Tt(this.camPitch-r*.0032*a,o,.95)});let t=i=>{this.input.lookId===i.pointerId&&(this.input.lookId=null)};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("lostpointercapture",t),e.addEventListener("wheel",i=>{this.mode!=="game"||this.overlays.length||(i.preventDefault(),this.settings.camDistance=Tt(this.settings.camDistance+i.deltaY*.0035,4.5,9),this.saveSettings())},{passive:!1})}bindKeys(){document.addEventListener("keydown",e=>{let t=e.target&&e.target.tagName;if(t==="INPUT"||t==="SELECT"||t==="TEXTAREA"){e.code==="Escape"&&this.handleBack();return}if((e.code==="Tab"||e.code==="Space"||e.code.startsWith("Arrow"))&&this.mode==="game"&&e.preventDefault(),this.input.keys[e.code]=!0,!e.repeat){if(this.mode!=="game"){e.code==="Escape"&&this.handleBack();return}if(this.overlays.length){e.code==="Escape"&&this.handleBack();return}switch(e.code){case"KeyE":this.doInteract();break;case"KeyF":this.doScan();break;case"KeyG":this.triggerDrone();break;case"KeyI":this.openPanel("inventory");break;case"KeyM":this.openPanel("map");break;case"KeyJ":this.openPanel("journal");break;case"KeyB":this.openPanel("build");break;case"Tab":this.openPanel("crafting");break;case"KeyR":this.buildMode&&this.rotateBuild();break;case"KeyC":this.toggleCrouch();break;case"Space":this.buildMode||(this.input.jumpQueued=!0);break;case"Escape":this.handleBack();break;default:break}}}),document.addEventListener("keyup",e=>{delete this.input.keys[e.code]})}teleport(e,t,i=this.camYaw){let n=this.state;n&&(n.player.x=e,n.player.z=t,n.player.yaw=i,this.playerPos.set(e,De(e,t),t),this.playerY=De(e,t),this.vy=0,this.grounded=!0,this.camYaw=i,this.snapCamera=!0,this.buildMode&&this.updateBuildPreview())}simulate(e){let t=this.state;if(!t||this.mode!=="game"||this.overlays.length||t._dead)return!1;let i=Math.max(0,Math.min(120,Number(e)||0));for(;i>1e-4;){let n=Math.min(.03333333333333333,i);if(this.updateGame(n,performance.now()),i-=n,this.overlays.length||t._dead)break}return this.updateWaypointTag(),this.updateContextUI(),this.ui.updateHUD(1/30),!0}getWaypoint(){let e=this.state;if(!e)return null;let t=Yr(e);if(!t)return null;let i=t.marker;if(i.dynamic==="glimmer_stalker"){let n=this.creatures.find(r=>!r.dead&&r.species==="glimmer_stalker");return n?{x:n.x,z:n.z,title:t.title}:{x:-2,z:-37,title:t.title}}if(i.dynamic==="echo_log"){let n=null,r=1e9;for(let a of["echo_lab","echo_cavern","echo_ruins"]){if(e.nodes["int_"+a])continue;let o=Oe[a],l=Math.hypot(o.x-this.playerPos.x,o.z-this.playerPos.z);l<r&&(r=l,n={x:o.x,z:o.z,title:t.title})}return n}return{x:i.x,z:i.z,title:t.title}}updateWaypointTag(){let e=Te("waypointTag");if(!e)return;let t=this.getWaypoint();if(!t||!this.state){e.classList.add("hidden");return}let i=Math.hypot(t.x-this.playerPos.x,t.z-this.playerPos.z);if(i<3){e.classList.add("hidden");return}let n=this._tmpV.set(t.x,De(t.x,t.z)+2,t.z),r=this._tmpV2||(this._tmpV2=new O);this.camera.getWorldDirection(r);let a=r.dot(n.clone().sub(this.camera.position))<=0;if(n.project(this.camera),a||n.z>1||n.x<-1.05||n.x>1.05||n.y<-1.05||n.y>1.05){e.classList.add("hidden");return}e.style.left=(n.x+1)/2*100+"%",e.style.top=(-n.y+1)/2*100+"%";let o=`${t.title} \u2022 ${Math.round(i)} m`,l=Te("waypointText");l.textContent!==o&&(l.textContent=o),e.classList.remove("hidden")}getContext(){if(!this.state||this.buildMode)return null;let e=this.state,t=this.world,i=this.playerPos.x,n=this.playerPos.z,r=null,a=t.nearestNode(i,n);a&&(r={type:"node",target:a,label:"Collect "+a.label,score:Math.hypot(i-a.x,n-a.z)-(a.radius||2.8)});let o=t.nearestInteractable(i,n);if(o){let c=!!e.nodes["int_"+o.id],h="Interact";o.kind==="beacon"?h=c?"Check Ship Beacon":"Activate Ship Beacon":o.kind==="lab_terminal"?h=c?"Check Lab Terminal":"Restore Lab Terminal":o.kind==="ruins_device"?h=c?"Check Resonance Conduit":"Examine Resonance Conduit":o.kind==="signal_obelisk"?h=c?"Check Signal Obelisk":"Touch Signal Obelisk":o.kind==="echo_log"&&(h="Recover Echo Log");let d=Math.hypot(i-o.x,n-o.z)-o.radius;(!r||d<r.score)&&(r={type:"interact",target:o,label:h,score:d})}let l=t.nearestBuilding(e,i,n);if(l){let c=kt[l.type],h=n_[l.type]||"Use Structure",d=Math.hypot(i-l.x,n-l.z)-(c.radius+2);(!r||d<r.score)&&(r={type:"building",target:l,label:h,score:d})}return r}updateContextUI(){let e=this.getContext();this.currentContext=e;let t=e?e.label:"Interact";t!==this.lastInteractLabel&&(this.lastInteractLabel=t,Te("interactLabel").textContent=t.toUpperCase(),Te("btnInteract").classList.toggle("idle",!e));let i=e?`E / INTERACT \u2014 ${e.label}`:"";if(i!==this.lastHint){this.lastHint=i;let n=Te("contextHint"),r=Te("contextText");i?(r.textContent=i,n.classList.remove("hidden")):n.classList.add("hidden")}}doInteract(){if(this.mode!=="game"||this.overlays.length||this.interactCooldown>0)return;let e=this.getContext();if(!e){this.audio.sfx("deny");return}this.interactCooldown=.35,e.type==="node"?this.collectNode(e.target):e.type==="interact"?this.handleInteract(e.target):e.type==="building"&&this.handleBuilding(e.target)}collectNode(e){let t=this.state;if(!t||!e)return;let i=performance.now();if(e.reusable){let a=this.nodeCooldown.get(e.id)||0;if(i<a)return;this.nodeCooldown.set(e.id,i+1e3)}else{if(t.nodes[e.id])return;t.nodes[e.id]=!0,this.world.setNodeCollected(e,!0)}let n=[];for(let[a,o]of Object.entries(e.yield||{}))!o||!ii[a]||(Xr(t,a,o),n.push(`+${o} ${ii[a].name}`));this.player.triggerAction("collect"),this.audio.sfx("collect"),n.length&&this.toast(n.join("  \u2022  "),"good",2.6);let r=an(t,"pickup",e.objective,1);this.handleMissions(r),this.saveGame(!0)}handleInteract(e){let t=this.state,i=this.world;if(!e)return;let n="int_"+e.id;if(e.kind==="beacon"){if(t.nodes[n]){this.toast("Ship beacon status: carrier wave is broadcasting. Signal range is limited by the storms.","",3.8);return}if(Wr(t,"energy_cell")<1){this.audio.sfx("deny"),this.toast("Ship beacon needs an Energy Cell. Craft one in the Crafting menu first.","warn",4);return}hl(t,"energy_cell",1),t.nodes[n]=!0,this.player.triggerAction("interact"),this.audio.sfx("beacon");let r=an(t,"interact","beacon",1);this.toast("Beacon activated. A carrier wave climbs toward orbit.","good",4),this.handleMissions(r),this.saveGame(!0);return}if(e.kind==="lab_terminal"){if(t.nodes[n]){this.toast("Terminal already restored. Decrypted files describe Helios Station and its missing crew.","",3.8);return}if(!On(t,"repair_tool")){this.audio.sfx("deny"),this.toast("Terminal power bus is damaged. Craft a Repair Tool to restore it.","warn",4);return}t.nodes[n]=!0,this.player.triggerAction("interact"),this.audio.sfx("terminal"),qr(t,"lab_terminal");let r=an(t,"interact","lab_terminal",1),a=t.stats.interact.lab_terminal||1;this.toast(`Lab terminal restored (${Math.min(a,2)}/2). Helios data fragment decrypted.`,"good",4),this.handleMissions(r),this.saveGame(!0);return}if(e.kind==="ruins_device"){if(t.nodes[n]){this.toast("The resonance conduit hums softly. Its power flows to the signal obelisk.","",3.6);return}t.nodes[n]=!0,this.player.triggerAction("interact"),this.audio.sfx("beacon"),qr(t,"ruins_device");let r=an(t,"interact","ruins_device",1);this.toast("Resonance conduit examined. Energy arcs toward the obelisk.","good",4),this.handleMissions(r),this.saveGame(!0);return}if(e.kind==="signal_obelisk"){if(t.nodes[n]){this.toast("The obelisk keeps transmitting. Three echo logs complete the message.","",3.8);return}if(t.missionIndex<8){this.audio.sfx("deny"),this.toast("The obelisk is dormant. The resonance conduit must be examined first.","warn",4);return}t.nodes[n]=!0,this.player.triggerAction("interact"),this.audio.sfx("beacon"),qr(t,"signal_obelisk");let r=an(t,"interact","signal_obelisk",1);this.toast("Signal source decoded. The obelisk is calling Earth.","good",4),this.handleMissions(r),this.saveGame(!0);return}if(e.kind==="echo_log"){if(t.nodes[n])return;t.nodes[n]=!0,i.hideInteractable(e.id),Xr(t,"expedition_log",1);let r=md[e.id]||{title:"Echo Log",text:"The data is corrupt."};t._logTitle=r.title,t._logText=r.text,this.player.triggerAction("collect"),this.audio.sfx("collect"),this.audio.sfx("pickup"),this.pushOverlay("textModal");let a=an(t,"interact","echo_log",1);this.toast("Echo Log recovered. Copy stored in Inventory \u203A Special.","good",3.2),this.handleMissions(a),this.saveGame(!0);return}}handleBuilding(e){let t=this.state,i=kt[e.type];if(i){if(e.type==="storage"){this.pushOverlay("inventory");return}if(e.type==="crafting_station"){this.pushOverlay("crafting");return}if(e.type==="research_station"){this.pushOverlay("research");return}if(e.type==="equipment_station"){let n=performance.now(),r=this.stationCooldown.get(e.id)||0;if(n<r){this.audio.sfx("deny"),this.toast(`Equipment Station is recharging: ${Math.ceil((r-n)/1e3)}s remaining.`,"warn",3);return}this.stationCooldown.set(e.id,n+45e3),t.vitals.health=Math.min(100,t.vitals.health+35),t.vitals.oxygen=Math.min(100,t.vitals.oxygen+35),t.vitals.energy=Math.min(100,t.vitals.energy+50),this.player.triggerAction("interact"),this.audio.sfx("heal"),this.toast("Suit serviced: health, oxygen and energy restored. Station recharges for 45s.","good",4),this.saveGame(!0);return}this.audio.sfx("ui"),e.type==="oxygen_generator"?this.toast("Oxygen Generator: stand within 5 m to refill oxygen.","",3.2):e.type==="energy_generator"?this.toast("Energy Generator: stand within 5 m to recharge suit energy and warm up.","",3.2):e.type==="habitat"?this.toast("Habitat Module: step through the door to shelter, refill oxygen and warm up.","",3.2):e.type==="light"?this.toast("Lighting System: keep close to push back the dark.","",3.2):this.toast(i.desc,"",3.2)}}handleMissions(e){if(!e||!e.length)return;let t=this.state,i=!1;for(let n of e)this.toast(`MISSION COMPLETE \u2014 ${n.title}  |  ${n.rewardText}`,"mission",5.4),n.id==="m10"&&(i=!0);this.audio.sfx("mission"),this.flashSave(),(i||t.flags.gameComplete)&&(this.overlays[this.overlays.length-1]==="textModal"?this.pendingFinale=!0:this.overlays.length?this.pendingFinale=!0:this.openFinale()),this.ui.updateHUD(0,!0),this.saveGame(!0)}pulseScanFx(){let e=Te("scanFx");e&&(e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse"))}showScanCard(e,t){Te("scanNew").textContent=t?"NEW DISCOVERY":"SCAN COMPLETE",Te("scanCat").textContent=(e.cat||"DATA").toUpperCase(),Te("scanName").textContent=e.name,Te("scanText").textContent=e.text;let i=Te("scanCard");i.classList.remove("hidden"),i.style.animation="none",i.offsetWidth,i.style.animation="",this.scanCardTimer=4.2}completeScan(e,t=!1){let i=this.state;if(!i||!t&&this.scanCooldown>0)return;let n=qr(i,e);if(!n.ok){t||(this.audio.sfx("deny"),this.toast("Nothing scannable in range. Move closer and aim at the object.","warn",2.8));return}t||(this.scanCooldown=.9,this.player.triggerAction("scan"),this.audio.sfx("scan"),this.pulseScanFx()),this.showScanCard(n.entry,n.isNew),n.isNew?(this.audio.sfx("scanDone"),this.flashSave(),this.saveGame(!0)):this.audio.sfx("ui"),this.overlays[this.overlays.length-1]==="research"&&this.renderPanelTop(),n.missions&&n.missions.length&&this.handleMissions(n.missions)}doScan(){if(this.mode!=="game"||this.overlays.length||this.scanCooldown>0)return;let e=this.state,t=this.world.getScanTargets(this.creatures),i=Math.sin(this.camYaw),n=Math.cos(this.camYaw),r=On(e,"scanner_upgrade")?15.5:10.5,a=null,o=1e9;for(let l of t){let c=l.x-this.playerPos.x,h=l.z-this.playerPos.z,d=Math.hypot(c,h)||.001,u=r+(l.radius||2)*.45;if(d>u)continue;let p=(c*i+h*n)/d;if(p<.08&&d>3.4)continue;let m=d-p*2.6+(e.research[l.key]?1.5:0);m<o&&(o=m,a=l)}if(!a){this.scanCooldown=.4,this.player.triggerAction("scan"),this.audio.sfx("deny"),this.toast("Nothing scannable ahead. Get closer or aim at a resource, creature or landmark.","warn",3);return}this.completeScan(a.key,!1)}toggleDroneLight(){this.mode!=="game"||this.overlays.length||!this.state||(this.state.flags.droneLight=!this.state.flags.droneLight,this.audio.sfx("drone"),this.toast(this.state.flags.droneLight?"Drone spotlight on.":"Drone spotlight off.","",1.8))}triggerDrone(){let e=this.state;if(this.mode!=="game"||this.overlays.length||!e)return;if(e.flags.droneAssist){this.toast("Drone is already on a scan run.","",2);return}if(e.droneBattery<15){this.audio.sfx("deny"),this.toast("Drone battery too low to scan. Wait for it to recharge.","warn",3);return}let t=this.world.getScanTargets(this.creatures),i=null,n=1e9;for(let r of t){let a=Math.hypot(r.x-this.playerPos.x,r.z-this.playerPos.z)||.01;if(a>27+(r.radius||2))continue;let o=a+(e.research[r.key]?16:0)-(r.source==="creature"?2:0);o<n&&(n=o,i=r)}if(!i){this.audio.sfx("deny"),this.toast("Drone: no unscanned object within 27 m.","warn",3);return}e.droneBattery=Tt(e.droneBattery-15,0,100),e.flags.droneAssist=!0,this.drone.startAssist(i),this.audio.sfx("drone"),this.toast(`Drone launched: scanning ${i.label}.`,"good",2.8)}useItemAction(e){let t=this.state;if(!t)return;let i=Od(t,e);if(!i.ok){this.audio.sfx("deny"),this.toast(i.error,"warn",2.6);return}let n=ii[e];i.toggleLight?this.audio.sfx("ui"):n.cat==="Food"?this.audio.sfx("eat"):n.cat==="Water"?this.audio.sfx("drink"):n.cat==="Medical"?this.audio.sfx("heal"):this.audio.sfx("pickup"),this.toast(i.message,"good",2.8),this.saveGame(!0),this.renderPanelTop()}doCraft(e){let t=this.state;if(!t)return;let i=Ud(t,e);if(!i.ok){this.audio.sfx("deny"),this.toast(`Cannot craft: ${i.error}`,"warn",2.8);return}this.audio.sfx("craft"),this.renderPanelTop()}chooseBuilding(e){let t=this.state;if(!t)return;let i=$r(t,e);if(i){this.audio.sfx("deny"),this.toast(`Cannot build ${kt[e]?.name||"structure"}: ${i}.`,"warn",3);return}this.overlays=[],this.syncOverlays(),this.audio.setScene("game"),this.startBuilding(e)}startBuilding(e){if(!kt[e])return;this.crouch=!1,this.input.sprintToggle=!1,this.input.joyX=0,this.input.joyY=0,this.input.joyId=null;let i=Te("joyKnob");i&&(i.style.transform="translate(-50%, -50%)"),this.buildMode={type:e,yaw:0,x:0,z:0,valid:!1,error:""},this.world.showGhost(e),this.updateBuildPreview(),Te("buildBar").classList.remove("hidden"),this.audio.sfx("ui")}updateBuildPreview(){let e=this.buildMode,t=this.state;if(!e||!t)return;let i=kt[e.type];if(!i)return;let n=Math.sin(t.player.yaw),r=Math.cos(t.player.yaw);e.x=t.player.x+n*(i.radius+2),e.z=t.player.z+r*(i.radius+2);let a=eh(t,e.type,e.x,e.z),o=this.world.canPlaceAt(e.x,e.z,i.radius);e.valid=!a&&o,e.error=a||(o?"":"Blocked by terrain, water or an obstacle"),this.world.updateGhost(e.x,e.z,e.yaw,e.valid);let l=Te("buildInfo");l&&(l.textContent=`${i.name} \u2014 ${e.valid?"Placement OK. Tap PLACE to build.":e.error}`,l.classList.toggle("bad",!e.valid));let c=Te("buildPlaceBtn");c&&c.classList.toggle("disabled",!e.valid)}rotateBuild(){let e=this.buildMode;e&&(e.yaw=(e.yaw+Math.PI/8)%(Math.PI*2),this.audio.sfx("ui"),this.updateBuildPreview())}confirmBuild(){let e=this.buildMode,t=this.state;if(!e||!t)return;if(!e.valid){this.audio.sfx("deny"),this.toast(e.error||"Cannot build here.","warn",2.8);return}let i=Bd(t,e.type,e.x,e.z,e.yaw);if(!i.ok){this.audio.sfx("deny"),this.toast(i.error+".","warn",2.8),this.updateBuildPreview();return}this.world.addBuilding(i.building);let n=this.world.obstacles[this.world.obstacles.length-1];n&&(n._building=!0);let r=kt[e.type].name;this.world.hideGhost(),this.buildMode=null,Te("buildBar").classList.add("hidden"),this.audio.sfx("build"),this.toast(`${r} constructed.`,"good",3.2),this.handleMissions(i.missions||[]),this.saveGame(!0)}cancelBuild(){this.buildMode&&(this.world.hideGhost(),this.buildMode=null,Te("buildBar").classList.add("hidden"),this.audio.sfx("ui"))}},Ri=new nh;window.__echoes=Ri;window.NGEchoesBack=()=>Ri.handleBack();window.NGEchoesLifecycle=s=>{s==="pause"?(Ri.mode==="game"&&Ri.state&&(Ri.overlays.length===0&&!Ri.state._dead&&Ri.openPause(),Ri.saveGame(!0)),Ri.audio.suspend()):s==="resume"&&(Ri.audio.resume(),Ri.lastRender=performance.now(),Ri.resize())};})();
