(()=>{var vf=0,Gh=1,yf=2;var pd=1,bf=2,Sn=3,pn=0,At=1,mt=2,jn=0,Ki=1,ts=2,Wh=3,Xh=4,_f=5,pi=100,Mf=101,wf=102,Sf=103,Ef=104,Af=200,Tf=201,Rf=202,Cf=203,ic=204,sc=205,Pf=206,If=207,Lf=208,Df=209,Nf=210,Uf=211,Of=212,Ff=213,Bf=214,rc=0,ac=1,oc=2,ns=3,cc=4,lc=5,hc=6,uc=7,fd=0,kf=1,zf=2,Yn=0,Hf=1,Vf=2,Gf=3,Da=4,Wf=5,Xf=6,hr=7,qh="attached",qf="detached",md=300,is=301,ss=302,dc=303,pc=304,Na=306,mi=1e3,An=1001,Zs=1002,Dt=1003,Sl=1004;var Yi=1005;var kt=1006,Gs=1007;var dn=1008;var cn=1009,gd=1010,xd=1011,Ks=1012,El=1013,gi=1014,on=1015,Si=1016,Al=1017,Tl=1018,rs=1020,vd=35902,yd=1021,bd=1022,Yt=1023,_d=1024,Md=1025,Ji=1026,as=1027,Rl=1028,Cl=1029,wd=1030,Pl=1031;var Il=1033,Jr=33776,Qr=33777,ea=33778,ta=33779,fc=35840,mc=35841,gc=35842,xc=35843,vc=36196,yc=37492,bc=37496,_c=37808,Mc=37809,wc=37810,Sc=37811,Ec=37812,Ac=37813,Tc=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,na=36492,Uc=36494,Oc=36495,Sd=36283,Fc=36284,Bc=36285,kc=36286;var os=2300,cs=2301,_o=2302,jh=2400,Yh=2401,$h=2402,jf=2500;var Ed=0,Ua=1,ur=2,Yf=3200,$f=3201;var Ad=0,Zf=1,Wn="",ut="srgb",Ct="srgb-linear",Oa="linear",st="srgb";var Ci=7680;var Zh=519,Kf=512,Jf=513,Qf=514,Td=515,em=516,tm=517,nm=518,im=519,zc=35044;var Kh="300 es",Tn=2e3,ia=2001,$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Ws=Math.PI/180,ls=180/Math.PI;function $t(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[s&255]+It[s>>8&255]+It[s>>16&255]+It[s>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function Ll(s,e){return(s%e+e)%e}function sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rm(s,e,t){return s!==e?(t-s)/(e-s):0}function Xs(s,e,t){return(1-t)*s+t*e}function am(s,e,t,n){return Xs(s,e,1-Math.exp(-t*n))}function om(s,e=1){return e-Math.abs(Ll(s,e*2)-e)}function cm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function um(s,e){return s+Math.random()*(e-s)}function dm(s){return s*(.5-Math.random())}function pm(s){s!==void 0&&(Jh=s);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(s){return s*Ws}function mm(s){return s*ls}function gm(s){return(s&s-1)===0&&s!==0}function xm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ym(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ut={DEG2RAD:Ws,RAD2DEG:ls,generateUUID:$t,clamp:Et,euclideanModulo:Ll,mapLinear:sm,inverseLerp:rm,lerp:Xs,damp:am,pingpong:om,smoothstep:cm,smootherstep:lm,randInt:hm,randFloat:um,randFloatSpread:dm,seededRandom:pm,degToRad:fm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:xm,floorPowerOfTwo:vm,setQuaternionFromProperEuler:ym,normalize:it,denormalize:an},te=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],y=i[1],b=i[4],v=i[7],I=i[2],E=i[5],T=i[8];return r[0]=a*x+o*y+c*I,r[3]=a*m+o*b+c*E,r[6]=a*f+o*v+c*T,r[1]=l*x+h*y+u*I,r[4]=l*m+h*b+u*E,r[7]=l*f+h*v+u*T,r[2]=d*x+p*y+g*I,r[5]=d*m+p*b+g*E,r[8]=d*f+p*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new Ge;function Rd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bm(){let s=Js("canvas");return s.style.display="block",s}var Qh={};function Hs(s){s in Qh||(Qh[s]=!0,console.warn(s))}function _m(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qe={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],tu=[.2126,.7152,.0722],nu=[.3127,.329],iu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Ct]:{primaries:eu,whitePoint:nu,transfer:Oa,toXYZ:iu,fromXYZ:su,luminanceCoefficients:tu,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:eu,whitePoint:nu,transfer:st,toXYZ:iu,fromXYZ:su,luminanceCoefficients:tu,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});var Pi,Hc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Js("canvas")),Pi.width=e.width,Pi.height=e.height;let n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=$t(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(wo(i[a].image)):r.push(wo(i[a]))}else r=wo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Em=0,Tt=class s extends $n{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=An,i=An,r=kt,a=dn,o=Yt,c=cn,l=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=$t(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=md;Tt.DEFAULT_ANISOTROPY=1;var Qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(p+1)/2,I=(f+1)/2,E=(h+d)/4,T=(u+x)/4,C=(g+m)/4;return b>v&&b>I?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=T/n):v>I?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=T/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends $n{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let I=Math.sqrt(b),E=Math.atan2(I,f*y);m=Math.sin(m*E)/I,o=Math.sin(o*E)/I}let v=o*y;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new R,ru=new Wt,xt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),br.subVectors(this.max,Ps),Ii.subVectors(e.a,Ps),Li.subVectors(e.b,Ps),Di.subVectors(e.c,Ps),Bn.subVectors(Li,Ii),kn.subVectors(Di,Li),ai.subVectors(Ii,Di);let t=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ai.z,ai.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ai.z,0,-ai.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ai.y,ai.x,0];return!Eo(t,Ii,Li,Di,br)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,Ii,Li,Di,br))?!1:(_r.crossVectors(Bn,kn),t=[_r.x,_r.y,_r.z],Eo(t,Ii,Li,Di,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vn=[new R,new R,new R,new R,new R,new R,new R,new R],nn=new R,yr=new xt,Ii=new R,Li=new R,Di=new R,Bn=new R,kn=new R,ai=new R,Ps=new R,br=new R,_r=new R,oi=new R;function Eo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){oi.fromArray(s,r);let o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),c=e.dot(oi),l=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Am=new xt,Is=new R,Ao=new R,Xt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Ao)),this.expandByPoint(Is.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yn=new R,To=new R,Mr=new R,zn=new R,Ro=new R,wr=new R,Co=new R,hs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){To.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(To);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=zn.dot(this.direction),c=-zn.dot(Mr),l=zn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(To).addScaledVector(Mr,d),p}intersectSphere(e,t){yn.subVectors(e.center,this.origin);let n=yn.dot(this.direction),i=yn.dot(yn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,i,r){Ro.subVectors(t,e),wr.subVectors(n,e),Co.crossVectors(Ro,wr);let a=this.direction.dot(Co),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);let c=o*this.direction.dot(wr.crossVectors(zn,wr));if(c<0)return null;let l=o*this.direction.dot(Ro.cross(zn));if(l<0||c+l>a)return null;let h=-o*zn.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Rm)}lookAt(e,t,n){let i=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Hn.crossVectors(n,Vt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Hn.crossVectors(n,Vt)),Hn.normalize(),Sr.crossVectors(Vt,Hn),i[0]=Hn.x,i[4]=Sr.x,i[8]=Vt.x,i[1]=Hn.y,i[5]=Sr.y,i[9]=Vt.y,i[2]=Hn.z,i[6]=Sr.z,i[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],b=n[7],v=n[11],I=n[15],E=i[0],T=i[4],C=i[8],w=i[12],M=i[1],L=i[5],B=i[9],O=i[13],F=i[2],W=i[6],z=i[10],ee=i[14],G=i[3],se=i[7],ce=i[11],ye=i[15];return r[0]=a*E+o*M+c*F+l*G,r[4]=a*T+o*L+c*W+l*se,r[8]=a*C+o*B+c*z+l*ce,r[12]=a*w+o*O+c*ee+l*ye,r[1]=h*E+u*M+d*F+p*G,r[5]=h*T+u*L+d*W+p*se,r[9]=h*C+u*B+d*z+p*ce,r[13]=h*w+u*O+d*ee+p*ye,r[2]=g*E+x*M+m*F+f*G,r[6]=g*T+x*L+m*W+f*se,r[10]=g*C+x*B+m*z+f*ce,r[14]=g*w+x*O+m*ee+f*ye,r[3]=y*E+b*M+v*F+I*G,r[7]=y*T+b*L+v*W+I*se,r[11]=y*C+b*B+v*z+I*ce,r[15]=y*w+b*O+v*ee+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*p-n*c*p)+x*(+t*c*p-t*l*d+r*a*d-i*a*p+i*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,b=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,v=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,I=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,E=t*y+n*b+i*v+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=y*T,e[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*T,e[2]=(o*m*r-x*c*r+x*i*l-n*m*l-o*i*f+n*c*f)*T,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*p-n*c*p)*T,e[4]=b*T,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*T,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*f-t*c*f)*T,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*p+t*c*p)*T,e[8]=v*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*T,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*f+t*o*f)*T,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*T,e[12]=I*T,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*T,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*m-t*o*m)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,y=c*l,b=c*h,v=c*u,I=n.x,E=n.y,T=n.z;return i[0]=(1-(x+f))*I,i[1]=(p+v)*I,i[2]=(g-b)*I,i[3]=0,i[4]=(p-v)*E,i[5]=(1-(d+f))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+b)*T,i[9]=(m-y)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ni.set(i[0],i[1],i[2]).length(),a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],sn.copy(this);let l=1/r,h=1/a,u=1/o;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,t.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Tn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(o===Tn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ia)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Tn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,p=(n+i)*h,g,x;if(o===Tn)g=(a+r)*u,x=-2*u;else if(o===ia)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ni=new R,sn=new Le,Tm=new R(0,0,0),Rm=new R(1,1,1),Hn=new R,Sr=new R,Vt=new R,au=new Le,ou=new Wt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,cu=new R,Ui=new Wt,bn=new Le,Er=new R,Ls=new R,Pm=new R,Im=new Wt,lu=new R(1,0,0),hu=new R(0,1,0),uu=new R(0,0,1),du={type:"added"},Lm={type:"removed"},Oi={type:"childadded",child:null},Po={type:"childremoved",child:null},ct=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=$t(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new fn,n=new Wt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ge}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Ls,Er,this.up):bn.lookAt(Er,Ls,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(bn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new R(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new R,_n=new R,Io=new R,Mn=new R,Fi=new R,Bi=new R,pu=new R,Lo=new R,Do=new R,No=new R,Uo=new Qe,Oo=new Qe,Fo=new Qe,Xn=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){rn.subVectors(i,t),_n.subVectors(n,t),Io.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(_n),c=rn.dot(Io),l=_n.dot(_n),h=_n.dot(Io),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Uo.setScalar(0),Oo.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(Oo,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),_n.subVectors(e,t),rn.cross(_n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),rn.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Fi.subVectors(i,n),Bi.subVectors(r,n),Lo.subVectors(e,n);let c=Fi.dot(Lo),l=Bi.dot(Lo);if(c<=0&&l<=0)return t.copy(n);Do.subVectors(e,i);let h=Fi.dot(Do),u=Bi.dot(Do);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Fi,a);No.subVectors(e,r);let p=Fi.dot(No),g=Bi.dot(No);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Bi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return pu.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(pu,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Fi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Bo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Ll(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return qe.fromWorkingColorSpace(Lt.copy(this),e),Math.round(Et(Lt.r*255,0,255))*65536+Math.round(Et(Lt.g*255,0,255))*256+Math.round(Et(Lt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,r=Lt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=ut){qe.fromWorkingColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Ar);let n=Xs(Vn.h,Ar.h,t),i=Xs(Vn.s,Ar.s,t),r=Xs(Vn.l,Ar.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Ae;Ae.NAMES=Cd;var Dm=0,zt=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=$t(),this.name="",this.blending=Ki,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends zt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new R,Tr=new te,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var oa=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=0,jt=new Le,ko=new ct,ki=new R,Gt=new xt,Ds=new xt,St=new R,vt=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=$t(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?ca:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Gt.min,Ds.min),Gt.expandByPoint(St),St.addVectors(Gt.max,Ds.max),Gt.expandByPoint(St)):(Gt.expandByPoint(Ds.min),Gt.expandByPoint(Ds.max))}Gt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)St.fromBufferAttribute(o,l),c&&(ki.fromBufferAttribute(e,l),St.add(ki)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new R,c[C]=new R;let l=new R,h=new R,u=new R,d=new te,p=new te,g=new te,x=new R,m=new R;function f(C,w,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(x),o[w].add(x),o[M].add(x),c[C].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,w=y.length;C<w;++C){let M=y[C],L=M.start,B=M.count;for(let O=L,F=L+B;O<F;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new R,v=new R,I=new R,E=new R;function T(C){I.fromBufferAttribute(i,C),E.copy(I);let w=o[C];b.copy(w),b.sub(I.multiplyScalar(I.dot(w))).normalize(),v.crossVectors(E,w);let L=v.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,w=y.length;C<w;++C){let M=y[C],L=M.start,B=M.count;for(let O=L,F=L+B;O<F;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new Le,ci=new hs,Rr=new Xt,mu=new R,Cr=new R,Pr=new R,Ir=new R,zo=new R,Lr=new R,gu=new R,Dr=new R,ze=class extends ct{constructor(e=new vt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(zo.fromBufferAttribute(u,e),a?Lr.addScaledVector(zo,h):Lr.addScaledVector(zo.sub(t),h))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(Rr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(Rr,mu)===null||ci.origin.distanceToSquared(mu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),ci.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,I=b;v<I;v+=3){let E=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);i=Nr(this,f,e,n,l,h,u,E,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=Nr(this,a,e,n,l,h,u,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,I=b;v<I;v+=3){let E=v,T=v+1,C=v+2;i=Nr(this,f,e,n,l,h,u,E,T,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,b=m+1,v=m+2;i=Nr(this,a,e,n,l,h,u,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Um(s,e,t,n,i,r,a,o){let c;if(e.side===At?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===pn,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Dr);return l<t.near||l>t.far?null:{distance:l,point:Dr.clone(),object:s}}function Nr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Cr),s.getVertexPosition(c,Pr),s.getVertexPosition(l,Ir);let h=Um(s,e,t,n,Cr,Pr,Ir,gu);if(h){let u=new R;Xn.getBarycoord(gu,Cr,Pr,Ir,u),i&&(h.uv=Xn.getInterpolatedAttribute(i,o,c,l,u,new te)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,c,l,u,new te)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};Xn.getNormal(Cr,Pr,Ir,d.normal),h.face=d,h.barycoord=u}return h}var xi=class s extends vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function g(x,m,f,y,b,v,I,E,T,C,w){let M=v/T,L=I/C,B=v/2,O=I/2,F=E/2,W=T+1,z=C+1,ee=0,G=0,se=new R;for(let ce=0;ce<z;ce++){let ye=ce*L-O;for(let Fe=0;Fe<W;Fe++){let Ze=Fe*M-B;se[x]=Ze*y,se[m]=ye*b,se[f]=F,l.push(se.x,se.y,se.z),se[x]=0,se[m]=0,se[f]=E>0?1:-1,h.push(se.x,se.y,se.z),u.push(Fe/T),u.push(1-ce/C),ee+=1}}for(let ce=0;ce<C;ce++)for(let ye=0;ye<T;ye++){let Fe=d+ye+W*ce,Ze=d+ye+W*(ce+1),Y=d+(ye+1)+W*(ce+1),ne=d+(ye+1)+W*ce;c.push(Fe,Ze,ne),c.push(Ze,Y,ne),G+=6}o.addGroup(p,G,w),p+=G,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(s){let e={};for(let t=0;t<s.length;t++){let n=us(s[t]);for(let i in n)e[i]=n[i]}return e}function Om(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Fm={clone:us,merge:Ft},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends zt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},la=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Tn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new R,xu=new te,vu=new te,ft=class extends la{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,xu,vu),t.subVectors(vu,xu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zi=-90,Hi=1,Wc=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ft(zi,Hi,e,t);i.layers=this.layers,this.add(i);let r=new ft(zi,Hi,e,t);r.layers=this.layers,this.add(r);let a=new ft(zi,Hi,e,t);a.layers=this.layers,this.add(a);let o=new ft(zi,Hi,e,t);o.layers=this.layers,this.add(o);let c=new ft(zi,Hi,e,t);c.layers=this.layers,this.add(c);let l=new ft(zi,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends Tt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xc=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ha(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xi(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:jn});r.uniforms.tEquirect.value=t;let a=new ze(i,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=kt),new Wc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Ho=new R,zm=new R,Hm=new Ge,En=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ho.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ho),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new Xt,Ur=new R,vi=class{constructor(e=new En,t=new En,n=new En,i=new En,r=new En,a=new En){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],x=i[10],m=i[11],f=i[12],y=i[13],b=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+g,v+y).normalize(),n[3].setComponents(c-a,d-h,m-g,v-y).normalize(),n[4].setComponents(c-o,d-u,m-x,v-b).normalize(),t===Tn)n[5].setComponents(c+o,d+u,m+x,v+b).normalize();else if(t===ia)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ur.x=i.normal.x>0?e.max.x:e.min.x,Ur.y=i.normal.y>0?e.max.y:e.min.y,Ur.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Id(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vm(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var yi=class s extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let b=y+l*f,v=y+l*(f+1),I=y+1+l*(f+1),E=y+1+l*f;p.push(b,v,E),p.push(v,I,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ug=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,T0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ax=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,lx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dx=`#define STANDARD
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
}`,px=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,fx=`#define TOON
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
}`,mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:jm,alphatest_pars_fragment:Ym,aomap_fragment:$m,aomap_pars_fragment:Zm,batching_pars_vertex:Km,batching_vertex:Jm,begin_vertex:Qm,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:ag,clipping_planes_vertex:og,color_fragment:cg,color_pars_fragment:lg,color_pars_vertex:hg,color_vertex:ug,common:dg,cube_uv_reflection_fragment:pg,defaultnormal_vertex:fg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:bg,envmap_fragment:_g,envmap_common_pars_fragment:Mg,envmap_pars_fragment:wg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ug,envmap_vertex:Eg,fog_vertex:Ag,fog_pars_vertex:Tg,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ng,lights_toon_fragment:Og,lights_toon_pars_fragment:Fg,lights_phong_fragment:Bg,lights_phong_pars_fragment:kg,lights_physical_fragment:zg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Vg,lights_fragment_maps:Gg,lights_fragment_end:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Zg,map_particle_fragment:Kg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:e0,morphinstance_vertex:t0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:c0,normal_pars_vertex:l0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:x0,premultiplied_alpha_fragment:v0,project_vertex:y0,dithering_fragment:b0,dithering_pars_fragment:_0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:E0,shadowmap_vertex:A0,shadowmask_pars_fragment:T0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:O0,transmission_pars_fragment:F0,uv_pars_fragment:B0,uv_pars_vertex:k0,uv_vertex:z0,worldpos_vertex:H0,background_vert:V0,background_frag:G0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:q0,cube_frag:j0,depth_vert:Y0,depth_frag:$0,distanceRGBA_vert:Z0,distanceRGBA_frag:K0,equirect_vert:J0,equirect_frag:Q0,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:ox,meshnormal_vert:cx,meshnormal_frag:lx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:px,meshtoon_vert:fx,meshtoon_frag:mx,points_vert:gx,points_frag:xx,shadow_vert:vx,shadow_frag:yx,sprite_vert:bx,sprite_frag:_x},de={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},un={basic:{uniforms:Ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ae(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ft([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ft([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ft([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ae(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ft([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ft([de.points,de.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ft([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ft([de.common,de.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ft([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ft([de.sprite,de.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ft([de.common,de.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ft([de.lights,de.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};un.physical={uniforms:Ft([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Or={r:0,b:0,g:0},hi=new fn,Mx=new Le;function wx(s,e,t,n,i,r,a){let o=new Ae(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,v=g(y);v===null?f(o,c):v&&v.isColor&&(f(v,1),b=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===Na)?(h===void 0&&(h=new ze(new xi(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:us(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(b.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(hi)),h.material.toneMapped=qe.getTransfer(v.colorSpace)!==st,(u!==v||d!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ze(new yi(2,2),new _t({name:"BackgroundMaterial",uniforms:us(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qe.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,b){y.getRGB(Or,Pd(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:x,addToRenderList:m}}function Sx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(M,L,B,O,F){let W=!1,z=u(O,B,L);r!==z&&(r=z,l(r.object)),W=p(M,O,B,F),W&&g(M,O,B,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(M,L,B,O),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,B){let O=B.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let W=F[L.id];W===void 0&&(W={},F[L.id]=W);let z=W[O];return z===void 0&&(z=d(c()),W[O]=z),z}function d(M){let L=[],B=[],O=[];for(let F=0;F<t;F++)L[F]=0,B[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,L,B,O){let F=r.attributes,W=L.attributes,z=0,ee=B.getAttributes();for(let G in ee)if(ee[G].location>=0){let ce=F[G],ye=W[G];if(ye===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(M,L,B,O){let F={},W=L.attributes,z=0,ee=B.getAttributes();for(let G in ee)if(ee[G].location>=0){let ce=W[G];ce===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));let ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),F[G]=ye,z++}r.attributes=F,r.attributesNum=z,r.index=O}function x(){let M=r.newAttributes;for(let L=0,B=M.length;L<B;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){let B=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;B[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),F[M]!==L&&(s.vertexAttribDivisor(M,L),F[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let B=0,O=L.length;B<O;B++)L[B]!==M[B]&&(s.disableVertexAttribArray(B),L[B]=0)}function b(M,L,B,O,F,W,z){z===!0?s.vertexAttribIPointer(M,L,B,F,W):s.vertexAttribPointer(M,L,B,O,F,W)}function v(M,L,B,O){x();let F=O.attributes,W=B.getAttributes(),z=L.defaultAttributeValues;for(let ee in W){let G=W[ee];if(G.location>=0){let se=F[ee];if(se===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){let ce=se.normalized,ye=se.itemSize,Fe=e.get(se);if(Fe===void 0)continue;let Ze=Fe.buffer,Y=Fe.type,ne=Fe.bytesPerElement,Me=Y===s.INT||Y===s.UNSIGNED_INT||se.gpuType===El;if(se.isInterleavedBufferAttribute){let re=se.data,we=re.stride,Oe=se.offset;if(re.isInstancedInterleavedBuffer){for(let Ie=0;Ie<G.locationSize;Ie++)f(G.location+Ie,re.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,Ze);for(let Ie=0;Ie<G.locationSize;Ie++)b(G.location+Ie,ye/G.locationSize,Y,ce,we*ne,(Oe+ye/G.locationSize*Ie)*ne,Me)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)f(G.location+re,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);s.bindBuffer(s.ARRAY_BUFFER,Ze);for(let re=0;re<G.locationSize;re++)b(G.location+re,ye/G.locationSize,Y,ce,ye*ne,ye/G.locationSize*re*ne,Me)}}else if(z!==void 0){let ce=z[ee];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(G.location,ce);break;case 3:s.vertexAttrib3fv(G.location,ce);break;case 4:s.vertexAttrib4fv(G.location,ce);break;default:s.vertexAttrib1fv(G.location,ce)}}}}y()}function I(){C();for(let M in n){let L=n[M];for(let B in L){let O=L[B];for(let F in O)h(O[F].object),delete O[F];delete L[B]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let B in L){let O=L[B];for(let F in O)h(O[F].object),delete O[F];delete L[B]}delete n[M.id]}function T(M){for(let L in n){let B=n[L];if(B[M.id]===void 0)continue;let O=B[M.id];for(let F in O)h(O[F].object),delete O[F];delete B[M.id]}}function C(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ex(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ax(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Yt&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==cn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==on&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:E}}function Tx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new En,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,b=y*4,v=f.clippingState||null;c.value=v,v=h(g,d,b,p);for(let I=0;I!==b;++I)v[I]=t[I];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Rx(s){let e=new WeakMap;function t(a,o){return o===dc?a.mapping=is:o===pc&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===pc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xc(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zn=class extends la{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$i=4,yu=[.125,.215,.35,.446,.526,.582],fi=20,Vo=new Zn,bu=new Ae,Go=null,Wo=0,Xo=0,qo=!1,di=(1+Math.sqrt(5))/2,Vi=1/di,_u=[new R(-di,Vi,0),new R(di,Vi,0),new R(-Vi,0,di),new R(Vi,0,di),new R(0,di,-Vi),new R(0,di,Vi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],bi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Go,Wo,Xo),this._renderer.xr.enabled=qo,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Si,format:Yt,colorSpace:Ct,depthBuffer:!1},i=Mu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(r)),this._blurMaterial=Px(r,e,t)}return i}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,i){let o=new ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bu),h.toneMapping=Yn,h.autoClear=!1;let p=new Nt({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new ze(new xi,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(bu),x=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Fr(i,y*b,f>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Fr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_u[(i-r-1)%_u.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);let f=[],y=0;for(let T=0;T<fi;++T){let C=T/x,w=Math.exp(-C*C/2);f.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],I=3*v*(i>b-$i?i-b+$i:0),E=4*(this._cubeSize-v);Fr(t,I,E,3*v,2*v),c.setRenderTarget(t),c.render(u,Vo)}};function Cx(s){let e=[],t=[],n=[],i=s,r=s-$i+1+yu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-$i?c=yu[a-s+$i-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,C=E>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(w,x*g*E),b.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,f*g*E)}let I=new vt;I.setAttribute("position",new rt(y,x)),I.setAttribute("uv",new rt(b,m)),I.setAttribute("faceIndex",new rt(v,f)),e.push(I),i>$i&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mu(s,e,t){let n=new Zt(s,e,t);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Px(s,e,t){let n=new Float32Array(fi),i=new R(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wu(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Su(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Dl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ix(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===dc||c===pc,h=c===is||c===ss;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new bi(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new bi(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dx(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let b=0,v=y.length;b<v;b+=3){let I=y[b+0],E=y[b+1],T=y[b+2];d.push(I,E,E,T,T,I)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let I=b+0,E=b+1,T=b+2;d.push(I,E,E,T,T,I)}}else return;let m=new(Rd(d)?ca:oa)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Nx(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ux(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ox(s,e,t){let n=new WeakMap,i=new Qe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*I*4*u),T=new ra(E,v,I,u);T.type=on,T.needsUpdate=!0;let C=b*4;for(let M=0;M<u;M++){let L=m[M],B=f[M],O=y[M],F=v*I*4*M;for(let W=0;W<L.count;W++){let z=W*C;p===!0&&(i.fromBufferAttribute(L,W),E[F+z+0]=i.x,E[F+z+1]=i.y,E[F+z+2]=i.z,E[F+z+3]=0),g===!0&&(i.fromBufferAttribute(B,W),E[F+z+4]=i.x,E[F+z+5]=i.y,E[F+z+6]=i.z,E[F+z+7]=0),x===!0&&(i.fromBufferAttribute(O,W),E[F+z+8]=i.x,E[F+z+9]=i.y,E[F+z+10]=i.z,E[F+z+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new te(v,I)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Fx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ua=class extends Tt{constructor(e,t,n,i,r,a,o,c,l,h=Ji){if(h!==Ji&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=gi),n===void 0&&h===as&&(n=rs),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dt,this.minFilter=c!==void 0?c:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ld=new Tt,Eu=new ua(1,1),Dd=new ra,Nd=new Gc,Ud=new ha,Au=[],Tu=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function bs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Au[i];if(r===void 0&&(r=new Float32Array(i),Au[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Fa(s,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function Vx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,n))return;Pu.set(n),s.uniformMatrix2fv(this.addr,!1,Pu),wt(t,n)}}function Gx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,n))return;Cu.set(n),s.uniformMatrix3fv(this.addr,!1,Cu),wt(t,n)}}function Wx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,n))return;Ru.set(n),s.uniformMatrix4fv(this.addr,!1,Ru),wt(t,n)}}function Xx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function Yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function $x(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function Qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Eu.compareFunction=Td,r=Eu):r=Ld,t.setTexture2D(e||r,i)}function ev(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nd,i)}function tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ud,i)}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dd,i)}function iv(s){switch(s){case 5126:return Bx;case 35664:return kx;case 35665:return zx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return jx;case 35669:case 35673:return Yx;case 5125:return $x;case 36294:return Zx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(s,e){s.uniform1fv(this.addr,e)}function rv(s,e){let t=bs(e,this.size,2);s.uniform2fv(this.addr,t)}function av(s,e){let t=bs(e,this.size,3);s.uniform3fv(this.addr,t)}function ov(s,e){let t=bs(e,this.size,4);s.uniform4fv(this.addr,t)}function cv(s,e){let t=bs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function lv(s,e){let t=bs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function hv(s,e){let t=bs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function uv(s,e){s.uniform1iv(this.addr,e)}function dv(s,e){s.uniform2iv(this.addr,e)}function pv(s,e){s.uniform3iv(this.addr,e)}function fv(s,e){s.uniform4iv(this.addr,e)}function mv(s,e){s.uniform1uiv(this.addr,e)}function gv(s,e){s.uniform2uiv(this.addr,e)}function xv(s,e){s.uniform3uiv(this.addr,e)}function vv(s,e){s.uniform4uiv(this.addr,e)}function yv(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ld,r[a])}function bv(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Nd,r[a])}function _v(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ud,r[a])}function Mv(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);Mt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function wv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return cv;case 35675:return lv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return fv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Mv}}var qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},jo=/(\w+)(\])?(\[|\.)?/g;function Iu(s,e){s.seq.push(e),s.map[e.id]=e}function Sv(s,e,t){let n=s.name,i=n.length;for(jo.lastIndex=0;;){let r=jo.exec(n),a=jo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Iu(t,l===void 0?new qc(o,s,e):new jc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Yc(o),Iu(t,u)),t=u}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Sv(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Lu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ev=37297,Av=0;function Tv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Du=new Ge;function Rv(s){qe._getMatrix(Du,qe.workingColorSpace,s);let e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case Oa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Tv(s.getShaderSource(e),a)}else return i}function Cv(s,e){let t=Rv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pv(s,e){let t;switch(e){case Hf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Da:t="ACESFilmic";break;case Xf:t="AgX";break;case hr:t="Neutral";break;case Wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Br=new R;function Iv(){qe.getLuminanceCoefficients(Br);let s=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Dv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Vs(s){return s!==""}function Uu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(s){return s.replace(Uv,Fv)}var Ov=new Map;function Fv(s,e){let t=We[e];if(t===void 0){let n=Ov.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(s){return s.replace(Bv,kv)}function kv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function zv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Gv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function Wv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=zv(t),l=Hv(t),h=Vv(t),u=Gv(t),d=Wv(t),p=Lv(t),g=Dv(r),x=i.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?We.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=$c(a),a=Uu(a,t),a=Ou(a,t),o=$c(o),o=Uu(o,t),o=Ou(o,t),a=Fu(a),o=Fu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+m+a,v=y+f+o,I=Lu(i,i.VERTEX_SHADER,b),E=Lu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,I),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(L){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),O=i.getShaderInfoLog(I).trim(),F=i.getShaderInfoLog(E).trim(),W=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,I,E);else{let ee=Nu(i,I,"vertex"),G=Nu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+ee+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||F==="")&&(z=!1);z&&(L.diagnostics={runnable:W,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:F,prefix:f}})}i.deleteShader(I),i.deleteShader(E),C=new es(i,x),w=Nv(i,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Ev)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var qv=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function jv(s,e,t,n,i,r,a){let o=new aa,c=new Zc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,B,O){let F=B.fog,W=O.geometry,z=w.isMeshStandardMaterial?B.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),G=ee&&ee.mapping===Na?ee.image.height:null,se=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=ce!==void 0?ce.length:0,Fe=0;W.morphAttributes.position!==void 0&&(Fe=1),W.morphAttributes.normal!==void 0&&(Fe=2),W.morphAttributes.color!==void 0&&(Fe=3);let Ze,Y,ne,Me;if(se){let nt=un[se];Ze=nt.vertexShader,Y=nt.fragmentShader}else Ze=w.vertexShader,Y=w.fragmentShader,c.update(w),ne=c.getVertexShaderID(w),Me=c.getFragmentShaderID(w);let re=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,$e=!!w.map,Z=!!w.matcap,ie=!!ee,P=!!w.aoMap,le=!!w.lightMap,J=!!w.bumpMap,ve=!!w.normalMap,oe=!!w.displacementMap,De=!!w.emissiveMap,me=!!w.metalnessMap,A=!!w.roughnessMap,_=w.anisotropy>0,k=w.clearcoat>0,q=w.dispersion>0,K=w.iridescence>0,j=w.sheen>0,Se=w.transmission>0,he=_&&!!w.anisotropyMap,pe=k&&!!w.clearcoatMap,Xe=k&&!!w.clearcoatNormalMap,Q=k&&!!w.clearcoatRoughnessMap,_e=K&&!!w.iridescenceMap,Ne=K&&!!w.iridescenceThicknessMap,Ee=j&&!!w.sheenColorMap,be=j&&!!w.sheenRoughnessMap,ke=!!w.specularMap,Ue=!!w.specularColorMap,Ke=!!w.specularIntensityMap,D=Se&&!!w.transmissionMap,ue=Se&&!!w.thicknessMap,X=!!w.gradientMap,$=!!w.alphaMap,fe=w.alphaTest>0,ge=!!w.alphaHash,He=!!w.extensions,pt=Yn;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(pt=s.toneMapping);let Pt={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:Ze,fragmentShader:Y,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:Me,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ct,alphaToCoverage:!!w.alphaToCoverage,map:$e,matcap:Z,envMap:ie,envMapMode:ie&&ee.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:le,bumpMap:J,normalMap:ve,displacementMap:d&&oe,emissiveMap:De,normalMapObjectSpace:ve&&w.normalMapType===Zf,normalMapTangentSpace:ve&&w.normalMapType===Ad,metalnessMap:me,roughnessMap:A,anisotropy:_,anisotropyMap:he,clearcoat:k,clearcoatMap:pe,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Q,dispersion:q,iridescence:K,iridescenceMap:_e,iridescenceThicknessMap:Ne,sheen:j,sheenColorMap:Ee,sheenRoughnessMap:be,specularMap:ke,specularColorMap:Ue,specularIntensityMap:Ke,transmission:Se,transmissionMap:D,thicknessMap:ue,gradientMap:X,opaque:w.transparent===!1&&w.blending===Ki&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:fe,alphaHash:ge,combine:w.combine,mapUv:$e&&x(w.map.channel),aoMapUv:P&&x(w.aoMap.channel),lightMapUv:le&&x(w.lightMap.channel),bumpMapUv:J&&x(w.bumpMap.channel),normalMapUv:ve&&x(w.normalMap.channel),displacementMapUv:oe&&x(w.displacementMap.channel),emissiveMapUv:De&&x(w.emissiveMap.channel),metalnessMapUv:me&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:he&&x(w.anisotropyMap.channel),clearcoatMapUv:pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(w.sheenRoughnessMap.channel),specularMapUv:ke&&x(w.specularMap.channel),specularColorMapUv:Ue&&x(w.specularColorMap.channel),specularIntensityMapUv:Ke&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:ue&&x(w.thicknessMap.channel),alphaMapUv:$&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ve||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&($e||$),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:$e&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===st,decodeVideoTextureEmissive:De&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===st,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mt,flipSided:w.side===At,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:He&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&w.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function f(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=g[w.type],L;if(M){let B=un[M];L=Fm.clone(B.uniforms)}else L=w.uniforms;return L}function I(w,M){let L;for(let B=0,O=h.length;B<O;B++){let F=h[B];if(F.cacheKey===M){L=F,++L.usedTimes;break}}return L===void 0&&(L=new Xv(s,M,w,r),h.push(L)),L}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function Yv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $v(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ku(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||$v),n.length>1&&n.sort(d||ku),i.length>1&&i.sort(d||ku)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Zv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new zu,s.set(n,[a])):i>=r.length?(a=new zu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ae};break;case"SpotLight":t={position:new R,direction:new R,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Jv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Qv=0;function ey(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ty(s){let e=new Kv,t=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let i=new R,r=new Le,a=new Le;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,b=0,v=0,I=0,E=0,T=0;l.sort(ey);for(let w=0,M=l.length;w<M;w++){let L=l[w],B=L.color,O=L.intensity,F=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],O);T++}else if(L.isDirectionalLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,G=t.get(L);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=z,p++}else if(L.isSpotLight){let z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(B).multiplyScalar(O),z.distance=F,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[x]=z;let ee=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,ee.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=ee.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=W,v++}x++}else if(L.isRectAreaLight){let z=e.get(L);z.color.copy(B).multiplyScalar(O),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let ee=L.shadow,G=t.get(L);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=z,g++}else if(L.isHemisphereLight){let z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(O),z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[f]=z,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==I||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=I,C.numLightProbes=T,n.version=Qv++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let b=l[f];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Hu(s){let e=new ty(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ny(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Hu(s),e.set(i,[o])):r>=a.length?(o=new Hu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jc=class extends zt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends zt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ry(s,e,t){let n=new vi,i=new te,r=new te,a=new Qe,o=new Jc({depthPacking:$f}),c=new Qc,l={},h=t.maxTextureSize,u={[pn]:At,[At]:pn,[mt]:mt},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let f=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),B=s.state;B.setBlending(jn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=f!==Sn&&this.type===Sn,F=f===Sn&&this.type!==Sn;for(let W=0,z=E.length;W<z;W++){let ee=E[W],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();if(i.multiply(se),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||O===!0||F===!0){let ye=this.type!==Sn?{minFilter:Dt,magFilter:Dt}:{};G.map!==null&&G.map.dispose(),G.map=new Zt(i.x,i.y,ye),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let ce=G.getViewportCount();for(let ye=0;ye<ce;ye++){let Fe=G.getViewport(ye);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),B.viewport(a),G.updateMatrices(ee,ye),n=G.getFrustum(),v(T,C,G.camera,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Sn&&y(G,C),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,L)};function y(E,T){let C=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zt(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,C,p,x,null)}function b(E,T,C,w){let M=null,L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=M.uuid,O=T.uuid,F=l[B];F===void 0&&(F={},l[B]=F);let W=F[O];W===void 0&&(W=M.clone(),F[O]=W,T.addEventListener("dispose",I)),M=W}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Sn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=s.properties.get(M);B.light=C}return M}function v(E,T,C,w,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Sn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=e.update(E),F=E.material;if(Array.isArray(F)){let W=O.groups;for(let z=0,ee=W.length;z<ee;z++){let G=W[z],se=F[G.materialIndex];if(se&&se.visible){let ce=b(E,se,w,M);E.onBeforeShadow(s,E,T,C,O,ce,G),s.renderBufferDirect(C,null,O,ce,E,G),E.onAfterShadow(s,E,T,C,O,ce,G)}}}else if(F.visible){let W=b(E,F,w,M);E.onBeforeShadow(s,E,T,C,O,W,null),s.renderBufferDirect(C,null,O,W,E,null),E.onAfterShadow(s,E,T,C,O,W,null)}}let B=E.children;for(let O=0,F=B.length;O<F;O++)v(B[O],T,C,w,M)}function I(E){E.target.removeEventListener("dispose",I);for(let C in l){let w=l[C],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var ay={[rc]:ac,[oc]:hc,[cc]:uc,[ns]:lc,[ac]:rc,[hc]:oc,[uc]:cc,[lc]:ns};function oy(s,e){function t(){let D=!1,ue=new Qe,X=null,$=new Qe(0,0,0,0);return{setMask:function(fe){X!==fe&&!D&&(s.colorMask(fe,fe,fe,fe),X=fe)},setLocked:function(fe){D=fe},setClear:function(fe,ge,He,pt,Pt){Pt===!0&&(fe*=pt,ge*=pt,He*=pt),ue.set(fe,ge,He,pt),$.equals(ue)===!1&&(s.clearColor(fe,ge,He,pt),$.copy(ue))},reset:function(){D=!1,X=null,$.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,X=null,$=null,fe=null;return{setReversed:function(ge){if(ue!==ge){let He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let pt=fe;fe=null,this.setClear(pt)}ue=ge},getReversed:function(){return ue},setTest:function(ge){ge?re(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(ge){X!==ge&&!D&&(s.depthMask(ge),X=ge)},setFunc:function(ge){if(ue&&(ge=ay[ge]),$!==ge){switch(ge){case rc:s.depthFunc(s.NEVER);break;case ac:s.depthFunc(s.ALWAYS);break;case oc:s.depthFunc(s.LESS);break;case ns:s.depthFunc(s.LEQUAL);break;case cc:s.depthFunc(s.EQUAL);break;case lc:s.depthFunc(s.GEQUAL);break;case hc:s.depthFunc(s.GREATER);break;case uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=ge}},setLocked:function(ge){D=ge},setClear:function(ge){fe!==ge&&(ue&&(ge=1-ge),s.clearDepth(ge),fe=ge)},reset:function(){D=!1,X=null,$=null,fe=null,ue=!1}}}function i(){let D=!1,ue=null,X=null,$=null,fe=null,ge=null,He=null,pt=null,Pt=null;return{setTest:function(nt){D||(nt?re(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!D&&(s.stencilMask(nt),ue=nt)},setFunc:function(nt,en,gn){(X!==nt||$!==en||fe!==gn)&&(s.stencilFunc(nt,en,gn),X=nt,$=en,fe=gn)},setOp:function(nt,en,gn){(ge!==nt||He!==en||pt!==gn)&&(s.stencilOp(nt,en,gn),ge=nt,He=en,pt=gn)},setLocked:function(nt){D=nt},setClear:function(nt){Pt!==nt&&(s.clearStencil(nt),Pt=nt)},reset:function(){D=!1,ue=null,X=null,$=null,fe=null,ge=null,He=null,pt=null,Pt=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,b=null,v=null,I=null,E=null,T=new Ae(0,0,0),C=0,w=!1,M=null,L=null,B=null,O=null,F=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=ee>=2);let se=null,ce={},ye=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),Ze=new Qe().fromArray(ye),Y=new Qe().fromArray(Fe);function ne(D,ue,X,$){let fe=new Uint8Array(4),ge=s.createTexture();s.bindTexture(D,ge),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<X;He++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(ue+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ge}let Me={};Me[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(ns),J(!1),ve(Gh),re(s.CULL_FACE),P(jn);function re(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Oe(D,ue){return u[D]!==ue?(s.bindFramebuffer(D,ue),u[D]=ue,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(D,ue){let X=p,$=!1;if(D){X=d.get(ue),X===void 0&&(X=[],d.set(ue,X));let fe=D.textures;if(X.length!==fe.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,He=fe.length;ge<He;ge++)X[ge]=s.COLOR_ATTACHMENT0+ge;X.length=fe.length,$=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,$=!0);$&&s.drawBuffers(X)}function $e(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Z={[pi]:s.FUNC_ADD,[Mf]:s.FUNC_SUBTRACT,[wf]:s.FUNC_REVERSE_SUBTRACT};Z[Sf]=s.MIN,Z[Ef]=s.MAX;let ie={[Af]:s.ZERO,[Tf]:s.ONE,[Rf]:s.SRC_COLOR,[ic]:s.SRC_ALPHA,[Nf]:s.SRC_ALPHA_SATURATE,[Lf]:s.DST_COLOR,[Pf]:s.DST_ALPHA,[Cf]:s.ONE_MINUS_SRC_COLOR,[sc]:s.ONE_MINUS_SRC_ALPHA,[Df]:s.ONE_MINUS_DST_COLOR,[If]:s.ONE_MINUS_DST_ALPHA,[Uf]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Ff]:s.CONSTANT_ALPHA,[Bf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(D,ue,X,$,fe,ge,He,pt,Pt,nt){if(D===jn){x===!0&&(we(s.BLEND),x=!1);return}if(x===!1&&(re(s.BLEND),x=!0),D!==_f){if(D!==m||nt!==w){if((f!==pi||v!==pi)&&(s.blendEquation(s.FUNC_ADD),f=pi,v=pi),nt)switch(D){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFunc(s.ONE,s.ONE);break;case Wh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,b=null,I=null,E=null,T.set(0,0,0),C=0,m=D,w=nt}return}fe=fe||ue,ge=ge||X,He=He||$,(ue!==f||fe!==v)&&(s.blendEquationSeparate(Z[ue],Z[fe]),f=ue,v=fe),(X!==y||$!==b||ge!==I||He!==E)&&(s.blendFuncSeparate(ie[X],ie[$],ie[ge],ie[He]),y=X,b=$,I=ge,E=He),(pt.equals(T)===!1||Pt!==C)&&(s.blendColor(pt.r,pt.g,pt.b,Pt),T.copy(pt),C=Pt),m=D,w=!1}function le(D,ue){D.side===mt?we(s.CULL_FACE):re(s.CULL_FACE);let X=D.side===At;ue&&(X=!X),J(X),D.blending===Ki&&D.transparent===!1?P(jn):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let $=D.stencilWrite;o.setTest($),$&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function ve(D){D!==vf?(re(s.CULL_FACE),D!==L&&(D===Gh?s.cullFace(s.BACK):D===yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),L=D}function oe(D){D!==B&&(z&&s.lineWidth(D),B=D)}function De(D,ue,X){D?(re(s.POLYGON_OFFSET_FILL),(O!==ue||F!==X)&&(s.polygonOffset(ue,X),O=ue,F=X)):we(s.POLYGON_OFFSET_FILL)}function me(D){D?re(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+W-1),se!==D&&(s.activeTexture(D),se=D)}function _(D,ue,X){X===void 0&&(se===null?X=s.TEXTURE0+W-1:X=se);let $=ce[X];$===void 0&&($={type:void 0,texture:void 0},ce[X]=$),($.type!==D||$.texture!==ue)&&(se!==X&&(s.activeTexture(X),se=X),s.bindTexture(D,ue||Me[D]),$.type=D,$.texture=ue)}function k(){let D=ce[se];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(D){Ze.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ze.copy(D))}function be(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function ke(D,ue){let X=l.get(ue);X===void 0&&(X=new WeakMap,l.set(ue,X));let $=X.get(D);$===void 0&&($=s.getUniformBlockIndex(ue,D.name),X.set(D,$))}function Ue(D,ue){let $=l.get(ue).get(D);c.get(ue)!==$&&(s.uniformBlockBinding(ue,$,D.__bindingPointIndex),c.set(ue,$))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},se=null,ce={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,b=null,v=null,I=null,E=null,T=new Ae(0,0,0),C=0,w=!1,M=null,L=null,B=null,O=null,F=null,Ze.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:Oe,drawBuffers:Ie,useProgram:$e,setBlending:P,setMaterial:le,setFlipSided:J,setCullFace:ve,setLineWidth:oe,setPolygonOffset:De,setScissorTest:me,activeTexture:A,bindTexture:_,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:_e,texImage3D:Ne,updateUBOMapping:ke,uniformBlockBinding:Ue,texStorage2D:Xe,texStorage3D:Q,texSubImage2D:j,texSubImage3D:Se,compressedTexSubImage2D:he,compressedTexSubImage3D:pe,scissor:Ee,viewport:be,reset:Ke}}function Vu(s,e,t,n){let i=cy(n);switch(t){case yd:return s*e;case _d:return s*e;case Md:return s*e*2;case Rl:return s*e/i.components*i.byteLength;case Cl:return s*e/i.components*i.byteLength;case wd:return s*e*2/i.components*i.byteLength;case Pl:return s*e*2/i.components*i.byteLength;case bd:return s*e*3/i.components*i.byteLength;case Yt:return s*e*4/i.components*i.byteLength;case Il:return s*e*4/i.components*i.byteLength;case Jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(s,16)*Math.max(e,8)/4;case fc:case gc:return Math.max(s,8)*Math.max(e,8)/2;case vc:case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case na:case Uc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sd:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bc:case kc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cy(s){switch(s){case cn:case gd:return{byteLength:1,components:1};case Ks:case xd:case Si:return{byteLength:2,components:1};case Al:case Tl:return{byteLength:2,components:4};case gi:case El:case on:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ly(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return p?new OffscreenCanvas(A,_):Js("canvas")}function x(A,_,k){let q=1,K=me(A);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor(q*K.width),Se=Math.floor(q*K.height);u===void 0&&(u=g(j,Se));let he=_?g(j,Se):u;return he.width=j,he.height=Se,he.getContext("2d").drawImage(A,0,0,j,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+Se+")."),he}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,_,k,q,K=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=_;if(_===s.RED&&(k===s.FLOAT&&(j=s.R32F),k===s.HALF_FLOAT&&(j=s.R16F),k===s.UNSIGNED_BYTE&&(j=s.R8)),_===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.R8UI),k===s.UNSIGNED_SHORT&&(j=s.R16UI),k===s.UNSIGNED_INT&&(j=s.R32UI),k===s.BYTE&&(j=s.R8I),k===s.SHORT&&(j=s.R16I),k===s.INT&&(j=s.R32I)),_===s.RG&&(k===s.FLOAT&&(j=s.RG32F),k===s.HALF_FLOAT&&(j=s.RG16F),k===s.UNSIGNED_BYTE&&(j=s.RG8)),_===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RG8UI),k===s.UNSIGNED_SHORT&&(j=s.RG16UI),k===s.UNSIGNED_INT&&(j=s.RG32UI),k===s.BYTE&&(j=s.RG8I),k===s.SHORT&&(j=s.RG16I),k===s.INT&&(j=s.RG32I)),_===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGB8UI),k===s.UNSIGNED_SHORT&&(j=s.RGB16UI),k===s.UNSIGNED_INT&&(j=s.RGB32UI),k===s.BYTE&&(j=s.RGB8I),k===s.SHORT&&(j=s.RGB16I),k===s.INT&&(j=s.RGB32I)),_===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),k===s.UNSIGNED_INT&&(j=s.RGBA32UI),k===s.BYTE&&(j=s.RGBA8I),k===s.SHORT&&(j=s.RGBA16I),k===s.INT&&(j=s.RGBA32I)),_===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),_===s.RGBA){let Se=K?Oa:qe.getTransfer(q);k===s.FLOAT&&(j=s.RGBA32F),k===s.HALF_FLOAT&&(j=s.RGBA16F),k===s.UNSIGNED_BYTE&&(j=Se===st?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(A,_){let k;return A?_===null||_===gi||_===rs?k=s.DEPTH24_STENCIL8:_===on?k=s.DEPTH32F_STENCIL8:_===Ks&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gi||_===rs?k=s.DEPTH_COMPONENT24:_===on?k=s.DEPTH_COMPONENT32F:_===Ks&&(k=s.DEPTH_COMPONENT16),k}function I(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Dt&&A.minFilter!==kt?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function E(A){let _=A.target;_.removeEventListener("dispose",E),C(_),_.isVideoTexture&&h.delete(_)}function T(A){let _=A.target;_.removeEventListener("dispose",T),M(_)}function C(A){let _=n.get(A);if(_.__webglInit===void 0)return;let k=A.source,q=d.get(k);if(q){let K=q[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(A),Object.keys(q).length===0&&d.delete(k)}n.remove(A)}function w(A){let _=n.get(A);s.deleteTexture(_.__webglTexture);let k=A.source,q=d.get(k);delete q[_.__cacheKey],a.memory.textures--}function M(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let K=0;K<_.__webglFramebuffer[q].length;K++)s.deleteFramebuffer(_.__webglFramebuffer[q][K]);else s.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)s.deleteFramebuffer(_.__webglFramebuffer[q]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=A.textures;for(let q=0,K=k.length;q<K;q++){let j=n.get(k[q]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(A)}let L=0;function B(){L=0}function O(){let A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A}function F(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function W(A,_){let k=n.get(A);if(A.isVideoTexture&&oe(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,A,_);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+_)}function z(A,_){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Y(k,A,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+_)}function ee(A,_){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Y(k,A,_);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+_)}function G(A,_){let k=n.get(A);if(A.version>0&&k.__version!==A.version){ne(k,A,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+_)}let se={[mi]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[Zs]:s.MIRRORED_REPEAT},ce={[Dt]:s.NEAREST,[Sl]:s.NEAREST_MIPMAP_NEAREST,[Yi]:s.NEAREST_MIPMAP_LINEAR,[kt]:s.LINEAR,[Gs]:s.LINEAR_MIPMAP_NEAREST,[dn]:s.LINEAR_MIPMAP_LINEAR},ye={[Kf]:s.NEVER,[im]:s.ALWAYS,[Jf]:s.LESS,[Td]:s.LEQUAL,[Qf]:s.EQUAL,[nm]:s.GEQUAL,[em]:s.GREATER,[tm]:s.NOTEQUAL};function Fe(A,_){if(_.type===on&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kt||_.magFilter===Gs||_.magFilter===Yi||_.magFilter===dn||_.minFilter===kt||_.minFilter===Gs||_.minFilter===Yi||_.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,se[_.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,se[_.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,se[_.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ce[_.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ce[_.minFilter]),_.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Dt||_.minFilter!==Yi&&_.minFilter!==dn||_.type===on&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ze(A,_){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",E));let q=_.source,K=d.get(q);K===void 0&&(K={},d.set(q,K));let j=F(_);if(j!==A.__cacheKey){K[j]===void 0&&(K[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[j].usedTimes++;let Se=K[A.__cacheKey];Se!==void 0&&(K[A.__cacheKey].usedTimes--,Se.usedTimes===0&&w(_)),A.__cacheKey=j,A.__webglTexture=K[j].texture}return k}function Y(A,_,k){let q=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=s.TEXTURE_3D);let K=Ze(A,_),j=_.source;t.bindTexture(q,A.__webglTexture,s.TEXTURE0+k);let Se=n.get(j);if(j.version!==Se.__version||K===!0){t.activeTexture(s.TEXTURE0+k);let he=qe.getPrimaries(qe.workingColorSpace),pe=_.colorSpace===Wn?null:qe.getPrimaries(_.colorSpace),Xe=_.colorSpace===Wn||he===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Q=x(_.image,!1,i.maxTextureSize);Q=De(_,Q);let _e=r.convert(_.format,_.colorSpace),Ne=r.convert(_.type),Ee=b(_.internalFormat,_e,Ne,_.colorSpace,_.isVideoTexture);Fe(q,_);let be,ke=_.mipmaps,Ue=_.isVideoTexture!==!0,Ke=Se.__version===void 0||K===!0,D=j.dataReady,ue=I(_,Q);if(_.isDepthTexture)Ee=v(_.format===as,_.type),Ke&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,Ee,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,Ee,Q.width,Q.height,0,_e,Ne,null));else if(_.isDataTexture)if(ke.length>0){Ue&&Ke&&t.texStorage2D(s.TEXTURE_2D,ue,Ee,ke[0].width,ke[0].height);for(let X=0,$=ke.length;X<$;X++)be=ke[X],Ue?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,_e,Ne,be.data):t.texImage2D(s.TEXTURE_2D,X,Ee,be.width,be.height,0,_e,Ne,be.data);_.generateMipmaps=!1}else Ue?(Ke&&t.texStorage2D(s.TEXTURE_2D,ue,Ee,Q.width,Q.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,_e,Ne,Q.data)):t.texImage2D(s.TEXTURE_2D,0,Ee,Q.width,Q.height,0,_e,Ne,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ue&&Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Ee,ke[0].width,ke[0].height,Q.depth);for(let X=0,$=ke.length;X<$;X++)if(be=ke[X],_.format!==Yt)if(_e!==null)if(Ue){if(D)if(_.layerUpdates.size>0){let fe=Vu(be.width,be.height,_.format,_.type);for(let ge of _.layerUpdates){let He=be.data.subarray(ge*fe/be.data.BYTES_PER_ELEMENT,(ge+1)*fe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ge,be.width,be.height,1,_e,He)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,Q.depth,_e,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Ee,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,be.width,be.height,Q.depth,_e,Ne,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Ee,be.width,be.height,Q.depth,0,_e,Ne,be.data)}else{Ue&&Ke&&t.texStorage2D(s.TEXTURE_2D,ue,Ee,ke[0].width,ke[0].height);for(let X=0,$=ke.length;X<$;X++)be=ke[X],_.format!==Yt?_e!==null?Ue?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,_e,be.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Ee,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be.width,be.height,_e,Ne,be.data):t.texImage2D(s.TEXTURE_2D,X,Ee,be.width,be.height,0,_e,Ne,be.data)}else if(_.isDataArrayTexture)if(Ue){if(Ke&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Ee,Q.width,Q.height,Q.depth),D)if(_.layerUpdates.size>0){let X=Vu(Q.width,Q.height,_.format,_.type);for(let $ of _.layerUpdates){let fe=Q.data.subarray($*X/Q.data.BYTES_PER_ELEMENT,($+1)*X/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,_e,Ne,fe)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,Ne,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,Q.width,Q.height,Q.depth,0,_e,Ne,Q.data);else if(_.isData3DTexture)Ue?(Ke&&t.texStorage3D(s.TEXTURE_3D,ue,Ee,Q.width,Q.height,Q.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,Ne,Q.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,Q.width,Q.height,Q.depth,0,_e,Ne,Q.data);else if(_.isFramebufferTexture){if(Ke)if(Ue)t.texStorage2D(s.TEXTURE_2D,ue,Ee,Q.width,Q.height);else{let X=Q.width,$=Q.height;for(let fe=0;fe<ue;fe++)t.texImage2D(s.TEXTURE_2D,fe,Ee,X,$,0,_e,Ne,null),X>>=1,$>>=1}}else if(ke.length>0){if(Ue&&Ke){let X=me(ke[0]);t.texStorage2D(s.TEXTURE_2D,ue,Ee,X.width,X.height)}for(let X=0,$=ke.length;X<$;X++)be=ke[X],Ue?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,_e,Ne,be):t.texImage2D(s.TEXTURE_2D,X,Ee,_e,Ne,be);_.generateMipmaps=!1}else if(Ue){if(Ke){let X=me(Q);t.texStorage2D(s.TEXTURE_2D,ue,Ee,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Ne,Q)}else t.texImage2D(s.TEXTURE_2D,0,Ee,_e,Ne,Q);m(_)&&f(q),Se.__version=j.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ne(A,_,k){if(_.image.length!==6)return;let q=Ze(A,_),K=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let j=n.get(K);if(K.version!==j.__version||q===!0){t.activeTexture(s.TEXTURE0+k);let Se=qe.getPrimaries(qe.workingColorSpace),he=_.colorSpace===Wn?null:qe.getPrimaries(_.colorSpace),pe=_.colorSpace===Wn||Se===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Xe=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!Xe&&!Q?_e[$]=x(_.image[$],!0,i.maxCubemapSize):_e[$]=Q?_.image[$].image:_.image[$],_e[$]=De(_,_e[$]);let Ne=_e[0],Ee=r.convert(_.format,_.colorSpace),be=r.convert(_.type),ke=b(_.internalFormat,Ee,be,_.colorSpace),Ue=_.isVideoTexture!==!0,Ke=j.__version===void 0||q===!0,D=K.dataReady,ue=I(_,Ne);Fe(s.TEXTURE_CUBE_MAP,_);let X;if(Xe){Ue&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ke,Ne.width,Ne.height);for(let $=0;$<6;$++){X=_e[$].mipmaps;for(let fe=0;fe<X.length;fe++){let ge=X[fe];_.format!==Yt?Ee!==null?Ue?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe,0,0,ge.width,ge.height,Ee,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe,ke,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe,0,0,ge.width,ge.height,Ee,be,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe,ke,ge.width,ge.height,0,Ee,be,ge.data)}}}else{if(X=_.mipmaps,Ue&&Ke){X.length>0&&ue++;let $=me(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ke,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Ue?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,Ee,be,_e[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,_e[$].width,_e[$].height,0,Ee,be,_e[$].data);for(let fe=0;fe<X.length;fe++){let He=X[fe].image[$].image;Ue?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe+1,0,0,He.width,He.height,Ee,be,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe+1,ke,He.width,He.height,0,Ee,be,He.data)}}else{Ue?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ee,be,_e[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,Ee,be,_e[$]);for(let fe=0;fe<X.length;fe++){let ge=X[fe];Ue?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe+1,0,0,Ee,be,ge.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,fe+1,ke,Ee,be,ge.image[$])}}}m(_)&&f(s.TEXTURE_CUBE_MAP),j.__version=K.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Me(A,_,k,q,K,j){let Se=r.convert(k.format,k.colorSpace),he=r.convert(k.type),pe=b(k.internalFormat,Se,he,k.colorSpace),Xe=n.get(_),Q=n.get(k);if(Q.__renderTarget=_,!Xe.__hasExternalTextures){let _e=Math.max(1,_.width>>j),Ne=Math.max(1,_.height>>j);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,j,pe,_e,Ne,_.depth,0,Se,he,null):t.texImage2D(K,j,pe,_e,Ne,0,Se,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ve(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,Q.__webglTexture,0,J(_)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,Q.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(A,_,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),_.depthBuffer){let q=_.depthTexture,K=q&&q.isDepthTexture?q.type:null,j=v(_.stencilBuffer,K),Se=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=J(_);ve(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,j,_.width,_.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,j,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,j,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,A)}else{let q=_.textures;for(let K=0;K<q.length;K++){let j=q[K],Se=r.convert(j.format,j.colorSpace),he=r.convert(j.type),pe=b(j.internalFormat,Se,he,j.colorSpace),Xe=J(_);k&&ve(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,pe,_.width,_.height):ve(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,pe,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,pe,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let K=q.__webglTexture,j=J(_);if(_.depthTexture.format===Ji)ve(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(_.depthTexture.format===as)ve(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Oe(A){let _=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=q}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");we(_.__webglFramebuffer,A)}else if(k){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=s.createRenderbuffer(),re(_.__webglDepthbuffer[q],A,!1);else{let K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),re(_.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(A,_,k){let q=n.get(A);_!==void 0&&Me(q.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Oe(A)}function $e(A){let _=A.texture,k=n.get(A),q=n.get(_);A.addEventListener("dispose",T);let K=A.textures,j=A.isWebGLCubeRenderTarget===!0,Se=K.length>1;if(Se||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=_.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let pe=0;pe<_.mipmaps.length;pe++)k.__webglFramebuffer[he][pe]=s.createFramebuffer()}else k.__webglFramebuffer[he]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<_.mipmaps.length;he++)k.__webglFramebuffer[he]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Se)for(let he=0,pe=K.length;he<pe;he++){let Xe=n.get(K[he]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){let pe=K[he];k.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[he]);let Xe=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),_e=b(pe.internalFormat,Xe,Q,pe.colorSpace,A.isXRRenderTarget===!0),Ne=J(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,_e,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,k.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),re(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,_);for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)Me(k.__webglFramebuffer[he][pe],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else Me(k.__webglFramebuffer[he],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(_)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let he=0,pe=K.length;he<pe;he++){let Xe=K[he],Q=n.get(Xe);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Fe(s.TEXTURE_2D,Xe),Me(k.__webglFramebuffer,A,Xe,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),m(Xe)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,q.__webglTexture),Fe(he,_),_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)Me(k.__webglFramebuffer[pe],A,_,s.COLOR_ATTACHMENT0,he,pe);else Me(k.__webglFramebuffer,A,_,s.COLOR_ATTACHMENT0,he,0);m(_)&&f(he),t.unbindTexture()}A.depthBuffer&&Oe(A)}function Z(A){let _=A.textures;for(let k=0,q=_.length;k<q;k++){let K=_[k];if(m(K)){let j=y(A),Se=n.get(K).__webglTexture;t.bindTexture(j,Se),f(j),t.unbindTexture()}}}let ie=[],P=[];function le(A){if(A.samples>0){if(ve(A)===!1){let _=A.textures,k=A.width,q=A.height,K=s.COLOR_BUFFER_BIT,j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(A),he=_.length>1;if(he)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Xe=n.get(_[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,k,q,0,0,k,q,K,s.NEAREST),c===!0&&(ie.length=0,P.length=0,ie.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ie.push(j),P.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let Xe=n.get(_[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let _=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function J(A){return Math.min(i.maxSamples,A.samples)}function ve(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function oe(A){let _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function De(A,_){let k=A.colorSpace,q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ct&&k!==Wn&&(qe.getTransfer(k)===st?(q!==Yt||K!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=Ie,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ve}function hy(s,e){function t(n,i=Wn){let r,a=qe.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return s.BYTE;if(n===xd)return s.SHORT;if(n===Ks)return s.UNSIGNED_SHORT;if(n===El)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Si)return s.HALF_FLOAT;if(n===yd)return s.ALPHA;if(n===bd)return s.RGB;if(n===Yt)return s.RGBA;if(n===_d)return s.LUMINANCE;if(n===Md)return s.LUMINANCE_ALPHA;if(n===Ji)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===Cl)return s.RED_INTEGER;if(n===wd)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Il)return s.RGBA_INTEGER;if(n===Jr||n===Qr||n===ea||n===ta)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===yc)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_c||n===Mc||n===wc||n===Sc||n===Ec||n===Ac||n===Tc||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===Uc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sd||n===Fc||n===Bc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var el=class extends ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},uy={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uy)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends $n{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new tl,m=t.getContextAttributes(),f=null,y=null,b=[],v=[],I=new te,E=null,T=new ft;T.viewport=new Qe;let C=new ft;C.viewport=new Qe;let w=[T,C],M=new el,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=b[Y];return ne===void 0&&(ne=new qs,b[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=b[Y];return ne===void 0&&(ne=new qs,b[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=b[Y];return ne===void 0&&(ne=new qs,b[Y]=ne),ne.getHandSpace()};function O(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let Me=b[ne];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,l||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",W);for(let Y=0;Y<b.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,b[Y].disconnect(ne))}L=null,B=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,i=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",F),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Zt(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,Me=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?as:Ji,Me=m.stencil?rs:gi);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(we),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Zt(d.textureWidth,d.textureHeight,{format:Yt,type:cn,depthTexture:new ua(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ze.setContext(i),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let ne=0;ne<Y.removed.length;ne++){let Me=Y.removed[ne],re=v.indexOf(Me);re>=0&&(v[re]=null,b[re].disconnect(Me))}for(let ne=0;ne<Y.added.length;ne++){let Me=Y.added[ne],re=v.indexOf(Me);if(re===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=v.length){v.push(Me),re=Oe;break}else if(v[Oe]===null){v[Oe]=Me,re=Oe;break}if(re===-1)break}let we=b[re];we&&we.connect(Me)}}let z=new R,ee=new R;function G(Y,ne,Me){z.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(Me.matrixWorld);let re=z.distanceTo(ee),we=ne.projectionMatrix.elements,Oe=Me.projectionMatrix.elements,Ie=we[14]/(we[10]-1),$e=we[14]/(we[10]+1),Z=(we[9]+1)/we[5],ie=(we[9]-1)/we[5],P=(we[8]-1)/we[0],le=(Oe[8]+1)/Oe[0],J=Ie*P,ve=Ie*le,oe=re/(-P+le),De=oe*-P;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let me=Ie+oe,A=$e+oe,_=J-De,k=ve+(re-De),q=Z*$e/A*me,K=ie*$e/A*me;Y.projectionMatrix.makePerspective(_,k,q,K,me,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,Me=Y.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),M.near=C.near=T.near=ne,M.far=C.far=T.far=Me,(L!==M.near||B!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,B=M.far),T.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let re=Y.parent,we=M.cameras;se(M,re);for(let Oe=0;Oe<we.length;Oe++)se(we[Oe],re);we.length===2?G(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),ce(Y,M,re)};function ce(Y,ne,Me){Me===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ye=null;function Fe(Y,ne){if(h=ne.getViewerPose(l||a),g=ne,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let re=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Oe=0;Oe<Me.length;Oe++){let Ie=Me[Oe],$e=null;if(p!==null)$e=p.getViewport(Ie);else{let ie=u.getViewSubImage(d,Ie);$e=ie.viewport,Oe===0&&(e.setRenderTargetTextures(y,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(y))}let Z=w[Oe];Z===void 0&&(Z=new ft,Z.layers.enable(Oe),Z.viewport=new Qe,w[Oe]=Z),Z.matrix.fromArray(Ie.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ie.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set($e.x,$e.y,$e.width,$e.height),Oe===0&&(M.matrix.copy(Z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(Z)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){let Oe=u.getDepthInformation(Me[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(e,Oe,i.renderState)}}for(let Me=0;Me<b.length;Me++){let re=v[Me],we=b[Me];re!==null&&we!==void 0&&we.update(re,ne,l||a)}ye&&ye(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ze=new Id;Ze.setAnimationLoop(Fe),this.setAnimationLoop=function(Y){ye=Y},this.dispose=function(){}}},ui=new fn,fy=new Le;function my(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Pd(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===At&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===At&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,ui.copy(v),ui.x*=-1,ui.y*=-1,ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(ui)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===At&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gy(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function l(y,b){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(y,I);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let b=u();y.__bindingPointIndex=b;let v=s.createBuffer(),I=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,I,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],v=y.uniforms,I=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,T=v.length;E<T;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=C.length;w<M;w++){let L=C[w];if(p(L,E,w,I)===!0){let B=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],F=0;for(let W=0;W<O.length;W++){let z=O[W],ee=x(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,B+F,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,F),F+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,b,v,I){let E=y.value,T=b+"_"+v;if(I[T]===void 0)return typeof E=="number"||typeof E=="boolean"?I[T]=E:I[T]=E.clone(),!0;{let C=I[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return I[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){let b=y.uniforms,v=0,I=16;for(let T=0,C=b.length;T<C;T++){let w=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,L=w.length;M<L;M++){let B=w[M],O=Array.isArray(B.value)?B.value:[B.value];for(let F=0,W=O.length;F<W;F++){let z=O[F],ee=x(z),G=v%I,se=G%ee.boundary,ce=G+se;v+=se,ce!==0&&I-ce<ee.storage&&(v+=I-ce),B.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=ee.storage}}}let E=v%I;return E>0&&(v+=I-E),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var da=class{constructor(e={}){let{canvas:t=bm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=Yn,this.toneMappingExposure=1;let v=this,I=!1,E=0,T=0,C=null,w=-1,M=null,L=new Qe,B=new Qe,O=null,F=new Ae(0),W=0,z=t.width,ee=t.height,G=1,se=null,ce=null,ye=new Qe(0,0,z,ee),Fe=new Qe(0,0,z,ee),Ze=!1,Y=new vi,ne=!1,Me=!1,re=new Le,we=new Le,Oe=new R,Ie=new Qe,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function ie(){return C===null?G:1}let P=n;function le(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let N="webgl2";if(P=le(N,S),P===null)throw le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let J,ve,oe,De,me,A,_,k,q,K,j,Se,he,pe,Xe,Q,_e,Ne,Ee,be,ke,Ue,Ke,D;function ue(){J=new Lx(P),J.init(),Ue=new hy(P,J),ve=new Ax(P,J,e,Ue),oe=new oy(P,J),ve.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),De=new Ux(P),me=new Yv,A=new ly(P,J,oe,me,ve,Ue,De),_=new Rx(v),k=new Ix(v),q=new Vm(P),Ke=new Sx(P,q),K=new Dx(P,q,De,Ke),j=new Fx(P,K,q,De),Ee=new Ox(P,ve,A),Q=new Tx(me),Se=new jv(v,_,k,J,ve,Ke,Q),he=new my(v,me),pe=new Zv,Xe=new ny(J),Ne=new wx(v,_,k,oe,j,p,c),_e=new ry(v,j,ve),D=new gy(P,De,ve,oe),be=new Ex(P,J,De),ke=new Nx(P,J,De),De.programs=Se.programs,v.capabilities=ve,v.extensions=J,v.properties=me,v.renderLists=pe,v.shadowMap=_e,v.state=oe,v.info=De}ue();let X=new nl(v,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=J.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=J.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(z,ee,!1))},this.getSize=function(S){return S.set(z,ee)},this.setSize=function(S,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,ee=N,t.width=Math.floor(S*G),t.height=Math.floor(N*G),H===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(z*G,ee*G).floor()},this.setDrawingBufferSize=function(S,N,H){z=S,ee=N,G=H,t.width=Math.floor(S*H),t.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(ye)},this.setViewport=function(S,N,H,V){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,N,H,V),oe.viewport(L.copy(ye).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,N,H,V){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,N,H,V),oe.scissor(B.copy(Fe).multiplyScalar(G).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){oe.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){ce=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(S=!0,N=!0,H=!0){let V=0;if(S){let U=!1;if(C!==null){let ae=C.texture.format;U=ae===Il||ae===Pl||ae===Cl}if(U){let ae=C.texture.type,xe=ae===cn||ae===gi||ae===Ks||ae===rs||ae===Al||ae===Tl,Te=Ne.getClearColor(),Re=Ne.getClearAlpha(),Be=Te.r,Ve=Te.g,Ce=Te.b;xe?(g[0]=Be,g[1]=Ve,g[2]=Ce,g[3]=Re,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Be,x[1]=Ve,x[2]=Ce,x[3]=Re,P.clearBufferiv(P.COLOR,0,x))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),pe.dispose(),Xe.dispose(),me.dispose(),_.dispose(),k.dispose(),j.dispose(),Ke.dispose(),D.dispose(),Se.dispose(),X.dispose(),X.removeEventListener("sessionstart",Uh),X.removeEventListener("sessionend",Oh),ri.stop()};function $(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=De.autoReset,N=_e.enabled,H=_e.autoUpdate,V=_e.needsUpdate,U=_e.type;ue(),De.autoReset=S,_e.enabled=N,_e.autoUpdate=H,_e.needsUpdate=V,_e.type=U}function ge(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function He(S){let N=S.target;N.removeEventListener("dispose",He),pt(N)}function pt(S){Pt(S),me.remove(S)}function Pt(S){let N=me.get(S).programs;N!==void 0&&(N.forEach(function(H){Se.releaseProgram(H)}),S.isShaderMaterial&&Se.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,V,U,ae){N===null&&(N=$e);let xe=U.isMesh&&U.matrixWorld.determinant()<0,Te=mf(S,N,H,V,U);oe.setMaterial(V,xe);let Re=H.index,Be=1;if(V.wireframe===!0){if(Re=K.getWireframeAttribute(H),Re===void 0)return;Be=2}let Ve=H.drawRange,Ce=H.attributes.position,Je=Ve.start*Be,at=(Ve.start+Ve.count)*Be;ae!==null&&(Je=Math.max(Je,ae.start*Be),at=Math.min(at,(ae.start+ae.count)*Be)),Re!==null?(Je=Math.max(Je,0),at=Math.min(at,Re.count)):Ce!=null&&(Je=Math.max(Je,0),at=Math.min(at,Ce.count));let lt=at-Je;if(lt<0||lt===1/0)return;Ke.setup(U,V,Te,H,Re);let Bt,et=be;if(Re!==null&&(Bt=q.get(Re),et=ke,et.setIndex(Bt)),U.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*ie()),et.setMode(P.LINES)):et.setMode(P.TRIANGLES);else if(U.isLine){let Pe=V.linewidth;Pe===void 0&&(Pe=1),oe.setLineWidth(Pe*ie()),U.isLineSegments?et.setMode(P.LINES):U.isLineLoop?et.setMode(P.LINE_LOOP):et.setMode(P.LINE_STRIP)}else U.isPoints?et.setMode(P.POINTS):U.isSprite&&et.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)et.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))et.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Pe=U._multiDrawStarts,xn=U._multiDrawCounts,tt=U._multiDrawCount,tn=Re?q.get(Re).bytesPerElement:1,Ri=me.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<tt;Ht++)Ri.setValue(P,"_gl_DrawID",Ht),et.render(Pe[Ht]/tn,xn[Ht])}else if(U.isInstancedMesh)et.renderInstances(Je,lt,U.count);else if(H.isInstancedBufferGeometry){let Pe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xn=Math.min(H.instanceCount,Pe);et.renderInstances(Je,lt,xn)}else et.render(Je,lt)};function nt(S,N,H){S.transparent===!0&&S.side===mt&&S.forceSinglePass===!1?(S.side=At,S.needsUpdate=!0,vr(S,N,H),S.side=pn,S.needsUpdate=!0,vr(S,N,H),S.side=mt):vr(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),f=Xe.get(H),f.init(N),b.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),S!==H&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let V=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Te=ae[xe];nt(Te,H,U),V.add(Te)}else nt(ae,H,U),V.add(ae)}),b.pop(),f=null,V},this.compileAsync=function(S,N,H=null){let V=this.compile(S,N,H);return new Promise(U=>{function ae(){if(V.forEach(function(xe){me.get(xe).currentProgram.isReady()&&V.delete(xe)}),V.size===0){U(S);return}setTimeout(ae,10)}J.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let en=null;function gn(S){en&&en(S)}function Uh(){ri.stop()}function Oh(){ri.start()}let ri=new Id;ri.setAnimationLoop(gn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(S){en=S,X.setAnimationLoop(S),S===null?ri.stop():ri.start()},X.addEventListener("sessionstart",Uh),X.addEventListener("sessionend",Oh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,C),f=Xe.get(S,b.length),f.init(N),b.push(f),we.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(we),Me=this.localClippingEnabled,ne=Q.init(this.clippingPlanes,Me),m=pe.get(S,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&bo(ae,N,-1/0,v.sortObjects)}bo(S,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,ce),Z=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Z&&Ne.addToRenderList(m,S),this.info.render.frame++,ne===!0&&Q.beginShadows();let H=f.state.shadowsArray;_e.render(H,S,N),ne===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,U=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ae=N.cameras;if(U.length>0)for(let xe=0,Te=ae.length;xe<Te;xe++){let Re=ae[xe];Bh(V,U,S,Re)}Z&&Ne.render(S);for(let xe=0,Te=ae.length;xe<Te;xe++){let Re=ae[xe];Fh(m,S,Re,Re.viewport)}}else U.length>0&&Bh(V,U,S,N),Z&&Ne.render(S),Fh(m,S,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,N),Ke.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],ne===!0&&Q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function bo(S,N,H,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){V&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let xe=j.update(S),Te=S.material;Te.visible&&m.push(S,xe,Te,H,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){let xe=j.update(S),Te=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ie.copy(xe.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(Te)){let Re=xe.groups;for(let Be=0,Ve=Re.length;Be<Ve;Be++){let Ce=Re[Be],Je=Te[Ce.materialIndex];Je&&Je.visible&&m.push(S,xe,Je,H,Ie.z,Ce)}}else Te.visible&&m.push(S,xe,Te,H,Ie.z,null)}}let ae=S.children;for(let xe=0,Te=ae.length;xe<Te;xe++)bo(ae[xe],N,H,V)}function Fh(S,N,H,V){let U=S.opaque,ae=S.transmissive,xe=S.transparent;f.setupLightsView(H),ne===!0&&Q.setGlobalState(v.clippingPlanes,H),V&&oe.viewport(L.copy(V)),U.length>0&&xr(U,N,H),ae.length>0&&xr(ae,N,H),xe.length>0&&xr(xe,N,H),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Bh(S,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Zt(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Si:cn,minFilter:dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ae=f.state.transmissionRenderTarget[V.id],xe=V.viewport||L;ae.setSize(xe.z,xe.w);let Te=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(F),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Ne.render(H);let Re=v.toneMapping;v.toneMapping=Yn;let Be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),ne===!0&&Q.setGlobalState(v.clippingPlanes,V),xr(S,H,V),A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ce=0,Je=N.length;Ce<Je;Ce++){let at=N[Ce],lt=at.object,Bt=at.geometry,et=at.material,Pe=at.group;if(et.side===mt&&lt.layers.test(V.layers)){let xn=et.side;et.side=At,et.needsUpdate=!0,kh(lt,H,V,Bt,et,Pe),et.side=xn,et.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae))}v.setRenderTarget(Te),v.setClearColor(F,W),Be!==void 0&&(V.viewport=Be),v.toneMapping=Re}function xr(S,N,H){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ae=S.length;U<ae;U++){let xe=S[U],Te=xe.object,Re=xe.geometry,Be=V===null?xe.material:V,Ve=xe.group;Te.layers.test(H.layers)&&kh(Te,N,H,Re,Be,Ve)}}function kh(S,N,H,V,U,ae){S.onBeforeRender(v,N,H,V,U,ae),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,N,H,V,S,ae),U.transparent===!0&&U.side===mt&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,v.renderBufferDirect(H,N,V,U,S,ae),U.side=pn,U.needsUpdate=!0,v.renderBufferDirect(H,N,V,U,S,ae),U.side=mt):v.renderBufferDirect(H,N,V,U,S,ae),S.onAfterRender(v,N,H,V,U,ae)}function vr(S,N,H){N.isScene!==!0&&(N=$e);let V=me.get(S),U=f.state.lights,ae=f.state.shadowsArray,xe=U.state.version,Te=Se.getParameters(S,U.state,ae,N,H),Re=Se.getProgramCacheKey(Te),Be=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?k:_).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",He),Be=new Map,V.programs=Be);let Ve=Be.get(Re);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===xe)return Hh(S,Te),Ve}else Te.uniforms=Se.getUniforms(S),S.onBeforeCompile(Te,v),Ve=Se.acquireProgram(Te,Re),Be.set(Re,Ve),V.uniforms=Te.uniforms;let Ce=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),Hh(S,Te),V.needsLights=xf(S),V.lightsStateVersion=xe,V.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function zh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=es.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Hh(S,N){let H=me.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function mf(S,N,H,V,U){N.isScene!==!0&&(N=$e),A.resetTextureUnits();let ae=N.fog,xe=V.isMeshStandardMaterial?N.environment:null,Te=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ct,Re=(V.isMeshStandardMaterial?k:_).get(V.envMap||xe),Be=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ve=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,lt=Yn;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(lt=v.toneMapping);let Bt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=Bt!==void 0?Bt.length:0,Pe=me.get(V),xn=f.state.lights;if(ne===!0&&(Me===!0||S!==M)){let qt=S===M&&V.id===w;Q.setState(V,S,qt)}let tt=!1;V.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==xn.state.version||Pe.outputColorSpace!==Te||U.isBatchedMesh&&Pe.batching===!1||!U.isBatchedMesh&&Pe.batching===!0||U.isBatchedMesh&&Pe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Pe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Pe.instancing===!1||!U.isInstancedMesh&&Pe.instancing===!0||U.isSkinnedMesh&&Pe.skinning===!1||!U.isSkinnedMesh&&Pe.skinning===!0||U.isInstancedMesh&&Pe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Pe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Pe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Pe.instancingMorph===!1&&U.morphTexture!==null||Pe.envMap!==Re||V.fog===!0&&Pe.fog!==ae||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==Be||Pe.vertexTangents!==Ve||Pe.morphTargets!==Ce||Pe.morphNormals!==Je||Pe.morphColors!==at||Pe.toneMapping!==lt||Pe.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Pe.__version=V.version);let tn=Pe.currentProgram;tt===!0&&(tn=vr(V,N,U));let Ri=!1,Ht=!1,Rs=!1,ht=tn.getUniforms(),hn=Pe.uniforms;if(oe.useProgram(tn.program)&&(Ri=!0,Ht=!0,Rs=!0),V.id!==w&&(w=V.id,Ht=!0),Ri||M!==S){oe.buffers.depth.getReversed()?(re.copy(S.projectionMatrix),Mm(re),wm(re),ht.setValue(P,"projectionMatrix",re)):ht.setValue(P,"projectionMatrix",S.projectionMatrix),ht.setValue(P,"viewMatrix",S.matrixWorldInverse);let On=ht.map.cameraPosition;On!==void 0&&On.setValue(P,Oe.setFromMatrixPosition(S.matrixWorld)),ve.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ht=!0,Rs=!0)}if(U.isSkinnedMesh){ht.setOptional(P,U,"bindMatrix"),ht.setOptional(P,U,"bindMatrixInverse");let qt=U.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ht.setValue(P,"boneTexture",qt.boneTexture,A))}U.isBatchedMesh&&(ht.setOptional(P,U,"batchingTexture"),ht.setValue(P,"batchingTexture",U._matricesTexture,A),ht.setOptional(P,U,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",U._indirectTexture,A),ht.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",U._colorsTexture,A));let Cs=H.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Ee.update(U,H,tn),(Ht||Pe.receiveShadow!==U.receiveShadow)&&(Pe.receiveShadow=U.receiveShadow,ht.setValue(P,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(hn.envMap.value=Re,hn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),Ht&&(ht.setValue(P,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&gf(hn,Rs),ae&&V.fog===!0&&he.refreshFogUniforms(hn,ae),he.refreshMaterialUniforms(hn,V,G,ee,f.state.transmissionRenderTarget[S.id]),es.upload(P,zh(Pe),hn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(es.upload(P,zh(Pe),hn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(P,"center",U.center),ht.setValue(P,"modelViewMatrix",U.modelViewMatrix),ht.setValue(P,"normalMatrix",U.normalMatrix),ht.setValue(P,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let qt=V.uniformsGroups;for(let On=0,Fn=qt.length;On<Fn;On++){let Vh=qt[On];D.update(Vh,tn),D.bind(Vh,tn)}}return tn}function gf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function xf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,N,H){me.get(S.texture).__webglTexture=N,me.get(S.depthTexture).__webglTexture=H;let V=me.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let H=me.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){C=S,E=N,T=H;let V=!0,U=null,ae=!1,xe=!1;if(S){let Re=me.get(S);if(Re.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Re.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Re.__hasExternalTextures)A.rebindTextures(S,me.get(S.texture).__webglTexture,me.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&me.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let Be=S.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);let Ve=me.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?U=Ve[N][H]:U=Ve[N],ae=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?U=me.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?U=Ve[H]:U=Ve,L.copy(S.viewport),B.copy(S.scissor),O=S.scissorTest}else L.copy(ye).multiplyScalar(G).floor(),B.copy(Fe).multiplyScalar(G).floor(),O=Ze;if(oe.bindFramebuffer(P.FRAMEBUFFER,U)&&V&&oe.drawBuffers(S,U),oe.viewport(L),oe.scissor(B),oe.setScissorTest(O),ae){let Re=me.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Re.__webglTexture,H)}else if(xe){let Re=me.get(S.texture),Be=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.__webglTexture,H||0,Be)}w=-1},this.readRenderTargetPixels=function(S,N,H,V,U,ae,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){oe.bindFramebuffer(P.FRAMEBUFFER,Te);try{let Re=S.texture,Be=Re.format,Ve=Re.type;if(!ve.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&H>=0&&H<=S.height-U&&P.readPixels(N,H,V,U,Ue.convert(Be),Ue.convert(Ve),ae)}finally{let Re=C!==null?me.get(C).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,V,U,ae,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=me.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Re=S.texture,Be=Re.format,Ve=Re.type;if(!ve.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-V&&H>=0&&H<=S.height-U){oe.bindFramebuffer(P.FRAMEBUFFER,Te);let Ce=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),P.readPixels(N,H,V,U,Ue.convert(Be),Ue.convert(Ve),0);let Je=C!==null?me.get(C).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,Je);let at=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _m(P,at,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(Ce),P.deleteSync(at),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,H=0){S.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-H),U=Math.floor(S.image.width*V),ae=Math.floor(S.image.height*V),xe=N!==null?N.x:0,Te=N!==null?N.y:0;A.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,xe,Te,U,ae),oe.unbindTexture()},this.copyTextureToTexture=function(S,N,H=null,V=null,U=0){S.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,H=null);let ae,xe,Te,Re,Be,Ve,Ce,Je,at,lt=S.isCompressedTexture?S.mipmaps[U]:S.image;H!==null?(ae=H.max.x-H.min.x,xe=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,Re=H.min.x,Be=H.min.y,Ve=H.isBox3?H.min.z:0):(ae=lt.width,xe=lt.height,Te=lt.depth||1,Re=0,Be=0,Ve=0),V!==null?(Ce=V.x,Je=V.y,at=V.z):(Ce=0,Je=0,at=0);let Bt=Ue.convert(N.format),et=Ue.convert(N.type),Pe;N.isData3DTexture?(A.setTexture3D(N,0),Pe=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Pe=P.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Pe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let xn=P.getParameter(P.UNPACK_ROW_LENGTH),tt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),tn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ri=P.getParameter(P.UNPACK_SKIP_ROWS),Ht=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let Rs=S.isDataArrayTexture||S.isData3DTexture,ht=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let hn=me.get(S),Cs=me.get(N),qt=me.get(hn.__renderTarget),On=me.get(Cs.__renderTarget);oe.bindFramebuffer(P.READ_FRAMEBUFFER,qt.__webglFramebuffer),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Fn=0;Fn<Te;Fn++)Rs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(S).__webglTexture,U,Ve+Fn),S.isDepthTexture?(ht&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(N).__webglTexture,U,at+Fn),P.blitFramebuffer(Re,Be,ae,xe,Ce,Je,ae,xe,P.DEPTH_BUFFER_BIT,P.NEAREST)):ht?P.copyTexSubImage3D(Pe,U,Ce,Je,at+Fn,Re,Be,ae,xe):P.copyTexSubImage2D(Pe,U,Ce,Je,at+Fn,Re,Be,ae,xe);oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ht?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Pe,U,Ce,Je,at,ae,xe,Te,Bt,et,lt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Pe,U,Ce,Je,at,ae,xe,Te,Bt,lt.data):P.texSubImage3D(Pe,U,Ce,Je,at,ae,xe,Te,Bt,et,lt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,U,Ce,Je,ae,xe,Bt,et,lt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,U,Ce,Je,lt.width,lt.height,Bt,lt.data):P.texSubImage2D(P.TEXTURE_2D,U,Ce,Je,ae,xe,Bt,et,lt);P.pixelStorei(P.UNPACK_ROW_LENGTH,xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,tn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ri),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht),U===0&&N.generateMipmaps&&P.generateMipmap(Pe),oe.unbindTexture()},this.copyTextureToTexture3D=function(S,N,H=null,V=null,U=0){return S.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,H,V,U)},this.initRenderTarget=function(S){me.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,oe.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var ds=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mn=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=$t()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new R,_i=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qs=class extends zt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gi,Ns=new R,Wi=new R,Xi=new R,qi=new te,Us=new te,Od=new Le,kr=new R,Os=new R,zr=new R,Gu=new te,Yo=new te,Wu=new te,pa=class extends ct{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ps(t,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new _i(n,3,0,!1)),Gi.setAttribute("uv",new _i(n,2,3,!1))}this.geometry=Gi,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Hr(kr.set(-.5,-.5,0),Xi,a,Wi,i,r),Hr(Os.set(.5,-.5,0),Xi,a,Wi,i,r),Hr(zr.set(.5,.5,0),Xi,a,Wi,i,r),Gu.set(0,0),Yo.set(1,0),Wu.set(1,1);let o=e.ray.intersectTriangle(kr,Os,zr,!1,Ns);if(o===null&&(Hr(Os.set(-.5,.5,0),Xi,a,Wi,i,r),Yo.set(0,1),o=e.ray.intersectTriangle(kr,zr,Os,!1,Ns),o===null))return;let c=e.ray.origin.distanceTo(Ns);c<e.near||c>e.far||t.push({distance:c,point:Ns.clone(),uv:Xn.getInterpolation(Ns,kr,Os,zr,Gu,Yo,Wu,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hr(s,e,t,n,i,r){qi.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Us.x=r*qi.x-i*qi.y,Us.y=i*qi.x+r*qi.y):Us.copy(qi),s.copy(e),s.x+=Us.x,s.y+=Us.y,s.applyMatrix4(Od)}var Xu=new R,qu=new Qe,ju=new Qe,xy=new R,Yu=new Le,Vr=new R,$o=new Xt,$u=new Le,Zo=new hs,fa=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(i),e.ray.intersectsSphere($o)!==!1&&($u.copy(i).invert(),Zo.copy(e.ray).applyMatrix4($u),!(this.boundingBox!==null&&Zo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qu.fromBufferAttribute(i.attributes.skinIndex,e),ju.fromBufferAttribute(i.attributes.skinWeight,e),Xu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ju.getComponent(r);if(a!==0){let o=qu.getComponent(r);Yu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(xy.copy(Xu).applyMatrix4(Yu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},er=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},ma=class extends Tt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Dt,h=Dt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zu=new Le,vy=new Le,ga=class s{constructor(e=[],t=[]){this.uuid=$t(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:vy;Zu.multiplyMatrices(o,t[r]),Zu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ma(t,e,e,Yt,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new er),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Mi=class extends rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new Le,Ku=new Le,Gr=[],Ju=new xt,yy=new Le,Fs=new ze,Bs=new Xt,fs=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ju.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Bs.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ji),Ku.multiplyMatrices(n,ji),Fs.matrixWorld=Ku,Fs.raycast(e,Gr);for(let a=0,o=Gr.length;a<o;a++){let c=Gr[a];c.instanceId=r,c.object=this,t.push(c)}Gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(i*this.count),i,this.count,Rl,on));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var tr=class extends zt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new R,va=new R,Qu=new Le,ks=new hs,Wr=new Xt,Ko=new R,ed=new R,ms=class extends ct{constructor(e=new vt,t=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xa.fromBufferAttribute(t,i-1),va.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xa.distanceTo(va);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;Qu.copy(i).invert(),ks.copy(e.ray).applyMatrix4(Qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),y=h.getX(x+1),b=Xr(this,e,ks,c,f,y);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Xr(this,e,ks,c,x,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){let f=Xr(this,e,ks,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Xr(this,e,ks,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xr(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(xa.fromBufferAttribute(a,i),va.fromBufferAttribute(a,r),t.distanceSqToSegment(xa,va,Ko,ed)>n)return;Ko.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ko);if(!(c<e.near||c>e.far))return{distance:c,point:ed.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var td=new R,nd=new R,ya=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)td.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+td.distanceTo(nd);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},nr=class extends zt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new Le,il=new hs,qr=new Xt,jr=new R,_a=class extends ct{constructor(e=new vt,t=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;id.copy(i).invert(),il.copy(e.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);jr.fromBufferAttribute(u,m),sd(jr,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)jr.fromBufferAttribute(u,g),sd(jr,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(s,e,t,n,i,r,a){let o=il.distanceSqToPoint(s);if(o<t){let c=new R;il.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ir=class extends Tt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(a-h)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new te:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],r=[],a=[],o=new R,c=new Le;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Et(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Et(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends Kt{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends sr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nl(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Yr=new R,Jo=new Nl,Qo=new Nl,ec=new Nl,rl=class extends Kt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Yr.subVectors(i[0],i[1]).add(i[0]),l=Yr);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Qo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Qo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Jo.calc(c),Qo.calc(c),ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function by(s,e){let t=1-s;return t*t*e}function _y(s,e){return 2*(1-s)*s*e}function My(s,e){return s*s*e}function js(s,e,t,n){return by(s,e)+_y(s,t)+My(s,n)}function wy(s,e){let t=1-s;return t*t*t*e}function Sy(s,e){let t=1-s;return 3*t*t*s*e}function Ey(s,e){return 3*(1-s)*s*s*e}function Ay(s,e){return s*s*s*e}function Ys(s,e,t,n,i){return wy(s,e)+Sy(s,t)+Ey(s,n)+Ay(s,i)}var Ma=class extends Kt{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,i.x,r.x,a.x,o.x),Ys(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Kt{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,i.x,r.x,a.x,o.x),Ys(e,i.y,r.y,a.y,o.y),Ys(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends Kt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Kt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Kt{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(js(e,i.x,r.x,a.x),js(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Kt{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(js(e,i.x,r.x,a.x),js(e,i.y,r.y,a.y),js(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(rd(o,c.x,l.x,h.x,u.x),rd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new te().fromArray(i))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:Ma,CubicBezierCurve3:al,EllipseCurve:sr,LineCurve:wa,LineCurve3:ol,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:cl,SplineCurve:Ea}),hl=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ll[i.type]().fromJSON(i))}return this}},gs=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Sa(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ma(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new sr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Kn=class s extends vt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2));function y(){let v=new R,I=new R,E=0,T=(t-e)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,L=M*(t-e)+e;for(let B=0;B<=i;B++){let O=B/i,F=O*c+o,W=Math.sin(F),z=Math.cos(F);I.x=L*W,I.y=-M*n+m,I.z=L*z,u.push(I.x,I.y,I.z),v.set(W,T,z).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-M),w.push(g++)}x.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){let M=x[w][C],L=x[w+1][C],B=x[w+1][C+1],O=x[w][C+1];(e>0||w!==0)&&(h.push(M,L,O),E+=3),(t>0||w!==r-1)&&(h.push(L,B,O),E+=3)}l.addGroup(f,E,0),f+=E}function b(v){let I=g,E=new te,T=new R,C=0,w=v===!0?e:t,M=v===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let L=g;for(let B=0;B<=i;B++){let F=B/i*c+o,W=Math.cos(F),z=Math.sin(F);T.x=w*z,T.y=m*M,T.z=w*W,u.push(T.x,T.y,T.z),d.push(0,M,0),E.x=W*.5+.5,E.y=z*.5*M+.5,p.push(E.x,E.y),g++}for(let B=0;B<i;B++){let O=I+B,F=L+B;v===!0?h.push(F,F+1,O):h.push(F+1,F,O),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rr=class extends gs{constructor(e){super(e),this.uuid=$t(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new gs().fromJSON(i))}return this}},Ty={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Fd(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Ly(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return ar(r,a,t,o,c,p,0),a}};function Fd(s,e,t,n,i){let r,a;if(i===Gy(s,e,t,n)>0)for(r=e;r<t;r+=n)a=ad(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=ad(r,s[r],s[r+1],a);return a&&Ba(a,a.next)&&(cr(a),a=a.next),a}function wi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ba(t,t.next)||dt(t.prev,t,t.next)===0)){if(cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Fy(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Cy(s,n,i,r):Ry(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),cr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Py(wi(s),e,t),ar(s,e,t,n,i,r,2)):a===2&&Iy(s,e,t,n,i,r):ar(wi(s),e,t,n,i,r,1);break}}}function Ry(s){let e=s.prev,t=s,n=s.next;if(dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Zi(i,o,r,c,a,l,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cy(s,e,t,n){let i=s.prev,r=s,a=s.next;if(dt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=ul(p,g,e,t,n),y=ul(x,m,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=f&&v&&v.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&Zi(o,h,c,u,l,d,b.x,b.y)&&dt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Zi(o,h,c,u,l,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&Zi(o,h,c,u,l,d,b.x,b.y)&&dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Zi(o,h,c,u,l,d,v.x,v.y)&&dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Py(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Ba(i,r)&&Bd(i,n,n.next,r)&&or(i,r)&&or(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),cr(n),cr(n.next),n=s=r),n=n.next}while(n!==s);return wi(n)}function Iy(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zy(a,o)){let c=kd(a,o);a=wi(a,a.next),c=wi(c,c.next),ar(a,e,t,n,i,r,0),ar(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ly(s,e,t,n){let i=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Fd(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(ky(l));for(i.sort(Dy),r=0;r<i.length;r++)t=Ny(i[r],t);return t}function Dy(s,e){return s.x-e.x}function Ny(s,e){let t=Uy(s,e);if(!t)return e;let n=kd(t,s);return wi(n,n.next),wi(t,t.next)}function Uy(s,e){let t=e,n=-1/0,i,r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Zi(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),or(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Oy(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Oy(s,e){return dt(s.prev,s,e.prev)<0&&dt(e.next,s,s.next)<0}function Fy(s,e,t,n){let i=s;do i.z===0&&(i.z=ul(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,By(i)}function By(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function ul(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ky(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Zi(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function zy(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Hy(s,e)&&(or(s,e)&&or(e,s)&&Vy(s,e)&&(dt(s.prev,s,e.prev)||dt(s,e.prev,e))||Ba(s,e)&&dt(s.prev,s,s.next)>0&&dt(e.prev,e,e.next)>0)}function dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ba(s,e){return s.x===e.x&&s.y===e.y}function Bd(s,e,t,n){let i=Zr(dt(s,e,t)),r=Zr(dt(s,e,n)),a=Zr(dt(t,n,s)),o=Zr(dt(t,n,e));return!!(i!==r&&a!==o||i===0&&$r(s,t,e)||r===0&&$r(s,n,e)||a===0&&$r(t,s,n)||o===0&&$r(t,e,n))}function $r(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Zr(s){return s>0?1:s<0?-1:0}function Hy(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Bd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function or(s,e){return dt(s.prev,s,s.next)<0?dt(s,e,s.next)>=0&&dt(s,s.prev,e)>=0:dt(s,e,s.prev)<0||dt(s,s.next,e)<0}function Vy(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function kd(s,e){let t=new dl(s.i,s.x,s.y),n=new dl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ad(s,e,t,n){let i=new dl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gy(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var $s=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];od(e),cd(n,e);let a=e.length;t.forEach(od);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,cd(n,t[c]);let o=Ty.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function od(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function cd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Aa=class s extends vt{constructor(e=new rr([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new bt(i,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Wy,b,v=!1,I,E,T,C;f&&(b=f.getSpacedPoints(h),v=!0,d=!1,I=f.computeFrenetFrames(h,!1),E=new R,T=new R,C=new R),d||(m=0,p=0,g=0,x=0);let w=o.extractPoints(l),M=w.shape,L=w.holes;if(!$s.isClockWise(M)){M=M.reverse();for(let Z=0,ie=L.length;Z<ie;Z++){let P=L[Z];$s.isClockWise(P)&&(L[Z]=P.reverse())}}let O=$s.triangulateShape(M,L),F=M;for(let Z=0,ie=L.length;Z<ie;Z++){let P=L[Z];M=M.concat(P)}function W(Z,ie,P){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ie,P)}let z=M.length,ee=O.length;function G(Z,ie,P){let le,J,ve,oe=Z.x-ie.x,De=Z.y-ie.y,me=P.x-Z.x,A=P.y-Z.y,_=oe*oe+De*De,k=oe*A-De*me;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(_),K=Math.sqrt(me*me+A*A),j=ie.x-De/q,Se=ie.y+oe/q,he=P.x-A/K,pe=P.y+me/K,Xe=((he-j)*A-(pe-Se)*me)/(oe*A-De*me);le=j+oe*Xe-Z.x,J=Se+De*Xe-Z.y;let Q=le*le+J*J;if(Q<=2)return new te(le,J);ve=Math.sqrt(Q/2)}else{let q=!1;oe>Number.EPSILON?me>Number.EPSILON&&(q=!0):oe<-Number.EPSILON?me<-Number.EPSILON&&(q=!0):Math.sign(De)===Math.sign(A)&&(q=!0),q?(le=-De,J=oe,ve=Math.sqrt(_)):(le=oe,J=De,ve=Math.sqrt(_/2))}return new te(le/ve,J/ve)}let se=[];for(let Z=0,ie=F.length,P=ie-1,le=Z+1;Z<ie;Z++,P++,le++)P===ie&&(P=0),le===ie&&(le=0),se[Z]=G(F[Z],F[P],F[le]);let ce=[],ye,Fe=se.concat();for(let Z=0,ie=L.length;Z<ie;Z++){let P=L[Z];ye=[];for(let le=0,J=P.length,ve=J-1,oe=le+1;le<J;le++,ve++,oe++)ve===J&&(ve=0),oe===J&&(oe=0),ye[le]=G(P[le],P[ve],P[oe]);ce.push(ye),Fe=Fe.concat(ye)}for(let Z=0;Z<m;Z++){let ie=Z/m,P=p*Math.cos(ie*Math.PI/2),le=g*Math.sin(ie*Math.PI/2)+x;for(let J=0,ve=F.length;J<ve;J++){let oe=W(F[J],se[J],le);re(oe.x,oe.y,-P)}for(let J=0,ve=L.length;J<ve;J++){let oe=L[J];ye=ce[J];for(let De=0,me=oe.length;De<me;De++){let A=W(oe[De],ye[De],le);re(A.x,A.y,-P)}}}let Ze=g+x;for(let Z=0;Z<z;Z++){let ie=d?W(M[Z],Fe[Z],Ze):M[Z];v?(T.copy(I.normals[0]).multiplyScalar(ie.x),E.copy(I.binormals[0]).multiplyScalar(ie.y),C.copy(b[0]).add(T).add(E),re(C.x,C.y,C.z)):re(ie.x,ie.y,0)}for(let Z=1;Z<=h;Z++)for(let ie=0;ie<z;ie++){let P=d?W(M[ie],Fe[ie],Ze):M[ie];v?(T.copy(I.normals[Z]).multiplyScalar(P.x),E.copy(I.binormals[Z]).multiplyScalar(P.y),C.copy(b[Z]).add(T).add(E),re(C.x,C.y,C.z)):re(P.x,P.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let ie=Z/m,P=p*Math.cos(ie*Math.PI/2),le=g*Math.sin(ie*Math.PI/2)+x;for(let J=0,ve=F.length;J<ve;J++){let oe=W(F[J],se[J],le);re(oe.x,oe.y,u+P)}for(let J=0,ve=L.length;J<ve;J++){let oe=L[J];ye=ce[J];for(let De=0,me=oe.length;De<me;De++){let A=W(oe[De],ye[De],le);v?re(A.x,A.y+b[h-1].y,b[h-1].x+P):re(A.x,A.y,u+P)}}}Y(),ne();function Y(){let Z=i.length/3;if(d){let ie=0,P=z*ie;for(let le=0;le<ee;le++){let J=O[le];we(J[2]+P,J[1]+P,J[0]+P)}ie=h+m*2,P=z*ie;for(let le=0;le<ee;le++){let J=O[le];we(J[0]+P,J[1]+P,J[2]+P)}}else{for(let ie=0;ie<ee;ie++){let P=O[ie];we(P[2],P[1],P[0])}for(let ie=0;ie<ee;ie++){let P=O[ie];we(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}n.addGroup(Z,i.length/3-Z,0)}function ne(){let Z=i.length/3,ie=0;Me(F,ie),ie+=F.length;for(let P=0,le=L.length;P<le;P++){let J=L[P];Me(J,ie),ie+=J.length}n.addGroup(Z,i.length/3-Z,1)}function Me(Z,ie){let P=Z.length;for(;--P>=0;){let le=P,J=P-1;J<0&&(J=Z.length-1);for(let ve=0,oe=h+m*2;ve<oe;ve++){let De=z*ve,me=z*(ve+1),A=ie+le+De,_=ie+J+De,k=ie+J+me,q=ie+le+me;Oe(A,_,k,q)}}}function re(Z,ie,P){c.push(Z),c.push(ie),c.push(P)}function we(Z,ie,P){Ie(Z),Ie(ie),Ie(P);let le=i.length/3,J=y.generateTopUV(n,i,le-3,le-2,le-1);$e(J[0]),$e(J[1]),$e(J[2])}function Oe(Z,ie,P,le){Ie(Z),Ie(ie),Ie(le),Ie(ie),Ie(P),Ie(le);let J=i.length/3,ve=y.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);$e(ve[0]),$e(ve[1]),$e(ve[3]),$e(ve[1]),$e(ve[2]),$e(ve[3])}function Ie(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function $e(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ll[i.type]().fromJSON(i)),new s(n,e.options)}},Wy={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new te(r,a),new te(o,c),new te(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],p=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new te(a,1-c),new te(l,1-u),new te(d,1-g),new te(x,1-f)]:[new te(o,1-c),new te(h,1-u),new te(p,1-g),new te(m,1-f)]}};function Xy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class s extends vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],b=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let E=I/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-b),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let b=h[f][y+1],v=h[f][y],I=h[f+1][y],E=h[f+1][y+1];(f!==0||a>0)&&p.push(b,v,E),(f!==n-1||c<Math.PI)&&p.push(v,I,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class extends zt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ad,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},je=class extends Rt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Kr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function jy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ld(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function zd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Jn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends Jn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,o=2*t-n;break;case $h:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:a=e,c=2*n-t;break;case $h:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+y*a[l+I]+b*a[c+I]+v*a[u+I];return r}},fl=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ml=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&qy(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=cs;var Qn=class extends Jt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=os;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Jt{};Ra.prototype.ValueTypeName="color";var Cn=class extends Jt{};Cn.prototype.ValueTypeName="number";var gl=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pn=class extends Jt{InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Pn.prototype.ValueTypeName="quaternion";Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Jt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=os;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends Jt{};In.prototype.ValueTypeName="vector";var Ca=class{constructor(e="",t=-1,n=[],i=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$t(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push($y(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Jt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=jy(c);c=ld(c,1,h),l=ld(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Cn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];zd(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];m.push(b.time),f.push(b.morphTarget===x?1:0)}i.push(new Cn(".morphTargetInfluence["+x+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(In,p+".position",d,"pos",i),n(Pn,p+".quaternion",d,"rot",i),n(In,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Yy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cn;case"vector":case"vector2":case"vector3":case"vector4":return In;case"color":return Ra;case"quaternion":return Pn;case"bool":case"boolean":return Qn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function $y(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yy(s.type);if(s.times===void 0){let t=[],n=[];zd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var qn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},xl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Zy=new xl,ln=class{constructor(e){this.manager=e!==void 0?e:Zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var wn={},vl=class extends Error{constructor(e,t){super(e),this.response=t}},ti=class extends ln{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(wn[e]!==void 0){wn[e].push({onLoad:t,onProgress:n,onError:i});return}wn[e]=[],wn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=wn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:b,value:v})=>{if(b)f.close();else{x+=v.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,T=h.length;E<T;E++){let C=h[E];C.onProgress&&C.onProgress(I)}f.enqueue(v),y()}},b=>{f.error(b)})}}});return new Response(m)}else throw new vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{qn.add(e,l);let h=wn[e];delete wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=wn[e];if(h===void 0)throw this.manager.itemError(e),l;delete wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var yl=class extends ln{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Js("img");function c(){h(),qn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Pa=class extends ln{constructor(e){super(e)}load(e,t,n,i){let r=new Tt,a=new yl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},xs=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vs=class extends xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new Le,hd=new R,ud=new R,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(hd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bl=class extends lr{constructor(){super(new ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ia=class extends xs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dd=new Le,zs=new R,nc=new R,_l=class extends lr{constructor(){super(new ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(zs),nc.copy(n.position),nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nc),n.updateMatrixWorld(),i.makeTranslation(-zs.x,-zs.y,-zs.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}},ys=class extends xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ml=class extends lr{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ni=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var La=class extends ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),qn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qn.add(e,c),r.manager.itemStart(e)}};var Ul="\\[\\]\\.:\\/",Ky=new RegExp("["+Ul+"]","g"),Ol="[^"+Ul+"]",Jy="[^"+Ul.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",Ol),eb=/(WCOD+)?/.source.replace("WCOD",Jy),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),ib=new RegExp("^"+Qy+eb+tb+nb+"$"),sb=["material","materials","bones","map"],wl=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(e){let t=ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=wl;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Vd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new vt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let g=Hd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Hd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rt(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Fl(s,e){if(e===Ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ur||e===Ua){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ur)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ka=class extends ln{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ni.extractUrlBase(e);a=ni.resolveURL(l,this.path)}else a=ni.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ti(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jd){try{a[Ye.KHR_BINARY_GLTF]=new rh(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new dh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:a[u]=new Vl;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[u]=new ah(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[u]=new oh;break;case Ye.KHR_MESH_QUANTIZATION:a[u]=new ch;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function rb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hl=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ct);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ln(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ys(h),l.distance=u;break;case"spot":l=new Ia(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vl=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ct),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(i)}},Gl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(o,o)}return Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ql=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ct)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ut)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Yl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],Ct),Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Kl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],Ct),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,ut)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},th=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ih=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},sh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Qt.TRIANGLES&&l.mode!==Qt.TRIANGLE_STRIP&&l.mode!==Qt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let x=new Le,m=new R,f=new Wt,y=new R(1,1,1),b=new fs(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,x.compose(m,f,y));for(let v in c)if(v==="_COLOR_0"){let I=c[v];b.instanceColor=new Mi(I.array,I.itemSize,I.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);ct.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},jd="glTF",dr=12,Gd={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-dr,r=new DataView(e,dr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Gd.JSON){let l=new Uint8Array(e,dr+a,o);this.content=n.decode(l)}else if(c===Gd.BIN){let l=dr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ah=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=hh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=hh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=_s[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(p)},o,l,Ct,d)})})}},oh=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ch=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},za=class extends Jn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,x=g-l,m=-2*p+3*d,f=p-d,y=1-m,b=f-d+u;for(let v=0;v!==o;v++){let I=a[x+v+o],E=a[x+v+c]*h,T=a[g+v+o],C=a[g+v]*h;r[v]=y*I+b*E+m*T+f*C}return r}},ab=new Wt,lh=class extends za{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ab.fromArray(r).normalize().toArray(r),r}},Qt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wd={9728:Dt,9729:kt,9984:Sl,9985:Gs,9986:Yi,9987:dn},Xd={33071:An,33648:Zs,10497:mi},Bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ob={CUBICSPLINE:void 0,LINEAR:cs,STEP:os},kl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),s.DefaultMaterial}function Ai(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lb(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function hb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ub(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zl(t.attributes):e=s.indices+":"+zl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+zl(s.targets[n]);return e}function zl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function uh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function db(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pb=new Le,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Pa(this.options.manager):this.textureLoader=new La(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ti(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ai(r,o,i),Dn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ni.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Bl[i.type],o=_s[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new rt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bl[i.type],l=_s[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,b=t.cache.get(y);b||(x=new l(o,f*p,i.count*p/h),b=new ps(x,p/h),t.cache.add(y,b)),m=new _i(b,c,d%p/h,g)}else o===null?x=new l(i.count*c):x=new l(o,d,i.count*c),m=new rt(x,c,g);if(i.sparse!==void 0){let f=Bl.SCALAR,y=_s[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,I=new y(a[1],b,i.sparse.count*f),E=new l(a[2],v,i.sparse.count*c);o!==null&&(m=new rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=I.length;T<C;T++){let w=I[T];if(m.setX(w,E[T*c]),c>=2&&m.setY(w,E[T*c+1]),c>=3&&m.setZ(w,E[T*c+2]),c>=4&&m.setW(w,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wd[d.magFilter]||kt,h.minFilter=Wd[d.minFilter]||dn,h.wrapS=Xd[d.wrapS]||mi,h.wrapT=Xd[d.wrapT]||mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==kt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Tt(x);m.needsUpdate=!0,d(m)}),t.load(ni.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Dn(u,a),u.userData.mimeType=a.mimeType||db(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new nr,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new tr,zt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ct),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mt);let h=r.alphaMode||kl.OPAQUE;if(h===kl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===kl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Nt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],Ct)}return r.emissiveTexture!==void 0&&a!==Nt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Dn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ai(i,u,r),u})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return qd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=ub(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=qd(new vt,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?cb(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[p],f,y=l[p];if(m.mode===Qt.TRIANGLES||m.mode===Qt.TRIANGLE_STRIP||m.mode===Qt.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new fa(x,y):new ze(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Qt.TRIANGLE_STRIP?f.geometry=Fl(f.geometry,Ua):m.mode===Qt.TRIANGLE_FAN&&(f.geometry=Fl(f.geometry,ur));else if(m.mode===Qt.LINES)f=new ya(x,y);else if(m.mode===Qt.LINE_STRIP)f=new ms(x,y);else if(m.mode===Qt.LINE_LOOP)f=new ba(x,y);else if(m.mode===Qt.POINTS)f=new _a(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&hb(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Dn(f,r),m.extensions&&Ai(i,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Ai(i,u[0],r),u[0];let d=new gt;r.extensions&&Ai(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ft(Ut.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Le;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ga(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let y=0,b=d.length;y<b;y++){let v=d[y],I=p[y],E=g[y],T=x[y],C=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,I,E,T,C);if(w)for(let M=0;M<w.length;M++)f.push(w[M])}return new Ca(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,pb)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new er:l.length>1?h=new gt:l.length===1?h=l[0]:h=new ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Dn(h,r),r.extensions&&Ai(n,h,r),r.matrix!==void 0){let u=new Le;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new gt;n.name&&(r.name=i.createUniqueName(n.name)),Dn(r,n),n.extensions&&Ai(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof zt||d instanceof Tt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];ii[r.path]===ii.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ii[r.path]){case ii.weights:l=Cn;break;case ii.rotation:l=Pn;break;case ii.position:case ii.scale:l=In;break;default:n.itemSize===1?l=Cn:l=In;break}let h=i.interpolation!==void 0?ob[i.interpolation]:cs,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+ii[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pn?lh:za;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fb(s,e,t){let n=e.attributes,i=new xt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=uh(_s[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=uh(_s[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Xt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function qd(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return qe.workingColorSpace!==Ct&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Dn(s,e),fb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?lb(s,e.targets,t):s})}var ph=new WeakMap,Ha=class extends ln{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new ti(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,ut,n).catch(n)}decodeDracoFile(e,t,n,i,r=Ct,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(ph.has(e)){let c=ph.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(i=c,new Promise((l,h)=>{i._callbacks[r]={resolve:l,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),ph.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new vt;e.index&&t.setIndex(new rt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let i=e.attributes[n],r=i.name,a=i.array,o=i.itemSize,c=new rt(a,o);r==="color"&&(this._assignVertexColorSpace(c,i.vertexColorSpace),c.normalized=!(a instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==ut)return;let n=new Ae;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),qe.toWorkingColorSpace(n,ut),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new ti(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=mb.toString(),a=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let a=r.data;switch(a.type){case"decode":i._callbacks[a.id].resolve(a);break;case"error":i._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function mb(){let s,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":s=o.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let p=t(u,d,new Int8Array(c),l),g=p.attributes.map(x=>x.array.buffer);p.index&&g.push(p.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:p},g)}catch(p){console.error(p),self.postMessage({type:"error",id:o.id,error:p.message})}finally{u.destroy(d)}});break}};function t(a,o,c,l){let h=l.attributeIDs,u=l.attributeTypes,d,p,g=o.GetEncodedGeometryType(c);if(g===a.TRIANGULAR_MESH)d=new a.Mesh,p=o.DecodeArrayToMesh(c,c.byteLength,d);else if(g===a.POINT_CLOUD)d=new a.PointCloud,p=o.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!p.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+p.error_msg());let x={index:null,attributes:[]};for(let m in h){let f=self[u[m]],y,b;if(l.useUniqueIDs)b=h[m],y=o.GetAttributeByUniqueId(d,b);else{if(b=o.GetAttributeId(d,a[h[m]]),b===-1)continue;y=o.GetAttribute(d,b)}let v=i(a,o,d,m,f,y);m==="color"&&(v.vertexColorSpace=l.vertexColorSpace),x.attributes.push(v)}return g===a.TRIANGULAR_MESH&&(x.index=n(a,o,d)),a.destroy(d),x}function n(a,o,c){let h=c.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(c,u,d);let p=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:p,itemSize:1}}function i(a,o,c,l,h,u){let d=u.num_components(),g=c.num_points()*d,x=g*h.BYTES_PER_ELEMENT,m=r(a,h),f=a._malloc(x);o.GetAttributeDataArrayForAllPoints(c,u,m,x,f);let y=new h(a.HEAPF32.buffer,f,g).slice();return a._free(f),{name:l,array:y,itemSize:d}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var Va=class extends mn{constructor(){super();let e=new xi;e.deleteAttribute("uv");let t=new Rt({side:At}),n=new Rt,i=new ys(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ze(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ze(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ze(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ze(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ze(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ze(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ze(e,Ms(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new ze(e,Ms(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ze(e,Ms(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new ze(e,Ms(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ze(e,Ms(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new ze(e,Ms(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ms(s){let e=new Nt;return e.color.setScalar(s),e}function Yd(s,e){let t=s.index?s.toNonIndexed():s.clone(),n=t.getAttribute("position"),i=n.count,r=Math.cos(e),a=new R,o=new R,c=new R,l=new R,h=new R,u=new Float32Array(i),d=new Float32Array(i/3),p=f=>`${Math.round(n.getX(f)*1e5)},${Math.round(n.getY(f)*1e5)},${Math.round(n.getZ(f)*1e5)}`,g=new Map;for(let f=0;f<i/3;f++){a.fromBufferAttribute(n,f*3),o.fromBufferAttribute(n,f*3+1),c.fromBufferAttribute(n,f*3+2),l.subVectors(o,a),h.subVectors(c,a),l.cross(h);let y=l.length();d[f]=y/2,y>0&&l.divideScalar(y),u[f*3]=l.x,u[f*3+1]=l.y,u[f*3+2]=l.z;for(let b=0;b<3;b++){let v=p(f*3+b),I=g.get(v);I||g.set(v,I=[]),I.push(f)}}let x=new Float32Array(i*3),m=new R;for(let f=0;f<i/3;f++){let y=u[f*3],b=u[f*3+1],v=u[f*3+2];for(let I=0;I<3;I++){m.set(0,0,0);for(let E of g.get(p(f*3+I))){let T=u[E*3],C=u[E*3+1],w=u[E*3+2];y*T+b*C+v*w>=r&&(m.x+=T*d[E],m.y+=C*d[E],m.z+=w*d[E])}m.lengthSq()===0&&m.set(y,b,v),m.normalize(),x.set([m.x,m.y,m.z],(f*3+I)*3)}}return t.setAttribute("normal",new rt(x,3)),t}var gb={chassis:()=>new je({color:526603,metalness:.05,roughness:.42,envMapIntensity:.25}),acrylic:()=>$d(),acrylicWindow:()=>$d({base:.16,shininess:30}),propeller:()=>new je({color:2783432,metalness:.25,roughness:.4,clearcoat:.25}),thrusterBody:()=>new je({color:855826,metalness:.2,roughness:.42,clearcoat:.2}),steel:()=>new Rt({color:12698565,metalness:1,roughness:.3}),steelPolished:()=>new Rt({color:11843772,metalness:1,roughness:.12}),anodized:()=>new je({color:1382686,metalness:.6,roughness:.32,clearcoat:.3,envMapIntensity:.4}),rubber:()=>new Rt({color:723981,metalness:0,roughness:.75}),brass:()=>new Rt({color:12687947,metalness:1,roughness:.33}),lens:()=>new je({color:131845,metalness:.2,roughness:.08,clearcoat:1,envMapIntensity:.8}),logoBlue:()=>new je({color:872102,metalness:.2,roughness:.35,clearcoat:.3}),logoTeal:()=>new je({color:1477242,metalness:.2,roughness:.35,clearcoat:.3}),chassisGrey:()=>new je({color:11118500,metalness:.05,roughness:.5,clearcoat:.1,envMapIntensity:.3}),logoSky:()=>new je({color:4167887,metalness:.1,roughness:.4,clearcoat:.3}),logoPale:()=>new je({color:9227228,metalness:.1,roughness:.4,clearcoat:.3}),float:()=>Qd(new je({color:12566977,metalness:0,roughness:.55,clearcoat:.2,clearcoatRoughness:.45})),floatOccluded:()=>Qd(new je({color:12566977,metalness:0,roughness:.55,clearcoat:.2,clearcoatRoughness:.45,vertexColors:!0})),fiber:()=>new je({color:13225682,metalness:0,roughness:.34,clearcoat:1,clearcoatRoughness:.07}),fiberOccluded:()=>new je({color:13225682,metalness:0,roughness:.34,clearcoat:1,clearcoatRoughness:.07,vertexColors:!0}),titanium:()=>new Rt({color:12761776,metalness:1,roughness:.24,side:mt}),thrusterDuct:()=>new je({color:1382686,metalness:.6,roughness:.32,clearcoat:.3,envMapIntensity:.4,side:mt}),thrusterDuctBlue:()=>new je({color:3826356,metalness:0,roughness:.45,clearcoat:.2,side:mt}),thrusterBodyBoth:()=>new je({color:855826,metalness:.2,roughness:.42,clearcoat:.2,side:mt}),ertacetal:()=>new je({color:789775,metalness:0,roughness:.3,clearcoat:.25}),redCap:()=>new je({color:12850716,metalness:0,roughness:.45})};function $d({base:s=.03,shininess:e=120}={}){return new _t({uniforms:{uTint:{value:new Ae(10405088)}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uTint;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec3 n = normalize(vNormal);
        if (!gl_FrontFacing) n = -n;
        vec3 v = normalize(vView);
        float fresnel = pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), 3.0);
        vec3 light = normalize(vec3(-0.4, 0.8, 0.45)); // de arriba, en el espacio de la c\xE1mara
        float spec = pow(max(dot(reflect(-light, n), v), 0.0), ${e.toFixed(1)});
        vec3 color = uTint * fresnel * 0.9 + vec3(spec * 1.4);
        // El velo (base) por sobre el de siempre (0,03) ti\xF1e apenas el vidrio; el domo grande queda igual.
        gl_FragColor = vec4(color + uTint * ${(s-.03).toFixed(3)}, clamp(${s.toFixed(3)} + fresnel * 0.55 + spec, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,side:mt})}var gh=(s,e)=>Math.abs(s.r-e)<.03&&Math.abs(s.g-e)<.03&&Math.abs(s.b-e)<.03,xb=s=>gh(s,.45),Zd=s=>gh(s,.53),vb=s=>s.b>.9&&s.r<.15&&s.g<.2,fh=s=>s.r<.1&&(s.b>.4||s.g>.4),Kd=s=>s.r>.9&&s.g>.9&&s.b<.4,Nn=/maullin|petrohue|chacao.v2|ensamble.huinay|reloncavi|mc8.patagonia/,mh=s=>s.b>.8&&s.r<.2&&s.g<.3,yb=s=>s.r>.3&&s.r<.7&&s.g>.9&&s.b>.9,Jd={"mc-negro":"chassis","mc-acrilico":"acrylicWindow","mc-lente":"lens","mc-acero":"steel","mc-rojo":"redCap","mc-ertacetal":"ertacetal"},bb=Ut.degToRad(12),_b=new Set(["steel","steelPolished","brass","titanium"]),Mb=1.15,wb=new Set(["fiber","fiberOccluded"]),Sb=.7,Eb=new Set(["float","floatOccluded"]),Ab=.3;function Tb(s,e,t){return t&&_b.has(s)?(e.envMap=t,e.envMapIntensity=Mb,Rb(e)):t&&wb.has(s)?(e.envMap=t,e.envMapIntensity=Sb):t&&Eb.has(s)&&(e.envMap=t,e.envMapIntensity=Ab),e}var ep=`
float mcHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float mcNoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mcHash(i), mcHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(mcHash(i + vec3(0.0, 1.0, 0.0)), mcHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(mcHash(i + vec3(0.0, 0.0, 1.0)), mcHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(mcHash(i + vec3(0.0, 1.0, 1.0)), mcHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}`;function Rb(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMetalPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMetalPos = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMetalPos;${ep}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
// La veta fina se apaga cuando queda bajo el p\xEDxel (pernos chicos en pantalla): si no, titila al mover.
float brushFade = clamp(1.6 - length(fwidth(vMetalPos * 2200.0)), 0.0, 1.0);
float brush = mix(0.5, mcNoise(vMetalPos * vec3(60.0, 2200.0, 2200.0)), brushFade) * 0.6 + mcNoise(vMetalPos * vec3(15.0, 600.0, 600.0)) * 0.4;
roughnessFactor = clamp(roughnessFactor + (brush - 0.5) * 0.22, 0.05, 1.0);
diffuseColor.rgb *= 0.94 + 0.1 * brush;`)},s.customProgramCacheKey=()=>"mc-brushed-metal"}function Qd(s){return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFoamPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFoamPos = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFoamPos;${ep}
#define foamNoise mcNoise
// 1 mientras el detalle de esa frecuencia (ondas por metro) se ve entero; 0 cuando ya cae bajo el p\xEDxel.
// fwidth da cu\xE1ntas ondas cruzan un p\xEDxel; lo, hi: desde d\xF3nde se empieza a apagar y d\xF3nde ya no est\xE1.
float foamFade(float freq, float lo, float hi) {
  return 1.0 - smoothstep(lo, hi, length(fwidth(vFoamPos * freq)));
}
// Inclina la normal seg\xFAn la pendiente del relieve en pantalla (mismo m\xE9todo que el bumpMap de three.js).
vec3 foamPerturb(vec3 pos, vec3 n, float h, float faceDir) {
  vec3 sx = dFdx(pos); vec3 sy = dFdy(pos);
  vec3 r1 = cross(sy, n); vec3 r2 = cross(n, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - grad);
}`).replace("#include <color_fragment>",`#include <color_fragment>
// Manchas de la pintura: dos escalas (~10 cm y ~3 cm), \xB14 % y \xB13 % de tono.
// Cada detalle se apaga antes de quedar bajo el p\xEDxel: un relieve necesita al menos dos p\xEDxeles por onda, y un
// poro (una pinta de un cuarto de su celda), una celda de ocho. Si no, cae entre p\xEDxeles y titila al mecerse
// el ROV (en la portada, el ROV es chico: ah\xED se ve\xEDan pintas que aparec\xEDan y desaparec\xEDan).
float foamFadeFine = foamFade(760.0, 0.35, 0.7);
float foamPit = smoothstep(0.9, 0.97, foamNoise(vFoamPos * 420.0)) * foamFade(420.0, 0.18, 0.35);
diffuseColor.rgb *= (0.96 + 0.08 * foamNoise(vFoamPos * 9.0)) * (0.97 + 0.06 * foamNoise(vFoamPos * 35.0)) * (1.0 - 0.1 * foamPit);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
// Sin detalle, cada ruido vale su promedio (0,5): el brillo no cambia, solo deja de titilar.
float foamPeelFade = foamFade(140.0, 0.35, 0.7);
float foamPeel = mix(0.5, foamNoise(vFoamPos * 140.0), foamPeelFade);
float foamFine = mix(0.5, foamNoise(vFoamPos * 320.0), foamFade(320.0, 0.35, 0.7)) * 0.65 + mix(0.5, foamNoise(vFoamPos * 760.0), foamFadeFine) * 0.35;
roughnessFactor = clamp(roughnessFactor + (foamPeel - 0.5) * 0.1 + (foamFine - 0.5) * 0.06 + foamPit * 0.15, 0.0, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  // Piel de naranja (~7 mm), grano fino y poros hundidos (cada uno ya apagado si cae bajo el p\xEDxel).
  float foamH = foamPeel * 0.0004 + foamFine * 0.00025 - foamPit * 0.0003;
  normal = foamPerturb(-vViewPosition, normal, foamH, faceDirection);
}`)},s.customProgramCacheKey=()=>"mc-foam-paint",s}function Ga(s){let e=[];for(let t=s;t;t=t.parent)e.push(t.name||"");return e.join(" ").toLowerCase()}function Cb(s){return Math.abs(s.r-s.g)<.03&&Math.abs(s.g-s.b)<.03&&s.r>.15&&s.r<.4}function tp(s,{metalEnv:e=null}={}){let t={},n=o=>t[o]||(t[o]=Tb(o,gb[o](),e)),i=o=>{var c;return t[c=`cad-${o.getHexString()}`]||(t[c]=new je({color:o,metalness:.2,roughness:.4}))},r=[],a=new Map;s.traverse(o=>{if(!o.isMesh)return;let c=Ga(o),l=o.material,h=l.color?l.color.clone():new Ae(.5,.5,.5);if(Object.hasOwn(Jd,l.name))o.material=n(Jd[l.name]);else if(/dome-r4|wte4/.test(c))o.material=n("acrylic");else if(/(^| )mica/.test(c)){o.material=n("acrylic"),o.geometry.computeBoundingBox();let u=o.geometry.boundingBox;r.push({mesh:o,center:u.getCenter(new R),size:u.getSize(new R)})}else if(/camara-radcam/.test(c)&&/lens/.test(c))o.material=n("lens");else if(/camara-radcam/.test(c)&&!/screw|bolt/.test(c))o.material=n("chassis");else if(/screw|iso.14581|hexalobular|cheese.head/.test(c))o.material=n("steel");else if(Nn.test(c)&&/lumen-pcb-led/.test(c))o.material=t.led||(t.led=new Rt({color:16777215,emissive:14677247,emissiveIntensity:6})),o.geometry.computeBoundingBox(),r.push({mesh:o,center:o.geometry.boundingBox.getCenter(new R),size:o.geometry.boundingBox.getSize(new R)});else if(/reloncavi|mc8.patagonia/.test(c)&&/lumen/.test(c))Kd(h)?(o.material=t.led||(t.led=new Rt({color:16777215,emissive:14677247,emissiveIntensity:6})),o.geometry.computeBoundingBox(),r.push({mesh:o,center:o.geometry.boundingBox.getCenter(new R),size:o.geometry.boundingBox.getSize(new R)})):o.material=/polycarbonate/i.test(l.name)?n("acrylic"):gh(h,.75)?n("steel"):n("anodized");else if(/reloncavi/.test(c)&&/t500/.test(c)){let u=Math.abs(h.r-.65)<.04&&Math.abs(h.g-.62)<.04&&Math.abs(h.b-.59)<.04;o.material=h.b>.9&&h.g>.6&&h.r<.2?n("propeller"):n(u?"steel":"thrusterBody")}else if(/reloncavi/.test(c)&&/pieza/.test(c))o.material=fh(h)||mh(h)?n("logoBlue"):yb(h)?n("logoTeal"):n("chassis");else if(/reloncavi/.test(c)&&/abra[sz]adera/.test(c))o.material=n("steel");else if(/mc8.patagonia/.test(c)&&/pieza2/.test(c))o.material=mh(h)?n("logoSky"):fh(h)?n("logoPale"):n("chassisGrey");else if(/mc8.patagonia/.test(c)&&/pieza|soporte.luces/.test(c))o.material=n("chassis");else if(/mc8.patagonia/.test(c)&&/abrazadera/.test(c))o.material=n("steel");else if(/mc8.patagonia/.test(c)&&/(^| )tapa-\d/.test(c))o.material=n("anodized");else if(/chacao.v2/.test(c)&&/abrazadera/.test(c))o.material=n("ertacetal");else if(/chacao.v2/.test(c)&&/manilla/.test(c))o.material=n("steel");else if(Nn.test(c)&&/w170/.test(c))o.material=/tobera/.test(l.name)?n("thrusterDuct"):n("titanium");else if(Nn.test(c)&&/thruster_dwt/.test(c)&&/tobera|cuerpo/.test(l.name))o.material=/tobera/.test(l.name)?n("thrusterDuctBlue"):n("thrusterBodyBoth");else if(Nn.test(c)&&/t200|thruster_dwt/.test(c))o.material=/steel/i.test(l.name)?n("steel"):n("thrusterBody");else if(/ensamble.huinay/.test(c)&&/flotabilidad/.test(c))o.material=o.geometry.attributes.color?n("fiberOccluded"):n("fiber");else if(/ensamble.huinay/.test(c)&&/cilindro.c.mara/.test(c))o.material=n("chassis");else if(/ensamble.huinay/.test(c)&&/tapa.conectores|cilindro.hueco/.test(c))o.material=n("anodized");else if(/ensamble.huinay/.test(c)&&/(^| )eje-/.test(c))o.material=n("steelPolished");else if(/ensamble.huinay/.test(c)&&/steel/i.test(l.name))o.material=n("steel");else if(Nn.test(c)&&/flotabilidad/.test(c))o.material=o.geometry.attributes.color?n("floatOccluded"):n("float");else if(Nn.test(c)&&/cilindro|tapa.trasera/.test(c))o.material=n("anodized");else if(Nn.test(c)&&/acrilico/.test(c))o.material=n("acrylic");else if(Nn.test(c)&&/chasis|soporte.motor|pieza.(lateral|superior|inferior)|costados/.test(c))o.material=fh(h)||mh(h)?n("logoBlue"):n("chassis");else if(/propeller/.test(c))o.material=n("propeller");else if(/nozzle|stator|nose-cone/.test(c))o.material=n("thrusterBody");else if(/satin finish stainless/.test(l.name.toLowerCase()))o.material=n("steel");else if(/lumen/.test(c)&&Kd(h)){o.material=t.led||(t.led=new Rt({color:16777215,emissive:14677247,emissiveIntensity:6})),o.geometry.computeBoundingBox();let u=o.geometry.boundingBox.getSize(new R);Math.min(u.x,u.y,u.z)<1e-4&&r.push({mesh:o,center:o.geometry.boundingBox.getCenter(new R),size:u})}else/ensamble.huinay/.test(c)&&/lumen/.test(c)?o.material=/lumen-p-lens/.test(c)||Zd(h)?n("acrylic"):n("steel"):/lumen/.test(c)?o.material=Zd(h)?n("acrylic"):xb(h)?n("steel"):n("anodized"):/anillo.domo/.test(c)?o.material=n("chassis"):/domo|disipador/.test(c)?o.material=n("anodized"):/sistema.de.cierre/.test(c)?o.material=n("chassis"):vb(h)?o.material=n("logoBlue"):/mcbh/.test(c)?o.material=h.r>h.b*2.5?n("brass"):n("rubber"):Cb(h)?o.material=n("chassis"):o.material=i(h);l!==o.material&&!Object.values(t).includes(l)&&l.dispose(),Nn.test(c)&&(o.material===t.chassis||o.material===t.chassisGrey)&&(a.has(o.geometry)||a.set(o.geometry,Yd(o.geometry,bb)),o.geometry=a.get(o.geometry)),o.frustumCulled=!1});for(let o of a.keys())o.dispose();return{ledPoints:r,chassis:n("chassis")}}var Wa=.01,Pb=.022,Ib=.6,np=.05,Lb=.05;function ip(s){let e=null;if(s.traverse(u=>{!e&&u.isMesh&&/dome-r4|wte4/.test(Ga(u))&&(e=u)}),!e)return;s.updateWorldMatrix(!0,!0);let t=new xt().setFromObject(e),n=t.getSize(new R),i=t.getCenter(new R),r=Math.min(n.y,n.z)/2,a=new gt;a.name="C\xE1mara (agregada; no viene en el CAD)";let o=new je({color:790032,metalness:.4,roughness:.35}),c=new je({color:198154,metalness:.1,roughness:.15,envMapIntensity:.3}),l=new ze(new Kn(r*.42,r*.42,r*.7,32),o),h=new ze(new Kn(r*.2,r*.24,r*.16,32),c);l.rotation.z=Math.PI/2,h.rotation.z=Math.PI/2,h.position.x=-r*.43,a.add(l,h),a.position.set(i.x+n.x*.35,i.y,i.z),s.add(a)}function sp({z0:s,z1:e,y0:t,y1:n,xOuter:i,inward:r,hole:a,notch:o,thickness:c=Wa},l){let h=-r,u=x=>h*x,d=[[s,t]];if(o){let x=o.z-o.width/2,m=o.z+o.width/2;d.push([x,t],[x,t+o.height],[m,t+o.height],[m,t])}d.push([e,t],[e,n],[s,n]);let p=new rr(d.map(([x,m])=>new te(u(x),m)));p.holes.push(new gs().absarc(u(a.z),a.y,a.r,0,Math.PI*2,!0));let g=new Aa(p,{depth:c,bevelEnabled:!1,curveSegments:40});return g.applyMatrix4(new Le().set(0,0,r,i,0,1,0,0,h,0,0,0,0,0,0,1)),g.computeVertexNormals(),new ze(g,l)}function pr(s,e){let t=[];return s.traverse(n=>{e.test(n.name)&&!e.test(n.parent?.name||"")&&t.push(n)}),s.updateWorldMatrix(!0,!0),t.map(n=>new xt().setFromObject(n,!0)).sort((n,i)=>n.min.z-i.min.z)}function Db(s,e){let t=[];if(s.traverse(o=>{o.isMesh&&e.test(Ga(o))&&t.push(o)}),!t.length)return null;s.updateWorldMatrix(!0,!0);let n=new R,i=[];for(let o of t){let c=o.geometry.attributes.position;for(let l=0;l<c.count;l++)i.push(s.worldToLocal(n.fromBufferAttribute(c,l).applyMatrix4(o.matrixWorld)).toArray())}let r=Math.min(...i.map(o=>o[0])),a=i.filter(o=>o[0]<r+5e-4);return{x:r,points:a,z0:Math.min(...a.map(o=>o[2])),z1:Math.max(...a.map(o=>o[2]))}}function rp(s,e){let t=pr(s,/esquinas.protectoras.traseras/i);if(t.length<2)return;let[n,i]=[t[0],t[t.length-1]],r=n.max.z-Wa/2,a=i.min.z+Wa/2,o=Math.min(n.min.y,i.min.y),c=Math.max(n.max.y,i.max.y),l=Math.max(n.max.x,i.max.x),h={z:(r+a)/2,y:o+(c-o)*Ib,r:Pb},u=sp({z0:r,z1:a,y0:o,y1:c,xOuter:l,inward:-1,hole:h},e);u.name="Placa trasera (agregada; vac\xEDa en el CAD)";let d=.03,p=new ze(new Kn(h.r*1.05,h.r*1.05,d,32),new Nt({color:66051}));p.rotation.z=Math.PI/2,p.position.set(l-Wa-d/2,h.y,h.z),s.add(u,p)}function ap(s,e){let[t]=pr(s,/^domo/i),n=pr(s,/^esquinas.protectoras(?!.traseras)/i),i=pr(s,/esquinas.protectoras.traseras/i),r=Db(s,/flotabilidad.*delantera/);if(!t||!n.length||!r)return;let a=t.getCenter(new R),o=t.getSize(new R),c=Math.max(o.y,o.z)/2,l=Math.min(...n.map(y=>y.min.x)),h=Math.min(...n.map(y=>y.min.y)),u=Math.max(...n.map(y=>y.max.y)),d=i.length>=2?(i[0].min.z+i[i.length-1].max.z)/2:a.z,p=n[0].max.z,g=2*d-p,x=r.points.filter(y=>Math.abs(y[2]-a.z)<.06&&y[1]<h+.08),m=x.length>=2?{z0:Math.min(...x.map(y=>y[2])),z1:Math.max(...x.map(y=>y[2])),top:Math.max(...x.map(y=>y[1]))}:{z0:a.z-np/2,z1:a.z+np/2,top:h+Lb},f=sp({z0:p,z1:g,y0:h,y1:u,xOuter:l,inward:1,thickness:r.x-l,hole:{z:a.z,y:a.y,r:c*.995},notch:{z:(m.z0+m.z1)/2,width:m.z1-m.z0,height:m.top-h}},e);f.name="Protector delantero (agregado; vac\xEDo en el CAD)",s.add(f)}function op(s){let e=null;s.traverse(a=>{!e&&/^esquinas.protectoras(?!.traseras)/i.test(a.name)&&(e=a)});let t=pr(s,/esquinas.protectoras.traseras/i);if(!e||t.length<2)return;s.updateWorldMatrix(!0,!0);let n=(t[0].min.z+t[t.length-1].max.z)/2,i=new Le().makeTranslation(0,0,2*n).multiply(new Le().makeScale(1,1,-1)),r=e.clone(!0);r.name="Esquina protectora delantera (copia en espejo; vac\xEDa en el CAD)",r.matrixAutoUpdate=!1,r.matrix.copy(i.multiply(e.matrixWorld)),s.add(r)}var cp=.55,Nb=.012,Ub=.11,Ob=`
  varying float vAlong;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vAlong = uv.y; // 1 junto al LED, 0 en el extremo del haz
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,Fb=`
  uniform vec3 uColor;
  uniform float uIntensity;
  varying float vAlong;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    // M\xE1s brillo cerca del LED y en el centro del cono; los bordes se funden con el agua.
    float along = pow(vAlong, 2.2);
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float alpha = along * pow(facing, 2.0) * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;function lp(s,e){let t=new _t({uniforms:{uColor:{value:new Ae(13626111)},uIntensity:{value:.58}},vertexShader:Ob,fragmentShader:Fb,transparent:!0,depthWrite:!1,blending:ts,side:mt}),n=new Kn(Nb,Ub,cp,24,1,!0);n.translate(0,-cp/2,0),s.updateWorldMatrix(!0,!0);let i=new xt().setFromObject(s).getCenter(new R),r=new R(0,-1,0);for(let{mesh:a,center:o,size:c}of e){let l=a.localToWorld(o.clone()),u=(c.x<=c.y&&c.x<=c.z?new R(1,0,0):c.y<=c.z?new R(0,1,0):new R(0,0,1)).transformDirection(a.matrixWorld),d=a;for(;d.parent&&!/lumen-asm/i.test(d.name);)d=d.parent;let p=d===s?i:new xt().setFromObject(d).getCenter(new R);u.dot(l.clone().sub(p))<0&&u.negate();let g=new ze(n,t);g.position.copy(s.worldToLocal(l.clone())),g.quaternion.setFromUnitVectors(r,u),g.renderOrder=2,g.frustumCulled=!1,s.add(g)}return t}var Bb={none:"Uno tras otro",slide:"Deslizar",coverflow:"Coverflow",ring:"Giratorio",spiral:"Espiral",swap:"Relevo"},Xa={style:"spiral",mode:"manual",size:.62,spacing:2.4,sideScale:.62,angle:35,peek:1,speed:.45,autoplay:0,controls:"arrows-pager",pager:"dots",label:"name",center:!1,start:"middle",blur:.5},kb=1.05,zb={swap:{size:1},ring:{angle:60,spacing:1.9,size:.7},spiral:{angle:70,spacing:1.9,size:1,mode:"scroll",start:"first"}},hp=0;function up(s){let e=(r,a,o,c)=>{let l=parseFloat(s(r));return Number.isFinite(l)?Math.min(c,Math.max(o,l)):a},t=(r,a,o)=>a.includes(s(r))?s(r):o,n=t("carousel-style",Object.keys(Bb),Xa.style),i={...Xa,...zb[n]};return{style:n,mode:t("carousel-mode",["scroll","manual"],i.mode),size:e("carousel-size",i.size,.35,1),spacing:e("carousel-spacing",i.spacing,1,5),sideScale:e("carousel-side-scale",i.sideScale,.3,1),angle:e("carousel-angle",i.angle,0,120),peek:e("carousel-peek",i.peek,0,1),speed:e("carousel-speed",i.speed,.15,1.5),autoplay:e("carousel-autoplay",i.autoplay,0,20),controls:{"arrows-dots":"arrows-pager",dots:"pager"}[s("carousel-controls")]||t("carousel-controls",["arrows-pager","pager","arrows","none"],i.controls),pager:t("carousel-pager",["dots","bars","names","fraction","arc","arc-numbers"],i.pager),label:t("carousel-label",["name","name-count","count","next","none"],i.label),center:s("carousel-center")?s("carousel-center")!=="false":i.center,start:t("carousel-start",["first","middle"],i.start),blur:e("carousel-blur",i.blur,0,1)}}function dp(s,e,t,n){let i=Math.min(1,Math.abs(e)),r=Math.sign(e),a=(c,l,h)=>c+(l-c)*h,o=Math.abs(e)<1+.999*n.peek;switch(s){case"slide":return{x:e*n.spacing*.85,z:0,rotY:0,scale:a(1,n.sideScale,i),visible:o};case"ring":{let c=e*Math.max(10,n.angle)*Math.PI/180,l=n.spacing*.95;return{x:l*Math.sin(c),z:l*(Math.cos(c)-1),rotY:c,scale:a(1,n.sideScale,i),visible:Math.cos(c)>-.3&&o}}case"spiral":{let c=e*Math.max(10,n.angle)*Math.PI/180,l=n.spacing*.95;return{x:l*Math.sin(c),y:-e*kb,z:l*(Math.cos(c)-1),rotY:c,scale:a(1,n.sideScale,i),visible:Math.cos(c)>-.3&&o}}case"swap":{let c=Math.min(1,Math.abs(e)*2),l=c*c*(3-2*c);return{x:0,z:-l*.6,rotY:e*Math.PI,scale:Math.max(.001,1-l),visible:Math.abs(e)<.5}}default:{let c=Math.max(0,Math.abs(e)-1),l=r*(i*n.spacing*.85+c*n.spacing*.35),h=-r*i*(n.angle*Math.PI)/180;return{x:l,z:-i*.9-c*.4,rotY:h,scale:a(1,n.sideScale,i),visible:Math.abs(e)<1+1.5*n.peek}}}}var Hb=.04,Vb=s=>s.isMesh&&!s.isInstancedMesh&&!Array.isArray(s.material)&&!s.material.transparent&&!s.material.isShaderMaterial&&s.children.length===0&&s.geometry.attributes.position&&s.geometry.attributes.normal,Gb=s=>s.elements.every((e,t)=>Math.abs(e-(t%5===0?1:0))<1e-9);function Wb(s,e){let t=new vt,n=["position","normal"];e.vertexColors&&n.push("color"),(e.map||e.normalMap||e.roughnessMap)&&n.push("uv");for(let r of n){let a=s.attributes[r];if(!a)return null;t.setAttribute(r,a.isInterleavedBufferAttribute?Xb(a):a)}let i=s.attributes.position.count;return t.setIndex(s.index??Array.from({length:i},(r,a)=>a)),t}function Xb(s){let e=new Float32Array(s.count*s.itemSize);for(let t=0;t<s.count;t++)for(let n=0;n<s.itemSize;n++)e[t*s.itemSize+n]=s.getComponent(t,n);return new rt(e,s.itemSize,s.normalized)}function pp(s){s.updateMatrixWorld(!0);let e=s.matrixWorld.clone().invert(),t=[];s.traverse(d=>{d!==s&&Vb(d)&&t.push(d)});let n=t.length,i=new Map;for(let d of t){let p=Gb(d.matrix)?d.parent:d,g=`${p.uuid}|${d.material.uuid}`;i.has(g)||i.set(g,{frame:p,material:d.material,meshes:[]}),i.get(g).meshes.push(d)}let r=new Map,a=[];for(let{frame:d,material:p,meshes:g}of i.values()){let x=g[0].geometry;if(g.length>1){let f=`${p.uuid}|${g.map(y=>y.geometry.uuid).sort().join(",")}`;if(!r.has(f)){let y=g.map(v=>Wb(v.geometry,p)),b=y.every(Boolean)?Vd(y,!1):null;r.set(f,b)}if(x=r.get(f),!x)continue}let m=new Le().multiplyMatrices(e,d.matrixWorld);a.push({geometry:x,material:p,matrix:m,parts:g})}let o=new Map;for(let d of a){let p=d.matrix.determinant()<0?`solo|${a.indexOf(d)}`:`${d.geometry.uuid}|${d.material.uuid}`;o.has(p)||o.set(p,[]),o.get(p).push(d)}let c=new R,l=new R,h=0;for(let d of o.values()){let{geometry:p,material:g}=d[0],x;d.length>1?(x=new fs(p,g,d.length),d.forEach((m,f)=>x.setMatrixAt(f,m.matrix)),x.instanceMatrix.needsUpdate=!0):(x=new ze(p,g),d[0].matrix.decompose(x.position,x.quaternion,x.scale)),x.frustumCulled=!1,x.matrixAutoUpdate=!1,x.updateMatrix(),p.boundingBox||p.computeBoundingBox(),p.boundingBox.getSize(c),d[0].matrix.decompose(new R,new Wt,l),x.userData.detail=Math.max(c.x*Math.abs(l.x),c.y*Math.abs(l.y),c.z*Math.abs(l.z))<Hb,s.add(x),h++;for(let m of d)for(let f of m.parts)f.removeFromParent()}let u=d=>{for(let p of[...d.children])u(p);d!==s&&!d.isMesh&&!d.isSprite&&!d.isLight&&d.children.length===0&&d.removeFromParent()};return u(s),{before:n,after:h}}var qb=60,jb=4,Yb=30,$b=.8,qa=1.035,fp={period:4.6,lift:.035},xh={period:5.3,deg:1.6,phase:.7},vh={period:6.1,deg:1.1,phase:1.9},mp={period:9.7,deg:2.2},Zb=.16,Kb=.07,Jb=.7,Qb=.65,e_=2,yh=[.47,-.05,0],ws=1e3,t_=4e3,n_=[[-3,5,2.5],[2,1,6],[0,8,0],[3,2.5,-5],[-4,2,-4],[0,-4,2],[0,1,0]],ja={air:{hemi:[13493492,2248798,.85],lights:[[16774114,2.6],[14675711,.35],[13624821,.55],[15398399,1.6],[12574965,.7],[5214120,.3],[0,0]],env:.9,exposure:1.05,fog:[11125462,-1.5,14],led:.35},water:{hemi:[5939151,268325,.75],lights:[[10474224,1.5],[5217472,.3],[8177888,.6],[5945576,.9],[4165560,.3],[734022,.1],[0,0]],env:.3,exposure:.9,fog:[1394031,-1.5,4.5],led:1}},Ya=Ut.degToRad,$a=class{constructor(e,t){this.viewer=e;let n=this.scene=new mn;n.environment=e.envMap,n.fog=new ds(0,1e4,1e5),this.hemi=new vs(16777215,0,0),n.add(this.hemi),this.lights=n_.map(o=>{let c=new Ln(16777215,0);return c.position.set(...o),n.add(c),c});let i=t.root.clone(!0);this.leds=[],i.traverse(o=>{o.layers.set(0),o.userData.detail&&(o.visible=!0),o.material===t.beamMaterial&&(o.visible=!1),o.isSprite&&(o.material=o.material.clone(),this.leds.push(o.material))});let r=new Set;i.traverse(o=>{for(let c of[].concat(o.material||[]))c.isMeshStandardMaterial&&r.add(c)}),this.wet=[...r],this.spin=new gt,this.spin.add(i),this.tetherMark=new ct,this.tetherMark.position.set(yh[0]*t.size.x,yh[1]*t.size.y,yh[2]*t.size.z),this.spin.add(this.tetherMark),this.tether={x:1,y:.5},this.tetherV=new R,this.bob=new gt,this.bob.add(this.spin),n.add(this.bob),this.model=i,this.beamMaterial=t.beamMaterial,this.size=t.size.clone(),this.rise=1,this.radius=t.size.length()/2,this.dist=this.radius*4,this.camera=new ft(Yb,1,.01,100);let a=Ya(jb);this.camera.position.set(0,Math.sin(a)*this.dist,Math.cos(a)*this.dist),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(),this.measure()}measure(){this.pose(0,!0),this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.scene.updateMatrixWorld(!0);let e=[],t=0;this.model.traverse(d=>{!d.isMesh||d.isInstancedMesh||d.material===this.beamMaterial||!d.geometry.attributes.position||(e.push(d),t+=d.geometry.attributes.position.count)});let n=Math.max(1,Math.floor(t/t_)),i=new R,r=1/0,a=-1/0,o=1/0,c=-1/0;for(let d of e){let p=d.geometry.attributes.position;for(let g=0;g<p.count;g+=n){i.fromBufferAttribute(p,g).applyMatrix4(d.matrixWorld).project(this.camera);let x=(i.x+1)/2*ws,m=(1-i.y)/2*ws;x<r&&(r=x),x>a&&(a=x),m<o&&(o=m),m>c&&(c=m)}}let l=a-r,h=c-o,u=Kb*Math.max(l,h);this.crop={x:r-u,y:o-u,w:l+2*u,h:h+2*u},this.ratio=this.crop.h/this.crop.w,this.cut=(o+(1-$b)*h-this.crop.y)/this.crop.h,this.left=(r-this.crop.x)/this.crop.w,this.right=(a-this.crop.x)/this.crop.w}pose(e,t=!1){let n=t?0:1,i=(r,a=0)=>n*Math.sin(2*Math.PI*e/r+a);this.bob.position.y=(i(fp.period)*fp.lift-(1-this.rise)*Zb)*this.size.y,this.bob.rotation.set(Ya(vh.deg)*i(vh.period,vh.phase),0,Ya(xh.deg)*i(xh.period,xh.phase)),this.spin.rotation.y=Ya(qb+mp.deg*i(mp.period))}wetten(e){if(e){this.dry=this.wet.map(t=>[t.roughness,t.envMapIntensity]);for(let t of this.wet)t.roughness*=Qb,t.envMapIntensity=Math.min(1,t.envMapIntensity*e_)}else this.dry&&(this.wet.forEach((t,n)=>[t.roughness,t.envMapIntensity]=this.dry[n]),this.dry=null)}measureTether(){let e=this.tetherMark.getWorldPosition(this.tetherV).project(this.camera),t=(e.x+1)/2,n=(1-e.y)/2;n>this.cut&&(t=.5+(t-.5)*qa,n=this.cut+(n-this.cut)*qa),this.tether.x=t,this.tether.y=n}pixelRatio(){return this.viewer.renderer.getPixelRatio()}setLook(e){let[t,n,i]=e.hemi;this.hemi.color.setHex(t),this.hemi.groundColor.setHex(n),this.hemi.intensity=i,e.lights.forEach(([c,l],h)=>{this.lights[h].color.setHex(c),this.lights[h].intensity=l}),this.scene.environmentIntensity=e.env;let[r,a,o]=e.fog;this.scene.fog.color.setHex(r),this.scene.fog.near=a>100?a:this.dist+a*this.radius,this.scene.fog.far=o>100?o:this.dist+o*this.radius;for(let c of this.leds)c.opacity=e.led}render(e,t){let n=this.viewer;if(n.disposed||n.canvasHidden!==!0)return!1;let i=n.renderer,r=i.domElement,a=e.canvas.width,o=e.canvas.height;if(!a||!o||a>r.width||o>r.height)return!1;let c=i.getPixelRatio(),l=i.getSize(this.cssSize||(this.cssSize=new te)),h=Math.round(this.cut*o),{x:u,y:d,w:p,h:g}=this.crop,x=i.toneMappingExposure;this.pose(t,n.reducedMotion);try{i.setRenderTarget(null),i.setViewport(0,0,a/c,o/c),i.setScissorTest(!0),this.setLook(ja.air),this.camera.setViewOffset(ws,ws,u,d,p,g),this.scene.updateMatrixWorld(),this.measureTether(),i.setScissor(0,(o-h)/c,a/c,h/c),i.toneMappingExposure=ja.air.exposure,this.wetten(!0),i.render(this.scene,this.camera),this.wetten(!1),this.setLook(ja.water);let m=p/qa,f=g/qa;this.camera.setViewOffset(ws,ws,u+(p-m)/2,d+this.cut*(g-f),m,f),i.setScissor(0,0,a/c,(o-h)/c),i.toneMappingExposure=ja.water.exposure,i.render(this.scene,this.camera);let y=r.height-o;e.clearRect(0,0,a,o),e.drawImage(r,0,y,a,h,0,0,a,h),this.waterContact(e,h,a),e.filter=`blur(${Jb}px)`,e.drawImage(r,0,y+h,a,o-h,0,h,a,o-h),e.filter="none"}catch(m){return console.warn("[mc-rov-descent] No se pudo dibujar el ROV de la portada",m),!1}finally{this.wetten(!1),i.setScissorTest(!1),i.setScissor(0,0,l.x,l.y),i.setViewport(0,0,l.x,l.y),i.toneMappingExposure=x}return!0}waterContact(e,t,n){let i=e.canvas.height/400,r=Math.max(4,Math.round(9*i)),a=Math.max(1,Math.round(1.6*i));e.save(),e.globalCompositeOperation="source-atop";let o=e.createLinearGradient(0,t-r,0,t);o.addColorStop(0,"rgba(8, 26, 40, 0)"),o.addColorStop(1,"rgba(8, 26, 40, 0.32)"),e.fillStyle=o,e.fillRect(0,t-r,n,r),e.fillStyle="rgba(214, 234, 246, 0.6)",e.fillRect(0,t-a,n,a),e.restore()}dispose(){this.wetten(!1);for(let e of this.leds)e.dispose();this.scene.clear(),this.viewer=null}};var i_=.74,s_=.05,r_=.05,bh={scale:1,dx:0,dy:0},a_=14,gp=new Le,xp=new vi,o_=new xt,c_=4e3,l_="https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/",vp=81,h_=32,yp=4.85,Ap=2.45,u_=1.3,bp=Ap/.76,_p=2.3,d_=.45,Mp=s=>s*(1+d_*s*s),_h=1,wh=4,p_=.7,f_=.6,m_=.18,wp=.72,g_=.6,Sp=new Ae(266526),x_=new Ae(133650),Ep={agua:{toneMapping:Da,exposure:1,hemi:[14151167,660509,.4],lights:[[15989503,2.2],[14084863,.25],[6078463,.3],[2855662,3],[10475775,1.6]]},"agua-suave":{toneMapping:hr,exposure:1.15,hemi:[14478584,726301,.42],lights:[[16186367,2.2],[14478587,.28],[9226480,.22],[4166876,1.9],[11984118,1.45]]},neutra:{toneMapping:hr,exposure:1.15,hemi:[15134196,922392,.45],lights:[[16777215,2.2],[15660024,.35],[11127268,.25],[6989532,1.5],[14543348,1.3]]},estudio:{toneMapping:hr,exposure:1.35,hemi:[15659766,1316892,.55],lights:[[16777215,2.5],[16054267,.75],[13622506,.35],[8368864,1.2],[15266040,1.2]]}},v_=.58,y_=.7,Za=class{constructor(e,{reducedMotion:t=!1}={}){this.reducedMotion=t,this.renderer=new da({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ut,this.renderer.toneMapping=Da,this.renderer.toneMappingExposure=wp,this.renderer.setClearColor(0,0),this.scene=new mn,this.scene.fog=new ds(Sp.clone(),4,9.5);let n=new bi(this.renderer);this.envMap=n.fromScene(new Va,.04).texture,n.dispose(),this.scene.environment=this.envMap,this.scene.environmentIntensity=.35,this.metalEnv=b_(this.renderer),this.camera=new ft(33,1,.01,60),this.pivot=new gt,this.scene.add(this.pivot),this.slots=[],this.stopGroups=[],this.stopAdjust=[],this.sequence=null,this.prepared=new Map,this.carousel={options:{...Xa},pos:{},target:{}},this.featured=-1,this.addLights(),this.scene.traverse(i=>{i.isLight&&i.layers.enable(_h)}),this.tmp=new R,this.glowTexture=M_(),this.state={yaw:Ut.degToRad(vp),pitch:0,pointerX:0,pointerY:0,depth:0},this.drag={active:!1,lastX:0,lastY:0,yawOffset:0,pitchOffset:0},this.running=!1,this.loaded=!1,this.updateCamera()}addLights(){this.hemiLight=new vs(14151167,660509,.4),this.scene.add(this.hemiLight);let e=[[-2,8,3],[2,1,6],[-2,-1,5],[2,.8,-5],[1,8,0]];this.styleLights=e.map(t=>{let n=new Ln(16777215,0);return n.position.set(...t),this.scene.add(n),n}),this.setLightStyle("agua"),this.rimLights=[[-4,2.6,-4.5],[4,2.6,-4.5]].map(t=>{let n=new Ln(8177919,0);return n.position.set(...t),this.scene.add(n),n})}setLightStyle(e){let t=Ep[e]||Ep.agua;this.lightStyle=t,this.hemiLight.color.setHex(t.hemi[0]),this.hemiLight.groundColor.setHex(t.hemi[1]),this.hemiLight.intensity=t.hemi[2],t.lights.forEach(([i,r],a)=>{this.styleLights[a].color.setHex(i),this.styleLights[a].intensity=r});let n=this.renderer.toneMapping!==t.toneMapping;this.renderer.toneMapping=t.toneMapping,n&&this.loaded&&this.warmUp(this.scene),this.state&&(this.applyDepth(),this.requestRender())}setRim(e){let t=Number.isFinite(e)?Math.max(0,e):0;for(let n of this.rimLights)n.intensity=t*2.4;this.requestRender()}async load(e,t,n=0){let i=this.prepared.get(e),r=!i;r&&(i=this.prepare(e,t),this.prepared.set(e,i));let a;try{a=await i}catch(p){throw r&&this.prepared.delete(e),p}if(this.disposed||!a)return;let o=r?a.root:a.root.clone(!0),c=r?a.beamMaterial:a.beamMaterial.clone();r||o.traverse(p=>{p.material===a.beamMaterial&&(p.material=c)});let l=new gt;l.add(o),l.scale.setScalar(this.scaleFor(a.scale));let h=new gt;h.add(l),h.rotation.set(this.state.pitch,this.state.yaw,0);let u=new gt;u.add(h),this.groupFor(n).add(u);let d=[];o.traverse(p=>{p.userData.detail&&d.push(p)}),this.slots[n]={holder:u,spin:h,scaleGroup:l,beamMaterial:c,details:d,size:a.size,baseScale:a.scale,front:void 0},this.setSlotFront(this.slots[n],!0),this.loaded=!0,this.applyDepth(),this.warmUp(u),this.preload(u),this.requestRender()}preload(e){let t=this.renderer;(t.compileAsync?t.compileAsync(e,this.camera,this.scene):Promise.resolve()).catch(()=>{}).then(()=>{if(this.disposed)return;let i=this.backPass||(this.backPass=Mh(t)),r=this.preloadTarget||(this.preloadTarget=new Zt(1,1));r.texture.colorSpace=i.targets[0].texture.colorSpace;let a=[];for(let l=e;l;l=l.parent)l.visible||(a.push(l),l.visible=!0);let o=[];e.traverse(l=>{l.frustumCulled&&(o.push(l),l.frustumCulled=!1)});let c=t.getRenderTarget();try{t.setRenderTarget(r),t.render(this.scene,this.camera)}catch{}finally{t.setRenderTarget(c);for(let l of a)l.visible=!1;for(let l of o)l.frustumCulled=!0}})}warmUp(e){let t=this.renderer;if(this.disposed)return;let n=this.backPass||(this.backPass=Mh(t)),i=t.getRenderTarget(),r=n.quad.material;try{for(let a of[null,n.targets[0]])t.setRenderTarget(a),t.compile(e,this.camera,this.scene);if(!this.passesWarm){this.passesWarm=!0;for(let[a,o]of[[n.down,n.targets[1]],[n.up,n.targets[0]],[n.composite,null]])n.quad.material=a,t.setRenderTarget(o),t.compile(n.scene,n.camera)}}catch(a){console.warn("[mc-rov-descent] No se pudieron compilar de antemano los materiales",a)}finally{n.quad.material=r,t.setRenderTarget(i)}}async prepare(e,t){let n=new Ha().setDecoderPath(l_),i=new ka().setDRACOLoader(n),r;try{r=await i.loadAsync(e,d=>d.total&&t?.(Math.min(d.loaded/d.total,1)))}finally{n.dispose()}if(this.disposed)return null;let a=r.scene,{ledPoints:o,chassis:c}=tp(a,{metalEnv:this.metalEnv});a.getObjectByName("CAMARA-RADCAM")||ip(a),rp(a,c),ap(a,c),op(a),a.updateWorldMatrix(!0,!0);let l=new xt().setFromObject(a),h=l.getSize(new R),u=lp(a,o);return a.position.copy(l.getCenter(new R)).multiplyScalar(-1),this.addGlows(o),pp(a),{root:a,beamMaterial:u,size:h,scale:Math.min(Ap/Math.max(h.x,h.y,h.z),u_/h.y)}}async coverView(e){let t=this.prepared.get(e),n=t&&await t.catch(()=>null);return!n||this.disposed?null:new $a(this,n)}groupFor(e){let t=this.sequence?this.sequence.rovStop[e]??0:e;return this.stopGroups[t]||(this.stopGroups[t]=new gt,this.pivot.add(this.stopGroups[t])),this.stopGroups[t]}setSequence(e){this.sequence=e;for(let t of this.stopGroups)t&&this.pivot.remove(t);this.stopGroups=[],this.stopAdjust=[],this.slots.forEach((t,n)=>{t&&(t.holder.position.set(0,0,0),t.holder.rotation.set(0,0,0),t.holder.scale.setScalar(1),t.holder.visible=!0,t.front=void 0,this.setSlotFront(t,!0),this.groupFor(n).add(t.holder))}),this.carousel.pos={},this.carousel.target={},this.featured=-2,e.stops.forEach((t,n)=>{if(t.rovs.length<2)return;let i=this.carousel.options.start==="middle"?Math.floor((t.rovs.length-1)/2):0;this.carousel.pos[n]=this.carousel.target[n]=i}),this.applyDepth(),this.requestRender()}setCarouselOptions(e){this.carousel.options={...this.carousel.options,...e}}carouselGo(e,t){let n=this.sequence?.stops[e];!n||n.rovs.length<2||(this.carousel.target[e]=Math.max(0,Math.min(n.rovs.length-1,t)),this.reducedMotion&&(this.carousel.pos[e]=this.carousel.target[e]),this.applyDepth(),this.requestRender())}currentView(){let e=this.viewPosition??0,t=Math.round(e),n=this.sequence?.stops[t];if(!n)return null;let i=n.rovs.length,r=i>1?Math.round(this.carouselPosition(t)):0;return{stop:t,count:i,item:r,pos:i>1?this.carouselPosition(t):0,rovs:n.rovs,rov:n.rovs[r]??-1,near:Math.abs(e-t)<.25,target:this.carousel.target[t]??r}}carouselAnchor(e=-1){let t=e>=0&&this.stopAdjust[e]?.dx||0,n=((e>=0&&this.stopSide(e)==="left"?this.leftX:0)+t)*this.pivot.scale.x,i=this.carousel.options.center?0:this.pivot.position.x+n;return(this.tmp.set(i,this.pivot.position.y,0).project(this.camera).x+1)/2}setLayout({alternate:e=!1,firstLeft:t=!1}={}){this.alternate=e,this.firstLeft=t,this.updateLeftX()}setFrame(e){this.viewFrame=e,this.updateLeftX(),this.applyDepth(),this.requestRender()}updateLeftX(){this.leftX=0;let e=this.viewFrame;if(!e)return;let{x:t,y:n}=this.pivot.position,i=this.tmp.set(0,n,0).project(this.camera).x,r=this.tmp.set(1,n,0).project(this.camera).x-i,a=e.viewerLeft+(r*t+i+1)/2*e.viewerWidth,o=(e.stageWidth-a-e.viewerLeft)/e.viewerWidth*2-1,c=this.compact&&!this.isMobile&&!this.inlineSpecs?r_*e.stageWidth/e.viewerWidth*2/r:0;this.leftX=((o-i)/r+c-t)/this.pivot.scale.x}scaleFor(e){return this.realScale==="real"?bp:this.realScale==="mixed"?Math.sqrt(bp*e):e}setRealScale(e){this.realScale=e===!0?"real":e||null;for(let t of this.slots)t&&t.scaleGroup.scale.setScalar(this.scaleFor(t.baseScale));this.applyDepth(),this.requestRender()}carouselScale(e){return(this.sequence?.stops[e]?.rovs.length||0)<2?1:Math.min(1,this.carousel.options.size*(this.isMobile?1.3:1))}setCompact(e){this.compact!==!!e&&(this.compact=!!e,this.lastSize&&this.setSize(...this.lastSize))}rovFrame(e,t=0){if(!this.size)return null;let n=this.stopAdjust[e]?.dx||0,i=((this.stopSide(e)==="left"?this.leftX:0)+n)*this.pivot.scale.x,{x:r}=this.pivot.position,a=this.pivot.position.y+(this.stopAdjust[e]?.dy||0)*this.pivot.scale.y,o=this.tmp.set(r+i,a,0).project(this.camera),c=(o.x+1)/2*this.size[0],l=(1-o.y)/2*this.size[1],h=o.x,u=this.tmp.set(r+i+1,a,0).project(this.camera).x;return{cx:c,cy:l,unit:Math.abs(u-h)/2*this.size[0]*this.pivot.scale.x}}restRect(e,t=0){let n=this.slots[this.sequence?.stops[e]?.rovs[t]],i=this.stopGroups[e],r=this.rovFrame(e,t);if(!n||!i||!r)return null;let a=this.silhouette(n),o={gx:i.position.x,gy:i.position.y,gs:i.scale.x,spin:n.spin.rotation.clone()};this.placeStop(e,e,t,0,!0),n.spin.rotation.set(0,this.homeYaw(),0),n.scaleGroup.updateWorldMatrix(!0,!1);let c=n.scaleGroup.matrixWorld,l={left:1/0,right:-1/0,top:1/0,bottom:-1/0},[h,u]=this.size;for(let d=0;d<a.length;d+=3){let p=this.tmp.set(a[d],a[d+1],a[d+2]).applyMatrix4(c).project(this.camera),g=(p.x+1)/2*h,x=(1-p.y)/2*u;g<l.left&&(l.left=g),g>l.right&&(l.right=g),x<l.top&&(l.top=x),x>l.bottom&&(l.bottom=x)}return i.position.x=o.gx,i.position.y=o.gy,i.scale.setScalar(o.gs),n.spin.rotation.copy(o.spin),this.placeStop(e,this.viewPosition??0,this.carouselPosition(e),0,!0),n.scaleGroup.updateWorldMatrix(!0,!1),{...l,cx:r.cx,cy:r.cy,unit:r.unit}}silhouette(e){if(e.points)return e.points;e.scaleGroup.updateWorldMatrix(!0,!0);let t=new Le().copy(e.scaleGroup.matrixWorld).invert(),n=[],i=0;e.scaleGroup.traverse(l=>{!l.isMesh||l.isInstancedMesh||l.material?.isShaderMaterial||!l.geometry.attributes.position||(n.push(l),i+=l.geometry.attributes.position.count)});let r=Math.max(1,Math.floor(i/c_)),a=[],o=new Le,c=new R;for(let l of n){let h=l.geometry.attributes.position;if(o.multiplyMatrices(t,l.matrixWorld),h.count<r*8){l.geometry.computeBoundingBox();let u=l.geometry.boundingBox;for(let d=0;d<8;d++)c.set(d&1?u.max.x:u.min.x,d&2?u.max.y:u.min.y,d&4?u.max.z:u.min.z).applyMatrix4(o),a.push(c.x,c.y,c.z)}for(let u=0;u<h.count;u+=r)c.fromBufferAttribute(h,u).applyMatrix4(o),a.push(c.x,c.y,c.z)}return e.points=new Float32Array(a),e.points}setStopAdjust(e,t){let n=this.stopAdjust[e]||bh,i=t||bh;return Math.abs(n.scale-i.scale)<1e-4&&Math.abs(n.dx-i.dx)<1e-4&&Math.abs((n.dy||0)-(i.dy||0))<1e-4?!1:(this.stopAdjust[e]=i,this.applyDepth(),this.requestRender(),!0)}stopSide(e){let t=this.sequence?.stops;if(!this.alternate||this.isMobile||this.inlineSpecs||!t?.[e]?.rovs.length)return"right";let n=0;for(let i=0;i<e;i++)t[i].rovs.length&&n++;return n%2===1!=!!this.firstLeft?"left":"right"}pickCarousel(e,t){let n=this.currentView();if(!n||n.count<2||!n.near)return null;let i=e*2-1,r=1-t*2,a=null;return n.rovs.forEach((o,c)=>{let l=this.slots[o];if(!l||!l.holder.visible)return;let h=this.screenRect(l);i<h.minX||i>h.maxX||r<h.minY||r>h.maxY||(!a||h.depth<a.depth)&&(a={item:c,depth:h.depth})}),a&&a.item!==n.item?{stop:n.stop,item:a.item}:null}screenRect(e){let t=e.size,n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,depth:0};e.scaleGroup.updateWorldMatrix(!0,!1);for(let i=0;i<8;i++){let r=this.tmp.set((i&1?.5:-.5)*t.x,(i&2?.5:-.5)*t.y,(i&4?.5:-.5)*t.z).applyMatrix4(e.scaleGroup.matrixWorld);n.depth+=r.distanceTo(this.camera.position)/8,r.project(this.camera),n.minX=Math.min(n.minX,r.x),n.maxX=Math.max(n.maxX,r.x),n.minY=Math.min(n.minY,r.y),n.maxY=Math.max(n.maxY,r.y)}return n}stopShift(e){if(!this.size)return 0;let{x:t,y:n}=this.pivot.position,i=this.tmp.set(t,n,0).project(this.camera).y;return-(this.tmp.set(t,n+Mp(e)*_p,0).project(this.camera).y-i)*.5*this.size[1]}itemShift(e){return this.carousel.options.style==="spiral"?this.stopShift(-e):0}setSlotFront(e,t){if(e.front===t)return;e.front=t;for(let i of e.details)i.visible=t;let n=t||!this.carousel.options.blur?0:_h;e.holder.traverse(i=>i.layers.set(n)),this.backDirty=!0}carouselPosition(e){return this.carousel.options.mode==="scroll"?this.state.carousel?.[e]??0:this.carousel.pos[e]??0}applyDepth(){this.backDirty=!0;let e=this.state.depth;this.renderer.toneMappingExposure=Ut.lerp(wp,g_,e)*(this.lightStyle?.exposure??1),this.scene.fog.color.lerpColors(Sp,x_,e);let t=Ut.lerp(v_,y_,e);for(let l of this.slots)l&&(l.beamMaterial.uniforms.uIntensity.value=t);let n=this.sequence?.stops;if(!n)return;let i=0;for(;i+1<n.length&&(!n[i+1].rovs.length||n[i+1].rovs.some(l=>this.slots[l]));)i++;let r=Math.min(this.state.position??0,i);this.reducedMotion&&(r=Math.round(r)),this.viewPosition=r;let a=this.carousel.options;n.forEach((l,h)=>this.placeStop(h,r,this.carouselPosition(h),t)),this.backVisible=!!a.blur&&this.slots.some(l=>l&&l.front===!1&&l.holder.visible&&l.holder.parent?.visible);let o=this.currentView(),c=o&&o.near?o.rov:this.featured;o&&c!==this.featured&&(this.featured=c,this.onChange?.(c,o)),this.onView?.(o),this.onLayout?.()}placeStop(e,t,n,i,r=!1){let a=this.sequence.stops[e],o=this.stopGroups[e];if(!o)return;let c=this.carousel.options,l=_p/this.pivot.scale.y,h=c.center?-this.pivot.position.x/this.pivot.scale.x:0,u=this.stopAdjust[e]||bh,d=t-e;r||(o.visible=Math.abs(d)<1),o.position.y=Mp(d)*l+(u.dy||0);let p=a.rovs.length,g=this.stopSide(e)==="left"?this.leftX:0;o.position.x=(p>1&&c.center?g+(h-g)*(1-Math.min(1,Math.abs(d))):g)+u.dx,o.scale.setScalar(this.carouselScale(e)*u.scale),!(p<2)&&a.rovs.forEach((x,m)=>{let f=this.slots[x];if(!f)return;let y=dp(c.style,m-n,p,c);f.holder.position.set(y.x,y.y??0,y.z),f.holder.rotation.y=y.rotY,f.holder.scale.setScalar(y.scale),!r&&(f.holder.visible=y.visible,f.beamMaterial.uniforms.uIntensity.value=i*Ut.lerp(1,hp,Math.min(1,Math.abs(m-n))),this.setSlotFront(f,Math.abs(m-n)<.5))})}addGlows(e){for(let{mesh:t,center:n}of e){let i=new pa(new Qs({map:this.glowTexture,color:16777215,transparent:!0,opacity:1,depthWrite:!1,blending:ts,fog:!1}));i.position.copy(n),i.scale.setScalar(.06),t.add(i)}}setSize(e,t,n,i=null){if(this.lastSize=[e,t,n,i],this.isMobile=n,this.fullRatio=Math.min(window.devicePixelRatio||1,1.25),this.lowRatio=this.fullRatio,this.size=[Math.max(e,1),Math.max(t,1)],this.renderer.setPixelRatio(this.lowRes?this.lowRatio:this.fullRatio),this.renderer.setSize(this.size[0],this.size[1],!1),this.camera.aspect=e/Math.max(t,1),i&&!n){let a=i.left+i.width/2-i.viewerLeft,o=Math.max(a,e-a);this.camera.aspect=2*o/Math.max(t,1),this.camera.setViewOffset(2*o,t,o-a,0,e,t)}else this.camera.clearViewOffset();this.camera.updateProjectionMatrix();let r=i&&!n?i.width:e;if(this.pivot.position.set(n?e<600?.18:-.08:r<1100?.35:r<1500?.6:.78,n?e<600?.12:-.05:.02,0),this.pivot.scale.setScalar(n?e<600?.58:.78:1),this.compact&&!n&&!this.inlineSpecs){this.pivot.scale.multiplyScalar(i_);let{y:a}=this.pivot.position,o=this.tmp.set(1,a,0).project(this.camera).x-this.tmp.set(0,a,0).project(this.camera).x;this.pivot.position.x-=s_*e/(o*e/2)}this.updateLeftX(),this.applyDepth(),this.requestRender()}updateCamera(){let e=Ut.degToRad(h_);this.camera.position.set(0,Math.sin(e)*yp,Math.cos(e)*yp),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld()}setDepth(e,{position:t=0,carousel:n={}}={}){this.state.depth=e,this.state.position=t,this.state.carousel=n,this.applyDepth(),this.requestRender()}setPointer(e,t){this.drag.active||this.reducedMotion||(this.state.pointerX=e,this.state.pointerY=t,this.requestRender())}startDrag(e,t){return this.loaded?(Object.assign(this.drag,{active:!0,lastX:e,lastY:t,yawOffset:0,pitchOffset:0}),this.state.pointerX=0,this.state.pointerY=0,!0):!1}moveDrag(e,t){this.drag.active&&(this.drag.yawOffset+=(e-this.drag.lastX)*.65,this.drag.pitchOffset=Ut.clamp(this.drag.pitchOffset+(t-this.drag.lastY)*.19,-30,30),this.drag.lastX=e,this.drag.lastY=t,this.requestRender())}endDrag(){if(!this.drag.active)return;this.drag.active=!1;let e=this.homeYaw();this.state.yaw=e+Math.atan2(Math.sin(this.state.yaw-e),Math.cos(this.state.yaw-e)),this.drag.yawOffset=0,this.drag.pitchOffset=0,this.drag.returning=!0,this.requestRender()}homeYaw(){return Ut.degToRad(vp)+this.state.depth*.033}setRatio(e){e===!!this.lowRes||!this.size||(this.lowRes=e,this.renderer.setPixelRatio(e?this.lowRatio:this.fullRatio),this.renderer.setSize(this.size[0],this.size[1],!1))}setActive(e){this.inactive=!e,e&&this.pendingRender&&(this.pendingRender=!1,this.requestRender())}requestRender(){if(clearTimeout(this.restoreTimer),this.inactive){this.pendingRender=!0;return}this.running||this.disposed||(this.loaded&&this.lowRatio<this.fullRatio&&this.setRatio(!0),this.running=!0,requestAnimationFrame(e=>this.frame(e)))}draw(){let e=this.renderer,t=!this.anyInView();if(t!==!!this.canvasHidden&&(this.canvasHidden=t,e.domElement.style.visibility=t?"hidden":""),t)return;if(!this.backVisible){e.render(this.scene,this.camera);return}let n=this.backPass||(this.backPass=Mh(e));e.getDrawingBufferSize(n.size);let i=Math.max(1,Math.round(n.size.x/2)),r=Math.max(1,Math.round(n.size.y/2));if((n.targets[0].width!==i||n.targets[0].height!==r)&&(n.targets.forEach((a,o)=>a.setSize(Math.max(1,i>>o),Math.max(1,r>>o))),this.backDirty=!0),this.backDirty){this.backDirty=!1,this.camera.layers.set(_h),e.setRenderTarget(n.targets[0]),e.render(this.scene,this.camera),this.camera.layers.set(0);let a=Math.max(1,Math.min(wh,Math.round(this.carousel.options.blur*wh))),o=(c,l,h)=>{c.uniforms.tMap.value=l.texture,c.uniforms.uHalfPixel.value.set(.5/l.width,.5/l.height),n.quad.material=c,e.setRenderTarget(h),e.render(n.scene,n.camera)};for(let c=0;c<a;c++)o(n.down,n.targets[c],n.targets[c+1]);for(let c=a;c>0;c--)o(n.up,n.targets[c],n.targets[c-1])}e.setRenderTarget(null),e.clear(),n.quad.material=n.composite,n.composite.uniforms.tMap.value=n.targets[0].texture,e.autoClear=!1,e.render(n.scene,n.camera),e.render(this.scene,this.camera),e.autoClear=!0}anyInView(){this.scene.updateMatrixWorld(),this.camera.updateMatrixWorld(),gp.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),xp.setFromProjectionMatrix(gp);for(let e of this.slots){if(!e)continue;let t=!0;for(let n=e.holder;n;n=n.parent)if(!n.visible){t=!1;break}if(t&&xp.intersectsBox(o_.setFromObject(e.holder)))return!0}return!1}frame(e=performance.now()){if(!this.disposed&&this.lastDrawn&&e-this.lastDrawn<a_){requestAnimationFrame(x=>this.frame(x));return}if(this.lastDrawn=e,this.running=!1,!this.loaded||this.disposed)return;let t=this.lastFrame?Math.min((e-this.lastFrame)/1e3,.1):1/60;this.lastFrame=e;let n=this.state,i=this.drag,r=this.homeYaw()+n.pointerX*.25+Ut.degToRad(i.yawOffset),a=n.pointerY*.085+Ut.degToRad(i.pitchOffset),o=i.active?.03:i.returning?.22:.09,c=this.reducedMotion?1:1-Math.exp(-t/o),l=r-n.yaw,h=a-n.pitch;n.yaw+=l*c,n.pitch+=h*c;let u=this.homeYaw(),d=this.reducedMotion?1:1-Math.exp(-t/m_),p=!1;for(let x of this.slots){if(!x)continue;let m=x.front===!1?0:1;x.focus===void 0&&(x.focus=m),x.focus!==m&&(x.focus+=(m-x.focus)*d,Math.abs(m-x.focus)<.002&&(x.focus=m),p=!0,x.front===!1&&(this.backDirty=!0)),x.spin.rotation.set(n.pitch*x.focus,u+(n.yaw-u)*x.focus,0)}let g=!1;if(this.carousel.options.mode==="manual"){let x=1-Math.exp(-t/(this.carousel.options.speed/3));for(let m of Object.keys(this.carousel.target)){let f=this.carousel.target[m]-this.carousel.pos[m];if(Math.abs(f)<.001){this.carousel.pos[m]=this.carousel.target[m];continue}this.carousel.pos[m]+=f*x,g=!0}g&&this.applyDepth()}this.draw(),Math.abs(l)>35e-5||Math.abs(h)>35e-5||g||p?this.requestRender():(i.returning=!1,this.lastFrame=0,this.lowRes&&(this.restoreTimer=setTimeout(()=>{this.disposed||this.running||(this.setRatio(!1),this.draw())},180)))}dispose(){this.disposed=!0,clearTimeout(this.restoreTimer),this.scene.traverse(e=>{e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let n of t)n.map?.dispose(),n.dispose()}),this.preloadTarget?.dispose(),this.glowTexture.dispose(),this.envMap.dispose(),this.metalEnv.dispose(),this.backPass?.dispose(),this.renderer.dispose()}};function Mh(s){let t=s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?Si:cn,n=Array.from({length:wh+1},(d,p)=>new Zt(1,1,{type:t,depthBuffer:p===0})),i="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r=()=>({tMap:{value:null},uHalfPixel:{value:new te}}),a={vertexShader:i,depthTest:!1,depthWrite:!1,toneMapped:!1},o=new _t({...a,uniforms:r(),fragmentShader:`
      uniform sampler2D tMap;
      uniform vec2 uHalfPixel;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tMap, vUv) * 4.0;
        c += texture2D(tMap, vUv - uHalfPixel);
        c += texture2D(tMap, vUv + uHalfPixel);
        c += texture2D(tMap, vUv + vec2(uHalfPixel.x, -uHalfPixel.y));
        c += texture2D(tMap, vUv - vec2(uHalfPixel.x, -uHalfPixel.y));
        gl_FragColor = c / 8.0;
      }`}),c=new _t({...a,uniforms:r(),fragmentShader:`
      uniform sampler2D tMap;
      uniform vec2 uHalfPixel;
      varying vec2 vUv;
      void main() {
        vec2 h = uHalfPixel;
        vec4 c = texture2D(tMap, vUv + vec2(-h.x * 2.0, 0.0));
        c += texture2D(tMap, vUv + vec2(-h.x, h.y)) * 2.0;
        c += texture2D(tMap, vUv + vec2(0.0, h.y * 2.0));
        c += texture2D(tMap, vUv + vec2(h.x, h.y)) * 2.0;
        c += texture2D(tMap, vUv + vec2(h.x * 2.0, 0.0));
        c += texture2D(tMap, vUv + vec2(h.x, -h.y)) * 2.0;
        c += texture2D(tMap, vUv + vec2(0.0, -h.y * 2.0));
        c += texture2D(tMap, vUv + vec2(-h.x, -h.y)) * 2.0;
        gl_FragColor = c / 12.0;
      }`}),l=new _t({uniforms:{tMap:{value:null}},vertexShader:i,fragmentShader:`
      uniform sampler2D tMap;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tMap, vUv);
        float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
        c.rgb = mix(vec3(l), c.rgb, ${f_.toFixed(2)}) * ${p_.toFixed(2)};
        gl_FragColor = c;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}),h=new ze(new yi(2,2),o);h.frustumCulled=!1;let u=new mn;return u.add(h),{targets:n,down:o,up:c,composite:l,quad:h,scene:u,camera:new Zn(-1,1,1,-1,0,1),size:new te,dispose(){n.forEach(d=>d.dispose()),o.dispose(),c.dispose(),l.dispose(),h.geometry.dispose()}}}function b_(s){let e=new mn,t=new ze(new Ta(10,48,24),new _t({side:At,depthWrite:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vDir;
      void main() {
        float y = vDir.y;
        // Grises casi neutros, con apenas un toque fr\xEDo: con los azules del agua el acero se ve\xEDa azul
        // (Paulo). El tono del agua ya lo ponen las luces y la niebla de la escena.
        vec3 deep = vec3(0.012, 0.015, 0.018);
        vec3 mid = vec3(0.075, 0.085, 0.095);
        vec3 surface = vec3(0.84, 0.88, 0.91);
        vec3 c = y < 0.05 ? mix(mid, deep, smoothstep(0.05, -0.55, y)) : mix(mid, surface, smoothstep(0.1, 0.95, y));
        gl_FragColor = vec4(c, 1.0);
      }`}));e.add(t);let n=__(),i=[[9,4,3.4,[0,7,-3]],[5,2.2,1.7,[1.5,4.5,7]],[1.4,7,1.5,[-7,1.5,1.5]],[1.4,7,.9,[7,1,-1]]];for(let[o,c,l,h]of i){let u=new ze(new yi(o,c),new Nt({map:n,color:new Ae(16054266).multiplyScalar(l),side:mt}));u.position.set(...h),u.lookAt(0,0,0),e.add(u)}let r=new bi(s),a=r.fromScene(e,.015).texture;return r.dispose(),e.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),n.dispose(),a}function __(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.45,"#d9d9d9"),t.addColorStop(1,"#000"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new ir(s);return n.colorSpace=ut,n}function M_(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,63);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(250,253,255,.95)"),t.addColorStop(.3,"rgba(200,232,255,.38)"),t.addColorStop(.6,"rgba(140,200,250,.08)"),t.addColorStop(1,"rgba(140,200,250,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ir(s)}var Ka=class{constructor(e,t,n){this.wheel=e,this.needleLabel=t,this.ticks=[];for(let i=0;i<=n;i+=25){let r=i%100===0||i===n,a=document.createElement("div");a.className=`tick ${r?"major":"minor"}`,a.innerHTML=`<i class="line"></i><span class="text">${i} m</span>`,e.appendChild(a),this.ticks.push({meters:i,el:a,major:r,text:a.querySelector(".text")})}}resize(){this.radius=Math.max(95,(this.wheel.clientHeight||420)*.46)}update(e){this.needleLabel.textContent=`${Math.round(e)} m`,this.radius||this.resize();let t=this.radius,n=1-Math.cos(83*Math.PI/180);for(let i of this.ticks){let r=(e-i.meters)*.31,a=Math.abs(r),o=a<83;if(i.el.style.display=o?"flex":"none",!o)continue;let c=10*(1-Math.cos(a*Math.PI/180))/n;i.el.style.transform=`translateX(${c.toFixed(2)}px) translateY(-50%) rotateX(${r.toFixed(3)}deg) translateZ(${t.toFixed(1)}px)`;let l=Math.max(0,1-Math.pow(a/86,2.35)),h=Math.min(1,Math.max(.08,(83-a)/16));i.el.style.opacity=(l*h*(i.major?1:.44)).toFixed(3),i.text.style.visibility=a<3.8?"hidden":"visible"}}};var Ja=class{constructor(e,t){this.host=e,this.onChange=t,this.pending=!1,this.handler=()=>{this.y=window.scrollY,!this.pending&&(this.pending=!0,requestAnimationFrame(()=>{this.pending=!1;let n=this.progress();n!==this.last&&(this.last=n,this.onChange(n))}))},this.remeasure=()=>{this.locate(),this.last=NaN,this.handler()},window.addEventListener("scroll",this.handler,{passive:!0}),window.addEventListener("resize",this.remeasure,{passive:!0}),window.addEventListener("load",this.remeasure),this.resizeObserver=new ResizeObserver(this.remeasure),this.resizeObserver.observe(e),this.resizeObserver.observe(document.documentElement),this.locate(),this.last=this.progress(),this.onChange(this.last)}locate(){let e=this.host.getBoundingClientRect();this.top=e.top+window.scrollY,this.height=e.height,this.viewH=window.innerHeight,this.y=window.scrollY}progress(){let e=this.top-this.y,t=this.height-this.viewH,n=t>1?-e/t:(this.viewH-e)/(this.viewH+this.height);return Math.min(1,Math.max(0,n))}dispose(){window.removeEventListener("scroll",this.handler),window.removeEventListener("resize",this.remeasure),window.removeEventListener("load",this.remeasure),this.resizeObserver.disconnect()}};var Qa=class{constructor(e){this.probe=document.createElement("div"),this.probe.setAttribute("aria-hidden","true"),this.probe.style.cssText="position:absolute;top:0;left:0;width:0;height:100vh;visibility:hidden;pointer-events:none",e.appendChild(this.probe),this.width=-1,this.update=()=>{if(window.innerWidth===this.width)return;this.width=window.innerWidth;let t=this.probe.getBoundingClientRect().height/100;t>0&&document.documentElement.style.setProperty("--mc-stable-vh",`${t.toFixed(4)}px`)},window.addEventListener("resize",this.update,{passive:!0}),this.update()}dispose(){window.removeEventListener("resize",this.update),this.probe.remove()}};var Ss="M0 15.9 C4 15.1 8 14.9 12 14.7 C16 14.4 20 14.4 24 14.3 C28 14.2 32 14 36 14.1 C40 14.3 44 14.8 48 15.3 C52 15.8 56 16.9 60 17.2 C64 17.4 68 17.3 72 17 C76 16.6 80 15.5 84 15.1 C88 14.6 92 14.4 96 14.4 C100 14.5 104 15.2 108 15.5 C112 15.8 116 16 120 16 C124 16 128 15.8 132 15.7 C136 15.7 140 15.9 144 15.8 C148 15.7 152 15.7 156 15.1 C160 14.5 164 13.2 168 12.3 C172 11.3 176 9.9 180 9.4 C184 8.8 188 9 192 9.2 C196 9.4 200 10.4 204 10.8 C208 11.2 212 11.5 216 11.8 C220 12.2 224 12.3 228 12.8 C232 13.3 236 14.1 240 14.6 C244 15.1 248 15.6 252 15.8 C256 16 260 15.5 264 15.7 C268 15.9 272 16.2 276 17 C280 17.8 284 19.5 288 20.7 C292 21.9 296 23.3 300 24.1 C304 24.9 308 25.1 312 25.3 C316 25.6 320 25.6 324 25.7 C328 25.8 332 26 336 25.9 C340 25.7 344 25.2 348 24.7 C352 24.2 356 23.1 360 22.8 C364 22.6 368 22.7 372 23 C376 23.4 380 24.5 384 24.9 C388 25.4 392 25.6 396 25.6 C400 25.5 404 24.8 408 24.5 C412 24.2 416 24 420 24 C424 24 428 24.2 432 24.3 C436 24.3 440 24.1 444 24.2 C448 24.3 452 24.3 456 24.9 C460 25.5 464 26.8 468 27.7 C472 28.7 476 30.1 480 30.6 C484 31.2 488 31 492 30.8 C496 30.6 500 29.6 504 29.2 C508 28.8 512 28.5 516 28.2 C520 27.8 524 27.7 528 27.2 C532 26.7 536 25.9 540 25.4 C544 24.9 548 24.4 552 24.2 C556 24 560 24.5 564 24.3 C568 24.1 572 23.8 576 23 C580 22.2 584 20.5 588 19.3 C592 18.1 596 16.7 600 15.9";var Es="steps(210)";function eo(s=256){let e=Ss.match(/-?\d+(?:\.\d+)?/g).map(Number),t=new Float32Array(s),n=(e.length-2)/6,i=600/n;for(let r=0;r<s;r++){let a=r/s*600,o=Math.min(n-1,Math.floor(a/i)),c=(a-o*i)/i,l=e[1+o*6],[h,u,d]=[e[3+o*6],e[5+o*6],e[7+o*6]],p=1-c;t[r]=(p*p*p*l+3*p*p*c*h+3*p*c*c*u+c*c*c*d)/40}return t}var Tp=[60,30],w_=[24],S_=8e3,E_=1920,A_=`
  attribute vec2 aPos;
  varying vec2 vScreen;
  void main() {
    vScreen = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5); // 0..1, y hacia abajo como en CSS
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`,T_=`
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uRes;    // tama\xF1o del canvas en CSS px
  uniform vec2 uImg;    // tama\xF1o de la imagen
  uniform float uTime;
  uniform float uDepth; // 0 en la superficie, 1 al fondo
  uniform float uAnchor; // 0 = imagen anclada arriba, 1 = abajo (como background-position-y)
  uniform float uRays;      // intensidad de la animaci\xF3n de los rayos (1 = normal, 0 = quietos)
  uniform float uRaySpeed;  // velocidad de la animaci\xF3n de los rayos (1 = normal)
  uniform float uShift;     // corrimiento hacia abajo de la imagen (CSS px; .bg usa --bg-shift)
  uniform float uOpen;      // \xE1ngulo bajo la superficie: 0 a ras del agua, 1 ya abajo (setOpen)
  uniform sampler2D uWaveTex; // perfil de la ola de la l\xEDnea del agua (wave-path.js), repetido a lo ancho
  uniform vec4 uWave;       // esa ola: arriba e izquierda de su dibujo y su alto (CSS px), y su fase (0 a 1)
  uniform float uWaveOn;    // 0 sin ola (ya abajo), 1 con ella (setWave)
  varying vec2 vScreen;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  // Ruido suave (0 a 1): manchas sin un patr\xF3n que se repita.
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // Altura de la ola de .waterline en la columna x (CSS px): su dibujo se repite cada 15 altos y avanza con
  // la fase, como su m\xE1scara en CSS.
  float surfaceY(float x) {
    float u = fract((x - uWave.y) / (15.0 * uWave.z) + uWave.w);
    return uWave.x + uWave.z * texture2D(uWaveTex, vec2(u, 0.5)).r;
  }

  // Mismo encuadre que el fondo CSS: "cover" centrado y anclado seg\xFAn uAnchor, y al bajar se acerca
  // desde abajo (escala 1 \u2192 1,35). As\xED el fondo de respaldo y este coinciden exacto.
  vec2 coverUv(vec2 p) {
    // Con la escena de la superficie, la imagen empieza en la l\xEDnea del agua (lo de arriba lo tapa la
    // escena): justo bajo la ola se ve la superficie desde abajo, con sus brillos y rayos.
    p.y -= uShift;
    float s = max(uRes.x / uImg.x, uRes.y / uImg.y);
    // Cambio de \xE1ngulo (Paulo): con la c\xE1mara a ras del agua, la superficie vista desde abajo (el 17 % de
    // arriba de la imagen) se ve de canto, como una franja fina bajo la ola, y debajo ya est\xE1 el agua con
    // los rayos. Al bajar se abre a su tama\xF1o, como al mirarla desde m\xE1s abajo.
    if (p.y > 0.0 && uOpen < 1.0) {
      float band = 0.17 * uImg.y * s;
      float seen = band * mix(0.1, 1.0, uOpen);
      p.y = p.y < seen ? p.y * band / seen : p.y - seen + band;
    }
    vec2 origin = vec2(uRes.x * 0.5, uRes.y);
    p = origin + (p - origin) / (1.0 + uDepth * 0.35);
    vec2 size = uImg * s;
    vec2 offset = vec2((uRes.x - size.x) * 0.5, (uRes.y - size.y) * uAnchor);
    return (p - offset) / size;
  }

  void main() {
    vec2 ps = vScreen * uRes; // CSS px de la hero
    vec2 uv = coverUv(ps);

    // Superficie (franja de arriba de la imagen): ondas suaves que desplazan la imagen, m\xE1s
    // finas y r\xE1pidas mezcladas con otras largas, para que no se vea un patr\xF3n repetido.
    float surface = 1.0 - smoothstep(0.10, 0.30, uv.y);
    float t = uTime;
    vec2 wave = vec2(
      sin(uv.y * 70.0 + t * 1.25 + sin(uv.x * 11.0 + t * 0.6) * 1.8) +
        0.5 * sin(uv.x * 23.0 - t * 0.9),
      cos(uv.x * 46.0 - t * 1.05 + sin(uv.y * 25.0 + t * 0.8) * 1.4) +
        0.5 * cos(uv.y * 31.0 + t * 0.7)
    );
    uv += wave * 0.0022 * surface;

    // Rayos que se mecen: la columna de agua (sin la superficie ni las rocas) se desplaza de lado
    // con ondas lentas, m\xE1s abajo m\xE1s, como los rayos que se mueven con las olas. Las rocas del
    // fondo quedan quietas.
    float column = smoothstep(0.08, 0.30, uv.y) * (1.0 - smoothstep(0.70, 0.92, uv.y));
    float rt = t * uRaySpeed;
    float sway = sin(rt * 0.38 + uv.x * 7.0) * 0.6 + sin(rt * 0.23 - uv.x * 3.1 + 1.7) * 0.4;
    // Abajo los rayos llegan hasta las rocas: el vaiv\xE9n solo mueve las zonas claras (la luz) y
    // deja quietas las rocas oscuras, para que el fondo no se vea ondulando.
    float lower = smoothstep(0.40, 0.60, uv.y);
    // Abajo los rayos son m\xE1s tenues: el umbral de "luz" baja con la profundidad de la imagen.
    float lightHere = smoothstep(mix(0.10, 0.035, lower), mix(0.30, 0.14, lower), dot(texture2D(uTex, clamp(uv, 0.001, 0.999)).rgb, vec3(0.299, 0.587, 0.114)));
    float lowerWeight = mix(1.0, lightHere * 1.6, lower);
    uv.x += sway * 0.011 * uRays * column * lowerWeight * (0.4 + uv.y);

    vec3 col = texture2D(uTex, clamp(uv, 0.001, 0.999)).rgb;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));

    // Brillo de la superficie: el reflejo se enciende y apaga donde la imagen ya es clara, como
    // la luz que atraviesa las olas.
    float glint = sin(uv.x * 90.0 + t * 1.7 + wave.y * 2.0) * sin(uv.y * 160.0 - t * 1.3 + wave.x * 2.0);
    col += col * smoothstep(0.25, 0.7, lum) * max(glint, 0.0) * 0.45 * surface;

    // Rayos que respiran: bandas inclinadas que viajan de lado y suben y bajan el brillo de las
    // zonas claras, m\xE1s un pulso general lento. Se apagan al bajar, donde ya no llega el sol.
    float along = uv.x + uv.y * 0.18;
    float breathe = sin(along * 34.0 - rt * 0.75) * 0.65 + sin(along * 9.0 + rt * 0.42 + 1.3) * 0.35;
    float pulse = 1.0 + 0.22 * sin(rt * 0.6);
    // Un haz m\xE1s brillante que cruza lento de un lado a otro, como cuando una ola enfoca la luz.
    float sweep = exp(-pow((along - (fract(rt * 0.035) * 1.6 - 0.3)) * 7.0, 2.0));
    // Los rayos respiran en toda su largo (hasta ~85 % de la imagen), m\xE1s suave abajo.
    float lowerRays = smoothstep(0.40, 0.60, uv.y);
    float rays = smoothstep(mix(0.08, 0.035, lowerRays), mix(0.35, 0.14, lowerRays), lum)
      * (1.0 - smoothstep(0.62, 0.90, uv.y)) * max(0.0, 1.0 - uDepth * 2.4)
      * mix(1.0, 1.8, lowerRays); // abajo la luz es poca: el mismo pulso se nota menos y se refuerza
    float gain = pulse * (1.0 + breathe * 0.55) + sweep * 0.45;
    col *= mix(1.0, gain, rays * clamp(uRays, 0.0, 3.0));

    // Cara de abajo de la superficie, justo bajo la ola (referencias de Paulo: fotos mitad sobre y mitad
    // bajo el agua). A ras del agua, la superficie vista desde abajo refleja el agua como un espejo
    // (reflexi\xF3n total): una franja algo m\xE1s clara, con manchas de luz que se deforman y viajan. Sigue la
    // ola de .waterline (mismo dibujo y fase) y se apaga al bajar, cuando ya se la ve desde lejos.
    float edge = uWaveOn * (1.0 - uOpen);
    if (edge > 0.001) {
      float under = ps.y - surfaceY(ps.x); // px bajo la ola
      // Su alto cambia a lo ancho y con el tiempo: el borde de abajo no copia la ola (se ver\xEDa dibujado).
      float band = uWave.z * (0.6 + 0.9 * noise(vec2(ps.x * 0.011 + t * 0.12, t * 0.07)));
      // M\xE1s clara a media franja y sin borde: justo bajo el menisco oscuro otra raya clara se ver\xEDa dibujada.
      float k = edge * smoothstep(1.0, band * 0.45, under) * (1.0 - smoothstep(band * 0.45, band, under));
      if (k > 0.001) {
        // El espejo: el agua de m\xE1s abajo, dada vuelta (junto a la ola se refleja lo m\xE1s lejano) y ondulada.
        float wob = sin(ps.x * 0.031 + t * 1.5 + under * 0.3) * 2.5 + sin(ps.x * 0.012 - t * 0.8) * 3.5;
        vec3 refl = texture2D(uTex, clamp(coverUv(vec2(ps.x + wob, ps.y + band * 2.6 - under * 2.4)), 0.001, 0.999)).rgb;
        // Manchas de luz alargadas a lo ancho que se deforman y viajan (la luz que la superficie concentra). En
        // alto van por la pantalla y no por la distancia a la ola, para que no repitan su forma.
        vec2 q = vec2(ps.x * 0.02 - t * 0.3, ps.y * 0.14 - t * 0.2);
        q.x += sin(q.y * 2.1 + t * 0.6) * 0.7;
        float light = smoothstep(0.55, 0.9, noise(q) * 0.65 + noise(q * 2.3 + 4.1) * 0.35);
        vec3 glass = refl * 1.15 + vec3(0.56, 0.84, 0.9) * (0.05 + 0.26 * light);
        col = mix(col, glass, k * 0.65);
      }
    }

    // Grano de medio tono: rompe los escalones de los degradados oscuros (banding).
    col += (hash(gl_FragCoord.xy + fract(t) * 61.0) - 0.5) * (1.5 / 255.0);
    gl_FragColor = vec4(col, 1.0);
  }
`,to=class{constructor(e,{src:t="",reducedMotion:n=!1,onReady:i,onLost:r}={}){if(this.canvas=e,this.reducedMotion=n,this.onReady=i,this.onLost=r,this.depth=0,this.anchor=0,this.rays=1,this.raySpeed=1,this.time=0,this.running=!1,this.ready=!1,!!t)try{this.init(t)}catch(a){console.warn("[mc-rov-descent] Agua animada no disponible, queda el fondo fijo",a),this.gl=null}}init(e){let t=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!t)return;this.gl=t;let n=t.createProgram();for(let[a,o]of[[t.VERTEX_SHADER,A_],[t.FRAGMENT_SHADER,T_]]){let c=t.createShader(a);if(t.shaderSource(c,o),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(c));t.attachShader(n,c),t.deleteShader(c)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n));t.useProgram(n),this.program=n,this.buffer=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let i=t.getAttribLocation(n,"aPos");t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0),this.u=Object.fromEntries(["uTex","uRes","uImg","uTime","uDepth","uAnchor","uRays","uRaySpeed","uShift","uOpen","uWaveTex","uWave","uWaveOn"].map(a=>[a,t.getUniformLocation(n,a)])),this.waveTexture=t.createTexture(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.waveTexture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.LUMINANCE,256,1,0,t.LUMINANCE,t.UNSIGNED_BYTE,Uint8Array.from(eo(256),a=>Math.round(a*255))),t.uniform1i(this.u.uWaveTex,1),t.activeTexture(t.TEXTURE0),this.onContextLost=a=>{a.preventDefault(),this.ready=!1,this.stop(),this.onLost?.()},this.canvas.addEventListener("webglcontextlost",this.onContextLost);let r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{this.gl&&(this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,r),t.uniform1i(this.u.uTex,0),t.uniform2f(this.u.uImg,r.naturalWidth,r.naturalHeight),this.ready=!0,this.draw(),this.onReady?.(),this.wantRunning&&this.start())},r.onerror=()=>console.warn("[mc-rov-descent] No carg\xF3 el fondo para el agua animada"),r.src=e}setSize(e,t){this.cssWidth=Math.max(1,e),this.cssHeight=Math.max(1,t);let n=Math.min(1,E_/this.cssWidth);this.canvas.width=Math.max(1,Math.round(this.cssWidth*n)),this.canvas.height=Math.max(1,Math.round(this.cssHeight*n)),this.draw()}setAnchor(e){this.anchor=e,this.running||this.draw()}setRays(e,t){Number.isFinite(e)&&(this.rays=Math.max(0,Math.min(3,e))),Number.isFinite(t)&&(this.raySpeed=Math.max(0,Math.min(4,t))),this.running||this.draw()}setShift(e){e!==this.shift&&(this.shift=e,this.running||this.draw())}setOpen(e){e!==this.open&&(this.open=e,this.running||this.draw())}setWave(e){let t=e?`${e.top.toFixed(1)}|${e.left.toFixed(1)}|${e.h}|${e.on}`:"";t!==this.waveKey&&(this.waveKey=t,this.wave=e,this.running||this.draw())}setDepth(e){this.depth=e,this.running||this.draw()}start(){if(this.wantRunning=!0,this.running||this.reducedMotion||!this.ready)return;this.running=!0;let e=performance.now();this.step=this.step||0;let t=1e3/60,n=0,i=e,r=a=>{if(!this.running)return;this.raf=requestAnimationFrame(r);let o=a-e,c=Tp[this.step];c&&o<1e3/c-2||(e=a,this.time+=Math.min(o/1e3,.1),o<100&&(t=t*.95+o*.05,n++),n>90&&this.step<Tp.length-1&&t>w_[this.step]?(this.step++,n=0,i=a):this.step>0&&a-i>S_&&(this.step--,n=0,t=1e3/60,i=a),this.draw())};this.raf=requestAnimationFrame(r)}stop(){this.wantRunning=!1,this.running=!1,cancelAnimationFrame(this.raf)}draw(){let{gl:e}=this;if(!e||!this.ready||!this.cssWidth)return;e.viewport(0,0,this.canvas.width,this.canvas.height),e.uniform2f(this.u.uRes,this.cssWidth,this.cssHeight),e.uniform1f(this.u.uTime,this.time),e.uniform1f(this.u.uDepth,this.depth),e.uniform1f(this.u.uAnchor,this.anchor),e.uniform1f(this.u.uRays,this.rays),e.uniform1f(this.u.uRaySpeed,this.raySpeed),e.uniform1f(this.u.uShift,this.shift||0),e.uniform1f(this.u.uOpen,this.open??1);let t=this.wave;if(e.uniform1f(this.u.uWaveOn,t?t.on:0),t){let n=this.reducedMotion?0:document.timeline?.currentTime??performance.now();e.uniform4f(this.u.uWave,t.top,t.left,t.h,n/1e3/7%1)}e.drawArrays(e.TRIANGLES,0,3)}dispose(){this.stop();let{gl:e}=this;e&&(this.canvas.removeEventListener("webglcontextlost",this.onContextLost),e.deleteTexture(this.texture),e.deleteTexture(this.waveTexture),e.deleteBuffer(this.buffer),e.deleteProgram(this.program),e.getExtension("WEBGL_lose_context")?.loseContext(),this.gl=null)}};var si=(s,e)=>`url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 ${s}' preserveAspectRatio='none'%3E${e}%3C/svg%3E")`,io=(s,e,t)=>`%3ClinearGradient id='${s}' gradientUnits='userSpaceOnUse' x1='0' x2='600' y1='0' y2='0'%3E${t.map((n,i)=>`%3Cstop offset='${(i/(t.length-1)).toFixed(3)}' stop-color='rgb(${e})' stop-opacity='${n}'/%3E`).join("")}%3C/linearGradient%3E`,fr=(s,e,t,n="")=>`%3Cpath d='${Ss}' fill='none' stroke='${s}' stroke-width='${e}' transform='translate(0 ${t})' vector-effect='non-scaling-stroke'${n}/%3E`,Rp=(s,e,t,n,i=0)=>`%3Cfilter id='${s}' filterUnits='userSpaceOnUse' x='0' y='0' width='600' height='60'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${n}' numOctaves='2' seed='${t}' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1' result='n'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='n' scale='${e}' xChannelSelector='R' yChannelSelector='G'/%3E`+(i?`%3CfeGaussianBlur stdDeviation='${i}'/%3E`:"")+"%3C/filter%3E",Sh=`%3Cdefs%3E${io("e","232,247,253",[.6,.26,.68,.34,.54,.2,.64,.4,.68,.24,.56,.36,.6])}${io("d","2,22,36",[.4,.18,.5,.28,.55,.22,.45,.32,.55,.18,.4,.5,.4])}`+io("k","150,214,236",[.24,.1,.3,.14,.26,.08,.28,.12,.3,.1,.24,.16,.24])+"%3Cfilter id='b' x='0' y='-1' width='1' height='3'%3E%3CfeGaussianBlur stdDeviation='.8'/%3E%3C/filter%3E"+Rp("j",2,7,".035 .02",.3)+Rp("q",3.2,12,".028 .02",.7)+"%3C/defs%3E"+fr("url(%23d)",2.4,3.4," filter='url(%23b)'")+fr("url(%23k)",3,6.6," filter='url(%23q)'")+fr("url(%23e)",1.1,.9," filter='url(%23j)'"),Cp=si(60,Sh),Lp=s=>si(60,"%3Cdefs%3E%3ClinearGradient id='w' gradientUnits='userSpaceOnUse' x1='0' x2='600' y1='0' y2='0' spreadMethod='repeat'%3E"+[[0,0],[.08,.3],[.17,0],[.4,0],[.48,.22],[.57,0],[.71,0],[.8,.34],[.9,0],[1,0]].map(([e,t])=>`%3Cstop offset='${e}' stop-color='rgb(228,246,253)' stop-opacity='${t}'/%3E`).join("")+(s?"":"%3CanimateTransform attributeName='gradientTransform' type='translate' from='0 0' to='600 0' dur='13s' repeatCount='indefinite'/%3E")+"%3C/linearGradient%3E%3C/defs%3E"+fr("url(%23w)",2.2,1.4)),R_=Lp(!1),C_=Lp(!0),Dp=s=>`%3Cpath d='${Ss}' fill='none' stroke='rgb(255,255,255)' stroke-opacity='.95' stroke-width='1.6' transform='translate(0 1)' vector-effect='non-scaling-stroke' stroke-linecap='round' stroke-dasharray='3 27 1.5 44 7 61 2 35'`+(s?"/%3E":"%3E%3Canimate attributeName='stroke-dashoffset' from='0' to='-180.5' dur='3.6s' repeatCount='indefinite'/%3E%3C/path%3E"),P_=si(60,Sh+Dp(!1)),I_=si(60,Sh+Dp(!0)),Pp=si(80,`%3Cdefs%3E${io("r","244,252,255",[.5,.24,.58,.32,.46,.18,.54,.36,.58,.22,.46,.3,.5])}%3Cfilter id='n' filterUnits='userSpaceOnUse' x='0' y='0' width='600' height='80'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.011 .075' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.6 0 0 0 -1.25'/%3E%3C/filter%3E%3ClinearGradient id='f' x1='0' x2='0' y1='0' y2='1'%3E%3Cstop offset='.2' stop-color='rgb(255,255,255)' stop-opacity='0'/%3E%3Cstop offset='.85' stop-color='rgb(255,255,255)'/%3E%3C/linearGradient%3E%3Cmask id='m'%3E%3Crect width='600' height='80' fill='url(%23f)'/%3E%3C/mask%3E%3C/defs%3E%3Crect width='600' height='80' filter='url(%23n)' mask='url(%23m)' opacity='.42'/%3E`+fr("url(%23r)",1.2,39.1)),L_=eo(600),D_=[[14,1.5,2.2,2.3,.2],[49,6,1.3,3.4,1.7],[88,2.5,1.8,2.7,.9],[131,11,1.1,3.9,2.6],[167,1.8,2.4,2.2,1.4],[205,4.5,1.4,3.1,.4],[246,2,2,2.6,2.1],[288,8,1.2,3.6,1],[324,1.5,2.3,2.4,.1],[366,5,1.5,3,2.4],[409,2.2,1.9,2.8,1.6],[447,10,1.1,4.1,.7],[489,1.6,2.2,2.5,1.9],[531,6.5,1.4,3.3,.5],[572,2.4,1.8,2.9,2.8]],Np=s=>si(80,"%3Cdefs%3E%3CradialGradient id='s'%3E%3Cstop offset='0' stop-color='rgb(255,255,255)'/%3E%3Cstop offset='.3' stop-color='rgb(255,255,255)' stop-opacity='.85'/%3E%3Cstop offset='1' stop-color='rgb(255,255,255)' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E"+D_.map(([e,t,n,i,r])=>`%3Ccircle cx='${e}' cy='${(40+L_[e]*40-t).toFixed(1)}' r='${n}' fill='url(%23s)'`+(s?" opacity='.45'/%3E":` opacity='0'%3E%3Canimate attributeName='opacity' values='0;1;0;0' keyTimes='0;.15;.4;1' dur='${i}s' begin='-${r}s' repeatCount='indefinite'/%3E%3C/circle%3E`)).join("")),N_=Np(!1),U_=Np(!0),Ip=si(40,`%3Cpath d='${Ss} L600 40 L0 40Z'/%3E`),no=si(40,`%3Cpath d='${Ss} L600 0 L0 0Z'/%3E`),Up=`
:host {
  --mc-fondo: #071521;
  --mc-fondo-medio: #00365f;
  --mc-texto: #e8f1f7;
  --mc-texto-suave: #a9c6d8;
  --mc-acento: #56acde;
  --mc-titulo: 'Montserrat', Arial, sans-serif;
  --mc-cuerpo: 'Inter', Arial, sans-serif;
  display: block;
  position: relative;
  min-height: 100vh;
  color: var(--mc-texto);
  font-family: var(--mc-cuerpo);
}
* { box-sizing: border-box; }
.stage {
  position: sticky;
  top: 0;
  height: 100vh;
  min-height: 560px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, #0b2a44 0%, var(--mc-fondo) 58%, #03090f 100%);
}

/* Agua: fondo, rayos, superficie y part\xEDculas, todo detr\xE1s del ROV. */
.water { position: absolute; inset: 0; z-index: -2; pointer-events: none; overflow: hidden; }
.bg {
  position: absolute;
  inset: 0;
  /* Anclado arriba por defecto: en pantallas anchas la imagen se recorta y la superficie del
     agua es lo que m\xE1s importa conservar. */
  background: var(--bg-image, none) center var(--mc-bg-y, 0%) / cover no-repeat;
  /* Al descender, la superficie sale por arriba y el fondo rocoso se acerca (crece desde abajo).
     Es el efecto de bajar sin mover el ROV. */
  transform-origin: 50% 100%;
  /* --bg-shift: con la escena de la superficie, la imagen empieza en la l\xEDnea del agua (water.js uShift). */
  transform: translateY(var(--bg-shift, 0px)) scale(calc(1 + var(--depth, 0) * 0.35));
  will-change: transform;
}
/* Oscurece la izquierda para que el texto blanco se lea sobre cualquier fondo. */
.water::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(2, 10, 19, 0.72) 0%, rgba(3, 15, 27, 0.45) 32%, rgba(4, 18, 32, 0.08) 60%, rgba(2, 10, 19, 0.25) 100%);
}
/* Agua animada (WebGL): parte invisible y reemplaza al fondo fijo cuando ya dibuj\xF3. */
.water-fx { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity .4s; }
.stage.gl-water .water-fx { opacity: 1; }
.stage::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  /* El agua se oscurece al bajar: la capa se vuelve m\xE1s opaca con la profundidad. */
  background: #010810;
  opacity: calc(var(--depth, 0) * 0.6);
}
.viewer {
  position: absolute;
  inset: 0 -2.5vw 0 13.5vw;
  z-index: 2;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
}
.viewer.dragging { cursor: grabbing; }
/* Sobre un vecino del carrusel: un clic lo trae al frente. */
.viewer.pick { cursor: pointer; }
.viewer canvas { width: 100%; height: 100%; display: block; touch-action: pan-y; }
.copy {
  position: absolute;
  z-index: 3;
  left: clamp(110px, 9.2vw, 187px);
  top: 50%;
  transform: translateY(-46%);
  max-width: min(60vw, 900px);
  pointer-events: none;
}
.copy a { pointer-events: auto; }
/* Textos por ROV (model-texts): todos los bloques en el mismo lugar; cada uno sube y baja con su ROV
   (index.js, layoutTexts). */
.copy-stops { display: grid; }
.copy-block { grid-area: 1 / 1; align-self: center; will-change: transform, opacity; }
/* Portada del descenso (surface-style="intro"): no es una ficha de ROV. T\xEDtulo m\xE1s grande y en dos
   l\xEDneas, y un mapa de las paradas como una regla horizontal de profundidad que lleva a cada una. */
.copy-intro h1 { font-size: clamp(46px, 5vw, 92px); max-width: 11ch; text-wrap: balance; }
.copy-intro .sub { max-width: 26ch; }
.stops-map { display: flex; flex-wrap: wrap; gap: 0; margin: 30px 0 0; padding: 0; list-style: none; max-width: min(640px, 52vw); border-top: 1px solid rgba(169, 198, 216, .28); }
.stops-map li { flex: 1 1 0; min-width: 88px; }
.stops-map button {
  position: relative; display: grid; gap: 5px; width: 100%; min-height: 44px; padding: 12px 10px 0 0; border: 0; background: none;
  color: var(--mc-texto-suave); text-align: left; cursor: pointer; pointer-events: auto; font: 500 11px/1.3 var(--mc-cuerpo);
}
.stops-map button::before { content: ''; position: absolute; left: 0; top: -4px; width: 7px; height: 7px; border-radius: 50%; background: var(--mc-acento); box-shadow: 0 0 10px var(--mc-acento); }
.stops-map b { font: 700 14px/1 var(--mc-titulo); color: var(--mc-texto); font-variant-numeric: tabular-nums; }
.stops-map button:hover b, .stops-map button:hover span { color: var(--mc-texto); }
.stops-map button:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 3px; }

/* Portada A, cinematogr\xE1fica: centrada y monumental; la l\xEDnea del agua cruza el t\xEDtulo y lo de abajo
   queda bajo el agua (tinte y un leve desenfoque). Arriba de la l\xEDnea, un poco m\xE1s de luz, como en la
   superficie. La ola corre de lado; con \xABreducir movimiento\xBB, quieta. */
.cover-cinematic { position: relative; width: min(1100px, 92vw); text-align: center; align-self: center; }
/* Velo detr\xE1s del t\xEDtulo y la bajada (revisi\xF3n de la portada, 2026-12-03): un degradado radial azul oscuro de la
   marca, muy suave (24 % en el centro) y que se desvanece hacia afuera. La nieve y las nubes compiten menos
   con las letras, sin contorno ni brillo; casi no se nota. Va bajo los textos, dentro del bloque (que es su
   propio contexto de apilamiento: will-change), as\xED que se desvanece con la portada al bajar. */
.cover-cinematic::before {
  content: ''; position: absolute; z-index: -1; left: 50%; top: 50%; width: 130%; height: 160%; translate: -50% -50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(0, 54, 95, .24), rgba(0, 54, 95, .17) 40%, rgba(0, 54, 95, .07) 72%, rgba(0, 54, 95, 0));
}
.cover-cinematic .eyebrow { justify-content: center; }
.cover-cinematic .eyebrow::before { display: none; }
.cover-cinematic .cover-title { position: relative; }
/* T\xEDtulo en dos l\xEDneas (coverLines, index.js), como en las portadas de referencia de Paulo: la primera m\xE1s
   liviana y un poco m\xE1s chica, la segunda ExtraBold y la que cruza el agua; m\xE1s angosto que antes, para tapar
   menos el volc\xE1n. Montserrat, la de la marca, en dos pesos (600 y 800). El relleno, compensado con margen
   negativo (no mueve nada), deja lugar a la m\xE1scara de la ola y a la sombra del texto. Abajo, 22 px m\xE1s: la
   m\xE1scara recorta en el borde de la caja y la sombra (24 px de desenfoque) se cortaba en l\xEDnea recta bajo la
   segunda l\xEDnea, que en el celular se ve\xEDa como una franja oscura detr\xE1s del t\xEDtulo. */
.cover-cinematic .cover-title > h1, .cover-cinematic .wl-title {
  box-sizing: border-box; margin: calc(22px - .35em) -.5em calc(clamp(34px, 3.3vw, 54px) - .1em - 22px); padding: .35em .5em calc(.1em + 22px);
  max-width: none; font-size: clamp(44px, 5.75vw, 96px); line-height: .97; text-wrap: balance;
}
.cover-cinematic .tl, .cover-cinematic .tl > span { display: block; }
.cover-cinematic .tl-a { font-size: .9em; font-weight: 600; letter-spacing: -.035em; color: #f0f7fb; }
.cover-cinematic .tl-b { font-weight: 800; letter-spacing: -.045em; color: #fff; }
/* El t\xEDtulo de verdad se ve solo sobre la ola; bajo ella est\xE1 su copia refractada (.wl-title). La m\xE1scara es
   la misma ola de .waterline, en el mismo lugar y con la misma fase (index.js: --tl-x, --tl-y y
   syncSceneWave). */
.cover-cinematic .cover-title > h1 {
  -webkit-mask: linear-gradient(#000, #000) 0 0 / 100% calc(var(--wl, 9999px) - var(--tl-y, 0px) + 1px) no-repeat, ${no} calc(-1 * var(--tl-x, 0px)) calc(var(--wl, 9999px) - var(--tl-y, 0px)) / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x;
  mask: linear-gradient(#000, #000) 0 0 / 100% calc(var(--wl, 9999px) - var(--tl-y, 0px) + 1px) no-repeat, ${no} calc(-1 * var(--tl-x, 0px)) calc(var(--wl, 9999px) - var(--tl-y, 0px)) / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x;
  animation: title-wave ${7}s ${Es} infinite;
}
@keyframes title-wave {
  to {
    -webkit-mask-position: 0 0, calc(-1 * var(--tl-x, 0px) - var(--wave-h, 40px) * 15) calc(var(--wl, 9999px) - var(--tl-y, 0px));
    mask-position: 0 0, calc(-1 * var(--tl-x, 0px) - var(--wave-h, 40px) * 15) calc(var(--wl, 9999px) - var(--tl-y, 0px));
  }
}
/* Bajo el agua, la copia del t\xEDtulo, refractada: el agua la corre unos px y la aplasta un poco desde la
   superficie (el quiebre de lo que entra al agua), la ti\xF1e y la desenfoca, y se mece con el oleaje. Es el
   \xFAnico movimiento permanente del t\xEDtulo, y solo bajo el agua (referencias de Paulo: movimiento fuerte solo
   al cruzar el agua). Con surface-wave="transition" (--wlk de 0 a 1) aparece de a poco. */
.cover-cinematic .wl-title {
  position: absolute; left: var(--tl-x, 0px); top: calc(var(--tl-y, 0px) - var(--wl, 9999px)); width: var(--tl-w, 100%); margin: 0;
  font-family: var(--mc-titulo); color: rgba(198, 233, 249, .9); pointer-events: none;
  transform-origin: 50% calc(var(--wl, 9999px) - var(--tl-y, 0px));
  transform: translate(calc(3px * var(--wlk, 1)), calc(1px * var(--wlk, 1))) scaleY(calc(1 - .035 * var(--wlk, 1)));
  filter: blur(calc(1.3px * var(--wlk, 1)));
  text-shadow: 0 0 18px rgba(110, 200, 240, calc(.45 * var(--wlk, 1)));
}
.cover-cinematic .wl-title .tl { color: inherit; }
.cover-cinematic .wl-sway { transform-origin: 50% calc(var(--wl, 9999px) - var(--tl-y, 0px) - .35em); animation: refract-sway 6.5s steps(60) infinite; }
@keyframes refract-sway {
  0%, 100% { transform: translateX(0) skewX(0deg); }
  30% { transform: translateX(1.6px) skewX(-.7deg); }
  65% { transform: translateX(-1.2px) skewX(.55deg); }
}
/* Aparici\xF3n al cargar, sin esperar al 3D: cada l\xEDnea sube desde su m\xE1scara (la segunda un poco despu\xE9s) y la
   bajada llega al final. Una sola vez; con \xABreducir movimiento\xBB, ya est\xE1. */
.cover-cinematic .tl { animation: tl-mask 1.5s linear both; }
.cover-cinematic .tl > span { animation: tl-rise 1.1s cubic-bezier(.16, 1, .3, 1) both; }
.cover-cinematic .tl-b, .cover-cinematic .tl-b > span { animation-delay: .16s; }
@keyframes tl-mask { 0%, 99% { clip-path: inset(-.5em -.6em -.22em -.6em); } 100% { clip-path: none; } }
/* Con la entrada del logo (intro.js, clase intro-fade), el t\xEDtulo no hace su subida: espera oculto y entra con
   un fundido corto cuando la apertura va en ~82 %, la bajada 120 ms despu\xE9s y la invitaci\xF3n a bajar a los
   150 ms (revisi\xF3n de ChatGPT con grabaciones: primero el paisaje, sin texto cortado en la rendija). Solo
   opacity, sin tocar la caja: no cambia nada de lugar. */
.stage.intro-fade .cover-cinematic :is(.tl, .tl > span, .sub) { animation: none; }
.stage.intro-fade .cover-cinematic :is(.cover-title > h1, .wl-title, .sub, .cover-mouse) { transition: opacity .28s ease; }
.stage.intro-fade .cover-cinematic .sub { transition-delay: .12s; }
.stage.intro-fade .cover-cinematic .cover-mouse { transition-delay: .15s; }
.stage.intro-hold .cover-cinematic :is(.cover-title > h1, .wl-title, .sub, .cover-mouse) { opacity: 0; }
@keyframes tl-rise { from { transform: translateY(132%); opacity: 0; } 40% { opacity: 1; } to { transform: none; opacity: 1; } }
.cover-cinematic .sub { margin: 0 auto; max-width: 34ch; position: relative; z-index: 2; animation: sub-in .9s .6s cubic-bezier(.2, .7, .2, 1) both; }
@keyframes sub-in { from { opacity: 0; transform: translateY(10px); } }
/* Al bajar, el t\xEDtulo se hunde (index.js: --dissolve, de 0 a 1 mientras se desvanece): se desenfoca hasta
   4 px; la bajada, adem\xE1s, baja un poco. */
.cover-cinematic.dissolving .cover-title > h1 { filter: blur(calc(var(--dissolve, 0) * 4px)); }
.cover-cinematic.dissolving .wl-title { filter: blur(calc(1.3px * var(--wlk, 1) + var(--dissolve, 0) * 4px)); }
.cover-cinematic.dissolving :is(.sub, .cover-mouse) { filter: blur(calc(var(--dissolve, 0) * 4px)); translate: 0 calc(var(--dissolve, 0) * 14px); }
/* Cada uno en su propia capa: as\xED el desenfoque lo aplica la tarjeta sobre la imagen ya pintada del texto. Sin
   esto, cada paso de --dissolve volv\xEDa a pintar el t\xEDtulo entero mientras se baja (lag al hacer scroll con
   gr\xE1ficos integrados, PC de Paulo, 2026-12-04). */
.cover-cinematic .cover-title > h1, .cover-cinematic .wl-title, .cover-cinematic :is(.sub, .cover-mouse) { will-change: filter, translate; }
.cover-cinematic .actions { justify-content: center; position: relative; z-index: 2; }
.waterline {
  position: absolute; z-index: 1; left: 50%; top: var(--wl, 58%); width: 100vw; height: 140vh; margin-left: calc(var(--wl-dx, 0px) - 50vw); pointer-events: none;
  background: linear-gradient(180deg, rgba(22, 110, 160, calc(.42 * var(--wlk, 1))), rgba(3, 20, 34, calc(.2 * var(--wlk, 1))) 30%, transparent 70%);
  -webkit-backdrop-filter: blur(calc(2.5px * var(--wlk, 1))) saturate(calc(1 + .25 * var(--wlk, 1))); backdrop-filter: blur(calc(2.5px * var(--wlk, 1))) saturate(calc(1 + .25 * var(--wlk, 1)));
  -webkit-mask: ${Ip} 0 0 / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x, linear-gradient(#000, #000) 0 calc(var(--wave-h, 40px) - 1px) / 100% 100% no-repeat;
  mask: ${Ip} 0 0 / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x, linear-gradient(#000, #000) 0 calc(var(--wave-h, 40px) - 1px) / 100% 100% no-repeat;
  animation: wave-run ${7}s ${Es} infinite;
}
.waterline::before { content: ''; position: absolute; inset: 0 0 auto; height: calc(var(--wave-h, 40px) * 1.5); background: ${P_} 0 0 / calc(var(--wave-h, 40px) * 15) calc(var(--wave-h, 40px) * 1.5) repeat-x; animation: wave-run-bg ${7}s ${Es} infinite; }
.waterline::after { content: ''; position: absolute; left: 0; right: 0; bottom: 100%; height: 60vh; background: linear-gradient(0deg, rgba(190, 225, 245, .14), transparent); }
/* Escena de la superficie (surface-media, surface-scene.js): el lago y el volc\xE1n en dos capas de video sobre
   la l\xEDnea del agua. Termina en la l\xEDnea del agua, que sube al descender (surface-scene.js, place); bajo ella, el agua de
   abajo. Encima de la escena, el t\xEDtulo y la l\xEDnea del agua; arriba, una sombra suave para el header. */
.surface-scene {
  position: absolute; left: 0; right: 0; top: 0; height: 100%; z-index: -1; overflow: hidden; pointer-events: none;
  transform: translateY(-100%); will-change: transform;
  /* El borde de abajo es la misma ola de .waterline (mismo dibujo, tama\xF1o y fase, que index.js
     sincroniza): el lago termina justo en la ola, sin una franja recta debajo. --wave-dx: d\xF3nde empieza
     la ola de .waterline respecto de la hero. */
  -webkit-mask: linear-gradient(#000, #000) 0 0 / 100% calc(100% - var(--wave-h, 40px) + 1px) no-repeat, ${no} var(--wave-dx, 0px) 100% / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x;
  mask: linear-gradient(#000, #000) 0 0 / 100% calc(100% - var(--wave-h, 40px) + 1px) no-repeat, ${no} var(--wave-dx, 0px) 100% / calc(var(--wave-h, 40px) * 15) var(--wave-h, 40px) repeat-x;
  animation: scene-wave ${7}s ${Es} infinite;
}
@keyframes scene-wave { to { -webkit-mask-position: 0 0, calc(var(--wave-dx, 0px) - var(--wave-h, 40px) * 15) 100%; mask-position: 0 0, calc(var(--wave-dx, 0px) - var(--wave-h, 40px) * 15) 100%; } }
.surface-scene.ss-gone { visibility: hidden; }
.ss-inner { position: absolute; inset: 0; will-change: transform; }
.ss-layer { position: absolute; left: 0; top: 0; will-change: transform; }
.ss-volcano, .ss-lake > * { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: fill; }
/* Sobre el borde de arriba de la imagen del volc\xE1n, el mismo cielo: en pantallas altas (celular) la imagen
   puede no llegar hasta arriba. Del color de la primera fila de la imagen (volcan.webp y volcan-m.webp:
   107, 177, 227 en la parte que se ve) y entrando 24 px en ella con un fundido: con el celeste de antes
   (115, 184, 224) arriba de la portada se ve\xEDa un rect\xE1ngulo de otro color (Paulo, 2026-12-10). */
.ss-sky::before { content: ''; position: absolute; left: 0; right: 0; bottom: calc(100% - 24px); height: 100vh; background: linear-gradient(180deg, rgb(107, 177, 227) calc(100% - 24px), rgba(107, 177, 227, 0)); }
/* Nubes (surface-scene.js): cada una avanza lento hacia la derecha, en loop y a su ritmo (--from, --to,
   --period); el parallax va en su caja. Quietas cuando la escena no se ve. */
.ss-cloud { position: absolute; will-change: transform; }
.ss-cloud img { display: block; width: 100%; height: 100%; animation: cloud-drift var(--period, 90s) steps(var(--steps, 900)) infinite; }
/* Sombra del c\xFAmulo: viaja como su nube; la silueta del monte (m\xE1scara fija) la recorta contra el cielo. Una
   capa con mezcla normal (surface-scene.js). */
.ss-shadows { position: absolute; inset: 0; pointer-events: none; -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }
.ss-shadow { position: absolute; display: block; animation: cloud-drift var(--period, 90s) steps(var(--steps, 900)) infinite; }
.surface-scene.ss-gone .ss-cloud img, .surface-scene.ss-gone .ss-shadow { animation-play-state: paused; }
/* Un solo sentido, en loop: avanza parejo de --from a --to y se desvanece al final y al comienzo. */
@keyframes cloud-drift {
  0% { transform: translateX(var(--from, -4%)); opacity: 0; }
  9% { opacity: 1; }
  91% { opacity: 1; }
  100% { transform: translateX(var(--to, 4%)); opacity: 0; }
}
/* Agua cercana (referencias de Paulo): a ras del lente, la superficie m\xE1s cercana se ve como una franja gruesa,
   clara y desenfocada sobre la l\xEDnea, que refleja el cielo, con el borde de abajo n\xEDtido. Una franja sobre la
   ola que desenfoca y aclara el lago, m\xE1s junto a la l\xEDnea, con los reflejos y los destellos del sol
   (NEAR_RIPPLES y NEAR_SPARKLES: la misma ola, en el mismo lugar y con la misma fase que la m\xE1scara de la
   escena, que la corta en la ola). */
.ss-near {
  position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--wave-h, 40px) * 2.6);
  background: ${N_} var(--wave-dx, 0px) 100% / calc(var(--wave-h, 40px) * 15) calc(var(--wave-h, 40px) * 2) repeat-x,
    ${Pp} var(--wave-dx, 0px) 100% / calc(var(--wave-h, 40px) * 15) calc(var(--wave-h, 40px) * 2) repeat-x,
    linear-gradient(180deg, rgba(206, 232, 246, 0), rgba(206, 232, 246, .2));
  -webkit-backdrop-filter: blur(2.2px) brightness(1.24) saturate(.88); backdrop-filter: blur(2.2px) brightness(1.24) saturate(.88);
  -webkit-mask: linear-gradient(180deg, transparent, #000 60%); mask: linear-gradient(180deg, transparent, #000 60%);
  animation: scene-wave-near ${7}s ${Es} infinite;
}
@keyframes scene-wave-near {
  to { background-position: calc(var(--wave-dx, 0px) - var(--wave-h, 40px) * 15) 100%, calc(var(--wave-dx, 0px) - var(--wave-h, 40px) * 15) 100%, 0 0; }
}
/* Sombra bajo el header, en px fijos, arriba de la pantalla (va en .ss-inner, que no se mueve). */
.ss-shade { position: absolute; left: 0; right: 0; top: 0; height: 260px; background: linear-gradient(180deg, rgba(2, 10, 20, .32) 0, rgba(2, 10, 20, .08) 130px, rgba(2, 10, 20, 0) 260px); }
/* Superficie del agua m\xE1s real con la escena (referencias de Paulo: fotos mitad sobre y mitad bajo el agua):
   bajo la l\xEDnea, la cara de abajo de la superficie (clara y vidriosa, la dibuja water.js) y un agua azul
   iluminada desde arriba que se va a azul noche. La l\xEDnea, sin halo: el borde claro y el menisco oscuro
   (WAVE_EDGE); los destellos van sobre ella, en el agua cercana (.ss-near). */
.has-scene .waterline {
  /* En el azul del descenso y del lago de la foto (tono ~208\xB0): el turquesa de antes (~200\xB0) se ve\xEDa celeste
     al lado del agua de abajo (Paulo, 2026-12-09). */
  background: linear-gradient(180deg, rgba(52, 128, 196, calc(.34 * var(--wlk, 1))) 0, rgba(29, 90, 142, calc(.48 * var(--wlk, 1))) 6%, rgba(12, 46, 82, calc(.42 * var(--wlk, 1))) 20%, rgba(6, 22, 40, calc(.24 * var(--wlk, 1))) 45%, transparent 70%);
  /* Sin desenfoque del fondo: bajo la l\xEDnea solo hay agua y luz, que ya son suaves, y el desenfoque se
     recalculaba sobre media pantalla en cada cuadro del agua animada. Con gr\xE1ficos integrados costaba 13
     cuadros por segundo (PC de Paulo, 2026-12-04) y la diferencia casi no se ve. */
  -webkit-backdrop-filter: none; backdrop-filter: none;
}
.has-scene .waterline::before { background-image: ${R_}, ${Cp}; }
.has-scene .waterline::after { background: linear-gradient(0deg, rgba(190, 225, 245, .08), transparent); height: 20vh; }
@keyframes wave-run { to { -webkit-mask-position: calc(var(--wave-h, 40px) * -15) 0, 0 calc(var(--wave-h, 40px) - 1px); mask-position: calc(var(--wave-h, 40px) * -15) 0, 0 calc(var(--wave-h, 40px) - 1px); } }
@keyframes wave-run-bg { to { background-position: calc(var(--wave-h, 40px) * -15) 0; } }

/* Portada con invitaci\xF3n a descender (surface-cta="scroll"): en vez de botones comerciales, una
   indicaci\xF3n animada (clicable, baja a la primera parada) y un enlace discreto al cat\xE1logo. */
.cover-scroll { display: grid; justify-items: center; gap: 14px; margin-top: 34px; position: relative; z-index: 2; pointer-events: auto; }
.cover-dive { display: grid; justify-items: center; gap: 6px; color: var(--mc-texto); text-decoration: none; font: 600 11px/1 var(--mc-cuerpo); letter-spacing: 3px; text-transform: uppercase; }
.cover-dive svg { width: 28px; height: 28px; color: var(--mc-acento); animation: hint-float 2.4s ease-in-out infinite; }
.cover-dive .dive-mob { display: none; }
/* El enlace al cat\xE1logo, discreto pero claramente clicable. */
.cover-list { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 4px; color: var(--mc-texto); font: 600 14px/1.4 var(--mc-cuerpo); text-decoration: none; border-bottom: 1px solid rgba(169, 198, 216, .55); }
.cover-list::after { content: '\u2192'; color: var(--mc-acento); }
.cover-dive:hover, .cover-list:hover { color: var(--mc-texto); }
.cover-dive:focus-visible, .cover-list:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 4px; }
.stage.at-intro.cover-scroll-cta .scroll-hint { opacity: 0; }
.cover-editorial .cover-scroll, .cover-portal .cover-scroll, .cover-intro .cover-scroll { justify-items: start; }

/* Especificaciones del ROV en su parada: tres datos en una fila, con separadores finos; aparecen con
   un leve ascenso al detenerse (settled). \xAB+ M\xE1s especificaciones\xBB despliega el resto. */
.specs-wrap { margin-top: 22px; }
.specs-title { margin: 0 0 10px; font: 600 10px/1 var(--mc-cuerpo); letter-spacing: 2.5px; text-transform: uppercase; color: var(--mc-acento); opacity: 0; transition: opacity .32s ease; }
.settled .specs-title { opacity: 1; }
/* Con datos: la bajada m\xE1s discreta y los botones m\xE1s abajo. */
.has-specs .description { font-size: 13px; opacity: .8; }
.has-specs .actions { margin-top: 34px; }
/* HUD: un solo panel flotante, semitransparente, con esquinas de instrumento. */
.box-hud.sp-row .specs-wrap { position: relative; display: inline-block; padding: 14px 18px 16px; background: rgba(2, 12, 22, .55); border: 1px solid rgba(86, 172, 222, .28); }
.box-hud.sp-row .specs-wrap::before, .box-hud.sp-row .specs-wrap::after { content: ''; position: absolute; width: 12px; height: 12px; border: 2px solid var(--mc-acento); }
.box-hud.sp-row .specs-wrap::before { left: -1px; top: -1px; border-right: 0; border-bottom: 0; }
.box-hud.sp-row .specs-wrap::after { right: -1px; bottom: -1px; border-left: 0; border-top: 0; }
.box-hud .specs { margin: 0; }
.specs { display: flex; margin: 0; padding: 0; opacity: 0; transform: translateY(8px); transition: opacity .32s ease, transform .32s ease; }
.specs > div { padding: 0 22px; border-left: 1px solid rgba(169, 198, 216, .28); }
.specs > div:first-child { padding-left: 0; border-left: 0; }
.specs dt { margin: 0 0 6px; font: 600 9.5px/1 var(--mc-cuerpo); letter-spacing: 2px; text-transform: uppercase; color: var(--mc-texto-suave); }
.specs dd { margin: 0; white-space: nowrap; color: var(--mc-texto-suave); font: 500 12px/1 var(--mc-cuerpo); }
.specs b { font: 700 24px/1 var(--mc-titulo); color: var(--mc-texto); font-variant-numeric: tabular-nums; }
.specs-toggle { display: inline-block; margin-top: 14px; padding: 6px 0; min-height: 32px; border: 0; background: none; color: var(--mc-acento); font: 600 12px/1 var(--mc-cuerpo); cursor: pointer; pointer-events: auto; opacity: 0; transition: opacity .32s ease; }
.specs-toggle:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 3px; }
/* \xAB+ M\xE1s datos\xBB de la L (specsHTML): solo donde la L se desarma (m\xE1s abajo); en escritorio se ven todos. */
.specs-toggle.specs-l-more { display: none; }
/* \xABDesliza\xBB bajo la fila de datos: solo en celular y tablet, cuando no cabe (m\xE1s abajo). */
.specs-swipe { display: none; }
@keyframes specs-row-in { from { opacity: 0; transform: translateY(-6px); } }
@keyframes specs-nudge { 50% { transform: translateX(4px); } }
.specs-more { display: grid; grid-template-columns: auto 1fr; gap: 6px 18px; max-width: 460px; margin: 10px 0 0; padding: 14px 16px; border: 1px solid rgba(169, 198, 216, .22); border-radius: 10px; background: rgba(2, 10, 18, .72); font: 400 12.5px/1.4 var(--mc-cuerpo); pointer-events: auto; }
.specs-more[hidden] { display: none; }
.specs-more > div { display: contents; }
.specs-more > .mob-only { display: none; }
.specs-more dt { color: var(--mc-texto-suave); }
.specs-more dd { margin: 0; color: var(--mc-texto); }
.settled .specs { opacity: 1; transform: none; }
/* Aparici\xF3n escalonada: cada dato sube 8 px y aparece 70 ms despu\xE9s del anterior (la columna de arriba
   abajo, luego la fila de izquierda a derecha), cuando el ROV ya se detuvo. */
.specs > div { opacity: 0; transform: translateY(8px); transition: opacity .26s ease, transform .26s ease; }
.settled .specs > div { opacity: 1; transform: none; transition-delay: calc(120ms + var(--i, 0) * 70ms); }
/* Detalle bajo la cifra (splitSpec): \xAB\xD7 400 mm\xBB, \xAB1500 lm c/u\xBB. */
.specs dd .sub { display: block; margin-top: 7px; font: 500 11.5px/1.2 var(--mc-cuerpo); font-style: normal; color: var(--mc-texto-suave); }
.settled .specs-toggle { opacity: 1; }
/* Todas las cifras del mismo tama\xF1o (Paulo: las dimensiones se ve\xEDan m\xE1s chicas que las dem\xE1s). Antes los
   valores largos (\xAB110 \xD7 82 \xD7 59\xBB) iban m\xE1s chicos para que la fila no se desbordara; la fila ya se parte en
   dos l\xEDneas si no cabe. */

/* Cajas de los datos (specs-style). Tarjetas: cada dato en su recuadro, como un tablero. L\xEDneas: cada
   dato bajo una l\xEDnea fina de acento, sin separadores verticales. */
.box-cards .specs { gap: 8px; }
.box-cards .specs > div { padding: 12px 16px 13px; border: 1px solid rgba(169, 198, 216, .18); border-radius: 6px; background: rgba(3, 16, 28, .55); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.box-cards .specs > div:first-child { padding-left: 16px; border-left: 1px solid rgba(169, 198, 216, .18); }
.box-lines .specs { gap: 26px; }
/* Fila con muchos datos: pasa a una segunda fila en vez de meterse bajo el ROV. */
.sp-row .specs { flex-wrap: wrap; row-gap: 16px; max-width: 560px; }
.box-lines .specs > div { min-width: 96px; padding: 10px 0 0; border-left: 0; border-top: 1px solid rgba(86, 172, 222, .55); }

/* Posici\xF3n de los datos (specs-position). row: fila bajo la bajada (en el flujo del texto). Los otros
   van junto al ROV, fuera del flujo: rov-row, fila centrada bajo el ROV; column, columna al otro lado
   del ROV (profund\xEDmetro | texto | ROV | columna, o al rev\xE9s al intercalar); l, esa columna y una fila
   bajo el ROV, unidas por una l\xEDnea que envuelve al ROV. Se pegan a la silueta real del ROV detenido
   (--r-left, --r-right, --r-top, --r-bottom: px desde el bloque de texto), que mide index.js
   (placeSpecs) con las mismas separaciones (--rov-gap, --row-gap). \xAB+ M\xE1s especificaciones\xBB queda
   junto al texto. */
.copy-block { --r-left: 60%; --r-right: 90%; --r-top: 20%; --r-bottom: 80%; --rov-gap: 28px; --row-gap: 14px; --row-lift: 0px; }
.sp-rov-row .specs-wrap, .sp-column .specs-wrap, .sp-l .specs-wrap { display: contents; }
.sp-rov-row .specs-title, .sp-column .specs-title, .sp-l .specs-title { display: none; }
.sp-rov-row .specs, .sp-column .specs, .sp-l .specs-v, .sp-l .specs-h { position: absolute; margin: 0; width: max-content; }
.sp-rov-row .specs { left: calc((var(--r-left) + var(--r-right)) / 2); top: calc(var(--r-bottom) + var(--row-gap) - var(--row-lift)); transform: translateX(-50%) translateY(8px); }
.settled.sp-rov-row .specs { transform: translateX(-50%); }
.sp-column .specs { left: calc(var(--r-right) + var(--rov-gap)); top: calc((var(--r-top) + var(--r-bottom)) / 2); transform: translateY(-46%); }
.settled.sp-column .specs { transform: translateY(-50%); }
.rov-left.sp-column .specs { left: auto; right: calc(100% - var(--r-left) + var(--rov-gap)); }
.sp-column .specs, .specs-v { flex-direction: column; gap: 14px; }
.sp-column .specs > div, .specs-v > div { padding: 12px 0 0; border-left: 0; border-top: 1px solid rgba(169, 198, 216, .22); }
.sp-column .specs > div:first-child, .specs-v > div:first-child { padding-top: 0; border-top: 0; }
.box-cards.sp-column .specs > div, .box-cards.sp-l .specs-v > div { padding: 12px 16px 13px; border: 1px solid rgba(169, 198, 216, .18); }
.box-cards.sp-column .specs, .box-cards .specs-v { gap: 8px; }
.box-lines.sp-column .specs > div, .box-lines .specs-v > div { padding-top: 10px; border-top: 1px solid rgba(86, 172, 222, .55); }
/* L: las dos partes se juntan en la esquina, abajo del ROV del lado de afuera. La columna se apoya en
   la esquina (su l\xEDnea sube desde ah\xED lo que mide la columna) y la fila termina en ella (su l\xEDnea va
   solo bajo sus datos). Separaciones: 22 px de la l\xEDnea al texto y 18 px del \xFAltimo dato a la esquina. */
.sp-l .specs-v { left: calc(var(--r-right) + var(--rov-gap)); top: auto; bottom: calc(100% - var(--r-bottom) - var(--row-gap) + var(--row-lift)); box-sizing: border-box; padding: 0 0 18px 22px; border-left: 1px solid rgba(169, 198, 216, .38); }
.sp-l .specs-h { right: calc(100% - var(--r-right) - var(--rov-gap)); top: calc(var(--r-bottom) + var(--row-gap) - var(--row-lift)); max-width: var(--row-max, calc(var(--r-right) - var(--r-left) + var(--rov-gap))); flex-wrap: wrap; row-gap: 12px; box-sizing: border-box; justify-content: flex-end; padding: 18px 22px 0 0; border-top: 1px solid rgba(169, 198, 216, .38); }
.sp-l .specs-h::after { content: ''; position: absolute; right: -3px; top: -3px; width: 5px; height: 5px; background: var(--mc-acento); box-shadow: 0 0 8px var(--mc-acento); }
.rov-left.sp-l .specs-v { left: auto; right: calc(100% - var(--r-left) + var(--rov-gap)); padding: 0 22px 18px 0; border-left: 0; border-right: 1px solid rgba(169, 198, 216, .38); }
.rov-left.sp-l .specs-h { right: auto; left: calc(var(--r-left) - var(--rov-gap)); justify-content: flex-start; padding: 18px 0 0 22px; }
.rov-left.sp-l .specs-h::after { right: auto; left: -3px; }
/* Hasta 1535 px la fila de la L va m\xE1s junta (16 px entre datos en vez de 22). Con Velocidad en la fila (Paulo,
   2026-12-10: Peso pas\xF3 a la columna) se part\xEDa en 2 o 3 l\xEDneas entre 1280 y 1440; as\xED se parte menos que antes
   del cambio (medido con los 7 ROV a 1280, 1366 y 1440). Desde 1536 caben todas con 22. En tablet, la fila que
   abre \xAB+ M\xE1s datos\xBB queda con la separaci\xF3n de la de arriba (16); el celular tiene la suya (12, m\xE1s abajo).
   Solo en strip y hud, las cajas que usan el relleno de 22: cards y lines traen el suyo (m\xE1s arriba) y las
   dem\xE1s lo ponen m\xE1s abajo. :where() no suma especificidad, as\xED la regla del celular sigue ganando. */
@media (max-width: 1535px) {
  :where(.box-strip, .box-hud).sp-l .specs-h > div { padding: 0 16px; }
  :where(.box-strip, .box-hud).sp-l .specs-h > div:first-child { padding-left: 0; }
}
/* Panel (specs-style panel): cada grupo de datos en un panel azul noche de esquinas redondeadas, y cada
   dato abierto arriba y a la izquierda por una l\xEDnea de acento (\u250C): cifra grande, unidad en acento y
   detalle debajo. En la L los paneles reemplazan la l\xEDnea. */
.box-panel .specs { gap: 10px; padding: 10px; border: 0; border-radius: 14px; background: rgba(3, 15, 27, .72); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.box-panel .specs > div, .box-panel .specs > div:first-child { min-width: 112px; padding: 11px 16px 14px; border: 0; border-top: 1px solid rgba(86, 172, 222, .5); border-left: 1px solid rgba(86, 172, 222, .5); }
.box-panel .specs dt { margin-bottom: 9px; }
.box-panel .specs dd b { font-size: 20px; }
.box-panel .specs dd span { color: var(--mc-acento); }
.box-panel.sp-l .specs-v, .box-panel.sp-l .specs-h, .rov-left.box-panel.sp-l .specs-v, .rov-left.box-panel.sp-l .specs-h { padding: 10px; border: 0; }
.box-panel.sp-l .specs-h::after { display: none; }
.box-panel.sp-row .specs { display: inline-flex; }

/* M\xE1s cuadros (specs-style):
   - glass: vidrio esmerilado, esquinas redondeadas y borde casi invisible.
   - outline: solo un contorno fino redondeado, sin fondo.
   - bracket: solo la l\xEDnea de acento arriba y a la izquierda (\u250C) de cada dato, sin fondo. */
.box-glass .specs, .box-outline .specs, .box-bracket .specs { gap: 10px; }
.box-glass .specs > div, .box-glass .specs > div:first-child { padding: 13px 18px 14px; border: 1px solid rgba(232, 241, 247, .1); border-radius: 12px; background: linear-gradient(160deg, rgba(232, 241, 247, .09), rgba(232, 241, 247, .02)); -webkit-backdrop-filter: blur(12px) saturate(1.2); backdrop-filter: blur(12px) saturate(1.2); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06); }
.box-outline .specs > div, .box-outline .specs > div:first-child { padding: 12px 16px 13px; border: 1px solid rgba(169, 198, 216, .34); border-radius: 10px; }
.box-bracket .specs > div, .box-bracket .specs > div:first-child { min-width: 104px; padding: 11px 16px 4px; border: 0; border-top: 1px solid rgba(86, 172, 222, .55); border-left: 1px solid rgba(86, 172, 222, .55); }
:is(.box-glass, .box-outline, .box-bracket).sp-l .specs-v, :is(.box-glass, .box-outline, .box-bracket).sp-l .specs-h { border-color: transparent; }
:is(.box-glass, .box-outline, .box-bracket).sp-l .specs-h::after { display: none; }

/* Estilo del texto de los datos (specs-text), aparte del cuadro:
   - display: cifras m\xE1s grandes y livianas, etiqueta tenue.
   - technical: etiqueta en acento con barra, cifras tabulares y unidad en may\xFAsculas, de instrumento.
   - accent: cifras en el azul de acento y unidad blanca.
   - compact: todo m\xE1s chico, para dejarle espacio al ROV. */
.tx-display .specs b { font-size: 30px; font-weight: 600; letter-spacing: -.5px; }
.tx-display .specs dt { opacity: .75; letter-spacing: 2.4px; }
.tx-technical .specs dt { color: var(--mc-acento); letter-spacing: 1.6px; }
.tx-technical .specs dt::after { content: ' /'; opacity: .6; }
.tx-technical .specs b { font-weight: 600; letter-spacing: .5px; }
.tx-technical .specs dd span { text-transform: uppercase; letter-spacing: 1px; font-size: 10px; }
.tx-accent .specs b { color: var(--mc-acento); }
.tx-accent .specs dd span { color: var(--mc-texto); }
.tx-compact .specs b { font-size: 18px; }
.tx-compact .specs dt { margin-bottom: 5px; font-size: 8.5px; }
.tx-compact .specs > div { padding-top: 9px; padding-bottom: 9px; }

/* Detalles de marca (specs-detail, combinables), con el azul de acento del manual:
   - index: cada dato numerado (01, 02\u2026), como las paradas del profund\xEDmetro.
   - ruler: marcas de regla en las l\xEDneas (cada 8 px y una larga cada 40), el lenguaje del profund\xEDmetro.
   - corners: esquinas abiertas de 1 px en cada dato (arriba a la izquierda y abajo a la derecha). */
.copy-block.deco-index { counter-reset: spec; }
.deco-index .specs > div:not(.mob-only) { counter-increment: spec; }
.deco-index .specs > div:not(.mob-only) dt::before { content: counter(spec, decimal-leading-zero); margin-right: 8px; color: var(--mc-acento); letter-spacing: 1px; }
.deco-ruler.sp-row .specs { position: relative; }
.deco-ruler .specs::before { content: ''; position: absolute; pointer-events: none; opacity: .75;
  --tick: rgba(169, 198, 216, .55);
  background: repeating-linear-gradient(to right, var(--tick) 0 1px, transparent 1px 8px) 0 0 / 100% 4px no-repeat,
    repeating-linear-gradient(to right, var(--mc-acento) 0 1px, transparent 1px 40px) 0 0 / 100% 8px no-repeat; }
/* Fila: la regla corre por arriba (en la L, sobre su l\xEDnea; en la fila suelta, 10 px sobre los datos). */
.deco-ruler .specs:not(.specs-v)::before { left: 0; right: 0; top: -10px; height: 8px; }
.deco-ruler.sp-l .specs-h::before { top: 0; left: 0; right: 0; transform: scaleX(-1); }
.deco-ruler.rov-left.sp-l .specs-h::before { transform: none; }
/* Columna: la regla baja por el lado del ROV, desde la esquina hacia arriba. */
.deco-ruler .specs-v::before, .deco-ruler.sp-column .specs::before { top: 0; bottom: 0; left: 0; width: 8px; height: auto; transform: scaleY(-1);
  background: repeating-linear-gradient(to bottom, var(--tick) 0 1px, transparent 1px 8px) 0 0 / 4px 100% no-repeat,
    repeating-linear-gradient(to bottom, var(--mc-acento) 0 1px, transparent 1px 40px) 0 0 / 8px 100% no-repeat; }
.deco-ruler.sp-column .specs::before { left: -12px; }
.deco-ruler.rov-left .specs-v::before, .deco-ruler.rov-left.sp-column .specs::before { left: auto; right: 0; transform: scale(-1, -1); }
.deco-ruler.rov-left.sp-column .specs::before { right: -12px; }
.deco-corners .specs > div { position: relative; }
/* Esquinas sobrias: 8 px, acento al 55 %, sin brillo; arriba a la izquierda y abajo a la derecha. */
.deco-corners .specs > div::before, .deco-corners .specs > div::after { content: ''; position: absolute; width: 8px; height: 8px; pointer-events: none; border: 0 solid rgba(86, 172, 222, .55); }
.deco-corners .specs > div::before { left: 0; top: 0; border-width: 1px 0 0 1px; }
.deco-corners .specs > div::after { right: 0; bottom: 0; border-width: 0 1px 1px 0; }
/* Sin caja, las esquinas necesitan aire propio para no tocar las letras. */
.deco-corners:is(.box-strip, .box-lines) .specs > div { padding: 14px 16px; }
.deco-corners:is(.box-strip, .box-lines) .specs { gap: 10px; }
.deco-corners .specs dd span { color: var(--mc-acento); }
/* Corrimientos a mano (specs-col-x/y, specs-row-x/y, carousel-x/y): con translate, aparte del
   transform de la aparici\xF3n. */
/* --col-push: la columna se queda junto al profund\xEDmetro (o al borde) cuando el ROV pasa por detr\xE1s. */
.sp-column .specs, .sp-l .specs-v { translate: calc(var(--mc-col-x, 0px) + var(--col-push, 0px)) var(--mc-col-y, 0px); }
.sp-rov-row .specs, .sp-l .specs-h { translate: var(--mc-row-x, 0px) var(--mc-row-y, 0px); }
.sp-l .specs-h { translate: calc(var(--mc-row-x, 0px) + var(--col-push, 0px)) var(--mc-row-y, 0px); }
.carousel { translate: var(--mc-car-x, 0px) var(--mc-car-y, 0px); }
/* Carrusel con datos bajo el ROV: los controles bajan bajo la fila (--car-top, de placeSpecs). */
.stage.specs-below .carousel { top: var(--car-top); bottom: auto; }
/* Junto a la fila: anclados por el borde que da a ella (el nombre cambia de largo). */
.stage.car-end .carousel { transform: translateX(-100%); align-items: flex-end; }
.stage.car-start .carousel { transform: none; align-items: flex-start; }
.box-hud.sp-l .specs-v, .box-hud.sp-l .specs-h, .box-hud.sp-column .specs, .box-hud.sp-rov-row .specs { padding: 14px 18px; background: rgba(2, 12, 22, .55); border: 1px solid rgba(86, 172, 222, .28); }
/* Sin l\xEDneas (specs-rules="none"): sin separadores ni la l\xEDnea de la L; quedan el aire y, en tarjetas
   y HUD, el fondo. */
/* En los cuadros que son una l\xEDnea (panel, contorno, \u250C, vidrio) la l\xEDnea es el cuadro: se queda. */
.rules-none:not(.box-panel, .box-outline, .box-bracket, .box-glass, .box-strip, .box-lines) .specs > div, .rules-none:not(.box-hud) .specs-v, .rules-none:not(.box-hud) .specs-h { border-color: transparent !important; }
.rules-none .specs-h::after { display: none; }
/* specs-backdrop: que los datos de la L se lean aunque pasen sobre algo claro (la flotaci\xF3n blanca del
   Huinay), sin cambiar el estilo de la L (Paulo). halo: sombra oscura difusa alrededor de cada letra, sin
   fondo. veil: velo azul noche difuminado detr\xE1s de cada lista, sin bordes. glass: vidrio esmerilado
   (desenfoque y tinte oscuro) detr\xE1s de cada dato, con las l\xEDneas de la L encima. */
.bd-halo .specs > div, .bd-halo .specs-v > div, .bd-halo .specs-h > div { text-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .95), 0 1px 12px rgba(2, 10, 20, .9), 0 0 28px rgba(2, 10, 20, .8); }
/* Halo con la intensidad de la primera versi\xF3n (Paulo): solo la sombra del texto de arriba, que tambi\xE9n toman
   las etiquetas (MOTORES, EMPUJE\u2026), sin un contorno extra para todo el bloque (lo dejaba muy intenso). Las
   etiquetas, sin la transparencia de tx-display, y los separadores \xAB|\xBB y las l\xEDneas de la L, algo m\xE1s claros
   para que se distingan sobre lo blanco (son bordes: no toman la sombra del texto). */
.bd-halo .specs dt { opacity: 1; }
/* specs-label="accent": etiquetas de los datos (MOTORES, EMPUJE\u2026) en el celeste de acento. */
.lb-accent .specs dt { color: var(--mc-acento); opacity: 1; }
.bd-halo .specs > div:not(:first-child) { border-left-color: rgba(200, 222, 236, .5); }
.bd-halo .specs-v > div:not(:first-child) { border-top-color: rgba(200, 222, 236, .45); }
.bd-halo.sp-l .specs-v { border-left-color: rgba(200, 222, 236, .6); }
.bd-halo.rov-left.sp-l .specs-v { border-right-color: rgba(200, 222, 236, .6); }
.bd-halo.sp-l .specs-h { border-top-color: rgba(200, 222, 236, .6); }
.bd-veil .specs, .bd-veil .specs-v, .bd-veil .specs-h { background: rgba(3, 12, 22, .74); box-shadow: 0 0 30px 22px rgba(3, 12, 22, .74); border-radius: 18px; }
.bd-veil .specs > div, .bd-veil .specs-v > div, .bd-veil .specs-h > div { text-shadow: 0 1px 6px rgba(2, 10, 20, .6); }
.bd-glass .specs > div, .bd-glass .specs-v > div, .bd-glass .specs-h > div { background: rgba(4, 16, 28, .5); -webkit-backdrop-filter: blur(12px) saturate(1.15); backdrop-filter: blur(12px) saturate(1.15); border-radius: 4px; padding-left: 12px; padding-right: 12px; }
.bd-glass .specs-v > div { padding-top: 10px; padding-bottom: 10px; }
.bd-glass .specs-h > div { padding-top: 8px; padding-bottom: 8px; }

/* Tercera acci\xF3n de cada ROV: enlace de texto bajo los botones (link-text), p. ej. \xABVer y comparar
   todos los equipos\xBB. */
.more-link { display: inline-flex; align-items: center; gap: 8px; justify-self: start; margin-top: 18px; min-height: 32px; color: var(--mc-texto); font: 500 13px/1.4 var(--mc-cuerpo); text-decoration: underline; text-decoration-color: rgba(169, 198, 216, .55); text-underline-offset: 4px; pointer-events: auto; }
.more-link::after { content: '\u2192'; color: var(--mc-acento); text-decoration: none; }
.more-link:hover { text-decoration-color: var(--mc-acento); }
.more-link:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 3px; }

/* En la portada no hay ROV que girar: la ayuda del mouse para girar sobra. */
.stage.at-intro .hint { opacity: 0; }

/* Portada m\xEDnima (surface-copy): solo el t\xEDtulo, la bajada corta (que se nota secundaria) y la
   invitaci\xF3n a bajar con el mouse. */
.cover-minimal h1 { margin-bottom: 20px; }
/* Bajada (revisi\xF3n de la portada, 2026-12-03: sobre la foto casi no se le\xEDa): m\xE1s grande, casi blanca y con
   una sombra suave como la del t\xEDtulo. Sus frases (subLines, index.js) van seguidas, en una l\xEDnea. Con el
   t\xEDtulo sobre el agua va pegada a \xE9l, sobre la base oscura del monte (index.js la ancla al horizonte); con el
   t\xEDtulo cruzado, bajo el agua. */
.cover-minimal .sub { max-width: none; font: 400 clamp(16px, 1.32vw, 21px)/1.4 var(--mc-cuerpo); color: rgba(240, 247, 251, .96); letter-spacing: .01em; text-shadow: 0 1px 14px rgba(0, 16, 32, .55); }
.has-scene .wave-below .cover-title > h1 { margin-bottom: calc(clamp(10px, 1vw, 16px) - .1em - 22px); }
/* En el celular, la bajada bajo el agua (--sub-drop, measureCopy en index.js); la invitaci\xF3n a bajar bajo el
   t\xEDtulo, siempre bajo el agua (--mouse-drop). */
.has-scene .wave-below .sub { margin-top: var(--sub-drop, 0px); }
.has-scene .wave-below .cover-mouse { top: var(--mouse-drop, 0px); }
.cover-mouse { position: relative; z-index: 2; display: inline-grid; justify-items: center; gap: 12px; margin-top: 46px; padding: 6px 10px; color: var(--mc-texto); text-decoration: none; pointer-events: auto; }
.cover-mouse .scroll-mouse { width: 24px; }
.cover-mouse .chevrons { width: 18px; }
.mouse-text { font: 600 10.5px/1 var(--mc-cuerpo); letter-spacing: 3px; text-transform: uppercase; color: var(--mc-texto-suave); }
.cover-mouse:hover .mouse-text { color: var(--mc-texto); }
.cover-mouse:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 4px; }

/* Profund\xEDmetro que aparece al empezar a bajar (gauge-reveal): fade (fundido), slide (entra desde la
   izquierda) o draw (las marcas se dibujan de arriba abajo). */
.gauge { transition: opacity .8s ease, transform .8s cubic-bezier(.2, .7, .2, 1), clip-path 1.1s cubic-bezier(.4, 0, .2, 1); }
.stage[data-reveal="draw"] .gauge { clip-path: inset(-40px -60px -40px -40px); }
.stage.gauge-off[data-reveal="fade"] .gauge { opacity: 0; }
.stage.gauge-off[data-reveal="slide"] .gauge { opacity: 0; transform: translateX(-32px); }
.stage.gauge-off[data-reveal="draw"] .gauge { opacity: 0; clip-path: inset(-40px -60px 100% -40px); }

/* Portada B, editorial asim\xE9trica: texto a la izquierda y, a la derecha, una regla vertical con las
   profundidades de las paradas (lleva a cada una), en vez de otro ROV. */
.cover-editorial h1 { max-width: 12ch; }
.depth-ladder {
  position: absolute; top: 50%; left: calc(66vw - clamp(110px, 9.2vw, 187px)); transform: translateY(-50%);
  display: grid; gap: 0; margin: 0; padding: 0 0 0 22px; list-style: none; border-left: 1px solid rgba(169, 198, 216, .35);
}
.depth-ladder li { position: relative; }
.depth-ladder li::before { content: ''; position: absolute; left: -26px; top: 15px; width: 7px; height: 7px; border-radius: 50%; background: rgba(169, 198, 216, .6); }
.depth-ladder li.here::before { left: -28px; width: 11px; height: 11px; top: 13px; background: var(--mc-acento); box-shadow: 0 0 14px var(--mc-acento); }
.depth-ladder button, .depth-ladder li > span { display: grid; gap: 3px; min-height: 44px; padding: 8px 0; border: 0; background: none; text-align: left; color: var(--mc-texto-suave); font: 500 11px/1.3 var(--mc-cuerpo); cursor: pointer; pointer-events: auto; }
.depth-ladder b { font: 700 16px/1 var(--mc-titulo); color: var(--mc-texto); font-variant-numeric: tabular-nums; white-space: nowrap; }
.depth-ladder { min-width: 150px; }
.depth-ladder li.here b { color: var(--mc-acento); }
.depth-ladder button:hover span { color: var(--mc-texto); }
.depth-ladder button:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 3px; }

/* Portada C, portal: el bloque baja hacia la esquina inferior izquierda y la invitaci\xF3n a descender
   va abajo a la derecha, como el inicio de una misi\xF3n. */
.cover-portal { position: relative; top: 16vh; }
.cover-portal h1 { max-width: 12ch; font-size: clamp(48px, 5.6vw, 104px); }
.cover-portal .eyebrow { color: var(--mc-texto-suave); }
.cover-hint {
  position: absolute; left: calc(100vw - clamp(110px, 9.2vw, 187px) - 64px); bottom: 0; transform: translateX(-100%); margin: 0; white-space: nowrap;
  font: 600 11px/1 var(--mc-cuerpo); letter-spacing: 3px; text-transform: uppercase; color: var(--mc-acento);
}
/* Textos de cada ROV con el estilo de los textos nativos de la hero en el sitio de prueba (medidos a
   1512 px, gu\xEDa de textos de la hero): antet\xEDtulo Inter 11 px sin l\xEDnea, t\xEDtulo Montserrat ExtraBold 72 px
   con -0,02 em, bajada Inter 21 px con interlineado 1,6 en #A9C6D8 y 560 px de ancho, y las mismas
   separaciones (13 / 19 / 34 px). As\xED la hero nueva se ve igual que la actual (Paulo). Los tama\xF1os se
   pueden cambiar con atributos (title-size, sub-size, sub-width, sub-color). */
.eyebrow {
  display: flex; align-items: center; gap: 16px;
  font: 600 11px/1 var(--mc-cuerpo); letter-spacing: .27em; text-transform: uppercase; color: var(--mc-acento);
}
h1, .copy h2 {
  margin: 13px 0 19px;
  font: 800 var(--mc-title-size, clamp(40px, 4.76vw, 80px))/1 var(--mc-titulo);
  letter-spacing: -0.02em;
  text-shadow: 0 3px 24px rgba(0, 8, 20, 0.5);
}
/* Alineaci\xF3n \xF3ptica: Montserrat ExtraBold deja ~0,055 em de aire a la izquierda de la primera letra (4 px a
   72 px), y el t\xEDtulo se ve\xEDa corrido a la derecha del antet\xEDtulo y la bajada (Paulo). Solo en los textos de
   cada ROV, alineados a la izquierda; la portada va centrada. */
.copy-block:not(.copy-intro) :is(h1, h2) { margin-left: -0.055em; }
.sub { font: 400 clamp(22px, 2.2vw, 36px)/1.2 var(--mc-titulo); color: #dcebf5; }
/* Bajada que es una frase (como en el sitio de prueba: \xABControl total en 6 grados de libertad. Con ocho
   motores\u2026\xBB): p\xE1rrafo m\xE1s chico y angosto, en dos o tres l\xEDneas, para no ocupar media pantalla. */
.sub.sub-long { max-width: var(--mc-sub-max, 560px); font: 400 var(--mc-sub-size, clamp(17px, 1.406vw, 23px))/1.6 var(--mc-cuerpo); color: var(--mc-sub-color, var(--mc-texto-suave)); }
.description { margin: 22px 0 0; max-width: 420px; font-size: 15px; line-height: 1.7; color: var(--mc-texto-suave); }
.actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 34px; }
/* Botones de cada ROV: copia de los de la hero anterior en Wix, \xABCONOCER EL ROV\xBB y \xABSOLICITAR COTIZACI\xD3N\xBB
   (medidos en el sitio de prueba, 2026-12-03; Paulo: el hover celeste y sin crecer no era el de antes).
   Sombra oscura difusa alrededor y, con el mouse encima, crecen al 105 % en 0,3 s: el principal pasa a
   blanco con el texto en azul MC; el otro aclara borde y texto y se rellena apenas. */
.btn {
  display: inline-flex; align-items: center; min-height: 44px; padding: 13px 24px; border-radius: 99px;
  font: 600 12px/1 var(--mc-cuerpo); letter-spacing: 0; text-transform: uppercase; text-decoration: none;
  color: var(--mc-texto-suave); border: 1px solid #687f8f; background: rgba(232, 241, 247, 0);
  box-shadow: 0 0 24px 6px rgba(1, 8, 16, .35);
  /* El mismo tiempo que en Wix; el crecimiento parte r\xE1pido y se asienta suave (Wix: ease-in-out). */
  transition: transform .3s cubic-bezier(.22, 1, .36, 1), background-color .3s ease-in-out, border-color .3s ease-in-out, color .3s ease-in-out;
}
.btn.primary { background: var(--mc-texto); color: #00365f; border-color: var(--mc-texto); }
/* Solo con mouse: en pantallas t\xE1ctiles el hover queda pegado despu\xE9s de tocar. */
@media (hover: hover) {
  .btn:hover { transform: scale(1.05); background: rgba(232, 241, 247, .1); border-color: var(--mc-texto); color: var(--mc-texto); }
  .btn.primary:hover { background: #fff; color: #00569a; }
  /* Al hacer clic se hunde un poco. */
  .btn:active { transform: scale(1.02); }
}
/* Con teclado, el mismo cambio que con el mouse, m\xE1s el contorno de foco. */
.btn:focus-visible { transform: scale(1.05); outline: 2px solid var(--mc-acento); outline-offset: 3px; }
.btn:not(.primary):focus-visible { background: rgba(232, 241, 247, .1); border-color: var(--mc-texto); color: var(--mc-texto); }
.btn.primary:focus-visible { background: #fff; color: #00569a; }
/* \xCDcono de arrastre (mouse con flechas): el mouse se desliza y se enciende la flecha hacia donde va. */
.hint {
  position: absolute; z-index: 4; bottom: 22px; right: clamp(24px, 4.3vw, 90px); width: var(--mc-mouse-size, 46px);
  color: var(--mc-icon-color, var(--mc-label-color, var(--mc-texto-suave))); pointer-events: none;
  opacity: var(--mc-icon-opacity, .8); transition: opacity .4s;
}
.hint svg { display: block; width: 100%; overflow: visible; }
.hint .mouse { animation: hint-slide 2.4s ease-in-out infinite; }
.hint .mouse-wheel { animation: hint-wheel 2.4s ease-in-out infinite; }
.hint .arrow-l { animation: hint-left 2.4s ease-in-out infinite; }
.hint .arrow-r { animation: hint-right 2.4s ease-in-out infinite; }
.viewer.dragging ~ .hint { opacity: 0; }
@keyframes hint-slide { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
@keyframes hint-wheel { 0%, 100% { opacity: .5; } 50% { opacity: 1; } }
@keyframes hint-left { 0%, 50%, 100% { opacity: .35; } 25% { opacity: 1; color: var(--mc-icon-accent, var(--mc-acento)); } }
@keyframes hint-right { 0%, 50%, 100% { opacity: .35; } 75% { opacity: 1; color: var(--mc-icon-accent, var(--mc-acento)); } }
.status { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding-left: 25%; font-size: 13px; color: var(--mc-texto-suave); pointer-events: none; }
.fallback { position: absolute; inset: 0 0 0 30%; z-index: 2; display: none; background: center / contain no-repeat; }
:host([data-failed]) .fallback { display: block; }
:host([data-failed]) .viewer, :host([data-failed]) .hint { display: none; }

/* Profund\xEDmetro tipo tambor */
.gauge { position: absolute; z-index: 4; left: var(--mc-gauge-left, clamp(14px, 2.25vw, 42px)); top: var(--mc-gauge-top, 17%); height: 66%; width: clamp(108px, 8vw, 142px); pointer-events: none; user-select: none; color: #bddff2; }
.gauge-title {
  position: absolute; top: -24px; left: 0; white-space: nowrap; opacity: .8; line-height: 1;
  transform: translate(var(--mc-label-x, 0px), var(--mc-label-y, 0px));
  font-family: var(--mc-label-font, var(--mc-cuerpo)); font-size: var(--mc-label-size, 9px);
  font-weight: var(--mc-label-weight, 700); letter-spacing: var(--mc-label-spacing, 2px);
  color: var(--mc-label-color, var(--mc-texto-suave));
}
.wheel { position: absolute; inset: 0; perspective: 1400px; perspective-origin: 49% 50%; transform-style: preserve-3d; }
.tick { position: absolute; top: 50%; left: 0; width: 100%; height: 20px; display: flex; align-items: center; gap: 11px; white-space: nowrap; font: 500 10px/1 var(--mc-cuerpo); color: var(--mc-numbers-color, var(--mc-texto-suave)); backface-visibility: hidden; transform-style: preserve-3d; will-change: transform, opacity; font-variant-numeric: tabular-nums; }
/* Colores de la paleta del sitio: marcas menores en texto suave, mayores en texto claro. */
.tick .line { display: block; flex: none; width: 7px; height: 1px; margin-left: 11px; background: var(--mc-lines-color, var(--mc-texto-suave)); }
.tick.major { font-size: 12px; font-weight: 600; color: var(--mc-numbers-color, var(--mc-texto)); }
.tick.major .line { width: 14px; height: 2px; background: var(--mc-lines-color, var(--mc-texto)); }
.tick.minor .text { display: none; }
.needle { position: absolute; top: 50%; left: -2px; transform: translateY(-50%); height: 40px; width: 100%; display: flex; white-space: nowrap; align-items: center; gap: 8px; z-index: 4; font: 700 16px/1 var(--mc-titulo); color: var(--mc-needle-color, #ffffff); font-variant-numeric: tabular-nums; text-shadow: 0 2px 16px rgba(86, 172, 222, .55), 0 2px 4px #001522; }
.needle .bar { position: relative; flex: none; width: 23px; height: 2px; background: var(--mc-acento); box-shadow: 0 0 12px var(--mc-acento); }
.needle .bar::after { content: ''; position: absolute; right: -3px; top: -3px; width: 8px; height: 8px; border-radius: 50%; border: 1px solid var(--mc-texto); background: var(--mc-acento); }
/* gauge-halo (con specs-backdrop="halo"): el profund\xEDmetro lleva el mismo halo que los datos de la L, para
   leerse sobre algo claro (la flotaci\xF3n blanca del Huinay en celular; Paulo, 2026-12-10). En la aguja va
   delante de su brillo celeste, que se queda. Las rayas y la barra son fondos: la sombra va como box-shadow. */
.gauge-halo .gauge-title, .gauge-halo .tick { text-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .95), 0 1px 12px rgba(2, 10, 20, .9), 0 0 28px rgba(2, 10, 20, .8); }
.gauge-halo .needle { text-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .95), 0 1px 12px rgba(2, 10, 20, .9), 0 2px 16px rgba(86, 172, 222, .55); }
.gauge-halo .tick .line { box-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .9); }
.gauge-halo .needle .bar { box-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .9), 0 0 12px var(--mc-acento); }

/* Indicador de bajar (mouse en escritorio, flechas en celular): visible arriba de todo; se
   esconde mientras se hace scroll y vuelve tras una pausa si queda descenso (index.js). */
/* Final del descenso: la parte de abajo se funde al color de la secci\xF3n siguiente (el footer), as\xED
   la hero no termina en un corte de agua iluminada contra fondo oscuro. Empieza en el \xFAltimo 30 % de
   la \xFAltima parada (--end-fade, de index.js) y llega a color pleno en el borde inferior al final. Va sobre el ROV y bajo el
   profund\xEDmetro, que sigue legible. */
.end-fade {
  position: absolute; left: 0; right: 0; bottom: 0; height: 55%; z-index: 3; pointer-events: none;
  background: linear-gradient(to bottom, transparent, var(--mc-end-color, #020A12) 92%);
  opacity: var(--end-fade, 0);
}
.scroll-hint {
  position: absolute; z-index: 4; bottom: 18px; left: 50%; transform: translateX(-50%);
  color: var(--mc-icon-color, var(--mc-label-color, var(--mc-texto-suave)));
  opacity: var(--mc-icon-opacity, 1); pointer-events: none; transition: opacity .5s, bottom .5s;
}
.scroll-hint.hidden { opacity: 0; }
.scroll-hint { display: grid; justify-items: center; }
/* En la portada, con m\xE1s aire abajo (revisi\xF3n de la portada, 2026-12-03: quedaba pegado al borde): 42 px si
   cabe bajo el texto de la portada; si no, m\xE1s abajo (--hint-bottom, placeHint en index.js). Si aun as\xED no
   cabe (pantallas bajas, con la bajada bajo el agua), queda solo el texto, sin el mouse ni las flechas. */
.stage.at-intro .scroll-hint { bottom: var(--hint-bottom, 42px); }
.stage.at-intro.hint-compact.hint-text .scroll-hint :is(.scroll-mouse, .chevrons) { display: none; }
.stage.at-intro.hint-compact.hint-text .scroll-text { margin-top: 0; }
/* Portada m\xEDnima con la invitaci\xF3n abajo: el texto, solo mientras se ve la portada, m\xE1s claro que antes (se
   perd\xEDa) y con una sombra suave. Dice \xABDespl\xE1zate\xBB o \xABDesliza\xBB seg\xFAn el equipo (hintHTML, index.js). */
.scroll-text { display: none; margin-top: 10px; font: 600 10.5px/1 var(--mc-cuerpo); letter-spacing: 3px; text-transform: uppercase; white-space: nowrap; color: var(--mc-texto-suave); }
.stage.hint-text.at-intro .scroll-text { display: block; color: #dcebf5; text-shadow: 0 1px 10px rgba(0, 12, 24, .7); }
.hint-touch { display: none; }
/* Escritorio: mouse con la rueda bajando. Celular (o pantallas sin mouse): flechas. */
.scroll-mouse { width: var(--mc-scroll-size, 26px); }
.scroll-mouse svg { display: block; width: 100%; overflow: visible; }
.scroll-wheel { animation: hint-wheel-down 1.6s ease-in-out infinite; }
.scroll-chevron { opacity: .55; animation: hint-glow 1.6s ease-in-out infinite; }
@keyframes hint-wheel-down { 0% { transform: translateY(0); opacity: 1; } 70% { transform: translateY(7px); opacity: 0; } 100% { transform: translateY(0); opacity: 0; } }
.chevrons { display: none; width: var(--mc-arrows-size, 20px); flex-direction: column; animation: hint-float 2.8s ease-in-out infinite; }
@media (max-width: 750px), (hover: none) {
  .scroll-mouse { display: none; }
  .chevrons { display: flex; }
  .hint-desk { display: none; }
  .hint-touch { display: inline; }
}
.chevrons svg { display: block; width: 100%; overflow: visible; opacity: .55; animation: hint-glow 2.2s ease-in-out infinite; }
.chevrons svg + svg { margin-top: -35%; animation-delay: .35s; }
@keyframes hint-float { 0%, 100% { transform: translateY(-3px); } 50% { transform: translateY(3px); } }
@keyframes hint-glow { 0%, 60%, 100% { opacity: .55; } 25% { opacity: 1; color: var(--mc-icon-accent, var(--mc-acento)); } }

/* Carrusel (parada con varios ROV): nombre, flechas y puntos bajo el ROV. Aparece solo en esa
   parada; --car-x lo deja bajo el centro del carrusel (index.js lo mide desde el visor). */
.carousel {
  position: absolute; z-index: 5; left: var(--car-x, 58%); bottom: max(64px, 9%); transform: translateX(-50%);
  /* Flechas a los costados, centradas en el alto del nombre y los puntos (Paulo): el carrusel ocupa
     el menor alto posible. */
  display: grid; grid-template-columns: auto auto auto; grid-template-rows: auto auto; align-items: center; justify-items: center; column-gap: 14px; row-gap: 8px;
  opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility .35s;
}
.car-name { grid-column: 2; grid-row: 1; }
.carousel .car-row { display: contents; }
.car-prev { grid-column: 1; grid-row: 1 / span 2; }
.car-pager { grid-column: 2; grid-row: 2; }
.car-next { grid-column: 3; grid-row: 1 / span 2; }
.carousel.on { opacity: 1; visibility: visible; }
.car-name {
  margin: 0; white-space: nowrap; font: 600 11px/1 var(--mc-cuerpo); letter-spacing: 2px; text-transform: uppercase;
  color: var(--mc-texto); text-shadow: 0 2px 10px rgba(0, 8, 20, .7); font-variant-numeric: tabular-nums;
}
.controls-pager .car-btn, .controls-arrows .car-pager, .controls-none .car-row { display: none; }
/* Sin etiqueta a la vista: el nombre sigue ah\xED para los lectores de pantalla. */
.label-none .car-name { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* Botones de 44 px con borde claro, como los del header. Sin desenfoque de fondo: sobre el 3D, que
   se dibuja en cada cuadro, obligaba a recalcularlo siempre. */
.car-btn {
  display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border-radius: 50%; cursor: pointer;
  color: var(--mc-texto); background: rgba(7, 21, 33, .66); border: 1px solid rgba(169, 198, 216, .5);
  transition: background-color .25s ease, border-color .25s ease, opacity .25s ease;
}
.car-btn svg { width: 20px; height: 20px; }
.car-next svg { transform: scaleX(-1); }
.car-btn:hover:not(:disabled) { background: rgba(232, 241, 247, .12); border-color: var(--mc-texto); }
.car-btn:disabled { opacity: .3; cursor: default; }
.car-btn:focus-visible, .car-pager button:focus-visible { outline: 2px solid var(--mc-acento); outline-offset: 3px; }
/* Pasador: puntos, barras, nombres, n\xFAmero o arco (carousel-pager). */
.car-pager { position: relative; display: flex; align-items: center; }
/* Cada punto es un bot\xF3n de 24 px (el m\xEDnimo de WCAG 2.2) con el punto visible adentro; el actual
   se alarga en celeste. */
.car-dot { display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
.car-dot::before { content: ''; width: 7px; height: 7px; border-radius: 99px; background: rgba(169, 198, 216, .55); transition: width .3s ease, background-color .3s ease; }
.car-dot:hover::before { background: var(--mc-texto); }
.car-dot[aria-current]::before { width: 20px; background: var(--mc-acento); }
/* Barras: segmentos finos; el actual, en celeste y m\xE1s grueso. */
.car-bar { display: grid; place-items: center; width: 32px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
.car-bar::before { content: ''; width: 24px; height: 2px; border-radius: 2px; background: rgba(169, 198, 216, .4); transition: height .3s ease, background-color .3s ease; }
.car-bar:hover::before { background: var(--mc-texto); }
.car-bar[aria-current]::before { height: 3px; background: var(--mc-acento); }
/* Nombres: pesta\xF1as de texto; la actual, clara y subrayada en celeste. */
.car-tab {
  position: relative; min-height: 32px; padding: 6px 9px; border: 0; background: none; cursor: pointer; white-space: nowrap;
  color: var(--mc-texto-suave); font: 600 10px/1 var(--mc-cuerpo); letter-spacing: 1.5px; text-transform: uppercase; transition: color .3s ease;
}
.car-tab:hover, .car-tab[aria-current] { color: var(--mc-texto); }
.car-tab::after { content: ''; position: absolute; left: 9px; right: 9px; bottom: 3px; height: 2px; background: var(--mc-acento); transform: scaleX(0); transition: transform .3s ease; }
.car-tab[aria-current]::after { transform: scaleX(1); }
/* N\xFAmero: \xAB02 / 03\xBB con una l\xEDnea que se llena hasta el actual. */
.car-frac { display: flex; align-items: center; gap: 10px; padding: 0 4px; font: 600 12px/1 var(--mc-titulo); color: var(--mc-texto-suave); font-variant-numeric: tabular-nums; }
.car-frac b { color: var(--mc-texto); font-weight: 700; }
.car-frac i { position: relative; width: 56px; height: 1px; background: rgba(169, 198, 216, .35); }
.car-frac i::after { content: ''; position: absolute; left: 0; top: -.5px; height: 2px; width: var(--p, 0%); background: var(--mc-acento); }
/* Arco: marcas que giran sobre un arco, como el tambor del profund\xEDmetro; la del centro (bajo la
   muesca celeste) es la del ROV actual. Cada marca gira en torno a un punto 110 px m\xE1s abajo. */
.pager-arc .car-pager, .pager-arc-numbers .car-pager { width: 140px; height: 34px; }
/* Arco con n\xFAmeros: el n\xFAmero de cada marca va sobre ella y gira con el arco; el actual, claro. */
.pager-arc-numbers .car-pager { margin-top: 14px; }
.car-tick span { position: absolute; left: 50%; top: -15px; transform: translateX(-50%); font: 600 9px/1 var(--mc-titulo); letter-spacing: .5px; color: var(--mc-texto-suave); opacity: .65; font-variant-numeric: tabular-nums; transition: color .3s ease, opacity .3s ease; }
.car-tick[aria-current] span { color: var(--mc-texto); opacity: 1; }
.pager-arc .car-pager::after { content: ''; position: absolute; left: 50%; top: -7px; border: 4px solid transparent; border-top: 5px solid var(--mc-acento); border-bottom: 0; transform: translateX(-50%); }
.car-arc-line { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: rgba(169, 198, 216, .3); stroke-width: 1; }
.car-tick { position: absolute; left: 50%; top: 0; width: 24px; height: 34px; margin-left: -12px; padding: 0; border: 0; background: none; cursor: pointer; transform-origin: 50% 110px; }
.car-tick::before { content: ''; position: absolute; left: 11px; top: 0; width: 2px; height: 12px; border-radius: 1px; background: rgba(169, 198, 216, .55); transition: height .3s ease, background-color .3s ease; }
.car-tick:hover::before { background: var(--mc-texto); }
.car-tick[aria-current]::before { height: 17px; background: var(--mc-acento); }
/* Carrusel al centro en escritorio: los textos de la hero quedar\xEDan sobre el ROV de la izquierda
   y se apagan mientras el carrusel est\xE1 a la vista. */
.copy { transition: opacity .4s ease; }
@media (min-width: 751px) and (orientation: landscape), (min-width: 1101px) {
  .stage.carousel-center.carousel-on .copy { opacity: 0; }
  /* Intercalado: el visor llega al borde izquierdo para que el ROV de ese lado no se corte (index.js
     deja el de la derecha donde estaba). */
  .stage.layout-alternate .viewer { left: 0; }
}

@media (max-width: 1200px) {
  /* El texto empieza a la derecha del profund\xEDmetro (sus cifras y la aguja llegan a ~95 px), con aire: con
     clamp(80px, 8.5vw, \u2026) part\xEDa en 85 px a 1000 de ancho y quedaba encima de ellas (Paulo, 2026-12-10). */
  .copy { left: 118px; max-width: 70vw; }
  .gauge { left: 12px; width: 100px; }
}
/* Celular, tablet vertical y hasta 1000 px de ancho con alto suficiente (el mismo corte que
   inlineSpecsQuery en index.js, que ah\xED deja de ubicar los datos junto al ROV): los datos van en el texto,
   bajo la bajada. La columna de la L pasa a ser una fila de tres cifras y la otra fila se abre con
   \xAB+ M\xE1s datos\xBB. */
@media (max-width: 750px), (max-width: 1100px) and (orientation: portrait), (max-width: 1000px) and (min-height: 600px) {
  .specs { flex-wrap: wrap; row-gap: 12px; }
  .sp-rov-row .specs, .sp-column .specs, .sp-l .specs-v, .sp-l .specs-h,
  .rov-left.sp-column .specs, .rov-left.sp-l .specs-v, .rov-left.sp-l .specs-h, .settled.sp-column .specs, .settled.sp-rov-row .specs { position: static; transform: none; width: auto; min-width: 0; height: auto; margin-top: 12px; padding: 0; border: 0; background: none; justify-content: flex-start; }
  /* La fila de la L tra\xEDa el ancho de escritorio (lo que mide el ROV, --row-max): en celular se part\xEDa en
     una columna angosta que empujaba los botones contra el profund\xEDmetro. */
  .sp-l .specs-h { max-width: none; }
  /* Los seis datos en una sola fila que se desliza con el dedo (Paulo, maqueta del 2026-12-15): primero la
     columna de la L (los m\xE1s importantes) y despu\xE9s la fila. La fila nunca cambia de alto, as\xED que los
     botones y el profund\xEDmetro no se mueven. Si no cabe, el dato siguiente asoma desvanecido en el borde y
     abajo dice \xABDesliza\xBB (index.js: markSpecsScroll). --sp-gap: aire a cada lado de los separadores. */
  .sp-l .specs-wrap { --sp-gap: 16px; display: flex; align-items: flex-start; margin-top: 12px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: none; pointer-events: auto; contain: inline-size; }
  /* contain: inline-size: sin \xE9l, la fila (que no se parte) ensanchaba todo el bloque de texto m\xE1s all\xE1 de la
     pantalla; as\xED toma el ancho que le dan el t\xEDtulo y la bajada. */
  .sp-l .specs-wrap::-webkit-scrollbar { display: none; }
  .sp-l .specs-wrap .specs { flex: none; flex-wrap: nowrap; margin: 0; }
  .sp-l .specs-wrap .specs > div { scroll-snap-align: start; }
  /* La columna y la fila se unen con un separador como los dem\xE1s. */
  .sp-l .specs-wrap .specs-v > div:last-child { padding-right: var(--sp-gap); }
  .sp-l .specs-wrap .specs-h > div:first-child { padding-left: var(--sp-gap); border-left: 1px solid rgba(169, 198, 216, .28); }
  .bd-halo.sp-l .specs-wrap .specs-h > div:first-child { border-left-color: rgba(200, 222, 236, .5); }
  /* Con la fila m\xE1s ancha que la pantalla: el \xFAltimo dato puede llegar al borde y el que asoma se desvanece. */
  .specs-scroll .specs-wrap .specs-h { padding-right: 44px; }
  .specs-scroll .specs-wrap { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 44px), transparent); }
  .specs-swipe { display: none; }
  .specs-scroll .specs-swipe { display: flex; align-items: center; gap: 6px; margin: 9px 0 0; font: 600 10px/1 var(--mc-cuerpo); letter-spacing: 1.2px; text-transform: uppercase; color: var(--mc-texto-suave); opacity: 0; transition: opacity .32s ease; }
  .settled.specs-scroll .specs-swipe { opacity: .85; }
  .settled.specs-scroll.specs-swiped .specs-swipe { opacity: 0; }
  .specs-swipe svg { animation: specs-nudge 1.6s ease-in-out infinite; }
  .bd-halo .specs-swipe { text-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .95), 0 1px 12px rgba(2, 10, 20, .9); }
  .sp-column .specs, .specs-v { flex-direction: row; gap: 0; }
  .sp-column .specs > div, .specs-v > div { padding: 0 16px; border-top: 0; border-left: 1px solid rgba(169, 198, 216, .28); }
  .sp-column .specs > div:first-child, .specs-v > div:first-child { padding-left: 0; border-left: 0; }
  .sp-l .specs-h::after { display: none; }
  /* La columna pasa a fila: su regla vertical sobra (queda la de la fila). */
  .deco-ruler .specs-v::before, .deco-ruler .specs-h::before, .deco-ruler.sp-column .specs::before { display: none; }
  .sp-l .specs-v { bottom: auto; }
  /* La regla necesita un bloque relativo: sin desplazamientos (los de escritorio son para el ROV). */
  .deco-ruler .specs { position: relative; inset: auto; max-width: none; }
  /* Los corrimientos a mano son para escritorio: aqu\xED los datos van en el texto. */
  .sp-column .specs, .sp-l .specs-v, .sp-rov-row .specs, .sp-l .specs-h, .carousel { translate: none; }
}
/* Tablet vertical: con el dise\xF1o de escritorio el ROV quedaba gigante detr\xE1s de los textos.
   Como en celular, el ROV baja a la mitad inferior y deja arriba el espacio para los textos. */
@media (min-width: 751px) and (max-width: 1100px) and (orientation: portrait) {
  .viewer { inset: 36% -8% 0 10%; cursor: default; }
  /* El visor no parte arriba: con varios ROV, el que sale hacia arriba se cortaba en seco contra
     su borde a media pantalla. El borde de arriba se desvanece y el ROV se pierde en el agua. */
  .viewer { -webkit-mask-image: linear-gradient(180deg, transparent, #000 16%); mask-image: linear-gradient(180deg, transparent, #000 16%); }
  .hint { display: none; }
  /* Los textos arriba, como en celular (centrados a media altura quedaban sobre el profund\xEDmetro y la L
     junto a un ROV que aqu\xED va abajo; Paulo, 2026-12-10). */
  .copy { top: max(12%, 112px); left: clamp(56px, 8vw, 96px); right: 40px; transform: none; max-width: 760px; }
  .copy-block { align-self: start; }
  /* El profund\xEDmetro, bajo el texto m\xE1s alto (--gauge-clear, index.js: placeGaugeClear) y su r\xF3tulo
     (24 px sobre \xE9l). */
  .gauge { --g-top: max(var(--mc-gauge-top-tablet, 50%), calc(var(--gauge-clear, 0px) + 44px)); top: var(--g-top); height: min(40%, calc(100% - var(--g-top) - 24px)); }
  /* Con \xAB+ M\xE1s datos\xBB abierto el texto baja hasta \xE9l: se aparta, como en celular. */
  .stage.specs-open .gauge { opacity: .12; transition: opacity .3s ease; }
  /* Las seis cifras caben en una fila con la cifra a 22 px (30 en escritorio) y 12 px a cada lado de los
     separadores: no hay que deslizar (Paulo, maqueta del 2026-12-15). En iPad Mini (768) sobran 9 px con
     la fila m\xE1s larga (Patagonia MK2); en una tablet m\xE1s angosta, la fila se desliza como en celular. */
  .sp-l .specs-wrap { --sp-gap: 12px; }
  .sp-l .specs-wrap .specs b { font-size: 22px; }
  .sp-l .specs-wrap .specs > div { padding: 0 var(--sp-gap); }
  .sp-l .specs-wrap .specs-v > div:first-child { padding-left: 0; }
}
/* Tablet horizontal (751 a 1000 px con alto de 600 o m\xE1s): el ROV va a la derecha del texto, en el espacio
   que le deja (index.js: fitInlineRovs), y todos a la misma escala, as\xED que ese espacio lo manda el Huinay,
   el m\xE1s grande. Con el texto al 70 % le quedaban 166 px a 900 de ancho: el Huinay no cab\xEDa y el Maull\xEDn
   quedaba de 100 px. Columna de texto m\xE1s angosta (la bajada pasa a tres l\xEDneas). Se limita cada bloque y
   no .copy: el t\xEDtulo de la portada no se corta y ensancha la grilla que comparten todos los textos. */
@media (min-width: 751px) and (max-width: 1000px) and (min-height: 600px) and (orientation: landscape) {
  .copy-block:not(.copy-intro) { max-width: min(52vw, 520px); }
}
@media (max-width: 750px) {
  .stage { min-height: 640px; }
  /* El visor llega hasta abajo y ocupa todo el ancho: si termina o empieza antes, su borde se
     ve como una l\xEDnea en el agua. El ROV se corre a la derecha dentro del visor (viewer.js) y se
     ve completo. */
  .viewer { inset: 28% 0 0 0; cursor: default; }
  /* Mismo desvanecido arriba que en tablet vertical (ROV que sale al cambiar de equipo). */
  .viewer { -webkit-mask-image: linear-gradient(180deg, transparent, #000 16%); mask-image: linear-gradient(180deg, transparent, #000 16%); }
  .copy { top: 11%; left: 46px; right: 18px; transform: none; max-width: none; }
  h1, .copy h2 { font-size: var(--mc-title-size-mobile, clamp(34px, 10.3vw, 48px)); margin: 12px 0 12px; }
  .eyebrow { font-size: 10px; }
  .sub.sub-long { font-size: 17.5px; line-height: 1.4; max-width: none; }
  /* Portada en celular: m\xE1s compacta (sin la nota y el mapa solo con profundidades, en una fila) y,
     mientras se ve, el profund\xEDmetro m\xE1s abajo para no chocar con ella (index.js: at-intro). */
  .copy-intro h1 { font-size: clamp(32px, 8.6vw, 52px); }
  .copy-intro .description { display: none; }
  .stops-map { max-width: none; margin-top: 16px; flex-wrap: nowrap; }
  .stops-map li { min-width: 0; }
  .stops-map button { padding-top: 9px; }
  .stops-map span { display: none; }
  .stops-map b { font-size: 12px; }
  .gauge { transition: top .5s ease, opacity .8s ease, transform .8s cubic-bezier(.2, .7, .2, 1), clip-path 1.1s cubic-bezier(.4, 0, .2, 1); }
  .stage.at-intro .gauge { top: max(62%, 470px); }
  /* Las portadas en celular: centrada la A (ola incluida); sin la regla de la B (lo explica el
     profund\xEDmetro); la C, arriba como las dem\xE1s y con la invitaci\xF3n bajo los botones. */
  .cover-cinematic { width: calc(100vw - 64px); }
  .cover-cinematic .cover-title > h1, .cover-cinematic .wl-title { font-size: clamp(34px, 10.4vw, 56px); margin-bottom: calc(28px - .1em - 22px); }
  /* La bajada, una frase por l\xEDnea. */
  .cover-minimal .sub { font-size: 15px; }
  .cover-minimal .sub-s { display: block; }
  .depth-ladder { display: none; }
  .cover-portal { top: 0; }
  .cover-hint { position: static; transform: none; margin-top: 14px; white-space: normal; letter-spacing: 2px; }
  .cover-dive .dive-desk { display: none; }
  .cover-dive .dive-mob { display: inline; }
  .cover-scroll { margin-top: 20px; }
  /* En celular, dos datos clave (el tercero queda en \xAB+ M\xE1s especificaciones\xBB). */
  .specs { margin-top: 12px; }
  .specs.has-more > div.i2 { display: none; }
  /* En celular, con \xABM\xE1s\xBB, se ven dos datos (los dos primeros de la columna): la fila de la L queda vac\xEDa. */
  .sp-l .specs-h.has-more { display: none; }
  /* Las cifras grandes alargan el texto y empujan el enlace contra el profund\xEDmetro: en celular, tama\xF1o normal. */
  .tx-display .specs b { font-size: 22px; }
  /* La fila de tres cifras (y la segunda, con \xAB+ M\xE1s datos\xBB): las cifras seg\xFAn el ancho (16 px en 360, 19 en
     430) y los separadores m\xE1s juntos, para que \xAB75,8 \xD7 65,2 \xD7 26,5 cm\xBB y sus vecinos quepan en una l\xEDnea. */
  .sp-l .specs b, .tx-display.sp-l .specs b { font-size: clamp(16px, 4.5vw, 19px); }
  .sp-l .specs > div { padding: 0 12px; }
  .sp-l .specs > div:first-child { padding-left: 0; }
  .sp-l .specs > div:last-child { padding-right: 0; }
  .sp-l .specs dt { letter-spacing: 1.6px; }
  .sp-l .specs-wrap { --sp-gap: 12px; }
  /* Los botones, m\xE1s cerca de los datos (34 px en escritorio): son del mismo bloque y as\xED el texto m\xE1s alto
     (dos l\xEDneas de t\xEDtulo y seis datos) deja m\xE1s lugar al profund\xEDmetro. */
  .has-specs .actions { margin-top: 24px; }
  .box-panel .specs, .box-panel.sp-l .specs-v { padding: 0; background: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .box-cards.sp-column .specs > div, .box-cards.sp-l .specs-v > div, .box-cards.sp-l .specs-h > div { padding: 9px 12px; border: 1px solid rgba(169, 198, 216, .18); }
  .box-cards.sp-column .specs, .box-cards .specs-v, .box-cards .specs-h { gap: 6px; }
  .box-cards .specs { gap: 6px; }
  .box-cards .specs > div, .box-cards .specs-v > div { padding: 9px 12px; border: 1px solid rgba(169, 198, 216, .18); }
  .box-lines .specs > div, .box-lines .specs-v > div { padding: 8px 14px 0 0; border-left: 0; border-top: 1px solid rgba(86, 172, 222, .55); }
  .cover-mouse { margin-top: 28px; }
  /* Con datos, en celular el bloque se acorta (sin la descripci\xF3n ni el r\xF3tulo \xABDatos clave\xBB) para
     no montarse sobre el profund\xEDmetro y el ROV. */
  .has-specs .description, .has-specs .specs-title { display: none; }
  /* Con datos o tercer enlace el bloque es m\xE1s alto: el ROV y el profund\xEDmetro bajan un poco. */
  .stage.tall-copy .viewer { inset: 34% 0 0 0; }
  .stage.tall-copy:not(.at-intro) .gauge { --g-top: max(var(--mc-gauge-top-mobile, max(52%, 440px)), calc(var(--gauge-clear, 0px) + 36px)); }
  .more-link { margin-top: 10px; font-size: 12px; }
  .specs-more > .mob-only { display: contents; }
  .specs > div { padding: 0 16px; }
  .specs b { font-size: 18px; }
  .specs-more { max-width: none; font-size: 12px; }
  /* Con las especificaciones abiertas, el profund\xEDmetro se aparta (quedaba debajo del panel). */
  .stage.specs-open .gauge { opacity: .12; transition: opacity .3s ease; }
  .copy-block { align-self: start; }
  .sub { font-size: clamp(18px, 4.6vw, 24px); }
  .description { font-size: 13px; line-height: 1.55; margin-top: 10px; max-width: 300px; }
  .actions { margin-top: 15px; gap: 8px; }
  .btn { padding: 10px 14px; min-height: 38px; font-size: 11px; }
  /* En celular el ROV va bajo el texto y, con tres cifras, los botones y el enlace quedan sobre \xE9l (en el
     Huinay, sobre su flotaci\xF3n blanca, donde \xABCotizar\xBB sin relleno no se le\xEDa). Vidrio oscuro detr\xE1s del
     bot\xF3n y el halo de las cifras en el enlace: sobre el agua se ven igual que antes. */
  .btn:not(.primary), .btn:not(.primary):focus-visible { background: rgba(3, 14, 25, .55); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
  .more-link { text-shadow: 0 0 1px rgba(2, 10, 20, 1), 0 0 4px rgba(2, 10, 20, .95), 0 1px 12px rgba(2, 10, 20, .9); }
  /* En celular no se puede girar con el dedo (el dedo hace scroll): la ayuda sobra. */
  .hint { display: none; }
  /* Profund\xEDmetro compacto en la franja izquierda, bajo los textos de la hero (que en Wix van
     arriba y miden ~330 px): con la barra del navegador la pantalla es baja y un porcentaje solo
     lo dejaba encima de los botones, as\xED que nunca empieza antes de 350 px. Se ajusta con
     gauge-top-mobile. */
  /* Nunca sobre los textos: bajo el bloque m\xE1s alto (--gauge-clear, index.js: placeGaugeClear) y su r\xF3tulo
     (18 px sobre \xE9l), y m\xE1s corto si as\xED no cabe hasta abajo. */
  .gauge { --g-top: max(var(--mc-gauge-top-mobile, max(42%, 350px)), calc(var(--gauge-clear, 0px) + 36px)); left: 18px; top: var(--g-top); height: min(30%, calc(100% - var(--g-top) - 12px)); width: 58px; }
  .gauge-title { top: -18px; font-size: min(var(--mc-label-size, 9px), 8px); letter-spacing: 1.5px; }
  .tick { gap: 5px; font-size: 8px; }
  .tick .line { margin-left: 6px; width: 5px; }
  .tick.major { font-size: 8px; }
  .tick.major .line { width: 9px; }
  .needle { font-size: 12px; gap: 4px; }
  .needle .bar { width: 14px; }
  .status { padding-left: 0; align-items: flex-end; padding-bottom: 20%; }
  .carousel { bottom: max(54px, 7%); gap: 8px; }
  .car-name { font-size: 10px; letter-spacing: 1.5px; }
  /* Los nombres no caben junto a las flechas en un celular: las pesta\xF1as y deslizar las reemplazan. */
  .pager-names .car-btn { display: none; }
  .car-tab { padding: 6px 7px; letter-spacing: 1px; }
  .car-tab::after { left: 7px; right: 7px; }
}
@media (prefers-reduced-motion: reduce) {
  .specs > div { transition: none; }
  .specs-expanded .specs-h { animation: none; }
  .specs-swipe svg { animation: none; }
  .hint, .btn, .water-fx, .scroll-hint, .carousel, .car-btn, .car-pager *, .car-pager *::before, .car-pager *::after, .copy { transition: none; }
  /* Sin crecer: el cambio de color basta para saber que el bot\xF3n responde. */
  .btn:is(:hover, :focus-visible, :active) { transform: none; }
  .hint *, .chevrons, .chevrons svg, .scroll-mouse * { animation: none !important; }
  .waterline, .waterline::before, .cover-dive svg, .cover-cinematic .cover-title > h1, .cover-cinematic .tl, .cover-cinematic .tl > span, .cover-cinematic .sub, .cover-cinematic .wl-sway, .surface-scene, .ss-cloud img, .ss-shadow { animation: none; }
  .waterline::before { background-image: ${I_}; }
  .has-scene .waterline::before { background-image: ${C_}, ${Cp}; }
  .ss-near { animation: none; background-image: ${U_}, ${Pp}, linear-gradient(180deg, rgba(206, 232, 246, 0), rgba(206, 232, 246, .2)); }
  .specs, .specs-toggle, .gauge { transition: none; }
}

/* ROV de la portada (cover-rov.js, cover-view.js): el modelo 3D en vivo, semisumergido en la l\xEDnea del agua.
   Va bajo el texto y bajo .waterline, que lo ti\xF1e del agua de abajo como al resto. */
.cover-rov { position: absolute; top: 0; z-index: -1; pointer-events: none; opacity: 0; will-change: transform; }
.cover-rov.ready { opacity: 1; }
/* C\xF3mo entra (cover-rov.js, setView): detr\xE1s de la entrada del logo, sin fundido (ya est\xE1 al abrirse la
   p\xE1gina); emergiendo, se aclara mientras sube; con \xABreducir movimiento\xBB, un fundido corto. */
.cover-rov.entry-emerge { transition: opacity .9s ease-out; }
.cover-rov.entry-fade { transition: opacity .4s ease; }
.cover-rov.gone { visibility: hidden; }
/* Bajo la l\xEDnea, el ROV se va perdiendo en el agua hacia abajo (lo m\xE1s hondo deja ver el agua de atr\xE1s).
   Apenas: con m\xE1s transparencia, casi todo el ROV bajo el agua se ve\xEDa como un fantasma. */
.cr-rov { position: absolute; left: 0; top: 0; display: block;
  -webkit-mask-image: linear-gradient(180deg, #000 var(--cr-cut, 55%), rgba(0, 0, 0, .97) calc(var(--cr-cut, 55%) + 12px), rgba(0, 0, 0, .78) 100%);
  mask-image: linear-gradient(180deg, #000 var(--cr-cut, 55%), rgba(0, 0, 0, .97) calc(var(--cr-cut, 55%) + 12px), rgba(0, 0, 0, .78) 100%); }
/* Espuma donde el ROV toca el agua: una franja clara y suave que respira con el vaiv\xE9n. */
.cr-foam { position: absolute; height: 10px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(255, 255, 255, .55), rgba(255, 255, 255, .16) 55%, transparent 72%); animation: cr-foam 4.6s ease-in-out infinite; }
.cr-cable { position: absolute; left: 0; top: 0; overflow: visible; }
@keyframes cr-foam { 0%, 100% { transform: scaleX(1); opacity: .85; } 50% { transform: scaleX(1.05); opacity: .55; } }
@media (prefers-reduced-motion: reduce) {
  .cr-foam { animation: none; }
}
/* Portada con el t\xEDtulo a la izquierda (surface-layout="left", maqueta B): el texto alineado a la izquierda
   y m\xE1s angosto, para dejarle la derecha al ROV. En el celular sigue centrado. */
@media (min-width: 751px) {
  /* 900 px: en 1920 el t\xEDtulo va a 96 px y con 760 la segunda l\xEDnea se part\xEDa en dos. */
  .cover-cinematic.cover-left { width: min(900px, 58vw); text-align: left; }
  .cover-cinematic.cover-left .sub { margin: 0; }
  .cover-cinematic.cover-left .eyebrow { justify-content: flex-start; }
}
`;var Op=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};function Fp({rovCount:s,maxDepth:e,stopDepths:t=null,handoffs:n=[],surface:i=!1,scrollCarousel:r=!0,carousel:a=!0}){let o=!!t||i,c=[];if(o){i&&c.push({depth:0,rovs:[],weight:.8});for(let x=0;x<s;x++){let m=t?Math.min(e,t[x]??e):(x+1)*e/s,f=c[c.length-1];a&&f&&f.rovs.length&&Math.abs(f.depth-m)<.5?f.rovs.push(x):c.push({depth:m,rovs:[x],weight:1})}for(let x of c)x.rovs.length>1&&(x.weight=r?x.rovs.length*1:1.6);let p=c.reduce((x,m)=>x+m.weight,0)||1,g=0;for(let x of c)x.start=g/p,g+=x.weight,x.end=g/p;for(let x=0;x<c.length;x++){let m=c[x+1];c[x].swapHalf=m?Math.min(c[x].end-c[x].start,m.end-m.start)*.34/2:0}}else for(let p=0;p<Math.max(1,s);p++){let g=n[p]>0?n[p]:(p+1)*e/Math.max(1,s),x=p===s-1?1:Math.min(g,e)/e;c.push({depth:x*e,rovs:s?[p]:[],weight:1,start:p?c[p-1].end:0,end:x,swapHalf:p<s-1?.05:0})}let l=[];c.forEach((p,g)=>p.rovs.forEach(x=>{l[x]=g}));let h=(p,g)=>{let x=c[p],m=p?c[p-1].swapHalf:0,f=x.start+m,y=x.end-x.swapHalf;return f+(g+.5)/x.rovs.length*(y-f)},u=o?[[0,0],...c.flatMap((p,g)=>{if(!p.rovs.length)return[[p.end*.6,0]];if(p.rovs.length<2){let f=(p.start+p.end)/2,y=(p.end-p.start)*.5/2;return[[f-y,p.depth],[f+y,p.depth]]}let[x,m]=r?[h(g,0),h(g,p.rovs.length-1)]:[p.start+(p.end-p.start)*.25,p.start+(p.end-p.start)*.75];return[[x,p.depth],[m,p.depth]]}),[1,e]]:null,d=p=>{if(!u)return p*e;for(let g=1;g<u.length;g++){let[x,m]=u[g-1],[f,y]=u[g];if(p<=f)return f>x?m+(y-m)*((p-x)/(f-x)):y}return e};return{stops:c,rovStop:l,byStops:o,at(p){let g=0;for(let m of c)m.swapHalf&&(g+=Op(m.end-m.swapHalf,m.end+m.swapHalf,p));let x={};return r&&c.forEach((m,f)=>{let y=m.rovs.length;if(y<2)return;let b=f?c[f-1].swapHalf:0,I=Math.min(1,Math.max(0,(p-(m.start+b))/Math.max(1e-6,m.end-m.swapHalf-(m.start+b))))*y-.5;if(I<=0)x[f]=0;else if(I>=y-1)x[f]=y-1;else{let E=Math.floor(I);x[f]=E+Op(.33,.67,I-E)}}),{meters:d(p),position:g,carousel:x}},carouselProgress:h}}var Bp='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>';var O_='<svg class="car-arc-line" viewBox="0 0 140 34" aria-hidden="true"><path d="M8.9 25.9A104 104 0 0 1 131.1 25.9"/></svg>',F_={dots:"car-dot",bars:"car-bar",names:"car-tab",arc:"car-tick","arc-numbers":"car-tick"},so=s=>String(s).padStart(2,"0"),ro=class{constructor(e,t,{onGo:n,onTap:i,options:r,names:a,reducedMotion:o}){this.onGo=n,this.onTap=i,this.options=r,this.names=a,this.reducedMotion=o,this.view=null,this.el=document.createElement("div"),this.el.className=`carousel controls-${r.controls} pager-${r.pager} label-${r.label}`,this.el.setAttribute("role","group"),this.el.setAttribute("aria-roledescription","carrusel"),this.el.innerHTML=`
      <p class="car-name" aria-live="polite"></p>
      <div class="car-row">
        <button type="button" class="car-btn car-prev" aria-label="ROV anterior">${Bp}</button>
        <div class="car-pager"></div>
        <button type="button" class="car-btn car-next" aria-label="ROV siguiente">${Bp}</button>
      </div>`,e.appendChild(this.el),this.stage=e,e.classList.toggle("carousel-center",r.center),this.pager=this.el.querySelector(".car-pager"),this.items=[],this.label=this.el.querySelector(".car-name"),this.el.querySelector(".car-prev").addEventListener("click",()=>this.step(-1)),this.el.querySelector(".car-next").addEventListener("click",()=>this.step(1)),this.el.addEventListener("keydown",u=>{u.key==="ArrowLeft"&&(u.preventDefault(),this.step(-1)),u.key==="ArrowRight"&&(u.preventDefault(),this.step(1))});let c=null;this.onTouchDown=u=>{u.pointerType==="touch"&&this.active&&(c={x:u.clientX,y:u.clientY})},this.onTouchUp=u=>{if(!c||u.pointerType!=="touch")return;let d=u.clientX-c.x,p=u.clientY-c.y;c=null,Math.abs(d)>45&&Math.abs(d)>Math.abs(p)*1.4?this.step(d<0?1:-1):Math.abs(d)<10&&Math.abs(p)<10&&this.tap(u.clientX,u.clientY)},t.addEventListener("pointerdown",this.onTouchDown),t.addEventListener("pointerup",this.onTouchUp),this.area=t,this.pausedUntil=0,this.hover=!1,this.pause=()=>{this.hover=!0},this.resume=()=>{this.hover=!1};let{pause:l,resume:h}=this;e.addEventListener("pointerenter",l),e.addEventListener("pointerleave",h),this.el.addEventListener("focusin",l),this.el.addEventListener("focusout",h),r.mode==="manual"&&r.autoplay>0&&!o&&(this.timer=setInterval(()=>{if(!this.active||this.hover||performance.now()<this.pausedUntil||document.hidden)return;let{stop:u,count:d,target:p}=this.view;this.onGo(u,(p+1)%d)},r.autoplay*1e3))}get active(){return!!this.view&&this.view.count>1&&this.view.near}tap(e,t){if(!this.active)return!1;let n=this.onTap?.(e,t);return n?(this.pausedUntil=performance.now()+8e3,this.onGo(n.stop,n.item),!0):!1}step(e){if(!this.active)return;this.pausedUntil=performance.now()+8e3;let{stop:t,count:n,target:i,item:r}=this.view,a=this.options.mode==="manual"?i:r;this.onGo(t,Math.max(0,Math.min(n-1,a+e)))}update(e){this.view=e;let t=this.active;if(this.el.classList.toggle("on",t),this.stage.classList.toggle("carousel-on",t),!t)return;let{stop:n,count:i,item:r,target:a}=e,o=this.options.mode==="manual"?a:r,c=e.rovs||[],l=g=>this.names[c[g]]||`ROV ${g+1}`;(this.pager.dataset.stop!==String(n)||this.pager.dataset.count!==String(i))&&this.buildPager(n,i,l),this.items.forEach((g,x)=>g.toggleAttribute("aria-current",x===o));let h=e.pos??o;if(this.options.pager==="fraction"){let[g,x,m]=this.pager.querySelector(".car-frac").children;g.textContent!==so(o+1)&&(g.textContent=so(o+1)),m.textContent=so(i),x.style.setProperty("--p",`${((i>1?h/(i-1):1)*100).toFixed(1)}%`)}this.options.pager.startsWith("arc")&&this.items.forEach((g,x)=>{let m=(x-h)*16;g.style.transform=`rotate(${m.toFixed(2)}deg)`,g.style.visibility=Math.abs(m)>36?"hidden":"visible"}),this.el.querySelector(".car-prev").disabled=o<=0,this.el.querySelector(".car-next").disabled=o>=i-1;let u=l(o),d=this.options.label,p=d==="name-count"?`${u} \xB7 ${o+1} / ${i}`:d==="count"?`${o+1} / ${i}`:d==="next"?o<i-1?`Siguiente \xB7 ${l(o+1)}`:`Anterior \xB7 ${l(o-1)}`:u;this.label.textContent!==p&&(this.label.textContent=p)}buildPager(e,t,n){let i=this.pager;i.dataset.stop=String(e),i.dataset.count=String(t),i.innerHTML="",this.items=[];let r=this.options.pager;if(r==="fraction"){i.innerHTML='<span class="car-frac" aria-hidden="true"><b></b><i></i><span></span></span>';return}r.startsWith("arc")&&(i.innerHTML=O_);for(let a=0;a<t;a++){let o=document.createElement("button");o.type="button",o.className=F_[r],r==="names"?o.textContent=n(a):o.setAttribute("aria-label",n(a)),r==="arc-numbers"&&(o.innerHTML=`<span aria-hidden="true">${so(a+1)}</span>`),o.addEventListener("click",()=>{this.pausedUntil=performance.now()+8e3,this.onGo(e,a)}),i.appendChild(o),this.items.push(o)}}dispose(){clearInterval(this.timer),this.area.removeEventListener("pointerdown",this.onTouchDown),this.area.removeEventListener("pointerup",this.onTouchUp),this.stage.removeEventListener("pointerenter",this.pause),this.stage.removeEventListener("pointerleave",this.resume),this.el.remove(),this.stage.classList.remove("carousel-on","carousel-center")}};var Eh={mc:{"label-y":"16px","safe-top":"96",surface:"true","surface-style":"cinematic","surface-layout":"left","surface-rov":"true",heading:"Cada profundidad tiene su desaf\xEDo.",subheading:"Siete ROV dise\xF1ados y fabricados en Chile. De 100 a 600 metros.","surface-copy":"title-sub","surface-cta":"scroll","surface-wave":"below","surface-hint-position":"bottom","surface-align":"gauge","gauge-reveal":"slide",layout:"alternate","light-style":"agua-suave","rim-light":"soft","rov-scale":"real","rov-size":"1.35","rov-size-cap":"none","rov-align-y":"text","specs-position":"l","specs-style":"strip","specs-count":"6","specs-rules":"none","specs-text":"display","specs-backdrop":"halo","specs-overlap":"0.25","carousel-place":"top","carousel-controls":"pager","carousel-label":"name-count","link-text":"Ver todos los equipos","link-href":"/equipos"}};var kp=.3375796178343949,B_=440/3768,k_=360/1272,Ah=1922/3768,Th=1253/1272,z_=1257/1272,zp=[{file:"nube-1",box:[-20,459,1382,424],from:-15,to:35,period:75,shadow:{file:"sombra-1-normal",box:[793,441,1262,512]}},{file:"nube-2",box:[1834,498,662,250],from:-8,to:22,period:55}],Hp=.3,H_=.42,V_=.6,Vp=6,G_=11,Gp=18,W_=15,ao=(s,e)=>`${(s/e*100).toFixed(3)}%`,oo=class{constructor(e,{base:t,reducedMotion:n}){this.root=e,this.reducedMotion=n;let i=t.endsWith("/")?t:`${t}/`,r=navigator.connection,a=r&&(r.saveData||/(^|-)2g|3g/.test(r.effectiveType||""))?"-m":"",o=(x,m)=>`${i}${x}${a}.${m}`,c=([x,m,f,y])=>`left:${ao(x,3768)};top:${ao(m,1272)};width:${ao(f,3768)};height:${ao(y,1272)}`,l=(x,m,f,y=1)=>`--from:${(x*y).toFixed(2)}%;--to:${(m*y).toFixed(2)}%;--period:${f}s;--steps:${Math.round(f*W_*.82)};animation-delay:${(x/(m-x)*f).toFixed(2)}s`,h=zp.map(({file:x,box:m,from:f,to:y,period:b})=>`<div class="ss-cloud" style="${c(m)}"><img src="${o(x,"webp")}" alt="" decoding="async" style="${l(f,y,b)}"></div>`).join(""),u=`url('${i}monte.webp')`,d=`<div class="ss-shadows" style="-webkit-mask-image:${u};mask-image:${u}">`+zp.filter(x=>x.shadow).map(({box:x,shadow:m,from:f,to:y,period:b})=>`<img class="ss-shadow" src="${i}${m.file}.webp" alt="" decoding="async" style="${c(m.box)};${l(f,y,b,x[2]/m.box[2])}">`).join("")+"</div>",p=a?"":`<source src="${i}lago-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'><source src="${i}lago-hevc.mp4" type='video/mp4; codecs="hvc1.1.6.L120.90"'>`,g=n?`<img src="${o("lago","webp")}" alt="" decoding="async">`:`<video poster="${o("lago","webp")}" muted playsinline loop autoplay preload="auto" disablepictureinpicture>${p}<source src="${o("lago","mp4")}" type="video/mp4"></video>`;e.innerHTML=`<div class="ss-inner"><div class="ss-layer ss-sky"><img class="ss-volcano" src="${o("volcan","webp")}" alt="" fetchpriority="high">${d}${h}</div><div class="ss-layer ss-lake">${g}</div><div class="ss-shade"></div></div><div class="ss-near"></div>`,this.inner=e.querySelector(".ss-inner"),this.sky=e.querySelector(".ss-sky"),this.lake=e.querySelector(".ss-lake"),this.clouds=[...e.querySelectorAll(".ss-cloud")],this.videos=[...e.querySelectorAll("video")];for(let x of this.videos)x.muted=!0,x.play?.().catch(()=>{});this.mx=0,this.target=0,this.lift=0,this.raf=0,this.ease=this.ease.bind(this),this.geo=null}ready(){let e=[...this.root.querySelectorAll("img")].map(n=>n.decode?.().catch(()=>{})),t=this.videos.map(n=>n.readyState>=3?null:new Promise(i=>{n.addEventListener("canplay",i,{once:!0}),n.addEventListener("error",i,{once:!0})}));return Promise.all([...e,...t])}layout(e,t,n,i){let r=t*(i?.36:.42),a=(e/2+Gp+1)/Math.min(Ah,1-Ah),o=Math.max(a,r/kp),c=o*kp,l=o*B_,h=n+28+(Th-k_)*c,u=Math.min(110,Math.max(40,t*.07),l-44),d=h+u,p=t*(i?.6:.7);d>p&&(d=p,h=d-u),this.geo={w:o,skyH:c,lakeH:l,horizon:h,water:d,left:e/2-Ah*o},this.height=t,Number.isFinite(this.clipY)&&this.place(this.clipY);for(let[g,x]of[[this.sky,c],[this.lake,l]])g.style.width=`${o.toFixed(1)}px`,g.style.height=`${x.toFixed(1)}px`;return this.apply(!0),d}update(e){this.lift=this.reducedMotion?0:e,this.apply()}setPointer(e){this.reducedMotion||!Number.isFinite(e)||(this.target=e,this.raf||(this.raf=requestAnimationFrame(this.ease)))}ease(){this.raf=0,this.mx+=(this.target-this.mx)*.08,Math.abs(this.target-this.mx)<.002&&(this.mx=this.target),this.apply(),this.mx!==this.target&&(this.raf=requestAnimationFrame(this.ease))}apply(e=!1){let t=this.geo;if(!t)return;let n=t.horizon-Th*t.skyH+this.lift*Hp,i=t.horizon-(Th-z_)*t.skyH+this.lift*V_,r=`${n.toFixed(1)}|${i.toFixed(1)}|${this.mx.toFixed(3)}`;if(!e&&r===this.key)return;this.key=r,this.sky.style.transform=`translate3d(${(t.left-this.mx*Vp).toFixed(1)}px, ${n.toFixed(1)}px, 0)`,this.lake.style.transform=`translate3d(${(t.left-this.mx*Gp).toFixed(1)}px, ${i.toFixed(1)}px, 0)`;let a=`translate3d(${(-this.mx*(G_-Vp)).toFixed(1)}px, ${(this.lift*(H_-Hp)).toFixed(1)}px, 0)`;for(let o of this.clouds)o.style.transform=a}clip(e){let t=Math.round(e);if(t!==this.clipY){this.clipY=t,this.place(t),this.root.classList.toggle("ss-gone",t<=0);for(let n of this.videos)t<=0&&!n.paused?n.pause():t>0&&n.paused&&n.play?.().catch(()=>{})}}place(e){let t=this.height||this.root.offsetHeight;this.root.style.transform=`translate3d(0, ${e-t}px, 0)`,this.inner.style.transform=`translate3d(0, ${t-e}px, 0)`}dispose(){cancelAnimationFrame(this.raf);for(let e of this.videos)e.pause(),e.replaceChildren(),e.load();this.root.innerHTML=""}};var X_=[21,69,111],q_=.35,Rh=s=>{let e=parseInt(s.slice(1),16);return`rgb(${[e>>16,e>>8&255,e&255].map((n,i)=>Math.round(n+(X_[i]-n)*q_)).join(",")})`},Un={shade:Rh("#1F6E22"),base:Rh("#47B23B"),light:Rh("#B4F094"),width:.015,depth:9,sag:.07,run:.3,wave:{length:170,height:1.6,speed:1.1},step:12},co=class{constructor(e,{reducedMotion:t}){this.stage=e,this.reducedMotion=t,this.el=document.createElement("div"),this.el.className="cover-rov",this.el.setAttribute("aria-hidden","true"),this.el.innerHTML=`
      <svg class="cr-cable" preserveAspectRatio="none" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path class="crc-shade" stroke="${Un.shade}"/>
        <path class="crc-base" stroke="${Un.base}"/>
        <path class="crc-light" stroke="${Un.light}" opacity=".6"/>
      </svg>
      <canvas class="cr-rov"></canvas><div class="cr-foam"></div>`;let n=e.querySelector(".surface-scene");e.insertBefore(this.el,n?n.nextSibling:e.firstChild),this.canvas=this.el.querySelector("canvas"),this.ctx=this.canvas.getContext("2d"),this.cable=this.el.querySelector(".cr-cable"),this.paths={};for(let i of["shade","base","light"])this.paths[i]=this.cable.querySelector(`.crc-${i}`);this.foam=this.el.querySelector(".cr-foam"),this.tick=this.tick.bind(this),this.raf=0,this.last=0}setView(e){if(!e)return;if(!this.el){e.dispose();return}this.view=e;let t=this.stage.classList.contains("intro-hold"),n="behind";!t&&this.shown!==!1&&(n=this.reducedMotion?"fade":"emerge",n==="emerge"&&(e.rise=0,this.emergeAt=void 0)),this.el.classList.add("ready",`entry-${n}`),this.layout(this.stageW,this.stageH,this.mobile,this.water)}layout(e,t,n,i){this.stageW=e,this.stageH=t,this.mobile=n,this.water=i;let r=this.view;if(!e)return;let a=r?(1-r.cut)*r.ratio/(r.right-r.left):.52,o=n?Math.min(e*.46,220):Math.min(Math.max(e*.278,260),520);if(Number.isFinite(i)&&(o=Math.max(Math.min(o,(t-8-i)/a),n?120:200)),this.below=o*a,!r)return;let c=o/(r.right-r.left),l=c*r.ratio,h=n?e*.7:e*.75,u=Math.round(h-c*((r.left+r.right)/2)),d=Math.round(l*r.cut);this.geo={w:c,h:l,left:u,cut:d};let p=this.el.style;p.setProperty("--cr-cut",`${d}px`),p.left=`${u}px`,p.width=`${c.toFixed(1)}px`,p.height=`${l.toFixed(1)}px`;let g=r.pixelRatio();this.canvas.width=Math.round(c*g),this.canvas.height=Math.round(l*g),this.canvas.style.width=`${c.toFixed(1)}px`,this.canvas.style.height=`${l.toFixed(1)}px`;let x=this.foam.style;x.left=`${(c*r.left-12).toFixed(1)}px`,x.width=`${(c*(r.right-r.left)+24).toFixed(1)}px`,x.top=`${d-5}px`;let m=Math.ceil(e-u+30);this.cable.setAttribute("width",String(m)),this.cable.setAttribute("height",String(Math.ceil(l))),this.cable.setAttribute("viewBox",`0 0 ${m} ${Math.ceil(l)}`),this.cableEnd=m;let f=Math.max(3,c*Un.width);this.paths.shade.setAttribute("stroke-width",f.toFixed(1)),this.paths.base.setAttribute("stroke-width",(f*.72).toFixed(1)),this.paths.light.setAttribute("stroke-width",(f*.28).toFixed(1)),this.cableWidth=f,this.lastY=void 0,this.drawn=!1,this.start()}place(e,t){if(!this.geo)return;let n=t&&Number.isFinite(e);if(n!==this.shown&&(this.shown=n,this.el.classList.toggle("gone",!n),n?this.start():this.stop()),!n)return;let i=Math.round((e-this.geo.cut)*2)/2;i!==this.lastY&&(this.lastY=i,this.el.style.transform=`translate3d(0, ${i}px, 0)`)}start(){!this.raf&&this.view&&this.shown!==!1&&(this.raf=requestAnimationFrame(this.tick))}stop(){cancelAnimationFrame(this.raf),this.raf=0}tick(e){if(this.raf=0,this.reducedMotion&&this.drawn||(this.raf=requestAnimationFrame(this.tick),e-this.last<1e3/30-2))return;this.last=e;let t=this.view;if(t.rise<1){this.emergeAt??(this.emergeAt=e);let n=Math.min(1,(e-this.emergeAt)/2400);t.rise=1-(1-n)**3}t.render(this.ctx,e/1e3)&&(this.drawn=!0,this.drawCable(e/1e3))}drawCable(e){let{w:t,h:n,cut:i}=this.geo,r=this.view,{wave:a,step:o}=Un,c=(r.right-.03)*t,l=Math.max(r.tether.y*n,i+Un.depth),h=2*Math.PI/a.length,u=f=>i+Un.depth+a.height*Math.sin(h*f-a.speed*e),d=c+Un.run*t,p=u(d),g=[c,l,c+.08*t,l+Un.sag*n,d-.12*t,p+.02*n,d,p],x=[];for(let f=0;f<=12;f++){let y=f/12,b=(1-y)**3,v=3*y*(1-y)**2,I=3*y*y*(1-y),E=y**3;x.push([b*g[0]+v*g[2]+I*g[4]+E*g[6],b*g[1]+v*g[3]+I*g[5]+E*g[7]])}for(let f=d+o;f<this.cableEnd+o;f+=o)x.push([f,u(f)]);let m=f=>"M"+x.map(([y,b])=>`${y.toFixed(1)} ${(b+f).toFixed(1)}`).join("L");this.paths.shade.setAttribute("d",m(0)),this.paths.base.setAttribute("d",m(-this.cableWidth*.1)),this.paths.light.setAttribute("d",m(-this.cableWidth*.26))}dispose(){this.stop(),this.view?.dispose(),this.view=null,this.el?.remove(),this.el=null}};var lo={iso:[1,312],line:[347,350],text:[393,963]},Wp="data:image/webp;base64,UklGRlozAABXRUJQVlA4TE4zAAAvw4MwEP8nFkzmLx1C7/zP/wQkdJynMGjbRpDDH/Z29/cMImICfG5CbvNzc9Bxq+hIL3WFO6Lk2VvpMNUzF9jknCTzm3XxNmRPzrnM2xKqCE1Kc8sa2pEZMmoLSnOrvF3KPqxVzmVt3ZKPQcvXw/0SHarQ1tXjUm6TPOzRz96obXvuJNu2fc6ZXkmhQwpdek3oIqHYsAOCCNgwl4L0YqF7WdGIDVFEQEQFG72KgtI7CBpKaCEQAul1tu3Hcc6jnWdyZXj9iej/BPiitW1522zbDklmu8bYgTophw1h5qTMjAozlZmZmbkNOb4pzMyckTbMzODbDJKOBdnaz+Y8zqtn7ZWI/gdVZzdOTU2tQfoOTZXrtZPKoOdSJUeQ6sRU0WakOj5V6QMDO9cktU+mCo4JJe6BqeIPk/zYVNEaxN0uVec76V+UQwA01+gM5BbGKGnjgeREVbbNED1hV3UflN9c+VB8kLwsCLrr8/0McWc7eR0g2oJvCnRe8m8bHqXkLZgkLE/InWA6AM68d6wC5/z/xdB66Ix3f9qye/ffnCd37/7lm9cf6ZjmbOf8FIQUmeUFiE+zAgBlv3awBs9//o0Q2/uZd3ec80DlmRU/j7zxMqdCOwX9YJLQPAkFNawBcH4SLQFIrBaqN8bczbUIG2Pulvo46rR77TS0Pf5pp3oeJ5qk4F2zDIDMYVYBFLR0SVhlrw66C+ZeoMULMPcL2ky+UuGF3uWnn3KgDAVXzLJNymbrgP9WCRhU/fe7Fgcrgdg3jpfDlEWbXk1yGHSR1gsmucMtxdPOOrj4EQn/VP8V+GsQWm51wQ+uKYeJ83/u6XGURdKWm+UjyF1mIVzYTgDes1X3IUmDeJe1RY2+ANOv6BXjIOnSLpsk4KKk6w4L4eMxAopqVfvN16ATLO3pMljiqfrOgb6SWsMkYyD7eSvhLwXgol913wYN5lvZqIuwSv+yho6xWdI2kzj+lpYdZCV8jQA8WN13WoNT1pX8B6y0+J1Ih7gZLCWy0CQJFdLcHSzlPQk36lbzFauLhVWFz/TCYo+2djkCukhp5zGHbTPk/6TTLwt8f7DtwDUp5yMF4BMJd3h0cucq/bA6BL2U3WlVkX/Bgke6HWGPlBUwRwJUttDoYeJvlO4V4z4S0EmsqVunk/Q/v/kWK3vBogbcgBX7pzgC4iREVphkkpIJpiHqc1vseRFHq/muO1SNkznGCYteluAEgyUMgjmCryk5GKGPelcI/SLCP8Tui6NV7Rb5H1j3wXoO8IeEr03yONTeq5FmCy0SwYF6Vu9urKgOSxwAKz94ifmIE3KUmmSjgCtbZKHO1kIrZfA4l81jiKIHJDbOtzSe5QCvCY2AOZq7BDLuEimrrTFG6JAQvtnqf1D0g8DwK7D4z13mle8Fe4R+EtiozUoIzqIrAvybRrKqPyNtvtRPzWp59i9h9aVdzSv9BjgbiWTxlQ7U5rpAcTR9L5KXoC9YaK8Ufsvm0VjNCXn9UQnWMq+2PzQ+ELgf/Ku66jIcgluJeotwb30NhVaIyY+x+XuV1A3IO1gZfGYerQQZDr69AsN0CSgWeZbIfkrkWLi2u4SmaFtTiniLx+JnKRnE4lJRGZZnmfckcNXjqlHAVxapSzIEC0OJaK4Id9Llf1joU23//gn6b7D4LUpWyttTKfA4866uCI1VXP3B/z7p8r3IJ0REHYR+0LUAwg9oy40+iPhCLXvPdSiIviCuOSrH0lTjaBZADQ7bLoH2ujSBaG+GziFO1hL1C4R9afpoYADx+5pK9imcZ01or6BOibj1lQT/YN4dqBtHHPg9wbrMFSkMNngcvqIh9uMCiP+HNLrnwYosPUov2NMEBVkBaUHXK4t95tVFKzmGCMwhXa6IvEaGcX607eJ885rPt7/d/k8FZPbQSRmQV9n7jwpeZGkNnZWF73LjaBEoj/X1A19RsC6jIFhW08i+B3H3i6J+a4RWejGAeHCVKyps+7iCP8RNRqU5wayyWKJmgdAY7SMK/IdJl/0i5xxG1DOANrsFlNQhvXEnYEFq5bpltl0oL4nFHTWBa+vYB8d8U6ZfcYRR5fFE0afAjz6eEZigS0S5yBPk+yQqThDwEmmmtpDH2Tq6SOsgLgTa7xkYTmxg8mrd3A0rHcoBJTWMtvLlheqyFoI5fhxTEf5rvi/JdPQ/iLuq696WNkBcgm6uuYHk2/50oV7e9pVPK19oTDIIK+b7hjSpVS7yI3F2h4g223J/U101aHAGHg2uprtik/WDuPaaOScTf79SrfBU5UN/gGMGY8H/iC5PQPRBHtoLHzVX+dskroPGQMyvpssNl7VDXA/NVpHoHL0WV0KfglLGfoav2M701CBP5KqN6324x1Q3mpA1uHfD/PDquYq6ktJY3CC9CqOFgrO02lMJZQDMJKLQQr45xN6n7l6IvkHcnSF6madkXBRZBLX2IfzpqJbDQEn3yHtQr09JfKZWOZUQbQRFQUSPgL+DLmuEkvhoB1xiktLtzweSXD3uCdDZv3puiaQvDB8t4S6tUBkNBd5WZL/AVxyoSQOIXiHBITA32BxLSLoeoqMIxTU0c+crPGRTkLTY8IclJOkVWAk1BphPzcD/PGnykdDDIg0hZpoDfSzGCzFbs1M2lVbVSM5hZ29YCbnWCeSFPsuXH6rLJRHP0jTBz3G6XdVj2dnZ2Q/gIxbjmQ2dyXqdpP/5pfSXkspOH1fp0K1ePtx7hO+ITZOh0N7dTNUdRESeeRCvWQu1LEP4tVruJSmjHV9zGYkFAnvBP5L08M/QD3vtOlB6GSypay30OsTL1XE/S1luX3RcQDCbNElwmwCNtaBciJ9t1pLgg25vNVyujMgTFtZTxUpdvoEZX9Ej7jzEPdZC2T4kbsVoLSG5wMLosoJ7NUmAKW+Ga0Ef4TOh1kIz/gmkSmjCNrZCXmaAJi+ZA6P0iDwC8V+LqXfuH8AyCa9bWT95r5Ae9nST7NCDRuHiWGuh5/4BrFbYaVGuur7cO5U7aTIYJnU31yPyNOQNHllRW+w/DyezRbnr+6LXVLP8NNliFqzUg/r4YcUNmrP8AHWxf24LW1taG9XHSI/aZaa5rknUHshFtfTeDEI03v7fgw9bGu1XK4jQZAnM+7welO6D/KqwqNPWvxl+YWtetaM2PcJumagwQA+ajcvbyaJ+uq6NU9zQoo5Hoa22Vq9UaRDxDvkLj3iFXrtX+r0+6E3SpGkR5AXCaLEm5Q9YVHECqMW25tmncoW4n1UPyoTobZIfcRjiO03oC8yDhbUssXxuD263NrpNZZkm3SG8XQG9i9FYk0vL8Ok4WfSa7X8O3rM39ymFuzRZITZIRWQhnqEJPYt5vLDEfMu/AGbZG03H/zj0aFwmdN5PBU3H53VJVuCOsqhbhd1zeugDFncfnk56zIXw26T0DoyhmtBDfrwuUlbYYsvvGLIWO3+6uXQcttPDfk4sWQ0dxLt0oZ2YH5NFcXl2PyjkkL8Bt8GfoX9setzjFTplU/QkLo/Q5Q6F/FhZ9JLd54Sc+zdABvdE95AW9qMQHkGKMzCW60LzME8VFrPO6s+FCjtgdVHnQxdG61G7VKyhKtqAS6J16aVQ0koW9bJ6bhIiNs/q6KnQ+0iPLyB8nJS38kPcrwvlYM6PlUW/W/2oEA3Y7pp5uHrpUc8r1lxd2C2xy9o0l8CjhNUsrs77MMQzlheQy3Oe9BgB4Ss2dfSpGHrpYlspoShDFo2qztsZYqf1dEvh7xmJqEMKZ0exhBTRYKZVinASaRiZIt6AiU0RTVUgR4rE+lV6pQj2jAydmSLY265OvVPEQ/jiU/SubVfZVZPZev51Kgotq2TX6L5c5c4a3SVVPq3R3e+pvKdGNz+80qVco8vNK91Ww/tRpddreE+5glNqeDkteKSmN5uILgvU9N5PREPZseIXal2d/zsR/de5rL1a+aaNbGeqcfwjaw9+e8ueG0D5nj8XPFw7MkCbgMja9y/YsicbwF97Fk3sXDPM8b+ULTS2/fhP95wAeNeKL0a0To5xmRgYVWfYgj17cgCc2LNgTNvYUHvVDU3IcavaptfqKwVucHsKrqzsrkX/dVcLvOCvuH3xk0RFIcnCMbJCk/kbc0UlC4fJikrmb8wVlqxrfTW1X0+/WQH+olPrRoduk6x5J7tB82T+jqoe3HGtyAv+8pwLC2orCksWDpUVm8yfaMRjVMdbPdNnRRYkX1jVS9Hda25B9j8LG6toC+FtsjqDfyXXgxBeJOsB8K/g6gpd5yiImnvIBbnlKx5LrHoSmucGG2wC/00lQ37Jh2T3iXcaqkiC8GpZo8D/mRHv0BRUw/jfvwdKD93vkBY89C+oXd1PI/cA81X0Nq7FB1B67rm6lULYM+ehdkkPjUpbOcYGOlP94mh7AcqvtbZJ8euTDfU7E+26oDjSdDjiNivqM6gfG2R5AQ8WQf2a+jZdUBDtFNciUe0SuNYNDSsWyQjf44KOZR9qg3fM533aqMfzoePpBIurc8IDHYtf0wZDnQL3V0rz76jddGxFVa1/BjTdEyk0LBu6Hm2jC7pqR3GaOUHfQ9OC56zM8VI+dN3VUJeSxk6xvRJyP9Z5Q/rvKfdVzfz+Uw5tM1vx+b0BjUsG6bIzTDtP86jUt6QmZ6Ctd7rDskI/hcb5PTXhyXJuPxfmd98F80g/NZCiFhYJ/SsyFwA6Lq+KBUyGziWxPIErofcLdj0wSj/fpBJjRW2g9SSrCtsEvYdpwjdLyQobffH6myF7LeYbv0U56c17Ch07G+yi1lWxNK9WFyM4/PZBc890TU4LOGpGm1K9HrIo+0lo7npKk71Snh7nBrD6Dmu5ErALQFmnt2U+scDgixZVsDfc0PliXfLt96VXN1SM1IOnubTzeybckQWdvQ+TNQVvhfYlPfTgD2XkB5WCTdhrKeviPADwWzuZm9qWMo+8XPUaWgad/wonznEwYXEbPcpb40Dt8i+TH/gPdC4eShY1HyYsTtTD1xgnmeFyFAzbb7CUT3qAndFcZkWbV3NQMKcpqlyNy6HzXyHE2R2mLIrRgk9FQ9KON4ZL9/8VOpeOIot6DKbMCNGCl0XA9mbw1r5iEJFtKfsc5cyrN8pERd/A0KAOeVWugAxIvrn0sbtDG93/xhW+SxHEe1aS86eHG4aGhnZ98YgkLNKDx+oP9JE+CLK3Tb27Zuz1w+eUhR5CFhV6S1LZikfqhoaG9ph2RhJe1YP7SsCPdS4B5d0mwVLL2050AvuSVgiFe1/ALieqXOMh9Z/HEx3ks/aA9R4fF+sR70LI9CzsGEy+a/bfKcX9oB6FV2nnC+m65kbLD+ZKKJBS/HbHEPIZ1eLlkqqPEhvXRPRB1LWJaCObBt9D6pw2geS7zoMHpZR11eNoogTP+3UfGBYzvsRabrVs1fzZe2J+ZKnIDsxClSs2R0bGSH/it3XbaXAminijCiS4vk0g0f4HJGCfHjxdP3+kazrp+Rlkfl6fBBPeKQ4W3UeSu6I6JFlJXKmE8kUxJOh46KwEbNSDx0kA8EK7bGhckXEmT9ntrr3LDk/9uJitYinEXRuCSeICAH+FEK/tK4jnPkUyvyvHPEAP9Dcfd5AcVy7hWjeS2PUWUDKapDoOQvzGgyQzx4/RRY+SRjI+vBMKr/5+SyAr1mbz/0pVxzvhs2zJCWvIlbCA5E7G5VDibgqJCSR3oMJOmx43gs23TvKPEP/HRlLrl2MYWVZLr1h+PZL7jMI5mxZ8LlL2S0FElMZ3IuKrazl7672rJvmxUl+zich9rRXMh/gshyTH+/WIf6ZYTh2SPQBXNNDD+4b5/E8IzhM7XpskNx1E1vUVhLNjSbJ7NC6L1iMwQPZzRERj+J6c7AVwvtZ1BXmdHyuC79eIiDrKvjwpOXny5apPcI7Y5w7SMzhbqKgvSXe/D3mXHkA70/G5ZLEvQ7igCZlQe70KoZzmJD18CsQCPbj0KvmD+AiGXb+Xd6vbXSXgvE3+zcaPbNoytG56laeJS+hKBGl6D4RfJ4WerRD1NPnV33ScEyY0sEjIlUKV0AgITyCVByDC9OBx8jvz2bwGvVdLc3fp4QFvunhvnQUAMD+5yvM6RL2tSNdFQgVBKqhlAPbQBOPMx52FJriEjtkro9VCp0jpQ7iLJnyX+IZ8989jsmNzpHV9qAy8+ST+it8l5nZIladIaDdpe1hoFKmdDd+VluMDV0NMsA/tj5Q5FKKlNakyyhJ6SI17HRwr7Te0VXwA38nwhcXY3WghJBcmPVYE7oPSXMse7D72GF+6/TYDquo0gfC92gSWC9VSdCf8W9rLMwG+s+n31T7Ar4dILBP0g9BmqoxaQDQ/RA0Ngb9Iu2kV4A9cwukCF053D/dvthCSb3XrVwz+zcoZh66ZwjWs+Rurno7dyXU74DBzon5Vp7/QOdK2D0TXkOKIowiR0pLOgdIW+n1QvwjkNagaX3ix5sVId1d1lwoNqZTGCL1CitNKUba8rCJQeJn0FXzAe/0guyK5qwuCCxVzmwaGBr7kNsGHrQFga8htHsxMzgVKB/ynqjNa6F19XhNqoYo+hX2k0fMABYH6US7gFa6LrjC9ajpEi6hS+lLEVU8VTUdoKo0+BLzOLXyaNt3uL4foZLVrUW9mFZxPesoEyUsZd9OdXO5XY9u2jX2poqrzvtAgfdaK5AUpuw4OlzWFIrYApJogei/w9RHYRujnymmnyO1wZXfDfrJepKQzgO8SnqJJSddHiyD8str8u90AKuJ26tfkNwY9l3IBfz3d5hhQ1flZqJk++0Qy/JRlwImyFhB1QiXNfNzWh/oBzk+Vd6vQ1Mppv8hVu7JWcKSsd4huRMfSKicIvcOrxa1uA4sgfodax+1gH5yhX6/3mfKafwrgg76o+hwX8tfGdkrkpE1ZKpylgCYAfOsjUyOaDvg9eV6hxyunf0S2k/LL4TgF4WsAf1WZhCY4dSjtllQBiU3U2u4yeMwEa+pmAq4lsYVVsDMiV8k0v5LycDhPRdRJgIEmaOoD3E7cKKF7qgSfqkuBExQQ5YGyhqJjS3XoNrACMsPV5vb1MPV36Ye+YXeNaFUvG1W/I+b5XB3Br1RQf3TOBK7H0XLxnaoEE9UlwoVK3gS8LUxycKG6iu6PFEHmMVK7Fjf5Fv5OGgP9nmq/78Op3+Si2ogWCOAN/ShqH+Cx1hW+Efj7Xuzrn8949y9t6Kqy293uKYLUXZKQMyCUGg1pe0G3sudbXYbP/92+1+8jNZ1KQKCRftS7FNwIs7g2jjBHv9eV0HWA0UCvs9Fth/UO+UKbn1UV9+hcDrnLZRnPa56rV8W42GzoFr9Qa7OKzXNUXU2hWWroOcCL/fSjyQAb7dYyEt7kCKvVJQiNU0PfoC9tOuVGL3MBl8MP6PKqqu59nZA8R433g7gyrZ6LK4B2SdBa+AqEcG1oLUp3KGukWVI+4GEmSCkG3mRruQs+bOYGdF5dS83SkXeATpvbuwBg7n26DFDj6flQEWSPUgPPh40ua/RM20xU5XJgO30WoKwAZV2FRimizhXgSqR+NAjgfLClXA9fM3MZuhGkrIfQPYrofn9onNRp3BSwK9voEqwkt+u9hZB+tyJ4Xm97QZeK51tfQpXudThcn/eQM0rZM0L9VIXNB1higpg/AKZrtH+R9MSqmXCZmZNRSayy+UItVXnWA8zT6Ks7vcx7PXWhfAWlPTuWQn4nVcDsljl6VIyvk4Wq3YPwU30eRJiobIdQA1UUlwfKEvWja8pAeV19ppP6JMhJRr6M0E+V47KIk1RRs1KQH6HPzbADAIrjt4uVffHxdSlnFeyKd0FhA3XeBXFeLVLr5KOK1wne1CcBlvspqusRybYpo1cAbgZp84kv1+8AO6yE9sARRnaER1R1gugudfQ5wF9+2ni3Nhjz3ey41yE0OeKxh2qO9Eo4pOD3RKgkdfAsjM/U4NnW1yB6MuhGFSsFYrQ2tBehs6LXILqS1EWsB96ntNnqi6IPAOdgK3kPLjcysgChpaL3hOZpkHQIYKA2wLkpNHInhN5seQW4kjRewq8mWakDPP9te0GVM7XNRYieabnQW8Wi9fCQPpPgUjUBF4Qe0YB6ApQX60degKJyC+kQQL4OJtICOE9N7G2hFA3oTpSpEUBFEGv0GwD8Y8sUW2aSr7QAZra+oejVulcheq3pAnA740MQQ7QZBHGXkjcg3FQHGgdENaGZQFRz7VLEu8JNfBKiiZKvIVxPh7A1QFSDzcvk24+LvWKSwZp434pX1HUVREtqfo6qV2oRLIrVJQXvVRFYLJRvk3aIK6VQf1O5tBUG7jQxE29UEVchtJV0oOQCUTUymRz7P2L3mKSjJvCkxd9Q853IhQZfefj+l7LMCT1bIP70l9axNx9NgFgiL+YShB8laU4u6qefnpLbHnJFG/UXrcu9Fnr+a5NW+zZEPe3kLQ/pelfUoKnMkrgysUbm8DXUBZ4322RodKblh15wT6kzgZ2QemEs8ZfUJDuvH18X7HrRLilsDYSzHZrQMv2XHBNLOyHvb67otxgfBVgV3RxAKB8iK/YPCF8P0oNoi6TrzSadOD6j9jWIkcsUZenaAK+2zdLmSot3wB1YmTyRnZH+xPg6REqLYqDgIRtP5GkITPSXErsZ4otIl5Yl2qlDmdhnMB9qohQ83wts9ZeaWAiBp+1S6u2H+Euky81+QSib4KBnvJBxXoHfcXnFyRphfoIunoRPwb/WPZedcpgCboVLuMsLAO47eShDAdtl1LgJ8XybNvSGfpoq1nUcs+9BhZA/wR4LE0p9FbBKRus8iJ8lbegHScCbw8HNsUOBw3+rtIJwnTwvPKFLgz1805LmBRwzfKUCCj6JEIjeXA5D1xgez2YF3JjsL1BrmQsS55E+KWf1p52RSsMVmNd1BI7p2TBelyyUdijg0jMOgQbr3ZA4VqPLjFiiIPHnqJ9l7Sad+PXbtfxSZxU4qzyUIgPIW/5YPR91h68uB+fLHNSmQAKQ/kZPXzUeXF4ImX9HaUS9/dpprIbP71LY258j8IgM4M9JHfyMAnvOPw3OPdEWNcAlATg9q4OvmoN/LIHMP/w1oof9BryqAiujN0nKEe/dFfs1qlK0WAqbuWHFihU/nYfoNJsvWiAFgGvHF5MnT15xFrLvJJ3CV+kP33bxlRbFcFAzrxQARftWrFjxzUkXBE/WtSZaKgWAd+MnkyfP/O48JLs6kk6R2w14XAnWBByR84z4I/4bULUKzZMl/RubLzohSfVHpBXR/7VTk4BUGuuVJN1dx5qC8iWpHkNaUXqp/LvUYG3gr1K6SN8XudVbxaJ6t/TCFxzxxSbY59DtJf3u78TSL3ohs4UlUUsz/OKnGX0jv7ki/BS5VgZJ3xDnhAlyCis1urdAL6zwRV2LtDsaTbqFb9ZOkUfE1vhdL1xvaUl0f7F2vweSbikHxUeqwtcxG8XOKDnP7El3VWa7u0UGDzpdmdFzLq1c4zio+23NLjUn7aiPfhrgl0pR+/X6LciaaGihZidrkXZ0n3jKV4Vvgw8K7VIp6RQUFtS/vPL6OWglMNs/ozKjvi6NvKOIu2uFVlk1yQT0vX6aL5bCMnU6HkgWRY84tToaTiag5eK3KsPPQbtF1qk0fzW76MbzvSqv+M0APHP6V2q2jjnalN1n56OWxRr9EUGmqHuR90vJkEshm/XZHk6WRd10+j6YTHFFqfT31OHH8PVgnsJX/dwAytpvqawOtgBbHpJdmRE13qbJxZ4kHP2DLhWvkFQdyOvX6pAUek4u0ZQKPZzzSKYcqvebLvkvklQdXG9Kf1IDTH0YfK3QajXYOQ9XVts7GoVfq9zIf0aJDj/VIZljMnXwHu5MpnGtNV/SacGUfMSrwdl7ydqIpt/U4s8WZBaircKTdfhAZIxCl28MZg6prErCbzAHG6OSI3LsqlDkvdGfJAcsL1HlzXnRTlq4bFIow2k6auETTLbxBarKlwWR5VGNDWWqvFlDSLYed/hlt/Tqd53C2mZMWcKpygqvNssHjocfqPzI3vgXJbmDw0i6rdb7aopHhJN0EXeEHPrAfK55kolqpKpZX49kyyJbveVqcgaFkialkmic7IYenu6a1FFA18HpONq3DSqt0vmB7dsmPtbhWuVHRC1m/CPJ/euQCFJb/5k/PZJKvnswiBRqEnvVdFTnlGii0Ed+qZB09dUWJF8YESU8f1BW4ZL+gaRQBLKuKBEd4eK43X2SS4diUikbVdsWP63FeGdlBeSs21ruGdL1elWAiNq/semii8959pepiaRj/PgfT5QK5Bxc/mgk/Y9c86nvj+YJXNu1sC9Vts2mrT1dIZC1d/H9oVRpaqNyDuQ3ecWlwW4l46sx05yVlvHQ1sVVAzag57hPVv18IePHVZ+Nb096N3tyyqpVpzP2rFo2vkcN+p+70aMvr1qVkbFv1cop90RTpd3yuZmrVmVkbF+15KVekVS56tvFg8LGkzVY8BeQU3O8hGeNqhgdV1hl+Lemed7nQn638eoWq8CVFuOFPgszCsUj22X9O+8JPtzuPsmtaroSrGkvEPim3vVGFK1dtPwqA+fgbln/Dqs526VXPQHktXjVqehxNWsF/LkJK143IaNZXMtmkT8wwOAOBf8Kywx8RS8qE0Bhg2mKeuv0W9hWNqLVnAp4dgcVGLieTCj5NxiuxE/VK0sEBV0mqmmq0Zdpm9iIHe2dAPDWXQYoHtXmRnUw0ptO0ypdCLe7T/aqCNfn63qL2Iw3x4PdG+QyQPng7sdDRlTX4myd2U6NDokht9VrTnmXSRd/bvJSNmTxgwY/RsN3l09C1q+2xVWapdFOCSiMfVneJm0mubawKd6YowDKmi/lSAmdVn2LzPrT9XlfBgo7dJY2X5evU7awMReja84/sbL9IMiialykN5muzTApuN1d2nBJ58WunMRyJkp4mO9IxLd/DI/v/UGFrLJqXaTXn+3SpI0c/C6tq5x9AZNdQpsEbZWwjGtb4I8Q59tYvYurNFcTytPK21pKXhhRtwqtBuiFlkKJ4P3d9jMUTTIooU+fPsnVDqF9+vS5o9qgcZ8+d4Zohyu162nSV6+GMo6HERE1P6dTD82OCG3j2Rm+CqqeMiRxyblisJ6bh14IEgtNEx1eXyzwnTS5TdXGp7HDcVya9Fk889LS0tIe4eiTxrYVSTOM8BWVJvcthw7dfrhQCNZ1fd9ABY/vuJTrAXArfcv9UqLfS0tLS6uv/mgaK9A7LS0t7d1AjjFp0m8N0TyNrScj9sOjWSUASq4ff6e+lDTDtnzPpbFiLxzKcoEtTl9eRy+kN9aEhunkiZSwJ5oMa63SqIU2r29lsDGU72Nw5oSugLKeRkR+VAruzPF+IjEQdu0fHSQQVgq5N6nlgt2DkyD9Es91AFjIUdcJAGkCiWCPke+GkFvory5xkxvc29vJCR57FdwnnpQQ7wSAVuofgRUYBwClYRybIP39ELeCbSvWbAW4y5Y3lgDD6+FcG8AKOMbcBHf5XH+t8CHP1w3TFdAMpz4VJHY0mnyn5msTpUnmAKJZZQDwdzuOZn+C91pAtjL/NSZ0vAXhzTVVAdgRZ5qXYHy1BL+LzBUH3yMGw8zXC8K5fWTE/wnh9RFVCPuQfIiWPumQ5H1CkWMehH8PNQvG1s5TQF97tflVLCeceMPn6UJ5Onh/JbZWFtgdiX52u92v4c/g16E8yYD+MHRffnPmzA1OA1wOV4dMP5M48n3Ml0DfMOjFt50pq2u6miUGnsyvZs687mHgShSrcQOGrqxtO4rcBsivXWWwvQRDT8Vv245WeBlgsSSgoZpZMHQefH3mD2VeBqftZvG82qBAgWOhNm8LbQ8nfntzXT7VYbi/AYW+wsCTc+5M+k03tPvLZn0digx2NXUQEYUPzGfwp4zXkn1OucbgcpjY+mThRJUEl4+KWigs2fc7BoOTfbZX0cJgMVeChznogYuTRTvbVC0He7KFg4jsbY4x+NtfJOwy2Jz7Y21E1GCMAU7HWE7zZN8Ga5J9xykaA8P1dwQTUUjrbQbul2V9rOamwYxoIqKIpwz8d+uC+9Va5yT0CzQgvzm6DBZZHEDCzde6tWirzPVtXeLstMUL2bLWRfI8QpYX9A8AuF62kc+4AwwW2MSGke+IrxmMFVtKOs6G7+sQ7wsGzUkmpr+YU1ypYEcSnEm6ZzN/BZBx1DUGDwiEnAS7JY58Nr3AYKnl8Bp8TDKl9HQyFWP9yecEBq4OklzdVIwB+yb5HMxwfpwuuF9smC7kOPe+EdH0Cj1q8SW9RFIfPq1DaJ6i0w8Qv+2pC1r9GhvNkU+WZ/sEbBrxJmYxhbVUUOgVpjTEDCGlHItEfMigMc9GppC0NwI7kXzXKmeWCYwAeziSOEMuMEipGvwBAM7niTeVwbkgOTigYjNTHuaLvmG4uzYgtW6OyEiUN/RB91XoUEZ6TihSZz+jpN5rJPGtcn12hJxP4fjd+mqXMIeJfxCDNUqoHYN+ZugPAN65QW4ooZfBFxx+5cwe/Z0NHuSgU8w1vpAixlmfuDt7mKNVgofBriX+vQwGS8JIBVeZk8RZo4J5UaNnRsNCg8E+jgMFsT6oTZYG2bJCPhGgGq/WV0UjVUwluQ3ed2nyS91T4HnU+uaC7SEQcINx11ViL2RSzbCYuZRYGnxcguM8cz3I1ziw0wR+xqAx11CwU218tJJx1asC2I4yZXUEQm4zO2XdqqHoGk/QdSZXI9yv1skAXJMcRvd7AHzti+r86FWWLqnB39gZzEdEL95SRBdlVbyZSNKbvVeuw9rE38Bziiwvqog57ydA93gB4D4ltmvMWBOEFTFf0tbgKgk0lXHG+9rLOGvrjzL4iid5IVuH63smJ5AEezNYUQXwK2Y+JtEfGTQWW80gTd5iBt04HLMXLvzss+d0wj2uYfrNoWQcfAPsC77IMSlf1WE5zYsBZLYSIRp/WM17ci5/GkNK6y67oWxnnd/B9R/r6wn2YVItw17MPGeC8QDgTKT3g9xEQgcGb/nKZbaRfjrJuAbYfMnMZbaR8AWmIsj8B8DeLdTFYLrY04cZtJHWy8Mcq+tLrS7wjqnbkHz29RqUt/NF1GC/V80OKY2KYTjAJkLU7FCxV15UuZgrawwJ12goQEQzbnuU/BZyGlwZgdb3IlMUZoIHwN5lgt+ZfUSpvuBPEvzLGQQZDQU7xgpeZuB5NVRee7DjxWYx7gbmbzSIFqIs5hexEbVLmS12WXSEQXYLPwvBfBv5jCqC8RUeCkwpV/KhjB7XYVz+hhhR7L2PSaOxQk/E+5HwS0WFQ4QouP1vCtbX/ht8vcn6vmeuBOgXVWoQpl9YCTONiGYHd0qglw26Gl02aGEFgb8zQM6SWrKeNugo1o3xtjLfyZwk8S3MYQm2lYx3tLQOBvCcGWMZu5Ns5HsefJ8J4yAKnZKtYLSErrfh27O1thgRRQ1bU6QWWYvnwsIUfxJvthOA88NAESJq/Nxej5y1ib+Db7GjEjjEnLFpF7MN7EQSOrtENBO/DbYhEY0M+jMk1Cln5hnU8TKHSMbhJaLqqOZBA8B14OOeUt40IPEWXgBIMj4B7BcSPmMyJFDIBQD4RxoNLWMAFGybkmABx58h3g4VHPghiIcoePIxt6z2Yj2c4L42SAYRBfZ4d84+TGRQ9vf6l1uT1NQ8GO5tJUZEd0zbli32W71fwZOxpBuJBljSGeYAafLmQJ8vXAJ7LVJM/CYYdJNZT0RUt4KZeaZLQMBVJsPB9AM7XIq4BhT4SakBe3FyW7EfmQwJDTxMqvGpBq9IeIvJlkEvMXjHJovaH/IYsOuHxJiq4txjxG0/AO5P/LiIqNO0eJeEvL9IuB+EPwqXIv2di5tn9CDJtsQT4EwNkEBEtl5fXTnDtSv4GIw9fWZ915bE40/HW9ZSXYSvhZN+jd1Mf4b+GyxMFkALGPRi1jKuOIsgaryz2AeA3xqJbKjaXGHwlE60nymuLY3oPxlOHwBeCFeP/9ml6N14f+Jf4OXzfi1CZK/73C6+jPmtIx1CoyrEvFmtNHLYSP6cEvB6zteQQkR+4fToshNGm2LOgc1dNzIuwE4S7yvAtRCrOmKOy/XJBMvBRht0DwZ6SKhp8DERxbqZG3bLIHvMk+m+UPaJ43+aZAabFVBg3OflvnC1pTJRSPuH3v6tRErp9gndAkm0SwUEPcv9RVj/hh1T7hveqWZKUuNQkvlkMaR+W0cbhcPPQDR/eYAcn7Wbt0lJqRGVktKnTWI0Sfab6QRwqaFFnTIHTjSU8Ptw0XooxsmsJcOkIK+RQIeZk0T0BNhUkrJmuKgmbIuhG0oN4N0WzvVj1SbV4HWt7EsYDFRAREFdJx0xQult6saJD0xIW7n2kOHU1ms/n/NkaztJbFYGYe+iGhIUBz7nhOSc1GBzNVnigcTTA+wKdIxZAcNtfpazgTnvp8n2RT5XZTLIqyW2lBQ/BPbb943PBbmhhAUMWhB9wxSSnJlk5ojn9zLAF1xvMpDQ0sskGZ9gsFzCZ8xZORSRx5wKUsK2ez+TYe7+FzWtcRrGZRt9AVui9Yr5BQqzegeaJ2JiGSRvamozT8N0GHpGkOW8x9wMFrKFhIaGhjqEhpHvgF0MFmj3k4HocAl3eJjPKaCAOWBBRDSyhMEDPMMMOov1BgBvK+OpjDklYSdzWBJN8QLAK8qIonZ5mX0RFnAcPseH3uZAZrhOzbKh1HOqrVkez/VCevnaMLMMLoOh536b9YxmXJFC9XPz8/PzeymgMAN3gGb1PVLWS6DVwcv+o8HOsCbqabCFp73BRLE5jLtB5beeQbRYFrNalu0wcztMHTk2MnjCdDFH4fNNB0Ve5UDRs9r4zamAauf+oWZ45jjUFq1ONEOdDTB2PWkj60li8IrQPLDxKui/DOprNgNyMySMCjprb2Iqoi0h5FJOTk7O41z0HXOJh24wO4X8c5gKP40+UJlmCXcb3CeUAnasLEphsHqT0H9z2Do8FFXIpJmtUxaMvcuDiKjdTQ7gs5p6JK6D6OZ8MQAnx8TqVX/cZaivWNRNN9uzOTB2Pk966hZSxJSFC4TnMRkOJX0NOmq2nzl+N+etRcFvJWQF8eoNZgdZQnAuALzLN525ybWMyQ0U6Qv2LdJoYKUsvu8NYjQ78pkvhTYxrjhp9DVT9pfQ42DbcdEx5jO73Uz+o+DT+6Od2D4FPLjWxaYuaHgxRD+jxAyvBMD7YdtQXQLvWAKZtwqEAPzWPUwjR/JZ+Cx7iiyJ5jAYLPAwAHgfIA2S9KoP9hXinR3cKYGOMEVgx1mD/0XmbzvXbLEhDBbaBL5lnGE6Na00nMs/hzlKmm37GTQViChitpO85k5w8sR7mWdl+L2Wah6/I15fK+1k3JULnh0hqtpd90L0eRuR/0opgKfwwzAdguaXeiDzeFSdAxLgLXtfm7b7PPDpbGuzqFolTH4QV3AWkxNiOWsM4rkGBrmJhJGM8R3WQGsY3M+1gjnDZb/OuBrx3edl9pBOrj3B1Vz3gu2rmx4w2Mrnlw72UQU0Wk5kPnONr4BJI0qYtn96PTOEvZ0L33ODyKetQz4PcOudYBV9fnND1PkYGd59QwoA17lfnopS0v2j48WQmjuMiPz7XxMDUHFgdm11NSafcML3ldY2sijbtww2cK0E+xpZTdB1Zj1xp1ZaLKFuua/9ZBG1SpjDPME3me1cNJDBuVie0JtgO2pFHwd9j3AEHWVOh2mnHYz7bRvPWLDHg1SE3pZiW8VgIs8UsA8REdWdc3Hv/EE19Ip8JQu+S0c5iLfvTS7g5rstJUU/9asHwpmPkM+Yj11yDE8vnzqoTQ2hWp1HvrXhFmRvbU6GgS/nSADgPvDG3TEK4kd/WwrenQmkr3YUeJHBumAffovBHiDLaedmhvLRuGBegoCIq76etApaxGBlgK8NYJ/mC9rFYP8dvrreALuQ9LrsAjNz2Z0+AteBfZ30JxUDgPvVIB8Bs8A6W5MKSnHKoMBMpmiwr+QC5noIQ0TPHHdi97j2dR16BLX9FLxnEkiwRSYfgB33xdkFHPWSv6mAuPvXKOLtfFSecc7R5QvHGS9edcwFlfkTHeQ7avEtGYYHZt3VrKafSEh80pQz4Pd85U8WRgMLGRTdE0VEIV1Pgr3V2hxnl4rX5NgCAO76An2C3EUAzfLVWNqRpeKqItIZnOwSSkSRSWfB7ifRswyKUuP8iAKbzoXhiQApa5cKJoaiB4PA+JpEFNH7MtgdJICGMsCB7jWIKKbTYbDlqaSG1kuh4eUA4H6zoZ3IUfdZGI4mTvsqAN6SNb0cyiIXF4P7bRsJ17giAngLliT58u/1VbEXUkeQoO1JRRqfjiB+2weyAHi9nuPLpvRpwNTvM2FVpscL0fy2pLUJKMUA8J7eudPjhWF3UtXIIEVIZiNf8WBXk2BCpa0SbE6jPJImUxUlGsDrObgzxwPjlkLhNxjA6zl5yuOFYV44SRFOCknvVoI3fecpDwzPBYmgF9wM4PXsLPbCeCKpqiWHRjOA9/bO35xeGO4j/ti+m90A3Fkndrz5cCM50YMWHMwC/57WdpIY+KkQ6827evHixexCyN53B4nHzi6zgFP9gkm4wYRyWRp+XIv0HnDs2LEEzajrLQPeq81Imb2MmarTCMbdSoRyg3yNANpt9JyFUIODDHduGxKv9ZMB90fBpJ9reHmQd00kybD1yjHgLR1EymieHPtjTob7+1ABIop75ud8GLsv7V2/fP68aU+xz8ybt3zdvmwIb7uXZD9xU4LispkhJDX+7UKTnX7Wj6RGvHjQDJ5f+1BlGPnWba5bcwNJne0f5py/Rn8yN0OELqsIDpYww6DQbiUUOOEyV+niWiTTb/QJvt33krgORF1mcB1/guTrRtQgLZ+r6L1apEFsphSipqtKuU4/S3Ltj/50tgxa5u7oTAob7vTo5N7XgqSHL800jzc9lRT23J6jWcX+u6myDJ32x7lcAPkZeyYFk3jgSDaBi5JGsrV9+Q8fKTnM10h2IAl77vV6vd7usJGXjZByj9fr9bZRihzJPkQyQ0fK1oAoeMRvFwoBd+65/XNqkfT+q07cyIUn9+qxLzqRzLARI2XGIqKkb0/nuOC+dfaX+0jlSDZJSv2RbJQYUcC4nedzC1Fy68LuacEkcyTbiIvajjQUIkp4//jNUqAg+/Smh/xJoWPwbqdbkfvyCFLdP08f5wOkdthtryk82Y+S6icuu/Vxba9D/8oOS+gyb7O0zCV3xztIfcwMTXKfCSPVga2XVmjnWdI+mNQ7Gj26X49TI+vSv7kdDe8cOWPRup3nzxcw589vW73gxQHxdtK1ztw8daeejiEtY4auLtWoYNWQCNK27uMfnFBTsXtGkh/9yz/ytdNeFTnr7rWTxkO/PePW4dLmZwJJ98gRy3ZlFMrIOfrDyBr0/4EN1xS7pLhLTgwiE/ZbW1TukecsufpWPJm3/vB3N93OKzIsyNu24N5g+r/C8EbPbCwSKFv3bNMoMmlI3Rb3LdiXJ5b+07iO8TXIAkPC2AD6/0S/xK4PjxnLjni4ax2ywLAGSUn3PmzYP6l1PTv9ux8=";var Y_="mc-intro-visto",Xp="__mcIntroShown",Ch=["expandir","linea"],qp=1250,$_=qp+800,Z_=8e3,K_=3e3,jp="mc-intro-early",J_=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')}")`,Yp=["radial-gradient(ellipse 85% 55% at 50% -8%, rgba(86, 172, 222, .26), transparent 70%)","radial-gradient(ellipse 110% 95% at 50% 45%, transparent 55%, rgba(2, 8, 14, .5) 100%)","linear-gradient(172deg, #0D2940 0%, #071521 55%, #04111C 100%)"].join(", "),gr={color:"rgba(54, 124, 165, .28)",edge:"rgba(40, 105, 150, .1)",passMs:2600,swellMs:260,riseMs:450};function Ph(){document.getElementById("mc-intro-cover")?.remove();let s=document.getElementById(jp);s&&!s.dataset.adopted&&s.remove()}function Q_(s=Yp){return`<style>${tM(s)}</style><i class="mc-intro-glow"></i><div class="mc-intro-logo">`+["iso","line","text"].map(e=>`<img class="mc-intro-${e}" src="${Wp}" alt="">`).join("")+"</div>"}function $p(){try{return new URLSearchParams(window.location.search).get("mc-intro")}catch{return null}}function Zp(s,e){let t=$p();return t==="1"||Ch.includes(t)?!0:s.getAttribute("intro")==="off"||e||window.scrollY>40?!1:!window[Xp]}var mr=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,eM=()=>new Promise(s=>requestAnimationFrame(s)),ho=s=>new Promise(e=>setTimeout(e,s)),po=class{constructor({ready:e,warm:t,onOpen:n,background:i,exit:r}){window[Xp]=!0;try{sessionStorage.removeItem(Y_)}catch{}let a=$p();this.exit=Ch.includes(a)?a:Ch.includes(r)?r:"linea",this.onOpen=n,this.skipped=!1;let o=document.getElementById(jp);o&&!o.dataset.adopted?(o.dataset.adopted="1",this.el=o,this.t0=Number(window.__mcIntroT0)||performance.now()):(this.el=document.createElement("div"),this.el.setAttribute("aria-hidden","true"),this.el.className="mc-intro",this.el.innerHTML=Q_(i||Yp),document.body.appendChild(this.el),this.t0=performance.now()),Ph(),this.logo=this.el.querySelector(".mc-intro-logo"),this.glow=this.el.querySelector(".mc-intro-glow"),this.onSkip=()=>this.skip();for(let c of["click","wheel","touchstart","keydown"])window.addEventListener(c,this.onSkip,{passive:!0,capture:!0});this.done=this.run(e,t).catch(()=>{}).finally(()=>this.dispose())}async run(e,t){let n=()=>performance.now()-this.t0,i=Math.max(this.t0+Z_,performance.now()+K_),r=()=>Math.max(0,i-performance.now()),a=u=>ho(Math.max(0,u-n())),o=a($_),c=Promise.all([e,a(qp)]);await Promise.race([c,ho(r()),this.skipPromise()]);let l={cancelled:!1},h=this.skipped||!r()?Promise.resolve():t(l);await Promise.race([Promise.all([h,o]),ho(r()),this.skipPromise()]),l.cancelled=!0,await h,this.el.style.pointerEvents="none",this.exit==="linea"?await this.exitLine():await this.exitExpand()}open(){this.onOpen?.(),this.onOpen=null}async tween(e,t){let n=performance.now();for(;;){let i=Math.min(1,(performance.now()-n)/(this.skipped?Math.min(e,250):e));if(t(i),i>=1)return;await eM()}}riseGlow(e){let t=new DOMMatrixReadOnly(getComputedStyle(this.glow).transform),n=Number(getComputedStyle(this.glow).opacity);return this.glow.style.animation="none",this.tween(e,i=>{let r=mr(i),a=1-r;this.glow.style.transform=`translate(${(t.m41*a).toFixed(1)}px, ${(t.m42*a).toFixed(1)}px)`,this.glow.style.opacity=(n+(1-n)*r).toFixed(3)})}swellGlow(){let e=new DOMMatrixReadOnly(getComputedStyle(this.glow).transform);return this.glow.style.animation="none",this.tween(gr.swellMs,t=>{let n=mr(t);this.glow.style.transform=`translate(${e.m41.toFixed(1)}px, ${e.m42.toFixed(1)}px) scale(${(1+.1*n).toFixed(3)})`,this.glow.style.opacity=(.75+.25*n).toFixed(3)})}async exitExpand(){this.logo.classList.add("mc-intro-logo-off"),this.swellGlow(),await ho(this.skipped?0:120),await this.tween(950,e=>{let t=mr(e),n=window.innerWidth,i=window.innerHeight,r=n*1.1*t,a=i*1.1*t,o=Math.min(14*(1-t),r/2,a/2),c=(n-r)/2,l=(i-a)/2,h=`M${c+o} ${l}H${c+r-o}A${o} ${o} 0 0 1 ${c+r} ${l+o}V${l+a-o}A${o} ${o} 0 0 1 ${c+r-o} ${l+a}H${c+o}A${o} ${o} 0 0 1 ${c} ${l+a-o}V${l+o}A${o} ${o} 0 0 1 ${c+o} ${l}Z`;this.el.style.clipPath=`path(evenodd, "M0 0H${n}V${i}H0Z${t>0?h:""}")`,t>=.88&&this.open()})}fadeLogo(){this.logo.classList.contains("mc-intro-logo-off")||(this.logo.style.transition="opacity .5s ease-in, transform .6s ease-in",this.logo.classList.add("mc-intro-logo-off"))}async exitLine(){let e=this.logo.getBoundingClientRect().width*(lo.iso[1]-lo.iso[0])/964,t=this.riseGlow(gr.riseMs);this.fadeLogo(),await t,this.el.insertAdjacentHTML("beforeend",'<i class="mc-intro-ray"></i><i class="mc-intro-ray"></i>');let n=[...this.el.querySelectorAll(".mc-intro-ray")],i=Math.min(1,e/window.innerWidth);for(let c of n)c.style.transform=`scaleX(${i.toFixed(4)})`;let r=Number(getComputedStyle(this.glow).opacity),a=.12,o=.3;await this.tween(1e3,c=>{let l=window.innerWidth,h=window.innerHeight,u=mr(Math.min(1,c/a)),d=1-(1-Math.min(1,c/.55))**3,p=mr(Math.max(0,(c-o)/(1-o))),g=i+(1-i)*d,x=h/2*1.02*p;n[0].style.transform=`translateY(${(-x).toFixed(1)}px) scaleX(${g.toFixed(4)})`,n[1].style.transform=`translateY(${x.toFixed(1)}px) scaleX(${g.toFixed(4)})`;for(let m of n)m.style.opacity=(u*(1-p*p)).toFixed(3);this.glow.style.opacity=(r*(1-p)).toFixed(3),p>0&&(this.el.style.clipPath=`path(evenodd, "M0 0H${l}V${h}H0ZM0 ${h/2-x}H${l}V${h/2+x}H0Z")`),p>=.82&&this.open()})}skipPromise(){return this.skipWait||(this.skipWait=new Promise(e=>{this.resolveSkip=e}))}skip(){this.skipped||(this.skipped=!0,this.el.classList.add("mc-intro-fast"),this.resolveSkip?.())}dispose(){this.open();for(let e of["click","wheel","touchstart","keydown"])window.removeEventListener(e,this.onSkip,{capture:!0});this.el.remove()}};function tM(s){let e=h=>`${(h/964*100).toFixed(2)}%`,t=h=>{let[u,d]=lo[h];return[e(Math.max(0,963-d-2)),e(Math.max(0,u-2))]},[n,i]=t("iso"),[r,a]=t("line"),[o,c]=t("text"),l="cubic-bezier(.22, 1, .36, 1)";return`
.mc-intro { position: fixed; inset: 0; z-index: 2147483646; display: grid; place-items: center;
  background: ${s}; cursor: pointer; }
.mc-intro::after { content: ''; position: absolute; inset: 0; z-index: 2; background: ${J_}; opacity: .05;
  pointer-events: none; }
/* Halo del fondo: 90vw \xD7 75vh, puesto con su centro en el centro de la pantalla (ah\xED termina, riseGlow); el
   recorrido lo corre de (10 %, centro + 7vh) hacia (92 %, centro + 7vh): detr\xE1s de la mitad de abajo del
   logo. Pasa en loop mientras la portada carga; la salida lo toma en movimiento y lo devuelve al centro
   en un solo gesto. */
.mc-intro-glow { position: absolute; width: 90vw; height: 75vh; left: 5vw; top: 12.5vh; opacity: 0;
  background: radial-gradient(closest-side, ${gr.color}, ${gr.edge} 60%, transparent); will-change: transform, opacity;
  animation: mc-intro-pass ${gr.passMs}ms cubic-bezier(.35, 0, .45, 1) infinite both; }
@keyframes mc-intro-pass {
  0% { transform: translate(-40vw, 7vh); opacity: 0; }
  30% { opacity: .85; }
  45%, 70% { opacity: 1; }
  100% { transform: translate(42vw, 7vh); opacity: 0; } }
.mc-intro-logo { position: relative; z-index: 1; width: min(60vw, 480px); aspect-ratio: ${964} / ${195};
  transition: opacity .45s ease, transform .6s ${l}; }
.mc-intro-logo img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.mc-intro-iso { clip-path: inset(0 ${n} 0 ${i}); animation: mc-intro-rise .75s ${l} .1s both; }
.mc-intro-line { clip-path: inset(0 ${r} 0 ${a}); animation: mc-intro-grow .4s ${l} .4s both; }
.mc-intro-text { clip-path: inset(0 ${o} 0 ${c}); animation: mc-intro-wipe .75s ${l} .5s both; }
@keyframes mc-intro-rise {
  from { clip-path: inset(100% ${n} 0 ${i}); transform: translateY(6%); }
  to { clip-path: inset(0 ${n} 0 ${i}); transform: none; } }
@keyframes mc-intro-grow {
  from { clip-path: inset(50% ${r} 50% ${a}); }
  to { clip-path: inset(0 ${r} 0 ${a}); } }
@keyframes mc-intro-wipe {
  from { clip-path: inset(0 100% 0 ${c}); transform: translateX(-1.5%); opacity: .4; }
  to { clip-path: inset(0 ${o} 0 ${c}); transform: none; opacity: 1; } }
.mc-intro-ray { position: absolute; z-index: 1; left: 0; right: 0; top: calc(50% - .75px); height: 1.5px;
  transform: scaleX(0); opacity: 0;
  background: linear-gradient(90deg, transparent, #56ACDE 12%, #A9DCF5 50%, #56ACDE 88%, transparent);
  box-shadow: 0 0 9px 1px rgba(86, 172, 222, .3); } /* halo ~35 % menor: precisi\xF3n, no l\xE1ser */

.mc-intro-logo-off { opacity: 0; transform: scale(.96); }
.mc-intro-fast .mc-intro-logo { transition-duration: .2s; }
.mc-intro-fast .mc-intro-logo img { animation-duration: 1ms; animation-delay: 0s; }
`}var Kp={"sin-velo":".waterline { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }","sin-mezcla":".ss-shadows { display: none !important; }","sin-olas":".waterline, .waterline::before, .surface-scene { animation: none !important; }","sin-agua":".water-fx { display: none !important; }","sin-3d":".viewer { display: none !important; }"};function Jp(){try{let s=new URLSearchParams(window.location.search).get("mc-prueba");return s===null?null:s.split(",").map(e=>e.trim()).filter(Boolean)}catch{return null}}var fo=class{constructor(e,t){let n=t.map(r=>Kp[r]).filter(Boolean).join(`
`);if(n){let r=document.createElement("style");r.textContent=n,e.appendChild(r)}let i=t.filter(r=>Kp[r]||r==="sin-rov-portada").join(", ")||"normal";this.box=document.createElement("div"),this.box.setAttribute("aria-hidden","true"),this.box.style.cssText="position:fixed;left:12px;bottom:12px;z-index:2147483647;padding:10px 12px;border-radius:8px;background:rgba(0,0,0,.78);color:#fff;font:12px/1.5 monospace;pointer-events:auto;cursor:pointer;white-space:pre",this.box.title="Clic para reiniciar la medici\xF3n",document.body.appendChild(this.box),this.label=i,this.reset(),this.box.addEventListener("click",()=>this.reset()),this.lastScroll=-1,this.onScroll=()=>{this.lastScroll=performance.now()},window.addEventListener("scroll",this.onScroll,{passive:!0,capture:!0}),this.prev=0,this.tick=r=>{if(this.prev){let a=r-this.prev;this.second.push(a),r-this.lastScroll<150&&(this.scrollFrames.push(a),a>50&&this.long++)}this.prev=r,r-this.shown>500&&this.render(r),this.raf=requestAnimationFrame(this.tick)},this.raf=requestAnimationFrame(this.tick)}reset(){this.second=[],this.scrollFrames=[],this.long=0,this.shown=0}render(e){this.shown=e;let t=a=>a.length?1e3/(a.reduce((o,c)=>o+c,0)/a.length):0,n=this.second.slice(-60);this.second=n;let i=[...this.scrollFrames].sort((a,o)=>a-o),r=i.length?i[Math.min(i.length-1,Math.floor(i.length*.95))]:0;this.box.textContent=`Prueba: ${this.label}
FPS ahora:            ${t(n).toFixed(0)}
FPS con scroll:       ${t(i).toFixed(0)}  (${i.length} cuadros)
Cuadro lento (95 %):  ${r.toFixed(0)} ms
Tirones (> 50 ms):    ${this.long}`}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("scroll",this.onScroll,{capture:!0}),this.box.remove()}};var nM=.08,iM=14,Qp=2,ef=.55,tf=8,nf=28,sM=1200,rM=.97,As=s=>`${parseFloat(s)||0}px`,mo={"label-font":["--mc-label-font",s=>`'${s.replace(/['";]/g,"")}', 'Inter', Arial, sans-serif`],"label-size":["--mc-label-size"],"label-weight":["--mc-label-weight"],"label-color":["--mc-label-color"],"label-spacing":["--mc-label-spacing"],"label-x":["--mc-label-x"],"specs-col-x":["--mc-col-x",As],"specs-col-y":["--mc-col-y",As],"specs-row-x":["--mc-row-x",As],"specs-row-y":["--mc-row-y",As],"carousel-x":["--mc-car-x",As],"carousel-y":["--mc-car-y",As],"label-y":["--mc-label-y"],"gauge-left":["--mc-gauge-left"],"gauge-top":["--mc-gauge-top"],"gauge-top-mobile":["--mc-gauge-top-mobile"],"gauge-top-tablet":["--mc-gauge-top-tablet"],"end-color":["--mc-end-color"],"numbers-color":["--mc-numbers-color"],"lines-color":["--mc-lines-color"],"needle-color":["--mc-needle-color"],"icon-color":["--mc-icon-color"],"icon-accent":["--mc-icon-accent"],"icon-opacity":["--mc-icon-opacity"],"title-size":["--mc-title-size"],"title-size-mobile":["--mc-title-size-mobile"],"sub-size":["--mc-sub-size"],"sub-width":["--mc-sub-max"],"sub-color":["--mc-sub-color"],"mouse-size":["--mc-mouse-size"],"arrows-size":["--mc-arrows-size"],"scroll-size":["--mc-scroll-size"]},aM=`
  <svg viewBox="0 0 66 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <g class="arrow-l"><path d="M10 24h-7M7 20l-4 4 4 4"/></g>
    <g class="mouse"><rect x="24" y="9" width="18" height="30" rx="9"/><path d="M33 9v9M24 18h18" opacity=".5"/><path class="mouse-wheel" d="M33 13v2.5" stroke-width="2.2"/></g>
    <g class="arrow-r"><path d="M56 24h7M59 20l4 4-4 4"/></g>
  </svg>`,pf=`
  <svg viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="2" width="18" height="30" rx="9"/>
    <path class="scroll-wheel" d="M12 8v5" stroke-width="2.2"/>
    <path class="scroll-chevron" d="M8 35l4 3 4-3"/>
  </svg>`,yo='<svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6l8 8 8-8"/></svg>',oM="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap";function cM(){if(document.querySelector("link[data-mc-fonts]"))return;let s=document.createElement("link");s.rel="stylesheet",s.href=oM,s.dataset.mcFonts="",document.head.appendChild(s)}function Ih(s){return{eyebrow:s("eyebrow"),heading:s("heading"),subheading:s("subheading"),description:s("description"),cta:s("cta-text"),href:s("cta-href"),cta2:s("cta2-text"),href2:s("cta2-href")}}var Ts=s=>String(s??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function sf(s){let e=Ts,t=String(s??"").trim(),n="",i=t,r=t.indexOf("|");if(r>=0)n=t.slice(0,r).trim(),i=t.slice(r+1).replace(/\|/g," ").trim();else{let a=t.split(/\s+/),o=1/0;for(let c=1;c<a.length;c++){let l=a.slice(0,c).join(" "),h=a.slice(c).join(" ");Math.abs(l.length-h.length)<o&&(o=Math.abs(l.length-h.length),n=l,i=h)}}return`${n?`<span class="tl tl-a"><span>${e(n)}</span></span> `:""}<span class="tl tl-b"><span>${e(i)}</span></span>`}function lM(s){return String(s??"").trim().split(/(?<=\.)\s+/).filter(Boolean).map(t=>`<span class="sub-s">${Ts(t)}</span>`).join(" ")}function ff(s){return s!==null?Ts(s):'<span class="hint-desk">Despl\xE1zate para descender</span><span class="hint-touch">Desliza para descender</span>'}function Lh(s,e="h1"){let t=Ts,n=s.cover==="cinematic"?`<div class="cover-title"><${e}>${sf(s.heading)}</${e}><div class="waterline" aria-hidden="true"><div class="wl-title"><div class="wl-sway">${sf(s.heading)}</div></div></div></div>`:`<${e}>${t(s.heading)}</${e}>`;return s.minimal?`
          ${n}
          ${s.minimal==="title-sub"&&s.subheading?`<div class="sub">${lM(s.subheading)}</div>`:""}
          ${s.dive?`<a class="cover-mouse" href="#descenso" data-go-stop="next" aria-label="${t(s.diveText||"Descender")}"><span class="scroll-mouse">${pf}</span><span class="chevrons">${yo}${yo}</span>${s.diveText!==""?`<span class="mouse-text">${ff(s.diveText)}</span>`:""}</a>`:""}
        `:`
          ${s.eyebrow?`<div class="eyebrow">${t(s.eyebrow)}</div>`:""}
          ${n}
          ${s.subheading?`<div class="sub${s.subheading.length>48?" sub-long":""}">${t(s.subheading)}</div>`:""}
          ${s.description?`<p class="description">${t(s.description)}</p>`:""}
          ${s.map||""}
          ${s.hint?`<p class="cover-hint">${t(s.hint)}</p>`:""}
          ${wM(s.specs,s.specsOptions)}
          ${s.scrollCta?`
          <div class="cover-scroll">
            <a class="cover-dive" href="#descenso" data-go-stop="next"><span class="dive-desk">Desliza para descender</span><span class="dive-mob">Desliza hacia arriba para descender</span>${MM}</a>
            ${s.cta2?`<a class="cover-list" href="${t(s.href2||"#")}">${t(s.cta2)}</a>`:""}
          </div>`:`
          <div class="actions">
            ${s.cta?`<a class="btn primary" href="${t(s.href||"#")}"${s.href==="#descenso"?' data-go-stop="next"':""}>${t(s.cta)}</a>`:""}
            ${s.cta2?`<a class="btn" href="${t(s.href2||"#")}">${t(s.cta2)}</a>`:""}
          </div>
          ${s.link?`<a class="more-link" href="${t(s.linkHref||"#")}">${t(s.link)}</a>`:""}`}
        `}var hM=.15,go=8,rf=["specs-margin-top","specs-margin-right","specs-margin-bottom","specs-margin-left","specs-margin-gauge"],uM=40,af=64,dM=28,pM=14,fM=72,mM=72,of=64,cf=70,gM=1.6,Dh=60,xo=28,xM=20,lf=40,vM=260,yM=.6,bM=.42,_M=.6;function hf(s){if(s==="soft")return .6;if(s==="strong")return 1.2;let e=parseFloat(s);return Number.isFinite(e)?e:0}var MM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';function uf(s){if(s.unit!==void 0||s.sub)return s;let e=String(s.value).trim(),t=e,n="",i=/^(.+?)\s*\(([^)]+)\)$/.exec(t);i&&(t=i[1]);let r=/^([\d.,]+)\s*[×x]\s*([\d.,]+)\s*[×x]\s*([\d.,]+)\s*(\S+)$/.exec(t);if(r){let l=r[4].toLowerCase()==="mm",h=u=>l?String(Math.round(parseFloat(u.replace(",","."))/10*10)/10).replace(".",","):u;return{label:s.label,raw:e,value:`${h(r[1])} \xD7 ${h(r[2])} \xD7 ${h(r[3])}`,unit:l?"cm":r[4],sub:n}}let a=/^(\d+)\s*[×x]\s*(LED)\s+de\s+(.+)$/i.exec(t);if(a)return{label:s.label,raw:e,value:a[1],unit:a[2],sub:n};let o=/^([\d.,]+)\s*([^\d\s(]+)\s+(\D.*)$/.exec(t);if(o)return{label:s.label,raw:e,value:o[1],unit:o[2],sub:n};let c=/^([\d.,]+)\s*([^\d\s(]+)$/.exec(t);return c?{label:s.label,raw:e,value:c[1],unit:c[2],sub:n}:{label:s.label,raw:e,value:t,unit:"",sub:n}}function wM(s,e){if(!s||!e||!s.main?.length)return"";let t=Ts,n=[...s.main.map(uf),...(s.more||[]).map(uf)],i=Math.min(n.length,Math.max(1,e.count||3)),r=n.slice(0,i),a=n.slice(i),o=(g,x)=>`<div class="${x>=2?"i2":""}${String(g.value).length>7?" long":""}" style="--i:${x}"><dt>${t(g.label)}</dt><dd><b>${t(g.value)}</b>${g.unit?` <span>${t(g.unit)}</span>`:""}${g.sub?`<em class="sub">${t(g.sub)}</em>`:""}</dd></div>`,c=g=>`<div><dt>${t(g.label)}</dt><dd>${t(g.raw||`${g.value} ${g.unit||""}`.trim())}</dd></div>`,l=e.more&&a.length>0,h=r.slice(2).map(g=>c(g).replace("<div>",'<div class="mob-only">')).join(""),u=l||e.more&&r.length>2?`<button type="button" class="specs-toggle" aria-expanded="false">+ M\xE1s especificaciones</button>
          <dl class="specs-more" hidden>${h}${a.map(c).join("")}</dl>`:"",d=`specs${u?" has-more":""}`,p;if(e.position==="l"){let g=Math.ceil(r.length/2);p=`<dl class="${d} specs-v">${r.slice(0,g).map(o).join("")}</dl><dl class="${d} specs-h">${r.slice(g).map((m,f)=>o(m,f+g)).join("")}</dl>`;let x=!u&&r.length>g?'<p class="specs-swipe" aria-hidden="true">Desliza <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 5h11M8 1l4 4-4 4"/></svg></p>':"";return`<div class="specs-wrap" role="group" aria-label="Datos clave"><p class="specs-title">Datos clave</p>${p}${u}</div>${x}`}else p=`<dl class="${d}">${r.map(o).join("")}</dl>`;return`<div class="specs-wrap"><p class="specs-title">Datos clave</p>${p}${u}</div>`}var vo={eyebrow:".eyebrow",heading:"h1",subheading:".sub",description:".description"},df=["surface","surface-style","surface-layout","surface-hint","surface-cta","surface-wave","surface-align","surface-copy","surface-hint-position","gauge-reveal","link-text","link-href","model-specs","specs-style","specs-position","specs-count","specs-rules","specs-detail","specs-text","specs-backdrop","specs-label","layout","layout-first","model-stops","model-depths","model-names","model-texts","carousel-blur","carousel-style","carousel-mode","carousel-size","carousel-spacing","carousel-side-scale","carousel-angle","carousel-peek","carousel-speed","carousel-autoplay","carousel-place","carousel-controls","carousel-pager","carousel-label","carousel-center","carousel-start"],Nh=class extends HTMLElement{getAttribute(e){let t=super.getAttribute(e);if(t!==null||e==="preset")return t;let n=Eh[super.getAttribute("preset")];return n&&Object.hasOwn(n,e)?n[e]:null}hasAttribute(e){return this.getAttribute(e)!==null}static get observedAttributes(){return["model-src","depth-label","bg-position-y","rays-intensity","rays-speed","rim-light","light-style","safe-top","rov-size","rov-size-cap","specs-overlap","rov-align-y",...rf,"rov-scale","rov-x","rov-y","specs-gap","specs-row-gap",...Object.keys(vo),...df,...Object.keys(mo)]}attributeChangedCallback(e,t,n){if(e==="model-src"){let a=(n||"").split(",").map(o=>o.trim()).filter(Boolean);this.viewer&&!this.urls?.length&&a.length?(this.urls=a,this.setupSequence(),this.loadModels(a)):this.viewer&&this.urls?.length&&a.join()!==this.urls.join()&&console.warn("[mc-rov-descent] model-src cambi\xF3 despu\xE9s de cargar los modelos: se mantiene el anterior");return}if(df.includes(e)){this.viewer&&!this.sequenceQueued&&(this.sequenceQueued=!0,queueMicrotask(()=>this.setupSequence()));return}if(vo[e]){if(this.textBlocks){this.viewer&&!this.sequenceQueued&&(this.sequenceQueued=!0,queueMicrotask(()=>this.setupSequence()));return}let a=this.shadowRoot?.querySelector(vo[e]);a&&(a.textContent=n||"");return}if(e==="depth-label"){let a=this.shadowRoot?.querySelector(".gauge-title");a&&(a.textContent=n||"PROFUNDIDAD");return}if(e==="light-style"){this.viewer?.setLightStyle(n);return}if(e==="rim-light"){this.viewer?.setRim(hf(n));return}if(e==="rov-scale"){this.viewer?.setRealScale(["real","mixed"].includes(n)?n:null),this.viewer&&this.measureCopy();return}if(e==="safe-top"||e==="rov-size"||e==="rov-size-cap"||e==="specs-overlap"||e==="rov-align-y"||rf.includes(e)||e==="rov-x"||e==="rov-y"||e==="specs-gap"||e==="specs-row-gap"){this.viewer&&this.measureCopy();return}if(e==="rays-intensity"||e==="rays-speed"){this.water?.setRays(parseFloat(this.getAttribute("rays-intensity")),parseFloat(this.getAttribute("rays-speed")));return}if(e==="bg-position-y"){let a=Math.min(100,Math.max(0,parseFloat(n)||0));this.style.setProperty("--mc-bg-y",`${a}%`),this.water?.setAnchor(a/100);return}let[i,r=a=>a]=mo[e];n?this.style.setProperty(i,r(n)):this.style.removeProperty(i),/^specs-(col|row)-[xy]$/.test(e)&&this.viewer&&this.measureCopy()}connectedCallback(){if(this.shadowRoot)return;cM();let e=Eh[super.getAttribute("preset")]||{};for(let[h,u]of Object.entries(e))if(mo[h]&&super.getAttribute(h)===null){let[d,p=g=>g]=mo[h];this.style.setProperty(d,p(u))}let t=this.attachShadow({mode:"open"}),n=h=>this.getAttribute(h)||"",i=Number(n("max-depth"))||600,r=h=>h.replace(/[&<>"]/g,u=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[u]);t.innerHTML=`
      <style>${Up}</style>
      <div class="stage" part="stage" ${n("background-src")?`style="--bg-image:url('${r(n("background-src"))}')"`:""}>
        <div class="water" aria-hidden="true">
          <div class="bg"></div>
          <canvas class="water-fx"></canvas>
        </div>
        ${n("surface-media")?'<div class="surface-scene" aria-hidden="true"></div>':""}
        <div class="viewer"><canvas role="img" aria-label="Modelo 3D del ROV. Arrastra para girarlo; al soltar vuelve a su posici\xF3n."></canvas></div>
        <div class="fallback" ${n("fallback-src")?`style="background-image:url('${r(n("fallback-src"))}')"`:""} role="img" aria-label="Foto del ROV"></div>
        <div class="status">Cargando modelo 3D\u2026</div>
        <div class="hint" aria-hidden="true">${aM}</div>
        <div class="gauge" aria-hidden="true">
          <div class="gauge-title">${r(n("depth-label")||"PROFUNDIDAD")}</div>
          <div class="wheel"></div>
          <div class="needle"><span class="bar"></span><span class="needle-label">0 m</span></div>
        </div>
        ${n("heading")||n("model-texts")?`<div class="copy">${n("model-texts")?"":Lh(Ih(n))}</div>`:""}
        <div class="end-fade" aria-hidden="true"></div>
        <div class="scroll-hint" aria-hidden="true"><div class="scroll-mouse">${pf}</div><div class="chevrons">${yo}${yo}</div><div class="scroll-text"></div></div>
      </div>`;let a=Jp();a&&(this.probe=new fo(t,a));let o=h=>t.querySelector(h);this.els={stage:o(".stage"),viewer:o(".viewer"),canvas:o(".viewer canvas"),status:o(".status"),hint:o(".hint"),scrollHint:o(".scroll-hint"),copy:o(".copy")},this.meters=0,this.maxDepth=i,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;let c=o(".surface-scene");c&&n("surface-style")==="cinematic"&&(this.scene=new oo(c,{base:n("surface-media"),reducedMotion:this.reducedMotion}),this.els.stage.classList.add("has-scene"),!["","false"].includes(n("surface-rov"))&&!a?.includes("sin-rov-portada")&&(this.coverRov=new co(this.els.stage,{reducedMotion:this.reducedMotion}))),this.gauge=new Ka(o(".wheel"),o(".needle-label"),i),this.water=new to(o(".water-fx"),{src:n("background-src"),reducedMotion:this.reducedMotion,onReady:()=>this.els.stage.classList.add("gl-water"),onLost:()=>this.els.stage.classList.remove("gl-water")}),this.water.setAnchor(Math.min(100,Math.max(0,parseFloat(n("bg-position-y"))||0))/100),this.water.setRays(parseFloat(n("rays-intensity")),parseFloat(n("rays-speed")));try{this.viewer=new Za(this.els.canvas,{reducedMotion:this.reducedMotion})}catch(h){this.fail("WebGL no disponible",h);return}this.viewer.setRim(hf(n("rim-light"))),this.viewer.setLightStyle(n("light-style")),this.viewer.setRealScale(["real","mixed"].includes(n("rov-scale"))?n("rov-scale"):null),this.bindSize(),this.bindPointer();let l=n("model-src").split(",").map(h=>h.trim()).filter(Boolean);this.urls=l,this.setupSequence(),this.scroll=new Ja(this,h=>this.setTarget(h)),this.stableViewport=new Qa(t),this.modelsReady||(this.modelsReady=new Promise(h=>{this.resolveModels=h})),this.loadModels(l),Zp(this,this.reducedMotion)?(this.els.stage.classList.add("intro-hold","intro-fade"),this.intro=new po({onOpen:()=>this.els?.stage.classList.remove("intro-hold"),ready:Promise.all([this.modelsReady,this.scene?.ready()]),warm:h=>this.warmDescent(h),background:this.getAttribute("intro-bg"),exit:this.getAttribute("intro-exit")})):Ph()}async warmDescent(e={}){if(!this.sequence||!this.viewer)return;let t=this.shown??0,n=28,i=()=>new Promise(r=>requestAnimationFrame(r));for(let r=1;r<=n&&this.viewer&&!e.cancelled;r++)this.setProgress(r/n),await i(),await i();this.viewer&&this.setProgress(t)}loadModels(e){e.length&&this.loadModel(e[0],0).then(async()=>{this.els&&(this.els.status.textContent=""),this.coverRov&&this.coverRov.setView(await this.viewer.coverView(e[0]));for(let t=1;t<e.length&&this.viewer;t++)try{await this.loadModel(e[t],t)}catch(n){console.warn(`[mc-rov-descent] No se pudo cargar el ROV ${t+1} (${e[t]})`,n);break}}).catch(t=>this.fail("No se pudo cargar el modelo 3D",t)).finally(()=>this.resolveModels?.())}setupSequence(){if(this.sequenceQueued=!1,!this.viewer)return;let e=a=>this.getAttribute(a)||"",t=a=>e(a).split(",").map(o=>o.trim()).filter(Boolean);this.names=t("model-names");let n=t("model-stops").map(Number),i=up(e);this.carouselOptions=i,this.sequence=Fp({rovCount:this.urls.length,maxDepth:this.maxDepth,stopDepths:n.length?n:null,handoffs:t("model-depths").map(Number),surface:this.hasAttribute("surface")&&e("surface")!=="false",scrollCarousel:i.mode==="scroll",carousel:i.style!=="none"}),this.controls?.dispose(),this.controls=null,this.viewer.onView=null,this.viewer.onChange=(a,o)=>this.changeRov(a,o),this.viewer.setCarouselOptions(i);let r=e("layout")==="alternate";this.els.stage.classList.toggle("layout-alternate",r),this.viewer.setLayout({alternate:r,firstLeft:e("layout-first")==="left"}),this.sequence.stops.some(a=>a.rovs.length>1)&&(this.controls=new ro(this.els.stage,this.els.viewer,{onGo:(a,o)=>this.carouselGo(a,o),onTap:(a,o)=>this.pickAt(a,o),options:i,names:this.names,reducedMotion:this.reducedMotion}),this.viewer.onView=a=>this.controls?.update(a),this.placeCarousel()),this.renderTexts(),this.viewer.onLayout=()=>this.layoutTexts(),this.describeRov(this.sequence.stops[0]?.rovs[0]??-1),this.viewer.setSequence(this.sequence),this.measureCopy(),this.shown!==void 0&&this.setProgress(this.shown)}renderTexts(){let e=y=>this.getAttribute(y)||"",t=null;if(e("model-texts"))try{t=JSON.parse(e("model-texts"))}catch(y){console.warn("[mc-rov-descent] model-texts no es un JSON v\xE1lido",y)}let n=JSON.stringify([t,...Object.keys(vo).map(e),e("cta-text"),e("cta-href"),e("cta2-text"),e("cta2-href"),...["specs-rules","specs-detail","specs-text","specs-backdrop","specs-label","surface-style","surface-cta","surface-copy","surface-hint","surface-hint-position","link-text","link-href","model-specs","specs-style","specs-position","specs-count"].map(y=>`${this.hasAttribute(y)}:${e(y)}`),this.sequence.stops.map(y=>y.rovs)]);if(n===this.textsKey)return;if(this.textsKey=n,this.textBlocks=null,!Array.isArray(t)){this.els.copy&&(this.els.copy.innerHTML=e("heading")?Lh(Ih(e)):""),this.els.copy?.classList.remove("copy-stops");return}this.els.copy||(this.els.copy=document.createElement("div"),this.els.copy.className="copy",this.els.stage.querySelector(".end-fade").before(this.els.copy));let i=Ih(e),r=[];try{r=JSON.parse(e("model-specs")||"[]")}catch(y){console.warn("[mc-rov-descent] model-specs no es un JSON v\xE1lido",y)}let a=e("specs-style"),o=a.replace(/-more$/,""),c=a&&a!=="none"?{box:o,more:a.endsWith("-more"),position:["rov-row","column","l"].includes(e("specs-position"))?e("specs-position"):"row",count:Number(e("specs-count"))||3}:null;this.viewer?.setCompact(!!c&&c.position!=="row");let l=e("surface-cta")==="scroll",h=["title","title-sub"].includes(e("surface-copy"))?e("surface-copy"):"",u=h&&e("surface-hint-position")==="bottom",d=this.hasAttribute("surface-hint")&&h?e("surface-hint"):null;this.els.stage.classList.toggle("cover-scroll-cta",l&&!h||h&&!u),this.els.stage.classList.toggle("hint-text",!!u&&d!=="");let p=this.els.stage.querySelector(".scroll-text");p&&(p.innerHTML=u&&d!==""?ff(d):"");let g=[];this.sequence.stops.forEach((y,b)=>{let v=y.rovs.length?"":e("surface-style"),I=["intro","cinematic","editorial","portal"].includes(v);(y.rovs.length?y.rovs.map(T=>({...i,link:e("link-text"),linkHref:e("link-href"),...t[T]||{},tag:"h2",specs:r[T],specsOptions:c})):[{...i,tag:"h1",cover:v,minimal:v==="cinematic"?h:"",dive:!u,diveText:d,scrollCta:l&&I,map:v==="intro"?this.stopsMapHTML():v==="editorial"?this.stopsMapHTML("ladder"):"",hint:v==="portal"?e("surface-hint"):""}]).forEach((T,C)=>g.push({stop:b,item:C,count:y.rovs.length,intro:I,cover:v,html:Lh(T,T.tag)}))}),this.els.copy.classList.add("copy-stops"),this.els.stage.classList.toggle("tall-copy",!!c||!!e("link-text")||t.some(y=>y?.link)),this.els.stage.classList.toggle("gauge-halo",e("specs-backdrop")==="halo");let x=e("specs-detail").split(/\s+/).filter(y=>["index","ruler","corners"].includes(y)).map(y=>` deco-${y}`).join(""),m=c?` has-specs sp-${c.position} box-${c.box}${e("specs-rules")==="none"?" rules-none":""}${x}${["display","technical","accent","compact"].includes(e("specs-text"))?` tx-${e("specs-text")}`:""}${["halo","veil","glass"].includes(e("specs-backdrop"))?` bd-${e("specs-backdrop")}`:""}${e("specs-label")==="accent"?" lb-accent":""}`:"",f=(e("surface-wave")||"cross")==="below"?" wave-below":"";this.els.copy.innerHTML=g.map(y=>`<div class="copy-block${y.intro?` copy-intro cover-${y.cover}${h?" cover-minimal":""}${y.cover==="cinematic"?f+(e("surface-layout")==="left"?" cover-left":""):""}`:""}${y.html.includes('class="specs-wrap')?m:""}">${y.html}</div>`).join(""),this.els.copy.onclick=y=>{let b=y.target.closest(".specs-toggle");if(b){let E=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(E)),b.classList.contains("specs-l-more")?(b.textContent=E?"\u2212 Menos datos":"+ M\xE1s datos",b.closest(".copy-block")?.classList.toggle("specs-expanded",E)):(b.textContent=E?"\u2212 Menos especificaciones":"+ M\xE1s especificaciones",b.nextElementSibling.hidden=!E),this.els.stage.classList.toggle("specs-open",!!this.els.copy.querySelector('.specs-toggle[aria-expanded="true"]'));return}let v=y.target.closest("[data-go-stop]");if(!v)return;y.preventDefault();let I=v.dataset.goStop==="next"?this.sequence.stops.findIndex(E=>E.rovs.length):Number(v.dataset.goStop);this.goToStop(I)},this.textBlocks=g.map((y,b)=>({...y,el:this.els.copy.children[b],y:1/0,opacity:1/0,on:null})),this.measureCopy(),this.layoutTexts()}layoutTexts(){let e=this.textBlocks,t=this.viewer;if(!e||!t)return;let n=t.viewPosition??0,i=(h,u,d)=>{let p=Math.min(1,Math.max(0,(d-h)/(u-h)));return p*p*(3-2*p)},r=null;for(let h of e){let u=n-h.stop,d;if(this.reducedMotion)d=Math.round(n)===h.stop&&(h.count<2||Math.round(t.carouselPosition(h.stop))===h.item)?1:0;else if(d=1-i(.3,.9,Math.abs(u)),h.count>1){let m=Math.abs(h.item-t.carouselPosition(h.stop));d*=t.carousel.options.style==="spiral"?1-i(.3,.9,m):1-i(.2,.6,m)}let p=d>.005&&!this.reducedMotion?t.stopShift(u):0;h.count>1&&p!==void 0&&d>.005&&!this.reducedMotion&&(p+=t.itemShift(h.item-t.carouselPosition(h.stop)));let g=h.cover==="cinematic"?this.coverCenterX||0:(t.stopSide(h.stop)==="left"&&this.textRightX||0)+(h.textShift||0);if(h.cover==="cinematic"&&this.coverGeo){let m=this.sequence.stops[0],f=p||0,y=this.placeWave(h,Math.min(1,Math.max(0,(this.shown??0)/Math.max(1e-6,m.end))));if(this.scene&&Number.isFinite(this.sceneWater)){p+=this.sceneWater-(this.coverGeo.titleTop+this.coverGeo.waveRest);let b=d<=.005&&u>0;this.scene.update(f);let v=this.coverGeo.titleTop+p+y;this.scene.clip(b?0:v+this.coverGeo.waveH),this.setBgShift(b?0:Math.max(0,v+this.coverGeo.waveH*.15));let I=b?1:Math.min(1,Math.max(0,1-v/Math.max(1,this.sceneWater)));this.water.setOpen(I*I*(3-2*I)),(g!==h.x||h.waveSync!==this.waveSync)&&this.syncSceneWave(h,g),this.water.setWave(b?null:{top:v,left:this.waveLeft??0,h:this.coverGeo.waveH,on:h.wlk??1}),this.coverRov?.place(v+this.coverGeo.waveH*ef,!b)}else this.water.setWave(null),this.getAttribute("surface-align")==="gauge"&&(this.getAttribute("surface-wave")||"cross")!=="below"&&(p+=this.coverGeo.alignDy)}if(h.cover==="cinematic"){let m=this.reducedMotion?0:Math.round(Math.min(1,Math.max(0,1-d))*50)/50;m!==h.dissolve&&(h.dissolve=m,h.el.style.setProperty("--dissolve",String(m)),h.el.classList.toggle("dissolving",m>0))}let x=!h.intro&&t.stopSide(h.stop)==="left";h.rovLeft!==x&&(h.rovLeft=x,h.el.classList.toggle("rov-left",x)),(Math.abs(p-h.y)>.3||Math.abs(d-h.opacity)>.005||g!==h.x)&&(h.x=g,h.el.style.transform=`translate3d(${g.toFixed(1)}px, ${p.toFixed(1)}px, 0)`,h.el.style.opacity=d.toFixed(3),h.el.style.visibility=d>.005?"visible":"hidden",h.y=p,h.opacity=d),(!r||d>r.opacity)&&(r=h)}let a=this.sequence.stops[0],o=this.getAttribute("gauge-reveal"),c=!!o&&o!=="none"&&a&&!a.rovs.length&&(this.shown??0)<a.end*.06;this.els.stage.dataset.reveal!==(o||"none")&&(this.els.stage.dataset.reveal=o||"none"),this.gaugeOff!==c&&(this.gaugeOff=c,this.els.stage.classList.toggle("gauge-off",c));let l=!!r?.intro&&r.opacity>.5;this.atIntro!==l&&(this.atIntro=l,this.els.stage.classList.toggle("at-intro",l));for(let h of e){let u=h===r;h.on!==u&&(h.el.inert=!u,h.on=u,u||h.el.querySelectorAll('.specs-toggle[aria-expanded="true"]').forEach(p=>p.click()));let d=u&&h.opacity>.97;h.settled!==d&&(h.settled=d,h.el.classList.toggle("settled",d))}}changeRov(e,t){this.describeRov(e),this.dispatchEvent(new CustomEvent("rov-change",{detail:{index:e,name:this.names?.[e]||"",stop:t?.stop??0,item:t?.item??0,count:t?.count??1},bubbles:!0}))}describeRov(e){let t=e>=0&&this.names?.[e]||"";this.els?.canvas.setAttribute("aria-label",e<0?"Descenso submarino: en la superficie todav\xEDa no hay un ROV a la vista.":`Modelo 3D del ROV${t?` ${t}`:""}. Arrastra para girarlo; al soltar vuelve a su posici\xF3n.`)}stopsMapHTML(e="map"){let t=Ts,n=e==="ladder"?'<li class="here"><span><b>0 m</b><span>Superficie</span></span></li>':"",i=this.sequence.stops.map((r,a)=>r.rovs.length?`
      <li><button type="button" data-go-stop="${a}"><b>${Math.round(r.depth)} m</b><span>${r.rovs.map(o=>t(this.names?.[o]||"")).join(" \xB7 ")}</span></button></li>`:"").join("");return`<ol class="${e==="ladder"?"depth-ladder":"stops-map"}" aria-label="Paradas del descenso">${n}${i}</ol>`}goToStop(e){let t=this.sequence.stops[e];if(!t)return;let n=this.getBoundingClientRect(),i=n.height-window.innerHeight;if(i<=1)return;let r=t.rovs.length>1&&this.carouselOptions.mode==="scroll"?this.sequence.carouselProgress(e,0):(t.start+t.end)/2;window.scrollTo({top:window.scrollY+n.top+r*i,behavior:this.reducedMotion?"auto":"smooth"})}carouselGo(e,t){if(this.carouselOptions.mode==="manual"){this.viewer?.carouselGo(e,t);return}let n=this.getBoundingClientRect(),i=n.height-window.innerHeight;if(i<=1)return;let r=window.scrollY+n.top+this.sequence.carouselProgress(e,t)*i;window.scrollTo({top:r,behavior:this.reducedMotion?"auto":"smooth"})}async loadModel(e,t=0){let n=t===0?i=>{this.els&&(this.els.status.textContent=`Cargando ROV ${Math.min(99,Math.round(i*100))} %`)}:null;for(let i=0;;i++)try{let r=await this.viewer.load(e,n,t);return this.measureCopy(),r}catch(r){if(i>=Qp||!this.viewer||(console.warn(`[mc-rov-descent] Reintentando la carga del modelo (${i+1}/${Qp})`,r),await new Promise(a=>setTimeout(a,1500*(i+1))),!this.viewer))throw r}}setTarget(e){if(e!==this.target&&this.updateScrollHint(e),this.target=e,this.reducedMotion||this.shown===void 0){this.shown=e,this.setProgress(e);return}if(this.easing)return;this.easing=!0;let t=performance.now(),n=i=>{if(i-t<iM){this.easeFrame=requestAnimationFrame(n);return}let r=Math.min((i-t)/1e3,.25);t=i;let a=this.target-this.shown,o=1-Math.exp(-r/nM);this.shown=Math.abs(a)<4e-4?this.target:this.shown+a*o,this.setProgress(this.shown),this.shown!==this.target?this.easeFrame=requestAnimationFrame(n):this.easing=!1};this.easeFrame=requestAnimationFrame(n)}setProgress(e){let t=this.sequence?this.sequence.at(e):{meters:e*this.maxDepth};this.meters=t.meters;let n=this.meters/this.maxDepth;this.els.stage.style.setProperty("--depth",n.toFixed(3));let i=this.sequence?.stops.at(-1),r=i?i.start+(i.end-i.start)*.7:.8;this.els.stage.style.setProperty("--end-fade",Math.min(1,Math.max(0,(e-r)/Math.max(.01,1-r))).toFixed(3)),this.gauge.update(this.meters),this.water.setDepth(n),this.viewer?.setDepth(n,t)}updateScrollHint(e){let t=this.els.scrollHint;if(clearTimeout(this.scrollHintTimer),e<=.03){t.classList.remove("hidden");return}t.classList.add("hidden"),e<rM&&(this.scrollHintTimer=setTimeout(()=>t.classList.remove("hidden"),sM))}placeWave(e,t){let n=this.coverGeo,i=this.getAttribute("surface-wave")||"cross",r=n.titleH*n.waveAt-n.waveH/2,a=1;i==="below"&&(r=n.below-Math.min(1,t/.55)*(n.below-n.titleH*.25)),i==="transition"&&(a=Math.min(1,t*4)),e.wlk=a;let o=`${r.toFixed(1)}|${a.toFixed(2)}`;return e.wave===o||(e.wave=o,e.el.style.setProperty("--wl",`${r.toFixed(1)}px`),e.el.style.setProperty("--wlk",a.toFixed(2))),r}setBgShift(e){let t=Math.round(e);t!==this.bgShift&&(this.bgShift=t,this.els.stage.style.setProperty("--bg-shift",`${t}px`),this.water.setShift(t))}syncSceneWave(e,t){let n=e.el.querySelector(".waterline");if(!n||!this.scene)return;e.waveSync=this.waveSync;let i=n.getBoundingClientRect().left-this.els.stage.getBoundingClientRect().left+(t-(e.x??0));this.scene.root.style.setProperty("--wave-dx",`${i.toFixed(1)}px`),this.waveLeft=i;let r=e.el.querySelector(".cover-title > h1");for(let a of[...n.getAnimations({subtree:!0}),...r?.getAnimations()||[],...this.scene.root.getAnimations({subtree:!0})])/^(wave-run|scene-wave|title-wave)/.test(a.animationName||"")&&(a.startTime=0)}placeHint(e,t,n){let i=this.els.scrollHint,r=this.coverGeo;if(!i||!r)return;let a=this.scene&&Number.isFinite(this.sceneWater)?this.sceneWater-r.waveRest:r.titleTop+(this.getAttribute("surface-align")==="gauge"&&t!=="below"?r.alignDy:0),o=e.height-(a+n),c=this.els.stage;c.classList.remove("hint-compact");let l=Math.max(0,...[...i.querySelectorAll(".scroll-mouse, .chevrons")].map(g=>g.offsetHeight)),h=i.querySelector(".scroll-text"),u=c.classList.contains("hint-text")?h?.offsetHeight?h.offsetHeight+10:21:0,d=20,p=o-d-l-u;p<12&&u&&(c.classList.add("hint-compact"),p=o-d-(u-10)),c.style.setProperty("--hint-bottom",`${Math.round(Math.min(42,Math.max(12,p)))}px`)}markSpecsScroll(){let e=this.els.copy;if(e){for(let t of e.querySelectorAll(".sp-l .specs-wrap")){let n=t.closest(".copy-block");n.classList.remove("specs-scroll");let i=getComputedStyle(t).display!=="contents"&&t.scrollWidth>t.clientWidth+1;n.classList.toggle("specs-scroll",i),i||(t.scrollLeft=0)}this.specsSwipeWatched||(this.specsSwipeWatched=!0,e.addEventListener("scroll",t=>{let n=t.target;n.classList?.contains("specs-wrap")&&n.scrollLeft>8&&n.closest(".copy-block")?.classList.add("specs-swiped")},{capture:!0,passive:!0}))}}measureCopy(){let e=this.els.stage.getBoundingClientRect(),t=this.els.copy?.getBoundingClientRect();this.textRightX=t?e.width*.56-(t.left-e.left):0,this.placeSpecs(e,t),this.markSpecsScroll(),this.placeGaugeClear();let n=this.els.copy?.querySelector(".cover-cinematic"),i=n?.classList.contains("cover-left")&&e.width>=751;this.coverCenterX=t&&n&&!i?e.width/2-(t.left-e.left)-n.offsetWidth/2:0;let r=n?.querySelector(".cover-title");if(r){let a=this.textBlocks?.find(F=>F.el===n),o=a&&Number.isFinite(a.y)?a.y:0,c=r.getBoundingClientRect(),l=n.querySelector(".sub")?.getBoundingClientRect(),h=this.els.stage.querySelector(".needle")?.getBoundingClientRect();if(this.scene){let F=parseFloat(this.getAttribute("safe-top")),W=e.width<751;this.sceneWater=this.scene.layout(e.width,e.height,W?64:Number.isFinite(F)?F:72,W),this.coverRov?.layout(e.width,e.height,W,this.sceneWater),this.waveSync=(this.waveSync||0)+1}let u=this.getAttribute("surface-wave")||"cross",d=r.querySelector("h1, h2")||r,p=d.querySelector(".tl-b")||d,g=getComputedStyle(p),x=parseFloat(g.fontSize)||96,m=Math.round(Math.min(40,Math.max(14,x*.4)));this.els.stage.style.setProperty("--wave-h",`${m}px`);let f=this.subDrop||0,y=l?l.top-c.top-f:0,b=l?l.bottom-c.top-f:0,v=this.scene?.geo?this.sceneWater-this.scene.geo.horizon:0,I,E=0;if(!l)I=c.height+40;else if(v>0&&u==="below"&&e.width<751){I=p.getBoundingClientRect().bottom-c.top+v+tf;let F=this.coverRov?.below?I+m*ef+this.coverRov.below+8:0;E=Math.max(0,I+m+nf-y,F-y)}else I=b+(v>0?v+tf:22);E!==f&&(n.style.setProperty("--sub-drop",`${E.toFixed(1)}px`),this.subDrop=E);let T=n.querySelector(".cover-mouse"),C=this.mouseDrop||0,w=0;if(T&&v>0&&u==="below"){let F=T.getBoundingClientRect().top-c.top-C;w=Math.max(0,I+m+nf-F)}w!==C&&(n.style.setProperty("--mouse-drop",`${w.toFixed(1)}px`),this.mouseDrop=w);let M=parseFloat(g.lineHeight)||x,L=p.getBoundingClientRect().bottom-M-c.top,B=Math.min(.95,Math.max(.05,(L+M*.34)/c.height)),O=r.querySelector(".waterline");if(O){let F=Number.isFinite(a?.x)?a.x:0,W=c.left-F+(this.coverCenterX||0)+c.width/2;r.style.setProperty("--wl-dx",`${(e.left+e.width/2-W).toFixed(1)}px`)}if(O&&d!==r){let F=d.getBoundingClientRect();r.style.setProperty("--tl-x",`${(F.left-O.getBoundingClientRect().left).toFixed(1)}px`),r.style.setProperty("--tl-y",`${(F.top-c.top).toFixed(1)}px`),r.style.setProperty("--tl-w",`${F.width.toFixed(1)}px`)}this.coverGeo={titleTop:c.top-e.top-o,waveRest:u==="below"?I:c.height*B-m/2,titleH:c.height,waveH:m,waveAt:B,below:I,alignDy:h?h.top+h.height/2-(c.top-o+c.height*B-m/2):0},this.placeHint(e,u,l?b+E:c.height)}n&&!this.fontsWatched&&document.fonts&&(this.fontsWatched=!0,document.fonts.ready.then(()=>{if(this.measureCopy(),this.textBlocks)for(let a of this.textBlocks)a.y=1/0;this.layoutTexts()}))}placeGaugeClear(){let e=this.els.stage,t=this.els.copy,n=0;if(this.mobileQuery?.matches&&this.textBlocks&&t)for(let i of this.textBlocks){if(i.intro||!i.el)continue;let r=i.el.classList.contains("specs-expanded")?i.el.querySelector(".specs-h"):null,a=r?r.offsetHeight+(parseFloat(getComputedStyle(r).marginTop)||0):0;n=Math.max(n,t.offsetTop+i.el.offsetTop+i.el.offsetHeight-a)}n=Math.round(n),n!==(this.gaugeClear||0)&&(this.gaugeClear=n,n?e.style.setProperty("--gauge-clear",`${n}px`):e.style.removeProperty("--gauge-clear"),this.gauge?.resize(),this.gauge?.update(this.meters??0))}fitInlineRovs(e,t){let n=this.viewer,i=this.els.viewer.getBoundingClientRect(),r=i.left-e.left,a=i.top-e.top,o=parseFloat(this.getAttribute("safe-top")),l={left:(Math.max(...this.textBlocks.filter(p=>!p.intro).map(p=>p.el.getBoundingClientRect().right),0)||t.right)-e.left+32,right:e.width-24,top:(Number.isFinite(o)?o:72)+12,bottom:e.height-120},h=this.sequence.stops.map((p,g)=>p.rovs.length?g:-1).filter(p=>p>=0),u=p=>{let g=1/0;for(let x of h){n.setStopAdjust(x,p===1?null:{scale:p,dx:0,dy:0});for(let m=0;m<this.sequence.stops[x].rovs.length;m++){let f=n.restRect(x,m);f&&(g=Math.min(g,(l.right-l.left)/(f.right-f.left),(l.bottom-l.top)/(f.bottom-f.top)))}}return g},d=1;for(let p=0;p<3;p++){let g=u(d);if(!Number.isFinite(g)||Math.abs(g-1)<.02)break;d=Math.min(1,d*g)}d=Math.max(.3,d);for(let p of h){let g={scale:d,dx:0,dy:0};for(let x=0;x<2;x++){n.setStopAdjust(p,g);let m=n.restRect(p,0);if(!m)break;let f=((l.left+l.right)/2-(r+(m.left+m.right)/2))/m.unit,y=-((l.top+l.bottom)/2-(a+(m.top+m.bottom)/2))/m.unit;g={scale:d,dx:g.dx+f,dy:g.dy+y}}n.setStopAdjust(p,g)}this.placeCarousel()}placeSpecs(e,t){let n=this.viewer;if(!this.textBlocks||!n||!t)return;let i=this.textBlocks.filter(E=>!E.intro&&E.el.matches(".sp-rov-row, .sp-column, .sp-l")),r=[...new Set(i.map(E=>E.stop))];this.els.stage.classList.remove("specs-below","car-start","car-end");for(let E of this.textBlocks)E.textShift=0;if(n.isMobile||this.inlineSpecsQuery?.matches){for(let E of r)n.setStopAdjust(E,null);n.isMobile||this.fitInlineRovs(e,t);return}let a=this.els.viewer.getBoundingClientRect(),o=a.left-e.left,c=a.top-e.top,l=this.controls?.el,h={ox:o,oy:c,stage:e,copy:t};for(let E of r)this.fitStop(E,i,l,h);let u=Math.min(2.5,Math.max(.5,parseFloat(this.getAttribute("rov-size"))||1)),d=Math.min(...r.map(E=>n.carouselScale(E)*(n.stopAdjust[E]?.scale??1)))*u,p=E=>{let T=r.map(C=>this.fitStop(C,i,l,h,E/n.carouselScale(C)));return{need:Math.min(...T.map(C=>C.need)),tall:Math.min(...T.map(C=>C.tall))}},g=d/u,x=g;if(p(g).need<.995){let E=g*.35,T=g;for(let C=0;C<8;C++){let w=(E+T)/2;p(w).need>=.995?E=w:T=w}g=x=E}if(u!==1){x=g*u;let E=T=>p(T).tall>=.995;if(u>1&&this.getAttribute("rov-size-cap")!=="none"&&!E(x)){let T=g,C=x;for(let w=0;w<8;w++){let M=(T+C)/2;E(M)?T=M:C=M}x=T}}p(x);let m=E=>i.find(T=>T.stop===E),y=!["title","text"].includes(this.getAttribute("rov-align-y"))?Math.max(...r.map(E=>m(E)?.rowBottom??-1/0)):NaN,b={left:1/0,right:-1/0};for(let E of r){let T=i.filter(w=>w.stop===E).map(w=>w.atCx).filter(Number.isFinite);if(!T.length)continue;let C=n.stopSide(E);b[C]=C==="left"?Math.min(b.left,...T):Math.max(b.right,...T)}for(let E of r){let T=n.stopSide(E),C={rowBottom:Number.isFinite(y)?y:NaN,cx:b[T]};this.fitStop(E,i,l,h,x/n.carouselScale(E),C)}let v=parseFloat(this.getAttribute("rov-x"))||0,I=parseFloat(this.getAttribute("rov-y"))||0;if(v||I)for(let E of r){let T=n.restRect(E,0),C=n.stopAdjust[E];T&&C&&n.setStopAdjust(E,{...C,dx:C.dx+v/T.unit,dy:(C.dy||0)-I/T.unit})}for(let E of r){let T=i.filter(C=>C.stop===E);for(let C of T){let w=n.restRect(E,C.item);if(!w)continue;let M=t.left-e.left+C.el.offsetLeft+(n.stopSide(E)==="left"&&this.textRightX||0)+(C.textShift||0),L=t.top-e.top+C.el.offsetTop,B=(O,F)=>C.el.style.setProperty(O,`${F.toFixed(1)}px`);if(B("--r-left",o+w.left-M),B("--r-right",o+w.right-M),B("--r-top",c+w.top-L),B("--r-bottom",c+w.bottom-L),B("--rov-gap",this.specsGap()),B("--row-gap",this.specsRowGap()),B("--col-push",C.colPush||0),B("--row-lift",C.rowLift||0),C.rowRoom){let{availL:O,availR:F}=C.rowRoom,W=C.el.matches(".sp-l")&&C.colPush||0;B("--row-max",n.stopSide(E)==="left"?F-(o+w.left-this.specsGap()+W):o+w.right+this.specsGap()+W-O)}if(this.clampSpecs(C,e,M,L),T.length>1&&l&&!C.el.matches(".sp-column")){let O=C.el.querySelector(".specs-h, .sp-rov-row .specs"),F=c+w.bottom+this.specsRowGap()-(C.rowLift||0),W=O?.offsetHeight||0;this.els.stage.classList.add("specs-below");let z=F+W+14,ee=o+(w.left+w.right)/2,G="";if(C.carTop){let se=parseFloat(this.getAttribute("safe-top")),ce=Math.min(...T.map(ye=>n.restRect(E,ye.item)?.top??1/0));z=Math.max((Number.isFinite(se)?se:8)+6,c+ce-l.offsetHeight-lf)}else if(C.carBeside){z=F+(W-l.offsetHeight)/2;let se=O?.offsetWidth||0,ce=n.stopSide(E)==="left";ee=ce?o+w.left-this.specsGap()+se+xo:o+w.right+this.specsGap()-se-xo,G=ce?"car-start":"car-end"}this.els.stage.classList.toggle("car-start",G==="car-start"),this.els.stage.classList.toggle("car-end",G==="car-end"),z=Math.min(z,e.height-l.offsetHeight-12),this.els.stage.style.setProperty("--car-top",`${z.toFixed(1)}px`),this.els.stage.style.setProperty("--car-x",`${ee.toFixed(1)}px`)}}}}alignTarget(e,t,n,i){let r=this.getAttribute("rov-align-y");if(r!=="title"&&r!=="text")return null;let a=n.top-i.top+e.offsetTop,o=1/0,c=-1/0,l=r==="title"?[e.querySelector("h1, h2, h3")]:[...e.children].filter(h=>!h.matches(".specs-wrap"));for(let h of l){let u=h?.getBoundingClientRect();u?.height&&(o=Math.min(o,u.top),c=Math.max(c,u.bottom))}return Number.isFinite(o)?a+(o+c)/2-t.top:null}specsMargins(){let e=n=>{let i=parseFloat(this.getAttribute(n));return Number.isFinite(i)?Math.max(0,i):null},t=parseFloat(this.getAttribute("safe-top"));return{top:e("specs-margin-top")??(Number.isFinite(t)?t+12:fM),right:e("specs-margin-right")??af,bottom:e("specs-margin-bottom"),left:e("specs-margin-left")??af}}clampSpecs(e,t,n,i){let r=this.specsMargins(),a=r.bottom??of,o=Math.max(r.left,this.gaugeEdge(t)),c=e.el.getBoundingClientRect(),l=[[".sp-l .specs-v, .sp-column .specs","col",e.colPush||0],[".sp-l .specs-h, .sp-rov-row .specs","row",e.el.matches(".sp-l")&&e.colPush||0]];for(let[h,u,d]of l){let p=e.el.querySelector(h);if(!p)continue;let g=p.getBoundingClientRect();if(!g.width)continue;let x=getComputedStyle(p),[m=0,f=0]=x.translate==="none"?[]:x.translate.split(" ").map(parseFloat),y=x.transform==="none"?new DOMMatrix:new DOMMatrix(x.transform),b=u==="row"&&p.matches(".sp-rov-row .specs")?-g.width/2:0,v=u==="col"&&p.matches(".sp-column .specs")?-g.height/2:0,I=n+g.left-c.left-m-y.e+b+d,E=i+g.top-c.top-(f||0)-y.f+v,T=M=>parseFloat(this.getAttribute(`specs-${u}-${M}`))||0,C=Math.max(o-I,Math.min(t.width-r.right-(I+g.width),T("x"))),w=Math.max(r.top-E,Math.min(t.height-a-(E+g.height),T("y")));e.el.style.setProperty(`--mc-${u}-x`,`${C.toFixed(1)}px`),e.el.style.setProperty(`--mc-${u}-y`,`${w.toFixed(1)}px`)}}specsGap(){let e=parseFloat(this.getAttribute("specs-gap"));return Number.isFinite(e)?Math.max(0,e):dM}specsRowGap(){let e=parseFloat(this.getAttribute("specs-row-gap"));return Number.isFinite(e)?Math.max(0,e):pM}fitStop(e,t,n,i,r=null,a=null){let o=this.viewer,c=t.filter(u=>u.stop===e),l=1,h=1;o.setStopAdjust(e,r===null?null:{scale:r,dx:o.stopAdjust[e]?.dx||0,dy:0});for(let u=0;u<(r===null?3:6);u++){let d=null,p=1/0,g=[],x={dy:0,...o.stopAdjust[e]||{scale:1,dx:0}},m=r===null?{min:_M/x.scale,max:gM/x.scale}:{min:1,max:1,fixed:!0};for(let f of c){let y=o.restRect(e,f.item);if(!y)continue;let b=this.fitSpecs(f,y,{...i,limits:m,force:a,controls:c.length>1&&n?{w:Math.max(n.offsetWidth,vM),h:n.offsetHeight}:null});p=Math.min(p,b.tall),g.push(b.dy);let v=I=>o.stopSide(e)==="left"?-I.dx:I.dx;(!d||b.k<d.k-1e-4||Math.abs(b.k-d.k)<=1e-4&&(b.need<d.need-1e-4||v(b)>v(d)))&&(d=b)}if(!d||(g.length>1&&["title","text"].includes(this.getAttribute("rov-align-y"))&&(d={...d,dy:(Math.min(...g)+Math.max(...g))/2}),l=d.need,h=p,!o.setStopAdjust(e,{scale:x.scale*d.k,dx:x.dx+d.dx,dy:x.dy+d.dy})))break}return{need:l,tall:h}}fitSpecs(e,t,{ox:n,oy:i,stage:r,copy:a,limits:o,controls:c,force:l}){let h=e.el,u=this.viewer.stopSide(e.stop)==="left",d=h.matches(".sp-l")?"l":h.matches(".sp-column")?"column":"rov-row",p=(Ee,be)=>{let ke=h.querySelector(Ee);if(!ke)return{w:0,h:0};let Ue=[...ke.children].filter(X=>getComputedStyle(X).display!=="none");if(!Ue.length)return{w:0,h:0};let Ke=getComputedStyle(ke),D=parseFloat(Ke.paddingLeft)+parseFloat(Ke.paddingRight),ue=parseFloat(Ke.paddingTop)+parseFloat(Ke.paddingBottom);if(be){let X=parseFloat(Ke.columnGap)||0;return{w:Ue.reduce(($,fe)=>$+fe.offsetWidth,0)+X*(Ue.length-1)+D,h:Math.max(...Ue.map($=>$.offsetHeight))+ue}}return{w:ke.scrollWidth,h:Ue.at(-1).offsetTop+Ue.at(-1).offsetHeight-Ue[0].offsetTop+ue}},g=d==="l"?p(".specs-v"):d==="column"?p(".specs"):{w:0,h:0},x=d==="l"?p(".specs-h",!0):d==="rov-row"?p(".specs",!0):{w:0,h:0},m=h.getBoundingClientRect(),f=a.left+h.offsetLeft+(u&&this.textRightX||0),y=1/0,b=-1/0;for(let Ee of h.children){if(Ee.matches(".specs-wrap")||!Ee.textContent.trim())continue;let be=document.createRange();be.selectNodeContents(Ee);let ke=be.getBoundingClientRect();ke.width&&(y=Math.min(y,ke.left-m.left+f-r.left),b=Math.max(b,ke.right-m.left+f-r.left))}let v=this.gaugeEdge(r),I=this.specsMargins(),E=u?Math.max(0,r.width-I.right-b):0,T=u?0:Math.min(0,v-8-y),C=u?Math.max(v,I.left):b+16,w=u?y-16:r.width-I.right,M=u?C:b+T+16-Dh,L=u?y+E-16:w,B=this.specsGap(),O=n+t.cx,F=i+t.cy,W=O-(n+t.left),z=n+t.right-O,ee=F-(i+t.top),G=i+t.bottom-F;e.rowRoom={availL:C,availR:w};let se=u?w-(O-W-B):O+z+B-C,ce=1;d==="l"&&x.w&&(ce=Math.ceil(x.w/Math.max(se,1)-.05),ce>1&&(x.h=x.h*ce+12*(ce-1),x.w=se));let ye=this.getAttribute("carousel-place")||"auto";e.carTop=!!c&&ye==="top";let Fe=!!c&&d==="l"&&!!x.w&&ce===1&&x.w+xo+c.w<=se;e.carBeside=!e.carTop&&Fe&&(ye==="auto"||ye==="beside");let Ze=I.top,Y=u?[O-W-B,O-W-B+x.w]:[O+z+B-x.w,O+z+B],ne=r.width/2,Me=!x.w||Y[1]<ne-cf||Y[0]>ne+cf,re=I.bottom??of,we=c&&!e.carBeside&&!e.carTop?Math.min(r.height-xM-c.h-14,r.height-re):r.height-(Me?re:Math.max(re,mM));e.carBeside&&(x.h=Math.max(x.h,c.h),x.w+=xo+c.w);let Oe=x.h?this.specsRowGap()+x.h:0,Ie=g.w?B+g.w:0,$e=this.specsOverlap(),Z=(we-Ze-Oe)/((ee+G)*(1-$e)),ie=(L-M-Ie)/(W+z),P=Math.min(Z,ie),le=o.fixed?Math.max(o.min,Math.min(o.max,P)):Math.max(o.min,Math.min(o.max,(L-M-Ie)/(W+z),Z,yM*r.height/(ee+G),bM*r.width/(W+z))),J=0,ve=this.alignTarget(h,m,a,r),oe=ve===null?Ze:e.carTop&&c?Ze+c.h+lf:0;ve!==null&&(J=Math.max(ve-(F+le*(G-ee)/2),oe-(F-le*ee)));let De=F+J+le*G+Oe,me=De>we?Math.min(De-we,$e*le*(ee+G)):0,A=De-me;if(A>we&&(J-=A-we,A=we),F-le*ee+J<oe){let Ee=oe-(F-le*ee+J);J+=Ee,A+=Ee}A>we&&(me+=A-we,A=we),e.rowLift=me,Number.isFinite(l?.rowBottom)&&(J+=l.rowBottom-A,A=l.rowBottom),e.rowBottom=A;let _=le*(W+z),k=Math.max(_+(d==="l"?B:0),x.w),q=d==="rov-row"?Math.max(_,x.w):k+Ie-(d==="l"?B:0),K=q<=w-C,j=K?C:M,he=j+Math.max(0,((K?w:L)-j-q)/2),pe;d==="rov-row"?pe=he+(Math.max(_,x.w)-_)/2:u?pe=he+g.w+B:pe=he+Math.max(0,k-_-(d==="l"?B:0));let Xe=pe+le*W,Q=u?Math.max(Xe,C+Ie+le*W):Math.min(Xe,w+le*W-_-Ie);if(u){let Ee=y+E-16-le*z;Q>Ee&&(Q=Math.max(Ee,go+le*W))}else{let Ee=b+T+16-Dh+le*W;Q<Ee&&(Q=Math.min(Ee,r.width-go-le*z))}Number.isFinite(l?.cx)&&(Q=u?Math.max(l.cx,go+le*W):Math.min(l.cx,r.width-go-le*z)),e.atCx=Q,e.colPush=g.w?u?Math.max(0,C-(Q-le*W-B-g.w)):Math.min(0,w-(Q+le*z+B+g.w)):0;let _e=Q-O,Ne=u?Math.min(E,Math.max(0,Q+le*z+16-y)):Math.max(T,Math.min(0,Q-le*W-(b+16-Dh)));return e.textShift=Ne,e.rowRoom=u?{availL:C,availR:y+Ne-16}:{availL:b+Ne+16,availR:w},{k:le,need:P,tall:Z,dx:_e/t.unit,dy:-J/t.unit}}gaugeEdge(e){let t=this.els.stage.querySelector(".needle-label"),n=this.els.stage.querySelector(".gauge");if(!t||!n)return 154;let i=t.textContent,r=Math.max(0,...(this.sequence?.stops??[]).map(h=>h.depth||0));t.textContent=`${Math.round(r)} m`;let a=t.getBoundingClientRect().right;t.textContent=i;let o=getComputedStyle(n).transform,c=o&&o!=="none"?new DOMMatrix(o).m41:0,l=parseFloat(this.getAttribute("specs-margin-gauge"));return a-c-e.left+(Number.isFinite(l)?Math.max(0,l):uM)}specsOverlap(){let e=parseFloat(this.getAttribute("specs-overlap"));return Number.isFinite(e)?Math.min(.3,Math.max(0,e)):hM}pickAt(e,t){let n=this.els.viewer.getBoundingClientRect();return this.viewer?.pickCarousel((e-n.left)/n.width,(t-n.top)/n.height)??null}placeCarousel(){if(!this.controls||this.els.stage.classList.contains("specs-below"))return;let e=this.els.viewer.getBoundingClientRect(),t=this.els.stage.getBoundingClientRect(),n=this.sequence.stops.findIndex(i=>i.rovs.length>1);this.els.stage.style.setProperty("--car-x",`${(e.left-t.left+this.viewer.carouselAnchor(n)*e.width).toFixed(1)}px`)}bindSize(){this.mobileQuery=matchMedia("(max-width: 750px), (max-width: 1100px) and (orientation: portrait)"),this.inlineSpecsQuery=matchMedia("(max-width: 750px), (max-width: 1100px) and (orientation: portrait), (max-width: 1000px) and (min-height: 600px)");let e=()=>{let t=this.els.viewer.getBoundingClientRect(),n=this.els.stage.getBoundingClientRect(),i=window.innerWidth,r=this.els.stage.classList.contains("layout-alternate")&&!this.mobileQuery.matches?{left:.135*i,width:n.width-.11*i,viewerLeft:t.left-n.left}:null;this.viewer.inlineSpecs=this.inlineSpecsQuery.matches,this.viewer.setSize(t.width,t.height,this.mobileQuery.matches,r),this.viewer.setFrame({viewerLeft:t.left-n.left,viewerWidth:t.width,stageWidth:n.width}),this.measureCopy(),this.water.setSize(n.width,n.height),this.gauge.resize(),this.gauge.update(this.meters),this.placeCarousel()};this.resizeObserver=new ResizeObserver(e),this.resizeObserver.observe(this.els.viewer),e()}bindPointer(){let{viewer:e,stage:t}=this.els;this.visible=!0,this.io=new IntersectionObserver(([l])=>{this.visible=l.isIntersecting,this.visible?this.water.start():this.water.stop(),this.viewer.setActive(this.visible),this.visible||this.viewer.setPointer(0,0)},{threshold:.02}),this.io.observe(t);let n=0,i=0,r=0;this.onWindowPointer=l=>{l.pointerType==="touch"||!this.visible||(i=l.clientX,r=l.clientY,!n&&(n=requestAnimationFrame(()=>{if(n=0,!this.viewer)return;let h=t.getBoundingClientRect(),u=p=>Math.max(-1,Math.min(1,p)),d=u(((i-h.left)/h.width-.5)*2);this.viewer.setPointer(d,u(((r-h.top)/h.height-.5)*2)),this.scene?.setPointer(d),this.controls?.active?e.classList.toggle("pick",!this.viewer.drag.active&&!!this.pickAt(i,r)):e.classList.remove("pick")})))},window.addEventListener("pointermove",this.onWindowPointer,{passive:!0});let a=null,o=null;e.addEventListener("pointerdown",l=>{l.pointerType==="touch"||l.button!==0||!l.isPrimary||this.viewer.startDrag(l.clientX,l.clientY)&&(l.preventDefault(),o={x:l.clientX,y:l.clientY,t:performance.now()},a=l.pointerId,e.setPointerCapture(a),e.classList.add("dragging"))}),e.addEventListener("pointermove",l=>{l.pointerId===a&&this.viewer.moveDrag(l.clientX,l.clientY)});let c=()=>{a!==null&&(e.hasPointerCapture(a)&&e.releasePointerCapture(a),a=null,e.classList.remove("dragging"),this.viewer.endDrag())};e.addEventListener("pointerup",l=>{let h=o&&l.pointerId===a&&Math.hypot(l.clientX-o.x,l.clientY-o.y)<6&&performance.now()-o.t<400;o=null,c(),h&&this.controls?.tap(l.clientX,l.clientY)}),e.addEventListener("pointercancel",c),e.addEventListener("lostpointercapture",c),this.onKey=l=>{l.key==="Escape"&&c()},window.addEventListener("keydown",this.onKey),window.addEventListener("blur",c),this.endDrag=c}fail(e,t){console.error(`[mc-rov-descent] ${e}`,t),this.setAttribute("data-failed","");let n=t?String(t.message||t).slice(0,120):"";this.els&&(this.els.status.textContent=this.getAttribute("fallback-src")?"":n?`${e} \xB7 ${n}`:e)}disconnectedCallback(){this.intro?.dispose(),this.intro=null,cancelAnimationFrame(this.easeFrame),clearTimeout(this.scrollHintTimer),this.easing=!1,this.scroll?.dispose(),this.stableViewport?.dispose(),this.resizeObserver?.disconnect(),this.io?.disconnect(),window.removeEventListener("pointermove",this.onWindowPointer),window.removeEventListener("keydown",this.onKey),window.removeEventListener("blur",this.endDrag),this.controls?.dispose(),this.water?.dispose(),this.scene?.dispose(),this.coverRov?.dispose(),this.coverRov=null,this.viewer?.dispose(),this.viewer=null,this.probe?.dispose(),this.probe=null}};customElements.get("mc-rov-descent")||customElements.define("mc-rov-descent",Nh);})();
