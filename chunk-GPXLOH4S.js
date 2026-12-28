import{b as qt}from"./chunk-4VKHPRZT.js";import{a as tp}from"./chunk-WOT6VMZA.js";var rp=0,uh=1,ip=2,Un=1,ap=2,ba=3,mi=0,Dt=1,cr=2,Ji=0,wa=1,Ca=2,ch=3,dh=4,np=5,ji=100,sp=101,op=102,lp=103,hp=104,up=200,cp=201,dp=202,pp=203,Cu=204,Lu=205,fp=206,mp=207,gp=208,vp=209,_p=210,xp=211,Mp=212,yp=213,Sp=214,oo=0,lo=1,ho=2,La=3,uo=4,co=5,po=6,fo=7,Pu=0,bp=1,Tp=2,zr=0,Nu=1,Iu=2,Uu=3,Du=4,Ou=5,Fu=6,zu=7,Bu=300,ti=301,gi=302,Dn=303,On=304,Pa=1e3,Or=1001,mo=1002,ft=1003,Rs=1004,ph=1005,Ut=1006,Ep=1007,Sr=1008,Kt=1009,ku=1010,Vu=1011,Na=1012,Qo=1013,br=1014,$t=1015,rr=1016,el=1017,tl=1018,Ki=1020,Gu=35902,Hu=35899,Wu=1021,Xu=1022,Mr=1023,Vr=1026,Dr=1027,za=1028,rl=1029,vi=1030,il=1031,al=1033,Fn=33776,zn=33777,Bn=33778,kn=33779,go=35840,vo=35841,_o=35842,xo=35843,Mo=36196,yo=37492,So=37496,bo=37488,To=37489,Hn=37490,Eo=37491,wo=37808,Ao=37809,Ro=37810,Co=37811,Lo=37812,Po=37813,No=37814,Io=37815,Uo=37816,Do=37817,Oo=37818,Fo=37819,zo=37820,Bo=37821,ko=36492,Vo=36494,Go=36495,Ho=36283,Wo=36284,Wn=36285,Xo=36286,Xn=2300,jo=2301,Cs=2302,fh=2303,mh=2400,gh=2401,vh=2402,wp=3200,jn=0,Ap=1,ei="",Bt="srgb",qn="srgb-linear",Yn="linear",ot="srgb",Ls=7680,Rp=519,Cp=512,Lp=513,Pp=514,ju=515,Np=516,Ip=517,qu=518,Yu=519,Up=35044,_h="300 es",dr=2e3,Ia=2001;function Dp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Op.Float16Array=Float16Array);function Fp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Jn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function zp(){let e=Jn("canvas");return e.style.display="block",e}var xh={},$i=null;function Mh(...e){let t="THREE."+e.shift();$i?$i("log",t,...e):console.log(t,...e)}function Ju(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=Ju(e);let t="THREE."+e.shift();if($i)$i("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Fe(...e){e=Ju(e);let t="THREE."+e.shift();if($i)$i("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Fr(...e){let t=e.join(" ");t in xh||(xh[t]=!0,ke(...e))}function Bp(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var kp={[oo]:oo,[ho]:po,[uo]:uo,[La]:co,[lo]:lo,[po]:ho,[fo]:fo,[co]:La},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ps=Math.PI/180,Zn=180/Math.PI;function ra(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[e&255]+Nt[e>>8&255]+Nt[e>>16&255]+Nt[e>>24&255]+"-"+Nt[t&255]+Nt[t>>8&255]+"-"+Nt[t>>16&15|64]+Nt[t>>24&255]+"-"+Nt[r&63|128]+Nt[r>>8&255]+"-"+Nt[r>>16&255]+Nt[r>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Je(e,t,r){return Math.max(t,Math.min(r,e))}function Vp(e,t){return(e%t+t)%t}function Ns(e,t,r){return(1-r)*e+r*t}function qo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function nl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=nl(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function Hp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=nl(t);if(r===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Je(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*r-n*i+e.x,this.y=a*i+n*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],u=r[i+3],d=a[n+0],c=a[n+1],p=a[n+2],f=a[n+3];if(u!==f||o!==d||l!==c||h!==p){let _=o*d+l*c+h*p+u*f;_<0&&(d=-d,c=-c,p=-p,f=-f,_=-_);let g=1-s;if(_<.9995){let m=Math.acos(_),x=Math.sin(m);g=Math.sin(g*m)/x,s=Math.sin(s*m)/x,o=o*g+d*s,l=l*g+c*s,h=h*g+p*s,u=u*g+f*s}else{o=o*g+d*s,l=l*g+c*s,h=h*g+p*s,u=u*g+f*s;let m=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=m,l*=m,h*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],u=a[n],d=a[n+1],c=a[n+2],p=a[n+3];return e[t]=s*p+h*u+o*c-l*d,e[t+1]=o*p+h*d+l*u-s*c,e[t+2]=l*p+h*c+s*d-o*u,e[t+3]=h*p-s*u-o*d-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),u=s(a/2),d=o(r/2),c=o(i/2),p=o(a/2);switch(n){case"XYZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"YXZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"ZXY":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"ZYX":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"YZX":this._x=d*h*u+l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u-d*c*p;break;case"XZY":this._x=d*h*u-l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u+d*c*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],d=r+s+u;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(h-o)*c,this._y=(a-l)*c,this._z=(n-i)*c}else if(r>s&&r>u){let c=2*Math.sqrt(1+r-s-u);this._w=(h-o)/c,this._x=.25*c,this._y=(i+n)/c,this._z=(a+l)/c}else if(s>u){let c=2*Math.sqrt(1+s-r-u);this._w=(a-l)/c,this._x=(i+n)/c,this._y=.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+u-r-s);this._w=(n-i)/c,this._x=(a+l)/c,this._y=(o+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*i,this.y=a[1]*t+a[4]*r+a[7]*i,this.z=a[2]*t+a[5]*r+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=e.elements,n=1/(a[3]*t+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*i+a[12])*n,this.y=(a[1]*t+a[5]*r+a[9]*i+a[13])*n,this.z=(a[2]*t+a[6]*r+a[10]*i+a[14])*n,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*i-s*r),h=2*(s*t-a*i),u=2*(a*r-n*t);return this.x=t+o*l+n*u-s*h,this.y=r+o*h+s*l-a*u,this.z=i+o*u+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i,this.y=a[1]*t+a[5]*r+a[9]*i,this.z=a[2]*t+a[6]*r+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=i*o-a*s,this.y=a*n-r*o,this.z=r*s-i*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Is.copy(this).projectOnVector(e),this.sub(Is)}reflect(e){return this.sub(Is.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Je(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Is=new I,yh=new Tr,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,i,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,i,a,n,s,o,l)}set(e,t,r,i,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=r,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,a=this.elements,n=r[0],s=r[3],o=r[6],l=r[1],h=r[4],u=r[7],d=r[2],c=r[5],p=r[8],f=i[0],_=i[3],g=i[6],m=i[1],x=i[4],T=i[7],M=i[2],A=i[5],E=i[8];return a[0]=n*f+s*m+o*M,a[3]=n*_+s*x+o*A,a[6]=n*g+s*T+o*E,a[1]=l*f+h*m+u*M,a[4]=l*_+h*x+u*A,a[7]=l*g+h*T+u*E,a[2]=d*f+c*m+p*M,a[5]=d*_+c*x+p*A,a[8]=d*g+c*T+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-r*a*h+r*s*o+i*a*l-i*n*o}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],u=h*n-s*l,d=s*o-h*a,c=l*a-n*o,p=t*u+r*d+i*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=u*f,e[1]=(i*l-h*r)*f,e[2]=(s*r-i*n)*f,e[3]=d*f,e[4]=(h*t-i*o)*f,e[5]=(i*a-s*t)*f,e[6]=c*f,e[7]=(r*o-l*t)*f,e[8]=(n*t-r*a)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(r*o,r*l,-r*(o*n+l*s)+n+e,-i*l,i*o,-i*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Us.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Us.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Us.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let i=0;i<9;i++)if(t[i]!==r[i])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Us=new He,Sh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let e={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===ot&&(a.r=Br(a.r),a.g=Br(a.g),a.b=Br(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ot&&(a.r=Zi(a.r),a.g=Zi(a.g),a.b=Zi(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ei?Yn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[qn]:{primaries:t,whitePoint:i,transfer:Yn,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:t,whitePoint:i,transfer:ot,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),e}var $e=Wp();function Br(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zi(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ni,Xp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ni===void 0&&(Ni=Jn("canvas")),Ni.width=e.width,Ni.height=e.height;let i=Ni.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Ni}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Br(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Br(t[r]/255)*255):t[r]=Br(t[r]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,sl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(Ds(i[n].image)):a.push(Ds(i[n]))}else a=Ds(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function Ds(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Xp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var qp=0,Os=new I,ir=class Vn extends Mi{constructor(t=Vn.DEFAULT_IMAGE,r=Vn.DEFAULT_MAPPING,i=Or,a=Or,n=Ut,s=Sr,o=Mr,l=Kt,h=Vn.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ra(),this.name="",this.source=new sl(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Os).x}get height(){return this.source.getSize(Os).y}get depth(){return this.source.getSize(Os).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){ke(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){ke(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case Or:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case Or:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null;ir.DEFAULT_MAPPING=Bu;ir.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i+n[12]*a,this.y=n[1]*t+n[5]*r+n[9]*i+n[13]*a,this.z=n[2]*t+n[6]*r+n[10]*i+n[14]*a,this.w=n[3]*t+n[7]*r+n[11]*i+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,i,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],u=n[5],d=n[9],c=n[2],p=n[6],f=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-c)<.01&&Math.abs(d-p)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+c)<.1&&Math.abs(d+p)<.1&&Math.abs(s+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,m=(u+1)/2,x=(f+1)/2,T=(o+h)/4,M=(l+c)/4,A=(d+p)/4;return g>m&&g>x?g<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(g),i=T/r,a=M/r):m>x?m<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(m),r=T/i,a=A/i):x<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(x),r=M/a,i=A/a),this.set(r,i,a,t),this}let _=Math.sqrt((p-d)*(p-d)+(l-c)*(l-c)+(h-o)*(h-o));return Math.abs(_)<.001&&(_=1),this.x=(p-d)/_,this.y=(l-c)/_,this.z=(h-o)/_,this.w=Math.acos((s+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yp=class extends Mi{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=r.count;for(let a=0;a<i;a++)this.textures[a]=new ir({width:e,height:t,depth:r.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yr=class extends Yp{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Zu=class extends ir{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jp=class extends ir{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lt=class Ku{static{this.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,o,l,h,u,d,c,p,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,u,d,c,p,f,_,g)}set(t,r,i,a,n,s,o,l,h,u,d,c,p,f,_,g){let m=this.elements;return m[0]=t,m[4]=r,m[8]=i,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=d,m[14]=c,m[3]=p,m[7]=f,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ku().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Ii.setFromMatrixColumn(t,0).length(),n=1/Ii.setFromMatrixColumn(t,1).length(),s=1/Ii.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let c=s*u,p=s*d,f=o*u,_=o*d;r[0]=l*u,r[4]=-l*d,r[8]=h,r[1]=p+f*h,r[5]=c-_*h,r[9]=-o*l,r[2]=_-c*h,r[6]=f+p*h,r[10]=s*l}else if(t.order==="YXZ"){let c=l*u,p=l*d,f=h*u,_=h*d;r[0]=c+_*o,r[4]=f*o-p,r[8]=s*h,r[1]=s*d,r[5]=s*u,r[9]=-o,r[2]=p*o-f,r[6]=_+c*o,r[10]=s*l}else if(t.order==="ZXY"){let c=l*u,p=l*d,f=h*u,_=h*d;r[0]=c-_*o,r[4]=-s*d,r[8]=f+p*o,r[1]=p+f*o,r[5]=s*u,r[9]=_-c*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let c=s*u,p=s*d,f=o*u,_=o*d;r[0]=l*u,r[4]=f*h-p,r[8]=c*h+_,r[1]=l*d,r[5]=_*h+c,r[9]=p*h-f,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let c=s*l,p=s*h,f=o*l,_=o*h;r[0]=l*u,r[4]=_-c*d,r[8]=f*d+p,r[1]=d,r[5]=s*u,r[9]=-o*u,r[2]=-h*u,r[6]=p*d+f,r[10]=c-_*d}else if(t.order==="XZY"){let c=s*l,p=s*h,f=o*l,_=o*h;r[0]=l*u,r[4]=-d,r[8]=h*u,r[1]=c*d+_,r[5]=s*u,r[9]=p*d-f,r[2]=f*d-p,r[6]=o*u,r[10]=_*d+c}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Kp)}lookAt(t,r,i){let a=this.elements;return Yt.subVectors(t,r),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Jr.crossVectors(i,Yt),Jr.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Jr.crossVectors(i,Yt)),Jr.normalize(),en.crossVectors(Yt,Jr),a[0]=Jr.x,a[4]=en.x,a[8]=Yt.x,a[1]=Jr.y,a[5]=en.y,a[9]=Yt.y,a[2]=Jr.z,a[6]=en.z,a[10]=Yt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],u=i[1],d=i[5],c=i[9],p=i[13],f=i[2],_=i[6],g=i[10],m=i[14],x=i[3],T=i[7],M=i[11],A=i[15],E=a[0],v=a[4],b=a[8],R=a[12],L=a[1],P=a[5],F=a[9],D=a[13],B=a[2],z=a[6],Y=a[10],G=a[14],K=a[3],X=a[7],j=a[11],Me=a[15];return n[0]=s*E+o*L+l*B+h*K,n[4]=s*v+o*P+l*z+h*X,n[8]=s*b+o*F+l*Y+h*j,n[12]=s*R+o*D+l*G+h*Me,n[1]=u*E+d*L+c*B+p*K,n[5]=u*v+d*P+c*z+p*X,n[9]=u*b+d*F+c*Y+p*j,n[13]=u*R+d*D+c*G+p*Me,n[2]=f*E+_*L+g*B+m*K,n[6]=f*v+_*P+g*z+m*X,n[10]=f*b+_*F+g*Y+m*j,n[14]=f*R+_*D+g*G+m*Me,n[3]=x*E+T*L+M*B+A*K,n[7]=x*v+T*P+M*z+A*X,n[11]=x*b+T*F+M*Y+A*j,n[15]=x*R+T*D+M*G+A*Me,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],c=t[10],p=t[14],f=t[3],_=t[7],g=t[11],m=t[15],x=l*p-h*c,T=o*p-h*d,M=o*c-l*d,A=s*p-h*u,E=s*c-l*u,v=s*d-o*u;return r*(_*x-g*T+m*M)-i*(f*x-g*A+m*E)+a*(f*T-_*A+m*v)-n*(f*M-_*E+g*v)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return r*(s*u-o*h)-i*(n*u-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],c=t[10],p=t[11],f=t[12],_=t[13],g=t[14],m=t[15],x=r*o-i*s,T=r*l-a*s,M=r*h-n*s,A=i*l-a*o,E=i*h-n*o,v=a*h-n*l,b=u*_-d*f,R=u*g-c*f,L=u*m-p*f,P=d*g-c*_,F=d*m-p*_,D=c*m-p*g,B=x*D-T*F+M*P+A*L-E*R+v*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*D-l*F+h*P)*z,t[1]=(a*F-i*D-n*P)*z,t[2]=(_*v-g*E+m*A)*z,t[3]=(c*E-d*v-p*A)*z,t[4]=(l*L-s*D-h*R)*z,t[5]=(r*D-a*L+n*R)*z,t[6]=(g*M-f*v-m*T)*z,t[7]=(u*v-c*M+p*T)*z,t[8]=(s*F-o*L+h*b)*z,t[9]=(i*L-r*F-n*b)*z,t[10]=(f*E-_*M+m*x)*z,t[11]=(d*M-u*E-p*x)*z,t[12]=(o*R-s*P-l*b)*z,t[13]=(r*P-i*R+a*b)*z,t[14]=(_*T-f*A-g*x)*z,t[15]=(u*A-d*T+c*x)*z,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+i,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,u=s+s,d=o+o,c=n*h,p=n*u,f=n*d,_=s*u,g=s*d,m=o*d,x=l*h,T=l*u,M=l*d,A=i.x,E=i.y,v=i.z;return a[0]=(1-(_+m))*A,a[1]=(p+M)*A,a[2]=(f-T)*A,a[3]=0,a[4]=(p-M)*E,a[5]=(1-(c+m))*E,a[6]=(g+x)*E,a[7]=0,a[8]=(f+T)*v,a[9]=(g-x)*v,a[10]=(1-(c+_))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Ii.set(a[0],a[1],a[2]).length(),o=Ii.set(a[4],a[5],a[6]).length(),l=Ii.set(a[8],a[9],a[10]).length();n<0&&(s=-s),or.copy(this);let h=1/s,u=1/o,d=1/l;return or.elements[0]*=h,or.elements[1]*=h,or.elements[2]*=h,or.elements[4]*=u,or.elements[5]*=u,or.elements[6]*=u,or.elements[8]*=d,or.elements[9]*=d,or.elements[10]*=d,r.setFromRotationMatrix(or),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,a,n,s,o=dr,l=!1){let h=this.elements,u=2*n/(r-t),d=2*n/(i-a),c=(r+t)/(r-t),p=(i+a)/(i-a),f,_;if(l)f=n/(s-n),_=s*n/(s-n);else if(o===dr)f=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Ia)f=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=dr,l=!1){let h=this.elements,u=2/(r-t),d=2/(i-a),c=-(r+t)/(r-t),p=-(i+a)/(i-a),f,_;if(l)f=1/(s-n),_=s/(s-n);else if(o===dr)f=-2/(s-n),_=-(s+n)/(s-n);else if(o===Ia)f=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ii=new I,or=new lt,Zp=new I(0,0,0),Kp=new I(1,1,1),Jr=new I,en=new I,Yt=new I,Th=new lt,Eh=new Tr,ri=class $u{constructor(t=0,r=0,i=0,a=$u.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],d=a[2],c=a[6],p=a[10];switch(r){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Qu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$p=0,wh=new I,Ui=new Tr,Lr=new lt,tn=new I,ma=new I,Qp=new I,ef=new Tr,Ah=new I(1,0,0),Rh=new I(0,1,0),Ch=new I(0,0,1),Lh={type:"added"},tf={type:"removed"},Di={type:"childadded",child:null},Fs={type:"childremoved",child:null},zs=!0,Bs=!0,Ht=class ec extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ec.DEFAULT_UP.clone();let t=new I,r=new ri,i=new Tr,a=new I(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new lt},normalMatrix:{value:new He}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=zs,this.matrixWorldAutoUpdate=Bs,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ui.setFromAxisAngle(t,r),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,r){return Ui.setFromAxisAngle(t,r),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,r){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?tn.copy(t):tn.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(ma,tn,this.up):Lr.lookAt(tn,ma,this.up),this.quaternion.setFromRotationMatrix(Lr),a&&(Lr.extractRotation(a.matrixWorld),Ui.setFromRotationMatrix(Lr),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),Di.child=t,this.dispatchEvent(Di),Di.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(tf),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),d=s(t.shapes),c=s(t.skeletons),p=s(t.animations),f=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=a,i;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zs}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zs=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bs=t}};Ht.DEFAULT_UP=new I(0,1,0);var Gt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},rf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let f of e.hand.values()){let _=t.getJointPose(f,r),g=this._getHandJoint(l,f);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),c=.02,p=.005;l.inputState.pinching&&d>c+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=c-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Gt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Vs(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var je=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=r,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=$e.workingColorSpace){if(e=Vp(e,1),t=Je(t,0,1),r=Je(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Vs(n,a,e+1/3),this.g=Vs(n,a,e),this.b=Vs(n,a,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=Bt){function r(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let r=tc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return $e.workingToColorSpace(It.copy(this),e),Math.round(Je(It.r*255,0,255))*65536+Math.round(Je(It.g*255,0,255))*256+Math.round(Je(It.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(It.copy(this),t);let r=It.r,i=It.g,a=It.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case r:o=(i-a)/u+(i<a?6:0);break;case i:o=(a-r)/u+2;break;case a:o=(r-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Bt){$e.workingToColorSpace(It.copy(this),e);let t=It.r,r=It.g,i=It.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(ui),lr.s===0&&(lr.h=ui.h),ui.s===0&&(ui.h=lr.h);let r=Ns(lr.h,ui.h,t),i=Ns(lr.s,ui.s,t),a=Ns(lr.l,ui.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new je;je.NAMES=tc;var LM=class rc{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(t),this.near=r,this.far=i}clone(){return new rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},PM=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hr=new I,Pr=new I,Gs=new I,Nr=new I,Oi=new I,Fi=new I,Ph=new I,Hs=new I,Ws=new I,Xs=new I,js=new gt,qs=new gt,Ys=new gt,Nh=class qi{constructor(t=new I,r=new I,i=new I){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),hr.subVectors(t,r),a.cross(hr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){hr.subVectors(a,r),Pr.subVectors(i,r),Gs.subVectors(t,r);let s=hr.dot(hr),o=hr.dot(Pr),l=hr.dot(Gs),h=Pr.dot(Pr),u=Pr.dot(Gs),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let c=1/d,p=(h*l-o*u)*c,f=(s*u-o*l)*c;return n.set(1-p-f,f,p)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Nr)===null?!1:Nr.x>=0&&Nr.y>=0&&Nr.x+Nr.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,Nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Nr.x),l.addScaledVector(s,Nr.y),l.addScaledVector(o,Nr.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return js.setScalar(0),qs.setScalar(0),Ys.setScalar(0),js.fromBufferAttribute(t,r),qs.fromBufferAttribute(t,i),Ys.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(js,n.x),s.addScaledVector(qs,n.y),s.addScaledVector(Ys,n.z),s}static isFrontFacing(t,r,i,a){return hr.subVectors(i,r),Pr.subVectors(t,r),hr.cross(Pr).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hr.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),hr.cross(Pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return qi.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return qi.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Oi.subVectors(a,i),Fi.subVectors(n,i),Hs.subVectors(t,i);let l=Oi.dot(Hs),h=Fi.dot(Hs);if(l<=0&&h<=0)return r.copy(i);Ws.subVectors(t,a);let u=Oi.dot(Ws),d=Fi.dot(Ws);if(u>=0&&d<=u)return r.copy(a);let c=l*d-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),r.copy(i).addScaledVector(Oi,s);Xs.subVectors(t,n);let p=Oi.dot(Xs),f=Fi.dot(Xs);if(f>=0&&p<=f)return r.copy(n);let _=p*h-l*f;if(_<=0&&h>=0&&f<=0)return o=h/(h-f),r.copy(i).addScaledVector(Fi,o);let g=u*f-p*d;if(g<=0&&d-u>=0&&p-f>=0)return Ph.subVectors(n,a),o=(d-u)/(d-u+(p-f)),r.copy(a).addScaledVector(Ph,o);let m=1/(g+_+c);return s=_*m,o=c*m,r.copy(i).addScaledVector(Oi,s).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ur):ur.fromBufferAttribute(a,n),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rn.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rn.copy(r.boundingBox)),rn.applyMatrix4(e.matrixWorld),this.union(rn)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),an.subVectors(this.max,ga),zi.subVectors(e.a,ga),Bi.subVectors(e.b,ga),ki.subVectors(e.c,ga),!Js(af,zi,Bi,ki,an)))return!1;Zr.subVectors(Bi,zi),Kr.subVectors(ki,Bi),ci.subVectors(zi,ki);let t=[0,-Zr.z,Zr.y,0,-Kr.z,Kr.y,0,-ci.z,ci.y,Zr.z,0,-Zr.x,Kr.z,0,-Kr.x,ci.z,0,-ci.x,-Zr.y,Zr.x,0,-Kr.y,Kr.x,0,-ci.y,ci.x,0];return Js(t,zi,Bi,ki,an)?(nn.crossVectors(Zr,Kr),t=[nn.x,nn.y,nn.z],Js(t,zi,Bi,ki,an)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ir=[new I,new I,new I,new I,new I,new I,new I,new I],ur=new I,rn=new yi,zi=new I,Bi=new I,ki=new I,Zr=new I,Kr=new I,ci=new I,ga=new I,an=new I,nn=new I,di=new I,af=[1,0,0,0,1,0,0,0,1];function Js(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){di.fromArray(e,n);let o=a.x*Math.abs(di.x)+a.y*Math.abs(di.y)+a.z*Math.abs(di.z),l=t.dot(di),h=r.dot(di),u=i.dot(di);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var St=new I,sn=new he,nf=0,kr=class extends Mi{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Up,this.updateRanges=[],this.gpuType=$t,this.version=0,this._normalizationScale=e!==void 0?nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXY(t,sn.x,sn.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hp(e,this.array)}},ic=class extends kr{constructor(e,t,r){super(new Uint16Array(e),t,r)}},ac=class extends kr{constructor(e,t,r){super(new Uint32Array(e),t,r)}},at=class extends kr{constructor(e,t,r){super(new Float32Array(e),t,r)}},sf=new yi,va=new I,Zs=new I,ia=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):sf.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(va,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Zs)),this.expandByPoint(va.copy(e.center).sub(Zs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},of=0,er=new lt,Ks=new Ht,Vi=new I,Jt=new yi,_a=new yi,gr=new I,on=new I,ln=new I,kt=class nc extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?ac:ic)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new He().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return er.makeRotationFromQuaternion(t),this.applyMatrix4(er),this}rotateX(t){return er.makeRotationX(t),this.applyMatrix4(er),this}rotateY(t){return er.makeRotationY(t),this.applyMatrix4(er),this}rotateZ(t){return er.makeRotationZ(t),this.applyMatrix4(er),this}translate(t,r,i){return er.makeTranslation(t,r,i),this.applyMatrix4(er),this}scale(t,r,i){return er.makeScale(t,r,i),this.applyMatrix4(er),this}lookAt(t){return Ks.lookAt(t),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Jt.setFromBufferAttribute(n),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Jt.min),ln.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(on),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Jt.min,_a.min),ln.addVectors(Jt.max,_a.max),Jt.expandByPoint(on),Jt.expandByPoint(ln)):(Jt.expandByPoint(_a.min),Jt.expandByPoint(_a.max))}Jt.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)gr.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(gr));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)gr.fromBufferAttribute(o,h),l&&(Vi.fromBufferAttribute(t,h),gr.add(Vi)),a=Math.max(a,i.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new kr(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;let u=new I,d=new I,c=new I,p=new he,f=new he,_=new he,g=new I,m=new I;function x(R,L,P){h[R]=h[L]=h[P]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),c.fromBufferAttribute(i,P),p.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),_.fromBufferAttribute(n,P),d.sub(u),c.sub(u),f.sub(p),_.sub(p);let F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(c,-f.y).multiplyScalar(F),m.copy(c).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(F),o[R].add(g),o[L].add(g),o[P].add(g),l[R].add(m),l[L].add(m),l[P].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,L=T.length;R<L;++R){let P=T[R],F=P.start,D=P.count;for(let B=F,z=Math.min(t.count,F+D);B<z;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new I,A=new I,E=new I,v=new I;function b(R){E.fromBufferAttribute(a,R),v.copy(E);let L=o[R];M.copy(L),M.sub(E.multiplyScalar(E.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),A.crossVectors(v,L);let P=A.dot(l[R])<0?-1:1;s.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,L=i.count;R<L;++R)h[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new kr(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);let a=new I,n=new I,s=new I,o=new I,l=new I,h=new I,u=new I,d=new I;if(t)for(let c=0,p=t.count;c<p;c+=3){let f=t.getX(c+0),_=t.getX(c+1),g=t.getX(c+2);a.fromBufferAttribute(r,f),n.fromBufferAttribute(r,_),s.fromBufferAttribute(r,g),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,p=r.count;c<p;c+=3)a.fromBufferAttribute(r,c+0),n.fromBufferAttribute(r,c+1),s.fromBufferAttribute(r,c+2),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)gr.fromBufferAttribute(t,r),gr.normalize(),t.setXYZ(r,gr.x,gr.y,gr.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,d=o.normalized,c=new h.constructor(l.length*u),p=0,f=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)c[f++]=h[p++]}return new kr(c,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new nc,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,d=h.length;u<d;u++){let c=h[u],p=t(c,i);l.push(p)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){let p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(r))}let n=t.morphAttributes;for(let h in n){let u=[],d=n[h];for(let c=0,p=d.length;c<p;c++)u.push(d[c].clone(r));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$s=new I,lf=new I,hf=new He,Qr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=$s.subVectors(r,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta($s),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||hf.getNormalMatrix(e),i=this.coplanarPoint($s).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uf=0,Si=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=wa,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Lu,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Qr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new he().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ur=new I,Qs=new I,hn=new I,un=new I,sc=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Qs.copy(e).add(t).multiplyScalar(.5),hn.copy(t).sub(e).normalize(),un.copy(this.origin).sub(Qs);let a=e.distanceTo(t)*.5,n=-this.direction.dot(hn),s=un.dot(this.direction),o=-un.dot(hn),l=un.lengthSq(),h=Math.abs(1-n*n),u,d,c,p;if(h>0)if(u=n*o-s,d=n*s-o,p=a*h,u>=0)if(d>=-p)if(d<=p){let f=1/h;u*=f,d*=f,c=u*(u+n*d+2*s)+d*(n*u+d+2*o)+l}else d=a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d=-a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d<=-p?(u=Math.max(0,-(-n*a+s)),d=u>0?-a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l):d<=p?(u=0,d=Math.min(Math.max(-a,-o),a),c=d*(d+2*o)+l):(u=Math.max(0,-(n*a+s)),d=u>0?a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l);else d=n>0?-a:a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qs).addScaledVector(hn,d),c}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let r=Ur.dot(this.direction),i=Ur.dot(Ur)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(r=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(r=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),u>=0?(s=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,u=e.x-n.x,d=e.y-n.y,c=e.z-n.z,p=t.x-n.x,f=t.y-n.y,_=t.z-n.z,g=r.x-n.x,m=r.y-n.y,x=r.z-n.z,T=Math.abs(o),M=Math.abs(l),A=Math.abs(h),E,v,b,R,L,P,F,D,B,z,Y,G;if(T>=M&&T>=A?(b=o,P=u,B=p,G=g,o>=0?(E=l,v=h,R=d,L=c,F=f,D=_,z=m,Y=x):(E=h,v=l,R=c,L=d,F=_,D=f,z=x,Y=m)):M>=A?(b=l,P=d,B=f,G=m,l>=0?(E=h,v=o,R=c,L=u,F=_,D=p,z=x,Y=g):(E=o,v=h,R=u,L=c,F=p,D=_,z=g,Y=x)):(b=h,P=c,B=_,G=x,h>=0?(E=o,v=l,R=u,L=d,F=p,D=f,z=g,Y=m):(E=l,v=o,R=d,L=u,F=f,D=p,z=m,Y=g)),b===0)return null;let K=E/b,X=v/b,j=1/b,Me=R-K*P,Te=L-X*P,J=F-K*B,re=D-X*B,ye=z-K*G,Pe=Y-X*G,Re=ye*re-Pe*J,ne=Me*Pe-Te*ye,Ve=J*Te-re*Me;if(i){if(Re<0||ne<0||Ve<0)return null}else if((Re<0||ne<0||Ve<0)&&(Re>0||ne>0||Ve>0))return null;let Ze=Re+ne+Ve;if(Ze===0)return null;let we=j*(Re*P+ne*B+Ve*G);return(Ze>0?we<0:we>0)?null:this.at(we/Ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ih=new lt,pi=new sc,cn=new ia,Uh=new I,dn=new I,pn=new I,fn=new I,Dh=new I,Oh=new I,Fh=new I,mn=new he,gn=new he,vn=new he,eo=new gt,_n=new gt,zh=new I,xn=new I,Ct=class extends Ht{constructor(e=new kt,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let i=this.geometry,a=i.attributes[e],n=i.morphAttributes[e],s=i.morphTargetsRelative;r.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){_n.setScalar(0);for(let l=0,h=n.length;l<h;l++){let u=o[l];u!==0&&(eo.fromBufferAttribute(n[l],t),s?_n.addScaledVector(eo,u):_n.addScaledVector(eo.sub(r),u))}r.add(_n)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),cn.copy(r.boundingSphere),cn.applyMatrix4(a),pi.copy(e.ray).recast(e.near),!(cn.containsPoint(pi.origin)===!1&&(pi.intersectSphere(cn,Uh)===null||pi.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Ih.copy(a).invert(),pi.copy(e.ray).applyMatrix4(Ih),!(r.boundingBox!==null&&pi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,c=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let _=d[p],g=n[_.materialIndex],m=Math.max(_.start,c.start),x=Math.min(s.count,Math.min(_.start+_.count,c.start+c.count));for(let T=m,M=x;T<M;T+=3){let A=s.getX(T),E=s.getX(T+1),v=s.getX(T+2);i=Mn(this,g,e,r,l,h,u,A,E,v),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,c.start),f=Math.min(s.count,c.start+c.count);for(let _=p,g=f;_<g;_+=3){let m=s.getX(_),x=s.getX(_+1),T=s.getX(_+2);i=Mn(this,n,e,r,l,h,u,m,x,T),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let _=d[p],g=n[_.materialIndex],m=Math.max(_.start,c.start),x=Math.min(o.count,Math.min(_.start+_.count,c.start+c.count));for(let T=m,M=x;T<M;T+=3){let A=T,E=T+1,v=T+2;i=Mn(this,g,e,r,l,h,u,A,E,v),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let p=Math.max(0,c.start),f=Math.min(o.count,c.start+c.count);for(let _=p,g=f;_<g;_+=3){let m=_,x=_+1,T=_+2;i=Mn(this,n,e,r,l,h,u,m,x,T),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function cf(e,t,r,i,a,n,s,o){let l;if(t.side===Dt?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===mi,o),l===null)return null;xn.copy(o),xn.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(xn);return h<r.near||h>r.far?null:{distance:h,point:xn.clone(),object:e}}function Mn(e,t,r,i,a,n,s,o,l,h){e.getVertexAttribute("position",o,dn),e.getVertexAttribute("position",l,pn),e.getVertexAttribute("position",h,fn);let u=cf(e,t,r,i,dn,pn,fn,zh);if(u){let d=new I;Nh.getBarycoord(zh,dn,pn,fn,d),a&&(e.getVertexAttribute("uv",o,mn),e.getVertexAttribute("uv",l,gn),e.getVertexAttribute("uv",h,vn),u.uv=new he().addScaledVector(mn,d.x).addScaledVector(gn,d.y).addScaledVector(vn,d.z)),n&&(e.getVertexAttribute("uv1",o,mn),e.getVertexAttribute("uv1",l,gn),e.getVertexAttribute("uv1",h,vn),u.uv1=new he().addScaledVector(mn,d.x).addScaledVector(gn,d.y).addScaledVector(vn,d.z)),s&&(e.getVertexAttribute("normal",o,Dh),e.getVertexAttribute("normal",l,Oh),e.getVertexAttribute("normal",h,Fh),u.normal=new I().addScaledVector(Dh,d.x).addScaledVector(Oh,d.y).addScaledVector(Fh,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new I,materialIndex:0};Nh.getNormal(dn,pn,fn,c.normal),u.face=c,u.barycoord=d}return u}var aa=class extends ir{constructor(e=null,t=1,r=1,i,a,n,s,o,l=ft,h=ft,u,d){super(null,n,s,o,l,h,i,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bh=class extends kr{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gi=new lt,kh=new lt,yn=[],Vh=new yi,df=new lt,xa=new Ct,Ma=new ia,oc=class extends Ct{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bh(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Gi),Vh.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ia),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Gi),Ma.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(r),e.ray.intersectsSphere(Ma)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Gi),kh.multiplyMatrices(r,Gi),xa.matrixWorld=kh,xa.raycast(e,yn);for(let n=0,s=yn.length;n<s;n++){let o=yn[n];o.instanceId=a,o.object=this,t.push(o)}yn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(i*this.count),i,this.count,za,$t));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;return a[o]=s,a.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fi=new ia,pf=new he(.5,.5),Sn=new I,Ua=class{constructor(e=new Qr,t=new Qr,r=new Qr,i=new Qr,a=new Qr,n=new Qr){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=dr,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],d=a[6],c=a[7],p=a[8],f=a[9],_=a[10],g=a[11],m=a[12],x=a[13],T=a[14],M=a[15];if(i[0].setComponents(l-n,c-h,g-p,M-m).normalize(),i[1].setComponents(l+n,c+h,g+p,M+m).normalize(),i[2].setComponents(l+s,c+u,g+f,M+x).normalize(),i[3].setComponents(l-s,c-u,g-f,M-x).normalize(),r)i[4].setComponents(o,d,_,T).normalize(),i[5].setComponents(l-o,c-d,g-_,M-T).normalize();else if(i[4].setComponents(l-o,c-d,g-_,M-T).normalize(),t===dr)i[5].setComponents(l+o,c+d,g+_,M+T).normalize();else if(t===Ia)i[5].setComponents(o,d,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);let t=pf.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Sn.x=i.normal.x>0?e.max.x:e.min.x,Sn.y=i.normal.y>0?e.max.y:e.min.y,Sn.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new lt,ff=class lc{constructor(){this.coordinateSystem=dr,this._frustums=[],this._count=0}setFromArrayCamera(t){let r=t.cameras,i=this._frustums;for(let a=0;a<r.length;a++){let n=r[a];Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ua),i[a].setFromProjectionMatrix(Gh,n.coordinateSystem,n.reversedDepth)}return this._count=r.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].intersectsBox(t))return!0;return!1}containsPoint(t){let r=this._frustums;for(let i=0;i<this._count;i++)if(r[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let r=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)r[a]===void 0&&(r[a]=new Ua),r[a].copy(i[a]);return this._count=t._count,this}clone(){return new lc().copy(this)}},mf=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new lt,Yo=new sc,bn=new ia,Tn=new I,NM=class extends Ht{constructor(e=new kt,t=new mf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bn.copy(r.boundingSphere),bn.applyMatrix4(i),bn.radius+=a,e.ray.intersectsSphere(bn)===!1)return;Hh.copy(i).invert(),Yo.copy(e.ray).applyMatrix4(Hh);let s=a/i.getMaxScaleOnAxis(),o=s*s,l=r.index,h=r.attributes.position;if(l!==null){let u=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let c=u,p=d;c<p;c++){let f=l.getX(c);Tn.fromBufferAttribute(h,f),Wh(Tn,f,o,i,e,t,this)}}else{let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let c=u,p=d;c<p;c++)Tn.fromBufferAttribute(h,c),Wh(Tn,c,o,i,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function Wh(e,t,r,i,a,n,s){let o=Yo.distanceSqToPoint(e);if(o<r){let l=new I;Yo.closestPointToPoint(e,l),l.applyMatrix4(i);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var hc=class extends ir{constructor(e=[],t=ti,r,i,a,n,s,o,l,h){super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends ir{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends ir{constructor(e,t,r=br,i,a,n,s=ft,o=ft,l,h=Vr,u=1){if(h!==Vr&&h!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uc=class extends Qi{constructor(e,t=br,r=ti,i,a,n=ft,s=ft,o,l=Vr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,r,i,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cc=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class dc extends kt{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],d=[],c=0,p=0;f("z","y","x",-1,-1,i,r,t,s,n,0),f("z","y","x",1,-1,i,r,-t,s,n,1),f("x","z","y",1,1,t,i,r,a,s,2),f("x","z","y",1,-1,t,i,-r,a,s,3),f("x","y","z",1,-1,t,r,i,a,n,4),f("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function f(_,g,m,x,T,M,A,E,v,b,R){let L=M/v,P=A/b,F=M/2,D=A/2,B=E/2,z=v+1,Y=b+1,G=0,K=0,X=new I;for(let j=0;j<Y;j++){let Me=j*P-D;for(let Te=0;Te<z;Te++){let J=Te*L-F;X[_]=J*x,X[g]=Me*T,X[m]=B,h.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=E>0?1:-1,u.push(X.x,X.y,X.z),d.push(Te/v),d.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let Me=0;Me<v;Me++){let Te=c+Me+z*j,J=c+Me+z*(j+1),re=c+(Me+1)+z*(j+1),ye=c+(Me+1)+z*j;l.push(Te,J,ye),l.push(J,re,ye),K+=6}o.addGroup(p,K,R),p+=K,c+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},IM=class pc extends kt{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],h=new I,u=new he;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=r;d++,c+=3){let p=i+d/r*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[c]/t+1)/2,u.y=(s[c+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=r;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$n=class fc extends kt{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],d=[],c=[],p=[],f=0,_=[],g=i/2,m=0;x(),s===!1&&(t>0&&T(!0),r>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(p,2));function x(){let M=new I,A=new I,E=0,v=(r-t)/i;for(let b=0;b<=n;b++){let R=[],L=b/n,P=L*(r-t)+t;for(let F=0;F<=a;F++){let D=F/a,B=D*l+o,z=Math.sin(B),Y=Math.cos(B);A.x=P*z,A.y=-L*i+g,A.z=P*Y,d.push(A.x,A.y,A.z),M.set(z,v,Y).normalize(),c.push(M.x,M.y,M.z),p.push(D,1-L),R.push(f++)}_.push(R)}for(let b=0;b<a;b++)for(let R=0;R<n;R++){let L=_[R][b],P=_[R+1][b],F=_[R+1][b+1],D=_[R][b+1];(t>0||R!==0)&&(u.push(L,P,D),E+=3),(r>0||R!==n-1)&&(u.push(P,F,D),E+=3)}h.addGroup(m,E,0),m+=E}function T(M){let A=f,E=new he,v=new I,b=0,R=M===!0?t:r,L=M===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,g*L,0),c.push(0,L,0),p.push(.5,.5),f++;let P=f;for(let F=0;F<=a;F++){let D=F/a*l+o,B=Math.cos(D),z=Math.sin(D);v.x=R*z,v.y=g*L,v.z=R*B,d.push(v.x,v.y,v.z),c.push(0,L,0),E.x=B*.5+.5,E.y=z*.5*L+.5,p.push(E.x,E.y),f++}for(let F=0;F<a;F++){let D=A+F,B=P+F;M===!0?u.push(B,B+1,D):u.push(B+1,B,D),b+=3}h.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mc=class gc extends $n{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new gc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gf=class vc extends kt{constructor(t=[],r=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:a};let n=[],s=[];o(a),h(i),u(),this.setAttribute("position",new at(n,3)),this.setAttribute("normal",new at(n.slice(),3)),this.setAttribute("uv",new at(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let T=new I,M=new I,A=new I;for(let E=0;E<r.length;E+=3)p(r[E+0],T),p(r[E+1],M),p(r[E+2],A),l(T,M,A,x)}function l(x,T,M,A){let E=A+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let R=x.clone().lerp(M,b/E),L=T.clone().lerp(M,b/E),P=E-b;for(let F=0;F<=P;F++)F===0&&b===E?v[b][F]=R:v[b][F]=R.clone().lerp(L,F/P)}for(let b=0;b<E;b++)for(let R=0;R<2*(E-b)-1;R++){let L=Math.floor(R/2);R%2===0?(c(v[b][L+1]),c(v[b+1][L]),c(v[b][L])):(c(v[b][L+1]),c(v[b+1][L+1]),c(v[b+1][L]))}}function h(x){let T=new I;for(let M=0;M<n.length;M+=3)T.x=n[M+0],T.y=n[M+1],T.z=n[M+2],T.normalize().multiplyScalar(x),n[M+0]=T.x,n[M+1]=T.y,n[M+2]=T.z}function u(){let x=new I;for(let T=0;T<n.length;T+=3){x.x=n[T+0],x.y=n[T+1],x.z=n[T+2];let M=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;s.push(M,1-A)}f(),d()}function d(){for(let x=0;x<s.length;x+=6){let T=s[x+0],M=s[x+2],A=s[x+4],E=Math.max(T,M,A),v=Math.min(T,M,A);E>.9&&v<.1&&(T<.2&&(s[x+0]+=1),M<.2&&(s[x+2]+=1),A<.2&&(s[x+4]+=1))}}function c(x){n.push(x.x,x.y,x.z)}function p(x,T){let M=x*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function f(){let x=new I,T=new I,M=new I,A=new I,E=new he,v=new he,b=new he;for(let R=0,L=0;R<n.length;R+=9,L+=6){x.set(n[R+0],n[R+1],n[R+2]),T.set(n[R+3],n[R+4],n[R+5]),M.set(n[R+6],n[R+7],n[R+8]),E.set(s[L+0],s[L+1]),v.set(s[L+2],s[L+3]),b.set(s[L+4],s[L+5]),A.copy(x).add(T).add(M).divideScalar(3);let P=g(A);_(E,L+0,x,P),_(v,L+2,T,P),_(b,L+4,M,P)}}function _(x,T,M,A){A<0&&x.x===1&&(s[T]=x.x-1),M.x===0&&M.z===0&&(s[T]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.vertices,t.indices,t.radius,t.detail)}},Er=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],u=r[i+1]-h,d=(n-h)/u;return(i+d)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new he:new I);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new I,i=[],a=[],n=[],s=new I,o=new lt;for(let c=0;c<=e;c++){let p=c/e;i[c]=this.getTangentAt(p,new I)}a[0]=new I,n[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),u<=l&&(l=u,r.set(0,1,0)),d<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let c=1;c<=e;c++){if(a[c]=a[c-1].clone(),n[c]=n[c-1].clone(),s.crossVectors(i[c-1],i[c]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Je(i[c-1].dot(i[c]),-1,1));a[c].applyMatrix4(o.makeRotationAxis(s,p))}n[c].crossVectors(i[c],a[c])}if(t===!0){let c=Math.acos(Je(a[0].dot(a[e]),-1,1));c/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(c=-c);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(i[p],c*p)),n[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ll=class extends Er{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new he){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,c=l-this.aY;o=d*h-c*u+this.aX,l=d*u+c*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vf=class extends ll{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function hl(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,d){let c=(s-n)/h-(o-n)/(h+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+d)+(l-o)/d;c*=u,p*=u,a(s,o,c,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var Xh=new I,jh=new I,to=new hl,ro=new hl,io=new hl,_f=class extends Er{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new I){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(jh.subVectors(i[0],i[1]).add(i[0]),l=jh);let u=i[s%a],d=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(Xh.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Xh),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),c),f=Math.pow(u.distanceToSquared(d),c),_=Math.pow(d.distanceToSquared(h),c);f<1e-4&&(f=1),p<1e-4&&(p=f),_<1e-4&&(_=f),to.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,f,_),ro.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,f,_),io.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,f,_)}else this.curveType==="catmullrom"&&(to.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ro.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),io.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return r.set(to.calc(o),ro.calc(o),io.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qh(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function xf(e,t){let r=1-e;return r*r*t}function Mf(e,t){return 2*(1-e)*e*t}function yf(e,t){return e*e*t}function Aa(e,t,r,i){return xf(e,t)+Mf(e,r)+yf(e,i)}function Sf(e,t){let r=1-e;return r*r*r*t}function bf(e,t){let r=1-e;return 3*r*r*e*t}function Tf(e,t){return 3*(1-e)*e*e*t}function Ef(e,t){return e*e*e*t}function Ra(e,t,r,i,a){return Sf(e,t)+bf(e,r)+Tf(e,i)+Ef(e,a)}var _c=class extends Er{constructor(e=new he,t=new he,r=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new he){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ra(e,i.x,a.x,n.x,s.x),Ra(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wf=class extends Er{constructor(e=new I,t=new I,r=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new I){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ra(e,i.x,a.x,n.x,s.x),Ra(e,i.y,a.y,n.y,s.y),Ra(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Er{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Af=class extends Er{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Er{constructor(e=new he,t=new he,r=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new he){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Aa(e,i.x,a.x,n.x),Aa(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rf=class extends Er{constructor(e=new I,t=new I,r=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new I){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Aa(e,i.x,a.x,n.x),Aa(e,i.y,a.y,n.y),Aa(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Er{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],u=i[n>i.length-3?i.length-1:n+2];return r.set(qh(s,o.x,l.x,h.x,u.x),qh(s,o.y,l.y,h.y,u.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:_f,CubicBezierCurve:_c,CubicBezierCurve3:wf,EllipseCurve:ll,LineCurve:xc,LineCurve3:Af,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:Rf,SplineCurve:yc}),Cf=class extends Er{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Jo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Yh=class extends Cf{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new xc(this.currentPoint.clone(),new he(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new Mc(this.currentPoint.clone(),new he(e,t),new he(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new _c(this.currentPoint.clone(),new he(e,t),new he(r,i),new he(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new yc(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new ll(e,t,r,i,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lf=class extends Yh{constructor(e){super(e),this.uuid=ra(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new Yh().fromJSON(i))}return this}};function Pf(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=Sc(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(i&&(n=Of(e,t,n,r)),e.length>80*r){o=e[0],l=e[1];let u=o,d=l;for(let c=r;c<a;c+=r){let p=e[c],f=e[c+1];p<o&&(o=p),f<l&&(l=f),p>u&&(u=p),f>d&&(d=f)}h=Math.max(u-o,d-l),h=h!==0?32767/h:0}return Da(n,s,r,o,l,h,0),s}function Sc(e,t,r,i,a){let n;if(a===qf(e,t,r,i)>0)for(let s=t;s<r;s+=i)n=Jh(s/i|0,e[s],e[s+1],n);else for(let s=r-i;s>=t;s-=i)n=Jh(s/i|0,e[s],e[s+1],n);return n&&ea(n,n.next)&&(Fa(n),n=n.next),n}function _i(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(ea(r,r.next)||vt(r.prev,r,r.next)===0)){if(Fa(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function Da(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Vf(e,i,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?If(e,i,a,n):Nf(e)){t.push(l.i,e.i,h.i),Fa(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Uf(_i(e),t),Da(e,t,r,i,a,n,2)):s===2&&Df(e,t,r,i,a,n):Da(_i(e),t,r,i,a,n,1);break}}}function Nf(e){let t=e.prev,r=e,i=e.next;if(vt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,u=Math.min(a,n,s),d=Math.min(o,l,h),c=Math.max(a,n,s),p=Math.max(o,l,h),f=i.next;for(;f!==t;){if(f.x>=u&&f.x<=c&&f.y>=d&&f.y<=p&&Ta(a,o,n,l,s,h,f.x,f.y)&&vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function If(e,t,r,i){let a=e.prev,n=e,s=e.next;if(vt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,d=n.y,c=s.y,p=Math.min(o,l,h),f=Math.min(u,d,c),_=Math.max(o,l,h),g=Math.max(u,d,c),m=Zo(p,f,t,r,i),x=Zo(_,g,t,r,i),T=e.prevZ,M=e.nextZ;for(;T&&T.z>=m&&M&&M.z<=x;){if(T.x>=p&&T.x<=_&&T.y>=f&&T.y<=g&&T!==a&&T!==s&&Ta(o,u,l,d,h,c,T.x,T.y)&&vt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=_&&M.y>=f&&M.y<=g&&M!==a&&M!==s&&Ta(o,u,l,d,h,c,M.x,M.y)&&vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=p&&T.x<=_&&T.y>=f&&T.y<=g&&T!==a&&T!==s&&Ta(o,u,l,d,h,c,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=g&&M!==a&&M!==s&&Ta(o,u,l,d,h,c,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Uf(e,t){let r=e;do{let i=r.prev,a=r.next.next;!ea(i,a)&&Tc(i,r,r.next,a)&&Oa(i,a)&&Oa(a,i)&&(t.push(i.i,r.i,a.i),Fa(r),Fa(r.next),r=e=a),r=r.next}while(r!==e);return _i(r)}function Df(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Wf(s,o)){let l=Ec(s,o);s=_i(s,s.next),l=_i(l,l.next),Da(s,t,r,i,a,n,0),Da(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Of(e,t,r,i){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=Sc(e,o,l,i,!1);h===h.next&&(h.steiner=!0),a.push(Hf(h))}a.sort(Ff);for(let n=0;n<a.length;n++)r=zf(a[n],r);return r}function Ff(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);r=i-a}return r}function zf(e,t){let r=Bf(e,t);if(!r)return t;let i=Ec(r,e);return _i(i,i.next),_i(r,r.next)}function Bf(e,t){let r=t,i=e.x,a=e.y,n=-1/0,s;if(ea(e,r))return r;do{if(ea(e,r.next))return r.next;if(a<=r.y&&a>=r.next.y&&r.next.y!==r.y){let d=r.x+(a-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=i&&d>n&&(n=d,s=r.x<r.next.x?r:r.next,d===i))return s}r=r.next}while(r!==t);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&bc(a<h?i:n,a,l,h,a<h?n:i,a,r.x,r.y)){let d=Math.abs(a-r.y)/(i-r.x);Oa(r,e)&&(d<u||d===u&&(r.x>s.x||r.x===s.x&&kf(s,r)))&&(s=r,u=d)}r=r.next}while(r!==o);return s}function kf(e,t){return vt(e.prev,e,t.prev)<0&&vt(t.next,e,e.next)<0}function Vf(e,t,r,i){let a=e;do a.z===0&&(a.z=Zo(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Gf(a)}function Gf(e){let t,r=1;do{let i=e,a;e=null;let n=null;for(t=0;i;){t++;let s=i,o=0;for(let h=0;h<r&&(o++,s=s.nextZ,!!s);h++);let l=r;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=s}n.nextZ=null,r*=2}while(t>1);return e}function Zo(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Hf(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function bc(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function Ta(e,t,r,i,a,n,s,o){return!(e===s&&t===o)&&bc(e,t,r,i,a,n,s,o)}function Wf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xf(e,t)&&(Oa(e,t)&&Oa(t,e)&&jf(e,t)&&(vt(e.prev,e,t.prev)||vt(e,t.prev,t))||ea(e,t)&&vt(e.prev,e,e.next)>0&&vt(t.prev,t,t.next)>0)}function vt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function ea(e,t){return e.x===t.x&&e.y===t.y}function Tc(e,t,r,i){let a=wn(vt(e,t,r)),n=wn(vt(e,t,i)),s=wn(vt(r,i,e)),o=wn(vt(r,i,t));return!!(a!==n&&s!==o||a===0&&En(e,r,t)||n===0&&En(e,i,t)||s===0&&En(r,e,i)||o===0&&En(r,t,i))}function En(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function wn(e){return e>0?1:e<0?-1:0}function Xf(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Tc(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function Oa(e,t){return vt(e.prev,e,e.next)<0?vt(e,t,e.next)>=0&&vt(e,e.prev,t)>=0:vt(e,t,e.prev)<0||vt(e,e.next,t)<0}function jf(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Ec(e,t){let r=Ko(e.i,e.x,e.y),i=Ko(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Jh(e,t,r,i){let a=Ko(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Fa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ko(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qf(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Yf=class{static triangulate(e,t,r=2){return Pf(e,t,r)}},An=class wc{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return wc.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];Zh(t),Kh(i,t);let s=t.length;r.forEach(Zh);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Kh(i,r[l]);let o=Yf.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Zh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Kh(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var UM=class Ac extends kt{constructor(t=new Lf([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,u=r.steps!==void 0?r.steps:1,d=r.depth!==void 0?r.depth:1,c=r.bevelEnabled!==void 0?r.bevelEnabled:!0,p=r.bevelThickness!==void 0?r.bevelThickness:.2,f=r.bevelSize!==void 0?r.bevelSize:p-.1,_=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,m=r.extrudePath,x=r.UVGenerator!==void 0?r.UVGenerator:Jf,T,M=!1,A,E,v,b;if(m){T=m.getSpacedPoints(u),M=!0,c=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,ie),E=new I,v=new I,b=new I}c||(g=0,p=0,f=0,_=0);let R=o.extractPoints(h),L=R.shape,P=R.holes;!An.isClockWise(L)&&(L=L.reverse());for(let ie=0,oe=P.length;ie<oe;ie++){let ae=P[ie];An.isClockWise(ae)&&(P[ie]=ae.reverse())}function F(ie){let oe=10000000000000001e-36,ae=ie[0];for(let ve=1;ve<=ie.length;ve++){let Ee=ve%ie.length,Ce=ie[Ee],Ne=Ce.x-ae.x,qe=Ce.y-ae.y,Ye=Ne*Ne+qe*qe,rt=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(ae.x),Math.abs(ae.y)),U=oe*rt*rt;if(Ye<=U){ie.splice(Ee,1),ve--;continue}ae=Ce}}F(L),P.forEach(F);let D=P.length,B=L;for(let ie=0;ie<D;ie++){let oe=P[ie];L=L.concat(oe)}function z(ie,oe,ae){return oe||Fe("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(oe,ae)}let Y=L.length;function G(ie,oe,ae){let ve,Ee,Ce,Ne=ie.x-oe.x,qe=ie.y-oe.y,Ye=ae.x-ie.x,rt=ae.y-ie.y,U=Ne*Ne+qe*qe,Rt=Ne*rt-qe*Ye;if(Math.abs(Rt)>Number.EPSILON){let We=Math.sqrt(U),yt=Math.sqrt(Ye*Ye+rt*rt),ue=oe.x-qe/We,st=oe.y+Ne/We,Oe=ae.x-rt/yt,Ge=ae.y+Ye/yt,bt=((Oe-ue)*rt-(Ge-st)*Ye)/(Ne*rt-qe*Ye);ve=ue+Ne*bt-ie.x,Ee=st+qe*bt-ie.y;let w=ve*ve+Ee*Ee;if(w<=2)return new he(ve,Ee);Ce=Math.sqrt(w/2)}else{let We=!1;Ne>Number.EPSILON?Ye>Number.EPSILON&&(We=!0):Ne<-Number.EPSILON?Ye<-Number.EPSILON&&(We=!0):Math.sign(qe)===Math.sign(rt)&&(We=!0),We?(ve=-qe,Ee=Ne,Ce=Math.sqrt(U)):(ve=Ne,Ee=qe,Ce=Math.sqrt(U/2))}return new he(ve/Ce,Ee/Ce)}let K=[];for(let ie=0,oe=B.length,ae=oe-1,ve=ie+1;ie<oe;ie++,ae++,ve++)ae===oe&&(ae=0),ve===oe&&(ve=0),K[ie]=G(B[ie],B[ae],B[ve]);let X=[],j,Me=K.concat();for(let ie=0,oe=D;ie<oe;ie++){let ae=P[ie];j=[];for(let ve=0,Ee=ae.length,Ce=Ee-1,Ne=ve+1;ve<Ee;ve++,Ce++,Ne++)Ce===Ee&&(Ce=0),Ne===Ee&&(Ne=0),j[ve]=G(ae[ve],ae[Ce],ae[Ne]);X.push(j),Me=Me.concat(j)}let Te;if(g===0)Te=An.triangulateShape(B,P);else{let ie=[],oe=[];for(let ae=0;ae<g;ae++){let ve=ae/g,Ee=p*Math.cos(ve*Math.PI/2),Ce=f*Math.sin(ve*Math.PI/2)+_;for(let Ne=0,qe=B.length;Ne<qe;Ne++){let Ye=z(B[Ne],K[Ne],Ce);ne(Ye.x,Ye.y,-Ee),ve===0&&ie.push(Ye)}for(let Ne=0,qe=D;Ne<qe;Ne++){let Ye=P[Ne];j=X[Ne];let rt=[];for(let U=0,Rt=Ye.length;U<Rt;U++){let We=z(Ye[U],j[U],Ce);ne(We.x,We.y,-Ee),ve===0&&rt.push(We)}ve===0&&oe.push(rt)}}Te=An.triangulateShape(ie,oe)}let J=Te.length,re=f+_;for(let ie=0;ie<Y;ie++){let oe=c?z(L[ie],Me[ie],re):L[ie];M?(v.copy(A.normals[0]).multiplyScalar(oe.x),E.copy(A.binormals[0]).multiplyScalar(oe.y),b.copy(T[0]).add(v).add(E),ne(b.x,b.y,b.z)):ne(oe.x,oe.y,0)}for(let ie=1;ie<=u;ie++)for(let oe=0;oe<Y;oe++){let ae=c?z(L[oe],Me[oe],re):L[oe];M?(v.copy(A.normals[ie]).multiplyScalar(ae.x),E.copy(A.binormals[ie]).multiplyScalar(ae.y),b.copy(T[ie]).add(v).add(E),ne(b.x,b.y,b.z)):ne(ae.x,ae.y,d/u*ie)}for(let ie=g-1;ie>=0;ie--){let oe=ie/g,ae=p*Math.cos(oe*Math.PI/2),ve=f*Math.sin(oe*Math.PI/2)+_;for(let Ee=0,Ce=B.length;Ee<Ce;Ee++){let Ne=z(B[Ee],K[Ee],ve);ne(Ne.x,Ne.y,d+ae)}for(let Ee=0,Ce=P.length;Ee<Ce;Ee++){let Ne=P[Ee];j=X[Ee];for(let qe=0,Ye=Ne.length;qe<Ye;qe++){let rt=z(Ne[qe],j[qe],ve);M?ne(rt.x,rt.y+T[u-1].y,T[u-1].x+ae):ne(rt.x,rt.y,d+ae)}}}ye(),Pe();function ye(){let ie=a.length/3;if(c){let oe=0,ae=Y*oe;for(let ve=0;ve<J;ve++){let Ee=Te[ve];Ve(Ee[2]+ae,Ee[1]+ae,Ee[0]+ae)}oe=u+g*2,ae=Y*oe;for(let ve=0;ve<J;ve++){let Ee=Te[ve];Ve(Ee[0]+ae,Ee[1]+ae,Ee[2]+ae)}}else{for(let oe=0;oe<J;oe++){let ae=Te[oe];Ve(ae[2],ae[1],ae[0])}for(let oe=0;oe<J;oe++){let ae=Te[oe];Ve(ae[0]+Y*u,ae[1]+Y*u,ae[2]+Y*u)}}i.addGroup(ie,a.length/3-ie,0)}function Pe(){let ie=a.length/3,oe=0;Re(B,oe),oe+=B.length;for(let ae=0,ve=P.length;ae<ve;ae++){let Ee=P[ae];Re(Ee,oe),oe+=Ee.length}i.addGroup(ie,a.length/3-ie,1)}function Re(ie,oe){let ae=ie.length;for(;--ae>=0;){let ve=ae,Ee=ae-1;Ee<0&&(Ee=ie.length-1);for(let Ce=0,Ne=u+g*2;Ce<Ne;Ce++){let qe=Y*Ce,Ye=Y*(Ce+1),rt=oe+ve+qe,U=oe+Ee+qe,Rt=oe+Ee+Ye,We=oe+ve+Ye;Ze(rt,U,Rt,We)}}}function ne(ie,oe,ae){l.push(ie),l.push(oe),l.push(ae)}function Ve(ie,oe,ae){we(ie),we(oe),we(ae);let ve=a.length/3,Ee=x.generateTopUV(i,a,ve-3,ve-2,ve-1);nt(Ee[0]),nt(Ee[1]),nt(Ee[2])}function Ze(ie,oe,ae,ve){we(ie),we(oe),we(ve),we(oe),we(ae),we(ve);let Ee=a.length/3,Ce=x.generateSideWallUV(i,a,Ee-6,Ee-3,Ee-2,Ee-1);nt(Ce[0]),nt(Ce[1]),nt(Ce[3]),nt(Ce[1]),nt(Ce[2]),nt(Ce[3])}function we(ie){a.push(l[ie*3+0]),a.push(l[ie*3+1]),a.push(l[ie*3+2])}function nt(ie){n.push(ie.x),n.push(ie.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Zf(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Jo[a.type]().fromJSON(a)),new Ac(i,t.options)}},Jf={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],u=t[a*3+1];return[new he(n,s),new he(o,l),new he(h,u)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],u=t[i*3+1],d=t[i*3+2],c=t[a*3],p=t[a*3+1],f=t[a*3+2],_=t[n*3],g=t[n*3+1],m=t[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new he(s,1-l),new he(h,1-d),new he(c,1-f),new he(_,1-m)]:[new he(o,1-l),new he(u,1-d),new he(p,1-f),new he(g,1-m)]}};function Zf(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var DM=class Rc extends gf{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Rc(t.radius,t.detail)}},Qn=class Cc extends kt{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,u=l+1,d=t/o,c=r/l,p=[],f=[],_=[],g=[];for(let m=0;m<u;m++){let x=m*c-s;for(let T=0;T<h;T++){let M=T*d-n;f.push(M,-x,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let T=x+h*m,M=x+h*(m+1),A=x+1+h*(m+1),E=x+1+h*m;p.push(T,M,E),p.push(M,A,E)}this.setIndex(p),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cc(t.width,t.height,t.widthSegments,t.heightSegments)}},Lc=class Pc extends kt{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,u=[],d=new I,c=new I,p=[],f=[],_=[],g=[];for(let m=0;m<=i;m++){let x=[],T=m/i,M=s+T*o,A=t*Math.cos(M),E=Math.sqrt(t*t-A*A),v=0;m===0&&s===0?v=.5/r:m===i&&l===Math.PI&&(v=-.5/r);for(let b=0;b<=r;b++){let R=b/r,L=a+R*n;d.x=-E*Math.cos(L),d.y=A,d.z=E*Math.sin(L),f.push(d.x,d.y,d.z),c.copy(d).normalize(),_.push(c.x,c.y,c.z),g.push(R+v,1-T),x.push(h++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<r;x++){let T=u[m][x+1],M=u[m][x],A=u[m+1][x],E=u[m+1][x+1];(m!==0||s>0)&&p.push(T,M,E),(m!==i-1||l<Math.PI)&&p.push(M,A,E)}this.setIndex(p),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},OM=class Nc extends kt{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},i=Math.floor(i),a=Math.floor(a);let l=[],h=[],u=[],d=[],c=new I,p=new I,f=new I;for(let _=0;_<=i;_++){let g=s+_/i*o;for(let m=0;m<=a;m++){let x=m/a*n;p.x=(t+r*Math.cos(g))*Math.cos(x),p.y=(t+r*Math.cos(g))*Math.sin(x),p.z=r*Math.sin(g),h.push(p.x,p.y,p.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),f.subVectors(p,c).normalize(),u.push(f.x,f.y,f.z),d.push(m/a),d.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=a;g++){let m=(a+1)*_+g-1,x=(a+1)*(_-1)+g-1,T=(a+1)*(_-1)+g,M=(a+1)*_+g;l.push(m,x,M),l.push(x,T,M)}this.setIndex(l),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ta(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if($h(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if($h(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function zt(e){let t={};for(let r=0;r<e.length;r++){let i=ta(e[r]);for(let a in i)t[a]=i[a]}return t}function $h(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Kf(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Ic(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var $f={clone:ta,merge:zt},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new je().setHex(i.value);break;case"v2":this.uniforms[r].value=new he().fromArray(i.value);break;case"v3":this.uniforms[r].value=new I().fromArray(i.value);break;case"v4":this.uniforms[r].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new He().fromArray(i.value);break;case"m4":this.uniforms[r].value=new lt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tm=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jn,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uc=class extends Si{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jn,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rm=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},im=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Rn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ba=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},am=class extends Ba{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case gh:a=e,s=2*t-r;break;case vh:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case gh:n=e,o=2*r-t;break;case vh:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,c=this._weightNext,p=(r-t)/(i-t),f=p*p,_=f*p,g=-d*_+2*d*f-d*p,m=(1+d)*_+(-1.5-2*d)*f+(-.5+d)*p+1,x=(-1-c)*_+(1.5+c)*f+.5*p,T=c*_-c*f;for(let M=0;M!==s;++M)a[M]=g*n[h+M]+m*n[l+M]+x*n[o+M]+T*n[u+M];return a}},nm=class extends Ba{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),u=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*u+n[o+d]*h;return a}},sm=class extends Ba{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},om=class extends Ba{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(r-t)/(i-t),f=1-p;for(let _=0;_!==s;++_)a[_]=n[l+_]*f+n[o+_]*p;return a}let d=s*2,c=e-1;for(let p=0;p!==s;++p){let f=n[l+p],_=n[o+p],g=c*d+p*2,m=u[g],x=u[g+1],T=e*d+p*2,M=h[T],A=h[T+1],E=hm(r,t,m,M,i);a[p]=Dc(E,f,x,A,_)}return a}};function Dc(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function lm(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function hm(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Dc(n,t,r,i,a)-e;if(Math.abs(o)<1e-10)break;let l=lm(n,t,r,i,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var wr=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hi(t,this.TimeBufferType),this.values=Hi(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Hi(e.times,Array),values:Hi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),Rn(e.settings)&&(r.settings={inTangents:Hi(e.settings.inTangents,Array),outTangents:Hi(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new om(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xn:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Cs:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return ke("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xn;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Cs;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e;Rn(this.settings)&&(Qh(this.settings.inTangents,e),Qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;Rn(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){Fe("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Fe("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&Fp(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Cs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let u=s*r,d=u-r,c=u+r;for(let p=0;p!==r;++p){let f=t[u+p];if(f!==t[d+p]||f!==t[c+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*r,d=n*r;for(let c=0;c!==r;++c)t[d+c]=t[u+c]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,Rn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qh(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]+=t}function eu(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}wr.prototype.ValueTypeName="";wr.prototype.TimeBufferType=Float32Array;wr.prototype.ValueBufferType=Float32Array;wr.prototype.DefaultInterpolation=jo;var ka=class extends wr{constructor(e,t,r){super(e,t,r)}};ka.prototype.ValueTypeName="bool";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=Xn;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends wr{constructor(e,t,r,i){super(e,t,r,i)}};um.prototype.ValueTypeName="color";var cm=class extends wr{constructor(e,t,r,i){super(e,t,r,i)}};cm.prototype.ValueTypeName="number";var dm=class extends Ba{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)Tr.slerpFlat(a,0,n,l-s,n,l,o);return a}},Oc=class extends wr{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}};Oc.prototype.ValueTypeName="quaternion";Oc.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends wr{constructor(e,t,r){super(e,t,r)}};Va.prototype.ValueTypeName="string";Va.prototype.ValueBufferType=Array;Va.prototype.DefaultInterpolation=Xn;Va.prototype.InterpolantFactoryMethodLinear=void 0;Va.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends wr{constructor(e,t,r,i){super(e,t,r,i)}};pm.prototype.ValueTypeName="vector";var fm=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let c=l[u],p=l[u+1];if(c.global&&(c.lastIndex=0),c.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new fm,gm=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gm.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},FM=class extends ul{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ao=new lt,tu=new I,ru=new I,Fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(ao,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,o=i?i.x/a.x:0,l=i?i.y/a.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cn=new I,Ln=new Tr,vr=new I,zc=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cn,Ln,vr),vr.x===1&&vr.y===1&&vr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Ln,vr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let i=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Cn,Ln,vr),vr.x===1&&vr.y===1&&vr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cn,Ln,vr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},$r=new I,iu=new he,au=new he,Zt=class extends zc{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zn*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($r.x,$r.y).multiplyScalar(-e/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set($r.x,$r.y).multiplyScalar(-e/$r.z)}getViewSize(e,t){return this.getViewBounds(e,iu,au),t.subVectors(au,iu)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vm=class extends Fc{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,r=Zn*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(r!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=r,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zM=class extends ul{constructor(e,t,r=0,i=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=r,this.angle=i,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bc=class extends zc{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_m=class extends Fc{constructor(){super(new Bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},BM=class extends ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Wi=-90,Xi=1,cl=class extends Ht{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(Wi,Xi,e,t);i.layers=this.layers,this.add(i);let a=new Zt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let n=new Zt(Wi,Xi,e,t);n.layers=this.layers,this.add(n);let s=new Zt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===dr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ia)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let f=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.mipmapsAutoUpdate=f,e.setRenderTarget(r,5,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,c),e.xr.enabled=p,r.texture.needsPMREMUpdate=!0}},xm=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dl="\\[\\]\\.:\\/",Mm=new RegExp("["+dl+"]","g"),pl="[^"+dl+"]",ym="[^"+dl.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",pl),bm=/(WCOD+)?/.source.replace("WCOD",ym),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),wm=new RegExp("^"+Sm+bm+Tm+Em+"$"),Am=["material","materials","bones","map"],Pn=["__proto__","constructor","prototype"],Rm=class{constructor(e,t,r){let i=r||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Mt=class Yi{constructor(t,r,i){this.path=r,this.parsedPath=i||Yi.parseTrackName(r),this.node=Yi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Yi.Composite(t,r,i):new Yi(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let r=wm.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);Am.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=Yi.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pn.includes(i)||Pn.includes(r.objectIndex)||Pn.includes(a)||Pn.includes(n)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;Fe("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Rm;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1),VM=class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=r,a[3]=i,this}};function nu(e,t,r,i){let a=Cm(i);switch(r){case Wu:return e*t;case za:return e*t/a.components*a.byteLength;case rl:return e*t/a.components*a.byteLength;case vi:return e*t*2/a.components*a.byteLength;case il:return e*t*2/a.components*a.byteLength;case Xu:return e*t*3/a.components*a.byteLength;case Mr:return e*t*4/a.components*a.byteLength;case al:return e*t*4/a.components*a.byteLength;case Fn:case zn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bn:case kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vo:case xo:return Math.max(e,16)*Math.max(t,8)/4;case go:case _o:return Math.max(e,8)*Math.max(t,8)/2;case Mo:case yo:case bo:case To:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case So:case Hn:case Eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ko:case Vo:case Go:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ho:case Wo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Wn:case Xo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Cm(e){switch(e){case Kt:case ku:return{byteLength:1,components:1};case Na:case Vu:case rr:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case br:case Qo:case $t:return{byteLength:4,components:1};case Gu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kc(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Lm(e){let t=new WeakMap;function r(l,h){let u=l.array,d=l.usage,c=u.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,u,d),l.onUploadCallback();let f;if(u instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=e.HALF_FLOAT;else if(u instanceof Uint16Array)f=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=e.SHORT;else if(u instanceof Uint32Array)f=e.UNSIGNED_INT;else if(u instanceof Int32Array)f=e.INT;else if(u instanceof Int8Array)f=e.BYTE;else if(u instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,u){let d=h.array,c=h.updateRanges;if(e.bindBuffer(u,l),c.length===0)e.bufferSubData(u,0,d);else{c.sort(a);let p=0;for(let f=1;f<c.length;f++){let _=c[p],g=c[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,c[p]=g)}c.length=p+1;for(let f=0,_=c.length;f<_;f++){let g=c[f];e.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,r(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:n,remove:s,update:o}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,iv=`#define TOON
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
}`,av=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Pm,alphahash_pars_fragment:Nm,alphamap_fragment:Im,alphamap_pars_fragment:Um,alphatest_fragment:Dm,alphatest_pars_fragment:Om,aomap_fragment:Fm,aomap_pars_fragment:zm,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Jm,color_fragment:Zm,color_pars_fragment:Km,color_pars_vertex:$m,color_vertex:Qm,common:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:rg,displacementmap_vertex:ig,emissivemap_fragment:ag,emissivemap_pars_fragment:ng,colorspace_fragment:sg,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:cg,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:fg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:xg,lights_lambert_pars_fragment:Mg,lights_pars_begin:yg,lights_toon_fragment:bg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Eg,lights_phong_pars_fragment:wg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Lg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Og,map_fragment:Fg,map_pars_fragment:zg,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:jg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Jg,normal_pars_fragment:Zg,normal_pars_vertex:Kg,normal_vertex:$g,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:i0,opaque_fragment:a0,packing:n0,premultiplied_alpha_fragment:s0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:f0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:v0,skinning_vertex:_0,skinnormal_vertex:x0,specularmap_fragment:M0,specularmap_pars_fragment:y0,tonemapping_fragment:S0,tonemapping_pars_fragment:b0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:w0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:L0,background_frag:P0,backgroundCube_vert:N0,backgroundCube_frag:I0,cube_vert:U0,cube_frag:D0,depth_vert:O0,depth_frag:F0,distance_vert:z0,distance_frag:B0,equirect_vert:k0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:H0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:j0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:J0,meshnormal_vert:Z0,meshnormal_frag:K0,meshphong_vert:$0,meshphong_frag:Q0,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:rv,meshtoon_frag:iv,points_vert:av,points_frag:nv,shadow_vert:sv,shadow_frag:ov,sprite_vert:lv,sprite_frag:hv},Ga=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new hc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),a=new xi({name:"CubemapFromEquirect",uniforms:ta(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Dt,blending:Ji});a.uniforms.tEquirect.value=t;let n=new Ct(i,a),s=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Ut),new cl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Vc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cl(1,10,null),this._boxMesh=new Ct(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===ti||e.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=su(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){let i=this._boxMesh,a=this._cubeCamera;i.material=r,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kn(e,t,r){return new Ga(e,{minFilter:Sr,generateMipmaps:t,type:rr,colorSpace:qn,depthBuffer:r})}function na(e,t,r){return new xi({name:e,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:r,side:Dt,blending:Ji,depthTest:!1,depthWrite:!1})}function su(e){return na(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ou(e){return na(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uv=256,lu=256,cv=512,dv=class{constructor(e){this._cubeMapGenerator=new Vc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){let i=t*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,n=Math.min(Math.max(qo(6/a),16),uv),s=Math.min(2*n,lu),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);r!==null&&r.width!==n&&(r.dispose(),r=null),r===null&&(r=Kn(n,!1,!1),r.texture.minFilter=Ut);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ti||e.mapping===gi?t[0].width||t[0].image.width:t.width/8,i=Math.min(Math.max(qo(r),lu),cv);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kn(i,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pv(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xr={basic:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:zt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:zt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new je(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:zt([me.points,me.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:zt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:zt([me.common,me.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:zt([me.sprite,me.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:zt([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:zt([me.lights,me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};xr.physical={uniforms:zt([xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Nn={r:0,b:0,g:0},fv=new lt,Gc=new He;Gc.set(-1,0,0,0,1,0,0,0,1);function mv(e,t,r,i,a,n){let s=new je(0),o=a===!0?0:1,l,h,u=null,d=0,c=null,p=new WeakMap,f=null;function _(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let v=E.mapping;(v===ti||v===gi||v===Dn||v===On)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(A):E=t.get(E)}return E}function g(A){let E=A.background,v=p.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(A,v));let b=A.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==b){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new dv(e)),v.renderTarget=f.fromTexture(E,b,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function m(A){let E=!1,v=_(A);v===null?T(s,o):v&&v.isColor&&(T(v,1),E=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||E)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(A,E){let v=_(E);v&&v.isCubeTexture?(h===void 0&&(h=new Ct(new ii(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:ta(xr.backgroundCube.uniforms),vertexShader:xr.backgroundCube.vertexShader,fragmentShader:xr.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Gc),h.material.toneMapped=$e.getTransfer(v.colorSpace)!==ot,(u!==v||d!==v.version||c!==e.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,c=e.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ct(new Qn(2,2),new xi({name:"BackgroundMaterial",uniforms:ta(xr.background.uniforms),vertexShader:xr.background.vertexShader,fragmentShader:xr.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$e.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,c=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,E){A.getRGB(Nn,Ic(e)),r.buffers.color.setClear(Nn.r,Nn.g,Nn.b,E,n)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return s},setClearColor:function(A,E=1){s.set(A),o=E,T(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(s,o)},render:m,addToRenderList:x,dispose:M}}function gv(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=c(null),n=a,s=!1;function o(P,F,D,B,z){let Y=!1,G=d(P,B,D,F);n!==G&&(n=G,h(n.object)),Y=p(P,B,D,z),Y&&f(P,B,D,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(Y||s)&&(s=!1,M(P,F,D,B),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function h(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function d(P,F,D,B){let z=B.wireframe===!0,Y=i[F.id];Y===void 0&&(Y={},i[F.id]=Y);let G=P.isInstancedMesh===!0?P.id:0,K=Y[G];K===void 0&&(K={},Y[G]=K);let X=K[D.id];X===void 0&&(X={},K[D.id]=X);let j=X[z];return j===void 0&&(j=c(l()),X[z]=j),j}function c(P){let F=[],D=[],B=[];for(let z=0;z<r;z++)F[z]=0,D[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:P,attributes:{},index:null}}function p(P,F,D,B){let z=n.attributes,Y=F.attributes,G=0,K=D.getAttributes();for(let X in K)if(K[X].location>=0){let j=z[X],Me=Y[X];if(Me===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),j===void 0||j.attribute!==Me||Me&&j.data!==Me.data)return!0;G++}return n.attributesNum!==G||n.index!==B}function f(P,F,D,B){let z={},Y=F.attributes,G=0,K=D.getAttributes();for(let X in K)if(K[X].location>=0){let j=Y[X];j===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let Me={};Me.attribute=j,j&&j.data&&(Me.data=j.data),z[X]=Me,G++}n.attributes=z,n.attributesNum=G,n.index=B}function _(){let P=n.newAttributes;for(let F=0,D=P.length;F<D;F++)P[F]=0}function g(P){m(P,0)}function m(P,F){let D=n.newAttributes,B=n.enabledAttributes,z=n.attributeDivisors;D[P]=1,B[P]===0&&(e.enableVertexAttribArray(P),B[P]=1),z[P]!==F&&(e.vertexAttribDivisor(P,F),z[P]=F)}function x(){let P=n.newAttributes,F=n.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==P[D]&&(e.disableVertexAttribArray(D),F[D]=0)}function T(P,F,D,B,z,Y,G){G===!0?e.vertexAttribIPointer(P,F,D,z,Y):e.vertexAttribPointer(P,F,D,B,z,Y)}function M(P,F,D,B){_();let z=B.attributes,Y=D.getAttributes(),G=F.defaultAttributeValues;for(let K in Y){let X=Y[K];if(X.location>=0){let j=z[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let Me=j.normalized,Te=j.itemSize,J=t.get(j);if(J===void 0)continue;let re=J.buffer,ye=J.type,Pe=J.bytesPerElement,Re=ye===e.INT||ye===e.UNSIGNED_INT||j.gpuType===Qo;if(j.isInterleavedBufferAttribute){let ne=j.data,Ve=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ze=j.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)m(X.location+we,ne.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<X.locationSize;we++)g(X.location+we);e.bindBuffer(e.ARRAY_BUFFER,re);for(let we=0;we<X.locationSize;we++)T(X.location+we,Te/X.locationSize,ye,Me,Ve*Pe,(Ze+Te/X.locationSize*we)*Pe,Re)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)m(X.location+ne,j.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<X.locationSize;ne++)g(X.location+ne);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ne=0;ne<X.locationSize;ne++)T(X.location+ne,Te/X.locationSize,ye,Me,Te*Pe,Te/X.locationSize*ne*Pe,Re)}}else if(G!==void 0){let Me=G[K];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(X.location,Me);break;case 3:e.vertexAttrib3fv(X.location,Me);break;case 4:e.vertexAttrib4fv(X.location,Me);break;default:e.vertexAttrib1fv(X.location,Me)}}}}x()}function A(){R();for(let P in i){let F=i[P];for(let D in F){let B=F[D];for(let z in B){let Y=B[z];for(let G in Y)u(Y[G].object),delete Y[G];delete B[z]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let D in F){let B=F[D];for(let z in B){let Y=B[z];for(let G in Y)u(Y[G].object),delete Y[G];delete B[z]}}delete i[P.id]}function v(P){for(let F in i){let D=i[F];for(let B in D){let z=D[B];if(z[P.id]===void 0)continue;let Y=z[P.id];for(let G in Y)u(Y[G].object),delete Y[G];delete z[P.id]}}}function b(P){for(let F in i){let D=i[F],B=P.isInstancedMesh===!0?P.id:0,z=D[B];if(z!==void 0){for(let Y in z){let G=z[Y];for(let K in G)u(G[K].object),delete G[K];delete z[Y]}delete D[B],Object.keys(D).length===0&&delete i[F]}}}function R(){L(),s=!0,n!==a&&(n=a,h(n.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function vv(e,t,r){let i;function a(l){i=l}function n(l,h){e.drawArrays(i,l,h),r.update(h,i,1)}function s(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),r.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let c=0;c<u;c++)d+=h[c];r.update(d,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function _v(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return!(v!==Mr&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Kt&&v!==$t&&!b&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",u=l(h);u!==h&&(ke("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=r.logarithmicDepthBuffer===!0&&d===!1;r.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),r.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:E}}function xv(e){let t=this,r=null,i=0,a=!1,n=!1,s=new Qr,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let p=d.length!==0||c||i!==0||a;return a=c,i=d.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,c){r=u(d,c,0)},this.setState=function(d,c,p){let f=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=e.get(d);if(!a||f===null||f.length===0||n&&!g)n?u(null):h();else{let x=n?0:i,T=x*4,M=m.clippingState||null;l.value=M,M=u(f,c,T,p);for(let A=0;A!==T;++A)M[A]=r[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,c,p,f){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,f!==!0||g===null){let m=p+_*4,x=c.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,M=p;T!==_;++T,M+=4)s.copy(d[T]).applyMatrix4(x,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var hu=256,Mv=3,yv=20,Hc=256,Wc=16,Sv=3,bv=new I,Tv=new je,uu=class Xc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,r=0,i=.1,a=100,n={}){let{size:s=256,position:o=bv}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),u=this._getSourceTarget(!0);r>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,c=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Tv));let g=new cl(i,a,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,r>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,r)),this._applyPMREM(h),h}fromEquirectangular(t,r=null){return this._fromTexture(t,r)}fromCubemap(t,r=null){return this._fromTexture(t,r)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,r){return r>0?1-Math.sqrt(1-t/r):0}_setSize(t){this._cubeSize=Math.max(hu,qo(t))}_fromTexture(t,r){t.mapping===ti||t.mapping===gi?this._setSize(t.image.length===0?hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=r||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,r=Kn(t,!1,!1),i=Math.log2(t)-Mv;for(let a=0;a<=i;a++)r.texture.mipmaps.push({width:t>>a,height:t>>a});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(t=!1){let r=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==r||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kn(r,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ev(),this._integrationMaterial=wv());let r=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(r/Wc);for(let s=0;s<=i;s++){let o=Xc.lodToRoughness(s,i);if(s>i-Sv)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(r)+.5*Math.log2(6/(Hc*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,r){this._blurMaterial===null&&(this._blurMaterial=Av());let i=this._blurMaterial,a=i.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,i),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,i)}};function Ev(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hc}u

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
	`)}function wv(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wc}},`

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
	`)}function Av(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Rv(e){let t=new WeakMap,r=new WeakMap,i=null;function a(c,p=!1){return c==null?null:p?s(c):n(c)}function n(c){if(c&&c.isTexture){let p=c.mapping;if(p===Dn||p===On)if(t.has(c)){let f=t.get(c).texture;return o(f,c.mapping)}else{let f=c.image;if(f&&f.height>0){let _=new Ga(f.height);return _.fromEquirectangularTexture(e,c),t.set(c,_),c.addEventListener("dispose",h),o(_.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,f=p===Dn||p===On,_=p===ti||p===gi;if(f||_){let g=r.get(c),m=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new uu(e)),g=f?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,r.set(c,g),g.texture;if(g!==void 0)return g.texture;{let x=c.image;return f&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new uu(e)),g=f?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,r.set(c,g),c.addEventListener("dispose",u),g.texture):null}}}return c}function o(c,p){return p===Dn?c.mapping=ti:p===On&&(c.mapping=gi),c}function l(c){let p=0,f=6;for(let _=0;_<f;_++)c[_]!==void 0&&p++;return p===f}function h(c){let p=c.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(c){let p=c.target;p.removeEventListener("dispose",u);let f=r.get(p);f!==void 0&&(r.delete(p),f.dispose())}function d(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function Cv(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Fr("WebGLRenderer: "+i+" extension not supported."),a}}}function Lv(e,t,r,i){let a={},n=new WeakMap,s=new FinalizationRegistry(f=>delete a[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete a[f.id],s.unregister(f);let _=n.get(f);_&&(t.remove(_),n.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,r.memory.geometries--}function h(f,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),r.memory.geometries++),_}function u(f){let _=f.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(f){let _=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,T=g.count>=65535?ac:ic,M=new T(Math.ceil(x/3)*6,1),A=M.array;if(_!==null){let v=_.array;m=_.version;for(let b=0,R=0;b<x;b+=3){let L=v[b+0],P=v[b+1],F=v[b+2];A[R++]=L,A[R++]=P,A[R++]=P,A[R++]=F,A[R++]=F,A[R++]=L}}else{m=g.version;for(let v=0,b=0;v<x;v+=3){let R=v+0,L=v+1,P=v+2;A[b++]=R,A[b++]=L,A[b++]=L,A[b++]=P,A[b++]=P,A[b++]=R}}M.version=m;let E=n.get(f);E&&t.remove(E),n.set(f,M)}function c(f){let _=n.get(f);if(_){let g=f.index;g!==null&&_.version<g.version&&d(f)}else d(f);return n.get(f)}function p(){for(let f in a){let _=a[f].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:c,dispose:p}}function Pv(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,c){e.drawElements(i,c,n,d*s),r.update(c,i,1)}function h(d,c,p){p!==0&&(e.drawElementsInstanced(i,c,n,d*s,p),r.update(c,i,p))}function u(d,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,d,0,p);let f=0;for(let _=0;_<p;_++)f+=c[_];r.update(f,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Nv(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:Fe("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Iv(e,t,r){let i=new WeakMap,a=new gt;function n(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==d){let p=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",p)};c!==void 0&&c.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;f===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let A=o.attributes.position.count*M,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let v=new Float32Array(A*E*4*d),b=new Zu(v,A,E,d);b.type=$t,b.needsUpdate=!0;let R=M*4;for(let L=0;L<d;L++){let P=m[L],F=x[L],D=T[L],B=A*E*4*L;for(let z=0;z<P.count;z++){let Y=z*R;f===!0&&(a.fromBufferAttribute(P,z),v[B+Y+0]=a.x,v[B+Y+1]=a.y,v[B+Y+2]=a.z,v[B+Y+3]=0),_===!0&&(a.fromBufferAttribute(F,z),v[B+Y+4]=a.x,v[B+Y+5]=a.y,v[B+Y+6]=a.z,v[B+Y+7]=0),g===!0&&(a.fromBufferAttribute(D,z),v[B+Y+8]=a.x,v[B+Y+9]=a.y,v[B+Y+10]=a.z,v[B+Y+11]=D.itemSize===4?a.w:1)}}c={count:d,texture:b,size:new he(A,E)},i.set(o,c),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:n}}function Uv(e,t,r,i,a){let n=new WeakMap;function s(h){let u=a.render.frame,d=h.geometry,c=t.get(h,d);if(n.get(c)!==u&&(t.update(c),n.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==u&&(r.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&r.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==u&&(p.update(),n.set(p,u))}return c}function o(){n=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),r.remove(u.instanceMatrix),u.instanceColor!==null&&r.remove(u.instanceColor)}return{update:s,dispose:o}}var Dv={[Nu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Ov(e,t,r,i,a,n){let s=new yr(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new kt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ct(u,d),p=new Bc(-1,1,1,-1,0,1),f=null,_=null,g=!1,m,x=null,T=[],M=!1,A=performance.now();this.setSize=function(E,v){s.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(E,v)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;let v=s.width,b=s.height;T.length>0&&o===null&&(o=new yr(v,b,{type:rr,depthBuffer:!1,stencilBuffer:!1}),l=new yr(v,b,{type:rr,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&T.some(L=>L.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&h===null&&(h=new Qi(v,b),n===!0&&(h.format=Dr,h.type=Ki)),s.dispose(),s.depthTexture=R?h:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let L=0;L<T.length;L++){let P=T[L];P.setSize&&P.setSize(v,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(E,v){if(g||E.toneMapping===zr&&T.length===0)return!1;if(x=v,v!==null){let b=v.width,R=v.height;(s.width!==b||s.height!==R)&&this.setSize(b,R)}return M===!1&&E.setRenderTarget(s),m=E.toneMapping,E.toneMapping=zr,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;let v=performance.now(),b=(v-A)/1e3;A=v;let R=s,L=o;for(let P=0;P<T.length;P++){let F=T[P];F.enabled!==!1&&(F.render(E,L,R,b),F.needsSwap!==!1&&(R=L,L=L===o?l:o))}if(f!==E.outputColorSpace||_!==E.toneMapping){f=E.outputColorSpace,_=E.toneMapping,d.defines={},$e.getTransfer(f)===ot&&(d.defines.SRGB_TRANSFER="");let P=Dv[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(x),E.render(c,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}var jc=new ir,qc=new Qi(1,1),Yc=new uc(1),Jc=new Zu,Zc=new Jp,Kc=new hc,cu=[],du=[],pu=new Float32Array(16),fu=new Float32Array(9),mu=new Float32Array(4);function sa(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=cu[a];if(n===void 0&&(n=new Float32Array(a),cu[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function Tt(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function Et(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function ts(e,t){let r=du[t];r===void 0&&(r=new Int32Array(t),du[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Fv(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function zv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Tt(r,t))return;e.uniform2fv(this.addr,t),Et(r,t)}}function Bv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Tt(r,t))return;e.uniform3fv(this.addr,t),Et(r,t)}}function kv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Tt(r,t))return;e.uniform4fv(this.addr,t),Et(r,t)}}function Vv(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Tt(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Et(r,t)}else{if(Tt(r,i))return;mu.set(i),e.uniformMatrix2fv(this.addr,!1,mu),Et(r,i)}}function Gv(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Tt(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Et(r,t)}else{if(Tt(r,i))return;fu.set(i),e.uniformMatrix3fv(this.addr,!1,fu),Et(r,i)}}function Hv(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(Tt(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Et(r,t)}else{if(Tt(r,i))return;pu.set(i),e.uniformMatrix4fv(this.addr,!1,pu),Et(r,i)}}function Wv(e,t){let r=this.cache;t=Number(t),r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Xv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Tt(r,t))return;e.uniform2iv(this.addr,t),Et(r,t)}}function jv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Tt(r,t))return;e.uniform3iv(this.addr,t),Et(r,t)}}function qv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Tt(r,t))return;e.uniform4iv(this.addr,t),Et(r,t)}}function Yv(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Jv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Tt(r,t))return;e.uniform2uiv(this.addr,t),Et(r,t)}}function Zv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Tt(r,t))return;e.uniform3uiv(this.addr,t),Et(r,t)}}function Kv(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Tt(r,t))return;e.uniform4uiv(this.addr,t),Et(r,t)}}function rs(e){return e.version===0&&(e.compareFunction=Yu,e.needsUpdate=!0),e}function $v(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=rs(qc):n=jc,r.setTexture2D(t||n,a)}function Qv(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||Zc,a)}function e_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=rs(Yc):n=Kc,r.setTextureCube(t||n,a)}function t_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||Jc,a)}function r_(e){switch(e){case 5126:return Fv;case 35664:return zv;case 35665:return Bv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return jv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Jv;case 36295:return Zv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(e,t){e.uniform1fv(this.addr,t)}function a_(e,t){let r=sa(t,this.size,2);e.uniform2fv(this.addr,r)}function n_(e,t){let r=sa(t,this.size,3);e.uniform3fv(this.addr,r)}function s_(e,t){let r=sa(t,this.size,4);e.uniform4fv(this.addr,r)}function o_(e,t){let r=sa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function l_(e,t){let r=sa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function h_(e,t){let r=sa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function u_(e,t){e.uniform1iv(this.addr,t)}function c_(e,t){e.uniform2iv(this.addr,t)}function d_(e,t){e.uniform3iv(this.addr,t)}function p_(e,t){e.uniform4iv(this.addr,t)}function f_(e,t){e.uniform1uiv(this.addr,t)}function m_(e,t){e.uniform2uiv(this.addr,t)}function g_(e,t){e.uniform3uiv(this.addr,t)}function v_(e,t){e.uniform4uiv(this.addr,t)}function __(e,t,r){let i=this.cache,a=t.length,n=ts(r,a);Tt(i,n)||(e.uniform1iv(this.addr,n),Et(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=rs(qc):s=jc;for(let o=0;o!==a;++o)r.setTexture2D(t[o]||s,n[o])}function x_(e,t,r){let i=this.cache,a=t.length,n=ts(r,a);Tt(i,n)||(e.uniform1iv(this.addr,n),Et(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||Zc,n[s])}function M_(e,t,r){let i=this.cache,a=t.length,n=ts(r,a);Tt(i,n)||(e.uniform1iv(this.addr,n),Et(i,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=rs(Yc):s=Kc;for(let o=0;o!==a;++o)r.setTextureCube(t[o]||s,n[o])}function y_(e,t,r){let i=this.cache,a=t.length,n=ts(r,a);Tt(i,n)||(e.uniform1iv(this.addr,n),Et(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||Jc,n[s])}function S_(e){switch(e){case 5126:return i_;case 35664:return a_;case 35665:return n_;case 35666:return s_;case 35674:return o_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return c_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return f_;case 36294:return m_;case 36295:return g_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return y_}}var b_=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}},T_=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},E_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},no=/(\w+)(\])?(\[|\.)?/g;function gu(e,t){e.seq.push(t),e.map[t.id]=t}function w_(e,t,r){let i=e.name,a=i.length;for(no.lastIndex=0;;){let n=no.exec(i),s=no.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){gu(r,h===void 0?new b_(o,e,t):new T_(o,e,t));break}else{let u=r.map[o];u===void 0&&(u=new E_(o),gu(r,u)),r=u}}}var Gn=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);w_(s,o,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function vu(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var A_=37297,R_=0;function C_(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var _u=new He;function L_(e){$e._getMatrix(_u,$e.workingColorSpace,e);let t=`mat3( ${_u.elements.map(r=>r.toFixed(4))} )`;switch($e.getTransfer(e)){case Yn:return[t,"LinearTransferOETF"];case ot:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xu(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+C_(e.getShaderSource(t),s)}else return a}function P_(e,t){let r=L_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N_={[Nu]:"Linear",[Iu]:"Reinhard",[Uu]:"Cineon",[Du]:"ACESFilmic",[Fu]:"AgX",[zu]:"Neutral",[Ou]:"Custom"};function I_(e,t){let r=N_[t];return r===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var In=new I;function U_(){$e.getLuminanceCoefficients(In);let e=In.x.toFixed(4),t=In.y.toFixed(4),r=In.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function O_(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function F_(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Ea(e){return e!==""}function Mu(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(e){return e.replace(z_,B_)}function B_(e,t){let r=Be[t];if(r===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $o(r)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(e){return e.replace(k_,V_)}function V_(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function bu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var G_={[Un]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function H_(e){return G_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[gi]:"ENVMAP_MODE_REFRACTION"};function X_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j_={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[bp]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function q_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":j_[e.combine]||"ENVMAP_BLENDING_NONE"}function Y_(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=H_(r),h=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=X_(r),d=q_(r),c=D_(r),p=O_(n),f=a.createProgram(),_,g,m=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(_=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(Ea).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(_=[bu(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[bu(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,p,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+u:"",r.envMap?"#define "+d:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==zr?"#define TONE_MAPPING":"",r.toneMapping!==zr?Be.tonemapping_pars_fragment:"",r.toneMapping!==zr?I_("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,P_("linearToOutputTexel",r.outputColorSpace),U_(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Ea).join(`
`)),s=$o(s),s=Mu(s,r),s=yu(s,r),o=$o(o),o=Mu(o,r),o=yu(o,r),s=Su(s),o=Su(o),r.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",r.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+s,T=m+g+o,M=vu(a,a.VERTEX_SHADER,x),A=vu(a,a.FRAGMENT_SHADER,T);a.attachShader(f,M),a.attachShader(f,A),r.index0AttributeName!==void 0?a.bindAttribLocation(f,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function E(L){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(f)||"",F=a.getShaderInfoLog(M)||"",D=a.getShaderInfoLog(A)||"",B=P.trim(),z=F.trim(),Y=D.trim(),G=!0,K=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,M,A);else{let X=xu(a,M,"vertex"),j=xu(a,A,"fragment");Fe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+X+`
`+j)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(z===""||Y==="")&&(K=!1);K&&(L.diagnostics={runnable:G,programLog:B,vertexShader:{log:z,prefix:_},fragmentShader:{log:Y,prefix:g}})}a.deleteShader(M),a.deleteShader(A),v=new Gn(a,f),b=F_(a,f)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let R=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(f,A_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=A,this}var J_=0,Z_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new K_(e),t.set(e,r)),r}},K_=class{constructor(e){this.id=J_++,this.code=e,this.usedTimes=0}};function $_(e){return e===vi||e===Hn||e===Wn}function Q_(e,t,r,i,a,n){let s=new Qu,o=new Z_,l=new Set,h=[],u=new Map,d=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,b,R,L,P,F){let D=L.fog,B=P.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||z,Y),K=c[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Me=j!==void 0?j.length:0,Te=0;B.morphAttributes.position!==void 0&&(Te=1),B.morphAttributes.normal!==void 0&&(Te=2),B.morphAttributes.color!==void 0&&(Te=3);let J,re,ye,Pe;if(K){let xe=xr[K];J=xe.vertexShader,re=xe.fragmentShader}else{J=v.vertexShader,re=v.fragmentShader;let xe=o.getVertexShaderStage(v),Qe=o.getFragmentShaderStage(v);o.update(v,xe,Qe),ye=xe.id,Pe=Qe.id}let Re=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),Ve=P.isInstancedMesh===!0,Ze=P.isBatchedMesh===!0,we=!!v.map,nt=!!v.matcap,ie=!!G,oe=ie&&G.isPMREMTexture===!0,ae=!!v.aoMap,ve=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,Ne=!!v.displacementMap,qe=!!v.emissiveMap,Ye=!!v.metalnessMap,rt=!!v.roughnessMap,U=v.anisotropy>0,Rt=v.clearcoat>0,We=v.diffuseRoughness>0,yt=v.dispersion>0,ue=v.retroreflectivity>0,st=v.iridescence>0,Oe=v.sheen>0,Ge=v.transmission>0,bt=U&&!!v.anisotropyMap,w=Rt&&!!v.clearcoatMap,y=Rt&&!!v.clearcoatNormalMap,V=Rt&&!!v.clearcoatRoughnessMap,Q=We&&!!v.diffuseRoughnessMap,q=st&&!!v.iridescenceMap,de=st&&!!v.iridescenceThicknessMap,ce=Oe&&!!v.sheenColorMap,O=Oe&&!!v.sheenRoughnessMap,ee=!!v.specularMap,_e=!!v.specularColorMap,Ie=!!v.specularIntensityMap,C=Ge&&!!v.transmissionMap,te=Ge&&!!v.thicknessMap,Z=!!v.gradientMap,le=!!v.alphaMap,Se=v.alphaTest>0,ge=!!v.alphaHash,$=!!v.extensions,Ue=zr;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Ue=e.toneMapping);let Ke=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,De={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:re,defines:v.defines,customVertexShaderID:ye,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ze,batchingColor:Ze&&P._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&P.instanceColor!==null,instancingMorph:Ve&&P.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:nt,envMap:ie,envMapMode:ie&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ke.length-1:null,envMapSize:oe?Ke[0].width:null,aoMap:ae,lightMap:ve,bumpMap:Ee,normalMap:Ce,displacementMap:Ne,emissiveMap:qe,normalMapObjectSpace:Ce&&v.normalMapType===Ap,normalMapTangentSpace:Ce&&v.normalMapType===jn,packedNormalMap:Ce&&v.normalMapType===jn&&$_(v.normalMap.format),metalnessMap:Ye,roughnessMap:rt,anisotropy:U,anisotropyMap:bt,clearcoat:Rt,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:We,diffuseRoughnessMap:Q,dispersion:yt,retroreflection:ue,iridescence:st,iridescenceMap:q,iridescenceThicknessMap:de,sheen:Oe,sheenColorMap:ce,sheenRoughnessMap:O,specularMap:ee,specularColorMap:_e,specularIntensityMap:Ie,transmission:Ge,transmissionMap:C,thicknessMap:te,gradientMap:Z,opaque:v.transparent===!1&&v.blending===wa&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:Se,alphaHash:ge,combine:v.combine,mapUv:we&&p(v.map.channel),aoMapUv:ae&&p(v.aoMap.channel),lightMapUv:ve&&p(v.lightMap.channel),bumpMapUv:Ee&&p(v.bumpMap.channel),normalMapUv:Ce&&p(v.normalMap.channel),displacementMapUv:Ne&&p(v.displacementMap.channel),emissiveMapUv:qe&&p(v.emissiveMap.channel),metalnessMapUv:Ye&&p(v.metalnessMap.channel),roughnessMapUv:rt&&p(v.roughnessMap.channel),anisotropyMapUv:bt&&p(v.anisotropyMap.channel),clearcoatMapUv:w&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:q&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:O&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:_e&&p(v.specularColorMap.channel),specularIntensityMapUv:Ie&&p(v.specularIntensityMap.channel),transmissionMapUv:C&&p(v.transmissionMap.channel),thicknessMapUv:te&&p(v.thicknessMap.channel),alphaMapUv:le&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ce||U),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(we||le),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&$e.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&$e.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cr,flipSided:v.side===Dt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$&&v.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&v.extensions.multiDraw===!0||Ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function x(v){let b=c[v.type],R;if(b){let L=xr[b];R=$f.clone(L.uniforms)}else R=v.uniforms;return R}function T(v,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new Y_(e,b,v,a),h.push(R),u.set(b,R)),R}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:E}}function ex(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function tx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Tu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Eu(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,f,_,g,m){let x=e[t];return x===void 0?(x={id:c.id,object:c,geometry:p,material:f,materialVariant:s(c),groupOrder:_,renderOrder:c.renderOrder,z:g,group:m},e[t]=x):(x.id=c.id,x.object=c,x.geometry=p,x.material=f,x.materialVariant=s(c),x.groupOrder=_,x.renderOrder=c.renderOrder,x.z=g,x.group=m),t++,x}function l(c,p,f,_,g,m,x){x.reversedDepth===!0&&(g=-g);let T=o(c,p,f,_,g,m);f.transmission>0?i.push(T):f.transparent===!0?a.push(T):r.push(T)}function h(c,p,f,_,g,m){let x=o(c,p,f,_,g,m);f.transmission>0?i.unshift(x):f.transparent===!0?a.unshift(x):r.unshift(x)}function u(c,p){r.length>1&&r.sort(c||tx),i.length>1&&i.sort(p||Tu),a.length>1&&a.sort(p||Tu)}function d(){for(let c=t,p=e.length;c<p;c++){let f=e[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:l,unshift:h,finish:d,sort:u}}function rx(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Eu,e.set(i,[s])):a>=n.length?(s=new Eu,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function ix(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new I,color:new je};break;case"SpotLight":r={position:new I,direction:new I,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new I,color:new je,distance:0,decay:0};break;case"HemisphereLight":r={direction:new I,skyColor:new je,groundColor:new je};break;case"RectAreaLight":r={color:new je,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=r,r}}}function ax(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var nx=0;function sx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ox(e){let t=new ix,r=ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new I,n=new lt,s=new lt;function o(h){let u=0,d=0,c=0,p=0,f=0,_=0,g=0,m=0,x=0,T=0,M=0,A=0,E=0,v=0,b=0,R=0;h.sort(sx);for(let P=0,F=h.length;P<F;P++){let D=h[P],B=D.color,z=D.intensity,Y=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vi?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*z,d+=B.g*z,c+=B.b*z;else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=r.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[f]=j,i.sunShadowMap[f]=G;let Me=X.getViewportCount();for(let Te=0;Te<Me;Te++)i.sunShadowMatrix[_+Te]=X.getMatrix(Te),i.sunShadowCascade[_+Te]=X._cascadeData[Te];_+=Me,f++}i.sun[p]=K,p++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,j=r.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=K,g++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(B).multiplyScalar(z),K.distance=Y,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[x]=K;let X=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[x]=X.matrix,D.castShadow){let j=r.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=G,v++}x++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(B).multiplyScalar(z),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=K,T++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let X=D.shadow,j=r.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=K,m++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(z),K.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[M]=K,M++}}T>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=c;let L=i.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==T||L.hemiLength!==M||L.numSunShadows!==f||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,L.sunLength=p,L.directionalLength=g,L.pointLength=m,L.spotLength=x,L.rectAreaLength=T,L.hemiLength=M,L.numSunShadows=f,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=b,i.version=nx++)}function l(h,u){let d=0,c=0,p=0,f=0,_=0,g=0,m=u.matrixWorldInverse;for(let x=0,T=h.length;x<T;x++){let M=h[x];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let A=i.directional[c];A.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(m),c++}else if(M.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function wu(e){let t=new ox(e),r=[],i=[],a=[];function n(d){u.camera=d,r.length=0,i.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):r.push(d)}function o(d){i.push(d)}function l(){t.setup(r),a.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function h(d){t.setupView(r,d)}let u={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function lx(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new wu(e),t.set(a,[o])):n>=s.length?(o=new wu(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`,cx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],dx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Au=new lt,ya=new I,so=new I;function px(e,t,r){let i=new Ua,a=new he,n=new he,s=new gt,o=new rm,l=new im,h={},u=r.maxTextureSize,d={[mi]:Dt,[Dt]:mi,[cr]:cr},c=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let f=new kt;f.setAttribute("position",new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(f,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Un;let m=this.type;this.render=function(E,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===ap&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Un);let R=e.getRenderTarget(),L=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Ji),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=E.length;B<z;B++){let Y=E[B],G=Y.shadow;if(G===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let K=G.getFrameExtents();a.multiply(K),n.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/K.x),a.x=n.x*K.x,G.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/K.y),a.y=n.y*K.y,G.mapSize.y=n.y));let X=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ba){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new yr(a.x,a.y,{format:vi,type:rr,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Qi(a.x,a.y,$t),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Vr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ft,G.map.depthTexture.magFilter=ft}else Y.isPointLight?(G.map=new Ga(a.x),G.map.depthTexture=new uc(a.x,br)):(G.map=new yr(a.x,a.y),G.map.depthTexture=new Qi(a.x,a.y,br)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Vr,this.type===Un?(G.map.depthTexture.compareFunction=X?qu:ju,G.map.depthTexture.minFilter=Ut,G.map.depthTexture.magFilter=Ut):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ft,G.map.depthTexture.magFilter=ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,b);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Te=0;Te<j;Te++){let J=G.getCamera(Te);if(Y.isPointLight){let re=G.camera,ye=G.matrix,Pe=Y.distance||re.far;Pe!==re.far&&(re.far=Pe,re.updateProjectionMatrix()),ya.setFromMatrixPosition(Y.matrixWorld),re.position.copy(ya),so.copy(re.position),so.add(cx[Te]),re.up.copy(dx[Te]),re.lookAt(so),re.updateMatrixWorld(),ye.makeTranslation(-ya.x,-ya.y,-ya.z),Au.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Au,re.coordinateSystem,re.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,Te),e.clear();else{Te===0&&(e.setRenderTarget(G.map),e.clear());let re=G.getViewport(Te);s.set(n.x*re.x,n.y*re.y,n.x*re.z,n.y*re.w),F.viewport(s)}i=G.getFrustum(Te),M(v,b,J,Y,Me,this.type)}G.isPointLightShadow!==!0&&this.type===ba&&x(G,b),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(R,L,P)};function x(E,v){let b=t.update(_);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new yr(a.x,a.y,{format:vi,type:rr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(v,null,b,c,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(v,null,b,p,_,null)}function T(E,v,b,R){let L=null,P=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)L=P;else if(L=b.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=L.uuid,D=v.uuid,B=h[F];B===void 0&&(B={},h[F]=B);let z=B[D];z===void 0&&(z=L.clone(),B[D]=z,v.addEventListener("dispose",A)),L=z}if(L.visible=v.visible,L.wireframe=v.wireframe,R===ba?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:d[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let F=e.properties.get(L);F.light=b}return L}function M(E,v,b,R,L,P){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===ba)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let D=t.update(E),B=E.material;if(Array.isArray(B)){let z=D.groups;for(let Y=0,G=z.length;Y<G;Y++){let K=z[Y],X=B[K.materialIndex];if(X&&X.visible){let j=T(E,X,R,P);E.onBeforeShadow(e,E,v,b,D,j,K),e.renderBufferDirect(b,null,D,j,E,K),E.onAfterShadow(e,E,v,b,D,j,K)}}}else if(B.visible){let z=T(E,B,R,P);E.onBeforeShadow(e,E,v,b,D,z,null),e.renderBufferDirect(b,null,D,z,E,null),E.onAfterShadow(e,E,v,b,D,z,null)}}let F=E.children;for(let D=0,B=F.length;D<B;D++)M(F[D],v,b,R,L,P)}function A(E){E.target.removeEventListener("dispose",A);for(let v in h){let b=h[v],R=E.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function fx(e,t){function r(){let C=!1,te=new gt,Z=null,le=new gt(0,0,0,0);return{setMask:function(Se){Z!==Se&&!C&&(e.colorMask(Se,Se,Se,Se),Z=Se)},setLocked:function(Se){C=Se},setClear:function(Se,ge,$,Ue,Ke){Ke===!0&&(Se*=Ue,ge*=Ue,$*=Ue),te.set(Se,ge,$,Ue),le.equals(te)===!1&&(e.clearColor(Se,ge,$,Ue),le.copy(te))},reset:function(){C=!1,Z=null,le.set(-1,0,0,0)}}}function i(){let C=!1,te=!1,Z=null,le=null,Se=null;return{setReversed:function(ge){if(te!==ge){let $=t.get("EXT_clip_control");ge?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),te=ge;let Ue=Se;Se=null,this.setClear(Ue)}},getReversed:function(){return te},setTest:function(ge){ge?ne(e.DEPTH_TEST):Ve(e.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!C&&(e.depthMask(ge),Z=ge)},setFunc:function(ge){if(te&&(ge=kp[ge]),le!==ge){switch(ge){case oo:e.depthFunc(e.NEVER);break;case lo:e.depthFunc(e.ALWAYS);break;case ho:e.depthFunc(e.LESS);break;case La:e.depthFunc(e.LEQUAL);break;case uo:e.depthFunc(e.EQUAL);break;case co:e.depthFunc(e.GEQUAL);break;case po:e.depthFunc(e.GREATER);break;case fo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=ge}},setLocked:function(ge){C=ge},setClear:function(ge){Se!==ge&&(Se=ge,te&&(ge=1-ge),e.clearDepth(ge))},reset:function(){C=!1,Z=null,le=null,Se=null,te=!1}}}function a(){let C=!1,te=null,Z=null,le=null,Se=null,ge=null,$=null,Ue=null,Ke=null;return{setTest:function(De){C||(De?ne(e.STENCIL_TEST):Ve(e.STENCIL_TEST))},setMask:function(De){te!==De&&!C&&(e.stencilMask(De),te=De)},setFunc:function(De,xe,Qe){(Z!==De||le!==xe||Se!==Qe)&&(e.stencilFunc(De,xe,Qe),Z=De,le=xe,Se=Qe)},setOp:function(De,xe,Qe){(ge!==De||$!==xe||Ue!==Qe)&&(e.stencilOp(De,xe,Qe),ge=De,$=xe,Ue=Qe)},setLocked:function(De){C=De},setClear:function(De){Ke!==De&&(e.clearStencil(De),Ke=De)},reset:function(){C=!1,te=null,Z=null,le=null,Se=null,ge=null,$=null,Ue=null,Ke=null}}}let n=new r,s=new i,o=new a,l={},h=new WeakMap,u={},d={},c={},p=new WeakMap,f=[],_=null,g=!1,m=null,x=null,T=null,M=null,A=null,E=null,v=null,b=new je(0,0,0),R=0,L=!1,P=null,F=null,D=null,B=null,z=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let j=null,Me={},Te=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),re=new gt().fromArray(Te),ye=new gt().fromArray(J);function Pe(C,te,Z,le){let Se=new Uint8Array(4),ge=e.createTexture();e.bindTexture(C,ge),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let $=0;$<Z;$++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(te+$,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return ge}let Re={};Re[e.TEXTURE_2D]=Pe(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(e.DEPTH_TEST),s.setFunc(La),Ce(!1),Ne(uh),ne(e.CULL_FACE),ve(Ji);function ne(C){u[C]!==!0&&(e.enable(C),u[C]=!0)}function Ve(C){u[C]!==!1&&(e.disable(C),u[C]=!1)}function Ze(C,te){return C===e.FRAMEBUFFER?c[e.DRAW_FRAMEBUFFER]===te&&c[e.READ_FRAMEBUFFER]===te?!1:(e.bindFramebuffer(e.FRAMEBUFFER,te),c[e.DRAW_FRAMEBUFFER]=te,c[e.READ_FRAMEBUFFER]=te,!0):c[C]===te?!1:(e.bindFramebuffer(C,te),c[C]=te,!0)}function we(C){return C===e.FRAMEBUFFER&&(C=e.DRAW_FRAMEBUFFER),c[C]||null}function nt(C,te){let Z=f,le=!1;if(C){Z=p.get(te),Z===void 0&&(Z=[],p.set(te,Z));let Se=C.textures;if(Z.length!==Se.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,$=Se.length;ge<$;ge++)Z[ge]=e.COLOR_ATTACHMENT0+ge;Z.length=Se.length,le=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,le=!0);le&&e.drawBuffers(Z)}function ie(C){return _!==C?(e.useProgram(C),_=C,!0):!1}let oe={[ji]:e.FUNC_ADD,[sp]:e.FUNC_SUBTRACT,[op]:e.FUNC_REVERSE_SUBTRACT};oe[lp]=e.MIN,oe[hp]=e.MAX;let ae={[up]:e.ZERO,[cp]:e.ONE,[dp]:e.SRC_COLOR,[Cu]:e.SRC_ALPHA,[_p]:e.SRC_ALPHA_SATURATE,[gp]:e.DST_COLOR,[fp]:e.DST_ALPHA,[pp]:e.ONE_MINUS_SRC_COLOR,[Lu]:e.ONE_MINUS_SRC_ALPHA,[vp]:e.ONE_MINUS_DST_COLOR,[mp]:e.ONE_MINUS_DST_ALPHA,[xp]:e.CONSTANT_COLOR,[Mp]:e.ONE_MINUS_CONSTANT_COLOR,[yp]:e.CONSTANT_ALPHA,[Sp]:e.ONE_MINUS_CONSTANT_ALPHA};function ve(C,te,Z,le,Se,ge,$,Ue,Ke,De){if(C===Ji){g===!0&&(Ve(e.BLEND),g=!1);return}if(g===!1&&(ne(e.BLEND),g=!0),C!==np){if(C!==m||De!==L){if((x!==ji||A!==ji)&&(e.blendEquation(e.FUNC_ADD),x=ji,A=ji),De)switch(C){case wa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFunc(e.ONE,e.ONE);break;case ch:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case dh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Fe("WebGLState: Invalid blending: ",C);break}else switch(C){case wa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ch:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",C);break}T=null,M=null,E=null,v=null,b.set(0,0,0),R=0,m=C,L=De}return}Se=Se||te,ge=ge||Z,$=$||le,(te!==x||Se!==A)&&(e.blendEquationSeparate(oe[te],oe[Se]),x=te,A=Se),(Z!==T||le!==M||ge!==E||$!==v)&&(e.blendFuncSeparate(ae[Z],ae[le],ae[ge],ae[$]),T=Z,M=le,E=ge,v=$),(Ue.equals(b)===!1||Ke!==R)&&(e.blendColor(Ue.r,Ue.g,Ue.b,Ke),b.copy(Ue),R=Ke),m=C,L=!1}function Ee(C,te){C.side===cr?Ve(e.CULL_FACE):ne(e.CULL_FACE);let Z=C.side===Dt;te&&(Z=!Z),Ce(Z),C.blending===wa&&C.transparent===!1?ve(Ji):ve(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),s.setFunc(C.depthFunc),s.setTest(C.depthTest),s.setMask(C.depthWrite),n.setMask(C.colorWrite);let le=C.stencilWrite;o.setTest(le),le&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(C){P!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),P=C)}function Ne(C){C!==rp?(ne(e.CULL_FACE),C!==F&&(C===uh?e.cullFace(e.BACK):C===ip?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ve(e.CULL_FACE),F=C}function qe(C){C!==D&&(G&&e.lineWidth(C),D=C)}function Ye(C,te,Z){C?(ne(e.POLYGON_OFFSET_FILL),(B!==te||z!==Z)&&(B=te,z=Z,s.getReversed()&&(te=-te,Z=-Z),e.polygonOffset(te,Z))):Ve(e.POLYGON_OFFSET_FILL)}function rt(C){C?ne(e.SCISSOR_TEST):Ve(e.SCISSOR_TEST)}function U(C){C===void 0&&(C=e.TEXTURE0+Y-1),j!==C&&(e.activeTexture(C),j=C)}function Rt(C,te,Z){Z===void 0&&(j===null?Z=e.TEXTURE0+Y-1:Z=j);let le=Me[Z];le===void 0&&(le={type:void 0,texture:void 0},Me[Z]=le),(le.type!==C||le.texture!==te)&&(j!==Z&&(e.activeTexture(Z),j=Z),e.bindTexture(C,te||Re[C]),le.type=C,le.texture=te)}function We(){let C=Me[j];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function yt(){try{e.compressedTexImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function st(){try{e.texSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function bt(){try{e.compressedTexSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function w(){try{e.texStorage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function y(){try{e.texStorage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function V(){try{e.texImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Q(){try{e.texImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function q(C){return d[C]!==void 0?d[C]:e.getParameter(C)}function de(C,te){d[C]!==te&&(e.pixelStorei(C,te),d[C]=te)}function ce(C){re.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),re.copy(C))}function O(C){ye.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),ye.copy(C))}function ee(C,te){let Z=h.get(te);Z===void 0&&(Z=new WeakMap,h.set(te,Z));let le=Z.get(C);le===void 0&&(le=e.getUniformBlockIndex(te,C.name),e.uniformBlockBinding(te,le,le),Z.set(C,le))}function _e(C,te,Z){let le=h.get(te).get(C);l[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),l[le]=Z)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,Me={},c={},l={},p=new WeakMap,f=[],_=null,g=!1,m=null,x=null,T=null,M=null,A=null,E=null,v=null,b=new je(0,0,0),R=0,L=!1,P=null,F=null,D=null,B=null,z=null,re.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ne,disable:Ve,bindFramebuffer:Ze,getBoundFramebuffer:we,drawBuffers:nt,useProgram:ie,setBlending:ve,setMaterial:Ee,setFlipSided:Ce,setCullFace:Ne,setLineWidth:qe,setPolygonOffset:Ye,setScissorTest:rt,activeTexture:U,bindTexture:Rt,unbindTexture:We,compressedTexImage2D:yt,compressedTexImage3D:ue,texImage2D:V,texImage3D:Q,pixelStorei:de,getParameter:q,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:w,texStorage3D:y,texSubImage2D:st,texSubImage3D:Oe,compressedTexSubImage2D:Ge,compressedTexSubImage3D:bt,scissor:ce,viewport:O,reset:Ie}}function mx(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new he,u=new WeakMap,d=new Set,c,p=new WeakMap,f=new Set,_=new FinalizationRegistry(w=>f.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return g?new OffscreenCanvas(w,y):Jn("canvas")}function x(w,y,V){let Q=1,q=bt(w);if((q.width>V||q.height>V)&&(Q=V/Math.max(q.width,q.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(Q*q.width),ce=Math.floor(Q*q.height);c===void 0&&(c=m(de,ce));let O=y?m(de,ce):c;return O.width=de,O.height=ce,O.getContext("2d").drawImage(w,0,0,de,ce),ke("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+de+"x"+ce+")."),O}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),w;return w}function T(w){return w.type===$t&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){e.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(w,y,V,Q,q,de=!1){if(w!==null){if(e[w]!==void 0)return e[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ce;Q&&(ce=t.get("EXT_texture_norm16"),ce||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=y;if(y===e.RED&&(V===e.FLOAT&&(O=e.R32F),V===e.HALF_FLOAT&&(O=e.R16F),V===e.UNSIGNED_BYTE&&(O=e.R8),V===e.UNSIGNED_SHORT&&ce&&(O=ce.R16_EXT),V===e.SHORT&&ce&&(O=ce.R16_SNORM_EXT)),y===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.R8UI),V===e.UNSIGNED_SHORT&&(O=e.R16UI),V===e.UNSIGNED_INT&&(O=e.R32UI),V===e.BYTE&&(O=e.R8I),V===e.SHORT&&(O=e.R16I),V===e.INT&&(O=e.R32I)),y===e.RG&&(V===e.FLOAT&&(O=e.RG32F),V===e.HALF_FLOAT&&(O=e.RG16F),V===e.UNSIGNED_BYTE&&(O=e.RG8),V===e.UNSIGNED_SHORT&&ce&&(O=ce.RG16_EXT),V===e.SHORT&&ce&&(O=ce.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RG8UI),V===e.UNSIGNED_SHORT&&(O=e.RG16UI),V===e.UNSIGNED_INT&&(O=e.RG32UI),V===e.BYTE&&(O=e.RG8I),V===e.SHORT&&(O=e.RG16I),V===e.INT&&(O=e.RG32I)),y===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGB8UI),V===e.UNSIGNED_SHORT&&(O=e.RGB16UI),V===e.UNSIGNED_INT&&(O=e.RGB32UI),V===e.BYTE&&(O=e.RGB8I),V===e.SHORT&&(O=e.RGB16I),V===e.INT&&(O=e.RGB32I)),y===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),V===e.UNSIGNED_INT&&(O=e.RGBA32UI),V===e.BYTE&&(O=e.RGBA8I),V===e.SHORT&&(O=e.RGBA16I),V===e.INT&&(O=e.RGBA32I)),y===e.RGB&&(V===e.UNSIGNED_SHORT&&ce&&(O=ce.RGB16_EXT),V===e.SHORT&&ce&&(O=ce.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),y===e.RGBA){let ee=de?Yn:$e.getTransfer(q);V===e.FLOAT&&(O=e.RGBA32F),V===e.HALF_FLOAT&&(O=e.RGBA16F),V===e.UNSIGNED_BYTE&&(O=ee===ot?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&ce&&(O=ce.RGBA16_EXT),V===e.SHORT&&ce&&(O=ce.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function v(w,y){let V;return w?y===null||y===br||y===Ki?V=e.DEPTH24_STENCIL8:y===$t?V=e.DEPTH32F_STENCIL8:y===Na&&(V=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===br||y===Ki?V=e.DEPTH_COMPONENT24:y===$t?V=e.DEPTH_COMPONENT32F:y===Na&&(V=e.DEPTH_COMPONENT16),V}function b(w,y){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==ft&&w.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){let y=new WeakRef(w);i.get(w).__ref=y,f.add(y),_.register(w,y,y)}function L(w){let y=i.get(w).__ref;y!==void 0&&(f.delete(y),_.unregister(y))}function P(w){D(w.target)}function F(w){B(w.target)}function D(w){w.removeEventListener("dispose",P),L(w),Y(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function B(w){w.removeEventListener("dispose",F),L(w),K(w)}function z(){for(let w of f){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):D(y))}f.clear(),d.clear()}function Y(w){let y=i.get(w);if(y.__webglInit===void 0)return;let V=w.source,Q=p.get(V);if(Q){let q=Q[y.__cacheKey];q.usedTimes--,q.usedTimes===0&&G(w),Object.keys(Q).length===0&&p.delete(V)}i.remove(w)}function G(w){let y=i.get(w);e.deleteTexture(y.__webglTexture);let V=w.source,Q=p.get(V);delete Q[y.__cacheKey],s.memory.textures--}function K(w){let y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=w.depthTexture;if(V&&V.renderTarget===w&&D(V),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let de=0;de<y.__webglFramebuffer[q].length;de++)e.deleteFramebuffer(y.__webglFramebuffer[q][de]);else e.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)e.deleteFramebuffer(y.__webglFramebuffer[q]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=w.textures;for(let q=0,de=Q.length;q<de;q++){let ce=i.get(Q[q]);ce.__webglTexture&&(e.deleteTexture(ce.__webglTexture),s.memory.textures--),i.remove(Q[q])}i.remove(w)}let X=0;function j(){X=0}function Me(){return X}function Te(w){X=w}function J(){let w=X;return w>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,w}function re(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ye(w,y){let V=i.get(w);if(w.isVideoTexture&&Oe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let Q=w.image;if(Q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(V,w,y);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+y)}function Pe(w,y){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){ve(V,w,y);return}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+y)}function Re(w,y){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){ve(V,w,y);return}r.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+y)}function ne(w,y){let V=i.get(w);if(w.version>0&&V.__version!==w.version){Ee(V,w,y);return}r.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+y)}let Ve={[Pa]:e.REPEAT,[Or]:e.CLAMP_TO_EDGE,[mo]:e.MIRRORED_REPEAT},Ze={[ft]:e.NEAREST,[Rs]:e.NEAREST_MIPMAP_NEAREST,[ph]:e.NEAREST_MIPMAP_LINEAR,[Ut]:e.LINEAR,[Ep]:e.LINEAR_MIPMAP_NEAREST,[Sr]:e.LINEAR_MIPMAP_LINEAR},we={[Cp]:e.NEVER,[Yu]:e.ALWAYS,[Lp]:e.LESS,[ju]:e.LEQUAL,[Pp]:e.EQUAL,[qu]:e.GEQUAL,[Np]:e.GREATER,[Ip]:e.NOTEQUAL};function nt(w,y){let V=y.magFilter,Q=y.minFilter;if(y.type===$t&&y.format!==Vr&&y.format!==Dr&&t.has("OES_texture_float_linear")===!1&&((V!==ft||Q!==ft&&Q!==Rs)&&Fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ft,Q=Q!==ft&&Q!==Ut&&y.mipmaps.length>0?Rs:ft),e.texParameteri(w,e.TEXTURE_WRAP_S,Ve[y.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ve[y.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ve[y.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Ze[V]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Ze[Q]),y.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ft||y.minFilter!==ph&&y.minFilter!==Sr||y.type===$t&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ie(w,y){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",P),R(y));let Q=y.source,q=p.get(Q);q===void 0&&(q={},p.set(Q,q));let de=re(y);if(de!==w.__cacheKey){q[de]===void 0&&(q[de]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,V=!0),q[de].usedTimes++;let ce=q[w.__cacheKey];ce!==void 0&&(q[w.__cacheKey].usedTimes--,ce.usedTimes===0&&G(y)),w.__cacheKey=de,w.__webglTexture=q[de].texture}return V}function oe(w,y,V){return Math.floor(Math.floor(w/V)/y)}function ae(w,y,V,Q){let q=w.updateRanges;if(q.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,V,Q,y.data);else{q.sort((_e,Ie)=>_e.start-Ie.start);let de=0;for(let _e=1;_e<q.length;_e++){let Ie=q[de],C=q[_e],te=Ie.start+Ie.count,Z=oe(C.start,y.width,4),le=oe(Ie.start,y.width,4);C.start<=te+1&&Z===le&&oe(C.start+C.count-1,y.width,4)===Z?Ie.count=Math.max(Ie.count,C.start+C.count-Ie.start):(++de,q[de]=C)}q.length=de+1;let ce=r.getParameter(e.UNPACK_ROW_LENGTH),O=r.getParameter(e.UNPACK_SKIP_PIXELS),ee=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let _e=0,Ie=q.length;_e<Ie;_e++){let C=q[_e],te=Math.floor(C.start/4),Z=Math.ceil(C.count/4),le=te%y.width,Se=Math.floor(te/y.width),ge=Z;r.pixelStorei(e.UNPACK_SKIP_PIXELS,le),r.pixelStorei(e.UNPACK_SKIP_ROWS,Se),r.texSubImage2D(e.TEXTURE_2D,0,le,Se,ge,1,V,Q,y.data)}w.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,ce),r.pixelStorei(e.UNPACK_SKIP_PIXELS,O),r.pixelStorei(e.UNPACK_SKIP_ROWS,ee)}}function ve(w,y,V){let Q=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=e.TEXTURE_3D);let q=ie(w,y),de=y.source;r.bindTexture(Q,w.__webglTexture,e.TEXTURE0+V);let ce=i.get(de);if(de.version!==ce.__version||q===!0){if(r.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let $=$e.getPrimaries($e.workingColorSpace),Ue=y.colorSpace===ei?null:$e.getPrimaries(y.colorSpace),Ke=y.colorSpace===ei||$===Ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}r.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let O=x(y.image,!1,a.maxTextureSize);O=Ge(y,O);let ee=n.convert(y.format,y.colorSpace),_e=n.convert(y.type),Ie=E(y.internalFormat,ee,_e,y.normalized,y.colorSpace,y.isVideoTexture);nt(Q,y);let C,te=y.mipmaps,Z=y.isVideoTexture!==!0,le=ce.__version===void 0||q===!0,Se=de.dataReady,ge=b(y,O);if(y.isDepthTexture)Ie=v(y.format===Dr,y.type),le&&(Z?r.texStorage2D(e.TEXTURE_2D,1,Ie,O.width,O.height):r.texImage2D(e.TEXTURE_2D,0,Ie,O.width,O.height,0,ee,_e,null));else if(y.isDataTexture)if(te.length>0){Z&&le&&r.texStorage2D(e.TEXTURE_2D,ge,Ie,te[0].width,te[0].height);for(let $=0,Ue=te.length;$<Ue;$++)C=te[$],Z?Se&&r.texSubImage2D(e.TEXTURE_2D,$,0,0,C.width,C.height,ee,_e,C.data):r.texImage2D(e.TEXTURE_2D,$,Ie,C.width,C.height,0,ee,_e,C.data);y.generateMipmaps=!1}else Z?(le&&r.texStorage2D(e.TEXTURE_2D,ge,Ie,O.width,O.height),Se&&ae(y,O,ee,_e)):r.texImage2D(e.TEXTURE_2D,0,Ie,O.width,O.height,0,ee,_e,O.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Z&&le&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Ie,te[0].width,te[0].height,O.depth);for(let $=0,Ue=te.length;$<Ue;$++)if(C=te[$],y.format!==Mr)if(ee!==null)if(Z){if(Se)if(y.layerUpdates.size>0){let Ke=nu(C.width,C.height,y.format,y.type);for(let De of y.layerUpdates){let xe=C.data.subarray(De*Ke/C.data.BYTES_PER_ELEMENT,(De+1)*Ke/C.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,De,C.width,C.height,1,ee,xe)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,C.width,C.height,O.depth,ee,C.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,Ie,C.width,C.height,O.depth,0,C.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Se&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,C.width,C.height,O.depth,ee,_e,C.data):r.texImage3D(e.TEXTURE_2D_ARRAY,$,Ie,C.width,C.height,O.depth,0,ee,_e,C.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Z&&le&&r.texStorage2D(e.TEXTURE_2D,ge,Ie,te[0].width,te[0].height);for(let $=0,Ue=te.length;$<Ue;$++)C=te[$],y.format!==Mr?ee!==null?Z?Se&&r.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,C.width,C.height,ee,C.data):r.compressedTexImage2D(e.TEXTURE_2D,$,Ie,C.width,C.height,0,C.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Se&&r.texSubImage2D(e.TEXTURE_2D,$,0,0,C.width,C.height,ee,_e,C.data):r.texImage2D(e.TEXTURE_2D,$,Ie,C.width,C.height,0,ee,_e,C.data)}else if(y.isDataArrayTexture)if(Z){if(le&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Ie,O.width,O.height,O.depth),Se)if(y.layerUpdates.size>0){let $=nu(O.width,O.height,y.format,y.type);for(let Ue of y.layerUpdates){let Ke=O.data.subarray(Ue*$/O.data.BYTES_PER_ELEMENT,(Ue+1)*$/O.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ue,O.width,O.height,1,ee,_e,Ke)}y.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ee,_e,O.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ie,O.width,O.height,O.depth,0,ee,_e,O.data);else if(y.isData3DTexture)Z?(le&&r.texStorage3D(e.TEXTURE_3D,ge,Ie,O.width,O.height,O.depth),Se&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ee,_e,O.data)):r.texImage3D(e.TEXTURE_3D,0,Ie,O.width,O.height,O.depth,0,ee,_e,O.data);else if(y.isFramebufferTexture){if(le)if(Z)r.texStorage2D(e.TEXTURE_2D,ge,Ie,O.width,O.height);else{let $=O.width,Ue=O.height;for(let Ke=0;Ke<ge;Ke++)r.texImage2D(e.TEXTURE_2D,Ke,Ie,$,Ue,0,ee,_e,null),$>>=1,Ue>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==$){$.appendChild(O),d.add(y),$.onpaint=xe=>{let Qe=xe.changedElements;for(let ht of d)Qe.includes(ht.image)&&(ht.needsUpdate=!0)},$.requestPaint();return}let Ue;try{Ue=$.getElementImageDefaultSize(O)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;$.requestPaint();return}let Ke=Math.ceil(Ue.width),De=Math.ceil(Ue.height);if(Ke===0||De===0)return;(le||w.__width!==Ke||w.__height!==De)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ke,De,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=Ke,w.__height=De),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,O,{width:Ke,height:De}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(Z&&le){let $=bt(te[0]);r.texStorage2D(e.TEXTURE_2D,ge,Ie,$.width,$.height)}for(let $=0,Ue=te.length;$<Ue;$++)C=te[$],Z?Se&&r.texSubImage2D(e.TEXTURE_2D,$,0,0,ee,_e,C):r.texImage2D(e.TEXTURE_2D,$,Ie,ee,_e,C);y.generateMipmaps=!1}else if(Z){if(le){let $=bt(O);r.texStorage2D(e.TEXTURE_2D,ge,Ie,$.width,$.height)}Se&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,ee,_e,O)}else r.texImage2D(e.TEXTURE_2D,0,Ie,ee,_e,O);T(y)&&y.mipmapsAutoUpdate===!0&&M(Q),ce.__version=de.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ee(w,y,V){if(y.image.length!==6)return;let Q=ie(w,y),q=y.source;r.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+V);let de=i.get(q);if(q.version!==de.__version||Q===!0){r.activeTexture(e.TEXTURE0+V);let ce=$e.getPrimaries($e.workingColorSpace),O=y.colorSpace===ei?null:$e.getPrimaries(y.colorSpace),ee=y.colorSpace===ei||ce===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=y.isCompressedTexture||y.image[0].isCompressedTexture,Ie=y.image[0]&&y.image[0].isDataTexture,C=[];for(let xe=0;xe<6;xe++)!_e&&!Ie?C[xe]=x(y.image[xe],!0,a.maxCubemapSize):C[xe]=Ie?y.image[xe].image:y.image[xe],C[xe]=Ge(y,C[xe]);let te=C[0],Z=n.convert(y.format,y.colorSpace),le=n.convert(y.type),Se=E(y.internalFormat,Z,le,y.normalized,y.colorSpace),ge=y.isVideoTexture!==!0,$=de.__version===void 0||Q===!0,Ue=q.dataReady,Ke=b(y,te);nt(e.TEXTURE_CUBE_MAP,y);let De;if(y.isDepthTexture){if(Se=v(y.format===Dr,y.type),$)if(ge)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,Se,te.width,te.height);else for(let xe=0;xe<6;xe++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Se,te.width,te.height,0,Z,le,null)}else if(_e){ge&&$&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,Se,te.width,te.height);for(let xe=0;xe<6;xe++){De=C[xe].mipmaps;for(let Qe=0;Qe<De.length;Qe++){let ht=De[Qe];y.format!==Mr?Z!==null?ge?Ue&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,ht.width,ht.height,Z,ht.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,Se,ht.width,ht.height,0,ht.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Ue&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,ht.width,ht.height,Z,le,ht.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,Se,ht.width,ht.height,0,Z,le,ht.data)}}}else{if(De=y.mipmaps,ge&&$){De.length>0&&Ke++;let xe=bt(C[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,Se,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ie){ge?Ue&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,C[xe].width,C[xe].height,Z,le,C[xe].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Se,C[xe].width,C[xe].height,0,Z,le,C[xe].data);for(let Qe=0;Qe<De.length;Qe++){let ht=De[Qe].image[xe].image;ge?Ue&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,ht.width,ht.height,Z,le,ht.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,Se,ht.width,ht.height,0,Z,le,ht.data)}}else{ge?Ue&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Z,le,C[xe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Se,Z,le,C[xe]);for(let Qe=0;Qe<De.length;Qe++){let ht=De[Qe];ge?Ue&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,Z,le,ht.image[xe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,Se,Z,le,ht.image[xe])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),de.__version=q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ce(w,y,V,Q,q,de){let ce=n.convert(V.format,V.colorSpace),O=n.convert(V.type),ee=E(V.internalFormat,ce,O,V.normalized,V.colorSpace),_e=i.get(y),Ie=i.get(V);if(Ie.__renderTarget=y,!_e.__hasExternalTextures){let C=Math.max(1,y.width>>de),te=Math.max(1,y.height>>de);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?r.texImage3D(q,de,ee,C,te,y.depth,0,ce,O,null):r.texImage2D(q,de,ee,C,te,0,ce,O,null)}r.bindFramebuffer(e.FRAMEBUFFER,w),st(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,q,Ie.__webglTexture,0,ue(y)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,q,Ie.__webglTexture,de),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(w,y,V){if(e.bindRenderbuffer(e.RENDERBUFFER,w),y.depthBuffer){let Q=y.depthTexture,q=Q&&Q.isDepthTexture?Q.type:null,de=v(y.stencilBuffer,q),ce=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(y),de,y.width,y.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(y),de,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,de,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,w)}else{let Q=y.textures;for(let q=0;q<Q.length;q++){let de=Q[q],ce=n.convert(de.format,de.colorSpace),O=n.convert(de.type),ee=E(de.internalFormat,ce,O,de.normalized,de.colorSpace);st(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(y),ee,y.width,y.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(y),ee,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,ee,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(w,y,V){let Q=y.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=i.get(y.depthTexture);q.__renderTarget=y;let de=Q?y.depthTexture.image[0]:y.depthTexture.image;(!q.__webglTexture||de.width!==y.width||de.height!==y.height)&&(de.width=y.width,de.height=y.height,y.depthTexture.needsUpdate=!0),Q?ne(y.depthTexture,0):ye(y.depthTexture,0);let ce=q.__webglTexture,O=ue(y),ee=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,_e=y.depthTexture.format===Dr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Vr)st(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ee,ce,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,_e,ee,ce,0);else if(y.depthTexture.format===Dr)st(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ee,ce,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,_e,ee,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(w){let y=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",q)};Q.addEventListener("dispose",q),y.__depthDisposeCallback=q}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let Q=0;Q<6;Q++)qe(y.__webglFramebuffer[Q],w,Q);else w.texture.mipmaps.length>0?qe(y.__webglFramebuffer[0],w,0):qe(y.__webglFramebuffer,w,0);else if(V){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ne(y.__webglDepthbuffer[Q],w,!1);else{let q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ne(y.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,q)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(w,y,V){let Q=i.get(w);y!==void 0&&Ce(Q.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Ye(w)}function U(w){let y=w.texture,V=i.get(w),Q=i.get(y);w.addEventListener("dispose",F),R(w);let q=w.textures,de=w.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=y.version,s.memory.textures++),de){V.__webglFramebuffer=[];for(let O=0;O<6;O++)if(y.mipmaps.length>0){V.__webglFramebuffer[O]=[];for(let ee=0;ee<y.mipmaps.length;ee++)V.__webglFramebuffer[O][ee]=e.createFramebuffer()}else V.__webglFramebuffer[O]=e.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let O=0;O<y.mipmaps.length;O++)V.__webglFramebuffer[O]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ce)for(let O=0,ee=q.length;O<ee;O++){let _e=i.get(q[O]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&st(w)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let O=0;O<q.length;O++){let ee=q[O];V.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[O]);let _e=n.convert(ee.format,ee.colorSpace),Ie=n.convert(ee.type),C=E(ee.internalFormat,_e,Ie,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),te=ue(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,C,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,V.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(V.__webglDepthRenderbuffer,w,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){r.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),nt(e.TEXTURE_CUBE_MAP,y);for(let O=0;O<6;O++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Ce(V.__webglFramebuffer[O][ee],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,ee);else Ce(V.__webglFramebuffer[O],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);T(y)?M(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),r.unbindTexture()}else if(ce){for(let O=0,ee=q.length;O<ee;O++){let _e=q[O],Ie=i.get(_e),C=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(C,Ie.__webglTexture),nt(C,_e),Ce(V.__webglFramebuffer,w,_e,e.COLOR_ATTACHMENT0+O,C,0),T(_e)&&M(C)}r.unbindTexture()}else{let O=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(O=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(O,Q.__webglTexture),nt(O,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Ce(V.__webglFramebuffer[ee],w,y,e.COLOR_ATTACHMENT0,O,ee);else Ce(V.__webglFramebuffer,w,y,e.COLOR_ATTACHMENT0,O,0);T(y)?M(O):y.mipmaps.length>0&&e.texParameteri(O,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),r.unbindTexture()}w.depthBuffer&&Ye(w)}function Rt(w){let y=w.textures;for(let V=0,Q=y.length;V<Q;V++){let q=y[V];if(T(q)&&q.mipmapsAutoUpdate===!0){let de=A(w),ce=i.get(q).__webglTexture;r.bindTexture(de,ce),M(de),r.unbindTexture()}}}let We=[];function yt(w){if(w.samples>0){if(st(w)===!1){let y=w.textures,V=w.width,Q=w.height,q=e.COLOR_BUFFER_BIT,de=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=i.get(w),O=y.length>1;if(O)for(let ee=0;ee<y.length;ee++)r.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ee=0;ee<y.length;ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),O){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ee]);let _e=i.get(y[ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,V,Q,0,0,V,Q,q,e.NEAREST),l===!0&&(We.length=0,We.push(e.COLOR_ATTACHMENT0+ee),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&We.push(de),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let ee=0;ee<y.length;ee++){r.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ee]);let _e=i.get(y[ee]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.TEXTURE_2D,_e,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ue(w){return Math.min(a.maxSamples,w.samples)}function st(w){let y=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(w){let y=s.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Ge(w,y){let V=w.colorSpace,Q=w.format,q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==qn&&V!==ei&&($e.getTransfer(V)===ot?(Q!==Mr||q!==Kt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",V)),y}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.getTextureUnits=Me,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=Pe,this.setTexture3D=Re,this.setTextureCube=ne,this.rebindTextures=rt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=st,this.dispose=z}function gx(e,t){function r(i,a=ei){let n,s=$e.getTransfer(a);if(i===Kt)return e.UNSIGNED_BYTE;if(i===el)return e.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return e.BYTE;if(i===Vu)return e.SHORT;if(i===Na)return e.UNSIGNED_SHORT;if(i===Qo)return e.INT;if(i===br)return e.UNSIGNED_INT;if(i===$t)return e.FLOAT;if(i===rr)return e.HALF_FLOAT;if(i===Wu)return e.ALPHA;if(i===Xu)return e.RGB;if(i===Mr)return e.RGBA;if(i===Vr)return e.DEPTH_COMPONENT;if(i===Dr)return e.DEPTH_STENCIL;if(i===za)return e.RED;if(i===rl)return e.RED_INTEGER;if(i===vi)return e.RG;if(i===il)return e.RG_INTEGER;if(i===al)return e.RGBA_INTEGER;if(i===Fn||i===zn||i===Bn||i===kn)if(s===ot)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Fn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Fn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===go||i===vo||i===_o||i===xo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===go)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===yo||i===So||i===bo||i===To||i===Hn||i===Eo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Mo||i===yo)return s===ot?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===So)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return n.COMPRESSED_R11_EAC;if(i===To)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Hn)return n.COMPRESSED_RG11_EAC;if(i===Eo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===Ao||i===Ro||i===Co||i===Lo||i===Po||i===No||i===Io||i===Uo||i===Do||i===Oo||i===Fo||i===zo||i===Bo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===wo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Do)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return s===ot?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===Vo||i===Go)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===ko)return s===ot?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ho||i===Wo||i===Wn||i===Xo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===Ho)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ki?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,xx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new xi({vertexShader:vx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Qn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mx=class extends Mi{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,d=null,c=null,p=null,f=typeof XRWebGLBinding<"u",_=new xx,g={},m=t.getContextAttributes(),x=null,T=null,M=[],A=[],E=new he,v=null,b=null,R=new Zt;R.viewport=new gt;let L=new Zt;L.viewport=new gt;let P=[R,L],F=new xm,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=M[J];return re===void 0&&(re=new ks,M[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=M[J];return re===void 0&&(re=new ks,M[J]=re),re.getGripSpace()},this.getHand=function(J){let re=M[J];return re===void 0&&(re=new ks,M[J]=re),re.getHandSpace()};function z(J){let re=A.indexOf(J.inputSource);if(re===-1)return;let ye=M[re];ye!==void 0&&(ye.update(J.inputSource,J.frame,l||n),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",G);for(let J=0;J<M.length;J++){let re=A[J];re!==null&&(A[J]=null,M[J].disconnect(re))}D=null,B=null,_.reset();for(let J in g)delete g[J];if(e.setRenderTarget(x),c=null,d=null,u=null,i=null,T=null,Te.stop(),r.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),b!==null){let J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,r.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){s=J,r.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ye=null,Pe=null;m.depth&&(Pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Dr:Vr,ye=m.stencil?Ki:br);let Re={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new yr(d.textureWidth,d.textureHeight,{format:Mr,type:Kt,depthTexture:new Qi(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),T=new yr(c.framebufferWidth,c.framebufferHeight,{format:Mr,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Te.setContext(i),Te.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(J){for(let re=0;re<J.removed.length;re++){let ye=J.removed[re],Pe=A.indexOf(ye);Pe>=0&&(A[Pe]=null,M[Pe].disconnect(ye))}for(let re=0;re<J.added.length;re++){let ye=J.added[re],Pe=A.indexOf(ye);if(Pe===-1){for(let ne=0;ne<M.length;ne++)if(ne>=A.length){A.push(ye),Pe=ne;break}else if(A[ne]===null){A[ne]=ye,Pe=ne;break}if(Pe===-1)break}let Re=M[Pe];Re&&Re.connect(ye)}}function K(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let re=J.near,ye=J.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),F.near=L.near=R.near=re,F.far=L.far=R.far=ye,(D!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,B=F.far),F.layers.mask=J.layers.mask|6,R.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Pe=J.parent,Re=F.cameras;K(F,Pe);for(let ne=0;ne<Re.length;ne++)K(Re[ne],Pe);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),X(J,F,Pe)};function X(J,re,ye){ye===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zn*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&c===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(J){return g[J]};let j=null;function Me(J,re){if(h=re.getViewerPose(l||n),p=re,h!==null){let ye=h.views;c!==null&&(e.setRenderTargetFramebuffer(T,c.framebuffer),e.setRenderTarget(T));let Pe=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let ne=0;ne<ye.length;ne++){let Ve=ye[ne],Ze=null;if(c!==null)Ze=c.getViewport(Ve);else{let nt=u.getViewSubImage(d,Ve);Ze=nt.viewport,ne===0&&(e.setRenderTargetTextures(T,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(T))}let we=P[ne];we===void 0&&(we=new Zt,we.layers.enable(ne),we.viewport=new gt,P[ne]=we),we.matrix.fromArray(Ve.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ve.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),ne===0&&(F.matrix.copy(we.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(we)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){u=r.getBinding();let ne=u.getDepthInformation(ye[0]);ne&&ne.isValid&&ne.texture&&_.init(ne,i.renderState)}if(Re&&Re.includes("camera-access")&&f){e.state.unbindTexture(),u=r.getBinding();for(let ne=0;ne<ye.length;ne++){let Ve=ye[ne].camera;if(Ve){let Ze=g[Ve];Ze||(Ze=new cc,g[Ve]=Ze);let we=u.getCameraImage(Ve);Ze.sourceTexture=we}}}}for(let ye=0;ye<M.length;ye++){let Pe=A[ye],Re=M[ye];Pe!==null&&Re!==void 0&&Re.update(Pe,re,l||n)}j&&j(J,re),re.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:re}),p=null}let Te=new kc;Te.setAnimationLoop(Me),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},yx=new lt,$c=new He;$c.set(-1,0,0,0,1,0,0,0,1);function Sx(e,t){function r(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ic(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,x,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(g,m),d(g,m)):m.isMeshPhongMaterial?(n(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(g,m),c(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?n(g,m):m.isMeshDistanceMaterial?(n(g,m),_(g,m)):m.isMeshNormalMaterial?n(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,T):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,r(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,r(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,r(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,r(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,r(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),T=x.envMap,M=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($c),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,r(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,r(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=T*.5,m.map&&(g.map.value=m.map,r(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,r(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,r(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,r(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,r(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,r(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,r(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,r(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,r(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,r(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,r(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,r(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,r(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,r(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,r(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,r(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,r(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,r(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function bx(e,t,r,i){let a={},n={};function s(x,T){let M=T.program;i.uniformBlockBinding(x,M,a[x.id])}function o(x,T){let M=a[x.id];M===void 0&&(f(x),M=l(x),a[x.id]=M,x.addEventListener("dispose",g));let A=T.program;i.updateUBOMapping(x,A);let E=t.render.frame;n[x.id]!==E&&(h(x),n[x.id]=E)}function l(x){let T=e.createBuffer(),M=x.__size,A=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,M,A),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function h(x){let T=a[x.id],M=x.uniforms,A=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let E=0,v=M.length;E<v;E++){let b=M[E];if(Array.isArray(b))for(let R=0,L=b.length;R<L;R++)u(b[R],E,R,A);else u(b,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,T,M,A){if(c(x,T,M,A)===!0){let E=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let L=v[R],P=_(L,!0);d(L,x.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function d(x,T,M){typeof x=="number"||typeof x=="boolean"?T[M]=x:x.isMatrix3?(T[M]=x.elements[0],T[M+1]=x.elements[1],T[M+2]=x.elements[2],T[M+3]=0,T[M+4]=x.elements[3],T[M+5]=x.elements[4],T[M+6]=x.elements[5],T[M+7]=0,T[M+8]=x.elements[6],T[M+9]=x.elements[7],T[M+10]=x.elements[8],T[M+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-M),M):x.toArray(T,M)}function c(x,T,M,A){let E=x.value,v=T+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let b=A[v],R=!1;for(let L=0;L<E.length;L++)p(E[L],b,L)===!0&&(R=!0);return R}return p(E,A,v)}function p(x,T,M){if(T[M]===void 0)return typeof x=="number"||typeof x=="boolean"?T[M]=x:ArrayBuffer.isView(x)?T[M]=x.slice():T[M]=x.clone(),!0;{let A=T[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return T[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function f(x){let T=x.uniforms,M=0,A=16;for(let v=0,b=T.length;v<b;v++){let R=Array.isArray(T[v])?T[v]:[T[v]];for(let L=0,P=R.length;L<P;L++){let F=R[L],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[v])||Array.isArray(F.value),z=M;for(let G=0,K=D.length;G<K;G++){let X=D[G],j=_(X,B),Me=M%A,Te=Me%j.boundary,J=Me+Te;M+=Te,J!==0&&A-J<j.storage&&(M+=A-J),G===0&&(z=M),M+=j.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((M-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let E=M%A;return E>0&&(M+=A-E),x.__size=M,x.__cache={},this}function _(x,T){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let T=x.target;T.removeEventListener("dispose",g),e.deleteBuffer(a[T.id]),delete a[T.id],delete n[T.id]}function m(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:m}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_r=null;function Ex(){return _r===null&&(_r=new aa(Tx,16,16,vi,rr),_r.name="DFG_LUT",_r.minFilter=Ut,_r.magFilter=Ut,_r.wrapS=Or,_r.wrapT=Or,_r.generateMipmaps=!1,_r.needsUpdate=!0),_r}var GM=class{constructor(e={}){let{canvas:t=zp(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:c=Kt}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=n;let f=c,_=new Set([al,il,rl]),g=new Set([Kt,br,Na,Ki,el,tl]),m=new Uint32Array(4),x=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,E=[],v=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,P=null,F=null,D=null,B=null;this._outputColorSpace=Bt;let z=0,Y=0,G=null,K=-1,X=null,j=new gt,Me=new gt,Te=null,J=new je(0),re=0,ye=t.width,Pe=t.height,Re=1,ne=null,Ve=null,Ze=new gt(0,0,ye,Pe),we=new gt(0,0,ye,Pe),nt=!1,ie=new Ua,oe=new ff,ae=!1,ve=!1,Ee=new lt,Ce=new I,Ne=new gt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function rt(){return G===null?Re:1}let U=r;function Rt(S,N){return t.getContext(S,N)}let We,yt,ue,st,Oe,Ge,bt,w,y,V,Q,q,de,ce,O,ee,_e,Ie,C,te,Z,le,Se;try{let S={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",De,!1),U===null){let N="webgl2";if(U=Rt(N,S),U===null)throw Rt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(S){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Fe("WebGLRenderer: "+S.message),S}function ge(){We=new Cv(U),We.init(),Z=new gx(U,We),yt=new _v(U,We,e,Z),ue=new fx(U,We),yt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),D=U.createFramebuffer(),B=U.createFramebuffer(),st=new Nv(U),Oe=new ex,Ge=new mx(U,We,ue,Oe,yt,Z,st),bt=new Rv(R),w=new Lm(U),le=new gv(U,w),y=new Lv(U,w,st,le),V=new Uv(U,y,w,le,st),Ie=new Iv(U,yt,Ge),O=new xv(Oe),Q=new Q_(R,bt,We,yt,le,O),q=new Sx(R,Oe),de=new rx,ce=new lx(We),_e=new mv(R,bt,ue,V,p,o),ee=new px(R,V,yt),Se=new bx(U,st,yt,ue),C=new vv(U,We,st),te=new Pv(U,We,st),st.programs=Q.programs,R.capabilities=yt,R.extensions=We,R.properties=Oe,R.renderLists=de,R.shadowMap=ee,R.state=ue,R.info=st}f!==Kt&&(b=new Ov(f,t.width,t.height,s,i,a));let $=new Mx(R,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=We.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=We.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(S){S===void 0||S===Re||(Re=S,this.setSize(ye,Pe,!1))},this.getSize=function(S){return S.set(ye,Pe)},this.setSize=function(S,N,W=!0){if($.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=S,Pe=N,t.width=Math.floor(S*Re),t.height=Math.floor(N*Re),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ye*Re,Pe*Re).floor()},this.setDrawingBufferSize=function(S,N,W){ye=S,Pe=N,Re=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(f===Kt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(j)},this.getViewport=function(S){return S.copy(Ze)},this.setViewport=function(S,N,W,H){S.isVector4?Ze.set(S.x,S.y,S.z,S.w):Ze.set(S,N,W,H),ue.viewport(j.copy(Ze).multiplyScalar(rt()).round())},this.getScissor=function(S){return S.copy(we)},this.setScissor=function(S,N,W,H){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,N,W,H),ue.scissor(Me.copy(we).multiplyScalar(rt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){ue.setScissorTest(nt=S)},this.setOpaqueSort=function(S){ne=S},this.setTransparentSort=function(S){Ve=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let H=0;if(S){let k=!1;if(G!==null){let se=G.texture.format;k=_.has(se)}if(k){let se=G.texture.type,fe=g.has(se),pe=_e.getClearColor(),be=_e.getClearAlpha(),ze=pe.r,Xe=pe.g,et=pe.b;fe?(m[0]=ze,m[1]=Xe,m[2]=et,m[3]=be,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=ze,x[1]=Xe,x[2]=et,x[3]=be,U.clearBufferiv(U.COLOR,0,x))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",De,!1),b!==null&&b.dispose(),_e.dispose(),de.dispose(),ce.dispose(),Ge.dispose(),Oe.dispose(),bt.dispose(),V.dispose(),y.dispose(),le.dispose(),Se.dispose(),Q.dispose(),$.dispose(),$.removeEventListener("sessionstart",eh),$.removeEventListener("sessionend",th),si.stop()};function Ue(S){S.preventDefault(),Mh("WebGLRenderer: Context Lost."),L=!0}function Ke(){Mh("WebGLRenderer: Context Restored."),L=!1;let S=st.autoReset,N=ee.enabled,W=ee.autoUpdate,H=ee.needsUpdate,k=ee.type;ge(),st.autoReset=S,ee.enabled=N,ee.autoUpdate=W,ee.needsUpdate=H,ee.type=k}function De(S){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function xe(S){let N=S.target;N.removeEventListener("dispose",xe),Qe(N)}function Qe(S){ht(S),Oe.remove(S)}function ht(S){let N=Oe.get(S).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,H,k,se){N===null&&(N=qe);let fe=k.isMesh&&k.matrixWorld.determinantAffine()<0,pe=$d(S,N,W,H,k);ue.setMaterial(H,fe);let be=W.index,ze=1;if(H.wireframe===!0){if(be=y.getWireframeAttribute(W),be===void 0)return;ze=2}let Xe=W.drawRange,et=W.attributes.position,Ae=Xe.start*ze,it=(Xe.start+Xe.count)*ze;se!==null&&(Ae=Math.max(Ae,se.start*ze),it=Math.min(it,(se.start+se.count)*ze)),be!==null?(Ae=Math.max(Ae,0),it=Math.min(it,be.count)):et!=null&&(Ae=Math.max(Ae,0),it=Math.min(it,et.count));let _t=it-Ae;if(_t<0||_t===1/0)return;le.setup(k,H,pe,W,be);let ut,dt=C;if(be!==null&&(ut=w.get(be),dt=te,dt.setIndex(ut)),k.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*rt()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(k.isLine){let xt=H.linewidth;xt===void 0&&(xt=1),ue.setLineWidth(xt*rt()),k.isLineSegments?dt.setMode(U.LINES):k.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else k.isPoints?dt.setMode(U.POINTS):k.isSprite&&dt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(We.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let xt=k._multiDrawStarts,Le=k._multiDrawCounts,Ft=k._multiDrawCount,oi=be?w.get(be).bytesPerElement:1,li=Oe.get(H).currentProgram.getUniforms();for(let Lt=0;Lt<Ft;Lt++)li.setValue(U,"_gl_DrawID",Lt),dt.render(xt[Lt]/oi,Le[Lt])}else if(k.isInstancedMesh)dt.renderInstances(Ae,_t,k.count);else if(W.isInstancedBufferGeometry){let xt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,xt);dt.renderInstances(Ae,_t,Le)}else dt.render(Ae,_t)};function Ql(S,N,W,H){P!==null&&S.isNodeMaterial&&P.setObject(H,S),ae===!0&&O.setState(S,W,!1),S.transparent===!0&&S.side===cr&&S.forceSinglePass===!1?(S.side=Dt,S.needsUpdate=!0,fa(S,N,H),S.side=mi,S.needsUpdate=!0,fa(S,N,H),S.side=cr):fa(S,N,H)}this.compile=function(S,N,W=null){W===null&&(W=S),P!==null&&P.renderStart(S,N,W),A=ce.get(W),A.init(N),v.push(A),W.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),S!==W&&S.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),ve=this.localClippingEnabled,ae=O.init(this.clippingPlanes,ve),ae===!0&&O.setGlobalState(this.clippingPlanes,N),P!==null&&ee.render(A.state.shadowsArray,W,N);let H=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let se=k.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let pe=se[fe];Ql(pe,W,N,k),H.add(pe)}else Ql(se,W,N,k),H.add(se)}),A=v.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(S,N,W=null){let H=this.compile(S,N,W);return new Promise(k=>{function se(){if(H.forEach(function(fe){let pe=Oe.get(fe).currentProgram;(pe===void 0||pe.isReady())&&H.delete(fe)}),H.size===0){k(S);return}setTimeout(se,10)}We.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ws=null;function Zd(S){ws&&ws(S)}function eh(){si.stop()}function th(){si.start()}let si=new kc;si.setAnimationLoop(Zd),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(S){ws=S,$.setAnimationLoop(S),S===null?si.stop():si.start()},$.addEventListener("sessionstart",eh),$.addEventListener("sessionend",th),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(S,N);let W=$.enabled===!0&&$.isPresenting===!0,H=b!==null&&(G===null||W)&&b.begin(R,G);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,G),A=ce.get(S,v.length),A.init(N),A.state.textureUnits=Ge.getTextureUnits(),v.push(A),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?oe.setFromArrayCamera(N):ie.setFromProjectionMatrix(Ee,dr,N.reversedDepth),ve=this.localClippingEnabled,ae=O.init(this.clippingPlanes,ve),M=de.get(S,E.length),M.init(),E.push(M),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let se=R.xr.getDepthSensingMesh();se!==null&&As(se,N,-1/0,R.sortObjects)}As(S,N,0,R.sortObjects),M.finish(),P!==null&&P.updateLights(A.state.lightsArray),R.sortObjects===!0&&M.sort(ne,Ve),Ye=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ye&&_e.addToRenderList(M,S),this.info.autoReset===!0&&this.info.reset(),ae===!0&&O.beginShadows();let k=A.state.shadowsArray;if(ee.render(k,S,N),ae===!0&&O.endShadows(),(H&&b.hasRenderPass())===!1){let se=M.opaque,fe=M.transmissive;if(A.setupLights(),N.isArrayCamera){let pe=N.cameras;if(fe.length>0)for(let be=0,ze=pe.length;be<ze;be++){let Xe=pe[be];ih(se,fe,S,Xe)}Ye&&_e.render(S);for(let be=0,ze=pe.length;be<ze;be++){let Xe=pe[be];rh(M,S,Xe,Xe.viewport)}}else fe.length>0&&ih(se,fe,S,N),Ye&&_e.render(S),rh(M,S,N)}G!==null&&Y===0&&(Ge.updateMultisampleRenderTarget(G),Ge.updateRenderTargetMipmap(G)),H&&b.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),le.resetDefaultState(),K=-1,X=null,v.pop(),v.length>0?(A=v[v.length-1],Ge.setTextureUnits(A.state.textureUnits),ae===!0&&O.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,E.pop(),E.length>0?M=E[E.length-1]:M=null,P!==null&&P.renderEnd()};function As(S,N,W,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let se=N.isArrayCamera?oe:ie;if(!S.frustumCulled||S.intersectsFrustum(se)){H&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);let fe=V.update(S),pe=S.material;pe.visible&&M.push(S,fe,pe,W,Ne.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let se=N.isArrayCamera?oe:ie;if(!S.frustumCulled||S.intersectsFrustum(se)){let fe=V.update(S),pe=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ne.copy(fe.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(pe)){let be=fe.groups;for(let ze=0,Xe=be.length;ze<Xe;ze++){let et=be[ze],Ae=pe[et.materialIndex];Ae&&Ae.visible&&M.push(S,fe,Ae,W,Ne.z,et,N)}}else pe.visible&&M.push(S,fe,pe,W,Ne.z,null,N)}}}let k=S.children;for(let se=0,fe=k.length;se<fe;se++)As(k[se],N,W,H)}function rh(S,N,W,H){let{opaque:k,transmissive:se,transparent:fe}=S;A.setupLightsView(W),ae===!0&&O.setGlobalState(R.clippingPlanes,W),H&&ue.viewport(j.copy(H)),k.length>0&&$a(k,N,W),se.length>0&&$a(se,N,W),fe.length>0&&$a(fe,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ih(S,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let et=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new yr(1,1,{generateMipmaps:!0,type:et?rr:Kt,minFilter:Sr,samples:Math.max(4,yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let k=A.state.transmissionRenderTarget[H.id],se=H.viewport||j;k.setSize(se.z*R.transmissionResolutionScale,se.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),pe=R.getActiveCubeFace(),be=R.getActiveMipmapLevel();R.setRenderTarget(k),R.getClearColor(J),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&_e.render(W);let ze=R.toneMapping;R.toneMapping=zr;let Xe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),ae===!0&&O.setGlobalState(R.clippingPlanes,H),$a(S,W,H),Ge.updateMultisampleRenderTarget(k),Ge.updateRenderTargetMipmap(k),We.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ae=0,it=N.length;Ae<it;Ae++){let _t=N[Ae],{object:ut,geometry:dt,material:xt,group:Le}=_t;if(xt.side===cr&&ut.layers.test(H.layers)){let Ft=xt.side;xt.side=Dt,xt.needsUpdate=!0,ah(ut,W,H,dt,xt,Le),xt.side=Ft,xt.needsUpdate=!0,et=!0}}et===!0&&(Ge.updateMultisampleRenderTarget(k),Ge.updateRenderTargetMipmap(k))}R.setRenderTarget(fe,pe,be),R.setClearColor(J,re),Xe!==void 0&&(H.viewport=Xe),R.toneMapping=ze}function $a(S,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let k=0,se=S.length;k<se;k++){let fe=S[k],{object:pe,geometry:be,group:ze}=fe,Xe=fe.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),pe.layers.test(W.layers)&&ah(pe,N,W,be,Xe,ze)}}function ah(S,N,W,H,k,se){P!==null&&k.isNodeMaterial&&P.setObject(S,k),S.onBeforeRender(R,N,W,H,k,se),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(R,N,W,H,S,se),k.transparent===!0&&k.side===cr&&k.forceSinglePass===!1?(k.side=Dt,k.needsUpdate=!0,R.renderBufferDirect(W,N,H,k,S,se),k.side=mi,k.needsUpdate=!0,R.renderBufferDirect(W,N,H,k,S,se),k.side=cr):R.renderBufferDirect(W,N,H,k,S,se),S.onAfterRender(R,N,W,H,k,se)}function nh(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function fa(S,N,W){N.isScene!==!0&&(N=qe);let H=Oe.get(S),k=A.state.lights,se=A.state.shadowsArray,fe=k.state.version,pe=Q.getParameters(S,k.state,se,N,W,A.state.lightProbeGridArray),be=Q.getProgramCacheKey(pe),ze=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Xe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=bt.get(S.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",xe),ze=new Map,H.programs=ze,H.programVariants=new Map);let et=ze.get(be);if(et!==void 0){if(H.currentProgram===et&&H.lightsStateVersion===fe)return oh(S,pe),et}else pe.uniforms=Q.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,W,pe),S.onBeforeCompile(pe,R),et=Q.acquireProgram(pe,be),ze.set(be,et),H.uniforms=pe.uniforms;let Ae=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=O.uniform),oh(S,pe),H.needsLights=ep(S),H.lightsStateVersion=fe,H.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),H.numLightProbeGrids=nh(A.state.lightProbeGridArray),H.currentProgram=et,H.uniformsList=null,et}function Kd(S,N,W,H,k){let se=Oe.get(S),fe=se.currentProgram.id+","+H+","+k,pe=se.programVariants.get(fe);return pe===void 0?(pe=fa(S,N,W),se.programVariants.set(fe,pe)):(se.currentProgram=pe,se.uniformsList=null,se.outputColorSpace=H,se.toneMapping=k),pe}function sh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Gn.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function oh(S,N){let W=Oe.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function $d(S,N,W,H,k){N.isScene!==!0&&(N=qe),Ge.resetTextureUnits();let se=N.fog,fe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:$e.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=bt.get(H.envMap||fe,be),Xe=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,et=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color,ut=zr;H.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ut=R.toneMapping);let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=dt!==void 0?dt.length:0,Le=Oe.get(H),Ft=A.state.lights;if(ae===!0&&(ve===!0||S!==X)){let ct=S===X&&H.id===K;O.setState(H,S,ct)}let oi=!1,li=!1;H.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ft.state.version||k.isBatchedMesh&&Le.batching===!1||!k.isBatchedMesh&&Le.batching===!0||k.isBatchedMesh&&Le.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Le.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Le.instancing===!1||!k.isInstancedMesh&&Le.instancing===!0||k.isSkinnedMesh&&Le.skinning===!1||!k.isSkinnedMesh&&Le.skinning===!0||k.isInstancedMesh&&Le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Le.instancingMorph===!1&&k.morphTexture!==null||Le.envMap!==ze||H.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==O.numPlanes||Le.numIntersection!==O.numIntersection)||Le.vertexAlphas!==Xe||Le.vertexTangents!==et||Le.morphTargets!==Ae||Le.morphNormals!==it||Le.morphColors!==_t||Le.morphTargetsCount!==xt||Le.numLightProbeGrids!==nh(A.state.lightProbeGridArray)?oi=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==ut)&&(li=!0):(oi=!0,Le.__version=H.version);let Lt=Le.currentProgram;(oi===!0||li===!0)&&(Lt=li===!0?Kd(H,N,k,pe,ut):fa(H,N,k),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Lt,Le));let Qa=!1,Yr=!1,hi=!1,tt=Lt.getUniforms(),At=Le.uniforms;if(ue.useProgram(Lt.program)&&(Qa=!0,Yr=!0,hi=!0),H.id!==K&&(K=H.id,Yr=!0),Qa||X!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),tt.setValue(U,"projectionMatrix",S.projectionMatrix),tt.setValue(U,"viewMatrix",S.matrixWorldInverse);let ct=tt.map.cameraPosition;ct!==void 0&&ct.setValue(U,Ce.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&tt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),X!==S&&(X=S,Yr=!0,hi=!0)}if(Le.needsLights&&(Ft.state.sunShadowMap.length>0&&tt.setValue(U,"sunShadowMap",Ft.state.sunShadowMap,Ge),Ft.state.directionalShadowMap.length>0&&tt.setValue(U,"directionalShadowMap",Ft.state.directionalShadowMap,Ge),Ft.state.spotShadowMap.length>0&&tt.setValue(U,"spotShadowMap",Ft.state.spotShadowMap,Ge),Ft.state.pointShadowMap.length>0&&tt.setValue(U,"pointShadowMap",Ft.state.pointShadowMap,Ge)),k.isSkinnedMesh){tt.setOptional(U,k,"bindMatrix"),tt.setOptional(U,k,"bindMatrixInverse");let ct=k.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),tt.setValue(U,"boneTexture",ct.boneTexture,Ge))}k.isBatchedMesh&&(tt.setOptional(U,k,"batchingTexture"),tt.setValue(U,"batchingTexture",k._matricesTexture,Ge),tt.setOptional(U,k,"batchingIdTexture"),tt.setValue(U,"batchingIdTexture",k._indirectTexture,Ge),tt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&tt.setValue(U,"batchingColorTexture",k._colorsTexture,Ge));let sr=W.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Ie.update(k,W,Lt),(Yr||Le.receiveShadow!==k.receiveShadow)&&(Le.receiveShadow=k.receiveShadow,tt.setValue(U,"receiveShadow",k.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(At.envMapIntensity.value=N.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=Ex()),Yr){if(tt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Qd(At,hi),se&&H.fog===!0&&q.refreshFogUniforms(At,se),q.refreshMaterialUniforms(At,H,Re,Pe,A.state.transmissionRenderTarget[S.id]),Le.needsLights&&Le.numLightProbeGrids>0){let ct=T,Pt=0;for(let mr of A.state.lightProbeGridArray)mr.texture!==null&&(ct.textures[Pt]=mr.texture,ct.min[Pt]=mr.boundingBox.min,ct.max[Pt]=mr.boundingBox.max,ct.resolution[Pt]=mr.resolution,ct.intensity[Pt]=mr.intensity,Pt++);for(let mr in ct)ct[mr].length=Pt;At.probesSH.value=ct.textures,At.probesMin.value=ct.min,At.probesMax.value=ct.max,At.probesResolution.value=ct.resolution,At.probesIntensity.value=ct.intensity}Gn.upload(U,sh(Le),At,Ge)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gn.upload(U,sh(Le),At,Ge),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(U,"center",k.center),tt.setValue(U,"modelViewMatrix",k.modelViewMatrix),tt.setValue(U,"normalMatrix",k.normalMatrix),tt.setValue(U,"modelMatrix",k.matrixWorld),H.uniformsGroups!==void 0){let ct=H.uniformsGroups;for(let Pt=0,mr=ct.length;Pt<mr;Pt++){let hh=ct[Pt];Se.update(hh,Lt),Se.bind(hh,Lt)}}return Lt}function Qd(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ep(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,N,W){let H=Oe.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=N,Oe.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Oe.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){G=S,z=N,Y=W;let H=null,k=!1,se=!1;if(S){let fe=Oe.get(S);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),j.copy(S.viewport),Me.copy(S.scissor),Te=S.scissorTest,ue.viewport(j),ue.scissor(Me),ue.setScissorTest(Te),K=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(fe.__hasExternalTextures)Ge.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let pe=S.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(se=!0);let be=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(be[N])?H=be[N][W]:H=be[N],k=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?H=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(be)?H=be[W]:H=be,j.copy(S.viewport),Me.copy(S.scissor),Te=S.scissorTest}else j.copy(Ze).multiplyScalar(Re).round(),Me.copy(we).multiplyScalar(Re).round(),Te=nt;if(W!==0&&(H=F),ue.bindFramebuffer(U.FRAMEBUFFER,H)&&ue.drawBuffers(S,H),ue.viewport(j),ue.scissor(Me),ue.setScissorTest(Te),k){let fe=Oe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,W)}else if(se){let fe=N;for(let pe=0;pe<S.textures.length;pe++){let be=Oe.get(S.textures[pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+pe,be.__webglTexture,W,fe)}}else if(S!==null&&W!==0){let fe=Oe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,W)}K=-1};function lh(S){let N=Oe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=yt.textureFormatReadable(S.format),N.__typeReadable=yt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,H,k,se,fe,pe=0){if(!(S&&S.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),Array.isArray(be)&&(be=be[0]),be){let ze=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let Xe=S.textures[pe],et=Xe.format,Ae=Xe.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let it=lh(Xe);if(it.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&W>=0&&W<=S.height-k&&U.readPixels(N,W,H,k,Z.convert(et),Z.convert(Ae),se)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,H,k,se,fe,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),Array.isArray(be)&&(be=be[0]),be)if(N>=0&&N<=S.width-H&&W>=0&&W<=S.height-k){let ze=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);let Xe=S.textures[pe],et=Xe.format,Ae=Xe.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let it=lh(Xe);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(N,W,H,k,Z.convert(et),Z.convert(Ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bp(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_t),U.deleteSync(ut),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let H=Math.pow(2,-W),k=Math.floor(S.image.width*H),se=Math.floor(S.image.height*H),fe=N!==null?N.x:0,pe=N!==null?N.y:0;Ge.setTexture2D(S,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,fe,pe,k,se),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,H=null,k=0,se=0){let fe,pe,be,ze,Xe,et,Ae,it,_t,ut=S.isCompressedTexture?S.mipmaps[se]:S.image;if(W!==null)fe=W.max.x-W.min.x,pe=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,Xe=W.min.y,et=W.isBox3?W.min.z:0;else{let tt=Math.pow(2,-k);fe=Math.floor(S.width*tt),pe=Math.floor(S.height*tt),S.isDataArrayTexture?be=ut.depth:S.isData3DTexture?be=Math.floor(ut.depth*tt):be=1,ze=0,Xe=0,et=0}H!==null?(Ae=H.x,it=H.y,_t=H.z):(Ae=0,it=0,_t=0);let dt=Z.convert(N.format),xt=Z.convert(N.type),Le;N.isData3DTexture?(Ge.setTexture3D(N,0),Le=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Le=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Le=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Ft=ue.getParameter(U.UNPACK_ROW_LENGTH),oi=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),li=ue.getParameter(U.UNPACK_SKIP_PIXELS),Lt=ue.getParameter(U.UNPACK_SKIP_ROWS),Qa=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,et);let Yr=S.isDataArrayTexture||S.isData3DTexture,hi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let tt=Oe.get(S),At=Oe.get(N),sr=Oe.get(tt.__renderTarget),ct=Oe.get(At.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,sr.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Pt=0;Pt<be;Pt++)Yr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,k,et+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(N).__webglTexture,se,_t+Pt)),U.blitFramebuffer(ze,Xe,ze+fe,Xe+pe,Ae,it,Ae+fe,it+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||Oe.has(S)){let tt=Oe.get(S),At=Oe.get(N);ue.bindFramebuffer(U.READ_FRAMEBUFFER,D),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let sr=0;sr<be;sr++)Yr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.__webglTexture,k,et+sr):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tt.__webglTexture,k),hi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,se,_t+sr):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,se),k!==0?U.blitFramebuffer(ze,Xe,ze+fe,Xe+pe,Ae,it,Ae+fe,it+pe,U.COLOR_BUFFER_BIT,U.NEAREST):hi?U.copyTexSubImage3D(Le,se,Ae,it,_t+sr,ze,Xe,fe,pe):U.copyTexSubImage2D(Le,se,Ae,it,ze,Xe,fe,pe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Le,se,Ae,it,_t,fe,pe,be,dt,xt,ut.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,se,Ae,it,_t,ut.width,ut.height,be,dt,ut.data):U.texSubImage3D(Le,se,Ae,it,_t,fe,pe,be,dt,xt,ut):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,Ae,it,fe,pe,dt,xt,ut.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,Ae,it,ut.width,ut.height,dt,ut.data):U.texSubImage2D(U.TEXTURE_2D,se,Ae,it,fe,pe,dt,xt,ut);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oi),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,li),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Qa),se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Le),ue.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){z=0,Y=0,G=null,ue.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function Qc(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=o;let h=0;for(let u=0;u<e.length;++u){let d=e[u],c=0,p=0;if(r!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(d.attributes[f]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==e[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.morphAttributes[f]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(r)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,u),h+=f}}if(r){let u=0,d=[];for(let c=0;c<e.length;++c){let p=e[c].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+u);u+=e[c].attributes.position.count}l.setIndex(d)}for(let u in n){let d=Ru(n[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<d;++c){let p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][c]);let f=Ru(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(f)}}}return l}function Ru(e){let t,r,i,a=-1,n=0;for(let h=0;h<e.length;++h){let u=e[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=u.itemSize),r!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?$t:u.gpuType;if(a===-1&&(a=d),a!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=u.count*r}let s=new t(n),o=new kr(s,r,i),l=0;for(let h=0;h<e.length;++h){let u=e[h];if(u.isInterleavedBufferAttribute){let d=l/r;for(let c=0,p=u.count;c<p;c++)for(let f=0;f<r;f++){let _=u.getComponent(c,f);o.setComponent(c+d,f,_)}}else s.set(u.array,l);l+=u.count*r}return a!==void 0&&(o.gpuType=a),o}var wx=new Float64Array(1),HM=new Int32Array(wx.buffer);var Sa=new I;function tr(e,t,r,i,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Sa.copy(t),Sa[i]=0,Sa.normalize();let h=.5*s/(s+o),u=1-Sa.angleTo(e)/l;return Math.sign(Sa[r])===1?u*h:o/(s+o)+h+h*(1-u)}var WM=class ed extends ii{constructor(t=1,r=1,i=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,r/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:i,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,h=new I,u=new I(t,r,i).divideScalar(2).subScalar(n),d=this.attributes.position.array,c=this.attributes.normal.array,p=this.attributes.uv.array,f=d.length/6,_=new I,g=.5/s;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),d[m+0]=u.x*Math.sign(l.x)+h.x*n,d[m+1]=u.y*Math.sign(l.y)+h.y*n,d[m+2]=u.z*Math.sign(l.z)+h.z*n,c[m+0]=h.x,c[m+1]=h.y,c[m+2]=h.z,Math.floor(m/f)){case 0:_.set(1,0,0),p[x+0]=tr(_,h,"z","y",n,i),p[x+1]=1-tr(_,h,"y","z",n,r);break;case 1:_.set(-1,0,0),p[x+0]=1-tr(_,h,"z","y",n,i),p[x+1]=1-tr(_,h,"y","z",n,r);break;case 2:_.set(0,1,0),p[x+0]=1-tr(_,h,"x","z",n,t),p[x+1]=tr(_,h,"z","x",n,i);break;case 3:_.set(0,-1,0),p[x+0]=1-tr(_,h,"x","z",n,t),p[x+1]=1-tr(_,h,"z","x",n,i);break;case 4:_.set(0,0,1),p[x+0]=1-tr(_,h,"x","y",n,t),p[x+1]=1-tr(_,h,"y","x",n,r);break;case 5:_.set(0,0,-1),p[x+0]=tr(_,h,"x","y",n,t),p[x+1]=1-tr(_,h,"y","x",n,r);break}}static fromJSON(t){return new ed(t.width,t.height,t.depth,t.segments,t.radius)}};var fl=[18,40],Ax=[22,34],Rx=[35,65],Cx=1800,Hr=[],Gr=0;function Lx(e){let t=[];if(e===null)return t;let r=Math.floor(e)%100003+17,i=([a,n])=>(r=r*16807%2147483647,a*10+r%((n-a)*10+1));i(fl),i(fl);for(let a=i(fl);a<Cx*10;){let n=a+i(Ax);t.push([a,n]),a=n+i(Rx)}return t}var zy=e=>{Hr=Lx(e),Gr=0},By=()=>Hr;function td(e){if(!Hr.length)return!1;for(;Gr>0&&e<Hr[Gr][0];)Gr--;for(;Gr<Hr.length-1&&e>=Hr[Gr+1][0];)Gr++;return e>=Hr[Gr][0]&&e<Hr[Gr][1]}var rd={kGrid:{value:[0,0,46,1]}},id="uniform vec4 kGrid; float mains(vec2 p){ return max(kGrid.w, 1. - smoothstep(kGrid.z - 8., kGrid.z, distance(p, kGrid.xy))); }";function ky(e){let t=e*10,r=Hr.find(([n,s])=>t>=n&&t<s+9);if(!r)return 1;let i=(t-r[0])/10,a=(t-r[1])/10;return a>=0?a<.12?.7:a<.3?.1:Math.min(1,.45+a*.7):i<.09?.25:i<.24?.85:i<.33?.15:i<.5?.55:Math.max(0,.3-(i-.5)*1.2)}var bd={};tp(bd,{BANK:()=>ja,BASE:()=>wi,BAY:()=>Wr,BEG:()=>Rl,BOXES:()=>Ol,CLOSE:()=>us,CURB:()=>Tl,DOCK:()=>Ei,EDGES:()=>Xt,FACES:()=>qa,FIN:()=>mt,FRONT:()=>zl,GOAL:()=>xl,HALF:()=>Wa,HOLES:()=>Fl,HOUSES:()=>Sl,LANDS:()=>fd,LIFT:()=>Ll,LIGHTS:()=>ls,LOTS:()=>Xr,NODES:()=>pt,POINTS:()=>Ya,SEA_Z:()=>Ti,STUB:()=>cd,TOTAL:()=>Ri,TOWERS:()=>Bl,WALL:()=>Xa,YARDS:()=>ha,ahead:()=>Ul,arrived:()=>Dl,dirOf:()=>Rr,distance:()=>qx,dry:()=>gd,find:()=>Ar,gap:()=>Sd,headOf:()=>hs,height:()=>Gx,inYard:()=>cs,inside:()=>md,junction:()=>Ox,lightAt:()=>jx,outline:()=>Fx,outs:()=>pd,parking:()=>ps,pointAt:()=>Qt,rise:()=>os,route:()=>Pl,routeTo:()=>Nl,setBay:()=>ds,setRoute:()=>ms,signal:()=>Xx,spawnAt:()=>Il,still:()=>fs,tail:()=>dd,turnOf:()=>la,yardGap:()=>zx,yardPoint:()=>Ci});var ad=["Западный въезд","Восточная окраина","Порт","Набережная","Парк","Северный проспект","Канал","Центр","Заканалье","Восточный квартал"],Px=[[0,1,2057],[0,2,1569],[0,8,1251],[0,9,1851],[1,0,2057],[1,3,1555],[1,4,1868],[1,5,1323],[1,6,1104],[1,7,1412],[2,0,1569],[2,4,1853],[2,5,1697],[2,7,1116],[3,1,1555],[3,9,1261],[4,2,1853],[4,8,1117],[4,9,1718],[5,1,1323],[5,2,1697],[5,9,1562],[6,1,1104],[7,1,1412],[7,2,1116],[7,9,1261],[8,0,1251],[8,4,1117],[9,0,1851],[9,3,1261],[9,4,1718],[9,5,1562],[9,7,1261]],Ha=Px.map(([e,t,r])=>({id:`${e}-${t}`,from:e,to:t,len:r})),Gy=e=>Ha.find(t=>t.id===e)||null,Hy=e=>`${ad[e.from]} → ${ad[e.to]}`,nd=e=>Math.round((26e3+e*46.7)/1e3)*1e3;function Wy(e=null,t=Math.random){let r=Ha.filter(i=>i.id!==e);return r[Math.floor(t()*r.length)].id}var Wa=8.5,Xa=14.5,wi=2,Tl=6,Ot=[0,140,290,450,610,770,980,1130,1280,1430,1580],ar=[0,-140,-280,-420,-560],_l=5,pt=[],ml=new Map;function sd(e,t){let r=`${e},${t}`;return ml.has(r)||(ml.set(r,pt.length),pt.push({id:pt.length,x:e,z:t,out:[]})),ml.get(r)}var Xt=[],Ix={road:[Wa,Xa],coast:[Wa,Xa],bridge:[Wa,Xa],stub:[Wa,Xa],alley:[4.6,6.4],path:[5,9]};function Wt(e,t,r="road",i={}){let a=sd(...e),n=sd(...t),s=t[0]-e[0],o=t[1]-e[1],l=Math.sqrt(s*s+o*o),[h,u]=Ix[r];Xt.push({id:Xt.length,a,b:n,len:l,tx:s/l,tz:o/l,kind:r,half:h,wall:u,traffic:!["stub","alley","path"].includes(r),rise:0,trim:[0,0],...i})}var Ux=new Set(["140,-280","1430,-140","610,-420"]),Dx=new Set(["1130,-420"]),gl={"610,0":-70,"770,0":-70,"1130,-140":-210,"1280,-140":-210};for(let e=0;e<Ot.length;e++)for(let t=0;t<ar.length-1;t++){let r=`${Ot[e]},${ar[t]}`;Ux.has(r)||(r in gl?(Wt([Ot[e],ar[t]],[Ot[e],gl[r]]),Wt([Ot[e],gl[r]],[Ot[e],ar[t+1]])):Wt([Ot[e],ar[t]],[Ot[e],ar[t+1]]))}for(let e=0;e<ar.length;e++)for(let t=0;t<Ot.length-1;t++){if(t===_l){e%2===0&&Wt([Ot[t],ar[e]],[Ot[t+1],ar[e]],"bridge",{rise:[9,0,6,0,7][e]});continue}Dx.has(`${Ot[t]},${ar[e]}`)||Wt([Ot[t],ar[e]],[Ot[t+1],ar[e]],e?"road":"coast")}Wt([290,-140],[450,-280]);Wt([450,-280],[610,-420]);Wt([980,-280],[1130,-420]);Wt([1130,-420],[1280,-560]);Wt([140,-280],[290,-420],"path");Wt([610,-70],[770,-70],"alley");Wt([1130,-210],[1280,-210],"alley");Wt([-190,0],[0,0],"stub",{start:!0});Wt([1580,-560],[1730,-560],"stub",{finish:!0});Xt.forEach(e=>{pt[e.a].out.push({e,dir:1}),pt[e.b].out.push({e,dir:-1})});var cd=Xt.find(e=>e.start),xl=Xt.find(e=>e.finish),ns={x:1692,z:-560},Rr=e=>[e.e.tx*e.dir,e.e.tz*e.dir],dd=e=>pt[e.dir>0?e.e.a:e.e.b],hs=e=>pt[e.dir>0?e.e.b:e.e.a],ss=e=>({e:e.e,dir:-e.dir}),la=(e,t)=>{let[r,i]=Rr(e),[a,n]=Rr(t);return Math.atan2(r*n-i*a,r*a+i*n)};function pd(e){return hs(e).out.filter(t=>t.e!==e.e)}function El(e){let t=pd(e);return t.length?t.reduce((r,i)=>la(e,i)>la(e,r)?i:r):ss(e)}var Ai=e=>e.e.id*2+(e.dir>0?0:1);function os(e,t){if(!e.rise)return 0;let r=(t-24)/(e.len-48);return r<=0||r>=1?0:e.rise*(1-Math.cos(r*Math.PI*2))/2}var Qt=(e,t,r=0)=>{let i=pt[e.a];return{x:i.x+e.tx*t-e.tz*r,y:wi+os(e,t),z:i.z+e.tz*t+e.tx*r}},as=7;function wl(e,t,r,i,a){let n=hs(e),[s,o]=Rr(e),[l,h]=Rr(t),u=[-o,s],d=[-h,l],c=[],p=(x,T)=>c.push({x:n.x+x,z:n.z+T});if(e.e===t.e){for(let x=0;x<as;x++){let T=Math.PI*x/(as-1);p(u[0]*Math.cos(T)*r+s*Math.sin(T)*r,u[1]*Math.cos(T)*r+o*Math.sin(T)*r)}return c}let f=la(e,t),_=Math.sin(f);if(Math.abs(f)<.05)return p(u[0]*r,u[1]*r),p(d[0]*i,d[1]*i),c;let g=(x,T)=>[(x*d[1]-T*u[1])/_,(T*u[0]-x*d[0])/_];if(f<0)return p(...g(r,i)),c;let m=g(r+a,i+a);for(let x=0;x<as;x++){let T=-Math.PI/2*0+f*x/(as-1),M=Math.cos(T),A=Math.sin(T);p(m[0]-a*(u[0]*M-u[1]*A),m[1]-a*(u[0]*A+u[1]*M))}return c}var Al=(e,t)=>{let r=la(e,t);return Math.min(e.e.half,t.e.half)<6||r>1.9?2.5:Tl};for(let e of Xt)for(let t of[1,-1]){let r={e,dir:t},i=El(r);if(i.e===e)continue;let a=wl(r,i,e.half,i.e.half,Al(r,i)),n=hs(r),[s,o]=Rr(r),[l,h]=Rr(i),u=a[0],d=a.at(-1),c=-((u.x-n.x)*s+(u.z-n.z)*o),p=(d.x-n.x)*l+(d.z-n.z)*h,f=t>0?1:0;e.trim[f]=Math.max(e.trim[f],c);let _=i.dir>0?0:1;i.e.trim[_]=Math.max(i.e.trim[_],p)}function Ox(e){let t=[];if(e.out.length<2)return t;let r=ss(e.out[0]),i=r;do{let a=El(i),[n,s]=Rr(i),[o,l]=Rr(a),h=i.e.trim[i.dir>0?1:0],u=a.e.trim[a.dir>0?0:1];t.push({x:e.x-n*h-s*i.e.half,z:e.z-s*h+n*i.e.half},...wl(i,a,i.e.half,a.e.half,Al(i,a)),{x:e.x+o*u-l*a.e.half,z:e.z+l*u+o*a.e.half}),i=ss(a)}while(Ai(i)!==Ai(r));return t}var qa=[];{let e=new Set;for(let t of Xt)for(let r of[1,-1]){let i={e:t,dir:r};if(e.has(Ai(i)))continue;let a=[],n=0;for(;!e.has(Ai(i));){e.add(Ai(i)),a.push(i);let l=El(i);n+=l.e===i.e?-Math.PI:la(i,l),i=l}let s=a.reduce((l,h)=>{let u=dd(h);return[l[0]+u.x/a.length,l[1]+u.z/a.length]},[0,0]),o=n<0?"outer":s[0]>Ot[_l]&&s[0]<Ot[_l+1]?"canal":a.some(l=>l.e.kind==="path")?"park":"block";qa.push({id:qa.length,edges:a,kind:o,cx:s[0],cz:s[1]})}}function Fx(e,t,r=null){let i=[],a=e.edges;return a.forEach((n,s)=>{let o=a[(s+1)%a.length],l=n.e;if(l.rise)for(let h=1;h<24;h++){let u=l.len*h/24,d=n.dir>0?u:l.len-u;if(d<l.trim[0]||d>l.len-l.trim[1])continue;let c=Qt(l,d,t(l)*n.dir);i.push({...c,e:l,lat:t(l),s:d})}for(let h of wl(n,o,t(l),t(o.e),r===null?Al(n,o):typeof r=="function"?r(n,o):r))i.push({...h,y:wi,e:l,lat:t(l),s:0})}),i}var Ti=18.9,ja=[788.9,961.1],Ei={x0:1e3,x1:1760,z:118},fd=[[[-420,Ti],[ja[0],Ti],[ja[0],-1100],[-420,-1100]],[[ja[1],Ti],[Ei.x0,Ti],[Ei.x0,Ei.z],[Ei.x1,Ei.z],[Ei.x1,Ti],[2050,Ti],[2050,-1100],[ja[1],-1100]]];function md(e,t,r){let i=!1;for(let a=0,n=e.length-1;a<e.length;n=a++){let[s,o]=e[a],[l,h]=e[n];o>r!=h>r&&t<(l-s)*(r-o)/(h-o)+s&&(i=!i)}return i}var gd=(e,t)=>fd.some(r=>md(r,e,t));function Ml(e,t,r){let i=pt[e.a],a=t-i.x,n=r-i.z,s=Math.max(0,Math.min(e.len,a*e.tx+n*e.tz)),o=a-e.tx*s,l=n-e.tz*s,h=Math.sqrt(o*o+l*l);return{e,t:s,d:h,ox:o,oz:l,lat:-o*e.tz+l*e.tx}}var mt=null,Rl=null,Ri=0,us=0,pr=[];function Cl(e){let t=pt.map(()=>1/0);t[e.e.a]=e.t,t[e.e.b]=e.e.len-e.t;let r=new Set(pt.map(i=>i.id));for(;r.size;){let i=-1;for(let a of r)(i<0||t[a]<t[i])&&(i=a);r.delete(i);for(let{e:a}of pt[i].out){let n=a.a===i?a.b:a.a;t[n]=Math.min(t[n],t[i]+a.len)}}return t}var vd=(e,t)=>e===mt.e?Math.abs(mt.t-t):Math.min(pr[e.a]+t,pr[e.b]+e.len-t);function Ar(e,t){let r=null,i=null,a=null,n=1e9,s=1e9,o=1e9;for(let c of Xt){let p=pt[c.a],f=pt[c.b];if(e<Math.min(p.x,f.x)-40||e>Math.max(p.x,f.x)+40||t<Math.min(p.z,f.z)-40||t>Math.max(p.z,f.z)+40)continue;let _=Ml(c,e,t),g=_.d-c.half;g<n?(i=r,s=n,r=_,n=g):g<s&&(i=_,s=g),_.d-c.wall<o&&(o=_.d-c.wall,a=_)}if(!r)for(let c of Xt){let p=Ml(c,e,t);p.d-c.wall<o&&(o=p.d-c.wall,a=r=p,n=p.d-c.half)}let l=n>0;if(l&&i&&i.d>0){let c=Math.min(r.e.half,i.e.half)<6?2.5:Tl,p=Math.abs((r.ox*i.ox+r.oz*i.oz)/(r.d*i.d));n<c&&s<c&&p<.35&&(c-n)**2+(c-s)**2>c*c&&(l=!1)}let h=a.d||1,u={s:Ri-vd(r.e,r.t),e:r.e,t:r.t,lat:r.lat,y:wi+os(r.e,r.t),bed:wi+os(r.e,r.t),tx:r.e.tx,tz:r.e.tz,off:l,over:o,nx:a.ox/h,nz:a.oz/h,yard:null,ice:!1},d=_d(e,t);return d&&(d.over<=0&&(u.off=!1,u.y=wi+Ll*xd((d.v-d.y.ramp)/1.1,0,1),d.y.id===mt.id&&(u.s=Ri+Math.max(0,d.v-d.y.ramp))),d.over<o&&(u.over=d.over,u.nx=d.nx,u.nz=d.nz),(d.over<=0||d.over<o)&&(u.yard=d.y)),u}var Ll=.26,ha=[],Wr={n:6,w:4.73,l:8},oa=Wr.w*Wr.n/2,Ci=(e,t,r)=>({x:e.x+e.oz*t+e.ox*r,y:wi+Ll,z:e.z-e.ox*t+e.oz*r}),cs=(e,t,r)=>({u:(t-e.x)*e.oz-(r-e.z)*e.ox,v:(t-e.x)*e.ox+(r-e.z)*e.oz});function od(e,t,r,i,a,n){let s={id:e,x:t,z:r,ox:i,oz:a,hub:n,yaw:Math.atan2(i,a),half:oa,...n?{ramp:.6,gate:3,from:4,to:27,boxes:[[-8.5,8.5,.6,6],[-oa,oa,4,27]]}:{ramp:7.4,gate:17,from:19.3,to:41,boxes:[[-5.2,5.2,7.4,21],[-oa,oa,19.3,41]]}};return s.bays=Array.from({length:Wr.n},(o,l)=>{let h=(l-(Wr.n-1)/2)*Wr.w,u=s.to+.5-Wr.l/2;return{u:h,v:u,yaw:s.yaw,...Ci(s,h,u)}}),ha[e]=s,s}function _d(e,t){for(let r of ha){if(Math.abs(e-r.x)+Math.abs(t-r.z)>90)continue;let{u:i,v:a}=cs(r,e,t),n=null;for(let[s,o,l,h]of r.boxes){let u=i<s?i-s:i>o?i-o:0,d=a<l?a-l:a>h?a-h:0,c=Math.sqrt(u*u+d*d),p=c||-Math.min(i-s,o-i,a-l,h-a);(!n||p<n.over)&&(n={y:r,u:i,v:a,over:p,du:c?u/c:0,dv:c?d/c:1})}return n.nx=r.oz*n.du+r.ox*n.dv,n.nz=-r.ox*n.du+r.oz*n.dv,n}return null}var zx=(e,t,r=0)=>{let i=_d(e,t);return!!i&&i.over<r},ld=[2,3,1,4,0,5];function ds(e=0){mt.bay=ha[mt.id].bays[ld[e%ld.length]]}var Bx=5.3,kx=2.2;function ps(e){let t=mt.bay,r=ha[mt.id],i=cs(r,e.x,e.z),a=i.u-t.u,n=i.v-t.v,s=e.yaw-r.yaw,o=Math.sin(s),l=Math.cos(s),h=0;for(let u of[-1,1])for(let d of[-1,1]){let c=u*kx/2,p=d*Bx/2;Math.abs(a+l*c+o*p)<Wr.w/2+.05&&Math.abs(n-o*c+l*p)<Wr.l/2+.1&&h++}return{in:h===4&&!e.over,k:h/4,d:Math.hypot(a,n),yard:i.v>r.ramp&&i.v<r.to+4&&Math.abs(i.u)<r.half+2}}var Vx=.7,fs=e=>Math.hypot(e.vx,e.vz)<Vx&&!(e.air>0),Gx=(e,t)=>Ar(e,t).y;function Pl(e,t){let r=Ar(e,t),i=ha[mt.id],{bay:a}=mt,n=cs(i,e,t),s=Ci(i,a.u,a.v-8.5),o=Ci(i,0,i.gate),l=[a.x,a.z];if(r.yard===i&&n.v>i.ramp&&n.v<=i.gate-.5)return[[e,t],[o.x,o.z],[s.x,s.z],l];if(r.yard===i&&n.v>i.gate-.5)return n.v<a.v-9?[[e,t],[s.x,s.z],l]:[[e,t],l];let h=[...i.hub&&r.e===mt.e&&r.t>mt.t?[]:[[mt.x,mt.z]],[o.x,o.z],[s.x,s.z],l],u=Qt(r.e,r.t),d=[[u.x,u.z]];if(r.e===mt.e)return[...d,...h];let c=pr[r.e.a]+r.t<pr[r.e.b]+r.e.len-r.t?r.e.a:r.e.b,p=f=>f===mt.e.a&&Math.abs(pr[f]-mt.t)<.01||f===mt.e.b&&Math.abs(pr[f]-mt.e.len+mt.t)<.01;for(let f=0;f<60&&(d.push([pt[c].x,pt[c].z]),!p(c));f++){let _=c;for(let{e:g}of pt[c].out){let m=g.a===c?g.b:g.a;Math.abs(pr[m]+g.len-pr[c])<.01&&(_=m)}if(_===c)break;c=_}return[...d,...h]}var hd=new WeakMap;function Nl(e,t,r){let i=Ar(e,t),a=Ar(r.x,r.z),n=[r.x,r.z];if(i.yard&&i.yard===a.yard)return[[e,t],n];let s=m=>{let x=Ci(m,0,m.gate),T=Ar(m.x,m.z),M=Qt(T.e,T.t);return{s:T,way:[[x.x,x.z],[M.x,M.z]]}},o=i.yard?s(i.yard):null,l=a.yard?s(a.yard):null,h=o?.s||i,u=l?.s||a,d=Qt(h.e,h.t),c=o?[[e,t],...o.way]:[[d.x,d.z]],p=[...l?[...l.way].reverse():[],n];if(h.e===u.e)return[...o||l?c:[[e,t]],...p];let f=hd.get(r);f||hd.set(r,f=Cl(u));let _=f[h.e.a]+h.t<f[h.e.b]+h.e.len-h.t?h.e.a:h.e.b,g=m=>m===u.e.a&&Math.abs(f[m]-u.t)<.01||m===u.e.b&&Math.abs(f[m]-u.e.len+u.t)<.01;for(let m=0;m<60&&(c.push([pt[_].x,pt[_].z]),!g(_));m++){let x=_;for(let{e:T}of pt[_].out){let M=T.a===_?T.b:T.a;Math.abs(f[M]+T.len-f[_])<.01&&(x=M)}if(x===_)break;_=x}return[...c,...p]}var xd=(e,t,r)=>Math.max(t,Math.min(r,e));function Il(e){let{e:t,t:r,dir:i}=Rl,a=[2.4,6.2][e%2],n=Qt(t,r-(8+Math.floor(e/2)*9)*i,a*i);return{...n,yaw:Math.atan2(t.tx*i,t.tz*i),s:Ar(n.x,n.z).s,lat:a}}function Ul(e,t,r=null){let i=Math.sin(e.yaw),a=Math.cos(e.yaw),n=Ar(e.x+i*t,e.z+a*t);if(r===null&&n.yard&&n.over<-1)return{x:e.x+i*t,y:n.y,z:e.z+a*t,yaw:e.yaw,s:n.s,lat:n.lat};let s=n.e,o=s.tx*i+s.tz*a>=0?1:-1;return{...Qt(s,n.t,r===null?xd(n.lat,2.5-s.half,s.half-2.5):r*o),yaw:Math.atan2(s.tx*o,s.tz*o),s:n.s,lat:n.lat*o}}var Dl=e=>ps(e).in&&fs(e),ud=70,Hx=20,yl=100,ls=[];for(let e of pt){let t=e.out.filter(i=>i.e.traffic).map(ss);if(e.lit=t.length>2,!e.lit)continue;let r=[];for(let i of t){let a=(Math.atan2(i.e.tz,i.e.tx)%Math.PI+Math.PI)%Math.PI,n=r.findIndex(s=>Math.abs(Math.sin(a-s))<.4);n<0&&(n=r.length,r.push(a)),ls.push({id:ls.length,n:e,h:i,group:n})}e.groups=r.length,e.shift=Math.round((e.x*.62-e.z*.41)/1)%(yl*r.length)}var Wx=new Map(ls.map(e=>[Ai(e.h),e]));function Xx(e,t){if(td(t))return 3;let r=yl*e.n.groups,i=((t-e.n.shift)%r+r)%r-e.group*yl;return i<0||i>=ud+Hx?2:i<ud?0:1}var jx=e=>Wx.get(Ai(e))||null,Md=Xt.filter(e=>e.traffic&&e.len>100),Ol=[...Md.filter((e,t)=>t%3===0||e.rise),...Xt.filter(e=>["alley","path"].includes(e.kind))].flatMap(e=>(e.half>6?[-4.2,0,4.2]:[0]).map(t=>({...Qt(e,e.len/2,t),e,lat:t}))).map((e,t)=>({id:t,...e})),Fl=Md.filter(e=>!e.rise).flatMap((e,t)=>[.3,.7].slice(t%2,2).map((r,i)=>({r:1.25+t%3*.2,lat:[4.3,-4.3,.6,-6.4,6.2][(t*2+i)%5],e,t:e.len*r}))).map(e=>({...e,...Qt(e.e,e.t,e.lat),yaw:Math.atan2(e.e.tx,e.e.tz)})),vl=71,nr=()=>(vl=vl*16807%2147483647,vl/2147483647),zl=21.5,Sl=[{w:26,h:16,d:15},{w:32,h:20,d:15},{w:22,h:24,d:15},{w:36,h:12,d:15},{w:24,h:28,d:16},{w:30,h:34,d:17}],Bl=[{w:24,h:54,d:20},{w:34,h:38,d:18},{w:18,h:76,d:18}],bl=(e,t=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>{let a=Math.sin(e.yaw),n=Math.cos(e.yaw),s=r*(e.w/2+t),o=i*(e.d/2+t);return[e.x+n*s+a*o,e.z-a*s+n*o]});function yd(e,t,r=1){if(Math.hypot(e.x-t.x,e.z-t.z)>(Math.hypot(e.w,e.d)+Math.hypot(t.w,t.d))/2+r)return!1;let i=bl(e,r),a=bl(t);for(let n of[e,t])for(let[s,o]of[[Math.cos(n.yaw),-Math.sin(n.yaw)],[Math.sin(n.yaw),Math.cos(n.yaw)]]){let l=i.map(u=>u[0]*s+u[1]*o),h=a.map(u=>u[0]*s+u[1]*o);if(Math.max(...l)<Math.min(...h)||Math.max(...h)<Math.min(...l))return!1}return!0}function Sd(e,t){let r=1e9;for(let i of Xt){let a=Ml(i,e,t);r=Math.min(r,a.d-i.wall)}return r}var Xr=[],kl=(e,t)=>{let r=bl(e);return[...r,...r.map((i,a)=>[(i[0]+r[(a+1)%4][0])/2,(i[1]+r[(a+1)%4][1])/2])].every(([i,a])=>gd(i,a)&&Sd(i,a)>t)&&!(Math.abs(e.z-ns.z)<40&&e.x>1640)&&!Xr.some(i=>yd(i,e))};for(let e of qa)if(e.kind!=="park")for(let t of e.edges){let r=t.e;if(r.rise||r.kind==="path"||r.kind==="coast"&&e.kind==="outer")continue;let i=r.kind==="alley";if(i&&e.kind!=="block")continue;let a=16,n=0;for(;a<r.len-14;){let s=Math.floor(nr()*Sl.length),o=Sl[s],l=i?r.wall+1.2:zl,h=a+o.w/2,u=Qt(r,t.dir>0?h:r.len-h,t.dir*(l+o.d/2)),[d,c]=Rr(t),p={x:u.x,z:u.z,yaw:Math.atan2(c,-d),w:o.w,h:o.h,d:o.d,kind:s,tower:!1,face:e.id,street:!i};h+o.w/2<r.len-14&&kl(p,i?.6:5.6)?(Xr.push(p),a+=o.w+2+nr()*4,n=0):++n>7&&(a+=5,n=0)}}for(let e of qa)if(e.kind==="block")for(let t=0;t<24;t++){let r=Math.floor(nr()*3),i=Bl[r],a={x:e.cx+(nr()-.5)*60,z:e.cz+(nr()-.5)*50,yaw:Math.floor(nr()*2)*Math.PI/2,w:i.w,h:i.h,d:i.d,kind:r,tower:!0,face:e.id};kl(a,12)&&Xr.push(a)}for(let e=0;e<420;e++){let t=Math.floor(nr()*3),r=Bl[t],i={x:-330+nr()*2300,z:-600-nr()*300,yaw:0,w:r.w+14,h:r.h,d:r.d+14,kind:t,tower:!0,far:!0};e%5===0&&(i.x=e%2?-60-nr()*250:1640+nr()*300,i.z=-40-nr()*520),kl(i,24)&&Xr.push({...i,w:r.w,d:r.d})}var ai=(e,t,r,i,a)=>({e:Xt.find(s=>{let o=pt[s.a],l=pt[s.b];return o.x===e&&o.z===t&&l.x===r&&l.z===i}),side:a}),Ya=[{e:cd,side:-1,t:128},{e:xl,side:0,t:ns.x-pt[xl.a].x},ai(1430,0,1580,0,-1),ai(450,0,610,0,-1),ai(0,-280,0,-420,-1),ai(290,-560,450,-560,1),ai(770,-140,770,-280,-1),ai(450,-140,610,-140,1),ai(980,-140,980,-280,1),ai(1580,-140,1580,-280,1)].map((e,t)=>{let r=e.t??e.e.len/2,i=r,a=null;if(e.side){let n=pt[e.e.a];if(e.t===void 0){let d=Qt(e.e,r,e.side*(zl+7.5)),c=Xr.filter(p=>p.street&&Math.hypot(p.x-d.x,p.z-d.z)<40).sort((p,f)=>Math.hypot(p.x-d.x,p.z-d.z)-Math.hypot(f.x-d.x,f.z-d.z))[0];c&&(i=(c.x-n.x)*e.e.tx+(c.z-n.z)*e.e.tz),i=Math.max(46,Math.min(e.e.len-46,i))}let s=Qt(e.e,i),o=od(t,s.x,s.z,-e.e.tz*e.side,e.e.tx*e.side,!1),l=Ci(o,0,36.5),h={x:l.x,z:l.z,w:oa*2+5,d:39,yaw:o.yaw};for(let d=Xr.length-1;d>=0;d--)yd(Xr[d],h,0)&&Xr.splice(d,1);let u=Ci(o,0,o.to+8.5);a={x:u.x,z:u.z,t:i,yaw:o.yaw+Math.PI}}else od(t,ns.x+22,ns.z,1,0,!0);return{id:t,e:e.e,t:i,side:e.side,site:a,...Qt(e.e,i)}}),qx=(e,t)=>{let r=Cl(Ya[t]),{e:i,t:a}=Ya[e];return Math.min(r[i.a]+a,r[i.b]+i.len-a)};function ms(e){let t=Ha.find(a=>a.id===e)||Ha[0],[r,i]=[Ya[t.from],Ya[t.to]];return mt={...i},pr=Cl(mt),Rl={...r,dir:pr[r.e.b]+r.e.len-r.t<pr[r.e.a]+r.t?1:-1},ds(0),Ri=vd(r.e,r.t),us=nd(Ri),t}ms("0-1");var Cr={get CLOSE(){return us},get FINISH(){return Ri},get goal(){return mt.bay},setRoute:ms,BOXES:Ol,HOLES:Fl,spawnAt:Il,find:Ar,ahead:Ul,arrived:Dl,parking:ps,still:fs,setBay:ds,route:e=>e.drop?Nl(e.x,e.z,e.drop):Pl(e.x,e.z)};function Yy(e,t,r,i=null){let a=Math.sin(r)*2,n=Math.cos(r)*2;return-Math.atan2(Cr.find(e+a,t+n,i).y-Cr.find(e-a,t-n,i).y,4)}var Yx=()=>[0,0,0,0];function Zy(e,t,r,i,a){if(!(a>3.5))return-1;let n=r*Math.sin(t)+i*Math.cos(t),s=-r*Math.cos(t)+i*Math.sin(t),o=Math.abs(n)>Math.abs(s)*.8?n>0?0:1:s<0?2:3;return e[o]=Math.min(3,e[o]+(a>15?2:1)),o}var Jx={power:1,top:1,brake:1,grip:1,steer:1,tail:0,pull:0};function Ed(e,t=1,r=!1){let[i,a,n,s]=e,o=i+a+n+s;if(!o&&!r)return Jx;let l=t,[h,u]=r?[.68,.78]:[1,1];return{power:(1-(i*.11+o*.012)*l)*h,top:(1-(i*.055+o*.009)*l)*u,brake:1-(a*.07+i*.03)*l,grip:1-o*.018*l,steer:1-(n+s)*.07*l,tail:a*.025*l,pull:(s-n)*.009*l}}var Zx=10,wd=30,Td=25,Kx=(e,t)=>e>4.5?Math.min(45,(e-4)*2)*t:0,Ad=()=>({dmg:Yx(),hp:100,dead:0,limp:!1,shoved:0});function Ky(e,t,r=1,i=!1){i&&(e.shoved=1.5);let a=Kx(t,r);if(!a||e.dead)return"";let n=e.hp;return e.hp=Math.max(e.shoved?Math.min(n,5):0,n-a),e.hp>0?n>Td&&e.hp<=Td?"weak":"":(e.dead=Zx,e.dmg[0]=3,e.boost=e.coffee=0,"dead")}var $y=e=>e.reduce((t,r,i)=>t|r<<i*2,0),Qy=e=>[0,1,2,3].map(t=>e>>t*2&3),eS=e=>{let t=e[2]>e[3];return[e[0]>2||e[0]>1&&t,e[0]>2||e[0]>1&&!t]},tS=e=>e[0]===3||e[0]+e[1]+e[2]+e[3]>=7;var jt={k:0,wet:0,glass:0,on:!1},Vl=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)};function aS(e,t){let r=Math.floor(e)%100003,i=Math.floor(Vl(r)*4)%4;if(!i)return null;let a=Math.max(30,t/1e3*.65),n=Vl(r+1),s=i===1?0:a*(i===2?.3+n*.2:.65+n*.15);return{from:s,to:s+(i===3?a*4:a*(.4+Vl(r+2)*.25)),kind:i}}var Rd=(e,t,r)=>{let i=Math.max(0,Math.min(1,(r-e)/(t-e)));return i*i*(3-2*i)},$x=(e,t)=>e?Rd(e.from,e.from+6,t)*(1-Rd(e.to-8,e.to,t)):0;function nS(e,t,r){let i=jt.k=$x(e,t),a=(n,s,o,l)=>{jt[n]+=(s-jt[n])*(1-Math.exp(-r/(s>jt[n]?o:l))),jt[n]<.004&&!s&&(jt[n]=0)};a("wet",i,qt?16:6,qt?45:22),a("glass",qt?0:i,2,4),jt.on=i>.01||jt.glass>.01}var sS=()=>{jt.k=jt.wet=jt.glass=0,jt.on=!1};var Hl={on:qt,get fresh(){return jt.wet}},Cd=.8,Qx=.5,eM=.09,Nd=e=>Math.max(0,Math.min(1,e)),Gl=(e,t,r)=>{let i=Nd((r-e)/(t-e));return i*i*(3-2*i)},Ld=(e,t)=>Math.sin(e*1.7+Math.sin(t*1.3)*2)*Math.sin(t*1.9+Math.sin(e*.9)*1.7);function Pd(e,t,r,i,a=Hl.fresh){let n=Math.abs(e),s=t?1:0,o=Ld(r*.35,i*.35)*.5+Ld(r*1.3,i*1.3)*.25,l=t?3.7:7,h=Math.max(Math.exp(-(((Math.abs(n-4.1)-1.05)/.52)**2)),s*Math.exp(-(((n-1.1)/.6)**2))),u=Gl(l,l+1.1,n+o*.7),d=(1-Gl(.1,.55,n+o*.3))*.55*(1-s),c=a*(.86-.6*h)*Gl(-.9,.4,o+a*1.1);return Nd(Math.max(u,d*.6,c))}function Id(e){if(!Hl.on)return 1;if(e.off)return .8;let t=e.small,r=Pd(e.lat-1,t,e.x,e.z),i=Pd(e.lat+1,t,e.x,e.z);return Cd+(Qx-Cd)*(r+i)/2-Hl.fresh*eM}var tM=36,rM=48,Wl=24,Ja=1.75,ua=1.05,vs=1.12,Od=1.25,ca=.1,iM=3.2,Ud=1.15,Xl={grip:20,press:.2,spin:1.5,quick:[13,18],aim:7,tip:36,wild:25,tail:.25,bleed:1.6,pull:12.5,stop:24,tough:1,damp:14,trip:1,lock:.42,lag:1/0,dive:.0014},qr={truck:{kg:3600,vmax:34,grip:14.5,press:0,spin:2.8,quick:[7,12],aim:0,tip:17,wild:25,tail:.36,bleed:3.5,pull:9.8,stop:17,tough:.6,damp:20,trip:1.2,lock:.3,lag:5,dive:.0036},cabrio:{...Xl,kg:1600,vmax:39.5,grip:15.5,spin:1.8,quick:[10,15],aim:5.5,wild:24,pull:10,stop:20,tough:1.1},ioniq:{...Xl,kg:2e3,vmax:35.8,grip:19.5,spin:1.65,quick:[12,17],aim:6.5,pull:20,stop:24,tough:.9},carrera:{...Xl,kg:1400,vmax:36.4,grip:25,spin:1.35,quick:[15,20],aim:8,wild:27,pull:13,stop:29,tough:1.15}},Vt=(e,t,r)=>Math.max(t,Math.min(r,e));function fS(e=0,t="truck"){let r=Cr.spawnAt(e);return{x:r.x,y:r.y,z:r.z,yaw:r.yaw,s:r.s,lat:r.lat,off:!1,vx:0,vz:0,vy:0,v:0,slip:0,steer:0,air:0,shake:0,cargo:!0,drop:null,dropT:0,boost:0,halt:0,sticky:0,spin:0,strap:0,coffee:0,item:null,hole:-1,pitch:0,roll:0,rollV:0,w:0,hand:0,loose:0,drift:0,over:!1,rise:0,up:!1,rev:!1,gas:0,pedal:0,dive:0,diveV:0,ev:[],car:t,...Ad()}}var jr=(e,t,r)=>e.ev.push({type:t,...r}),aM=70,nM=25;function gs(e,t){e.cargo&&!e.strap&&(e.shake=Math.max(e.shake,Math.min(aM,e.shake+t)))}function jl(e,t,r="hit",i=0,a=0){if(!(!e.cargo||e.strap||t<=0)){if(t<nM){gs(e,t);return}e.shake+=t,e.shake>=100&&zd(e,r,i,a)}}var Fd=e=>(e-5)*8;function zd(e,t="over",r=0,i=0){if(!e.cargo)return;e.cargo=!1,e.shake=0,e.dropT=1.4,e.boost=0;let a=Math.sin(e.yaw),n=Math.cos(e.yaw),s=Math.hypot(e.vx,e.vz),o=s&&Math.min(s*.45,10)/s,l=e.x+e.vx*o,h=e.z+e.vz*o,u=-n*r+a*i>.2?-1:1,d=null;for(let c of[1.2*u,-1.2*u,.7*u,-.7*u,0,2*u,-2*u]){let p=l+(-a*Math.cos(c)-n*Math.sin(c))*7.5,f=h+(-n*Math.cos(c)+a*Math.sin(c))*7.5,_=Cr.find(p,f,e.s);if(!_.off&&_.over<-1.5&&Math.abs(_.y-e.y)<3){d={x:p,y:_.y,z:f,s:_.s};break}}d||=Cr.ahead(e,-7),e.drop={x:d.x,y:d.y,z:d.z,s:d.s},jr(e,"lose",{drop:e.drop,why:t})}var Dd=.9,Bd=3;function mS(e){let t=Math.hypot(e.vx,e.vz);if(e.rise)return"up";if(e.over)return e.up=!0,t<Bd?"up":"wait";if(t>1||e.air>0||e.halt)return"";let r=Cr.find(e.x,e.z,e.s),i=r.over+2.6;return i<=0?"":(e.x-=r.nx*Math.min(1.2,i),e.z-=r.nz*Math.min(1.2,i),e.halt=.4,e.vx=e.vz=e.w=0,"free")}function kd(e,t=vs,r=Od){let i=-9,a=0,n=Math.sin(e),s=Math.cos(e);for(let[o,l]of[[-t,-ua],[t,-ua],[-t,r],[t,r]]){let h=o*n-l*s;h>i&&(i=h,a=o*s+l*n)}return{y:i,x:a}}function Vd(e,t=vs,r=Od){let i=Math.sign(e)*Math.max(0,Math.abs(e)-ca);return i?{tilt:i,lean:Math.sign(e)*ca,up:kd(i,t,r).y-ua*Math.cos(i),side:ua*Math.sin(i)}:{tilt:0,lean:e,up:0,side:0}}function sM(e,t,r){let i=Math.abs(e.roll),a=Math.sign(e.roll)||1,n=qr[e.car].tip*ua/vs,s=e.over?0:t*ua;i<ca?s-=n*vs*e.roll/ca+e.rollV*qr[e.car].damp:(s+=n*kd(e.roll).x*-1,s-=e.rollV*(i>Ud?5:1.2)),e.rollV+=s/iM*r,e.roll+=e.rollV*r,!e.over&&i>Ud&&(e.over=!0,jr(e,"over"),zd(e,"over")),e.over&&Math.abs(e.roll)<1.35&&(e.roll=a*1.35,e.rollV=Math.max(0,e.rollV*a)*a),Math.abs(e.roll)>Math.PI&&(e.roll=a*Math.PI,e.rollV=0)}var Za=(e,t)=>{e.rollV-=t*qr[e.car].trip};function gS(e,t,r){for(let R of["boost","halt","sticky","dropT","spin","strap","coffee","shoved"])e[R]=Math.max(0,e[R]-r);let i=Math.sin(e.yaw),a=Math.cos(e.yaw),n=e.vx*i+e.vz*a,s=e.vx*-a+e.vz*i,{off:o}=e,l=Math.hypot(n,s),h=e.air<=0,u=h&&!e.over,d=Math.abs(e.roll)<ca*1.5?1:.55;e.hand=u&&t.hand?1:0;let c=qr[e.car],p=Ed(e.dmg,c.tough,e.limp),f=e.ice=u?Id(e):1;e.dead&&(l<2.5||e.shoved)&&(e.dead=Math.max(0,e.dead-r),e.dead||(e.hp=wd,e.limp=!0,jr(e,"alive"))),e.gas+=Vt((e.dead?0:t.gas)-e.gas,-c.lag*2*r,c.lag*r),e.pedal+=Vt((e.dead&&n<.5?0:t.brake)-e.pedal,-c.lag*2*r,c.lag*r);let{gas:_,pedal:g}=e,m=t.right-t.left,x=(m*e.steer<0||!m?c.quick[1]:c.quick[0])*p.steer*r;e.steer+=Vt(m-e.steer,-x,x);let T=m*e.w>-.4?Vt((l-c.wild*(.4+.6*f))/9,0,1)*Vt((Math.abs(e.steer)-.55)/.35,0,1):0;e.loose+=Vt(T-e.loose,-3.5*r,3*r);let M=0,A=0;if(u){let R=c.grip*(1+c.press*Math.min(1,l/tM)**2)*p.grip,L=R*f,P=L*(o?.62:1)*d,F=e.boost?rM:e.sticky?13:o?21:c.vmax*(e.coffee?1.1:1)*p.top,D=0,B=Vt(n,-1,1);e.halt?D=-B*Math.min(Math.abs(n)/r,40):(e.boost?D=19:_&&!e.hand&&(D=n<-.5?17*_:c.pull*p.power*Math.max(0,1-(n/F)**2)*_*(e.coffee?1.45:1)*(.45+.55*f)),g&&(D=n>.5?-c.stop*p.brake*(o?.75:1)*f*g:n>-9?-8*g:0),!_&&!g&&!e.boost&&(D-=B*1.6),e.dead&&(D-=B*3.5),e.hand&&(D-=B*5.5),n>F&&(D-=Math.min(n-F,e.sticky?45:o?16:8))),A=D;let z=Math.atan2(s,Math.max(Math.abs(n),2)),Y=Math.min(1,l/9),G=Math.min(.58,2*Ja*L*1.2/Math.max(n*n,1)+.15+Math.min(.2,Math.abs(z)*.5)),K=Vt(e.steer*G*(n<-1?.55:1)+(n>4?z*.8*Y:0)+p.pull*Y,-.75,.75);e.turn=K;let X=Math.cos(K),j=Math.sin(K),Me=s+e.w*Ja,Te=s-e.w*Ja,J=(ie,oe,ae,ve)=>-ae*Math.sin(1.55*Math.atan(ve*Math.atan2(ie,Math.max(Math.abs(oe),2.5)))),re=Vt(D*.004,-.07,.05),ye=Math.min(1,Math.abs(z)/.3),Pe=e.hand?c.lock:1.1-(e.boost?.25:_)*ye*.2-e.loose*c.tail-p.tail-(1-f)*.3,Re=J(Me*X-n*j,n*X+Me*j,P*(.5-re),8.5),ne=J(Te,n,P*(.5+re)*Pe,9.5);M=Re*X+ne,n+=(D-Re*j)*r,s+=M*r;let Ve=e.hand?1.1:m*z<0?.42:.12,Ze=Math.abs(z)-Ve*.55;if(l>8&&Ze>0&&(e.w+=((M/l-e.w)*Math.min(1,Ze*4)*5+(Math.abs(z)>Ve?(z-Math.sign(z)*Ve)*(e.hand?8:16):0))*r),e.hand||(n-=B*Math.min(1,Math.abs(z)/.5)*c.bleed*r),e.w+=(Re*X-ne)*Ja/c.spin*r,c.aim&&n>3&&!e.hand){let ie=Vt(n*Math.tan(e.steer*G)/(2*Ja),-P*.95/l,P*.95/l);e.w+=(ie-e.w)*Math.min(1,c.aim*(1-e.loose*.75)*(1-ye*.6)*r)}e.w*=Math.exp(-(.5+(l<3?6:0))*r),l<1.2&&!t.gas&&!t.brake&&(n*=Math.exp(-6*r),s*=Math.exp(-6*r)),e.slip=Te,e.drift=l>6?z:0;let we=Math.abs(M),nt=R*.924;we>nt&&gs(e,(we-nt)*10*r)}else if(h){let R=Math.max(0,1-9*r/Math.max(l,.01));n*=R,s*=R,e.w*=Math.exp(-1.6*r),e.slip=0,e.drift=0}else e.slip=0,e.drift=0;if(e.diveV+=((Vt(-A*c.dive,-.05,.06)-e.dive)*70-e.diveV*9)*r,e.dive+=e.diveV*r,e.over&&e.up&&h&&l<Bd&&(e.up=!1,e.rise=Dd,e.lay=e.roll),e.rise){e.rise=Math.max(0,e.rise-r);let R=e.rise/Dd;e.roll=e.lay*R*R*(3-2*R),e.rollV=0,e.rise||(e.over=!1,e.roll=0,e.steer=0)}else h?sM(e,M,r):(e.roll+=e.rollV*r,e.rollV*=Math.exp(-.5*r),Math.abs(e.roll)>Math.PI&&(e.roll=Math.sign(e.roll)*Math.PI,e.rollV=0),Math.abs(e.roll)<ca&&(e.roll*=Math.exp(-3*r)));e.vx=n*i-s*a,e.vz=n*a+s*i,e.yaw-=e.w*r,e.x+=e.vx*r,e.z+=e.vz*r;let E=Cr.find(e.x,e.z,e.s);if(e.s=E.s,e.lat=E.lat,e.small=E.e?.half<6,!o&&E.off&&l>9&&!e.over){let R=Math.abs(e.vx*E.nx+e.vz*E.nz);jr(e,"curb"),e.vy=Math.max(e.vy,2.2),e.air=Math.max(e.air,.01),Math.abs(s)>7&&Za(e,Math.sign(s)*(Math.abs(s)-7)*.4),l>14&&gs(e,8+R*3)}e.off=E.off;for(let R of[1.5,-1.5]){let L=Math.sin(e.yaw)*R,P=Math.cos(e.yaw)*R,F=Cr.find(e.x+L,e.z+P,e.s);if(!(F.over>0))continue;e.x-=F.nx*F.over,e.z-=F.nz*F.over;let D=-Math.cos(e.yaw)*F.nx+Math.sin(e.yaw)*F.nz,B=D*R,z=e.vx*F.nx+e.vz*F.nz+e.w*B;if(z<=0)continue;let Y=z*1.25/(1+B*B/qr[e.car].spin);if(e.vx-=F.nx*Y,e.vz-=F.nz*Y,e.w-=Y*B/qr[e.car].spin,z>3){let G=1-Math.min(.3,z*.018);e.vx*=G,e.vz*=G,Math.abs(D)*z>9&&Za(e,D*(z-9/Math.abs(D))*.17),jr(e,"wall",{k:z,hx:F.nx,hz:F.nz}),jl(e,Fd(z),"hit",F.nx,F.nz)}}let v=E.y+(e.off?.15:0),b=Vt((E.bed-(e.bed??E.bed))/r,-20,20);if(e.air>0||e.y>v+.02){if(e.vy-=Wl*r,e.y+=e.vy*r,e.air+=r,e.y<=v){let R=(e.floorV||0)-e.vy;e.y=v,e.air=0,R>6&&(jr(e,"land",{hit:R}),jl(e,(R-6)*7,"land")),R>4&&Math.abs(s)>6&&Za(e,s*.07),e.vy=e.floorV||0}}else b<e.vy-Wl*r*1.02&&l>12?(e.y+=e.vy*r,e.air=r,e.vy-=Wl*r):(e.y=v,e.vy=b);if(e.floorV=b,e.bed=E.bed,e.air<=0&&!e.over){let R=Cr.HOLES.findIndex(L=>Math.abs(L.x-e.x)<4&&Math.hypot(L.x-e.x,L.z-e.z)<L.r+1);R>=0&&R!==e.hole&&l>8&&(jr(e,"hole"),gs(e,16+l*.6),e.vy=1.6,e.air=.01),e.hole=R}e.shake=Math.max(0,e.shake-15*r),!e.cargo&&!e.dropT&&!e.over&&Math.hypot(e.drop.x-e.x,e.drop.z-e.z)<4.6&&(e.cargo=!0,e.drop=null,e.shake=0,jr(e,"pick")),e.v=e.vx*Math.sin(e.yaw)+e.vz*Math.cos(e.yaw)}function oM(e,t,r,i,a,n){e.vx+=t*i,e.vz+=r*i;let s=Math.sin(e.yaw),o=Math.cos(e.yaw),l=-o*t+s*r,h=Vt(a*s+n*o,-1.6,1.6);e.w+=i*l*h/qr[e.car].spin,Math.abs(l)*i>5&&Za(e,l*(i-5/Math.abs(l))*.2)}function vS(e,t,r,i){e.vx+=t,e.vz+=r,e.w=Vt(e.w+i,-3.2,3.2);let a=-Math.cos(e.yaw)*t+Math.sin(e.yaw)*r;Math.abs(a)>5&&Za(e,Vt(Math.sign(a)*(Math.abs(a)-5)*.2,-1.1,1.1))}function _S(e,t){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);if(a>3.3||a<.01||Math.abs(e.y-t.y)>3)return!1;let n=r/a,s=i/a;e.x+=n*(3.3-a),e.z+=s*(3.3-a);let o=(e.vx-(t.vx||0))*n+(e.vz-(t.vz||0))*s;if(o>=0)return!1;let l=qr[t.car]?.kg||1500;return oM(e,n,s,-o*1.5*l/(l+qr[e.car].kg),-n*1.6,-s*1.6),o<-3?(jr(e,"bump",{k:-o,hx:-n,hz:-s}),jl(e,Fd(-o),"hit",-n,-s),!0):!1}var xS=e=>`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,"0")},${Math.floor(e/100)%10}`;var _s=e=>{try{return localStorage.getItem(e)}catch{return null}},xs=(e,t)=>{try{localStorage.setItem(e,t)}catch{}};function lM(){try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),r=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|basic render|software/i.test(r)}catch{return!0}}var da=_s("gonka-look"),hM=da?null:_s("gonka-look-auto"),ql=["pretty","fast"].includes(da)?da:hM==="fast"||lM()?"fast":"pretty",wt=ql==="pretty",uM=["sunset","evening","night"],Ms=uM.includes(_s("gonka-time"))?_s("gonka-time"):"sunset";function yS(e){e!==Ms&&(xs("gonka-time",e),location.reload())}var SS=!!da,bS=!da&&ql==="fast";function TS(e){if(e===ql){xs("gonka-look",e);return}xs("gonka-look",e),location.reload()}function ES(){da||xs("gonka-look-auto","fast")}var cM=192,Gd=wt,Ka={tC:{value:null},cP:{value:Array.from({length:6},()=>new I(0,-999,0))},cO:{value:new I},kC:{value:0}},Hd=Gd?`uniform samplerCube tC; uniform vec3 cP[6]; uniform vec3 cO; uniform float kC;
  vec3 liveRef(vec3 p, vec3 r, float lod, float cap){ vec3 a = abs(r); int i = a.x >= a.y && a.x >= a.z ? (r.x > 0. ? 0 : 1) : a.y >= a.z ? (r.y > 0. ? 2 : 3) : (r.z > 0. ? 4 : 5); vec3 o = p - cP[i]; float l = length(o), D = max(17., l + 9.), b = dot(r, o); float t = -b + sqrt(max(b * b - l * l + D * D, 0.)); if (i == 3) cap = min(cap, .04); return min(textureLod(tC, normalize(o + r * t), lod).rgb, vec3(cap)); }`:"",Wd=(e,t,r,i="1.",a="5.")=>Gd?`{ float ck = kC * (1. - smoothstep(${t}, ${r}, distance(${e}, cO))) * (1. - smoothstep(.28, .5, roughnessFactor)) * ${i};
    if (ck > .01) { vec3 V = normalize(vViewPosition); float nv = clamp(dot(normal, V), 0., 1.); vec3 rw = normalize((vec4(reflect(-V, normal), 0.) * viewMatrix).xyz); vec3 f0 = mix(vec3(.055), diffuseColor.rgb, metalnessFactor * .8); vec3 F = f0 + (max(vec3(1. - roughnessFactor), f0) - f0) * pow(1. - nv, 5.);
      outgoingLight += (liveRef(${e}, rw, roughnessFactor * 7., ${a}) * F * 1.5 - reflectedLight.indirectSpecular * .8) * ck; } }`:"";function RS(e,t){let r=new Ga(cM,{type:rr,generateMipmaps:!0,minFilter:Sr}),{cP:i,cO:a,kC:n,tC:s}=Ka,o=0,l=0,h=[[0,1,0,1,0,0],[0,1,0,-1,0,0],[0,0,-1,0,1,0],[0,0,1,0,-1,0],[0,1,0,0,0,1],[0,1,0,0,0,-1]].map(([d,c,p,f,_,g])=>{let m=new Zt(-90,1,.4,1e3);return m.up.set(d,c,p),m.lookAt(f,_,g),m}),u=[0,4,1,5,0,4,1,5,2];return{shot(d,c){a.value.set(d.x,d.y+1.1,d.z),l>5&&a.value.distanceTo(i.value[u[o]])>60&&(l=0);let p=l<6?l++:u[o=(o+1)%u.length],f=c.map(x=>x.visible);c.forEach(x=>{x.visible=!1});let _=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let g=n.value;n.value=0,s.value=null;let m=h[p];m.position.copy(a.value),m.updateMatrixWorld(),i.value[p].copy(a.value),e.setRenderTarget(r,p),e.render(t,m),e.shadowMap.autoUpdate=_,c.forEach((x,T)=>{x.visible=f[T]}),s.value=r.texture,n.value=l<6?0:Math.min(1,g+.1)},off(){n.value=0,s.value=null,r.dispose()}}}var dM={sunset:{sun:[1,.135,.12],light:[1,.2,.16],haze:[".20,.13,.30",".86,.34,.22","1.,.40,.20",".45"],mid:[".12,.12,.34",".62,.17,.32"],top:".015,.10,.24",cloud:[".27,.13,.30","1.7,.48,.42",".15,.09,.24"],halo:"1.,.42,.28",disc:"10.,4.4,2.4",size:".99915,.99935",stars:".15",color:16751208,power:4.4,env:1.25,hemi:[10922218,6179430,1.35],fog:1e3,lamp:.9,spot:.9,beam:.15,win:1.5,neon:3,rays:.12,expo:1.32,box:[46,-30]},evening:{sun:[1,0,.12],light:[.35,.75,-.5],haze:[".10,.075,.22",".62,.17,.32",".8,.2,.25",".35"],mid:[".065,.065,.23",".36,.11,.34"],top:".014,.034,.13",cloud:[".09,.06,.17",".75,.18,.32",".045,.04,.12"],halo:".8,.22,.28",disc:"0.,0.,0.",size:"2.,3.",stars:".6",color:10131178,power:.6,env:1.7,hemi:[10128616,5913176,1.5],fog:640,lamp:1.4,spot:1.2,beam:.45,win:1.9,neon:3.2,rays:0,expo:1.55,box:[58,-58]},night:{sun:[.86,.34,.26],light:[.86,.34,.26],haze:[".030,.024,.075",".055,.045,.12",".10,.09,.18",".3"],mid:[".014,.016,.055",".030,.028,.085"],top:".004,.007,.028",cloud:[".030,.022,.058",".20,.17,.30",".014,.012,.034"],halo:".18,.18,.32",disc:"5.,5.2,6.",size:".99955,.99963",stars:"1.",color:11055359,power:1,env:3,hemi:[8354520,4862546,1.4],fog:700,lamp:1.8,spot:1.6,beam:.7,win:2.1,neon:3.6,rays:.1,expo:1.7,box:[58,-40]}},pM={sunset:{haze:[".30,.33,.50",".86,.50,.46",".9,.42,.28",".35"],mid:[".17,.24,.46",".56,.34,.48"],top:".05,.15,.33",cloud:[".38,.36,.50","1.4,.72,.68",".24,.24,.38"],color:16757900,power:3.2,env:1.15,hemi:[11846900,8160938,1.15],fog:760,expo:1.16},evening:{haze:[".11,.14,.30",".42,.26,.46",".5,.24,.36",".3"],mid:[".07,.10,.28",".24,.18,.42"],top:".014,.05,.16",cloud:[".11,.12,.24",".46,.28,.46",".05,.06,.15"],halo:".6,.3,.42",color:10137840,power:.55,env:1.4,hemi:[9479402,6055568,1.2],fog:520,expo:1.35},night:{haze:[".036,.046,.10",".06,.07,.15",".10,.11,.2",".3"],mid:[".016,.024,.07",".03,.042,.105"],cloud:[".034,.038,.076",".2,.22,.34",".016,.019,.044"],color:11584767,power:.9,env:2.4,hemi:[8360666,4871800,1.2],fog:600,expo:1.5}},Li={...dM[Ms],...qt&&pM[Ms]},fM=new I(...Li.sun).normalize(),US=new I(...Li.light).normalize(),mM=e=>`vec3(${e.x.toFixed(5)},${e.y.toFixed(5)},${e.z.toFixed(5)})`,gM=`
const vec3 SUN = ${mM(fM)};
vec3 haze(float s){ return mix(vec3(${Li.haze[0]}), vec3(${Li.haze[1]}), pow(s, 3.)) + vec3(${Li.haze[2]}) * (pow(s, 24.) * ${Li.haze[3]}); }`;function Xd(e){return{16771504:2.4,16767370:2.4,16773560:3}[typeof e=="number"?e:-1]||0}var fr=null,jd=null,DS=(e,t,r)=>{qd();let i=512,a=(Math.floor(e*i)%i+i)%i,n=(Math.floor(t*i)%i+i)%i;return jd[(n*i+a)*4+r]/255};function qd(){if(fr)return fr;let e=512,t=new Uint8Array(e*e*4),r=[new Float32Array(e*e),new Float32Array(e*e),new Float32Array(e*e),new Float32Array(e*e)],i=7,a=()=>(i=(i*1664525+1013904223)%4294967296,i/4294967296),n=(s,o,l,h)=>{let u=Float32Array.from({length:o*o},a),d=e/o;for(let c=0;c<e;c++){let p=c/d,f=Math.floor(p),_=p-f;_=_*_*(3-2*_);let g=f*o,m=(f+1)%o*o;for(let x=0;x<e;x++){let T=x/d,M=Math.floor(T),A=T-M;A=A*A*(3-2*A);let E=(M+1)%o,v=u[g+M]+(u[g+E]-u[g+M])*A,b=u[m+M]+(u[m+E]-u[m+M])*A,R=v+(b-v)*_;s[c*e+x]+=l*(h?1-Math.abs(R*2-1):R)}}};return[[4,1],[8,.6],[16,.35],[32,.2],[64,.1]].forEach(([s,o])=>n(r[0],s,o)),[[64,.6],[128,1],[256,.9]].forEach(([s,o])=>n(r[1],s,o)),[[8,1,1],[16,.7,1],[32,.5,1]].forEach(([s,o,l])=>n(r[2],s,o,l)),[[6,1],[12,.6],[24,.4],[48,.25],[96,.12]].forEach(([s,o])=>n(r[3],s,o)),r.forEach((s,o)=>{let l=1e9,h=-1e9;for(let u of s)u<l&&(l=u),u>h&&(h=u);for(let u=0;u<s.length;u++)t[u*4+o]=(s[u]-l)/(h-l)*255}),jd=t,fr=new aa(t,e,e),fr.wrapS=fr.wrapT=Pa,fr.magFilter=Ut,fr.minFilter=Sr,fr.generateMipmaps=!0,fr.anisotropy=8,fr.needsUpdate=!0,fr}wt&&(Be.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogPos;
#endif`,Be.fog_vertex=`#ifdef USE_FOG
 vFogPos = mvPosition.xyz;
#endif`,Be.fog_pars_fragment=`#ifdef USE_FOG
 varying vec3 vFogPos; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;${gM}
#endif`,Be.fog_fragment=`#ifdef USE_FOG
    { float fd = length(vFogPos); float fs = max(dot(vFogPos / fd, (viewMatrix * vec4(SUN, 0.)).xyz), 0.);
      float ff = 1. - exp(-pow(max(fd - fogNear, 0.) / fogFar, 1.15) * (1. + fs * fs * .9));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(haze(fs), vec3(${Li.haze[0]}), fogColor.r * .88), ff); }
  #endif`);function vM(e,t,{attr:r="",vert:i="",pars:a="",color:n="",rough:s="",normal:o="",glow:l="",end:h="",phys:u="",uniforms:d={}}){return e.onBeforeCompile=c=>{Object.assign(c.uniforms,{tN:{value:qd()}},d),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vO; varying vec3 vON; ${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wq = vec4(transformed, 1.); vO = position; vON = normal;
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq; vO += instanceMatrix[3].xyz * .37;
        #endif
        vW = (modelMatrix * wq).xyz; ${i}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tN; varying vec3 vW; varying vec3 vO; varying vec3 vON; ${a}
        vec4 tri(vec3 p, vec3 n){ vec3 a = abs(n); return texture2D(tN, a.x > a.y && a.x > a.z ? p.zy : a.y > a.z ? p.xz : p.xy); }`).replace("#include <color_fragment>",`#include <color_fragment>
${n}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${s}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${o}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${l}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${u}`).replace("#include <opaque_fragment>",`${h}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t,e}var _M=`
  float flake(vec2 p, vec3 n, vec3 h, float sharp){ vec2 i = floor(p); vec3 r = fract(sin(vec3(dot(i, vec2(12.99, 78.23)), dot(i, vec2(39.35, 11.14)), dot(i, vec2(73.16, 52.24)))) * 43758.55);
    return pow(max(dot(normalize(n + (r - .5) * .85), h), 0.), sharp) * (.25 + 1.5 * r.x * r.x) * smoothstep(.55, .1, length(fract(p) - .5 - (r.yz - .5) * .3)); }`,xM=`
  { vec3 fa = abs(vON); vec2 fp = fa.x > fa.y && fa.x > fa.z ? vO.zy : fa.y > fa.z ? vO.xz : vO.xy; float fw = max(length(dFdx(fp)), length(dFdy(fp))); float fd = length(vViewPosition);
    float fk = step(.08, vP.y) * step(vP.y, .25) * step(vP.x, .3) * (1. - muck) * smoothstep(26., 13., fd);
    #if NUM_DIR_LIGHTS > 0
    if (fk > .01) { vec3 V = normalize(vViewPosition), hs = normalize(V + directionalLights[0].direction), hu = normalize(V + viewMatrix[1].xyz * .35);
      float lv = max(log2(fw * 1.9 / .0035), 0.), l0 = floor(lv); vec2 a = fp / (.0035 * exp2(l0)), b = a * .5 + 7.;
      float s = mix(flake(a, normal, hs, 160.), flake(b, normal, hs, 160.), lv - l0), e = mix(flake(a + 31., normal, hu, 60.), flake(b + 31., normal, hu, 60.), lv - l0);
      vec3 tint = mix(vec3(1.), diffuseColor.rgb / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .05), .6); vec3 inv = 1. / max(diffuseColor.rgb, vec3(.12));
      outgoingLight += tint * fk * (s * dot(reflectedLight.directDiffuse * inv, vec3(.33)) * 4. + e * dot(reflectedLight.indirectDiffuse * inv, vec3(.33)) * 5.5); }
    #endif
  }`,MM="{ float cm = step(.26, vP.y) * step(vP.y, .45) * step(vP.x, .3) * (1. - muck); material.clearcoat = cm; material.clearcoatRoughness = .05; }",yM="{ float ck = kC * (1. - smoothstep(24., 46., distance(vW, cO))) * material.clearcoat; if (ck > .01) { vec3 V = normalize(vViewPosition); vec3 rw = normalize((vec4(reflect(-V, geometryNormal), 0.) * viewMatrix).xyz); float fr = .045 + .955 * pow(1. - clamp(dot(geometryNormal, V), 0., 1.), 5.); outgoingLight += (liveRef(vW, rw, .6, 5.) * fr * 1.5 - clearcoatSpecularIndirect * .8) * ck; } }",SM="float ga = clamp(max(vP.z, dot(outgoingLight, vec3(.3)) * 1.1), 0., 1.); outgoingLight /= max(ga, .02); diffuseColor.a = ga;";function Yl({flake:e=!1,coat:t=!1,glass:r=!1,city:i=!1,...a}={}){let n=new es({vertexColors:!0,...r?{transparent:!0,depthWrite:!1}:{},...a});return t&&(n.defines.USE_CLEARCOAT=""),vM(n,r?"uber-glass":t?"uber-coat":e?"uber-flake":i?"uber-city":"uber",{attr:"attribute vec4 aP; varying vec4 vP;",vert:"vP = aP;",pars:`varying vec4 vP; ${Hd} ${e?_M:""} ${i?id:""}`,uniforms:t?{...Ka,clearcoat:{value:1},clearcoatRoughness:{value:.05}}:i?{...Ka,...rd}:Ka,end:Wd("vW","24.","46.")+(e?xM:"")+(t?yM:"")+(r?SM:""),phys:t?MM:"",color:`vec4 n1 = tri(vO * .085, vON); vec4 n2 = tri(vO * .43 + .3, vON); vec3 base = diffuseColor.rgb;
      float car = step(1., vP.w); float dk = vP.w - car;
      float dirt = dk * smoothstep(.42, .78, n1.r * .65 + n2.g * .4);
      float low = car * dk * smoothstep(1.75, .55, vO.y + (n2.r - .5) * 1.5) * (.55 + .45 * n2.g);
      float rust = car * dk * smoothstep(.70, .80, tri(vO * .21 + .1, vON).a * .55 + n2.b * .3 + n2.g * .2);
      diffuseColor.rgb *= mix(1., .62 + .6 * n2.g, dk);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .066, .05), dirt * .55);
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.16, .05, .018), vec3(.055, .025, .015), n2.g), rust);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .054, .04) * (.6 + n2.g), low * .85); float muck = max(max(dirt, low), rust);`,rough:"roughnessFactor = clamp(mix(vP.x, .82, muck) * (.8 + .4 * n2.r), .04, 1.); metalnessFactor = vP.y * (1. - muck);",normal:"normal = normalize(normal + (vec3(n2.r, n2.g, n2.a) - .5) * .1 * dk);",glow:r?"":`totalEmissiveRadiance += base * vP.z${i?" * mains(vW.xz)":""};`})}var zS=qt?"snowing = 0.;":"",ys=e=>(qt&&((e.defines||={}).NOSNOW=""),e),bM="float blot(vec2 p){ return sin(p.x * 1.7 + sin(p.y * 1.3) * 2.) * sin(p.y * 1.9 + sin(p.x * .9) * 1.7); }";qt&&(Be.common+=`
float snowing = 1.;`,Be.normal_fragment_maps+=`
  #if ( defined( STANDARD ) || defined( TOON ) ) && ! defined( NOSNOW )
  if (snowing > 0.) {
    vec3 sP = (vec4(-vViewPosition, 0.) * viewMatrix).xyz + cameraPosition; vec3 sN = inverseTransformDirection(normal, viewMatrix);
    float sB = sin(sP.x * 1.7 + sin(sP.z * 1.3) * 2.) * sin(sP.z * 1.9 + sin(sP.x * .9) * 1.7);
    float sK = smoothstep(.42, .72, sN.y + sB * .1) * snowing;
    #ifdef STANDARD
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.60, .66, .76) * (1. + sB * .05), sK * .96); roughnessFactor = mix(roughnessFactor, .82, sK); metalnessFactor *= 1. - sK;
    #else
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .87, .97), step(.5, sK));
    #endif
  }
  #endif`);var TM=`${bM}
  float onRoad(float lat, float along, float plain, vec2 p, float fresh){ float al = abs(lat), b = blot(p * .35) * .5 + blot(p * 1.3) * .25; float edge = mix(7.0, 3.7, plain);
    float rut = max(exp(-pow((abs(al - 4.1) - 1.05) / .52, 2.)), plain * exp(-pow((al - 1.1) / .6, 2.)));
    float side = smoothstep(edge, edge + 1.1, al + b * .7); float mid = smoothstep(.55, .1, al + b * .3) * .55 * (1. - plain);
    float fall = fresh * mix(.86, .26, rut) * smoothstep(-.9, .4, b + fresh * 1.1); return clamp(max(max(side, mid * .6), fall), 0., 1.); }`;function BS(e,t){return qt&&(ys(e),e.onBeforeCompile=r=>{r.uniforms.kW=t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aM; varying vec2 vR; varying vec3 vM; varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR = uv; vM = aM; vG = (modelMatrix * vec4(transformed, 1.)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float kW; varying vec2 vR; varying vec3 vM; varying vec2 vG; ${TM}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float k = onRoad(vR.x, vR.y, step(.5, vM.z), vG, kW); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .68, .84), smoothstep(.30, .42, k) * .55 + smoothstep(.62, .74, k) * .4); }`)},e.customProgramCacheKey=()=>"toon-road"),e}var ni=1907238,jS=[15218219,16763196,3117964,6000614,15760048,16023850],Ss=new aa(new Uint8Array([120,190,255]),3,1,za);Ss.minFilter=Ss.magFilter=ft;Ss.needsUpdate=!0;var Ts=e=>new Uc({gradientMap:Ss,...e}),Jl=wt?Yl({city:!0}):Ts({vertexColors:!0}),EM=ys(wt?Yl():Ts({vertexColors:!0})),Es=e=>(e.traverse(t=>{t.material===Jl&&(t.material=EM)}),e),bs=new bi({color:ni,side:Dt}),Pi=class{constructor(t=.07){this.line=t,this.a=[],this.b=[]}add(t,r,[i,a,n],{rx:s=0,ry:o=0,rz:l=0,line:h=this.line,p:u=null,tint:d=0}={}){let c=new lt().compose(new I(i,a,n),new Tr().setFromEuler(new ri(s,o,l)),new I(1,1,1)),p=t(0).applyMatrix4(c);wt&&p.index&&(p=p.toNonIndexed());let f=new je(r),_=p.attributes.position.count,g=p.attributes.ao;if(p.setAttribute("color",new at(Array.from({length:_*3},(m,x)=>[f.r,f.g,f.b][x%3]*(g?g.getX(Math.floor(x/3)):1)),3)),g&&p.deleteAttribute("ao"),this.live&&p.setAttribute("aT",new at(new Float32Array(_).fill(d),1)),wt){let m=u||[.62,0,Xd(r),.55];p.setAttribute("aP",new at(Array.from({length:_*4},(x,T)=>m[T%4]),4))}return this.a.push(p),h&&!wt&&this.b.push(t(h).applyMatrix4(c)),this}box(t,r,i,a,n,s){return this.add(o=>new ii(t+2*o,r+2*o,i+2*o),a,n,s)}cyl(t,r,i,a,n,s,o=14){return this.add(l=>new $n(t+(t?l:0),r+l,i+2*l,o),a,n,s)}ball(t,r,i,a,n=16){return this.add(s=>new Lc(t+s,n,Math.max(4,Math.round(n*.7))),r,i,a)}geo(){let t=r=>r.length?Qc(r.every(i=>i.index)?r:r.map(i=>i.index?i.toNonIndexed():i)):null;return[t(this.a),t(this.b)]}build(t=!0){let r=new Gt,[i,a]=this.geo(),n=new Ct(i,Jl);return n.castShadow=t,n.receiveShadow=t,r.add(n),a&&r.add(new Ct(a,bs)),r}many(t,r=!1){let i=new Gt,a=new lt,n=new Tr,s=new I(0,1,0);return this.geo().forEach((o,l)=>{if(!o||!t.length)return;let h=new oc(o,l?bs:Jl,t.length);t.forEach((u,d)=>h.setMatrixAt(d,a.compose(new I(u.x,u.y,u.z),n.setFromAxisAngle(s,u.yaw||0),new I(u.k||1,u.k||1,u.k||1)))),h.castShadow=(r||wt)&&!l,h.receiveShadow=wt,h.computeBoundingSphere(),i.add(h)}),i}};function qS(e,t=12){let r=[],i=[],a=[],n=e.length;e.forEach(([o,l,h,u=0,d=0],c)=>{for(let p=0;p<t;p++){let f=p/t*Math.PI*2;r.push(u+Math.sin(f)*l,o,d+Math.cos(f)*h),i.push(p/t,c/(n-1))}});for(let o=0;o<n-1;o++)for(let l=0;l<t;l++){let h=o*t+l,u=o*t+(l+1)%t;a.push(h,u,u+t,h,u+t,h+t)}for(let[o,l]of[[0,0],[n-1,1]]){let[h,,,u=0,d=0]=e[o],c=r.length/3;r.push(u,h,d),i.push(.5,l);for(let p=0;p<t;p++){let f=o*t+p,_=o*t+(p+1)%t;l?a.push(f,_,c):a.push(_,f,c)}}let s=new kt;return s.setAttribute("position",new at(r,3)),s.setAttribute("uv",new at(i,2)),s.setIndex(a),s.computeVertexNormals(),s}function wM(e,t,r,{bg:i="#fff6e3",fg:a="#1d1a26",px:n=64,size:s=.62,glow:o=!0,lit:l=0}={}){let h=document.createElement("canvas");h.width=t*n,h.height=r*n;let u=h.getContext("2d");u.fillStyle=i,u.fillRect(0,0,h.width,h.height),u.fillStyle=a,u.textAlign="center",u.textBaseline="middle";let d=[].concat(e),c=h.height/d.length;d.forEach((f,_)=>{let g=c*s;u.font=`400 ${g}px "Rubik Mono One", Rubik, sans-serif`;let m=h.width*.9/u.measureText(f).width;m<1&&(g*=m,u.font=`400 ${g}px "Rubik Mono One", Rubik, sans-serif`),u.fillText(f,h.width/2,c*(_+.53))});let p=new ol(h);return p.colorSpace=Bt,p.anisotropy=8,new Ct(new Qn(t,r),o?new bi({map:p,color:wt?new je(11840676).multiplyScalar(1+l):16777215}):Ts({map:p}))}var pa=null;function AM(){if(pa)return pa.clone();let e=1.75,t=1.75,r=1.4,i=220,a=(u,d,c)=>{let p=document.createElement("canvas");p.width=u*i,p.height=d*i;let f=p.getContext("2d"),[_,g]=[p.width,p.height];if(f.fillStyle="#c08a4e",f.fillRect(0,0,_,g),wt){for(let M=0;M<_;M+=5)f.fillStyle=`rgba(70,38,10,${.03+M*7%11/160})`,f.fillRect(M,0,2,g);let T=f.createLinearGradient(0,g*.7,0,g);T.addColorStop(0,"rgba(50,28,10,0)"),T.addColorStop(1,"rgba(50,28,10,.5)"),f.fillStyle=T,f.fillRect(0,0,_,g),f.strokeStyle="rgba(60,32,10,.55)",f.lineWidth=7,f.strokeRect(0,0,_,g)}f.fillStyle="#e6cf9a",c==="top"?f.fillRect(0,g*.42,_,g*.16):f.fillRect(_*.42,0,_*.16,g*.13),c==="top"&&(f.fillStyle="rgba(60,32,10,.7)",f.fillRect(0,g*.497,_,4)),f.fillStyle="#1d1a26",f.textAlign="center",f.textBaseline="middle";let m=g*.3;if(f.font=`400 ${m}px "Rubik Mono One",Rubik,sans-serif`,m*=Math.min(1,_*.9/f.measureText("ВИХОР").width),f.font=`400 ${m}px "Rubik Mono One",Rubik,sans-serif`,f.fillText("ВИХОР",_/2,g*(c==="top"?.76:.36)),c!=="top"){f.fillStyle="#c3281d";for(let T of[.3,.7]){let M=_*T,A=g*.62,E=_*.075;f.beginPath(),f.moveTo(M,A),f.lineTo(M+E,A+E*1.2),f.lineTo(M+E*.4,A+E*1.2),f.lineTo(M+E*.4,A+E*2.6),f.lineTo(M-E*.4,A+E*2.6),f.lineTo(M-E*.4,A+E*1.2),f.lineTo(M-E,A+E*1.2),f.closePath(),f.fill()}}let x=new ol(p);return x.colorSpace=Bt,x.anisotropy=8,ys(wt?new es({map:x,roughness:.82,emissive:16777215,emissiveMap:x,emissiveIntensity:.1}):Ts({map:x}))},n=a(r,t),s=a(e,t),o=a(e,r,"top"),l=new ii(e,t,r).translate(0,t/2,0),h=new Ct(l,[n,n,o,o,s,s]);return h.castShadow=!0,h.receiveShadow=wt,pa=new Gt,pa.add(h),wt||pa.add(new Ct(new ii(e+.12,t+.12,r+.12).translate(0,t/2,0),bs)),pa.clone()}function YS(e,t,r){let i=new Gt,a=new Gt;i.add(a),a.add(r.body(e).build()),r.extra&&a.add(r.extra(e).build());let n=r.bumper().build();n.position.set(0,...r.bump),a.add(n);let s=r.plate();if(s.position.set(0,...r.tag),s.rotation.y=Math.PI,a.add(s),r.mark){let f=r.plate();f.position.set(0,...r.mark),n.add(f)}let o=[],l=r.r;for(let[f,_]of r.wheels){let g=new Gt;g.position.set(f,l,_);let m=r.wheel().build();g.add(m),i.add(g),o.push({hub:g,w:m,front:_>0})}let h=new Gt;h.position.set(...r.seat),h.scale.setScalar(r.box),h.rotation.y=Math.PI,h.add(AM()),a.add(h);let u=Yd(r);a.add(u.g);let d=new Ct(new mc(.42,2.4,10).rotateX(-Math.PI/2).translate(0,0,-1.2),new bi({color:8382975,transparent:!0,opacity:.85,blending:Ca,depthWrite:!1}));d.position.set(0,...r.pipe),d.visible=!1,a.add(d),t&&i.traverse(f=>{if(f.isMesh){if(f.material===bs){f.visible=!1;return}f.castShadow=!1,f.receiveShadow=!1,f.material=new bi({color:12575999,transparent:!0,opacity:.16,depthWrite:!1})}}),Es(i);let c=0,p=0;return{g:i,body:a,load:h,fire:d,bumper:n,dent:r.dent,set(f,_){let g=RM(i,f,r.low),m=f.v||0;c+=m*_/l,f.hand||(p+=m*_/l);for(let M of o)M.hub.rotation.y=M.front?-(f.turn??(f.steer||0)*.42):0,M.w.rotation.x=M.front?c:p;a.rotation.set(f.pitch||0,0,g),h.visible=f.cargo,u.set(f,_);let x=(f.shake||0)/100,T=performance.now()/1e3;h.rotation.set(Math.sin(T*19)*x*.16,Math.PI,Math.sin(T*23)*x*.3),d.visible=!!f.boost,d.scale.z=.8+Math.sin(T*50)*.25}}}function RM(e,t,r=!1){let i=Vd(t.roll||0,...r?[.98,.5]:[1.25,1.95]);return e.position.set(t.x-Math.cos(t.yaw)*i.side,t.y+i.up,t.z+Math.sin(t.yaw)*i.side),e.rotation.set(0,t.yaw,-i.tilt,"YXZ"),-i.lean}function JS(){let e=new Pi(.1).box(1.1,2.2,.9,2373739,[-.65,1.1,0]).box(1.1,2.2,.9,2373739,[.65,1.1,0]).cyl(1.35,1.6,3.2,2828088,[0,3.7,0]).box(.9,1.5,.3,16777215,[0,4.4,1.28],{line:0}).box(.3,1.3,.2,15218219,[0,4.3,1.46],{line:.03}).cyl(.4,.4,2.6,2828088,[-1.95,5.6,0],{rz:.45}).cyl(.4,.4,2.6,2828088,[1.95,5.6,0],{rz:-.45}).ball(.5,16237468,[-2.6,6.9,0]).ball(.5,16237468,[2.6,6.9,0]).ball(1.35,16237468,[0,6.5,0]).ball(.36,16777215,[-.48,6.65,1.12],{line:.05}).ball(.36,16777215,[.48,6.65,1.12],{line:.05}).ball(.16,ni,[-.45,6.62,1.42],{line:0}).ball(.16,ni,[.45,6.62,1.42],{line:0}).box(.75,.16,.2,ni,[-.5,7.1,1.2],{rz:-.3,line:0}).box(.75,.16,.2,ni,[.5,7.1,1.2],{rz:.3,line:0}).ball(.32,ni,[0,5.88,1.16],{line:0}).cyl(1.75,1.45,.7,16777215,[0,7.95,0]).cyl(1.5,1.5,.35,ni,[0,7.5,0],{line:0}).box(1.9,.12,.9,ni,[0,7.4,1.4],{rx:.2,line:0}).ball(.24,14260736,[0,7.85,1.6],{line:.04});return Es(e.build())}function ZS(){let e=wM("СКОТЧ СКОТЧ СКОТЧ",7,1.5,{bg:"#e9c46a",fg:"#a3762a",px:64,size:.55});e.rotation.x=-Math.PI/2,e.position.y=.09,e.material.polygonOffset=!0,e.material.polygonOffsetFactor=-6,e.material.depthWrite=!1,e.renderOrder=2;let t=new Gt;return t.add(e,new Pi(.06).cyl(.75,.75,.6,15320170,[3.6,.75,0],{rx:Math.PI/2}).cyl(.42,.42,.64,9067052,[3.6,.75,0],{rx:Math.PI/2,line:0}).build(!1)),Es(t)}function KS(){let e=new Gt,t=new Ct(new $n(1.5,1.5,60,18,1,!0).translate(0,30,0),new bi({color:16765503,transparent:!0,opacity:.32,blending:Ca,side:cr,depthWrite:!1,fog:!1})),r=new Pi(.1).cyl(1,0,1.6,16765503,[0,0,0],{},4).build(!1);return e.add(t,Es(r)),e.tick=(i,a=1)=>{t.visible=a>.01,t.material.opacity=.32*a,r.position.y=5+Math.sin(i*5)*.5,r.rotation.y=i*2},e}var CM=2057983,Jd=2763312,Zl=12173512,Kl={p:[.8,0,.12,0],line:0},$l={p:[.28,1,0,.1],line:0};function Yd(e){let t=e.box,r=wt?.02:.075*t,i=.875*t+r,a=.7*t+r,n=1.75*t+r,s=.27*t,o=.815*t,l=.03,h=new Pi(0),u=(g,m,x,T,M)=>{h.box(g,m,x,CM,T,{...Kl,...M})};for(let g of[-1,1]){u(2*i+2*l,s,l,[0,o,g*(a+l/2)]),u(l,s,2*a,[g*(i+l/2),o,0]);for(let m of[-.32,.32])h.box(2*i+2.4*l,s*.1,l,Jd,[0,o+m*s,g*(a+l*.62)],Kl)}let[d,c]=[e.hook[0],e.hook[1]-e.seat[1]];u(2*i+l,l,s*1.3,[0,n+l/2,0]);for(let g of[-1,1]){let m=d-i,x=n-c,T=Math.hypot(m,x);u(l,T,s*1.3,[g*(i+m/2),c+x/2,0],{rz:g*Math.atan2(m,x)}),h.box(.07,.1,s*1.5,Zl,[g*d,c,0],$l)}let p=-(a+l+.05*t);for(let g of[-1,1])h.box(.42*t,.05*t,.1*t,Zl,[.02*t,o+g*s*.56,p],$l);h.cyl(.05*t,.05*t,s*1.35,Zl,[-.08*t,o,p],$l,12).box(.09*t,s*1.25,.05*t,Jd,[.25*t,o,p-.05*t],Kl),u(s*.8,.36*t,l,[-.3*t,o-s/2-.17*t,-(a+l*1.4)],{rz:.1});let f=h.build(!1);f.position.set(...e.seat),f.visible=!1;let _=0;return{g:f,set(g,m){let x=!!g.strap&&g.cargo;if(_=x?Math.min(1,_+m*4):0,f.visible=x,!x)return;let T=typeof g.strap=="number"?g.strap:9,M=Math.max(0,1-T/1.5),A=performance.now()/1e3,E=1+(1-_)**2*.45+M*.035*(1+Math.sin(A*31));f.scale.set(E,1+(E-1)*.5,E),f.rotation.z=Math.sin(A*24)*.05*M}}}export{Un as a,Dt as b,cr as c,Ji as d,Ca as e,Pa as f,Ut as g,Sr as h,br as i,rr as j,Bt as k,he as l,Tr as m,I as n,gt as o,yr as p,lt as q,ri as r,Gt as s,je as t,LM as u,PM as v,at as w,kt as x,bi as y,Ct as z,aa as A,Bh as B,oc as C,NM as D,ol as E,Qi as F,ii as G,IM as H,$n as I,Lf as J,UM as K,DM as L,Qn as M,Lc as N,OM as O,xi as P,es as Q,FM as R,Zt as S,zM as T,Bc as U,BM as V,uu as W,GM as X,Qc as Y,WM as Z,Gy as _,Hy as $,Wy as aa,zy as ba,By as ca,td as da,rd as ea,id as fa,ky as ga,Xa as ha,wi as ia,Tl as ja,pt as ka,Xt as la,Rr as ma,dd as na,hs as oa,la as pa,pd as qa,os as ra,Qt as sa,Ox as ta,qa as ua,Fx as va,Ti as wa,ja as xa,Ei as ya,fd as za,gd as Aa,mt as Ba,Rl as Ca,Ar as Da,ha as Ea,Wr as Fa,Ci as Ga,cs as Ha,zx as Ia,Gx as Ja,Pl as Ka,ls as La,Xx as Ma,jx as Na,Sl as Oa,Bl as Pa,Sd as Qa,Xr as Ra,bd as Sa,Cr as Ta,Yy as Ua,Yx as Va,Zy as Wa,Zx as Xa,Td as Ya,Ad as Za,Ky as _a,$y as $a,Qy as ab,eS as bb,tS as cb,jt as db,aS as eb,nS as fb,sS as gb,Hl as hb,qr as ib,fS as jb,gs as kb,jl as lb,mS as mb,gS as nb,vS as ob,_S as pb,xS as qb,ql as rb,wt as sb,Ms as tb,yS as ub,SS as vb,bS as wb,TS as xb,ES as yb,Ka as zb,Hd as Ab,Wd as Bb,RS as Cb,Li as Db,fM as Eb,US as Fb,gM as Gb,DS as Hb,qd as Ib,vM as Jb,Yl as Kb,Yd as Lb,zS as Mb,ys as Nb,TM as Ob,BS as Pb,jS as Qb,Ts as Rb,Jl as Sb,Es as Tb,bs as Ub,Pi as Vb,qS as Wb,wM as Xb,AM as Yb,YS as Zb,RM as _b,JS as $b,ZS as ac,KS as bc};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
