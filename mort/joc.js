/* Three.js r170, llicencia MIT: vegeu LLICENCIES.txt */
var Cp=0,Ju=1,Ip=2;var rd=1,Pp=2,wi=3,as=0,fn=1,Rn=2,ss=0,xr=1,Aa=2,$u=3,Ku=4,kh=5,Is=100,Lp=101,Dp=102,Up=103,Np=104,Fp=200,Hh=201,Op=202,Bp=203,xl=204,lo=205,zp=206,kp=207,Hp=208,Vp=209,Gp=210,Wp=211,Xp=212,qp=213,Yp=214,_l=0,vl=1,yl=2,Mr=3,Ml=4,Sl=5,bl=6,El=7,Vh=0,Zp=1,Jp=2,rs=0,$p=1,Kp=2,jp=3,Qp=4,tm=5,em=6,nm=7;var od=300,Sr=301,br=302,Tl=303,wl=304,sc=306,ho=1e3,Ds=1001,Al=1002,Dn=1003,im=1004;var Zo=1005;var ci=1006,Oc=1007;var Us=1008;var Ii=1009,ad=1010,cd=1011,uo=1012,Gh=1013,Ns=1014,li=1015,To=1016,Wh=1017,Xh=1018,Er=1020,ld=35902,hd=1021,ud=1022,$n=1023,fd=1024,dd=1025,_r=1026,Tr=1027,qh=1028,Yh=1029,pd=1030,Zh=1031;var Jh=1033,Sa=33776,ba=33777,Ea=33778,Ta=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,wa=36492,Jl=36494,$l=36495,md=36283,Kl=36284,jl=36285,Ql=36286;var Ra=2300,th=2301,Bc=2302,ju=2400,Qu=2401,tf=2402;var sm=3200,rm=3201;var $h=0,om=1,is="",An="srgb",Ir="srgb-linear",rc="linear",Ie="srgb";var tr=7680;var ef=519,am=512,cm=513,lm=514,gd=515,hm=516,um=517,fm=518,dm=519,nf=35044,oc=35048;var sf="300 es",Ri=2e3,Ca=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,eh=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function un(n,t,e){return Math.max(t,Math.min(e,n))}function pm(n,t){return(n%t+t)%t}function kc(n,t,e){return(1-e)*n+e*t}function Kr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],x=i[8],v=s[0],m=s[3],d=s[6],M=s[1],y=s[4],_=s[7],R=s[2],A=s[5],I=s[8];return r[0]=o*v+a*M+c*R,r[3]=o*m+a*y+c*A,r[6]=o*d+a*_+c*I,r[1]=l*v+h*M+f*R,r[4]=l*m+h*y+f*A,r[7]=l*d+h*_+f*I,r[2]=p*v+u*M+x*R,r[5]=p*m+u*y+x*A,r[8]=p*d+u*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,u=l*r-o*c,x=e*f+i*p+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new te;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){let n=Ia("canvas");return n.style.display="block",n}var rf={};function so(n){n in rf||(rf[n]=!0,console.warn(n))}function gm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _m(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===is?rc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var of=[.64,.33,.3,.6,.15,.06],af=[.2126,.7152,.0722],cf=[.3127,.329],lf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[Ir]:{primaries:of,whitePoint:cf,transfer:rc,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:af,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:of,whitePoint:cf,transfer:Ie,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:af,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});var er,nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Ia("canvas")),er.width=t.width,er.height=t.height;let i=er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,Pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,Cn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=ci,o=Us,a=$n,c=Ii,l=n.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Pr(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=od;Cn.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(u+1)/2,R=(d+1)/2,A=(h+p)/4,I=(f+v)/4,P=(x+m)/4;return y>_&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=I/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=P/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-v)/M,this.z=(p-h)/M,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends ih{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},La=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==p||l!==u||h!==x){let m=1-a,d=c*p+l*u+h*x+f*v,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,d*M);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let _=a*M;if(c=c*m+p*_,l=l*m+u*_,h=h*m+x*_,f=f*m+v*_,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*u-l*p,t[e+1]=c*x+h*p+l*f-a*u,t[e+2]=l*x+h*u+a*p-c*f,t[e+3]=h*x-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),p=c(i/2),u=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*u*x,this._y=l*u*f-p*h*x,this._z=l*h*x+p*u*f,this._w=l*h*f-p*u*x;break;case"YXZ":this._x=p*h*f+l*u*x,this._y=l*u*f-p*h*x,this._z=l*h*x-p*u*f,this._w=l*h*f+p*u*x;break;case"ZXY":this._x=p*h*f-l*u*x,this._y=l*u*f+p*h*x,this._z=l*h*x+p*u*f,this._w=l*h*f-p*u*x;break;case"ZYX":this._x=p*h*f-l*u*x,this._y=l*u*f+p*h*x,this._z=l*h*x-p*u*f,this._w=l*h*f+p*u*x;break;case"YZX":this._x=p*h*f+l*u*x,this._y=l*u*f+p*h*x,this._z=l*h*x-p*u*f,this._w=l*h*f-p*u*x;break;case"XZY":this._x=p*h*f-l*u*x,this._y=l*u*f-p*h*x,this._z=l*h*x+p*u*f,this._w=l*h*f+p*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new U,uf=new an,Li=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),$o.subVectors(this.max,jr),nr.subVectors(t.a,jr),ir.subVectors(t.b,jr),sr.subVectors(t.c,jr),Ki.subVectors(ir,nr),ji.subVectors(sr,ir),bs.subVectors(nr,sr);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-bs.z,bs.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return!Wc(e,nr,ir,sr,$o)||(e=[1,0,0,0,1,0,0,0,1],!Wc(e,nr,ir,sr,$o))?!1:(Ko.crossVectors(Ki,ji),e=[Ko.x,Ko.y,Ko.z],Wc(e,nr,ir,sr,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,Jo=new Li,nr=new U,ir=new U,sr=new U,Ki=new U,ji=new U,bs=new U,jr=new U,$o=new U,Ko=new U,Es=new U;function Wc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Mm=new Li,Qr=new U,Xc=new U,ls=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Xc)),this.expandByPoint(Qr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new U,qc=new U,jo=new U,Qi=new U,Yc=new U,Qo=new U,Zc=new U,Da=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Qi.dot(this.direction),c=-Qi.dot(jo),l=Qi.lengthSq(),h=Math.abs(1-o*o),f,p,u,x;if(h>0)if(f=o*c-a,p=o*a-c,x=r*h,f>=0)if(p>=-x)if(p<=x){let v=1/h;f*=v,p*=v,u=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qc).addScaledVector(jo,p),u}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){Yc.subVectors(e,t),Qo.subVectors(i,t),Zc.crossVectors(Yc,Qo);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let c=a*this.direction.dot(Qo.crossVectors(Qi,Qo));if(c<0)return null;let l=a*this.direction.dot(Yc.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(Zc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,p,u,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,p,u,x,v,m)}set(t,e,i,s,r,o,a,c,l,h,f,p,u,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,x=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+x*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=x+u*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,u=c*f,x=l*h,v=l*f;e[0]=p+v*a,e[4]=x*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-x,e[6]=v+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,u=c*f,x=l*h,v=l*f;e[0]=p-v*a,e[4]=-o*f,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,u=o*f,x=a*h,v=a*f;e[0]=c*h,e[4]=x*l-u,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=u*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,u=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=v-p*f,e[8]=x*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+x,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*c,u=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+v,e[5]=o*h,e[9]=u*f-x,e[2]=x*f-u,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,bm)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ts.crossVectors(i,Pn),ts.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ts.crossVectors(i,Pn)),ts.normalize(),ta.crossVectors(Pn,ts),s[0]=ts.x,s[4]=ta.x,s[8]=Pn.x,s[1]=ts.y,s[5]=ta.y,s[9]=Pn.y,s[2]=ts.z,s[6]=ta.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],x=i[2],v=i[6],m=i[10],d=i[14],M=i[3],y=i[7],_=i[11],R=i[15],A=s[0],I=s[4],P=s[8],E=s[12],S=s[1],D=s[5],w=s[9],F=s[13],N=s[2],q=s[6],B=s[10],tt=s[14],Y=s[3],at=s[7],ht=s[11],gt=s[15];return r[0]=o*A+a*S+c*N+l*Y,r[4]=o*I+a*D+c*q+l*at,r[8]=o*P+a*w+c*B+l*ht,r[12]=o*E+a*F+c*tt+l*gt,r[1]=h*A+f*S+p*N+u*Y,r[5]=h*I+f*D+p*q+u*at,r[9]=h*P+f*w+p*B+u*ht,r[13]=h*E+f*F+p*tt+u*gt,r[2]=x*A+v*S+m*N+d*Y,r[6]=x*I+v*D+m*q+d*at,r[10]=x*P+v*w+m*B+d*ht,r[14]=x*E+v*F+m*tt+d*gt,r[3]=M*A+y*S+_*N+R*Y,r[7]=M*I+y*D+_*q+R*at,r[11]=M*P+y*w+_*B+R*ht,r[15]=M*E+y*F+_*tt+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*p+i*l*p+s*a*u-i*c*u)+v*(+e*c*u-e*l*p+r*o*p-s*o*u+s*l*h-r*c*h)+m*(+e*l*f-e*a*u-r*o*f+i*o*u+r*a*h-i*l*h)+d*(-s*a*h-e*c*f+e*a*p+s*o*f-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],x=t[12],v=t[13],m=t[14],d=t[15],M=f*m*l-v*p*l+v*c*u-a*m*u-f*c*d+a*p*d,y=x*p*l-h*m*l-x*c*u+o*m*u+h*c*d-o*p*d,_=h*v*l-x*f*l+x*a*u-o*v*u-h*a*d+o*f*d,R=x*f*c-h*v*c-x*a*p+o*v*p+h*a*m-o*f*m,A=e*M+i*y+s*_+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=M*I,t[1]=(v*p*r-f*m*r-v*s*u+i*m*u+f*s*d-i*p*d)*I,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*I,t[3]=(f*c*r-a*p*r-f*s*l+i*p*l+a*s*u-i*c*u)*I,t[4]=y*I,t[5]=(h*m*r-x*p*r+x*s*u-e*m*u-h*s*d+e*p*d)*I,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*I,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*u+e*c*u)*I,t[8]=_*I,t[9]=(x*f*r-h*v*r-x*i*u+e*v*u+h*i*d-e*f*d)*I,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*d+e*a*d)*I,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*u-e*a*u)*I,t[12]=R*I,t[13]=(h*v*s-x*f*s+x*i*p-e*v*p-h*i*m+e*f*m)*I,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*I,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*p+e*a*p)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,u=r*h,x=r*f,v=o*h,m=o*f,d=a*f,M=c*l,y=c*h,_=c*f,R=i.x,A=i.y,I=i.z;return s[0]=(1-(v+d))*R,s[1]=(u+_)*R,s[2]=(x-y)*R,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(p+d))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(x+y)*I,s[9]=(m-M)*I,s[10]=(1-(p+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,h=1/o,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ri){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),u,x;if(a===Ri)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ca)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),p=(e+t)*l,u=(i+s)*h,x,v;if(a===Ri)x=(o+r)*f,v=-2*f;else if(a===Ca)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new U,Zn=new de,Sm=new U(0,0,0),bm=new U(1,1,1),ts=new U,ta=new U,Pn=new U,ff=new de,df=new an,tn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Em=0,pf=new U,or=new an,bi=new de,ea=new U,to=new U,Tm=new U,wm=new an,mf=new U(1,0,0),gf=new U(0,1,0),xf=new U(0,0,1),_f={type:"added"},Am={type:"removed"},ar={type:"childadded",child:null},Jc={type:"childremoved",child:null},gn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new tn,i=new an,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new te}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(to,ea,this.up):bi.lookAt(ea,to,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(bi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new U(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new U,Ei=new U,$c=new U,Ti=new U,cr=new U,lr=new U,vf=new U,Kc=new U,jc=new U,Qc=new U,tl=new qe,el=new qe,nl=new qe,Ps=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),Ei.subVectors(i,e),$c.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Ei),c=Jn.dot($c),l=Ei.dot(Ei),h=Ei.dot($c),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(l*c-a*h)*p,x=(o*h-a*c)*p;return r.set(1-u-x,x,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,i),nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(el,r.y),o.addScaledVector(nl,r.z),o}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,i),lr.subVectors(r,i),Kc.subVectors(t,i);let c=cr.dot(Kc),l=lr.dot(Kc);if(c<=0&&l<=0)return e.copy(i);jc.subVectors(t,s);let h=cr.dot(jc),f=lr.dot(jc);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(cr,o);Qc.subVectors(t,r);let u=cr.dot(Qc),x=lr.dot(Qc);if(x>=0&&u<=x)return e.copy(r);let v=u*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(lr,a);let m=h*x-u*f;if(m<=0&&f-h>=0&&u-x>=0)return vf.subVectors(r,s),a=(f-h)/(f-h+(u-x)),e.copy(s).addScaledVector(vf,a);let d=1/(m+v+p);return o=v*d,a=p*d,e.copy(i).addScaledVector(cr,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},na={h:0,s:0,l:0};function il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=pm(t,1),e=un(e,0,1),i=un(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return xe.fromWorkingColorSpace(mn.copy(this),t),Math.round(un(mn.r*255,0,255))*65536+Math.round(un(mn.g*255,0,255))*256+Math.round(un(mn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=An){xe.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(na);let i=kc(es.h,na.h,e),s=kc(es.s,na.s,e),r=kc(es.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Zt;Zt.NAMES=_d;var Rm=0,Di=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Pr(),this.name="",this.blending=xr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=lo,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xl&&(i.blendSrc=this.blendSrc),this.blendDst!==lo&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new U,ia=new ct,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=wn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nf&&(t.usage=this.usage),t}};var wr=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cm=0,Bn=new de,sl=new gn,hr=new U,Ln=new Li,eo=new Li,on=new U,Oe=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Ar:wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Ln.min,eo.min),Ln.expandByPoint(on),on.addVectors(Ln.max,eo.max),Ln.expandByPoint(on)):(Ln.expandByPoint(eo.min),Ln.expandByPoint(eo.max))}Ln.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(t,l),on.add(hr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new U,c[P]=new U;let l=new U,h=new U,f=new U,p=new ct,u=new ct,x=new ct,v=new U,m=new U;function d(P,E,S){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,E),x.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(p),x.sub(p);let D=1/(u.x*x.y-x.x*u.y);isFinite(D)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(D),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-x.x).multiplyScalar(D),a[P].add(v),a[E].add(v),a[S].add(v),c[P].add(m),c[E].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,E=M.length;P<E;++P){let S=M[P],D=S.start,w=S.count;for(let F=D,N=D+w;F<N;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new U,_=new U,R=new U,A=new U;function I(P){R.fromBufferAttribute(s,P),A.copy(R);let E=a[P];y.copy(E),y.sub(R.multiplyScalar(R.dot(E))).normalize(),_.crossVectors(A,E);let D=_.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,E=M.length;P<E;++P){let S=M[P],D=S.start,w=S.count;for(let F=D,N=D+w;F<N;F+=3)I(t.getX(F+0)),I(t.getX(F+1)),I(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let p=0,u=t.count;p<u;p+=3){let x=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),u=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let d=0;d<h;d++)p[x++]=l[u++]}return new Ge(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new de,Ts=new Da,sa=new ls,Mf=new U,ra=new U,oa=new U,aa=new U,rl=new U,ca=new U,Sf=new U,la=new U,ee=class extends gn{constructor(t=new Oe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(rl.fromBufferAttribute(f,t),o?ca.addScaledVector(rl,h):ca.addScaledVector(rl.sub(e),h))}e.add(ca)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(sa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(sa,Mf)===null||Ts.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(yf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=o[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,R=y;_<R;_+=3){let A=a.getX(_),I=a.getX(_+1),P=a.getX(_+2);s=ha(this,d,t,i,l,h,f,A,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=x,d=v;m<d;m+=3){let M=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=ha(this,o,t,i,l,h,f,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=o[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,R=y;_<R;_+=3){let A=_,I=_+1,P=_+2;s=ha(this,d,t,i,l,h,f,A,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=x,d=v;m<d;m+=3){let M=m,y=m+1,_=m+2;s=ha(this,o,t,i,l,h,f,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Im(n,t,e,i,s,r,o,a){let c;if(t.side===fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===as,a),c===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:n}}function ha(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ra),n.getVertexPosition(c,oa),n.getVertexPosition(l,aa);let h=Im(n,t,e,i,ra,oa,aa,Sf);if(h){let f=new U;Ps.getBarycoord(Sf,ra,oa,aa,f),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,c,l,f,new ct)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,c,l,f,new ct)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new U,materialIndex:0};Ps.getNormal(ra,oa,aa,p.normal),h.face=p,h.barycoord=f}return h}var hi=class n extends Oe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,u=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function x(v,m,d,M,y,_,R,A,I,P,E){let S=_/I,D=R/P,w=_/2,F=R/2,N=A/2,q=I+1,B=P+1,tt=0,Y=0,at=new U;for(let ht=0;ht<B;ht++){let gt=ht*D-F;for(let Jt=0;Jt<q;Jt++){let be=Jt*S-w;at[v]=be*M,at[m]=gt*y,at[d]=N,l.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[d]=A>0?1:-1,h.push(at.x,at.y,at.z),f.push(Jt/I),f.push(1-ht/P),tt+=1}}for(let ht=0;ht<P;ht++)for(let gt=0;gt<I;gt++){let Jt=p+gt+q*ht,be=p+gt+q*(ht+1),Q=p+(gt+1)+q*(ht+1),ut=p+(gt+1)+q*ht;c.push(Jt,be,ut),c.push(be,Q,ut),Y+=6}a.addGroup(u,Y,E),u+=Y,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Pm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Lm={clone:Rr,merge:vn},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Na=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new U,bf=new ct,Ef=new ct,yn=class extends Na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eh*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Ef),e.subVectors(Ef,bf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,fr=1,rh=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new yn(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new yn(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new yn(ur,fr,t,e);a.layers=this.layers,this.add(a);let c=new yn(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new yn(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fa=class extends Cn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oh=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ss});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Us&&(e.minFilter=ci),new rh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ol=new U,Nm=new U,Fm=new te,Ai=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ol.subVectors(i,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fm.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new ls,ua=new U,fo=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],p=s[7],u=s[8],x=s[9],v=s[10],m=s[11],d=s[12],M=s[13],y=s[14],_=s[15];if(i[0].setComponents(c-r,p-l,m-u,_-d).normalize(),i[1].setComponents(c+r,p+l,m+u,_+d).normalize(),i[2].setComponents(c+o,p+h,m+x,_+M).normalize(),i[3].setComponents(c-o,p-h,m-x,_-M).normalize(),i[4].setComponents(c-a,p-f,m-v,_-y).normalize(),e===Ri)i[5].setComponents(c+a,p+f,m+v,_+y).normalize();else if(e===Ca)i[5].setComponents(a,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Om(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,x)=>u.start-x.start);let p=0;for(let u=1;u<f.length;u++){let x=f[p],v=f[u];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,x=f.length;u<x;u++){let v=f[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ui=class n extends Oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,u=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let M=d*p-o;for(let y=0;y<l;y++){let _=y*f-r;x.push(_,-M,0),v.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){let y=M+l*d,_=M+l*(d+1),R=M+1+l*(d+1),A=M+1+l*d;u.push(y,_,A),u.push(_,R,A)}this.setIndex(u),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:km,alphamap_pars_fragment:Hm,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:E0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:w0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:lg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:wg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Ig,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ug,uv_vertex:Ng,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Hg,cube_frag:Vg,depth_vert:Gg,depth_frag:Wg,distanceRGBA_vert:Xg,distanceRGBA_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:$g,meshbasic_vert:Kg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:cx,meshtoon_vert:lx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ai={basic:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:vn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:vn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:vn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:vn([mt.points,mt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:vn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:vn([mt.common,mt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:vn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:vn([mt.sprite,mt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:vn([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:vn([mt.lights,mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ai.physical={uniforms:vn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var fa={r:0,b:0,g:0},As=new tn,xx=new de;function _x(n,t,e,i,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,f=null,p=0,u=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,_=x(M);_===null?d(a,c):_&&_.isColor&&(d(_,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let _=x(y);_&&(_.isCubeTexture||_.mapping===sc)?(h===void 0&&(h=new ee(new hi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Rr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(y.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(As)),h.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ie,(f!==_||p!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,p=_.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ee(new Ui(2,2),new Mn({name:"BackgroundMaterial",uniforms:Rr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,p=_.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,y){M.getRGB(fa,vd(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:m}}function vx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(S,D,w,F,N){let q=!1,B=f(F,w,D);r!==B&&(r=B,l(r.object)),q=u(S,F,w,N),q&&x(S,F,w,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(S,D,w,F),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,D,w){let F=w.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let q=N[D.id];q===void 0&&(q={},N[D.id]=q);let B=q[F];return B===void 0&&(B=p(c()),q[F]=B),B}function p(S){let D=[],w=[],F=[];for(let N=0;N<e;N++)D[N]=0,w[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:w,attributeDivisors:F,object:S,attributes:{},index:null}}function u(S,D,w,F){let N=r.attributes,q=D.attributes,B=0,tt=w.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let ht=N[Y],gt=q[Y];if(gt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function x(S,D,w,F){let N={},q=D.attributes,B=0,tt=w.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let ht=q[Y];ht===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));let gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),N[Y]=gt,B++}r.attributes=N,r.attributesNum=B,r.index=F}function v(){let S=r.newAttributes;for(let D=0,w=S.length;D<w;D++)S[D]=0}function m(S){d(S,0)}function d(S,D){let w=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;w[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),N[S]!==D&&(n.vertexAttribDivisor(S,D),N[S]=D)}function M(){let S=r.newAttributes,D=r.enabledAttributes;for(let w=0,F=D.length;w<F;w++)D[w]!==S[w]&&(n.disableVertexAttribArray(w),D[w]=0)}function y(S,D,w,F,N,q,B){B===!0?n.vertexAttribIPointer(S,D,w,N,q):n.vertexAttribPointer(S,D,w,F,N,q)}function _(S,D,w,F){v();let N=F.attributes,q=w.getAttributes(),B=D.defaultAttributeValues;for(let tt in q){let Y=q[tt];if(Y.location>=0){let at=N[tt];if(at===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){let ht=at.normalized,gt=at.itemSize,Jt=t.get(at);if(Jt===void 0)continue;let be=Jt.buffer,Q=Jt.type,ut=Jt.bytesPerElement,Pt=Q===n.INT||Q===n.UNSIGNED_INT||at.gpuType===Gh;if(at.isInterleavedBufferAttribute){let dt=at.data,Ht=dt.stride,jt=at.offset;if(dt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<Y.locationSize;Yt++)d(Y.location+Yt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Yt=0;Yt<Y.locationSize;Yt++)m(Y.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Yt=0;Yt<Y.locationSize;Yt++)y(Y.location+Yt,gt/Y.locationSize,Q,ht,Ht*ut,(jt+gt/Y.locationSize*Yt)*ut,Pt)}else{if(at.isInstancedBufferAttribute){for(let dt=0;dt<Y.locationSize;dt++)d(Y.location+dt,at.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt);n.bindBuffer(n.ARRAY_BUFFER,be);for(let dt=0;dt<Y.locationSize;dt++)y(Y.location+dt,gt/Y.locationSize,Q,ht,gt*ut,gt/Y.locationSize*dt*ut,Pt)}}else if(B!==void 0){let ht=B[tt];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(Y.location,ht);break;case 3:n.vertexAttrib3fv(Y.location,ht);break;case 4:n.vertexAttrib4fv(Y.location,ht);break;default:n.vertexAttrib1fv(Y.location,ht)}}}}M()}function R(){P();for(let S in i){let D=i[S];for(let w in D){let F=D[w];for(let N in F)h(F[N].object),delete F[N];delete D[w]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let w in D){let F=D[w];for(let N in F)h(F[N].object),delete F[N];delete D[w]}delete i[S.id]}function I(S){for(let D in i){let w=i[D];if(w[S.id]===void 0)continue;let F=w[S.id];for(let N in F)h(F[N].object),delete F[N];delete w[S.id]}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function yx(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let x=0;x<f;x++)u+=h[x];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let x=0;for(let v=0;v<f;v++)x+=h[v]*p[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==$n&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ii&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==li&&!P)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function Sx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ai,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,y=M*4,_=d.clippingState||null;c.value=_,_=h(x,p,y,u);for(let R=0;R!==y;++R)_[R]=e[R];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=u+v*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=u;y!==v;++y,_+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function bx(n){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=Sr:a===wl&&(o.mapping=br),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tl||a===wl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Oa=class extends Na{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mr=4,Tf=[.125,.215,.35,.446,.526,.582],Ls=20,al=new Oa,wf=new Zt,cl=null,ll=0,hl=0,ul=!1,Cs=(1+Math.sqrt(5))/2,dr=1/Cs,Af=[new U(-Cs,dr,0),new U(Cs,dr,0),new U(-dr,0,Cs),new U(dr,0,Cs),new U(0,Cs,-dr),new U(0,Cs,dr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){cl=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,ll,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:To,format:$n,colorSpace:Ir,depthBuffer:!1},s=Rf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(r)),this._blurMaterial=Tx(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,i,s){let a=new yn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(wf),h.toneMapping=rs,h.autoClear=!1;let u=new Ye({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new ee(new hi,u),v=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,v=!0):(u.color.copy(wf),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):M===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;da(s,M*y,d>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,al)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Af[(s-r-1)%Af.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ls-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let d=[],M=0;for(let I=0;I<Ls;++I){let P=I/v,E=Math.exp(-P*P/2);d.push(E),I===0?M+=E:I<m&&(M+=2*E)}for(let I=0;I<d.length;I++)d[I]=d[I]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-i;let _=this._sizeLods[s],R=3*_*(s>y-mr?s-y+mr:0),A=4*(this._cubeSize-_);da(e,R,A,3*_,2*_),c.setRenderTarget(e),c.render(f,al)}};function Ex(n){let t=[],e=[],i=[],s=n,r=n-mr+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-mr?c=Tf[o-n+mr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,x=6,v=3,m=2,d=1,M=new Float32Array(v*x*u),y=new Float32Array(m*x*u),_=new Float32Array(d*x*u);for(let A=0;A<u;A++){let I=A%3*2/3-1,P=A>2?0:-1,E=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(E,v*x*A),y.set(p,m*x*A);let S=[A,A,A,A,A,A];_.set(S,d*x*A)}let R=new Oe;R.setAttribute("position",new Ge(M,v)),R.setAttribute("uv",new Ge(y,m)),R.setAttribute("faceIndex",new Ge(_,d)),t.push(R),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rf(n,t,e){let i=new Pi(n,t,e);return i.texture.mapping=sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Tx(n,t,e){let i=new Float32Array(Ls),s=new U(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Cf(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function If(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function wx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Tl||c===wl,h=c===Sr||c===br;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ba(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ba(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ax(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let v=p.morphAttributes[x];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",o),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let x in u){let v=u[x];for(let m=0,d=v.length;m<d;m++)t.update(v[m],n.ARRAY_BUFFER)}}function l(f){let p=[],u=f.index,x=f.attributes.position,v=0;if(u!==null){let M=u.array;v=u.version;for(let y=0,_=M.length;y<_;y+=3){let R=M[y+0],A=M[y+1],I=M[y+2];p.push(R,A,A,I,I,R)}}else if(x!==void 0){let M=x.array;v=x.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let R=y+0,A=y+1,I=y+2;p.push(R,A,A,I,I,R)}}else return;let m=new(xd(p)?Ar:wr)(p,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Cx(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){n.drawElements(i,u,r,p*o),e.update(u,i,1)}function l(p,u,x){x!==0&&(n.drawElementsInstanced(i,u,r,p*o,x),e.update(u,i,x))}function h(p,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,x);let m=0;for(let d=0;d<x;d++)m+=u[d];e.update(m,i,1)}function f(p,u,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,u[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,v,0,x);let d=0;for(let M=0;M<x;M++)d+=u[M]*v[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ix(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,t,e){let i=new WeakMap,s=new qe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let E=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;u===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*R*4*f),I=new La(A,_,R,f);I.type=li,I.needsUpdate=!0;let P=y*4;for(let S=0;S<f;S++){let D=m[S],w=d[S],F=M[S],N=_*R*4*S;for(let q=0;q<D.count;q++){let B=q*P;u===!0&&(s.fromBufferAttribute(D,q),A[N+B+0]=s.x,A[N+B+1]=s.y,A[N+B+2]=s.z,A[N+B+3]=0),x===!0&&(s.fromBufferAttribute(w,q),A[N+B+4]=s.x,A[N+B+5]=s.y,A[N+B+6]=s.z,A[N+B+7]=0),v===!0&&(s.fromBufferAttribute(F,q),A[N+B+8]=s.x,A[N+B+9]=s.y,A[N+B+10]=s.z,A[N+B+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new ct(_,R)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let x=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Lx(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var za=class extends Cn{constructor(t,e,i,s,r,o,a,c,l,h=_r){if(h!==_r&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===_r&&(i=Ns),i===void 0&&h===Tr&&(i=Er),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new Cn,Pf=new za(1,1),Sd=new La,bd=new sh,Ed=new Fa,Lf=[],Df=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function Lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ac(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),nn(e,i)}}function Bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),nn(e,i)}}function zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Uf.set(i),n.uniformMatrix4fv(this.addr,!1,Uf),nn(e,i)}}function kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=gd,r=Pf):r=Md,e.setTexture2D(t||r,s)}function Jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bd,s)}function $x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ed,s)}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sd,s)}function jx(n){switch(n){case 5126:return Dx;case 35664:return Ux;case 35665:return Nx;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(n,t){n.uniform1fv(this.addr,t)}function t_(n,t){let e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function e_(n,t){let e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function i_(n,t){let e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s_(n,t){let e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r_(n,t){let e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function o_(n,t){n.uniform1iv(this.addr,t)}function a_(n,t){n.uniform2iv(this.addr,t)}function c_(n,t){n.uniform3iv(this.addr,t)}function l_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function u_(n,t){n.uniform2uiv(this.addr,t)}function f_(n,t){n.uniform3uiv(this.addr,t)}function d_(n,t){n.uniform4uiv(this.addr,t)}function p_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Md,r[o])}function m_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function g_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function x_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sd,r[o])}function __(n){switch(n){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function v_(n,t,e){let i=n.name,s=i.length;for(fl.lastIndex=0;;){let r=fl.exec(i),o=fl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Of(e,l===void 0?new ah(a,n,t):new ch(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new lh(a),Of(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var y_=37297,M_=0;function S_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zf=new te;function b_(n){xe._getMatrix(zf,xe.workingColorSpace,n);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case rc:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+S_(n.getShaderSource(t),o)}else return s}function E_(n,t){let e=b_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T_(n,t){let e;switch(t){case $p:e="Linear";break;case Kp:e="Reinhard";break;case jp:e="Cineon";break;case Qp:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new U;function w_(){xe.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function R_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ro(n){return n!==""}function Hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(I_,L_)}var P_=new Map;function L_(n,t){let e=he[t];if(e===void 0){let i=P_.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(D_,U_)}function U_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function F_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function B_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zp:t="ENVMAP_BLENDING_MIX";break;case Jp:t="ENVMAP_BLENDING_ADD";break}return t}function z_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function k_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=N_(e),l=F_(e),h=O_(e),f=B_(e),p=z_(e),u=A_(e),x=R_(r),v=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ro).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ro).join(`
`),d.length>0&&(d+=`
`)):(m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),d=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?he.tonemapping_pars_fragment:"",e.toneMapping!==rs?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),w_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=hh(o),o=Hf(o,e),o=Vf(o,e),a=hh(a),a=Hf(a,e),a=Vf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=M+m+o,_=M+d+a,R=Bf(s,s.VERTEX_SHADER,y),A=Bf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(D){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(A).trim(),q=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,A);else{let tt=kf(s,R,"vertex"),Y=kf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+w+`
`+tt+`
`+Y)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(F===""||N==="")&&(B=!1);B&&(D.diagnostics={runnable:q,programLog:w,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:d}})}s.deleteShader(R),s.deleteShader(A),P=new yr(s,v),E=C_(s,v)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,y_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}var H_=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fh(t),e.set(t,i)),i}},fh=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function V_(n,t,e,i,s,r,o){let a=new Ua,c=new uh,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,D,w,F){let N=w.fog,q=F.geometry,B=E.isMeshStandardMaterial?w.environment:null,tt=(E.isMeshStandardMaterial?e:t).get(E.envMap||B),Y=tt&&tt.mapping===sc?tt.image.height:null,at=x[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));let ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ht!==void 0?ht.length:0,Jt=0;q.morphAttributes.position!==void 0&&(Jt=1),q.morphAttributes.normal!==void 0&&(Jt=2),q.morphAttributes.color!==void 0&&(Jt=3);let be,Q,ut,Pt;if(at){let Ae=ai[at];be=Ae.vertexShader,Q=Ae.fragmentShader}else be=E.vertexShader,Q=E.fragmentShader,c.update(E),ut=c.getVertexShaderID(E),Pt=c.getFragmentShaderID(E);let dt=n.getRenderTarget(),Ht=n.state.buffers.depth.getReversed(),jt=F.isInstancedMesh===!0,Yt=F.isBatchedMesh===!0,ge=!!E.map,it=!!E.matcap,lt=!!tt,L=!!E.aoMap,Ot=!!E.lightMap,rt=!!E.bumpMap,At=!!E.normalMap,pt=!!E.displacementMap,Gt=!!E.emissiveMap,Tt=!!E.metalnessMap,C=!!E.roughnessMap,b=E.anisotropy>0,H=E.clearcoat>0,K=E.dispersion>0,st=E.iridescence>0,j=E.sheen>0,Dt=E.transmission>0,_t=b&&!!E.anisotropyMap,wt=H&&!!E.clearcoatMap,fe=H&&!!E.clearcoatNormalMap,ot=H&&!!E.clearcoatRoughnessMap,Ct=st&&!!E.iridescenceMap,Wt=st&&!!E.iridescenceThicknessMap,$t=j&&!!E.sheenColorMap,It=j&&!!E.sheenRoughnessMap,me=!!E.specularMap,le=!!E.specularColorMap,Le=!!E.specularIntensityMap,O=Dt&&!!E.transmissionMap,vt=Dt&&!!E.thicknessMap,$=!!E.gradientMap,nt=!!E.alphaMap,bt=E.alphaTest>0,yt=!!E.alphaHash,se=!!E.extensions,Xe=rs;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let dn={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:be,fragmentShader:Q,defines:E.defines,customVertexShaderID:ut,customFragmentShaderID:Pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Yt,batchingColor:Yt&&F._colorsTexture!==null,instancing:jt,instancingColor:jt&&F.instanceColor!==null,instancingMorph:jt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ir,alphaToCoverage:!!E.alphaToCoverage,map:ge,matcap:it,envMap:lt,envMapMode:lt&&tt.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Ot,bumpMap:rt,normalMap:At,displacementMap:p&&pt,emissiveMap:Gt,normalMapObjectSpace:At&&E.normalMapType===om,normalMapTangentSpace:At&&E.normalMapType===$h,metalnessMap:Tt,roughnessMap:C,anisotropy:b,anisotropyMap:_t,clearcoat:H,clearcoatMap:wt,clearcoatNormalMap:fe,clearcoatRoughnessMap:ot,dispersion:K,iridescence:st,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:j,sheenColorMap:$t,sheenRoughnessMap:It,specularMap:me,specularColorMap:le,specularIntensityMap:Le,transmission:Dt,transmissionMap:O,thicknessMap:vt,gradientMap:$,opaque:E.transparent===!1&&E.blending===xr&&E.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:yt,combine:E.combine,mapUv:ge&&v(E.map.channel),aoMapUv:L&&v(E.aoMap.channel),lightMapUv:Ot&&v(E.lightMap.channel),bumpMapUv:rt&&v(E.bumpMap.channel),normalMapUv:At&&v(E.normalMap.channel),displacementMapUv:pt&&v(E.displacementMap.channel),emissiveMapUv:Gt&&v(E.emissiveMap.channel),metalnessMapUv:Tt&&v(E.metalnessMap.channel),roughnessMapUv:C&&v(E.roughnessMap.channel),anisotropyMapUv:_t&&v(E.anisotropyMap.channel),clearcoatMapUv:wt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(E.sheenRoughnessMap.channel),specularMapUv:me&&v(E.specularMap.channel),specularColorMapUv:le&&v(E.specularColorMap.channel),specularIntensityMapUv:Le&&v(E.specularIntensityMap.channel),transmissionMapUv:O&&v(E.transmissionMap.channel),thicknessMapUv:vt&&v(E.thicknessMap.channel),alphaMapUv:nt&&v(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(At||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(ge||nt),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ht,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Jt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ge&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===Ie,decodeVideoTextureEmissive:Gt&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===Ie,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rn,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:se&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&E.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return dn.vertexUv1s=l.has(1),dn.vertexUv2s=l.has(2),dn.vertexUv3s=l.has(3),l.clear(),dn}function d(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(M(S,E),y(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let S=x[E.type],D;if(S){let w=ai[S];D=Lm.clone(w.uniforms)}else D=E.uniforms;return D}function R(E,S){let D;for(let w=0,F=h.length;w<F;w++){let N=h[w];if(N.cacheKey===S){D=N,++D.usedTimes;break}}return D===void 0&&(D=new k_(n,S,E,r),h.push(D)),D}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function I(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:P}}function G_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,u,x,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:x,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,p,u,x,v,m){let d=o(f,p,u,x,v,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function c(f,p,u,x,v,m){let d=o(f,p,u,x,v,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||W_),i.length>1&&i.sort(p||Xf),s.length>1&&s.sort(p||Xf)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new qf,n.set(i,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z_=0;function J_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $_(n){let t=new q_,e=Y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new de,o=new de;function a(l){let h=0,f=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let u=0,x=0,v=0,m=0,d=0,M=0,y=0,_=0,R=0,A=0,I=0;l.sort(J_);for(let E=0,S=l.length;E<S;E++){let D=l[E],w=D.color,F=D.intensity,N=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=w.r*F,f+=w.g*F,p+=w.b*F;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],F);I++}else if(D.isDirectionalLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,Y=e.get(D);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=D.shadow.matrix,M++}i.directional[u]=B,u++}else if(D.isSpotLight){let B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(w).multiplyScalar(F),B.distance=N,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[v]=B;let tt=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,tt.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[v]=tt.matrix,D.castShadow){let Y=e.get(D);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=q,_++}v++}else if(D.isRectAreaLight){let B=t.get(D);B.color.copy(w).multiplyScalar(F),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=B,m++}else if(D.isPointLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let tt=D.shadow,Y=e.get(D);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=q,i.pointShadowMatrix[x]=D.shadow.matrix,y++}i.point[x]=B,x++}else if(D.isHemisphereLight){let B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(F),B.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[d]=B,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==u||P.pointLength!==x||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,P.directionalLength=u,P.pointLength=x,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=I,i.version=Z_++)}function c(l,h){let f=0,p=0,u=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let y=l[d];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Yf(n){let t=new $_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function K_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yf(n),t.set(s,[a])):r>=o.length?(a=new Yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dh=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function tv(n,t,e){let i=new fo,s=new ct,r=new ct,o=new qe,a=new dh({depthPacking:rm}),c=new ph,l={},h=e.maxTextureSize,f={[as]:fn,[fn]:as,[Rn]:Rn},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:j_,fragmentShader:Q_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let x=new Oe;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let d=this.type;this.render=function(A,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),w=n.state;w.setBlending(ss),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let F=d!==wi&&this.type===wi,N=d===wi&&this.type!==wi;for(let q=0,B=A.length;q<B;q++){let tt=A[q],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let at=Y.getFrameExtents();if(s.multiply(at),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,Y.mapSize.y=r.y)),Y.map===null||F===!0||N===!0){let gt=this.type!==wi?{minFilter:Dn,magFilter:Dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Pi(s.x,s.y,gt),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let ht=Y.getViewportCount();for(let gt=0;gt<ht;gt++){let Jt=Y.getViewport(gt);o.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),w.viewport(o),Y.updateMatrices(tt,gt),i=Y.getFrustum(),_(I,P,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===wi&&M(Y,P),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,D)};function M(A,I){let P=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pi(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,P,p,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,P,u,v,null)}function y(A,I,P,E){let S=null,D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let w=S.uuid,F=I.uuid,N=l[w];N===void 0&&(N={},l[w]=N);let q=N[F];q===void 0&&(q=S.clone(),N[F]=q,I.addEventListener("dispose",R)),S=q}if(S.visible=I.visible,S.wireframe=I.wireframe,E===wi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let w=n.properties.get(S);w.light=P}return S}function _(A,I,P,E,S){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let F=t.update(A),N=A.material;if(Array.isArray(N)){let q=F.groups;for(let B=0,tt=q.length;B<tt;B++){let Y=q[B],at=N[Y.materialIndex];if(at&&at.visible){let ht=y(A,at,E,S);A.onBeforeShadow(n,A,I,P,F,ht,Y),n.renderBufferDirect(P,null,F,ht,A,Y),A.onAfterShadow(n,A,I,P,F,ht,Y)}}}else if(N.visible){let q=y(A,N,E,S);A.onBeforeShadow(n,A,I,P,F,q,null),n.renderBufferDirect(P,null,F,q,A,null),A.onAfterShadow(n,A,I,P,F,q,null)}}let w=A.children;for(let F=0,N=w.length;F<N;F++)_(w[F],I,P,E,S)}function R(A){A.target.removeEventListener("dispose",R);for(let P in l){let E=l[P],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var ev={[_l]:vl,[yl]:bl,[Ml]:El,[Mr]:Sl,[vl]:_l,[bl]:yl,[El]:Ml,[Sl]:Mr};function nv(n,t){function e(){let O=!1,vt=new qe,$=null,nt=new qe(0,0,0,0);return{setMask:function(bt){$!==bt&&!O&&(n.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){O=bt},setClear:function(bt,yt,se,Xe,dn){dn===!0&&(bt*=Xe,yt*=Xe,se*=Xe),vt.set(bt,yt,se,Xe),nt.equals(vt)===!1&&(n.clearColor(bt,yt,se,Xe),nt.copy(vt))},reset:function(){O=!1,$=null,nt.set(-1,0,0,0)}}}function i(){let O=!1,vt=!1,$=null,nt=null,bt=null;return{setReversed:function(yt){if(vt!==yt){let se=t.get("EXT_clip_control");vt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let Xe=bt;bt=null,this.setClear(Xe)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?dt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(yt){$!==yt&&!O&&(n.depthMask(yt),$=yt)},setFunc:function(yt){if(vt&&(yt=ev[yt]),nt!==yt){switch(yt){case _l:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=yt}},setLocked:function(yt){O=yt},setClear:function(yt){bt!==yt&&(vt&&(yt=1-yt),n.clearDepth(yt),bt=yt)},reset:function(){O=!1,$=null,nt=null,bt=null,vt=!1}}}function s(){let O=!1,vt=null,$=null,nt=null,bt=null,yt=null,se=null,Xe=null,dn=null;return{setTest:function(Ae){O||(Ae?dt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ae){vt!==Ae&&!O&&(n.stencilMask(Ae),vt=Ae)},setFunc:function(Ae,Xn,vi){($!==Ae||nt!==Xn||bt!==vi)&&(n.stencilFunc(Ae,Xn,vi),$=Ae,nt=Xn,bt=vi)},setOp:function(Ae,Xn,vi){(yt!==Ae||se!==Xn||Xe!==vi)&&(n.stencilOp(Ae,Xn,vi),yt=Ae,se=Xn,Xe=vi)},setLocked:function(Ae){O=Ae},setClear:function(Ae){dn!==Ae&&(n.clearStencil(Ae),dn=Ae)},reset:function(){O=!1,vt=null,$=null,nt=null,bt=null,yt=null,se=null,Xe=null,dn=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],x=null,v=!1,m=null,d=null,M=null,y=null,_=null,R=null,A=null,I=new Zt(0,0,0),P=0,E=!1,S=null,D=null,w=null,F=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,tt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=tt>=2);let at=null,ht={},gt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),be=new qe().fromArray(gt),Q=new qe().fromArray(Jt);function ut(O,vt,$,nt){let bt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(O,yt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<$;se++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(vt+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return yt}let Pt={};Pt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(Mr),rt(!1),At(Ju),dt(n.CULL_FACE),L(ss);function dt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Ht(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function jt(O,vt){return f[O]!==vt?(n.bindFramebuffer(O,vt),f[O]=vt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Yt(O,vt){let $=u,nt=!1;if(O){$=p.get(vt),$===void 0&&($=[],p.set(vt,$));let bt=O.textures;if($.length!==bt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,se=bt.length;yt<se;yt++)$[yt]=n.COLOR_ATTACHMENT0+yt;$.length=bt.length,nt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,nt=!0);nt&&n.drawBuffers($)}function ge(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let it={[Is]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};it[Up]=n.MIN,it[Np]=n.MAX;let lt={[Fp]:n.ZERO,[Hh]:n.ONE,[Op]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[Bp]:n.ONE_MINUS_SRC_COLOR,[lo]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function L(O,vt,$,nt,bt,yt,se,Xe,dn,Ae){if(O===ss){v===!0&&(Ht(n.BLEND),v=!1);return}if(v===!1&&(dt(n.BLEND),v=!0),O!==kh){if(O!==m||Ae!==E){if((d!==Is||_!==Is)&&(n.blendEquation(n.FUNC_ADD),d=Is,_=Is),Ae)switch(O){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,R=null,A=null,I.set(0,0,0),P=0,m=O,E=Ae}return}bt=bt||vt,yt=yt||$,se=se||nt,(vt!==d||bt!==_)&&(n.blendEquationSeparate(it[vt],it[bt]),d=vt,_=bt),($!==M||nt!==y||yt!==R||se!==A)&&(n.blendFuncSeparate(lt[$],lt[nt],lt[yt],lt[se]),M=$,y=nt,R=yt,A=se),(Xe.equals(I)===!1||dn!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,dn),I.copy(Xe),P=dn),m=O,E=!1}function Ot(O,vt){O.side===Rn?Ht(n.CULL_FACE):dt(n.CULL_FACE);let $=O.side===fn;vt&&($=!$),rt($),O.blending===xr&&O.transparent===!1?L(ss):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let nt=O.stencilWrite;a.setTest(nt),nt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function At(O){O!==Cp?(dt(n.CULL_FACE),O!==D&&(O===Ju?n.cullFace(n.BACK):O===Ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),D=O}function pt(O){O!==w&&(B&&n.lineWidth(O),w=O)}function Gt(O,vt,$){O?(dt(n.POLYGON_OFFSET_FILL),(F!==vt||N!==$)&&(n.polygonOffset(vt,$),F=vt,N=$)):Ht(n.POLYGON_OFFSET_FILL)}function Tt(O){O?dt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function C(O){O===void 0&&(O=n.TEXTURE0+q-1),at!==O&&(n.activeTexture(O),at=O)}function b(O,vt,$){$===void 0&&(at===null?$=n.TEXTURE0+q-1:$=at);let nt=ht[$];nt===void 0&&(nt={type:void 0,texture:void 0},ht[$]=nt),(nt.type!==O||nt.texture!==vt)&&(at!==$&&(n.activeTexture($),at=$),n.bindTexture(O,vt||Pt[O]),nt.type=O,nt.texture=vt)}function H(){let O=ht[at];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(O){be.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),be.copy(O))}function It(O){Q.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function me(O,vt){let $=l.get(vt);$===void 0&&($=new WeakMap,l.set(vt,$));let nt=$.get(O);nt===void 0&&(nt=n.getUniformBlockIndex(vt,O.name),$.set(O,nt))}function le(O,vt){let nt=l.get(vt).get(O);c.get(vt)!==nt&&(n.uniformBlockBinding(vt,nt,O.__bindingPointIndex),c.set(vt,nt))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,ht={},f={},p=new WeakMap,u=[],x=null,v=!1,m=null,d=null,M=null,y=null,_=null,R=null,A=null,I=new Zt(0,0,0),P=0,E=!1,S=null,D=null,w=null,F=null,N=null,be.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ht,bindFramebuffer:jt,drawBuffers:Yt,useProgram:ge,setBlending:L,setMaterial:Ot,setFlipSided:rt,setCullFace:At,setLineWidth:pt,setPolygonOffset:Gt,setScissorTest:Tt,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:K,compressedTexImage3D:st,texImage2D:Ct,texImage3D:Wt,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:fe,texStorage3D:ot,texSubImage2D:j,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:wt,scissor:$t,viewport:It,reset:Le}}function Zf(n,t,e,i){let s=iv(i);switch(e){case hd:return n*t;case fd:return n*t;case dd:return n*t*2;case qh:return n*t/s.components*s.byteLength;case Yh:return n*t/s.components*s.byteLength;case pd:return n*t*2/s.components*s.byteLength;case Zh:return n*t*2/s.components*s.byteLength;case ud:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Jh:return n*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(n,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(n,8)*Math.max(t,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wa:case Jl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case md:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iv(n){switch(n){case Ii:case ad:return{byteLength:1,components:1};case uo:case cd:case To:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case Ns:case Gh:case li:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return u?new OffscreenCanvas(C,b):Ia("canvas")}function v(C,b,H){let K=1,st=Tt(C);if((st.width>H||st.height>H)&&(K=H/Math.max(st.width,st.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(K*st.width),Dt=Math.floor(K*st.height);f===void 0&&(f=x(j,Dt));let _t=b?x(j,Dt):f;return _t.width=j,_t.height=Dt,_t.getContext("2d").drawImage(C,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Dt+")."),_t}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,b,H,K,st=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=b;if(b===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),b===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),b===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),b===n.RGBA){let Dt=st?rc:xe.getTransfer(K);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Dt===Ie?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,b){let H;return C?b===null||b===Ns||b===Er?H=n.DEPTH24_STENCIL8:b===li?H=n.DEPTH32F_STENCIL8:b===uo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ns||b===Er?H=n.DEPTH_COMPONENT24:b===li?H=n.DEPTH_COMPONENT32F:b===uo&&(H=n.DEPTH_COMPONENT16),H}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function I(C){let b=C.target;b.removeEventListener("dispose",I),S(b)}function P(C){let b=i.get(C);if(b.__webglInit===void 0)return;let H=C.source,K=p.get(H);if(K){let st=K[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(C),Object.keys(K).length===0&&p.delete(H)}i.remove(C)}function E(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let H=C.source,K=p.get(H);delete K[b.__cacheKey],o.memory.textures--}function S(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let st=0;st<b.__webglFramebuffer[K].length;st++)n.deleteFramebuffer(b.__webglFramebuffer[K][st]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=C.textures;for(let K=0,st=H.length;K<st;K++){let j=i.get(H[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[K])}i.remove(C)}let D=0;function w(){D=0}function F(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function N(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function q(C,b){let H=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,C,b);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function B(C,b){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Q(H,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function tt(C,b){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Q(H,C,b);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function Y(C,b){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ut(H,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let at={[ho]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},ht={[Dn]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},gt={[am]:n.NEVER,[dm]:n.ALWAYS,[cm]:n.LESS,[gd]:n.LEQUAL,[lm]:n.EQUAL,[fm]:n.GEQUAL,[hm]:n.GREATER,[um]:n.NOTEQUAL};function Jt(C,b){if(b.type===li&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===Oc||b.magFilter===Zo||b.magFilter===Us||b.minFilter===ci||b.minFilter===Oc||b.minFilter===Zo||b.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,at[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,at[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,at[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ht[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dn||b.minFilter!==Zo&&b.minFilter!==Us||b.type===li&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function be(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let K=b.source,st=p.get(K);st===void 0&&(st={},p.set(K,st));let j=N(b);if(j!==C.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[j].usedTimes++;let Dt=st[C.__cacheKey];Dt!==void 0&&(st[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(b)),C.__cacheKey=j,C.__webglTexture=st[j].texture}return H}function Q(C,b,H){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let st=be(C,b),j=b.source;e.bindTexture(K,C.__webglTexture,n.TEXTURE0+H);let Dt=i.get(j);if(j.version!==Dt.__version||st===!0){e.activeTexture(n.TEXTURE0+H);let _t=xe.getPrimaries(xe.workingColorSpace),wt=b.colorSpace===is?null:xe.getPrimaries(b.colorSpace),fe=b.colorSpace===is||_t===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ot=v(b.image,!1,s.maxTextureSize);ot=Gt(b,ot);let Ct=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),$t=y(b.internalFormat,Ct,Wt,b.colorSpace,b.isVideoTexture);Jt(K,b);let It,me=b.mipmaps,le=b.isVideoTexture!==!0,Le=Dt.__version===void 0||st===!0,O=j.dataReady,vt=R(b,ot);if(b.isDepthTexture)$t=_(b.format===Tr,b.type),Le&&(le?e.texStorage2D(n.TEXTURE_2D,1,$t,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,$t,ot.width,ot.height,0,Ct,Wt,null));else if(b.isDataTexture)if(me.length>0){le&&Le&&e.texStorage2D(n.TEXTURE_2D,vt,$t,me[0].width,me[0].height);for(let $=0,nt=me.length;$<nt;$++)It=me[$],le?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,It.width,It.height,Ct,Wt,It.data):e.texImage2D(n.TEXTURE_2D,$,$t,It.width,It.height,0,Ct,Wt,It.data);b.generateMipmaps=!1}else le?(Le&&e.texStorage2D(n.TEXTURE_2D,vt,$t,ot.width,ot.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Ct,Wt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,$t,ot.width,ot.height,0,Ct,Wt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,$t,me[0].width,me[0].height,ot.depth);for(let $=0,nt=me.length;$<nt;$++)if(It=me[$],b.format!==$n)if(Ct!==null)if(le){if(O)if(b.layerUpdates.size>0){let bt=Zf(It.width,It.height,b.format,b.type);for(let yt of b.layerUpdates){let se=It.data.subarray(yt*bt/It.data.BYTES_PER_ELEMENT,(yt+1)*bt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,yt,It.width,It.height,1,Ct,se)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,It.width,It.height,ot.depth,Ct,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,$t,It.width,It.height,ot.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,It.width,It.height,ot.depth,Ct,Wt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,$t,It.width,It.height,ot.depth,0,Ct,Wt,It.data)}else{le&&Le&&e.texStorage2D(n.TEXTURE_2D,vt,$t,me[0].width,me[0].height);for(let $=0,nt=me.length;$<nt;$++)It=me[$],b.format!==$n?Ct!==null?le?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(n.TEXTURE_2D,$,$t,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,It.width,It.height,Ct,Wt,It.data):e.texImage2D(n.TEXTURE_2D,$,$t,It.width,It.height,0,Ct,Wt,It.data)}else if(b.isDataArrayTexture)if(le){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,$t,ot.width,ot.height,ot.depth),O)if(b.layerUpdates.size>0){let $=Zf(ot.width,ot.height,b.format,b.type);for(let nt of b.layerUpdates){let bt=ot.data.subarray(nt*$/ot.data.BYTES_PER_ELEMENT,(nt+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,Ct,Wt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ct,Wt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$t,ot.width,ot.height,ot.depth,0,Ct,Wt,ot.data);else if(b.isData3DTexture)le?(Le&&e.texStorage3D(n.TEXTURE_3D,vt,$t,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ct,Wt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,$t,ot.width,ot.height,ot.depth,0,Ct,Wt,ot.data);else if(b.isFramebufferTexture){if(Le)if(le)e.texStorage2D(n.TEXTURE_2D,vt,$t,ot.width,ot.height);else{let $=ot.width,nt=ot.height;for(let bt=0;bt<vt;bt++)e.texImage2D(n.TEXTURE_2D,bt,$t,$,nt,0,Ct,Wt,null),$>>=1,nt>>=1}}else if(me.length>0){if(le&&Le){let $=Tt(me[0]);e.texStorage2D(n.TEXTURE_2D,vt,$t,$.width,$.height)}for(let $=0,nt=me.length;$<nt;$++)It=me[$],le?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ct,Wt,It):e.texImage2D(n.TEXTURE_2D,$,$t,Ct,Wt,It);b.generateMipmaps=!1}else if(le){if(Le){let $=Tt(ot);e.texStorage2D(n.TEXTURE_2D,vt,$t,$.width,$.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Wt,ot)}else e.texImage2D(n.TEXTURE_2D,0,$t,Ct,Wt,ot);m(b)&&d(K),Dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ut(C,b,H){if(b.image.length!==6)return;let K=be(C,b),st=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let j=i.get(st);if(st.version!==j.__version||K===!0){e.activeTexture(n.TEXTURE0+H);let Dt=xe.getPrimaries(xe.workingColorSpace),_t=b.colorSpace===is?null:xe.getPrimaries(b.colorSpace),wt=b.colorSpace===is||Dt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let nt=0;nt<6;nt++)!fe&&!ot?Ct[nt]=v(b.image[nt],!0,s.maxCubemapSize):Ct[nt]=ot?b.image[nt].image:b.image[nt],Ct[nt]=Gt(b,Ct[nt]);let Wt=Ct[0],$t=r.convert(b.format,b.colorSpace),It=r.convert(b.type),me=y(b.internalFormat,$t,It,b.colorSpace),le=b.isVideoTexture!==!0,Le=j.__version===void 0||K===!0,O=st.dataReady,vt=R(b,Wt);Jt(n.TEXTURE_CUBE_MAP,b);let $;if(fe){le&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,me,Wt.width,Wt.height);for(let nt=0;nt<6;nt++){$=Ct[nt].mipmaps;for(let bt=0;bt<$.length;bt++){let yt=$[bt];b.format!==$n?$t!==null?le?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,$t,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,me,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,$t,It,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,me,yt.width,yt.height,0,$t,It,yt.data)}}}else{if($=b.mipmaps,le&&Le){$.length>0&&vt++;let nt=Tt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,me,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){le?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct[nt].width,Ct[nt].height,$t,It,Ct[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,me,Ct[nt].width,Ct[nt].height,0,$t,It,Ct[nt].data);for(let bt=0;bt<$.length;bt++){let se=$[bt].image[nt].image;le?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,se.width,se.height,$t,It,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,me,se.width,se.height,0,$t,It,se.data)}}else{le?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,$t,It,Ct[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,me,$t,It,Ct[nt]);for(let bt=0;bt<$.length;bt++){let yt=$[bt];le?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,$t,It,yt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,me,$t,It,yt.image[nt])}}}m(b)&&d(n.TEXTURE_CUBE_MAP),j.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Pt(C,b,H,K,st,j){let Dt=r.convert(H.format,H.colorSpace),_t=r.convert(H.type),wt=y(H.internalFormat,Dt,_t,H.colorSpace),fe=i.get(b),ot=i.get(H);if(ot.__renderTarget=b,!fe.__hasExternalTextures){let Ct=Math.max(1,b.width>>j),Wt=Math.max(1,b.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,wt,Ct,Wt,b.depth,0,Dt,_t,null):e.texImage2D(st,j,wt,Ct,Wt,0,Dt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),At(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,st,ot.__webglTexture,0,rt(b)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,st,ot.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(C,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let K=b.depthTexture,st=K&&K.isDepthTexture?K.type:null,j=_(b.stencilBuffer,st),Dt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=rt(b);At(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,j,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,C)}else{let K=b.textures;for(let st=0;st<K.length;st++){let j=K[st],Dt=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),wt=y(j.internalFormat,Dt,_t,j.colorSpace),fe=rt(b);H&&At(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,wt,b.width,b.height):At(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,wt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,wt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let st=K.__webglTexture,j=rt(b);if(b.depthTexture.format===_r)At(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(b.depthTexture.format===Tr)At(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function jt(C){let b=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",st)};K.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ht(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),dt(b.__webglDepthbuffer[K],C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),dt(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(C,b,H){let K=i.get(C);b!==void 0&&Pt(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&jt(C)}function ge(C){let b=C.texture,H=i.get(C),K=i.get(b);C.addEventListener("dispose",I);let st=C.textures,j=C.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[_t]=[];for(let wt=0;wt<b.mipmaps.length;wt++)H.__webglFramebuffer[_t][wt]=n.createFramebuffer()}else H.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)H.__webglFramebuffer[_t]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let _t=0,wt=st.length;_t<wt;_t++){let fe=i.get(st[_t]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&At(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){let wt=st[_t];H.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[_t]);let fe=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),Ct=y(wt.internalFormat,fe,ot,wt.colorSpace,C.isXRRenderTarget===!0),Wt=rt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Ct,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,H.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Pt(H.__webglFramebuffer[_t][wt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt);else Pt(H.__webglFramebuffer[_t],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,wt=st.length;_t<wt;_t++){let fe=st[_t],ot=i.get(fe);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Jt(n.TEXTURE_2D,fe),Pt(H.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),m(fe)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,K.__webglTexture),Jt(_t,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)Pt(H.__webglFramebuffer[wt],C,b,n.COLOR_ATTACHMENT0,_t,wt);else Pt(H.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,_t,0);m(b)&&d(_t),e.unbindTexture()}C.depthBuffer&&jt(C)}function it(C){let b=C.textures;for(let H=0,K=b.length;H<K;H++){let st=b[H];if(m(st)){let j=M(C),Dt=i.get(st).__webglTexture;e.bindTexture(j,Dt),d(j),e.unbindTexture()}}}let lt=[],L=[];function Ot(C){if(C.samples>0){if(At(C)===!1){let b=C.textures,H=C.width,K=C.height,st=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(C),_t=b.length>1;if(_t)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let fe=i.get(b[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,st,n.NEAREST),c===!0&&(lt.length=0,L.length=0,lt.push(n.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(lt.push(j),L.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let fe=i.get(b[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function rt(C){return Math.min(s.maxSamples,C.samples)}function At(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Gt(C,b){let H=C.colorSpace,K=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ir&&H!==is&&(xe.getTransfer(H)===Ie?(K!==$n||st!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=w,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=tt,this.setTextureCube=Y,this.rebindTextures=Yt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At}function rv(n,t){function e(i,s=is){let r,o=xe.getTransfer(s);if(i===Ii)return n.UNSIGNED_BYTE;if(i===Wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.BYTE;if(i===cd)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===To)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===$n)return n.RGBA;if(i===fd)return n.LUMINANCE;if(i===dd)return n.LUMINANCE_ALPHA;if(i===_r)return n.DEPTH_COMPONENT;if(i===Tr)return n.DEPTH_STENCIL;if(i===qh)return n.RED;if(i===Yh)return n.RED_INTEGER;if(i===pd)return n.RG;if(i===Zh)return n.RG_INTEGER;if(i===Jh)return n.RGBA_INTEGER;if(i===Sa||i===ba||i===Ea||i===Ta)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Il||i===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wa||i===Jl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wa)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===Kl||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mh=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qe=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,x=.005;l.inputState.pinching&&p>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:av,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,x=null,v=new gh,m=e.getContextAttributes(),d=null,M=null,y=[],_=[],R=new ct,A=null,I=new yn;I.viewport=new qe;let P=new yn;P.viewport=new qe;let E=[I,P],S=new mh,D=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=y[Q];return ut===void 0&&(ut=new oo,y[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=y[Q];return ut===void 0&&(ut=new oo,y[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=y[Q];return ut===void 0&&(ut=new oo,y[Q]=ut),ut.getHandSpace()};function F(Q){let ut=_.indexOf(Q.inputSource);if(ut===-1)return;let Pt=y[ut];Pt!==void 0&&(Pt.update(Q.inputSource,Q.frame,l||o),Pt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<y.length;Q++){let ut=_[Q];ut!==null&&(_[Q]=null,y[Q].disconnect(ut))}D=null,w=null,v.reset(),t.setRenderTarget(d),u=null,p=null,f=null,s=null,M=null,be.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Pi(u.framebufferWidth,u.framebufferHeight,{format:$n,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,Pt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Tr:_r,Pt=m.stencil?Er:Ns);let Ht={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Ht),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Pi(p.textureWidth,p.textureHeight,{format:$n,type:Ii,depthTexture:new za(p.textureWidth,p.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Q){for(let ut=0;ut<Q.removed.length;ut++){let Pt=Q.removed[ut],dt=_.indexOf(Pt);dt>=0&&(_[dt]=null,y[dt].disconnect(Pt))}for(let ut=0;ut<Q.added.length;ut++){let Pt=Q.added[ut],dt=_.indexOf(Pt);if(dt===-1){for(let jt=0;jt<y.length;jt++)if(jt>=_.length){_.push(Pt),dt=jt;break}else if(_[jt]===null){_[jt]=Pt,dt=jt;break}if(dt===-1)break}let Ht=y[dt];Ht&&Ht.connect(Pt)}}let B=new U,tt=new U;function Y(Q,ut,Pt){B.setFromMatrixPosition(ut.matrixWorld),tt.setFromMatrixPosition(Pt.matrixWorld);let dt=B.distanceTo(tt),Ht=ut.projectionMatrix.elements,jt=Pt.projectionMatrix.elements,Yt=Ht[14]/(Ht[10]-1),ge=Ht[14]/(Ht[10]+1),it=(Ht[9]+1)/Ht[5],lt=(Ht[9]-1)/Ht[5],L=(Ht[8]-1)/Ht[0],Ot=(jt[8]+1)/jt[0],rt=Yt*L,At=Yt*Ot,pt=dt/(-L+Ot),Gt=pt*-L;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Gt),Q.translateZ(pt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ht[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Tt=Yt+pt,C=ge+pt,b=rt-Gt,H=At+(dt-Gt),K=it*ge/C*Tt,st=lt*ge/C*Tt;Q.projectionMatrix.makePerspective(b,H,K,st,Tt,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function at(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ut=Q.near,Pt=Q.far;v.texture!==null&&(v.depthNear>0&&(ut=v.depthNear),v.depthFar>0&&(Pt=v.depthFar)),S.near=P.near=I.near=ut,S.far=P.far=I.far=Pt,(D!==S.near||w!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,w=S.far),I.layers.mask=Q.layers.mask|2,P.layers.mask=Q.layers.mask|4,S.layers.mask=I.layers.mask|P.layers.mask;let dt=Q.parent,Ht=S.cameras;at(S,dt);for(let jt=0;jt<Ht.length;jt++)at(Ht[jt],dt);Ht.length===2?Y(S,I,P):S.projectionMatrix.copy(I.projectionMatrix),ht(Q,S,dt)};function ht(Q,ut,Pt){Pt===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(Pt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=eh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(Q){c=Q,p!==null&&(p.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let gt=null;function Jt(Q,ut){if(h=ut.getViewerPose(l||o),x=ut,h!==null){let Pt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let dt=!1;Pt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let jt=0;jt<Pt.length;jt++){let Yt=Pt[jt],ge=null;if(u!==null)ge=u.getViewport(Yt);else{let lt=f.getViewSubImage(p,Yt);ge=lt.viewport,jt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,p.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(M))}let it=E[jt];it===void 0&&(it=new yn,it.layers.enable(jt),it.viewport=new qe,E[jt]=it),it.matrix.fromArray(Yt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Yt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ge.x,ge.y,ge.width,ge.height),jt===0&&(S.matrix.copy(it.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(it)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let jt=f.getDepthInformation(Pt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,s.renderState)}}for(let Pt=0;Pt<y.length;Pt++){let dt=_[Pt],Ht=y[Pt];dt!==null&&Ht!==void 0&&Ht.update(dt,ut,l||o)}gt&&gt(Q,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),x=null}let be=new yd;be.setAnimationLoop(Jt),this.setAnimationLoop=function(Q){gt=Q},this.dispose=function(){}}},Rs=new tn,lv=new de;function hv(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,vd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,Rs.copy(_),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Rs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let _=y.program;i.uniformBlockBinding(M,_)}function l(M,y){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let R=y.program;i.updateUBOMapping(M,R);let A=t.render.frame;r[M.id]!==A&&(p(M),r[M.id]=A)}function h(M){let y=f();M.__bindingPointIndex=y;let _=n.createBuffer(),R=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let y=s[M.id],_=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,I=_.length;A<I;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,S=P.length;E<S;E++){let D=P[E];if(u(D,A,E,R)===!0){let w=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],N=0;for(let q=0;q<F.length;q++){let B=F[q],tt=v(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,w+N,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,N),N+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,w,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,y,_,R){let A=M.value,I=y+"_"+_;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{let P=R[I];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[I]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function x(M){let y=M.uniforms,_=0,R=16;for(let I=0,P=y.length;I<P;I++){let E=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,D=E.length;S<D;S++){let w=E[S],F=Array.isArray(w.value)?w.value:[w.value];for(let N=0,q=F.length;N<q;N++){let B=F[N],tt=v(B),Y=_%R,at=Y%tt.boundary,ht=Y+at;_+=at,ht!==0&&R-ht<tt.storage&&(_+=R-ht),w.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=_,_+=tt.storage}}}let A=_%R;return A>0&&(_+=R-A),M.__size=_,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var ka=class{constructor(t={}){let{canvas:e=mm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=rs,this.toneMappingExposure=1;let _=this,R=!1,A=0,I=0,P=null,E=-1,S=null,D=new qe,w=new qe,F=null,N=new Zt(0),q=0,B=e.width,tt=e.height,Y=1,at=null,ht=null,gt=new qe(0,0,B,tt),Jt=new qe(0,0,B,tt),be=!1,Q=new fo,ut=!1,Pt=!1,dt=new de,Ht=new de,jt=new U,Yt=new qe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function lt(){return P===null?Y:1}let L=i;function Ot(T,z){return e.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let z="webgl2";if(L=Ot(z,T),L===null)throw Ot(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,At,pt,Gt,Tt,C,b,H,K,st,j,Dt,_t,wt,fe,ot,Ct,Wt,$t,It,me,le,Le,O;function vt(){rt=new Ax(L),rt.init(),le=new rv(L,rt),At=new Mx(L,rt,t,le),pt=new nv(L,rt),At.reverseDepthBuffer&&p&&pt.buffers.depth.setReversed(!0),Gt=new Ix(L),Tt=new G_,C=new sv(L,rt,pt,Tt,At,le,Gt),b=new bx(_),H=new wx(_),K=new Om(L),Le=new vx(L,K),st=new Rx(L,K,Gt,Le),j=new Lx(L,st,K,Gt),$t=new Px(L,At,C),ot=new Sx(Tt),Dt=new V_(_,b,H,rt,At,Le,ot),_t=new hv(_,Tt),wt=new X_,fe=new K_(rt),Wt=new _x(_,b,H,pt,j,u,c),Ct=new tv(_,j,At),O=new uv(L,Gt,At,pt),It=new yx(L,rt,Gt),me=new Cx(L,rt,Gt),Gt.programs=Dt.programs,_.capabilities=At,_.extensions=rt,_.properties=Tt,_.renderLists=wt,_.shadowMap=Ct,_.state=pt,_.info=Gt}vt();let $=new xh(_,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(B,tt,!1))},this.getSize=function(T){return T.set(B,tt)},this.setSize=function(T,z,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,tt=z,e.width=Math.floor(T*Y),e.height=Math.floor(z*Y),W===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(B*Y,tt*Y).floor()},this.setDrawingBufferSize=function(T,z,W){B=T,tt=z,Y=W,e.width=Math.floor(T*W),e.height=Math.floor(z*W),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,z,W,X){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,z,W,X),pt.viewport(D.copy(gt).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(Jt)},this.setScissor=function(T,z,W,X){T.isVector4?Jt.set(T.x,T.y,T.z,T.w):Jt.set(T,z,W,X),pt.scissor(w.copy(Jt).multiplyScalar(Y).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){pt.setScissorTest(be=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(T=!0,z=!0,W=!0){let X=0;if(T){let k=!1;if(P!==null){let ft=P.texture.format;k=ft===Jh||ft===Zh||ft===Yh}if(k){let ft=P.texture.type,Mt=ft===Ii||ft===Ns||ft===uo||ft===Er||ft===Wh||ft===Xh,Ut=Wt.getClearColor(),Nt=Wt.getClearAlpha(),Qt=Ut.r,re=Ut.g,Ft=Ut.b;Mt?(x[0]=Qt,x[1]=re,x[2]=Ft,x[3]=Nt,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=Qt,v[1]=re,v[2]=Ft,v[3]=Nt,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),fe.dispose(),Tt.dispose(),b.dispose(),H.dispose(),j.dispose(),Le.dispose(),O.dispose(),Dt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Hu),$.removeEventListener("sessionend",Vu),Ss.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=Gt.autoReset,z=Ct.enabled,W=Ct.autoUpdate,X=Ct.needsUpdate,k=Ct.type;vt(),Gt.autoReset=T,Ct.enabled=z,Ct.autoUpdate=W,Ct.needsUpdate=X,Ct.type=k}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let z=T.target;z.removeEventListener("dispose",se),Xe(z)}function Xe(T){dn(T),Tt.remove(T)}function dn(T){let z=Tt.get(T).programs;z!==void 0&&(z.forEach(function(W){Dt.releaseProgram(W)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,W,X,k,ft){z===null&&(z=ge);let Mt=k.isMesh&&k.matrixWorld.determinant()<0,Ut=wp(T,z,W,X,k);pt.setMaterial(X,Mt);let Nt=W.index,Qt=1;if(X.wireframe===!0){if(Nt=st.getWireframeAttribute(W),Nt===void 0)return;Qt=2}let re=W.drawRange,Ft=W.attributes.position,ve=re.start*Qt,De=(re.start+re.count)*Qt;ft!==null&&(ve=Math.max(ve,ft.start*Qt),De=Math.min(De,(ft.start+ft.count)*Qt)),Nt!==null?(ve=Math.max(ve,0),De=Math.min(De,Nt.count)):Ft!=null&&(ve=Math.max(ve,0),De=Math.min(De,Ft.count));let Ne=De-ve;if(Ne<0||Ne===1/0)return;Le.setup(k,X,Ut,W,Nt);let Tn,Ee=It;if(Nt!==null&&(Tn=K.get(Nt),Ee=me,Ee.setIndex(Tn)),k.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*lt()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(k.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),pt.setLineWidth(Bt*lt()),k.isLineSegments?Ee.setMode(L.LINES):k.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else k.isPoints?Ee.setMode(L.POINTS):k.isSprite&&Ee.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,yi=k._multiDrawCounts,Te=k._multiDrawCount,qn=Nt?K.get(Nt).bytesPerElement:1,Qs=Tt.get(X).currentProgram.getUniforms();for(let In=0;In<Te;In++)Qs.setValue(L,"_gl_DrawID",In),Ee.render(Bt[In]/qn,yi[In])}else if(k.isInstancedMesh)Ee.renderInstances(ve,Ne,k.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,yi=Math.min(W.instanceCount,Bt);Ee.renderInstances(ve,Ne,yi)}else Ee.render(ve,Ne)};function Ae(T,z,W){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,Yo(T,z,W),T.side=as,T.needsUpdate=!0,Yo(T,z,W),T.side=Rn):Yo(T,z,W)}this.compile=function(T,z,W=null){W===null&&(W=T),d=fe.get(W),d.init(z),y.push(d),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Ut=ft[Mt];Ae(Ut,W,k),X.add(Ut)}else Ae(ft,W,k),X.add(ft)}),y.pop(),d=null,X},this.compileAsync=function(T,z,W=null){let X=this.compile(T,z,W);return new Promise(k=>{function ft(){if(X.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){k(T);return}setTimeout(ft,10)}rt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Xn=null;function vi(T){Xn&&Xn(T)}function Hu(){Ss.stop()}function Vu(){Ss.start()}let Ss=new yd;Ss.setAnimationLoop(vi),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(T){Xn=T,$.setAnimationLoop(T),T===null?Ss.stop():Ss.start()},$.addEventListener("sessionstart",Hu),$.addEventListener("sessionend",Vu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,P),d=fe.get(T,y.length),d.init(z),y.push(d),Ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Q.setFromProjectionMatrix(Ht),Pt=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,Pt),m=wt.get(T,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&Fc(ft,z,-1/0,_.sortObjects)}Fc(T,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,ht),it=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,it&&Wt.addToRenderList(m,T),this.info.render.frame++,ut===!0&&ot.beginShadows();let W=d.state.shadowsArray;Ct.render(W,T,z),ut===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(d.setupLights(),z.isArrayCamera){let ft=z.cameras;if(k.length>0)for(let Mt=0,Ut=ft.length;Mt<Ut;Mt++){let Nt=ft[Mt];Wu(X,k,T,Nt)}it&&Wt.render(T);for(let Mt=0,Ut=ft.length;Mt<Ut;Mt++){let Nt=ft[Mt];Gu(m,T,Nt,Nt.viewport)}}else k.length>0&&Wu(X,k,T,z),it&&Wt.render(T),Gu(m,T,z);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,z),Le.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],ut===!0&&ot.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Fc(T,z,W,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){X&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ht);let Mt=j.update(T),Ut=T.material;Ut.visible&&m.push(T,Mt,Ut,W,Yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let Mt=j.update(T),Ut=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Yt.copy(Mt.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(Ht)),Array.isArray(Ut)){let Nt=Mt.groups;for(let Qt=0,re=Nt.length;Qt<re;Qt++){let Ft=Nt[Qt],ve=Ut[Ft.materialIndex];ve&&ve.visible&&m.push(T,Mt,ve,W,Yt.z,Ft)}}else Ut.visible&&m.push(T,Mt,Ut,W,Yt.z,null)}}let ft=T.children;for(let Mt=0,Ut=ft.length;Mt<Ut;Mt++)Fc(ft[Mt],z,W,X)}function Gu(T,z,W,X){let k=T.opaque,ft=T.transmissive,Mt=T.transparent;d.setupLightsView(W),ut===!0&&ot.setGlobalState(_.clippingPlanes,W),X&&pt.viewport(D.copy(X)),k.length>0&&qo(k,z,W),ft.length>0&&qo(ft,z,W),Mt.length>0&&qo(Mt,z,W),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Wu(T,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Pi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?To:Ii,minFilter:Us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let ft=d.state.transmissionRenderTarget[X.id],Mt=X.viewport||D;ft.setSize(Mt.z,Mt.w);let Ut=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(N),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),it&&Wt.render(W);let Nt=_.toneMapping;_.toneMapping=rs;let Qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ut===!0&&ot.setGlobalState(_.clippingPlanes,X),qo(T,W,X),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),rt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ft=0,ve=z.length;Ft<ve;Ft++){let De=z[Ft],Ne=De.object,Tn=De.geometry,Ee=De.material,Bt=De.group;if(Ee.side===Rn&&Ne.layers.test(X.layers)){let yi=Ee.side;Ee.side=fn,Ee.needsUpdate=!0,Xu(Ne,W,X,Tn,Ee,Bt),Ee.side=yi,Ee.needsUpdate=!0,re=!0}}re===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}_.setRenderTarget(Ut),_.setClearColor(N,q),Qt!==void 0&&(X.viewport=Qt),_.toneMapping=Nt}function qo(T,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ft=T.length;k<ft;k++){let Mt=T[k],Ut=Mt.object,Nt=Mt.geometry,Qt=X===null?Mt.material:X,re=Mt.group;Ut.layers.test(W.layers)&&Xu(Ut,z,W,Nt,Qt,re)}}function Xu(T,z,W,X,k,ft){T.onBeforeRender(_,z,W,X,k,ft),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,z,W,X,T,ft),k.transparent===!0&&k.side===Rn&&k.forceSinglePass===!1?(k.side=fn,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,T,ft),k.side=as,k.needsUpdate=!0,_.renderBufferDirect(W,z,X,k,T,ft),k.side=Rn):_.renderBufferDirect(W,z,X,k,T,ft),T.onAfterRender(_,z,W,X,k,ft)}function Yo(T,z,W){z.isScene!==!0&&(z=ge);let X=Tt.get(T),k=d.state.lights,ft=d.state.shadowsArray,Mt=k.state.version,Ut=Dt.getParameters(T,k.state,ft,z,W),Nt=Dt.getProgramCacheKey(Ut),Qt=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",se),Qt=new Map,X.programs=Qt);let re=Qt.get(Nt);if(re!==void 0){if(X.currentProgram===re&&X.lightsStateVersion===Mt)return Yu(T,Ut),re}else Ut.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Ut,_),re=Dt.acquireProgram(Ut,Nt),Qt.set(Nt,re),X.uniforms=Ut.uniforms;let Ft=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Yu(T,Ut),X.needsLights=Rp(T),X.lightsStateVersion=Mt,X.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=re,X.uniformsList=null,re}function qu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Yu(T,z){let W=Tt.get(T);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function wp(T,z,W,X,k){z.isScene!==!0&&(z=ge),C.resetTextureUnits();let ft=z.fog,Mt=X.isMeshStandardMaterial?z.environment:null,Ut=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ir,Nt=(X.isMeshStandardMaterial?H:b).get(X.envMap||Mt),Qt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,re=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,ve=!!W.morphAttributes.normal,De=!!W.morphAttributes.color,Ne=rs;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=_.toneMapping);let Tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=Tn!==void 0?Tn.length:0,Bt=Tt.get(X),yi=d.state.lights;if(ut===!0&&(Pt===!0||T!==S)){let On=T===S&&X.id===E;ot.setState(X,T,On)}let Te=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==yi.state.version||Bt.outputColorSpace!==Ut||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==Nt||X.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==re||Bt.morphTargets!==Ft||Bt.morphNormals!==ve||Bt.morphColors!==De||Bt.toneMapping!==Ne||Bt.morphTargetsCount!==Ee)&&(Te=!0):(Te=!0,Bt.__version=X.version);let qn=Bt.currentProgram;Te===!0&&(qn=Yo(X,z,k));let Qs=!1,In=!1,Jr=!1,Fe=qn.getUniforms(),oi=Bt.uniforms;if(pt.useProgram(qn.program)&&(Qs=!0,In=!0,Jr=!0),X.id!==E&&(E=X.id,In=!0),Qs||S!==T){pt.buffers.depth.getReversed()?(dt.copy(T.projectionMatrix),xm(dt),_m(dt),Fe.setValue(L,"projectionMatrix",dt)):Fe.setValue(L,"projectionMatrix",T.projectionMatrix),Fe.setValue(L,"viewMatrix",T.matrixWorldInverse);let Ji=Fe.map.cameraPosition;Ji!==void 0&&Ji.setValue(L,jt.setFromMatrixPosition(T.matrixWorld)),At.logarithmicDepthBuffer&&Fe.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,In=!0,Jr=!0)}if(k.isSkinnedMesh){Fe.setOptional(L,k,"bindMatrix"),Fe.setOptional(L,k,"bindMatrixInverse");let On=k.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Fe.setValue(L,"boneTexture",On.boneTexture,C))}k.isBatchedMesh&&(Fe.setOptional(L,k,"batchingTexture"),Fe.setValue(L,"batchingTexture",k._matricesTexture,C),Fe.setOptional(L,k,"batchingIdTexture"),Fe.setValue(L,"batchingIdTexture",k._indirectTexture,C),Fe.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Fe.setValue(L,"batchingColorTexture",k._colorsTexture,C));let $r=W.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&$t.update(k,W,qn),(In||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Fe.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(oi.envMap.value=Nt,oi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(oi.envMapIntensity.value=z.environmentIntensity),In&&(Fe.setValue(L,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Ap(oi,Jr),ft&&X.fog===!0&&_t.refreshFogUniforms(oi,ft),_t.refreshMaterialUniforms(oi,X,Y,tt,d.state.transmissionRenderTarget[T.id]),yr.upload(L,qu(Bt),oi,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yr.upload(L,qu(Bt),oi,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(L,"center",k.center),Fe.setValue(L,"modelViewMatrix",k.modelViewMatrix),Fe.setValue(L,"normalMatrix",k.normalMatrix),Fe.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let On=X.uniformsGroups;for(let Ji=0,$i=On.length;Ji<$i;Ji++){let Zu=On[Ji];O.update(Zu,qn),O.bind(Zu,qn)}}return qn}function Ap(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Rp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,z,W){Tt.get(T.texture).__webglTexture=z,Tt.get(T.depthTexture).__webglTexture=W;let X=Tt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let W=Tt.get(T);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,W=0){P=T,A=z,I=W;let X=!0,k=null,ft=!1,Mt=!1;if(T){let Nt=Tt.get(T);if(Nt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Nt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Nt.__hasExternalTextures)C.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ft=T.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&Tt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Mt=!0);let re=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(re[z])?k=re[z][W]:k=re[z],ft=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?k=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(re)?k=re[W]:k=re,D.copy(T.viewport),w.copy(T.scissor),F=T.scissorTest}else D.copy(gt).multiplyScalar(Y).floor(),w.copy(Jt).multiplyScalar(Y).floor(),F=be;if(pt.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&pt.drawBuffers(T,k),pt.viewport(D),pt.scissor(w),pt.setScissorTest(F),ft){let Nt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Nt.__webglTexture,W)}else if(Mt){let Nt=Tt.get(T.texture),Qt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,W||0,Qt)}E=-1},this.readRenderTargetPixels=function(T,z,W,X,k,ft,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){pt.bindFramebuffer(L.FRAMEBUFFER,Ut);try{let Nt=T.texture,Qt=Nt.format,re=Nt.type;if(!At.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&W>=0&&W<=T.height-k&&L.readPixels(z,W,X,k,le.convert(Qt),le.convert(re),ft)}finally{let Nt=P!==null?Tt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,z,W,X,k,ft,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ut=Ut[Mt]),Ut){let Nt=T.texture,Qt=Nt.format,re=Nt.type;if(!At.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-X&&W>=0&&W<=T.height-k){pt.bindFramebuffer(L.FRAMEBUFFER,Ut);let Ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(z,W,X,k,le.convert(Qt),le.convert(re),0);let ve=P!==null?Tt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,ve);let De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gm(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Ft),L.deleteSync(De),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,W=0){T.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(T.image.width*X),ft=Math.floor(T.image.height*X),Mt=z!==null?z.x:0,Ut=z!==null?z.y:0;C.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Mt,Ut,k,ft),pt.unbindTexture()},this.copyTextureToTexture=function(T,z,W=null,X=null,k=0){T.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],z=arguments[2],k=arguments[3]||0,W=null);let ft,Mt,Ut,Nt,Qt,re,Ft,ve,De,Ne=T.isCompressedTexture?T.mipmaps[k]:T.image;W!==null?(ft=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Ut=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Qt=W.min.y,re=W.isBox3?W.min.z:0):(ft=Ne.width,Mt=Ne.height,Ut=Ne.depth||1,Nt=0,Qt=0,re=0),X!==null?(Ft=X.x,ve=X.y,De=X.z):(Ft=0,ve=0,De=0);let Tn=le.convert(z.format),Ee=le.convert(z.type),Bt;z.isData3DTexture?(C.setTexture3D(z,0),Bt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Bt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let yi=L.getParameter(L.UNPACK_ROW_LENGTH),Te=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qn=L.getParameter(L.UNPACK_SKIP_PIXELS),Qs=L.getParameter(L.UNPACK_SKIP_ROWS),In=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ne.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,re);let Jr=T.isDataArrayTexture||T.isData3DTexture,Fe=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let oi=Tt.get(T),$r=Tt.get(z),On=Tt.get(oi.__renderTarget),Ji=Tt.get($r.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,On.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let $i=0;$i<Ut;$i++)Jr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,k,re+$i),T.isDepthTexture?(Fe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(z).__webglTexture,k,De+$i),L.blitFramebuffer(Nt,Qt,ft,Mt,Ft,ve,ft,Mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Fe?L.copyTexSubImage3D(Bt,k,Ft,ve,De+$i,Nt,Qt,ft,Mt):L.copyTexSubImage2D(Bt,k,Ft,ve,De+$i,Nt,Qt,ft,Mt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fe?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Bt,k,Ft,ve,De,ft,Mt,Ut,Tn,Ee,Ne.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,k,Ft,ve,De,ft,Mt,Ut,Tn,Ne.data):L.texSubImage3D(Bt,k,Ft,ve,De,ft,Mt,Ut,Tn,Ee,Ne):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Ft,ve,ft,Mt,Tn,Ee,Ne.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Ft,ve,Ne.width,Ne.height,Tn,Ne.data):L.texSubImage2D(L.TEXTURE_2D,k,Ft,ve,ft,Mt,Tn,Ee,Ne);L.pixelStorei(L.UNPACK_ROW_LENGTH,yi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,In),k===0&&z.generateMipmaps&&L.generateMipmap(Bt),pt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,W=null,X=null,k=0){return T.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],z=arguments[3],k=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,W,X,k)},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){A=0,I=0,P=null,pt.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Va=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _h=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Dn,h=Dn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new de,Jf=new de,ma=[],$f=new Li,fv=new de,no=new ee,io=new ls,hs=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),$f.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),io.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Jf.multiplyMatrices(i,pr),no.matrixWorld=Jf,no.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _h(new Float32Array(s*this.count),s,this.count,qh,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vh=class extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kf=new de,yh=new Da,ga=new ls,xa=new U,Wa=class extends gn{constructor(t=new Oe,e=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Kf.copy(s).invert(),yh.copy(t.ray).applyMatrix4(Kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let x=p,v=u;x<v;x++){let m=l.getX(x);xa.fromBufferAttribute(f,m),jf(xa,m,c,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let x=p,v=u;x<v;x++)xa.fromBufferAttribute(f,x),jf(xa,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(n,t,e,i,s,r,o){let a=yh.distanceSqToPoint(n);if(a<e){let c=new U;yh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xa=class extends Cn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],o=[],a=new U,c=new de;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(un(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(un(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},po=class extends zn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mh=class extends po{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var _a=new U,dl=new jh,pl=new jh,ml=new jh,mo=class extends zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),l=_a);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),dl.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,x,v,m),pl.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,x,v,m),ml.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),pl.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),ml.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(dl.calc(c),pl.calc(c),ml.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function dv(n,t){let e=1-n;return e*e*t}function pv(n,t){return 2*(1-n)*n*t}function mv(n,t){return n*n*t}function ao(n,t,e,i){return dv(n,t)+pv(n,e)+mv(n,i)}function gv(n,t){let e=1-n;return e*e*e*t}function xv(n,t){let e=1-n;return 3*e*e*n*t}function _v(n,t){return 3*(1-n)*n*n*t}function vv(n,t){return n*n*n*t}function co(n,t,e,i,s){return gv(n,t)+xv(n,e)+_v(n,i)+vv(n,s)}var qa=class extends zn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sh=class extends zn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(co(t,s.x,r.x,o.x,a.x),co(t,s.y,r.y,o.y,a.y),co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends zn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends zn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends zn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends zn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Qf(a,c.x,l.x,h.x,f.x),Qf(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:mo,CubicBezierCurve:qa,CubicBezierCurve3:Sh,EllipseCurve:po,LineCurve:Ya,LineCurve3:bh,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ja,SplineCurve:$a}),Eh=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ka[s.type]().fromJSON(s))}return this}},go=class extends Eh{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ya(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Za(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new qa(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new po(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xo=class n extends Oe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new U,p=new ct,u=new U,x=new U,v=new U,m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-m,u.z=d*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(x)}for(let M=0;M<=e;M++){let y=i+M*h*s,_=Math.sin(y),R=Math.cos(y);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*_,f.y=t[A].y,f.z=t[A].x*R,o.push(f.x,f.y,f.z),p.x=M/e,p.y=A/(t.length-1),a.push(p.x,p.y);let I=c[3*A+0]*_,P=c[3*A+1],E=c[3*A+0]*R;l.push(I,P,E)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let _=y+M*t.length,R=_,A=_+t.length,I=_+t.length+1,P=_+1;r.push(R,A,P),r.push(I,P,A)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},_o=class n extends xo{constructor(t=1,e=1,i=4,s=8){let r=new go;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var We=class n extends Oe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],x=0,v=[],m=i/2,d=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(u,2));function M(){let _=new U,R=new U,A=0,I=(e-t)/i;for(let P=0;P<=r;P++){let E=[],S=P/r,D=S*(e-t)+t;for(let w=0;w<=s;w++){let F=w/s,N=F*c+a,q=Math.sin(N),B=Math.cos(N);R.x=D*q,R.y=-S*i+m,R.z=D*B,f.push(R.x,R.y,R.z),_.set(q,I,B).normalize(),p.push(_.x,_.y,_.z),u.push(F,1-S),E.push(x++)}v.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let S=v[E][P],D=v[E+1][P],w=v[E+1][P+1],F=v[E][P+1];(t>0||E!==0)&&(h.push(S,D,F),A+=3),(e>0||E!==r-1)&&(h.push(D,w,F),A+=3)}l.addGroup(d,A,0),d+=A}function y(_){let R=x,A=new ct,I=new U,P=0,E=_===!0?t:e,S=_===!0?1:-1;for(let w=1;w<=s;w++)f.push(0,m*S,0),p.push(0,S,0),u.push(.5,.5),x++;let D=x;for(let w=0;w<=s;w++){let N=w/s*c+a,q=Math.cos(N),B=Math.sin(N);I.x=E*B,I.y=m*S,I.z=E*q,f.push(I.x,I.y,I.z),p.push(0,S,0),A.x=q*.5+.5,A.y=B*.5*S+.5,u.push(A.x,A.y),x++}for(let w=0;w<s;w++){let F=R+w,N=D+w;_===!0?h.push(N,N+1,F):h.push(N+1,N,F),P+=3}l.addGroup(d,P,_===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ni=class n extends We{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Th=class n extends Oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new U,_=new U,R=new U;for(let A=0;A<e.length;A+=3)u(e[A+0],y),u(e[A+1],_),u(e[A+2],R),c(y,_,R,M)}function c(M,y,_,R){let A=R+1,I=[];for(let P=0;P<=A;P++){I[P]=[];let E=M.clone().lerp(_,P/A),S=y.clone().lerp(_,P/A),D=A-P;for(let w=0;w<=D;w++)w===0&&P===A?I[P][w]=E:I[P][w]=E.clone().lerp(S,w/D)}for(let P=0;P<A;P++)for(let E=0;E<2*(A-P)-1;E++){let S=Math.floor(E/2);E%2===0?(p(I[P][S+1]),p(I[P+1][S]),p(I[P][S])):(p(I[P][S+1]),p(I[P+1][S+1]),p(I[P+1][S]))}}function l(M){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=m(M)/2/Math.PI+.5,R=d(M)/Math.PI+.5;o.push(_,1-R)}x(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],_=o[M+2],R=o[M+4],A=Math.max(y,_,R),I=Math.min(y,_,R);A>.9&&I<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function u(M,y){let _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function x(){let M=new U,y=new U,_=new U,R=new U,A=new ct,I=new ct,P=new ct;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),R.copy(M).add(y).add(_).divideScalar(3);let D=m(R);v(A,S+0,M,D),v(I,S+2,y,D),v(P,S+4,_,D)}}function v(M,y,_,R){R<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Fs=class extends go{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}},yv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Td(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,p,u;if(i&&(r=Tv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let x=e;x<s;x+=e)f=n[x],p=n[x+1],f<a&&(a=f),p<c&&(c=p),f>l&&(l=f),p>h&&(h=p);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return vo(r,o,e,a,c,u,0),o}};function Td(n,t,e,i,s){let r,o;if(s===Fv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=td(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=td(r,n[r],n[r+1],o);return o&&cc(o,o.next)&&(Mo(o),o=o.next),o}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(cc(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function vo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Iv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Sv(n,i,s,r):Mv(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Mo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=bv(Os(n),t,e),vo(n,t,e,i,s,r,2)):o===2&&Ev(n,t,e,i,s,r):vo(Os(n),t,e,i,s,r,1);break}}}function Mv(n){let t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=f&&x.y<=u&&gr(s,a,r,c,o,l,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Sv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,u=a<c?a<l?a:l:c<l?c:l,x=h<f?h<p?h:p:f<p?f:p,v=a>c?a>l?a:l:c>l?c:l,m=h>f?h>p?h:p:f>p?f:p,d=wh(u,x,t,e,i),M=wh(v,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&gr(a,h,c,f,l,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&gr(a,h,c,f,l,p,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&gr(a,h,c,f,l,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&gr(a,h,c,f,l,p,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!cc(s,r)&&wd(s,i,i.next,r)&&yo(s,r)&&yo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Mo(i),Mo(i.next),i=n=r),i=i.next}while(i!==n);return Os(i)}function Ev(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dv(o,a)){let c=Ad(o,a);o=Os(o,o.next),c=Os(c,c.next),vo(o,t,e,i,s,r,0),vo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Tv(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Td(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Lv(l));for(s.sort(wv),r=0;r<s.length;r++)e=Av(s[r],e);return e}function wv(n,t){return n.x-t.x}function Av(n,t){let e=Rv(n,t);if(!e)return t;let i=Ad(e,n);return Os(i,i.next),Os(e,e.next)}function Rv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),yo(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Cv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Cv(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function Iv(n,t,e,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function wh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Dv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Uv(n,t)&&(yo(n,t)&&yo(t,n)&&Nv(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||cc(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function cc(n,t){return n.x===t.x&&n.y===t.y}function wd(n,t,e,i){let s=ya(Ve(n,t,e)),r=ya(Ve(n,t,i)),o=ya(Ve(e,i,n)),a=ya(Ve(e,i,t));return!!(s!==r&&o!==a||s===0&&va(n,e,t)||r===0&&va(n,i,t)||o===0&&va(e,n,i)||a===0&&va(e,t,i))}function va(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ya(n){return n>0?1:n<0?-1:0}function Uv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function yo(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function Nv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ad(n,t){let e=new Ah(n.i,n.x,n.y),i=new Ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function td(n,t,e,i){let s=new Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Mo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ed(t),nd(i,t);let o=t.length;e.forEach(ed);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,nd(i,e[c]);let a=yv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ed(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ja=class n extends Oe{constructor(t=new Fs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ov,y,_=!1,R,A,I,P;d&&(y=d.getSpacedPoints(h),_=!0,p=!1,R=d.computeFrenetFrames(h,!1),A=new U,I=new U,P=new U),p||(m=0,u=0,x=0,v=0);let E=a.extractPoints(l),S=E.shape,D=E.holes;if(!os.isClockWise(S)){S=S.reverse();for(let it=0,lt=D.length;it<lt;it++){let L=D[it];os.isClockWise(L)&&(D[it]=L.reverse())}}let F=os.triangulateShape(S,D),N=S;for(let it=0,lt=D.length;it<lt;it++){let L=D[it];S=S.concat(L)}function q(it,lt,L){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(lt,L)}let B=S.length,tt=F.length;function Y(it,lt,L){let Ot,rt,At,pt=it.x-lt.x,Gt=it.y-lt.y,Tt=L.x-it.x,C=L.y-it.y,b=pt*pt+Gt*Gt,H=pt*C-Gt*Tt;if(Math.abs(H)>Number.EPSILON){let K=Math.sqrt(b),st=Math.sqrt(Tt*Tt+C*C),j=lt.x-Gt/K,Dt=lt.y+pt/K,_t=L.x-C/st,wt=L.y+Tt/st,fe=((_t-j)*C-(wt-Dt)*Tt)/(pt*C-Gt*Tt);Ot=j+pt*fe-it.x,rt=Dt+Gt*fe-it.y;let ot=Ot*Ot+rt*rt;if(ot<=2)return new ct(Ot,rt);At=Math.sqrt(ot/2)}else{let K=!1;pt>Number.EPSILON?Tt>Number.EPSILON&&(K=!0):pt<-Number.EPSILON?Tt<-Number.EPSILON&&(K=!0):Math.sign(Gt)===Math.sign(C)&&(K=!0),K?(Ot=-Gt,rt=pt,At=Math.sqrt(b)):(Ot=pt,rt=Gt,At=Math.sqrt(b/2))}return new ct(Ot/At,rt/At)}let at=[];for(let it=0,lt=N.length,L=lt-1,Ot=it+1;it<lt;it++,L++,Ot++)L===lt&&(L=0),Ot===lt&&(Ot=0),at[it]=Y(N[it],N[L],N[Ot]);let ht=[],gt,Jt=at.concat();for(let it=0,lt=D.length;it<lt;it++){let L=D[it];gt=[];for(let Ot=0,rt=L.length,At=rt-1,pt=Ot+1;Ot<rt;Ot++,At++,pt++)At===rt&&(At=0),pt===rt&&(pt=0),gt[Ot]=Y(L[Ot],L[At],L[pt]);ht.push(gt),Jt=Jt.concat(gt)}for(let it=0;it<m;it++){let lt=it/m,L=u*Math.cos(lt*Math.PI/2),Ot=x*Math.sin(lt*Math.PI/2)+v;for(let rt=0,At=N.length;rt<At;rt++){let pt=q(N[rt],at[rt],Ot);dt(pt.x,pt.y,-L)}for(let rt=0,At=D.length;rt<At;rt++){let pt=D[rt];gt=ht[rt];for(let Gt=0,Tt=pt.length;Gt<Tt;Gt++){let C=q(pt[Gt],gt[Gt],Ot);dt(C.x,C.y,-L)}}}let be=x+v;for(let it=0;it<B;it++){let lt=p?q(S[it],Jt[it],be):S[it];_?(I.copy(R.normals[0]).multiplyScalar(lt.x),A.copy(R.binormals[0]).multiplyScalar(lt.y),P.copy(y[0]).add(I).add(A),dt(P.x,P.y,P.z)):dt(lt.x,lt.y,0)}for(let it=1;it<=h;it++)for(let lt=0;lt<B;lt++){let L=p?q(S[lt],Jt[lt],be):S[lt];_?(I.copy(R.normals[it]).multiplyScalar(L.x),A.copy(R.binormals[it]).multiplyScalar(L.y),P.copy(y[it]).add(I).add(A),dt(P.x,P.y,P.z)):dt(L.x,L.y,f/h*it)}for(let it=m-1;it>=0;it--){let lt=it/m,L=u*Math.cos(lt*Math.PI/2),Ot=x*Math.sin(lt*Math.PI/2)+v;for(let rt=0,At=N.length;rt<At;rt++){let pt=q(N[rt],at[rt],Ot);dt(pt.x,pt.y,f+L)}for(let rt=0,At=D.length;rt<At;rt++){let pt=D[rt];gt=ht[rt];for(let Gt=0,Tt=pt.length;Gt<Tt;Gt++){let C=q(pt[Gt],gt[Gt],Ot);_?dt(C.x,C.y+y[h-1].y,y[h-1].x+L):dt(C.x,C.y,f+L)}}}Q(),ut();function Q(){let it=s.length/3;if(p){let lt=0,L=B*lt;for(let Ot=0;Ot<tt;Ot++){let rt=F[Ot];Ht(rt[2]+L,rt[1]+L,rt[0]+L)}lt=h+m*2,L=B*lt;for(let Ot=0;Ot<tt;Ot++){let rt=F[Ot];Ht(rt[0]+L,rt[1]+L,rt[2]+L)}}else{for(let lt=0;lt<tt;lt++){let L=F[lt];Ht(L[2],L[1],L[0])}for(let lt=0;lt<tt;lt++){let L=F[lt];Ht(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}i.addGroup(it,s.length/3-it,0)}function ut(){let it=s.length/3,lt=0;Pt(N,lt),lt+=N.length;for(let L=0,Ot=D.length;L<Ot;L++){let rt=D[L];Pt(rt,lt),lt+=rt.length}i.addGroup(it,s.length/3-it,1)}function Pt(it,lt){let L=it.length;for(;--L>=0;){let Ot=L,rt=L-1;rt<0&&(rt=it.length-1);for(let At=0,pt=h+m*2;At<pt;At++){let Gt=B*At,Tt=B*(At+1),C=lt+Ot+Gt,b=lt+rt+Gt,H=lt+rt+Tt,K=lt+Ot+Tt;jt(C,b,H,K)}}}function dt(it,lt,L){c.push(it),c.push(lt),c.push(L)}function Ht(it,lt,L){Yt(it),Yt(lt),Yt(L);let Ot=s.length/3,rt=M.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);ge(rt[0]),ge(rt[1]),ge(rt[2])}function jt(it,lt,L,Ot){Yt(it),Yt(lt),Yt(Ot),Yt(lt),Yt(L),Yt(Ot);let rt=s.length/3,At=M.generateSideWallUV(i,s,rt-6,rt-3,rt-2,rt-1);ge(At[0]),ge(At[1]),ge(At[3]),ge(At[1]),ge(At[2]),ge(At[3])}function Yt(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function ge(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ka[s.type]().fromJSON(s)),new n(i,t.options)}},Ov={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],x=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-f),new ct(p,1-x),new ct(v,1-d)]:[new ct(a,1-c),new ct(h,1-f),new ct(u,1-x),new ct(m,1-d)]}};function Bv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var So=class n extends Th{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Qa=class n extends Oe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,p=(e-t)/s,u=new U,x=new ct;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,h.push(x.x,x.y)}f+=p}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let M=d+m,y=M,_=M+i+1,R=M+i+2,A=M+1;a.push(y,_,A),a.push(_,R,A)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bo=class n extends Oe{constructor(t=new Fs([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function l(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,x=p.holes;os.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=x.length;m<d;m++){let M=x[m];os.isClockWise(M)===!0&&(x[m]=M.reverse())}let v=os.triangulateShape(u,x);for(let m=0,d=x.length;m<d;m++){let M=x[m];u=u.concat(M)}for(let m=0,d=u.length;m<d;m++){let M=u[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,d=v.length;m<d;m++){let M=v[m],y=M[0]+f,_=M[1]+f,R=M[2]+f;i.push(y,_,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function zv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ui=class n extends Oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,p=new U,u=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let M=[],y=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let A=R/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(A+_,1-y),M.push(l++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){let y=h[d][M+1],_=h[d][M],R=h[d+1][M],A=h[d+1][M+1];(d!==0||o>0)&&u.push(y,_,A),(d!==i-1||c<Math.PI)&&u.push(_,R,A)}this.setIndex(u),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fi=class n extends Oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,f=new U,p=new U;for(let u=0;u<=i;u++)for(let x=0;x<=s;x++){let v=x/s*r,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let x=1;x<=s;x++){let v=(s+1)*u+x-1,m=(s+1)*(u-1)+x-1,d=(s+1)*(u-1)+x,M=(s+1)*u+x;o.push(v,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var tc=class n extends Oe{constructor(t=new Ja(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new ct,h=new U,f=[],p=[],u=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(u,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),d()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],R=o.binormals[y];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,P=Math.sin(I),E=-Math.cos(I);c.x=E*_.x+P*R.x,c.y=E*_.y+P*R.y,c.z=E*_.z+P*R.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let R=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),I=(s+1)*y+_,P=(s+1)*(y-1)+_;x.push(R,A,P),x.push(A,I,P)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Bs=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var us=class extends Di{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ma(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function kv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends Cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ju,endingEnd:ju}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qu:r=t,a=2*e-i;break;case tf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Qu:o=t,c=2*i-e;break;case tf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,d=-p*m+2*p*v-p*x,M=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*x+1,y=(-1-u)*m+(1.5+u)*v+.5*x,_=u*m-u*v;for(let R=0;R!==a;++R)r[R]=d*o[h+R]+M*o[l+R]+y*o[c+R]+_*o[f+R];return r}},Ch=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},Ih=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,p=f-i,u=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[p+x]||v!==e[u+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=th;var zs=class extends Kn{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ra;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends Kn{};Ph.prototype.ValueTypeName="color";var Lh=class extends Kn{};Lh.prototype.ValueTypeName="number";var Dh=class extends Cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},ec=class extends Kn{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Kn{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ra;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends Kn{};Uh.prototype.ValueTypeName="vector";var Nh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],x=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null}}},Hv=new Nh,Fh=class{constructor(t){this.manager=t!==void 0?t:Hv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var nc=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ic=class extends nc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gl=new de,id=new U,sd=new U,Oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bh=class extends Oh{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends nc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qh="\\[\\]\\.:\\/",Vv=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",Gv="[^"+Qh.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",tu),Xv=/(WCOD+)?/.source.replace("WCOD",Gv),qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Zv=new RegExp("^"+Wv+Xv+qv+Yv+"$"),Jv=["material","materials","bones","map"],zh=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(t){let e=Zv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=zh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:J,sin:Z,cos:xt,abs:Lt,min:hn,max:Et,floor:Ro,ceil:vs,sqrt:fu,sign:Br,hypot:Ue,atan2:qr,exp:Re,pow:Hi,random:qt}=Math,pe=J*2,ie=(n,t,e)=>n+(t-n)*e,Ce=(n,t=0,e=1)=>n<t?t:n>e?e:n,zt=(n,t,e)=>(e=Ce((e-n)/(t-n)),e*e*(3-2*e)),qs=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},et=n=>new Zt(n),kt=(n=0,t=0,e=0)=>new U(n,t,e),Se=n=>document.getElementById(n),Cc=-40,Kv=380,Co=.5,Ic=((Kv-Cc)/Co|0)+2,pc=new Float32Array(Ic),mc=new Float32Array(Ic),Ms=n=>.5*Z(n*.0555)*zt(-10,14,n)*(1-zt(92,119,n))+.42*Z((n-198)*.066)*zt(198,214,n)*(1-zt(272,292,n)),du=n=>5.5*zt(24,120,n)-5.5*zt(198,282,n);{let n=0,t=0;for(let e=0;e<Ic;e++){pc[e]=n,mc[e]=t;let i=Ms(Cc+(e+.5)*Co);n+=Z(i)*Co,t-=xt(i)*Co}}function Xt(n,t,e,i=kt()){let s=Ce((n-Cc)/Co,0,Ic-2),r=s|0,o=s-r,a=Ms(n);return i.set(pc[r]+(pc[r+1]-pc[r])*o+xt(a)*t,e+du(n),mc[r]+(mc[r+1]-mc[r])*o+Z(a)*t)}var Hn=(n,t=0)=>J-Ms(n)-t,ys=[],Go=[],Vn=[],mi=[],Fn=[],Wo=[],qi=[],Eu=[],xi=[],Ze=(n,t,e=-3.5,i=3.5,s=0,r="llosa")=>ys.push({s0:n,s1:t,x0:e,x1:i,y:s,k:r}),_i=(n,t,e,i,s,r,o="pedra")=>Go.push({s0:n,s1:t,x0:e,x1:i,y0:s,y1:r,k:o}),ce=(n,t,e=0,i="n",s=0)=>Vn.push({s:n,x:t,y:e,t:i,aire:s}),_n=(n,t,e,i=1.1,s=.55,r=0)=>{for(let o=0;o<e;o++)mi.push({s:n+o*i,x:t+o*r,y:s})},Wn=(n,t,e,i,s,r=.55)=>{for(let o=0;o<s;o++){let a=o/(s-1);mi.push({s:ie(n,t,a),x:e,y:r+4*i*a*(1-a)})}},jv=297.5,Qv=192;Ze(-16,26);Ze(28.6,50);Ze(50,57,-.85,.85,0,"fusta");Ze(52.4,54.6,1.75,3.45,0,"pilar");Ze(52.4,54.6,-3.45,-1.75,0,"pilar");Ze(57,75.5);Ze(88.9,118);_n(4,0,5);for(let n of[-1.25,0,1.25])ce(10.5,n);ce(14.5,-2.2);ce(14.5,-2.2,1);_n(13,1.6,5);_i(18,23,-3.5,3.5,0,.9);ce(20,0,.9);ce(20,1.05,.9);ce(20,.5,1.9,"v");_n(19,-1.8,4,1.1,1.45);Wn(25,29.8,0,1.9,7,.7);Fn.push({t:"manaia",s:34.5,x:0,ax:2.2,v:1.5});ce(32,2.3);ce(32,-2.3);Wo.push({s:40.5,x:0});ce(42.6,-1.05,3.4,"n",1);ce(42.6,0,3.4,"n",1);ce(42.6,1.05,3.4,"n",1);Wn(40.5,45,0,3,5,1.4);ce(46.5,2.4);ce(46.5,2.4,1);ce(46.5,1.35);_n(51,0,6);ce(53.5,2.6);ce(53.5,-2.6);xi.push({s:60});ce(63,-1.05);ce(63,0,0,"p");ce(63,1.05);ce(63,0,1);Eu.push({s:66.8,d:-1,f:0},{s:70.6,d:1,f:.25},{s:70.6,d:-1,f:.75});_n(65.7,1.5,3);_n(69.5,-1.5,3);ce(73.4,-2.4);ce(73.4,2.4);ce(73.4,2.4,1);qi.push({s:79.7,x:0,y:0,w:1.25,ax:1.15,p:3.8,f:0},{s:85.1,x:0,y:0,w:1.25,ax:1.15,p:3.8,f:.5});Wn(75.6,79.5,0,2,4,.9);Wn(81,85,0,2,4,.9);Fn.push({t:"manaia",s:94.2,x:0,ax:1.7,v:1.5,esc:1},{t:"manaia",s:101,x:0,y:1.8,ax:2.1,v:1.7,f:.4});xi.push({s:90.2});ce(92.3,2.5);ce(92.3,-2.5);_i(96.5,111,-3.5,3.5,0,.9);_i(99.5,111,-3.5,3.5,.9,1.8);_i(102.5,111,-3.5,3.5,1.8,2.7);_n(97.8,-1.5,1,1,1.5);_n(100.8,-1.5,1,1,2.4);_n(104,-1.5,5,1.1,3.3);ce(105,1.2,2.7);ce(105,2.25,2.7);ce(105,1.7,3.7);ce(108.5,0,2.7,"v");Fn.push({t:"ratpenat",s:107,x:0,y:4.1,ax:2,v:2.2});xi.push({s:114.5});Ze(118,133.6,-1.3,1.3,0,"muralla");Ze(136.4,148.4,-1.3,1.3,0,"muralla");Ze(162.2,172,-1.3,1.3,0,"muralla");Ze(180.1,182.9,-1.3,1.3,1.4,"muralla");Ze(185.8,190,-1.3,1.3,0,"muralla");_i(128.6,129.6,-1.3,1.3,0,.95,"merlet");_n(123,0,4);ce(131.6,0);ce(131.6,0,1);Wn(133,137.8,0,1.9,5,.8);Fn.push({t:"ratpenat",s:138.8,x:0,y:2.3,as:.9,v:1.8});Wo.push({s:141,x:0});_i(142.9,144.1,-1.3,1.3,0,2.4,"merlet");ce(143.5,0,2.4,"v");ce(141,0,4.7,"n",1);qi.push({s:152.6,x:0,y:.4,w:1.15,penja:1},{s:157.9,x:0,y:.9,w:1.15,as:.6,p:3.6,f:0,penja:1});Wn(148.7,152.6,0,1.9,4,1);Wn(153.9,157.7,0,1.9,4,1.4);ce(152.6,0,3.7,"n",1);Fn.push({t:"ratpenat",s:155.3,x:0,y:2.2,as:.4,v:1.6});Fn.push({t:"manaia",s:167.6,x:0,as:.8,v:1.2,esc:1});xi.push({s:163.3});ce(170.6,0);ce(170.6,0,1,"p");qi.push({s:176.2,x:0,y:.8,w:1.15,ay:.8,p:3.8,f:0,penja:1});Wn(172.3,176.2,0,1.9,4,1.2);ce(181.1,0,1.4);ce(182.1,0,1.4);Wn(183.2,187.4,0,1.6,4,2.1);xi.push({s:187.9});Ze(190,208);Ze(210.6,222.4);Ze(222.4,226,.2,3.5);Ze(226,236.4);Ze(236.4,240,-3.5,-.2);Ze(240,250.4);Ze(253,262.4);Ze(262.4,267,-1,1,0,"fusta");Ze(267,281);Ze(285.4,330);_i(200.4,200.9,-3.5,3.5,0,.75,"tanca");_n(195,0,4,1.2);Wn(207.4,211.4,0,1.8,5,.7);_i(216,216.5,-3.5,.2,0,.8,"tanca");_n(214,1.8,4,1.2);_n(222.5,1.9,4,1);_i(231,231.5,-3.5,3.5,0,.75,"tanca");_n(236.5,-1.9,4,1);for(let n of[-2.5,-1.5,-.5,.5,1.5,2.5])ce(245,n);Wn(249.8,253.6,0,1.8,5,.7);_i(257.5,258,-.4,3.5,0,.8,"tanca");_n(255.5,-1.9,4,1.1);_n(262.6,0,5,1);for(let n of[-2.5,-1.5,-.5,.5,1.5,2.5])ce(272.5,n);for(let n of[-1,0,1])ce(272.5,n,1);Wn(280,286.6,0,2.1,8,.8);var ty=n=>ie(2.8,.92,zt(114,121,n)*(1-zt(188,195,n))),ey=24,Ec=new Map,Tu=[],wu=[],Au=(n,t)=>{let e=n+"|"+Ro((t-Cc)/ey),i=Ec.get(e);return i||Ec.set(e,i={m:n,p:[],n:[],c:[],u:[],e:[],i:[]}),i};function Ru(n,t,e,i,s,r,o,a,c,l,h,f){return n.p.push(t,e,i),n.n.push(s,r,o),n.u.push(a,c),n.c.push(l.r*h,l.g*h,l.b*h),n.e.push(f),n.p.length/3-1}var Jd=(n,t,e)=>Lt(n[2])>.7?[t[1]*e,t[0]*e]:Lt(n[1])>.7?[t[0]*e,t[2]*e]:[t[1]*e,t[2]*e];function Je(n,t,e,i,s,r,o={}){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],l=o.sub||1.25,h=Et(1,vs(Ue(...a)/l)),f=Et(1,vs(Ue(...c)/l)),p=Au(n,(t[0]+e[0]+i[0])/3),u=[],x=o.t||.32;for(let v=0;v<=f;v++)for(let m=0;m<=h;m++){let d=[0,1,2].map(y=>t[y]+a[y]*m/h+c[y]*v/f);o.w&&o.w(d);let M=o.uv?[m/h,v/f]:Jd(s,d,x);u.push(Ru(p,...d,...s,...M,r,o.k?o.k(d):1,o.e||0))}for(let v=0;v<f;v++)for(let m=0;m<h;m++){let d=v*(h+1)+m;p.i.push(u[d],u[d+1],u[d+h+1],u[d+1],u[d+h+2],u[d+h+1])}}function ue(n,t,e,i,s,r,o,a,c={}){i>s&&([i,s]=[s,i]);let l=c.f||"sSxXY";l.includes("Y")&&Je(n,[t,i,o],[e,i,o],[t,s,o],[0,0,1],a,c),l.includes("y")&&Je(n,[t,i,r],[e,i,r],[t,s,r],[0,0,-1],a,c),l.includes("x")&&Je(n,[t,i,r],[e,i,r],[t,i,o],[0,-1,0],a,c),l.includes("X")&&Je(n,[t,s,r],[e,s,r],[t,s,o],[0,1,0],a,c),l.includes("s")&&Je(n,[t,i,r],[t,s,r],[t,i,o],[-1,0,0],a,c),l.includes("S")&&Je(n,[e,i,r],[e,s,r],[e,i,o],[1,0,0],a,c)}function si(n,t,e,i,s,r={}){let o=[],a=Au(n,i(.5,.5)[0]),c=[];for(let h=0;h<=e;h++)for(let f=0;f<=t;f++)o.push(i(f/t,h/e));let l=(h,f)=>o[Ce(f,0,e)*(t+1)+Ce(h,0,t)];for(let h=0;h<=e;h++)for(let f=0;f<=t;f++){let p=l(f,h),u=l(f-1,h),x=l(f+1,h),v=l(f,h-1),m=l(f,h+1),d=[0,1,2].map(I=>x[I]-u[I]),M=[0,1,2].map(I=>m[I]-v[I]),y=[d[1]*M[2]-d[2]*M[1],d[2]*M[0]-d[0]*M[2],d[0]*M[1]-d[1]*M[0]],_=Ue(...y)||1;y=y.map(I=>I/_);let R=typeof r.n=="function"?r.n(p):r.n;R&&y[0]*R[0]+y[1]*R[1]+y[2]*R[2]<0&&(y=y.map(I=>-I));let A=r.uv?r.uv(f/t,h/e,p):Jd(R||y,p,r.t||.32);c.push(Ru(a,...p,...y,...A,s,r.k?r.k(p):1,r.e||0))}for(let h=0;h<e;h++)for(let f=0;f<t;f++){let p=h*(t+1)+f;a.i.push(c[p],c[p+1],c[p+t+1],c[p+1],c[p+t+2],c[p+t+1])}}var L1=new de,ny=new an,pu=new tn,iy=new Zt;function oe(n,t,e,i,s,r,o={}){let a=Au(n,e),c=t.attributes.position,l=t.attributes.normal,h=t.attributes.uv,f=a.p.length/3,p=o.sc||[1,1,1],u=new de().compose(kt(i,s,e),ny.setFromEuler(pu.set(...o.r||[0,0,0])),kt(...p)),x=new te().getNormalMatrix(u),v=kt(),m=kt();for(let d=0;d<c.count;d++)v.fromBufferAttribute(c,d).applyMatrix4(u),m.fromBufferAttribute(l,d).applyMatrix3(x).normalize(),Ru(a,v.z,v.x,v.y,m.z,m.x,m.y,h?h.getX(d)*(o.tu||1):0,h?h.getY(d)*(o.tv||1):0,o.vc?iy.fromBufferAttribute(t.attributes.color,d):r,o.k?o.k([v.z,v.x,v.y]):1,o.e||0);if(t.index)for(let d=0;d<t.index.count;d++)a.i.push(f+t.index.getX(d));else for(let d=0;d<c.count;d++)a.i.push(f+d)}var di=(n,t,e,i,s,r,o=6)=>Tu.push({s:n,x:t,y:e,r:i,g:s,b:r,R:o}),pi=(n,t,e,i,s="#ffb347",r=1)=>wu.push({s:n,x:t,y:e,m:i,c:et(s),f:r});function ei(n,t,e,i=!0){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Xa(s);return r.colorSpace=An,i&&(r.wrapS=r.wrapT=ho),r.anisotropy=8,r}var No=(n,t,e,i,s,r)=>{n.beginPath(),n.roundRect(t,e,i,s,r)},Bi=(n,t=1)=>`rgba(${n|0},${n|0},${n|0},${t})`,Rd=(n,t,e,i)=>(s,r,o)=>{let a=qs(e);s.fillStyle=i,s.fillRect(0,0,r,o);let c=o/n;for(let l=0;l<n;l++){let h=[],f=0;for(let u=0;u<t;u++){let x=.7+a()*.6;h.push(x),f+=x}let p=l%2*r/t*.5+a()*8;for(let u=0;u<t;u++){let x=h[u]/f*r,v=168+a()*70,m=c*.05;for(let d of[0,-r,r]){let M=p+d+m,y=l*c+m,_=x-m*2,R=c-m*2;if(M>r||M+_<0)continue;let A=hn(_,R)*.32;No(s,M,y,_,R,A),s.fillStyle=Bi(v*.62),s.fill(),No(s,M,y,_*.98,R*.88,A),s.fillStyle=Bi(v),s.fill(),s.save(),s.clip();let I=s.createLinearGradient(M,y,M+_*.4,y+R);I.addColorStop(0,Bi(255,.55)),I.addColorStop(.4,Bi(255,0)),I.addColorStop(1,"rgba(40,20,60,.3)"),s.fillStyle=I,s.fillRect(M,y,_,R),s.restore()}p+=x}}},Cd={terra:ei(512,512,Rd(6,5,11,"#57495f")),pedra:ei(512,512,Rd(8,5,5,"#6a5a68")),paret:ei(512,512,(n,t,e)=>{let i=qs(3);n.fillStyle="#ece6de",n.fillRect(0,0,t,e);for(let s=0;s<90;s++){let r=i()*t,o=i()*e,a=20+i()*70,c=i()<.5;for(let l of[0,-t,t])for(let h of[0,-e,e]){let f=n.createRadialGradient(r+l,o+h,0,r+l,o+h,a);f.addColorStop(0,c?"rgba(255,255,255,.22)":"rgba(120,90,110,.16)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.fillRect(r+l-a,o+h-a,a*2,a*2)}}n.lineCap="round";for(let s=0;s<46;s++){let r=i()*t,o=i()*e,a=18+i()*46;n.strokeStyle=i()<.6?"rgba(255,255,255,.35)":"rgba(110,80,100,.18)",n.lineWidth=5+i()*7,n.beginPath(),n.moveTo(r,o),n.quadraticCurveTo(r+a*.5,o+(i()-.5)*14,r+a,o+(i()-.5)*12),n.stroke()}for(let s=0;s<4;s++){let r=60+i()*(t-120),o=60+i()*(e-150);n.strokeStyle="rgba(70,45,70,.5)",n.lineWidth=2.4,n.beginPath(),n.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*30,o+=10+i()*16,n.lineTo(r,o);n.stroke()}for(let s=0;s<3;s++){let r=70+i()*(t-200),o=60+i()*(e-160);for(let a=0;a<3;a++)for(let c=0;c<3-a%2;c++)No(n,r+c*30+a%2*15,o+a*17,27,14,4),n.fillStyle=`rgba(${150+i()*50|0},${84+i()*30|0},${64+i()*20|0},.85)`,n.fill()}}),teula:ei(256,256,(n,t,e)=>{let i=qs(8);n.fillStyle="#6d4a4a",n.fillRect(0,0,t,e);for(let s=0;s<5;s++)for(let r=0;r<6;r++){let o=t/6,a=e/4,c=r*o,l=s*a-a*.5,h=190+i()*60,f=n.createLinearGradient(c,0,c+o,0);f.addColorStop(0,Bi(h*.5)),f.addColorStop(.35,Bi(h)),f.addColorStop(.6,Bi(hn(255,h*1.1))),f.addColorStop(1,Bi(h*.45)),n.fillStyle=f,No(n,c+1,l,o-2,a*1.1,[0,0,o*.45,o*.45]),n.fill()}}),fusta:ei(256,256,(n,t,e)=>{let i=qs(21);for(let s=0;s<4;s++){let r=s*t/4,o=190+i()*50;n.fillStyle=Bi(o),n.fillRect(r,0,t/4,e),n.strokeStyle="rgba(60,30,30,.28)",n.lineWidth=2;for(let a=0;a<5;a++){let c=r+6+i()*(t/4-12);n.beginPath(),n.moveTo(c,0),n.bezierCurveTo(c+(i()-.5)*12,e*.3,c+(i()-.5)*12,e*.7,c,e),n.stroke()}n.fillStyle="rgba(30,12,30,.75)",n.fillRect(r,0,3,e),n.fillStyle="rgba(255,255,255,.3)",n.fillRect(r+3,0,2,e),n.fillStyle="rgba(50,30,40,.7)";for(let a of[18,e-18])n.beginPath(),n.arc(r+t/8,a,4,0,pe),n.fill()}})},Fo={};for(let n in Cd)Fo[n]=new Ye({vertexColors:!0,map:Cd[n]});Fo.llis=new Ye({vertexColors:!0});var Cu=(n,t=3.4,e=6)=>{let i=n.onBeforeCompile;return n.onBeforeCompile=(s,r)=>{i&&i(s,r),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vPr;`).replace("#include <project_vertex>",`#include <project_vertex>
vPr=length(mvPosition.xyz);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vPr;`).replace("void main() {",`void main() { if (vPr<${e.toFixed(1)}&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>smoothstep(${t.toFixed(1)},${e.toFixed(1)},vPr)) discard;`)},n.customProgramCacheKey=()=>"prop"+t+"_"+e+(i?"c":""),n};Fo.gar=Cu(new Ye({vertexColors:!0}),5,8);var Vs=["#f0a44a","#e0704c","#f0cd80","#d65f58","#7fb8ae","#e6bda0","#b78fd0","#e98a5a"].map(et),Id=["#1d8a86","#2f9a56","#b5372f","#2f63b8","#e8ab2c","#7a3f8f"].map(et),Pe=et("#cbb99c"),gs=et("#9f8f8c"),Ws=et("#e8743c"),ti=et("#a8683c"),ri=et("#5b3426"),eu=et("#c3b2bd"),Sn=et("#e2d2bd"),je=et("#1d1226"),mu=et("#ffc861"),sy=et("#2e3263"),ry=et("#4d9a3e"),$d=et("#d8323a"),ke=et("#f0b93a"),gi=et("#f4ead6"),Kd=et("#4a4560"),Wr=new So(1,1),nu=new So(1,2),oy=new We(1,1,1,10,1),ay=new We(1,1,1,7,1,!0,-J/2,J),Vi=n=>.5+.5*zt(-.1,1.8,n[2]);function Pc(n=40,t=9,e=2.7,i=.62){let s=[],r=[],o=[],a=[],l=et("#ffe6a8"),h=et("#e8802c"),f=et("#a8431c"),p=et("#fff8d8"),u=new Zt;for(let M=0;M<=n;M++){let y=M/n,_=y*e*pe,R=Hi(2.15,y*e-e),A=zt(.86,1,y),I=.48*R*(1+.1*A),P=.52*R;for(let E=0;E<=t;E++){let S=E/t*pe,D=P+I*xt(S),w=_-.62*A*Hi(Et(0,xt(S)),1.6)-.1*A*Et(0,Z(S));s.push(xt(w)*D,Z(w)*D,(1-R)*i+I*Z(S)),r.push(xt(w)*xt(S),Z(w)*xt(S),Z(S));let F=Z(S);if(u.copy(l).lerp(h,.9*Re(-(((S-.75)/.36)**2))+.75*Re(-(((S-2.2)/.34)**2))).lerp(f,.75*zt(2.55,3.1,S)*(S<3.7?1:0)+.45*zt(0,-.9,F)).lerp(p,.3*Re(-(((S-1.5)/.3)**2))),M===n&&u.copy(p),o.push(u.r,u.g,u.b),M<n&&E<t){let N=M*(t+1)+E;a.push(N,N+t+1,N+1,N+1,N+t+1,N+t+2)}}}{let M=s.length/3,y=n*(t+1),_=0,R=0,A=0;for(let P=0;P<t;P++)_+=s[(y+P)*3]/t,R+=s[(y+P)*3+1]/t,A+=s[(y+P)*3+2]/t;let I=e*pe;s.push(_,R,A),r.push(-Z(I),xt(I),0),o.push(1,.86,.42);for(let P=0;P<t;P++)a.push(y+P,M,y+P+1)}let x=new Oe;x.setAttribute("position",new ne(s,3)),x.setAttribute("normal",new ne(r,3)),x.setAttribute("color",new ne(o,3)),x.setIndex(a),x.computeBoundingBox();let v=x.boundingBox,m=v.getCenter(kt()),d=v.getSize(kt());return x.translate(-m.x,-m.y,-m.z),x.scale(1/d.x,1/d.x,1/d.x),x}var jd=Pc(18,5,2.1),cy=Pc(24,6,2.4),ly=Pc(32,7,2.6),hy=Pc(44,9,2.8);function Pd(n,t,e,i,s,r,o,a,c){let l=u=>n*(r-u),h=a?mu:sy,f=(u,x,v,m,d,M,y,_="llis")=>ue(_,v,m,l(d),l(M),u,x,y,{f:(n>0?"x":"X")+"sSYy",sub:9}),p=i/2;if(Je("llis",[t-p,l(.05),e],[t+p,l(.05),e],[t-p,l(.05),e+s],[0,-n,0],h,{e:a?1:.35,sub:.7,k:u=>a?1.05-.45*Lt(u[2]-e-s*.45)/s-.2*Lt(u[0]-t)/p:1}),f(e-.02,e+s+.02,t-.035,t+.035,.05,.1,ri),f(e+s*.55,e+s*.55+.06,t-p,t+p,.05,.1,ri),f(e+s,e+s+.17,t-p-.16,t+p+.16,0,.17,Pe),f(e-.17,e,t-p-.2,t+p+.2,0,.3,Pe),f(e,e+s,t-p-.15,t-p,0,.13,Pe),f(e,e+s,t+p,t+p+.15,0,.13,Pe),c)for(let u of[-1,1]){let x=t+u*(p+.15+i*.27);ue("fusta",x-i*.27,x+i*.27,l(.02),l(.1),e-.05,e+s+.05,c,{f:(n>0?"x":"X")+"sSY",t:.9,sub:9})}if(a&&di(t,l(1.3),e+.2,.62,.36,.12,4.6),o()<.45)for(let u=0;u<3;u++){let x=t-p*.7+u*p*.7;oe("llis",oy,x,l(.17),e+.1,et("#c8643c"),{sc:[.1,.2,.1]}),oe("llis",Wr,x,l(.17),e+.32,ry,{sc:[.15,.15,.17]}),oe("llis",Wr,x+.05,l(.25),e+.42,u%2?$d:ke,{sc:[.06,.06,.06]})}}function uy(n,t,e,i,s){let r=l=>n*(e-l),c={f:(n>0?"x":"X")+"sSYy",sub:9};ue("fusta",t-.78,t+.78,r(-.05),r(.05),0,1.75,s,{f:n>0?"x":"X",t:.7,k:Vi}),si("fusta",8,1,(l,h)=>{let f=J*l;return[t-xt(f)*.78*h,r(.05),1.75+Z(f)*.78*h]},s,{n:[0,-n,0],t:.7});for(let l=0;l<9;l++){let h=J*(l+.5)/9,f=.78+.17;oe("llis",new hi(.3,.34,.42),t-xt(h)*f,r(.06),1.75+Z(h)*f,l%2?Pe:gs,{r:[-(J/2-h)*1,0,0]})}for(let l=0;l<4;l++)for(let h of[-1,1])ue("llis",t+h*(.78+.17)-.17,t+h*(.78+.17)+.17,r(-.05),r(.22),l*1.75/4+.02,(l+1)*1.75/4-.02,(l+h)%2?Pe:gs,c);ue("llis",t-.78-.35,t+.78+.35,r(0),r(.42),0,.14,Pe,c),oe("llis",new Fi(.09,.025,5,10),t+.42,r(.11),1.05,et("#2a2030"),{r:[0,J/2,0]})}function Ld(n,t,e,i,s,r={}){let o=r.c||Vs[s()*Vs.length|0],a=Id[s()*Id.length|0],c=(r.X||3.62)+s()*.35,l=(s()-.5)*.7,h=e-t,f=(M,y)=>n*(c+l*Hi(Et(0,y)/i,1.4)+.05*Z(y*1.7+t)+.05*Z(M*1.3+t*3)),p=M=>Vi(M)*(.92+.08*Z(M[0]*2.1+M[2]));si("paret",vs(h/1.1),vs(i/1.1),(M,y)=>{let _=t+M*h,R=y*i;return[_,f(_,R),R]},o,{n:[0,-n,0],t:.2,k:p}),ue("pedra",t-.03,e+.03,n*(c-.12),n*(c+.3),-.2,.62+s()*.25,Pe,{f:(n>0?"x":"X")+"sSY",t:.42,k:Vi});for(let[M,y]of[[t,-1],[e,1]])si("paret",3,vs(i/1.6),(_,R)=>{let A=R*i;return[M,f(M,A)+n*_*5,A]},o,{n:[y,0,0],t:.2,k:_=>.72*Vi(_)});let u=n*(c+l);ue("llis",t-.18,e+.18,u-n*.55,u+n*.3,i-.06,i+.12,ri,{f:"sSxXYy",sub:2});for(let M=0,y=Tc(h/.46);M<y;M++)oe("llis",ay,t+(M+.5)*h/y,u+n*.25,i+.42,Ws,{sc:[.23,2.05,.2],r:[0,0,n*-1.19],k:_=>.86+.2*Z(M*2.7+t)});if(si("teula",vs(h/1.6),4,(M,y)=>[t-.15+M*(h+.3),u+n*(-.5+y*4.6),i+.12+y*2],Ws,{n:[0,-n*.4,.9],uv:(M,y)=>[M*h/2.4,y*2.2]}),s()<.55){let M=ie(t+1,e-1,s());ue("pedra",M-.35,M+.35,u+n*1.4,u+n*2.1,i+.5,i+2.5,Pe,{t:.6}),ue("llis",M-.45,M+.45,u+n*1.3,u+n*2.2,i+2.5,i+2.64,Ws)}let v=i>7.2?3:2,m=Et(1,Tc(h/3.1)),d=s()*m|0;for(let M=0;M<m;M++){let y=t+(M+.5)*h/m;for(let _=0;_<v;_++){let R=_?2.15+_*2.35-1.1:1.15;if(!(R+1.3>i-.3)){if(!_)M===d?uy(n,y,Lt(f(y,1)),s,a):s()<.55&&Pd(n,y,1.35,.7,.75,Lt(f(y,1.6)),s,s()<.6,null);else if(s()<.9){let A=Lt(f(y,R+.5)),I=_===1&&s()<.4;Pd(n,y,R,.86,I?1.35:1.1,A,s,s()<.62,a),I&&fy(n,y,R-.12,A,s)}}}}return c}var Tc=Math.round;function fy(n,t,e,i,s){let r=o=>n*(i-o);ue("pedra",t-1,t+1,r(0),r(.72),e-.16,e,Pe,{f:"sSxXYy",t:.6,sub:9}),ue("llis",t-1,t+1,r(.66),r(.72),e+.78,e+.86,je,{sub:9});for(let o=0;o<=8;o++)ue("llis",t-1+o*.25-.02,t-1+o*.25+.02,r(.67),r(.71),e,e+.78,je,{f:"sSxX",sub:9});if(s()<.6){let o=s()<.6?$d:et("#6a2f8a");si("llis",6,4,(a,c)=>[t-.62+a*1.24,r(.76+.05*Z(a*9)*c),e+.86-c*(1.05+.14*Lt(Z(a*J*3)))],o,{n:[0,-n,0]});for(let a=0;a<5;a++)oe("llis",Wr,t-.5+a*.25,r(.8),e-.26,ke,{sc:[.05,.06,.05]})}}function Dd(n,t=5.1,e=3.6,i=9,s=1.1){let r=o=>[n+.35*Z(o*J),ie(-e,e,o),t-4*s*o*(1-o)];si("gar",14,1,(o,a)=>{let c=r(o);return[c[0],c[1],c[2]+(a-.5)*.05]},je,{n:[-1,0,0]}),si("gar",14,1,(o,a)=>{let c=r(o);return[c[0]+(a-.5)*.05,c[1],c[2]]},je,{n:[0,0,1]});for(let o=1;o<i;o++){let a=r(o/i);oe("gar",jd,a[0],a[1],a[2]-.2,gi,{sc:[.4,.4,.4],r:[0,J+.3*Z(o*2.1),.6+o],e:.92,vc:1}),pi(a[0],a[1],a[2]-.2,.62)}di(n,0,t-1.5,1.15,.66,.27,8.5),di(n,-2.2,t-1.1,.5,.28,.1,5),di(n,2.2,t-1.1,.5,.28,.1,5)}function dy(n,t,e=3.4,i=2.35){let s=r=>t*(e-r);ue("llis",n-.05,n+.05,s(0),s(.4),i-.3,i-.2,je,{sub:9}),oe("llis",new We(.13,.06,.42,7),n,s(.42),i-.12,ti),oe("llis",new Fi(.13,.035,5,9),n,s(.42),i+.06,je,{r:[J/2,0,0]}),pi(n,s(.42),i+.3,1.5,"#ff9a3a",2),pi(n,s(.42),i+.26,.6,"#fff0a8",2),di(n,s(.8),i+.3,1.25,.62,.2,6.5)}function py(n,t=5.6,e=Pe){for(let i=0;i<13;i++){let s=J*(i+.5)/13,r=3.55;oe("pedra",new hi(.86,1,1.5),n,-xt(s)*r,t-3.1+Z(s)*r,i%2?e:Sn,{r:[0,0,J/2-s],tu:.5,tv:.5})}for(let i of[-1,1])ue("pedra",n-.75,n+.75,i*3.12,i*4.6,-.2,t-3.05,e,{t:.42,k:Vi});ue("pedra",n-.62,n+.62,-5,5,t+.55,t+1.7,gs,{t:.42,f:"sSYy"});for(let i=0;i<6;i++)ue("pedra",n-.62,n+.62,-4.4+i*1.6,-3.5+i*1.6,t+1.7,t+2.4,e,{t:.42})}function my(n,t,e=1){let i=new xo([[0,0],[.3,0],[.38,.35],[.38,.6],[.3,.95],[0,.95]].map(s=>new ct(s[0]*e,s[1]*e)),11);oe("fusta",i,n,t,0,ti,{tu:2,k:Vi});for(let s of[.2,.72])oe("llis",new Fi(.375*e,.03,4,12),n,t,s*e,Kd,{r:[J/2,0,0]})}function gy(){let n=qs(77),t=(e,i,s)=>{for(let r of[-1,1]){let o=e;for(;o<i-3;){let a=hn(i-o,5.4+n()*3.2);Ld(r,o,o+a,5.6+n()*3.4,n),o+=a,n()<.22&&o<i-6&&(gu.push([o+1.1,r]),o+=2.2)}}};t(-24,117),t(196,286);for(let[e,i]of gu)ue("paret",e-1.1,e+1.1,i*9,i*9.3,0,7,Vs[4],{f:i>0?"x":"X",t:.2,k:s=>.5}),ue("terra",e-1.1,e+1.1,i*3.4,i*9,-.4,0,eu,{f:"Y",k:s=>.6});for(let e of ys){let i=e.k==="fusta"?"fusta":e.k==="muralla"||e.k==="pilar"?"pedra":"terra",s=e.k==="fusta"?ti:e.k==="muralla"?Sn:eu,r=e.k==="fusta"?.3:e.k==="muralla"?9:5;Je(i,[e.s0,e.x0,e.y],[e.s1,e.x0,e.y],[e.s0,e.x1,e.y],[0,0,1],s,{t:i==="fusta"?.6:.3,sub:1,k:a=>1-.42*zt(2.3,3.6,Lt(a[1]))});let o=a=>Hi(Ce(1-(e.y-a[2])/r*.95),1.3);for(let[a,c]of[[e.s0,-1],[e.s1,1]])a>-16&&a<330&&Je("pedra",[a,e.x0,e.y-r],[a,e.x1,e.y-r],[a,e.x0,e.y],[c,0,0],gs,{t:.34,k:o});if(e.k!=="llosa")for(let[a,c]of[[e.x0,-1],[e.x1,1]])Je(e.k==="fusta"?"fusta":"pedra",[e.s0,a,e.y-r],[e.s1,a,e.y-r],[e.s0,a,e.y],[0,c,0],e.k==="fusta"?ri:Pe,{t:.34,k:o});if(e.k==="llosa"||e.k==="pilar"||e.k==="muralla"){for(let[a,c]of[[e.s0,1],[e.s1,-1]])if(a>-15&&a<320&&!ys.some(l=>l!==e&&l.y===e.y&&l.x0<=e.x0&&l.x1>=e.x1&&(Lt(l.s1-a)<.01||Lt(l.s0-a)<.01))){let l=e.x1-e.x0,h=Et(2,Tc(l/.9));for(let f=0;f<h;f++){let p=e.x0+f*l/h,u=n()*.06;ue("llis",hn(a-c*.07,a+c*(.5+u)),Et(a-c*.07,a+c*(.5+u)),p+.03,p+l/h-.03,e.y-.3,e.y+.05+u*.5,f%2?Sn:Pe,{sub:3})}}}if(e.x0===-3.5&&e.x1===3.5&&e.s1<320)for(let a of[-1,1]){let c=vs((e.s1-e.s0)/1.1);for(let l=0;l<c;l++){let h=e.s0+l*(e.s1-e.s0)/c;ue("llis",h+.02,h+(e.s1-e.s0)/c-.02,a*3.02,a*3.3,-.05,.13+n()*.03,l%3?Pe:Sn,{f:"sSxXY",sub:9,k:f=>.75})}ue("terra",e.s0+.01,e.s1-.01,a*3.28,a*4.4,-.3,.09,gs,{f:"YsS",k:l=>.55})}}for(let[e,i]of xy)for(let s of[-1,1])Je("pedra",[e-.1,s*3.5,-5.2],[i+.1,s*3.5,-5.2],[e-.1,s*3.5,0],[0,-s,0],gs,{t:.34,k:r=>Hi(Ce(1+r[2]/5.2),1.2)});for(let e of Go)if(e.k==="pedra"){ue("pedra",e.s0,e.s1,e.x0,e.x1,e.y0,e.y1,Sn,{t:.36,k:s=>.8+.2*zt(e.y0,e.y1,s[2])});let i=8;for(let s=0;s<i;s++){let r=e.x0+s*(e.x1-e.x0)/i;ue("llis",e.s0-.1,e.s0+.45,r+.03,r+(e.x1-e.x0)/i-.03,e.y1-.22,e.y1+.05,s%2?Sn:Pe,{sub:3})}}else if(e.k==="merlet")ue("pedra",e.s0,e.s1,e.x0,e.x1,e.y0,e.y1,Pe,{t:.5}),ue("llis",e.s0-.08,e.s1+.08,e.x0-.08,e.x1+.08,e.y1-.1,e.y1+.04,Sn);else{let i=Tc((e.x1-e.x0)/.85);for(let s=0;s<=i;s++){let r=e.x0+s*(e.x1-e.x0)/i;oe("llis",new We(.09,.11,e.y1+.12,7),(e.s0+e.s1)/2,r,(e.y1+.12)/2,ti),oe("llis",Wr,(e.s0+e.s1)/2,r,e.y1+.16,ke,{sc:[.11,.11,.11]})}for(let s of[.25,.55])ue("fusta",(e.s0+e.s1)/2-.05,(e.s0+e.s1)/2+.05,e.x0,e.x1,s,s+.16,ti,{t:.8})}for(let e=2;e<112;e+=9.5)Dd(e,5.2+n()*.5,3.7,9,1+n()*.5);for(let e=6;e<114;e+=11)dy(e,e%2?-1:1);for(let e of[37,73.9,117])py(e,6);for(let[e,i]of[[7,-3.2],[7.8,3.25],[24,3.2],[31,-3.25],[48,-3.2],[73,3.25],[90,3.2],[95,-3.2],[113,3.2]])my(e,i,.9+n()*.25);for(let e=199;e<290;e+=8.5)Dd(e,5.3+n()*.5,3.7,9,1.1);for(let e=198;e<284;e+=3.6)for(let i of[-1,1]){let s=(e*7+i*3|0)%3,r=3.38,o=[];if(s===0)for(let a=0;a<26;a++){let c=a*.52,l=.12+a*.042;o.push([e+xt(c)*l,2.6+Z(c)*l])}else if(s===1)for(let a=0;a<3;a++)for(let c=0;c<9;c++)o.push([e-1.5+c*.37,1.7+a*.75+.22*Z(c*.8+a)]);else for(let a=0;a<3;a++)for(let c=0;c<=8+a*2;c++){let l=J*c/(8+a*2),h=.6+a*.45;o.push([e+xt(l)*h,1.6+Z(l)*h])}for(let[a,c]of o)pi(a,i*r,c,.3,"#ffbe5c",1.4);di(e,i*2.7,2.3,.95,.5,.16,5)}for(let e=118.4;e<190;e+=1.9)ys.some(i=>i.k==="muralla"&&i.y===0&&e>i.s0-.1&&e+1.1<i.s1+.1)&&ue("pedra",e,e+1.1,-1.75,-1.3,-.2,.85,Pe,{t:.5,k:i=>.8});for(let e=122;e<190;e+=6)ys.some(i=>i.k==="muralla"&&i.y===0&&e>i.s0+1&&e+1<i.s1-1)&&(ue("pedra",e,e+1.1,1.3,1.9,-9,-.6,Pe,{t:.34,k:i=>Hi(Ce(1+(i[2]+.2)/8.5),1.2)}),_y(e+.55));for(let[e,i]of[[118.6,2.9],[192,3.1]]){let s=new We(i,i*1.12,17,18,14,!0);oe("pedra",s,e+(e<150,0),-i-1.15,-.5,Pe,{tu:7,tv:6,k:r=>.9*zt(-9,3,r[2])+.1}),oe("teula",new Ni(i*1.28,4.4,18,4,!0),e,-i-1.15,10.1,Ws,{tu:8,tv:2}),oe("llis",new We(i*1.16,i*1.02,.5,18),e,-i-1.15,7.8,Sn);for(let r of[-.6,.5])pi(e+r*2,-1.3,4.6,.9,"#ffc861",.4)}for(let[e,i]of[[117.4,1],[195.8,-1]])for(let[s,r]of[[1.3,14],[-14,-1.3]])Je("pedra",[e,s,-9],[e,r,-9],[e,s,.05],[i,0,0],gs,{t:.3,k:o=>.35+.65*zt(-9,0,o[2])});for(let[e,i]of[[110,117.4],[195.8,204]])for(let s of[-1,1])Je("pedra",[e,s*14,-9],[i,s*14,-9],[e,s*14,.05],[0,s,0],gs,{t:.3,k:r=>.3+.6*zt(-9,0,r[2])});for(let[e,i]of[[118.4,gc(118.4)],[190.6,gc(190.6)]])oe("llis",new We(.12,.16,i+1,8),e,-1.05,(i-1)/2,ti),oe("llis",new We(.09,.09,1.6,7),e,-.45,i,ti,{r:[0,0,J/2]});for(let e of[0,1])si("llis",46,1,(i,s)=>{let r=118.4+i*72.2;return[r,e?(s-.5)*.09:0,gc(r)+(e?0:(s-.5)*.09)]},et("#3a2438"),{n:e?[0,0,1]:[0,1,0]});for(let e=0;e<64;e++){let i=112+n()*92,s=-9-n()*34,r=2.4+n()*2.4,o=2.5+n()*3.6,a=-9+n()*1.4,c=Vs[n()*Vs.length|0];ue("paret",i-r,i+r,s-2.4,s+2.4,a,a+o,c,{t:.2,sub:3,k:l=>.62});for(let l of[-1,1])si("teula",3,2,(h,f)=>[i-r-.3+h*(r*2+.6),s+l*(2.8-f*2.8),a+o-.1+f*1.7],Ws,{n:[0,l*.5,.8],uv:(h,f)=>[h*r,f*1.6],k:h=>.8});for(let l=0;l<3;l++)if(n()<.6){let h=i-r+.8+l*(r*2-1.6)/2;Je("llis",[h-.3,s+2.43,a+o*.45],[h+.3,s+2.43,a+o*.45],[h-.3,s+2.43,a+o*.45+.8],[0,1,0],mu,{e:1})}}{ue("pedra",146-2.2,146+2.2,-24-2.2,-24+2.2,-9,8,Sn,{t:.3,k:r=>.7}),ue("llis",146-2.6,146+2.6,-24-2.6,-24+2.6,8,-9+17.5,Pe),oe("teula",new Ni(3.6,5,4,3,!0),146,-24,11,Ws,{r:[0,J/4,0],tu:6,tv:2});for(let r of[-.9,.9])Je("llis",[146+r-.5,-24+2.23,4],[146+r+.5,-24+2.23,4],[146+r-.5,-24+2.23,-9+15.6],[0,1,0],je,{e:1})}for(let e=0;e<14;e++){let i=e/14*pe,s=304+xt(i)*8.6,r=Z(i)*8.6;Lt(r)<3.4&&s<304||vy(s,r)}Je("terra",[285.4,-19,-.02],[330,-19,-.02],[285.4,19,-.02],[0,0,1],eu,{t:.3,sub:1.6,k:e=>1-.5*zt(9,17,Ue(e[0]-304,e[1]))});for(let e of[-1,1])for(let[i,s,r]of[[286.2,292.4,10.4],[292.4,299,11.4],[299,305.6,11.9],[305.6,312.2,11.6],[312.2,318,10.6]])Ld(e,i,s,6+n()*2.4,n,{X:r});for(let e of[-1,1])Je("paret",[286,e*3.5,0],[286,e*10.4,0],[286,e*3.5,6.6],[1,0,0],Vs[e>0?0:3],{t:.2,k:Vi});{Je("paret",[318.4,-12,0],[318.4,12,0],[318.4,-12,5.4],[-1,0,0],Vs[2],{t:.2,k:Vi}),Je("pedra",[318.4-.5,-4.2,0],[318.4-.5,4.2,0],[318.4-.5,-4.2,8.4],[-1,0,0],Sn,{t:.3,k:Vi});for(let r of[-1,1])Je("pedra",[318.4-.5,r*4.2,0],[318.4+1,r*4.2,0],[318.4-.5,r*4.2,8.4],[0,r,0],Pe,{t:.3,k:o=>.8});for(let r=0;r<9;r++){let o=-4+r;ue("pedra",318.4-.7,318.4+.4,o-.36,o+.36,8.4,8.4+.5+1.9*xt(o/4*J/2),Sn,{t:.4})}si("llis",12,1,(r,o)=>{let a=J*r;return[318.4-.56,-xt(a)*1.15*o,2.5+Z(a)*1.15*o]},et("#4a2416"),{n:[-1,0,0]}),ue("fusta",318.4-.6,318.4-.5,-1.15,1.15,0,2.5,et("#7a3f24"),{f:"s",t:.8});for(let r=0;r<11;r++){let o=J*(r+.5)/11;oe("llis",new hi(.42,.5,.4),318.4-.6,-xt(o)*1.4,2.5+Z(o)*1.4,r%2?Pe:Sn,{r:[0,0,J/2-o]})}for(let r of[-1,1])for(let o=0;o<5;o++)ue("llis",318.4-.8,318.4-.4,r*1.4-.24,r*1.4+.24,o*.5+.02,o*.5+.48,(o+r)%2?Pe:Sn,{sub:9});oe("llis",new We(.95,.95,.1,20),318.4-.56,0,6,mu,{r:[J/2,0,0],e:1}),oe("llis",new Fi(1,.17,7,22),318.4-.6,0,6,Pe);for(let r=0;r<4;r++)ue("llis",318.4-.66,318.4-.6,-.05,.05,5.05,6.95,ri,{sub:9});di(318.4-2.5,0,4.6,.9,.55,.2,8);let s=6.6;ue("pedra",318.4,318.4+4.4,s-2.2,s+2.2,0,15,Sn,{t:.3,f:"sxXS",k:r=>.8}),ue("llis",318.4-.3,318.4+4.7,s-2.5,s+2.5,15,15.5,Pe),oe("teula",new Ni(3.5,5,4,3,!0),318.4+2.2,s,18,Ws,{r:[0,J/4,0],tu:6,tv:2});for(let r of[-.95,.95])Je("llis",[318.4-.03,s+r-.5,11],[318.4-.03,s+r+.5,11],[318.4-.03,s+r-.5,13.6],[-1,0,0],je,{e:1}),oe("llis",new We(.16,.4,.6,9),318.4-.1,s+r,12.6,ke,{e:.5});oe("llis",new We(.85,.85,.08,20),318.4-.05,s,8.8,gi,{r:[J/2,0,0],e:.7}),ue("llis",318.4-.12,318.4-.08,s-.05,s+.05,8.8,9.4,je),ue("llis",318.4-.12,318.4-.08,s-.02,s+.42,8.76,8.86,je)}oe("llis",new We(.09,.13,6.4,8),311.5,0,3.2,ti);for(let e=0;e<9;e++){let i=e/9*pe+.2,s=311.5-xt(i)*0,r=[304+xt(i)*10.6,Z(i)*10.6,5.4];for(let o=1;o<9;o++){let a=o/9,c=[ie(311.5,r[0],a),ie(0,r[1],a),ie(6.3,r[2],a)-3.2*a*(1-a)];oe("llis",jd,c[0],c[1],c[2],gi,{sc:[.34,.34,.34],r:[0,J,.6+o],e:.92,vc:1}),pi(c[0],c[1],c[2],.55)}si("llis",8,1,(o,a)=>[ie(311.5,r[0],o),ie(0,r[1],o)+(a-.5)*.04,ie(6.3,r[2],o)-3.2*o*(1-o)+.16],je,{n:[0,0,1]})}di(304,0,4,1.3,.75,.3,15)}var gc=n=>{let t=(n-118.4)/72.2;return 8.6-1.5*4*t*(1-t)},gu=[],xy=[[26,28.6],[50,57],[75.5,88.9],[208,210.6],[222.4,226],[236.4,240],[250.4,253],[262.4,267],[281,285.4]],Lc=n=>n>112&&n<197?-7.8:-4.3;function _y(n){oe("llis",new We(.16,.07,.5,7),n,1.62,-.4,ti),pi(n,1.62,.05,1.4,"#ff9a3a",2),pi(n,1.62,.02,.6,"#fff0a8",2),di(n,2.1,.1,1.2,.6,.2,6)}function vy(n,t){oe("llis",new We(.06,.09,2.1,6),n,t,1.05,ri),oe("llis",new We(.24,.1,.34,8),n,t,2.2,je),pi(n,t,2.6,1.9,"#ff9a3a",2),pi(n,t,2.5,.8,"#fff0a8",2),di(n,t,2.7,.9,.45,.16,6)}var Iu=kt(-.62,.5,-.6).normalize(),iu=et("#6e69c9"),su=et("#4a3260"),ru=et("#bcd0ff");function yy(n){let t={};for(let o of Tu){o.p=Xt(o.s,o.x,o.y);for(let a=Ro((o.s-o.R)/8);a<=Ro((o.s+o.R)/8);a++)(t[a]??=[]).push(o)}let e=kt(),i=kt(),s=[],r=0;for(let o of Ec.values()){let a=o.p.length/3,c=new Float32Array(a*3),l=new Float32Array(a*3);for(let u=0;u<a;u++){let x=o.p[u*3],v=o.p[u*3+1],m=o.p[u*3+2],d=Ms(x),M=xt(d),y=Z(d),_=o.n[u*3],R=o.n[u*3+1],A=o.n[u*3+2],I=o.e[u];Xt(x,v,m,e),c[u*3]=e.x,c[u*3+1]=e.y,c[u*3+2]=e.z,i.set(y*_+M*R,A,-M*_+y*R);let P=0,E=0,S=0,D=.5+.5*i.y;P=ie(su.r,iu.r,D)*1.15,E=ie(su.g,iu.g,D)*1.15,S=ie(su.b,iu.b,D)*1.15;let w=Et(0,i.dot(Iu));if(A>.8&&m<3.2&&(x<117||x>196)){let N=0;for(let[q,B]of gu)B<0&&(N=Et(N,Re(-((x-q-(v+3.5)*-.9)**2)/.9)));w*=N}else w*=zt(1,5.5,m+(x>117&&x<196?6:0));P+=ru.r*w*1.1,E+=ru.g*w*1.1,S+=ru.b*w*1.1;for(let N of t[Ro(x/8)]||[]){let q=N.p.x-e.x,B=N.p.y-e.y,tt=N.p.z-e.z,Y=q*q+B*B+tt*tt;if(Y>N.R*N.R)continue;let at=fu(Y)||1,ht=1-Y/(N.R*N.R),gt=ht*ht*1.7*Et(0,(i.x*q+i.y*B+i.z*tt)/at*.72+.28);P+=N.r*gt,E+=N.g*gt,S+=N.b*gt}let F=N=>N>.9?.9+(N-.9)/(1+(N-.9)*1.4):N;P=ie(F(P),1,I),E=ie(F(E),1,I),S=ie(F(S),1,I),l[u*3]=o.c[u*3]*P,l[u*3+1]=o.c[u*3+1]*E,l[u*3+2]=o.c[u*3+2]*S}let h=o.i,f=new Oe;for(let u=0;u<h.length;u+=3){let x=h[u]*3,v=h[u+1]*3,m=h[u+2]*3,d=c[v]-c[x],M=c[v+1]-c[x+1],y=c[v+2]-c[x+2],_=c[m]-c[x],R=c[m+1]-c[x+1],A=c[m+2]-c[x+2],I=M*A-y*R,P=y*_-d*A,E=d*R-M*_,S=Ms(o.p[x]),D=xt(S),w=Z(S),F=o.n[x]+o.n[v]+o.n[m],N=o.n[x+1]+o.n[v+1]+o.n[m+1],q=o.n[x+2]+o.n[v+2]+o.n[m+2];if(I*(w*F+D*N)+P*q+E*(-D*F+w*N)<0){let B=h[u+1];h[u+1]=h[u+2],h[u+2]=B}}f.setAttribute("position",new Ge(c,3)),f.setAttribute("color",new Ge(l,3)),Fo[o.m].map&&f.setAttribute("uv",new ne(o.u,2)),f.setIndex(a>65535?new Ar(h,1):new wr(h,1)),f.computeBoundingSphere();let p=new ee(f,Fo[o.m]);p.matrixAutoUpdate=!1,n.add(p),s.push(p),r+=h.length/3}return Ec.clear(),{peces:s,tri:r}}function Qd(n,t,e,i){let s=Xt(n,t,e),r=0,o=0,a=0;for(let c of Tu){if(Lt(c.s-n)>c.R)continue;let l=c.p.distanceToSquared(s);if(l<c.R*c.R){let h=1-l/(c.R*c.R);r+=c.r*h*h,o+=c.g*h*h,a+=c.b*h*h}}return i.setRGB(r,o,a)}var _e=()=>[],V=(n,t,e,i=[0,0,0],s=[0,0,0],r=[1,1,1],o)=>{let a=new de().compose(kt(...i),new an().setFromEuler(new tn(...s)),kt(...typeof r=="number"?[r,r,r]:r));return n.push({g:t,c:e.isColor?e:et(e),M:a,fc:o}),n},My=new Zt;function sn(n){let t=0,e=0;for(let u of n)t+=u.g.attributes.position.count,e+=u.g.index?u.g.index.count:u.g.attributes.position.count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Uint16Array(e),a=kt(),c=kt(),l=new Zt,h=0,f=0;for(let u of n){let x=u.g.attributes.position,v=u.g.attributes.normal,m=new te().getNormalMatrix(u.M),d=u.M.determinant()<0;for(let y=0;y<x.count;y++){a.fromBufferAttribute(x,y),u.vc?l.setRGB(1,1,1).lerp(My.fromBufferAttribute(u.g.attributes.color,y),u.vc).multiply(u.c):u.fc?u.fc(a,l.copy(u.c)):l.copy(u.c),a.applyMatrix4(u.M),c.fromBufferAttribute(v,y).applyMatrix3(m).normalize();let _=(h+y)*3;i[_]=a.x,i[_+1]=a.y,i[_+2]=a.z,s[_]=c.x,s[_+1]=c.y,s[_+2]=c.z,r[_]=l.r,r[_+1]=l.g,r[_+2]=l.b}let M=u.g.index?u.g.index.count:x.count;for(let y=0;y<M;y++){let _=d?y%3===1?y+1:y%3===2?y-1:y:y;o[f+y]=h+(u.g.index?u.g.index.getX(_):_)}h+=x.count,f+=M}let p=new Oe;return p.setAttribute("position",new Ge(i,3)),p.setAttribute("normal",new Ge(s,3)),p.setAttribute("color",new Ge(r,3)),p.setIndex(new Ge(o,1)),p}var Sy={value:et("#7f8cff")},by={value:.7},Ey={value:.2},Yr=n=>(n.onBeforeCompile=t=>{t.uniforms.uRim=Sy,t.uniforms.uRimK=by,t.uniforms.uJo=Ey,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimK,uJo;`).replace("#include <opaque_fragment>",`{ float rm=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),2.6); outgoingLight+=uRim*uRimK*rm*(.12+diffuseColor.rgb*1.05)+diffuseColor.rgb*uJo; }
#include <opaque_fragment>`)},n),Ty=Yr(new Bs({vertexColors:!0,roughness:.58,metalness:0})),Gn=Yr(new us({vertexColors:!0})),D1=new Ye({vertexColors:!0}),G={esf:new ui(1,24,18),esfB:new ui(1,12,9),cap:(n,t,e=4,i=10)=>new _o(n,t,e,i),cub:new hi(1,1,1),cil:(n,t,e,i=12)=>new We(n,t,e,i),tor:(n,t,e=6,i=20,s=pe)=>new Fi(n,t,e,i,s),con:(n,t,e=12)=>new Ni(n,t,e),tub:(n,t,e=24,i=8)=>new tc(new mo(n.map(s=>kt(...s))),e,t,i)},ye=et("#fbefd6"),tp=et("#d9b98d"),Gs=et("#fffaf0"),fs=et("#1d1828"),jn=et("#e8262f"),wy=et("#dcb478"),Ay=et("#dfe6f5"),ep=et("#b0662f"),ou=(n=.5)=>(t,e)=>{e.lerp(tp,n*zt(.2,-.9,t.y))},np=(n,t,e)=>{let i=Lt(n),s=zt(-.02,.2,e),r=1-(((i-.41+.1*t)/.29)**2+((t-.015)/.315)**2),o=.066-.24*(t+.335),a=1-(((i-o)/.056)**2+((t+.35)/.115)**2);return{q:r,n:a,f:s}};function Ry(){let n=new ui(1,92,68),t=n.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i),a=fu(Et(0,1-r*r))||1e-6,c=s/a,l=o/a,h=fu(Et(0,1-Hi(Lt(r),9))),f=zt(-.2,-.66,r),{q:p,n:u,f:x}=np(s,r,o),v=c*ie(a,.55*h,f),m=l>0?l*ie(a,.86*h,f):l*ie(a*1.1,.3*h,zt(-.05,-.72,r)),d=Re(-(((r+.29)/.13)**2))*zt(.45,.8,Lt(c))*zt(-.3,.25,l);v+=Br(s)*.085*d;let M=Re(-(((Lt(s)-.4)/.34)**2+((r-.37)/.1)**2))*x;m+=.05*M-x*(.4*zt(.1,.85,p)+.12*zt(.12,1,u)),t.setXYZ(i,v*.5,r*.465,m*.5)}n.computeVertexNormals();let e=n.attributes.normal;for(let i=0;i<=68;i++){let s=i*93,r=s+92,o=kt().fromBufferAttribute(e,s).add(kt().fromBufferAttribute(e,r)).normalize();e.setXYZ(s,o.x,o.y,o.z),e.setXYZ(r,o.x,o.y,o.z)}return n}var Cy=()=>ei(1024,512,(n,t,e)=>{let i=n.createImageData(t,e),s=i.data,r=[251,239,214],o=[214,178,140],a=[24,12,34];for(let h=0,f=0;h<e;h++){let p=(h+.5)/e*J,u=xt(p),x=Z(p);for(let v=0;v<t;v++,f+=4){let m=(v+.5)/t*pe,d=-xt(m)*x,M=Z(m)*x,{q:y,n:_,f:R}=np(d,u,M),A=Lt(d),I=.5*zt(-.15,-.85,u)+.3*Re(-(((A-.86)/.1)**2+((u+.02)/.28)**2))*zt(-.1,.3,M)-.25*zt(.35,.95,u);I+=R*.6*zt(-.55,0,y)+R*.35*zt(-1.6,0,_),I=Ce(I);let P=Et(R*zt(-.02,.05,y),R*zt(-.05,.12,_),R*zt(-.87,-.9,u),zt(-.95,-.975,u));for(let E=0;E<3;E++)s[f+E]=ie(ie(r[E],o[E],I),a[E],P);s[f+3]=255}}n.putImageData(i,0,0);let c=(h,f,p)=>{n.strokeStyle=p,n.lineWidth=f,n.lineJoin=n.lineCap="round",n.beginPath(),h.forEach(([u,x],v)=>n[v?"lineTo":"moveTo"](u*t,x*e)),n.stroke()},l=(h,f,p,u,x,v)=>Array.from({length:x+1},(m,d)=>{let M=d/x;return[ie(h,p,M)+(d%2?v:-v)*.5,ie(f,u,M)+(d%2?v:-v)]});for(let[h,f]of[[7,"rgba(150,104,84,.35)"],[3,"#8d6350"]])c(l(.75,.03,.75,.25,9,.007),h,f),c(l(.75,.25,.61,.47,9,.008),h,f),c(l(.75,.25,.89,.47,9,.008),h,f),c([[.335,.17],[.322,.215],[.334,.24],[.318,.285],[.326,.31]],h*1.15,f),c([[.322,.215],[.308,.232]],h,f)},!1),Iy=Yr(new Bs({map:Cy(),roughness:.55})),Py=Ry(),Ud=(n,t)=>new _o(n,t,3,9),Nd=(n,t,e,i)=>{let s=[],o=0,a,c;for(let l=0;l<=200;l++){let h=-i+2*i*l/200,f=Z(h)*n,p=xt(h)*t;l&&(o+=Ue(f-a,p-c)),a=f,c=p,s.push([o,h])}return Array.from({length:e},(l,h)=>{let f=o*(h+.5)/e;return s.find(p=>p[0]>=f)[1]})};function Ly(){let n=new Fs;n.moveTo(-.1,-.1),n.bezierCurveTo(.3,.34,1.05,.34,1.6,-.42),n.bezierCurveTo(1.12,-.02,.5,.04,.03,-.32),n.closePath();let t=new ja(n,{depth:.036,bevelEnabled:!0,bevelSize:.03,bevelThickness:.022,bevelSegments:2,curveSegments:20});return t.translate(0,0,-.018),t}var Nr=kt(),xs=kt(),ip=kt(),sp=kt(),rp=kt(),op=kt(),xc=new de,Fd=new de,Dy=new an,Uy=new an,Od=new an,U1=kt(1),Ny=kt(0,1);function Bd(n,t,e,i,s,r){let a=n.position,c=Nr.copy(a).sub(i);c.addScaledVector(s,-c.dot(s)),c.lengthSq()<1e-5&&c.set(0,1,0).addScaledVector(s,-s.y),c.normalize(),Od.setFromRotationMatrix(xc.makeBasis(s,c,xs.crossVectors(s,c)));let l=ip.copy(i).addScaledVector(c,.092).sub(a),h=l.length();l.divideScalar(h||1),h=Ce(h,.12,.27*1.985);let f=J-Math.acos(Ce((2*.27*.27-h*h)/(2*.27*.27),-1,1)),p=-.27-.27*xt(f),u=.27*Z(f),x=Ue(p,u)||1,v=sp.set(0,p/x,u/x),m=rp.set(0,-1,0);m.addScaledVector(v,-m.dot(v)),m.lengthSq()<1e-6&&m.set(0,0,-1),m.normalize(),xc.makeBasis(v,m,xs.crossVectors(v,m));let d=op.copy(r).addScaledVector(l,-r.dot(l)).normalize();Fd.makeBasis(l,d,xs.crossVectors(l,d)),n.quaternion.setFromRotationMatrix(Fd.multiply(xc.transpose())),t.rotation.set(-f,0,0),e.quaternion.copy(n.quaternion).multiply(t.quaternion).invert().multiply(Od)}function xu(){let n={g:new Qe},t=(s,r=0,o=0,a=0)=>{let c=new Qe;return c.position.set(r,o,a),s.add(c),c},e=(s,r,o=Ty)=>{let a=new ee(sn(r),o);return s.add(a),a};n.cos=t(n.g),n.pel=t(n.cos,0,.62),n.tor=t(n.pel,0,.04),n.cap=t(n.tor,0,.64),n.os=t(n.cap,0,.5,.03),n.os.scale.setScalar(.88),n.mand=t(n.os,0,-.13,-.02);{let s=_e();V(s,G.cap(.17,.14,4,14),fs,[0,.02,0],[0,0,J/2],[1,1,.86]),V(s,G.tor(.15,.055,6,18,J*1.15),ye,[.02,.06,-.1],[.2,0,J*.92],[1.15,.8,1.1]);for(let r of[-1,1])V(s,G.esfB,ye,[r*.15,.05,-.09],[0,0,0],[.075,.1,.07]);for(let[r,o]of[[.1,1],[.165,.97]])V(s,G.tor(.207*o,.05,8,24),jn,[0,r,0],[J/2+.05*(r>.12?1:-1),0,0],[1,.92,1]);V(s,G.esfB,jn,[-.17,.12,-.13],[0,0,0],[.085,.08,.07]),e(n.pel,s)}{let s=_e();V(s,G.cap(.2,.2,5,16),fs,[0,.32,0],[0,0,0],[1.12,1.05,.82]);for(let r=0;r<4;r++){let o=.225-.012*r-(r===3?.02:0),a=.5-r*.095;V(s,G.tor(o,.027,6,22,J*.8),ye,[0,a,0],[J/2+.16,0,J*.1],[1.08,.82,1.2]),V(s,G.tor(o,.027,6,22,J*.78),ye,[0,a+.015,0],[-J/2-.2,0,J*.11],[1.08,.84,1.2])}for(let r=0;r<7;r++)V(s,G.esfB,ye,[0,.62-r*.085,-.185+.012*Lt(r-3)],[0,0,0],[.052,.036,.045]);V(s,G.cap(.03,.2,3,8),ye,[0,.42,.185],[.08,0,0]);for(let r of[-1,1])V(s,G.esfB,ye,[r*.135,.47,-.175],[.12,r*.25,-r*.35],[.062,.105,.028]),V(s,G.cap(.028,.2,3,8),ye,[r*.12,.6,.09],[0,-r*.3,J/2+r*.12]),V(s,G.esf,fs,[r*.24,.56,0],[0,0,0],[.1,.09,.09]),V(s,G.esfB,ye,[r*.275,.575,0],[0,0,0],[.075,.066,.075]);V(s,G.cil(.055,.07,.16,10),tp,[0,.69,0]),e(n.tor,s)}{n.crani=new ee(Py,Iy),n.os.add(n.crani);let s=_e();for(let r of Nd(.272,.425,8,1.22))V(s,Ud(.047,.045),Gs,[Z(r)*.262,-.42,xt(r)*.412],[0,r,0],[1,1,.8]);e(n.os,s)}{let s=[[-.29,.04,-.03],[-.3,-.16,-.02],[-.285,-.34,.05],[-.2,-.42,.27],[0,-.44,.385],[.2,-.42,.27],[.285,-.34,.05],[.3,-.16,-.02],[.29,.04,-.03]],r=_e();V(r,G.tub(s,.068,34,9),ye,[0,0,0],[0,0,0],1,ou(.3)),V(r,G.esfB,ye,[0,-.45,.395],[0,0,0],[.135,.08,.075]);for(let o of Nd(.255,.4,7,1.08))V(r,Ud(.043,.025),Gs,[Z(o)*.24,-.368,xt(o)*.385],[0,o,0],[1,1,.8]);V(r,G.esf,et("#c23a44"),[0,-.4,.19],[0,0,0],[.15,.035,.2]),e(n.mand,r)}n.ull=[-1,1].map(s=>{let r=t(n.os,s*.196,.004,.325);r.rotation.y=s*.22;let o=new ee(G.esf,new Ye({color:"#ffd83f"}));o.scale.set(.106,.116,.045);let a=new ee(G.esfB,new Ye({color:"#ff7a1a"}));a.scale.set(.062,.068,.035),a.position.z=.025;let c=new ee(G.esfB,new Ye({color:"#1a0a10"}));c.scale.set(.034,.042,.03),c.position.z=.045;let l=new ee(G.esfB,new Ye({color:"#fff"}));return l.scale.set(.017,.019,.01),l.position.set(-.03,.036,.074),r.add(o,a,c,l),r.userData.n=[a,c],r}),n.cel=[-1,1].map(s=>{let r=t(n.os,s*.205,.2,.42),o=_e();return V(o,G.cap(.038,.2,4,10),ye,[0,0,0],[0,s*.46,J/2],[1,1,1.1]),e(r,o),r});{let s=n.car=t(n.os,0,.1,-.55),r=_e(),o=et("#b9c26a");s.rotation.x=.1,V(r,G.esf,o,[0,.02,.07],[.1,0,0],[.09,.25,.06]),n.carC=t(s,0,-.03,-.05);let a=_e();a.push({g:hy,c:gi,M:new de().compose(kt(0,0,-.09),new an().setFromEuler(new tn(0,J,2.2)),kt(.37,.37,.37)),vc:1}),n.clo=new ee(sn(a),new Ye({vertexColors:!0})),n.carC.add(n.clo),e(s,r,Gn),n.ban=[-1,1].map(c=>{let l=t(s,c*.045,.23,.03),h=_e();return V(h,G.cap(.017,.17,3,7),o,[0,.1,0]),V(h,G.esfB,Gs,[0,.21,0],[0,0,0],.047),V(h,G.esfB,je,[0,.215,-.036],[0,0,0],.022),e(l,h,Gn),l})}let i=(s,r,o,a)=>{for(let[c,l]of[[a*.03,0],[0,.032],[0,-.032]])V(s,G.cap(o*.95,r-o*2,3,8),ye,[c,-r/2,l])};for(let[s,r]of[["R",-1],["L",1]]){let o=n["cu"+s]=t(n.pel,r*.125,-.02),a=n["ca"+s]=t(o,0,-.29),c=n["pe"+s]=t(a,0,-.27),l=_e();V(l,G.cap(.075,.2,4,10),fs,[0,-.14,0]),V(l,G.cap(.036,.17,3,8),ye,[0,-.14,-.055]),V(l,G.cap(.036,.17,3,8),ye,[0,-.14,.05]),e(o,l),l=_e(),V(l,G.esfB,ye,[0,0,.03],[0,0,0],[.07,.075,.065]),V(l,G.cap(.056,.17,4,10),fs,[0,-.13,0]),V(l,G.cap(.03,.16,3,8),ye,[0,-.13,-.045]),V(l,G.cap(.03,.16,3,8),ye,[0,-.13,.045]);for(let[u,x]of[[-.17,.3],[-.21,-.3],[-.13,-.3]])V(l,G.tor(.066,.013,5,14),jn,[0,u,0],[J/2+x,0,0]);e(a,l),l=_e(),V(l,G.esf,wy,[0,-.04,.07],[0,0,0],[.125,.055,.215],(u,x)=>{x.multiplyScalar(.86+.14*Z(qr(u.x,u.z)*26))}),V(l,G.esf,Gs,[0,.005,.1],[0,0,0],[.107,.08,.165]),V(l,G.esfB,Gs,[0,.02,-.05],[0,0,0],[.085,.085,.075]),V(l,G.tor(.075,.016,5,14),jn,[0,.05,0],[J/2+.5,0,0]),V(l,G.esfB,jn,[0,.08,.09],[0,0,0],[.04,.026,.036]),e(c,l);let h=n["br"+s]=t(n.tor,r*.29,.56),f=n["av"+s]=t(h,0,-.27),p=n["ma"+s]=t(f,0,-.27);l=_e(),V(l,G.cap(.05,.19,4,10),fs,[0,-.13,0]),i(l,.25,.031,r),e(h,l),l=_e(),V(l,G.esfB,ye,[0,0,0],[0,0,0],.058),V(l,G.cap(.043,.17,4,9),fs,[0,-.13,0]),i(l,.25,.027,r),V(l,G.tor(.052,.02,5,12),fs,[0,-.235,0],[J/2,0,0]),e(f,l),l=_e(),V(l,G.esf,ye,[0,-.055,0],[0,0,0],[.088,.092,.062],ou(.3));for(let u=0;u<3;u++)V(l,G.cap(.032,.055,3,8),ye,[(u-1)*.058,-.15,.012],[-.25,0,(u-1)*.12]),V(l,G.cap(.03,.04,3,8),ye,[(u-1)*.065,-.205,.045],[-.9,0,0]);V(l,G.cap(.032,.06,3,8),ye,[-r*.088,-.075,.035],[-.3,0,-r*.75]),n["mo"+s]=e(p,l),l=_e(),V(l,G.esf,ye,[0,-.035,-.02],[0,0,0],[.092,.065,.07],ou(.3));for(let u=0;u<3;u++)V(l,G.tor(.062,.031,6,14,J*1.5),ye,[(u-1)*.06,-.092,0],[0,J/2,J*.75-.3]);V(l,G.cap(.03,.07,3,8),ye,[0,-.05,.062],[.4,0,1.2]),n["mt"+s]=e(p,l),n["mt"+s].visible=!1}n.dal=t(n.tor,-.5,.34,.14);{let s=_e();V(s,G.tub([[0,-1,.02],[.05,-.5,0],[0,0,0],[-.03,.6,0],[.02,1.1,0],[0,1.46,0]],.037,30,8),ep,[0,0,0],[0,0,0],1,(o,a)=>{a.multiplyScalar(.86+.28*Z(o.y*17)**2)});for(let o of[-.45,.42])V(s,G.cap(.03,.13,3,8),ri,[.09,o,0],[0,0,J/2-.3]);for(let o of[1.2,1.26,1.32])V(s,G.tor(.046,.017,5,12),jn,[.01,o,0],[J/2,0,0]);e(n.dal,s);let r=_e();V(r,Ly(),Ay,[0,1.46,0],[0,0,0],1,(o,a)=>{a.lerp(et("#8d97ba"),.75*zt(-.02,.16,o.y+.1-.28*Z(Ce(o.x/1.6)*J)))}),n.ful=new ee(sn(r),Yr(new Bs({vertexColors:!0,roughness:.22,metalness:.25,emissive:"#39456b"}))),n.dal.add(n.ful),n.dal.add(new ee(Oy,Fy))}{let r=new Oe;r.setAttribute("position",new Ge(new Float32Array(54),3)),r.setAttribute("normal",new Ge(new Float32Array(54),3));let o=[],a=[];for(let c=0;c<9;c++){let l=1-.25*c/9;for(let h=0;h<2;h++)c>7?o.push(ke.r,ke.g,ke.b):o.push(jn.r*l,jn.g*l,jn.b*l);c<8&&a.push(c*2,c*2+1,c*2+2,c*2+1,c*2+3,c*2+2)}r.setAttribute("color",new ne(o,3)),r.setIndex(a),n.cua=new ee(r,new us({vertexColors:!0,side:Rn,emissive:"#5a0a10"})),n.cua.frustumCulled=!1,n.cp=Array.from({length:9},()=>kt(1e4)),n.cv=Array.from({length:9},()=>kt())}return n.A={},n.dp=kt(-.5,.34,.14),n.dq=new an,n.tw=0,n.t=0,n.fase=0,n.g.traverse(s=>{s.isMesh&&(s.frustumCulled=!1)}),n}var Fy=new Ye({map:ei(1024,128,(n,t,e)=>{n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2b1d44";let i=Array.from("NEMINI PARCO");i.forEach((s,r)=>{let o=(r+.5)/i.length;n.font=`${ie(108,74,Hi(Lt(o*2-1),2))|0}px Chango,serif`,n.fillText(s,40+o*(t-80),e*.54)})},!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Oy=(()=>{let t=[],e=[],i=[];for(let r of[1,-1])for(let o=0;o<=16;o++){let a=o/16,c=.2+a*1,l=1.46+.02+.245*Z(a*2.2+.35)-.42*a*a*a*.62-.06,h=.085*(1-.3*a),f=t.length/3;t.push(c,l-h,r*.046,c,l+h,r*.046);let p=r>0?a:1-a;e.push(p,0,p,1),o<16&&(r>0?i.push(f,f+2,f+1,f+1,f+2,f+3):i.push(f,f+1,f+2,f+1,f+3,f+2))}let s=new Oe;return s.setAttribute("position",new ne(t,3)),s.setAttribute("uv",new ne(e,2)),s.setIndex(i),s})(),By={hy:0,lx:0,lz:0,tx:0,ty:0,tz:0,cx:0,cy:0,cz:0,cu:0,jw:.05,cuR:0,cuL:0,caR:.05,caL:.05,peR:0,peL:0,bRx:.1,bRz:-.3,cRx:-.35,bLx:.1,bLz:.3,cLx:-.35,ce:0,pu:1},zy=kt(-.75,-.35,-.6),ky=kt(.75,-.35,-.6),Hy=(n,t,e)=>(Nr.set(...t).normalize(),xs.set(...e),xs.addScaledVector(Nr,-xs.dot(Nr)).normalize(),n.setFromRotationMatrix(xc.makeBasis(xs,Nr,ip.crossVectors(xs,Nr))));function _u(n,t,e){let i=n.A,s={...By};n.t+=e;let r=n.t;n.fase+=e*(5+t.v*13.5);let o=n.fase,a=Z(o),c=xt(o),l=16,h=[-.5,.34,.14],f=[.03,1,-.02],p=[1,0,.05],u=0,x=null,v=!1;if(t.ball){let _=t.ball*pe,R=Z(_),A=Lt(R);Object.assign(s,{hy:.17*A,tz:.18*R,cz:-.28*R,cy:.2*Z(_*.5),cuR:-1*Et(0,R),caR:1.4*Et(0,R),cuL:-1*Et(0,-R),caL:1.4*Et(0,-R),bLx:-2.4-.3*A,bLz:.5+.3*R,cLx:-.5,bRx:-2.4,bRz:-.4,cRx:-.4,jw:.22+.25*A,ce:.35}),h=[-.06-.1*R,.62+.22*A,.36],f=[-.35*R,1,-.12],p=[1,.2*R,.1],u=-.05,x=-.3,l=20}else if(t.puja){let _=t.puja,R=zt(.45,1,_);Object.assign(s,{hy:-.05*R,lx:.25*R,cuR:-1.3*R,caR:1.5*R,cuL:.3-.5*Z(r*16)*(1-R),caL:.5,peR:.3,bLx:-2.9+1.6*R,bLz:.2,cLx:-.3,jw:.3*(1-R),ce:.45*(1-R)}),h=[-.3,.8-.5*R,.3],f=[.1,1,.35],p=[.3,.1,1],l=30}else if(t.cau)Object.assign(s,{lx:-.15,cuR:-.6+.8*Z(r*19),cuL:-.6-.8*Z(r*19),caR:.8,caL:.8,bLx:-2.6+.7*Z(r*21),bLz:.9+.3*xt(r*17),cLx:-.3,cx:-.35,cu:.12,jw:.6,ce:.6,pu:.5}),h=[-.55,.75+.1*Z(r*18),.1],f=[-.2,1,.1],l=26;else if(t.gir)Object.assign(s,{hy:-.04,tz:.1,cuR:-.45,cuL:.35,caR:.6,caL:.4,bLx:-1.4,bLz:1.35,cLx:-.1,jw:.42,ce:-.35}),h=[-.74,.44,.12],f=[-1,.08,.1],p=[0,0,1],u=0,l=34;else if(t.terra)if(t.v>.08){let _=t.v;Object.assign(s,{hy:-.03+.08*Lt(c)*_,lx:.26*_,lz:-.05*a*_,ty:.22*a*_,tz:.05*a*_,cy:-.2*a*_,cx:-.2*_,cz:.07*Z(o+.6)*_,cu:.03*Et(0,xt(2*o))*_,cuR:-1.12*a*_,cuL:1.12*a*_,caR:(.35+1.25*Et(0,xt(o+.35)))*_,caL:(.35+1.25*Et(0,-xt(o+.35)))*_,peR:.35*a*_,peL:-.35*a*_,bLx:-1.15*a*_,bLz:.28,cLx:-1.35,bRx:1.15*a*_,cRx:-1.35,jw:.08,ce:-.06}),h=[-.45,.36+.035*Lt(a),.24+.05*a*_],f=[.05,1,-.34],p=[1,.04*c,.12],l=26,t.por&&Object.assign(s,{bLx:-2.5+.5*Z(o*1.5),bLz:.7,cLx:-.5,jw:.55,ce:.6,pu:.55,cx:-.06})}else{let _=r*.5%7;Object.assign(s,{hy:.012*Z(r*2.2)-.01,tx:.02*Z(r*2.2),cy:_>3.4&&_<5?.7*Z((_-3.4)/1.6*J*2):.12*Z(r*.7),cz:.05*Z(r*1.1),bLx:.12+.03*Z(r*2.2),peL:_>5?-.35*Et(0,Z(r*11)):0,ce:.05}),l=9,t.saluda&&Object.assign(s,{bLx:-2.6,bLz:.55+.3*Z(r*7),cLx:-.55,jw:.2+.1*Et(0,Z(r*3.1)),ce:.3})}else{if(t.plana)Object.assign(s,{lx:.1,cuR:-.3+.3*Z(r*9),cuL:-.3-.3*Z(r*9),caR:.6,caL:.6,bLx:-.4,bLz:1.15,cLx:-.4,cu:.03,jw:.2,ce:.25}),h=[-.36,.74,.08],f=[.2,1,-.03],v=!0;else{let _=Ce(t.vy/9,-1,1);Object.assign(s,{lx:.12*_,cuR:-1.15*Et(0,_)-.35,caR:1.25*Et(.2,_),cuL:.35*_-.1,caL:.35+.35*Et(0,-_),peR:.4,peL:.5,bLx:-2.1-.5*Et(0,-_),bLz:.75+.4*Et(0,-_),cLx:-.4,cu:.05+.09*Et(0,-_),cx:-.2*_,jw:.12+.25*Et(0,-_),ce:.2}),h=[-.5,.56+.12*_,.16],f=[-.04,1,-.2-.15*_]}l=20}for(let _ in s)i[_]=i[_]===void 0?s[_]:i[_]+(s[_]-i[_])*(1-Re(-e*l));n.sq=(n.sq||0)+(n.vq=(n.vq||0)+(-(n.sq||0)*420-(n.vq||0)*22)*e)*e;let m=Ce(n.sq,-.4,.35);n.cos.scale.set(1-m*.5,1+m,1-m*.5),n.cq=(n.cq||0)+(n.wq=(n.wq||0)+(-(n.cq||0)*260-(n.wq||0)*13)*e)*e,n.pel.position.y=.62+i.hy,n.cos.rotation.set(i.lx,t.volta||0,i.lz),n.tor.rotation.set(i.tx,i.ty,i.tz),n.cap.rotation.set(i.cx,i.cy,i.cz),n.cap.position.y=.64+Et(0,i.cu+n.cq),n.mand.rotation.x=i.jw+Et(0,n.cq*2.2),n.cuR.rotation.x=i.cuR,n.cuL.rotation.x=i.cuL,n.caR.rotation.x=i.caR,n.caL.rotation.x=i.caL,n.peR.rotation.x=i.peR,n.peL.rotation.x=i.peL,n.brL.rotation.set(i.bLx,0,i.bLz),n.avL.rotation.set(i.cLx,0,0),n.maL.quaternion.identity();let d=n.dal.visible;if(d){let _=1-Re(-e*l);if(n.dp.lerp(sp.set(...h),_),t.fulla&&!t.gir&&!t.puja&&!v){let I=t.fulla,P=p[0],E=p[2];p=[P*xt(I)+E*Z(I),p[1],-P*Z(I)+E*xt(I)]}n.dq.slerp(Hy(Dy,f,p),_),n.tw=v?n.tw+e*26:n.tw*Et(0,1-e*14),!v&&n.tw>J&&(n.tw=n.tw%pe-pe*(n.tw%pe>J)),n.dal.position.copy(n.dp),n.dal.quaternion.copy(n.dq).multiply(Uy.setFromAxisAngle(Ny,n.tw));let R=kt(0,1,0).applyQuaternion(n.dq),A=kt().copy(n.dp).addScaledVector(R,u);Bd(n.brR,n.avR,n.maR,A,R,zy),x!==null&&Bd(n.brL,n.avL,n.maL,A.copy(n.dp).addScaledVector(R,x),R,ky)}else n.brR.rotation.set(i.bRx,0,i.bRz),n.avR.rotation.set(i.cRx,0,0),n.maR.quaternion.identity();n.moR.visible=!d&&!n.pren,n.mtR.visible=!n.moR.visible,n.mtL.visible=d&&x!==null,n.moL.visible=!n.mtL.visible;let M=r%3.7<.13||r%5.3<.1;n.ull.forEach((_,R)=>{_.scale.y=M?.12:1+.22*Et(0,i.ce),_.userData.n.forEach((A,I)=>{A.position.x=.03*Z(i.cy*2+r*.4)*(I+1)*.6,A.scale.set((I?.034:.062)*i.pu,(I?.042:.068)*i.pu,.03)})}),n.cel.forEach((_,R)=>{let A=R?1:-1;_.rotation.z=A*(-.26+i.ce*1),_.position.y=.215+.05*Et(0,i.ce)});let y=n.cq*3+.05*Z(r*3);n.ban.forEach((_,R)=>{_.rotation.set(.35-.9*Ce(y,-.4,.6)+.08*Z(r*2.3+R),0,(R?-1:1)*(.24+.06*Z(r*1.7+R*2)))}),n.carC.rotation.z=.08*a*t.v,n.carC.position.y=-.03-.25*Ce(n.cq,-.1,.1)}function Vy(n,t,e){let i=n.cp,s=n.cv,r=kt(-.17,.12,-.19);n.pel.localToWorld(r),i[0].distanceToSquared(r)>9&&(i.forEach((d,M)=>d.copy(r).setY(r.y-M*.09)),s.forEach(d=>d.set(0,0,0))),i[0].copy(r);let o=.112,a=kt(),c=1-Re(-t*3.2),l=rp.set(1,0,0).transformDirection(n.g.matrixWorld),h=op.set(0,0,-1).transformDirection(n.g.matrixWorld);for(let d=1;d<i.length;d++){s[d].y-=10*t,s[d].addScaledVector(e,t*(5+2.5*Z(n.t*9+d*.8))),s[d].addScaledVector(l,t*5*Z(n.t*8-d*.9)),s[d].multiplyScalar(1-c);let M=a.copy(i[d]).clone();i[d].addScaledVector(s[d],t);let y=(i[d].x-r.x)*h.x+(i[d].z-r.z)*h.z;y<.05*d&&i[d].addScaledVector(h,.05*d-y),a.copy(i[d]).sub(i[d-1]);let _=a.length()||1;i[d].copy(i[d-1]).addScaledVector(a,o/_),s[d].copy(i[d]).sub(M).divideScalar(Et(t,.004)),s[d].lengthSq()>200&&s[d].setLength(14)}let f=n.cua.geometry,p=f.attributes.position.array,u=f.attributes.normal.array,x=kt(),v=kt(),m=kt();for(let d=0;d<i.length;d++){x.copy(i[hn(d+1,i.length-1)]).sub(i[Et(0,d-1)]).normalize(),v.copy(l).addScaledVector(h,.35*Z(n.t*6-d*.7)),v.addScaledVector(x,-v.dot(x)).normalize(),m.crossVectors(x,v).normalize(),m.dot(h)<0&&m.negate(),v.multiplyScalar(.055+.011*d);for(let M=0;M<2;M++){let y=(d*2+M)*3,_=M?1:-1;p[y]=i[d].x+v.x*_,p[y+1]=i[d].y+v.y*_,p[y+2]=i[d].z+v.z*_,u[y]=m.x,u[y+1]=m.y+.5,u[y+2]=m.z}}f.attributes.position.needsUpdate=f.attributes.normal.needsUpdate=!0}var Dr=et("#c8cfdc"),zd=et("#8c93ab"),lc=et("#c22a2f"),hc=et("#f0a878"),uc=et("#7a4326"),au=et("#4a2418"),ds=(()=>{let n={},t=_e();V(t,G.cap(.34,.22,5,18),Dr,[0,.62,0],[0,0,0],[1.08,1,.9]);for(let e=0;e<4;e++)V(t,G.tor(.36-.02*Lt(e-1.2),.042,6,22),e%2?zd:Dr,[0,.44+e*.13,0],[J/2,0,0],[1.08,.92,1.2]);V(t,G.cil(.3,.46,.26,14),lc,[0,.3,0]);for(let e=0;e<10;e++){let i=e/10*pe;V(t,G.cub,uc,[Z(i)*.43,.24,xt(i)*.4],[-.35,i,0],[.13,.24,.03]),V(t,G.esfB,ke,[Z(i)*.46,.16,xt(i)*.43],[0,0,0],.026)}for(let e of[-1,1])V(t,G.esf,zd,[e*.4,.84,0],[0,0,0],[.17,.14,.18]),V(t,G.esf,Dr,[e*.4,.88,0],[0,0,0],[.14,.11,.15]);V(t,G.tor(.2,.07,6,16),lc,[0,.96,0],[J/2,0,0]),n.cos=sn(t),t=_e(),V(t,G.esf,hc,[0,.2,.02],[0,0,0],[.25,.25,.24]),V(t,G.esf,et("#e88a6a"),[0,.17,.27],[0,0,0],[.085,.09,.1]);for(let e of[-1,1])V(t,G.cap(.065,.16,4,10),au,[e*.12,.085,.23],[0,e*.5,e*1.15],[1,1,.8]),V(t,G.esfB,au,[e*.23,.03,.17],[0,0,0],.05),V(t,G.esf,gi,[e*.09,.27,.2],[0,0,0],[.06,.07,.045]),V(t,G.esfB,je,[e*.082,.27,.238],[0,0,0],[.026,.034,.02]),V(t,G.cap(.025,.09,3,6),au,[e*.1,.365,.21],[0,0,J/2+e*.35]),V(t,G.cub,Dr,[e*.235,.14,.05],[0,e*.25,0],[.05,.24,.18]);V(t,new ui(.3,20,12,0,pe,0,J*.56),Dr,[0,.27,0],[-.08,0,0],[1,1.05,1]),V(t,G.tor(.3,.035,6,22),ke,[0,.27,0],[J/2-.08,0,0]),V(t,G.cub,ke,[0,.4,.285],[.2,0,0],[.06,.16,.03]);for(let e=0;e<9;e++){let i=-1.05+e*.26;V(t,G.cap(.06,.13,3,7),e%2?jn:lc,[0,.27+xt(i)*.4,-Z(i)*.36],[-i,0,0],[.8,1,1])}n.cap=sn(t),t=_e(),V(t,G.cap(.075,.1,4,9),hc,[0,-.1,0]),V(t,G.esf,uc,[0,-.23,.05],[0,0,0],[.1,.06,.16]),V(t,G.tor(.08,.018,5,12),uc,[0,-.15,0],[J/2,0,0]),n.cama=sn(t),t=_e(),V(t,G.cap(.07,.16,4,9),hc,[0,-.13,0]),V(t,G.esfB,hc,[0,-.29,.02],[0,0,0],.085),V(t,G.tor(.08,.03,5,12),uc,[0,-.2,0],[J/2,0,0]),n.bra=sn(t),t=_e(),V(t,G.cil(.4,.4,.05,22),lc,[0,0,0],[J/2,0,0]),V(t,G.tor(.4,.045,7,26),ke),V(t,G.esf,ke,[0,0,.04],[0,0,0],[.13,.13,.09]);for(let e=0;e<8;e++){let i=e/8*pe;V(t,G.con(.05,.2,4),ke,[xt(i)*.24,Z(i)*.24,.035],[0,0,i-J/2],[1,1,.4])}return n.esc=sn(t),t=_e(),V(t,G.cil(.028,.028,1.7,7),ti,[0,.2,0]),V(t,G.con(.07,.24,4),Dr,[0,1.14,0],[0,0,0],[1,1,.45]),V(t,G.esfB,jn,[0,1,0],[0,0,0],[.06,.05,.06]),n.lla=sn(t),n})();function Gy(n){let t=new Qe,e=(s,r,o=0,a=0,c=0)=>{let l=new ee(r,Gn);return l.position.set(o,a,c),s.add(l),l},i={g:t};return i.cs=new Qe,t.add(i.cs),i.cos=e(i.cs,ds.cos),i.cap=e(i.cs,ds.cap,0,.94,0),i.cR=e(i.cs,ds.cama,-.16,.26,0),i.cL=e(i.cs,ds.cama,.16,.26,0),i.bR=e(i.cs,ds.bra,-.47,.84,0),i.bL=e(i.cs,ds.bra,.47,.84,0),i.lla=e(i.bR,ds.lla,0,-.3,.06),i.esc=e(i.bL,ds.esc,.02,-.24,.2),i.bL.rotation.x=-.7,i.esc.rotation.x=.7,i.bR.rotation.set(-.25,0,-.42),i.lla.rotation.set(.25,0,.3),n&&(i.bL.position.set(.3,.8,.12),i.bL.rotation.set(-1.25,0,-.5),i.esc.rotation.set(1.25,0,0),i.esc.position.set(-.12,-.36,.14),i.esc.scale.setScalar(1.45)),i}var cu=(()=>{let n={},t=et("#6a3fa8"),e=et("#9a6ad8"),i=_e();V(i,G.esf,t,[0,0,0],[0,0,0],[.27,.29,.25]),V(i,G.esf,e,[0,-.06,.09],[0,0,0],[.19,.2,.18]);for(let r of[-1,1])V(i,G.con(.1,.26,8),t,[r*.15,.32,0],[0,0,-r*.3]),V(i,G.con(.055,.18,8),e,[r*.15,.31,.045],[0,0,-r*.3]),V(i,G.esf,et("#fff2a0"),[r*.1,.08,.2],[0,0,0],[.075,.085,.06]),V(i,G.esfB,je,[r*.09,.08,.255],[0,0,0],[.028,.045,.02]),V(i,G.con(.022,.08,5),gi,[r*.045,-.09,.25],[J,0,0]);n.cos=sn(i);let s=new Fs;return s.moveTo(0,.1),s.quadraticCurveTo(.3,.34,.72,.16),s.quadraticCurveTo(.62,.02,.6,-.14),s.quadraticCurveTo(.46,-.02,.4,-.2),s.quadraticCurveTo(.26,-.04,.18,-.18),s.quadraticCurveTo(.08,-.06,0,-.08),i=_e(),V(i,new bo(s,5),t),V(i,new bo(s,5),e,[0,0,-.01],[0,J,0],[-1,1,1]),n.ala=sn(i),n})(),Oo=Yr(new us({vertexColors:!0,side:Rn}));function Wy(){let n=new Qe,t={g:n};return t.cs=new Qe,n.add(t.cs),t.cs.add(new ee(cu.cos,Gn)),t.aR=new ee(cu.ala,Oo),t.aR.scale.x=-1,t.aL=new ee(cu.ala,Oo),t.aR.position.x=-.16,t.aL.position.x=.16,t.cs.add(t.aR,t.aL),t}function Xy(){let n=new Qe,t=new Qe,e=2.45;n.add(t);let i=Math.log(2.3),s=(v,m)=>{let d=Math.log(Et(v,.02)/.1)/i-m/pe,M=d-Ro(d);return{t:d,k:M,d:hn(M,1-M)}},r=new ui(1,96,72),o=r.attributes.position,a=r.attributes.uv;for(let v=0;v<o.count;v++){let m=(1-a.getY(v))*J,d=a.getX(v)*pe,{k:M,d:y}=s(m,d),_=1-zt(1.95,2.3,m),R=zt(.03,.3,m),A=1+_*R*(.075*Z(J*M)-.085*Re(-((y/.07)**2)))-.12*zt(2.3,2.6,m);o.setXYZ(v,o.getX(v)*A*e,o.getY(v)*A*e,o.getZ(v)*A*e)}r.computeVertexNormals(),r.rotateX(J/2);let c=ei(1024,512,(v,m,d)=>{let M=v.createImageData(m,d),y=M.data,_=[255,222,150],R=[244,132,44],A=[158,48,30],I=[70,20,36];for(let P=0,E=0;P<d;P++){let S=(P+.5)/d*J,D=1-zt(1.98,2.2,S);for(let w=0;w<m;w++,E+=4){let{t:F,k:N,d:q}=s(S,(w+.5)/m*pe),B=zt(.1,.95,N),tt=.5+.5*Z(F*pe*7+Z(F*31)*.5),Y=(Re(-(((N-.36)/.07)**2))+.8*Re(-(((N-.66)/.055)**2)))*(.7+.3*tt),at=Re(-((q/.035)**2));for(let ht=0;ht<3;ht++){let gt=ie(_[ht],R[ht],B*.75+.12*tt);gt=ie(gt,A[ht],Ce(Y*.85)),gt=ie(gt,I[ht],at*.95),y[E+ht]=ie(R[ht]*.8,gt,D)}y[E+3]=255}}v.putImageData(M,0,0)}),l=Yr(new Bs({map:c,roughness:.38,emissiveMap:c,emissive:"#fff",emissiveIntensity:.34}));t.add(new ee(r,l));let h=new Qe;h.rotation.x=J,t.add(h);{let v=_e(),m=et("#c4cf6e"),d=et("#93a24a");V(v,G.tor(1.28,.3,12,40),et("#ffd9a0"),[0,0,1.95],[0,0,0],1,(M,y)=>y.lerp(et("#d9783e"),.6*zt(.1,-.3,M.z))),V(v,G.cil(1.25,1.25,.1,32),et("#3a1420"),[0,0,1.9],[J/2,0,0]),V(v,G.esf,m,[0,-.06,2.12],[0,0,0],[1.04,.98,.72],(M,y)=>y.lerp(d,.6*zt(.2,-.9,M.y))),V(v,G.esf,et("#7a1f2e"),[0,-.42,2.62],[-.25,0,0],[.44,.33,.24]),V(v,G.esf,et("#e86a6a"),[0,-.6,2.72],[-.2,0,0],[.27,.13,.18]);for(let M of[-1,1])V(v,G.cub,Gs,[M*.13,-.17,2.8],[-.2,0,0],[.2,.2,.08]),V(v,G.tub([[M*.42,.35,2.35],[M*.55,.85,2.6],[M*.68,1.1,2.85]],.13,10,9),m),V(v,G.esf,Gs,[M*.7,1.3,2.95],[0,0,0],.44),V(v,G.cap(.085,.5,4,9),d,[M*.72,1.72,3.12],[0,0,J/2-M*.38]),V(v,G.esfB,et("#e89a7a"),[M*.72,-.12,2.55],[0,0,0],[.2,.13,.08]);h.add(new ee(sn(v),Gn))}let f=[];for(let v=0;v<=40;v++){let m=v/40*pe*2.2,d=.03+.27*v/40;f.push([xt(m)*d,Z(m)*d,.42-d*d*.75])}let p=G.tub(f,.034,90,6),u=new Ye({color:"#2a1030"}),x=[-1,1].map(v=>{let m=new ee(p,u);return m.position.set(v*.7,1.3,2.97),h.add(m),m});return{g:n,r:t,cara:h,ulls:x,R:e}}var qy=Se("c"),Bo=(()=>{try{return new ka({canvas:qy,antialias:!0,powerPreference:"high-performance"})}catch(n){throw window.avis3d?.("Aquest navegador no té els gràfics 3D activats. Obre’l amb un altre navegador o en un altre aparell."),n}})(),He=new Va,En=new yn(70,1,.12,320);He.fog=new Ha("#5b3a8f",24,92);Bo.setClearColor("#2a1a4e");var ms=1,Oi=1,cn=!0,Io=hn(window.devicePixelRatio||1,2),ap={value:900},fi={value:0};function Pu(){ms=innerWidth,Oi=innerHeight,cn=Oi>ms,Bo.setPixelRatio(Io),Bo.setSize(ms,Oi,!1),En.aspect=ms/Oi,En.fov=cn?ie(76,68,Ce((ms/Oi-.45)/.3)):54,cn?En.setViewOffset(ms,Oi,0,Oi*.075,ms,Oi):En.clearViewOffset(),En.updateProjectionMatrix(),ap.value=Oi*Io/(2*Math.tan(En.fov*J/360))}addEventListener("resize",Pu);var Dc=new Qe;He.add(Dc);{let n=new Mn({side:fn,depthWrite:!1,uniforms:{uT:fi},vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;uniform float uT;float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
  void main(){ vec3 n=normalize(d); float y=n.y; vec3 a=vec3(.16,.09,.33),b=vec3(1.,.50,.36),c=vec3(.80,.30,.55),e=vec3(.36,.20,.62),f=vec3(.09,.06,.26); vec3 q=y<0.?mix(b,a,smoothstep(0.,-.22,y)):y<.13?mix(b,c,smoothstep(0.,.13,y)):y<.4?mix(c,e,smoothstep(.13,.4,y)):mix(e,f,smoothstep(.4,.95,y));
  vec2 g=vec2(atan(n.x,n.z)*22.,asin(clamp(y,-1.,1.))*24.), k=floor(g); float r=h(k); vec2 o=fract(g)-vec2(.2+.6*h(k+3.1),.2+.6*h(k+7.7)); float s=smoothstep(.075,.0,length(o))*step(.74,r)*smoothstep(.16,.42,y)*(.55+.45*sin(uT*2.+r*60.)); gl_FragColor=vec4(pow(q,vec3(1.35))+s*vec3(1.,.93,.75),1.);
  #include <colorspace_fragment>
  }`}),t=new ee(new ui(260,32,24),n);t.renderOrder=-10,Dc.add(t)}var wc=new Qe;Dc.add(wc);{let n=ei(2048,512,(r,o,a)=>{let c=qs(5),l=(u,x,v)=>{r.fillStyle=u,r.beginPath(),r.moveTo(0,a);for(let m=0;m<=o;m+=6)r.lineTo(m,a-v-x(m/o));r.lineTo(o,a),r.fill()},h=(u,x,v,m)=>m*Re(-(((u-x)/v)**2)),f=(u,x,v)=>Z(u*pe*x+v);l("#8a55b5",u=>26+10*f(u,3,1)+7*f(u,7,2),128),l("#6a44a8",u=>10+h(u,.3,.075,96)+h(u,.44,.06,132)+h(u,.57,.085,104)+h(u,.9,.09,34)+4*f(u,11,0)*zt(.1,.3,u)*(1-zt(.7,.9,u)),104);{let u=o*.44,x=a-104-141;r.fillStyle="#5b3a98",r.fillRect(u-34,x-20,68,30);for(let v of[-40,24])r.fillRect(u+v,x-30,16,44);for(let v=0;v<7;v++)r.fillRect(u-34+v*10,x-26,6,8)}l("#45318a",u=>16+12*f(u,2,.6)+8*f(u,5,1.7)+5*f(u,13,.3),70);let p=0;for(;p<o;){let u=34+c()*52,x=46+c()*42;r.fillStyle="#2c2068",r.fillRect(p,a-46-x,u+1,x+46),r.beginPath(),r.moveTo(p-5,a-46-x),r.lineTo(p+u*.5,a-46-x-16-c()*10),r.lineTo(p+u+5,a-46-x),r.fill();for(let v=0;v<3;v++)c()<.5&&(r.fillStyle="#ffc45e",r.fillRect(p+8+v*u*.3,a-40-x*.6+c()*14,6,9));p+=u}{let u=o*.17,x=a-250;r.fillStyle="#2c2068",r.fillRect(u-24,x,48,250),r.fillRect(u-29,x-6,58,10),r.beginPath(),r.moveTo(u-27,x-6),r.lineTo(u,x-58),r.lineTo(u+27,x-6),r.fill(),r.fillRect(u-2,x-84,4,30),r.fillStyle="#ffc45e";for(let v of[-12,4])No(r,u+v,x+20,9,24,[5,5,0,0]),r.fill()}for(let u=0;u<16;u++){let x=c()*o,v=8+c()*6,m=60+c()*46;r.fillStyle="#241a58",r.beginPath(),r.ellipse(x,a-60-m*.4,v,m*.62,0,0,pe),r.fill()}});n.repeat.set(3,1);let t=new ee(new We(200,200,78,60,1,!0),new Ye({map:n,transparent:!0,side:fn,fog:!1,depthWrite:!1}));t.position.y=20,t.renderOrder=-8,wc.add(t);let e=ei(512,512,(r,o,a)=>{let c=qs(9),l=r.createRadialGradient(256,256,120,256,256,256);l.addColorStop(0,"rgba(255,214,130,.75)"),l.addColorStop(.35,"rgba(255,180,110,.28)"),l.addColorStop(1,"rgba(255,150,120,0)"),r.fillStyle=l,r.fillRect(0,0,o,a);let h=r.createRadialGradient(210,205,20,256,256,140);h.addColorStop(0,"#fffbe0"),h.addColorStop(.7,"#ffe69a"),h.addColorStop(1,"#ffcb6b"),r.fillStyle=h,r.beginPath(),r.arc(256,256,132,0,pe),r.fill(),r.save(),r.clip();for(let[f,p,u]of[[210,220,26],[300,205,17],[285,300,34],[205,310,15],[250,262,11],[335,262,13],[180,265,12],[262,180,12]])r.fillStyle="rgba(226,164,84,.5)",r.beginPath(),r.arc(f,p,u,0,pe),r.fill(),r.fillStyle="rgba(255,240,190,.55)",r.beginPath(),r.arc(f+u*.14,p+u*.16,u*.8,0,pe),r.fill();r.restore()},!1),i=new ee(new Ui(92,92),new Ye({map:e,transparent:!0,fog:!1,depthWrite:!1})),s=-.33;i.position.set(Z(s)*230,74,-xt(s)*230),i.lookAt(0,40,0),i.renderOrder=-9,wc.add(i)}var Yy=new ic("#a9a4ff","#6b4468",1.35),Ac=new Eo("#dfe4ff",1.5),zr=new Eo("#ffb060",1.2);He.add(Yy,Ac,Ac.target,zr,zr.target);function Lu(n,t){let e=new Oe,i=(r,o)=>{let a=new Ge(new Float32Array(n*o),o);return a.setUsage(oc),e.setAttribute(r,a),a.array},s={n,p:i("position",3),c:i("aC",4),m:i("aM",3)};return s.o=new Wa(e,new Mn({transparent:!0,depthWrite:!1,blending:kh,blendSrc:Hh,blendDst:lo,uniforms:{uH:ap,uT:fi},defines:t?{ADD:1}:{},vertexShader:"attribute vec4 aC;attribute vec3 aM;varying vec4 vC;varying float vF;uniform float uH,uT; void main(){ vec4 q=modelViewMatrix*vec4(position,1.); float z=max(.3,-q.z), f=1.; if (aM.z>0.) f=.84+.16*sin(uT*(7.+aM.z*3.)+position.x*3.1+position.z*2.3)*sin(uT*4.3+position.y*5.); gl_PointSize=min(aM.x*f*uH/z,uH*.9); q.z+=.12; gl_Position=projectionMatrix*q; vC=aC; vC.a*=(1.-smoothstep(46.,88.,z))*smoothstep(1.6,5.5,z); vF=aM.y; if (aM.x<=0.||vC.a<=0.) gl_Position=vec4(2.,2.,2.,1.); }",fragmentShader:`varying vec4 vC;varying float vF; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p),a; if (vF<.5){ a=max(0.,1.-r); a=a*a*(1.+1.6*a*a); } else if (vF<1.5){ float t=atan(p.y,p.x); float s=.42+.34*cos(5.*t+1.57); a=smoothstep(s+.08,s-.04,r); } else { a=smoothstep(1.,.55,r)*(.82+.18*p.y*-1.); } a*=vC.a; if (a<.004) discard;
  #ifdef ADD
  gl_FragColor=vec4(vC.rgb*a,0.);
  #else
  gl_FragColor=vec4(vC.rgb*(vF>1.5?.8-.25*p.y:1.)*a,a);
  #endif
  gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(.4545));
  }`})),s.o.frustumCulled=!1,s}gy();for(let n of Eu){let t=n.d,e=t*3.25,i=et("#8fa58a");oe("llis",nu,n.s,e,1,i,{sc:[.42,.4,.42]}),oe("llis",nu,n.s,e-t*.4,1.02,i,{sc:[.34,.17,.26]}),oe("llis",nu,n.s,e-t*.36,.8,i,{sc:[.3,.1,.22]});for(let s of[-1,1])oe("llis",new Ni(.1,.42,6),n.s+s*.22,e+t*.02,1.45,Pe,{r:[s*.4,0,-t*.5]}),oe("llis",Wr,n.s+s*.17,e-t*.24,1.2,ke,{sc:[.09,.1,.09],e:1});oe("llis",Wr,n.s,e-t*.62,.9,et("#ff7a2a"),{sc:[.12,.09,.13],e:1})}for(let n of xi){let t=n.s>120&&n.s<190?.95:2.5;for(let e of[-1,1])oe("pedra",new We(.2,.3,.8,9),n.s,e*t,.4,Pe,{tu:1}),oe("llis",new We(.42,.24,.3,12),n.s,e*t,.92,Sn),oe("llis",new Fi(.4,.06,6,14),n.s,e*t,1.07,Pe,{r:[J/2,0,0]}),n.w=t}var Zy=yy(He),cp=n=>new Mn({uniforms:{uT:fi,uL:{value:Iu},uG:{value:n}},vertexShader:"varying vec3 w,q;void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; vec4 m=viewMatrix*p; q=m.xyz; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec3 w,q;uniform float uT,uG;uniform vec3 uL; vec2 h(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
  float cel(vec2 p,float t){ vec2 i=floor(p),f=fract(p); float a=8.,b=8.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)),o=.5+.42*sin(t+6.283*h(i+g)); float d=length(g+o-f); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return b-a; }
  void main(){ vec2 p=w.xz; float e=cel(p*.62+vec2(uT*.12,uT*.07),uT*.9), l=1.-smoothstep(.02,.11,e), n=.5+.5*sin(p.x*.35+uT*.5)*sin(p.y*.28-uT*.4); vec3 c=mix(vec3(.028,.07,.25),vec3(.05,.24,.46),n*.7); c+=vec3(.16,.42,.62)*l*.24*(.55+.45*n)*(1.-smoothstep(14.,46.,length(q))); vec3 v=normalize(cameraPosition-w), r=reflect(-v,normalize(vec3(.13*sin(p.x*3.7+sin(p.y*1.9)*1.6+uT*1.9),1.,.13*sin(p.y*4.3+sin(p.x*2.3)*1.7-uT*1.5)))); c+=vec3(1.,.8,.5)*smoothstep(.93,.985,dot(r,uL))*uG; float z=length(q); c=mix(c,vec3(.105,.042,.274),smoothstep(24.,92.,z)); gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`});function Xo(n,t,e,i,s,r,o=2,a=3){let c=[],l=[],h=vs((t-n)/o),f=kt();for(let x=0;x<=h;x++)for(let v=0;v<=a;v++)if(Xt(ie(n,t,x/h),ie(e,i,v/a),s,f),c.push(f.x,f.y,f.z),x<h&&v<a){let m=x*(a+1)+v;l.push(m,m+1,m+a+1,m+1,m+a+2,m+a+1)}let p=new Oe;p.setAttribute("position",new ne(c,3)),p.setIndex(l);let u=new ee(p,r);return u.frustumCulled=!1,He.add(u),u}var lp=cp(0),Jy=cp(.2);Xo(24,92,-3.6,3.6,-4.3,lp);Xo(206,288,-3.6,3.6,-4.3,lp);Xo(100,204,-7.4,70,-7.8,Jy,4,6);Xo(96,210,-150,-7.4,-7.5,new Ye({color:"#3d3a6e"}),6,8);Xo(-80,420,-160,160,-13,new Ye({color:"#2f2358"}),10,8);var Ys=wu.length,Un=Lu(Ys+mi.length+xi.length*2,!0);He.add(Un.o);wu.forEach((n,t)=>{let e=Xt(n.s,n.x,n.y);Un.p.set([e.x,e.y,e.z],t*3),Un.c.set([n.c.r,n.c.g,n.c.b,.85],t*4),Un.m.set([n.m,0,n.f],t*3)});var Du=Lu(420,!1),Uu=Lu(300,!0);He.add(Du.o,Uu.o);Du.o.renderOrder=5;Uu.o.renderOrder=6;var hp=[Du,Uu].map(n=>({o:n,i:0,v:Array.from({length:n.n},()=>({t:0,d:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,m0:0,m1:0,r:1,gg:1,b:1,a:1,f:0,k:0}))}));function rn(n,t,e,i,s={}){let r=hp[n],o=r.v[r.i=(r.i+1)%r.o.n];o.t=0,o.d=s.d||.5,o.x=t.x,o.y=t.y,o.z=t.z,o.vx=e[0],o.vy=e[1],o.vz=e[2],o.g=s.g||0,o.m0=s.m||.3,o.m1=s.m1===void 0?0:s.m1,o.r=i.r,o.gg=i.g,o.b=i.b,o.a=s.a||1,o.f=s.f||0,o.k=s.k||0}function $y(n){for(let t of hp){let{p:e,c:i,m:s}=t.o;t.v.forEach((r,o)=>{if(r.d<=0)return;r.t+=n;let a=r.t/r.d;if(a>=1){r.d=0,s[o*3]=0;return}r.vy-=r.g*n;let c=Re(-r.k*n);r.vx*=c,r.vy*=c,r.vz*=c,r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,e[o*3]=r.x,e[o*3+1]=r.y,e[o*3+2]=r.z,i[o*4]=r.r,i[o*4+1]=r.gg,i[o*4+2]=r.b,i[o*4+3]=r.a*(1-a*a),s[o*3]=ie(r.m0,r.m1,a),s[o*3+1]=r.f});for(let r of["position","aC","aM"])t.o.o.geometry.attributes[r].needsUpdate=!0}}var zo=et("#fff6e0"),Rc=et("#cbb7d8"),Nn=et("#ffd34d"),Yi=et("#ff8a2a"),up=et("#ff4a2a"),Rt=(n=1)=>(qt()-.5)*2*n,ko=(n,t,e,i=6,s=1)=>{let r=Xt(n,t,e+.12);for(let o=0;o<i;o++)rn(0,r,[Rt(2.2*s),.6+qt()*1.2*s,Rt(2.2*s)],Rc,{d:.35+qt()*.3,m:.28*s,m1:.75*s,f:2,k:3,a:.55})},$s=(n,t,e=Nn,i=1)=>{for(let s=0;s<t;s++)rn(0,n,[Rt(4*i),1+qt()*5*i,Rt(4*i)],e,{d:.45+qt()*.35,m:.42*i,m1:.05,f:1,g:9})},Ks=130,Zi=new hs(G.cub,new us,Ks),Ho=new hs(sn((()=>{let n=_e();V(n,G.cap(.05,.26,3,8),ye);for(let t of[-.16,.16])for(let e of[-1,1])V(n,G.esfB,ye,[e*.045,t,0],[0,0,0],.062);return n})()),Gn,26),Nu=[];Zi.frustumCulled=Ho.frustumCulled=!1;Zi.instanceMatrix.setUsage(oc);He.add(Zi,Ho);for(let n=0;n<Ks+26;n++)Nu.push({t:9,d:1,p:kt(),v:kt(),r:new tn,w:kt(),e:kt(1,1,1),y:0,os:n>=Ks});var kd=0,Hd=0;{let n=new de().makeScale(0,0,0);for(let t=0;t<Ks;t++)Zi.setMatrixAt(t,n),Zi.setColorAt(t,ti);for(let t=0;t<26;t++)Ho.setMatrixAt(t,n)}function Fu(n,t,e,i,s,r=1.1,o=!1){let a=o?Ks+(Hd=(Hd+1)%26):kd=(kd+1)%Ks,c=Nu[a];c.t=0,c.d=r,c.p.copy(n),c.v.set(...t),c.w.set(Rt(14),Rt(14),Rt(14)),c.e.set(...e),c.y=s,o||(Zi.setColorAt(a,i),Zi.instanceColor.needsUpdate=!0)}var Gr=new de,zi=new an,kn=kt(),Po=kt(),Ky=new Zt;function jy(n){Nu.forEach((t,e)=>{if(t.t>=t.d)return;t.t+=n,t.v.y-=24*n,t.p.addScaledVector(t.v,n),t.p.y<t.y+.08&&t.v.y<0&&t.y>-90&&(t.p.y=t.y+.08,t.v.y*=-.42,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.6)),t.r.x+=t.w.x*n,t.r.y+=t.w.y*n,t.r.z+=t.w.z*n;let i=t.t>=t.d?0:hn(1,(t.d-t.t)*5);Gr.compose(t.p,zi.setFromEuler(t.r),Po.copy(t.e).multiplyScalar(i)),(t.os?Ho:Zi).setMatrixAt(t.os?e-Ks:e,Gr)}),Zi.instanceMatrix.needsUpdate=Ho.instanceMatrix.needsUpdate=!0}var Qy=new ui(1,7,4);function t1(n){let t=_e(),e=et(n==="p"?"#d23a3a":n==="v"?"#5a3a8c":"#c98a4c"),i=et(n==="p"?"#f2c14a":n==="v"?"#7a55b0":"#e0a866"),s=et(n==="p"?"#8c2226":n==="v"?"#f0b93a":"#8a5230");for(let[r,o]of[[0,0],[0,J/2],[0,J],[0,-J/2],[J/2,0],[-J/2,0]])for(let a=0;a<3;a++){let c=new Ui(.92,.29);c.translate(0,(a-1)*.3,.455),V(t,c,a%2?i:e,[0,.5,0],[r,o,0],1,(l,h)=>h.multiplyScalar(.8+.2*zt(-.5,.5,l.y)+.05*(a%2)))}V(t,G.cub,ri,[0,.5,0],[0,0,0],[.9,.9,.9]);for(let r of[-1,1])for(let o of[-1,1]){V(t,G.cub,s,[r*.44,.5,o*.44],[0,0,0],[.13,1,.13]),V(t,G.cub,s,[0,.5+r*.44,o*.44],[0,0,0],[.8,.125,.125]),V(t,G.cub,s,[o*.44,.5+r*.44,0],[0,0,0],[.125,.125,.8]);for(let a of[-1,1])V(t,Qy,n==="n"?Kd:ke,[r*.44,.5+o*.44,a*.512],[0,0,0],[.036,.036,.022])}if(n==="n")for(let r of[0,J,J/2,-J/2])t.push({g:cy,c:et("#fff4dc"),M:new de().compose(kt(Z(r)*.465,.5,xt(r)*.465),new an().setFromEuler(new tn(0,r,.6)),kt(.66,.66,.2)),vc:.8});else if(n==="p"){for(let r of[0,J,J/2,-J/2])for(let o=0;o<8;o++)V(t,G.con(.05,.3,4),o%2?Nn:gi,[Z(r)*.48+xt(r)*xt(o*J/4)*.13,.5+Z(o*J/4)*.13,xt(r)*.48-Z(r)*xt(o*J/4)*.13],[0,r,o*J/4-J/2],[1,1,.3]);V(t,G.cil(.03,.03,.3,6),gi,[.05,1.1,0],[0,0,-.4])}else for(let r of[0,J,J/2,-J/2]){let o=(a,c,l)=>[Z(r)*(.455+l)+xt(r)*a,.5+c,xt(r)*(.455+l)-Z(r)*a];V(t,G.esf,et("#2a1650"),o(0,.02,0),[0,r,0],[.31,.32,.03]),V(t,G.esf,ye,o(0,.07,.02),[0,r,0],[.215,.19,.07]),V(t,G.cub,ye,o(0,-.12,.03),[0,r,0],[.2,.13,.07]);for(let a of[-1,1])V(t,G.esfB,je,o(a*.085,.05,.085),[0,r,0],[.062,.068,.02]),V(t,G.cub,je,o(a*.035,-.145,.066),[0,r,0],[.014,.08,.01]);V(t,G.con(.025,.05,3),je,o(0,-.035,.085),[0,r,0],[1,1,.3])}return sn(t)}Cu(Gn,2.1,3.3);Cu(Oo,2.1,3.3);var Hs={};for(let n of"npv"){let t=Vn.filter(i=>i.t===n).length,e=new hs(t1(n),Gn,t);e.frustumCulled=!1,e.instanceMatrix.setUsage(oc);for(let i=0;i<t;i++)e.setColorAt(i,zo);Hs[n]=e,He.add(e)}Vn.forEach((n,t)=>{n.i=t,n.y0=n.y,n.viva=!0,n.vy=0,n.b=0,Qd(n.s,n.x,n.y+1,n.c=new Zt),n.c.setRGB(.9+n.c.r*.4,.88+n.c.g*.4,.92+n.c.b*.4)});var Lo=new hs(ly,new Ye({vertexColors:!0,side:Rn}),mi.length);Lo.frustumCulled=!1;He.add(Lo);mi.forEach((n,t)=>{n.i=t,n.viu=!0});var e1=ei(64,64,n=>{let t=n.createRadialGradient(32,32,4,32,32,32);t.addColorStop(0,"rgba(10,4,26,.72)"),t.addColorStop(.55,"rgba(10,4,26,.45)"),t.addColorStop(1,"rgba(10,4,26,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)},!1),fp=new Ui(1,1);fp.rotateX(-J/2);var Zs=new hs(fp,new Ye({map:e1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),110);Zs.frustumCulled=!1;Zs.renderOrder=1;He.add(Zs);var kr=0,Vd=n=>du(n+.5)-du(n-.5),Ur=(n,t,e,i)=>{kr>=110||(Xt(n,t,e+.03,kn),zi.setFromEuler(new tn(Math.atan(Vd(n))*-1,Hn(n)+J,0,"YXZ")),zi.setFromEuler(new tn(Math.atan(Vd(n)),-Ms(n),0,"YXZ")),Zs.setMatrixAt(kr++,Gr.compose(kn,zi,Po.set(i,1,i))))};{let n=_e();V(n,G.cil(.78,.7,.62,22),et("#b5372f"),[0,.33,0]),V(n,G.cil(.8,.8,.06,24),et("#fff1d6"),[0,.66,0]);for(let t of[.09,.6])V(n,G.tor(.79,.055,7,26),ke,[0,t,0],[J/2,0,0]);for(let t=0;t<14;t++){let e=t/14*pe,i=(t+.5)/14*pe;for(let[s,r]of[[e,1],[i,-1]])V(n,G.cil(.018,.018,.56,5),gi,[Z(s+.11)*.77,.34,xt(s+.11)*.77],[0,s+.11,r*.42])}Ou=sn(n)}var Ou;for(let n of Wo)n.g=new Qe,n.m=new ee(Ou,Gn),n.g.add(n.m),Xt(n.s,n.x,0,n.g.position),n.g.rotation.y=Hn(n.s),He.add(n.g),n.b=0;for(let n of qi){let t=_e(),e=n.w;for(let i=0;i<5;i++)V(t,G.cub,i%2?et("#c98a4c"):et("#b0713a"),[(i-2)*e*.4,-.09,0],[0,0,0],[e*.38,.17,e*2]);for(let i of[-1,1])V(t,G.cub,ri,[0,-.24,i*e*.7],[0,0,0],[e*2,.16,.18]);if(n.penja){for(let i of[-1,1])for(let s of[-1,1])V(t,G.tub([[i*e*.9,0,s*e*.9],[0,3.1,0]],.026,1,5),et("#e2bd80")),V(t,G.tor(.07,.03,5,10),ke,[i*e*.9,.03,s*e*.9]);V(t,G.cil(.2,.2,.12,14),et("#8a5230"),[0,3.2,0],[0,0,J/2]),V(t,G.tor(.2,.035,6,16),ke,[0,3.2,0],[0,J/2,0]),n.cor=new ee(G.cil(.03,.03,1,5),new us({color:"#c89a5a"})),He.add(n.cor),n.rod=new ee(sn(V(V(_e(),G.tor(.17,.05,6,16),ke,[0,0,0],[0,J/2,0]),G.cil(.13,.13,.08,12),ri,[0,0,0],[0,0,J/2])),Gn),He.add(n.rod)}else for(let i of[-1,1])for(let s of[-1,1])V(t,G.cil(.05,.05,5,6),ri,[i*e*.8,-2.6,s*e*.8]);n.g=new ee(sn(t),Gn),He.add(n.g),n.s0=n.s,n.x0=n.x,n.y0=n.y,n.ds=n.dx=n.dy=0}var n1=(n,t)=>{let e=n.p?Z((t/n.p+(n.f||0))*pe):0,i=n.s0+(n.as||0)*e,s=n.x0+(n.ax||0)*e,r=n.y0+(n.ay||0)*e;if(n.ds=i-n.s,n.dx=s-n.x,n.dy=r-n.y,n.s=i,n.x=s,n.y=r,Xt(i,s,r,n.g.position),n.g.rotation.y=Hn(i),n.cor){let o=gc(i),a=o-r-3.2;Xt(i,s,r+3.2+a/2,n.cor.position),n.cor.scale.y=a,Xt(i,s,o+.17,n.rod.position),n.rod.rotation.set(0,Hn(i),0),n.rod.rotation.x=i*5}};for(let n of Fn)n.m=n.t==="manaia"?Gy(n.esc):Wy(),He.add(n.m.g),n.s0=n.s,n.x0=n.x,n.y=n.y||0,n.y0=n.y,n.viu=!0,n.k=(n.f||0)*pe,n.vol=null,n.gx=0;var Kt=xu();He.add(Kt.g,Kt.cua);{let n=_e();V(n,new Ni(.6,.95,20,4,!0),et("#2c1d52"),[0,.32,-.09],[-.2,0,0],[1,1,1.02],(t,e)=>{t.y<-.3&&e.lerp(ke,.8)}),Kt.capu=new ee(sn(n),Oo),Kt.capu.visible=!1,Kt.os.add(Kt.capu)}var xn=Kt.os.clone();xn.visible=!1;He.add(xn);var lu=(()=>{let n=new Qa(.55,1.75,40,3),t=new Mn({transparent:!0,depthWrite:!1,side:Rn,blending:Aa,uniforms:{a:{value:0},uT:fi},vertexShader:"varying vec2 p;void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p;uniform float a,uT;void main(){ float r=length(p), t=atan(p.y,p.x); float s=pow(.5+.5*sin(t*2.+uT*34.-r*3.),2.5)*smoothstep(1.75,1.55,r)*smoothstep(.5,1.35,r); gl_FragColor=vec4(mix(vec3(1.,.62,.25),vec3(1.,.97,.85),smoothstep(1.2,1.6,r))*s*a,1.); }"}),e=new ee(n,t);return e.rotation.x=-J/2,e.frustumCulled=!1,e.visible=!1,He.add(e),e})(),ln=Xy();He.add(ln.g);ln.g.visible=!1;var we=null,ni,Qn,_c,Do,Gi=!1;try{Gi=localStorage.getItem("riure-mut")==="1"}catch{}function Bu(){if(!we){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;we=new n;let t=we.createDynamicsCompressor();t.threshold.value=-14,t.connect(we.destination),ni=we.createGain(),ni.gain.value=Gi?0:.9,ni.connect(t),Qn=we.createGain(),Qn.gain.value=.55,Qn.connect(ni),_c=we.createBuffer(1,we.sampleRate*1.5,we.sampleRate);let e=_c.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=qt()*2-1;let i=we.createBufferSource(),s=we.createBiquadFilter();i.buffer=_c,i.loop=!0,s.type="lowpass",s.frequency.value=150,Do=we.createGain(),Do.gain.value=0,i.connect(s).connect(Do).connect(ni),i.start()}we.state!=="running"&&we.resume()}var Ke=(n,t,e,i=.2,s="sine",r=0,o=ni)=>{if(!we)return;let a=we.createOscillator(),c=we.createGain();a.type=s,a.frequency.setValueAtTime(n,t),r&&a.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+.005),c.gain.exponentialRampToValueAtTime(6e-4,t+e),a.connect(c).connect(o),a.start(t),a.stop(t+e+.02)},bn=(n,t,e,i=.3,s=1,r=0,o="bandpass",a=ni)=>{if(!we)return;let c=we.createBufferSource(),l=we.createBiquadFilter(),h=we.createGain();c.buffer=_c,l.type=o,l.Q.value=s,l.frequency.setValueAtTime(e,n),r&&l.frequency.exponentialRampToValueAtTime(r,n+t),h.gain.setValueAtTime(i,n),h.gain.exponentialRampToValueAtTime(6e-4,n+t),c.connect(l).connect(h).connect(a),c.start(n,qt()),c.stop(n+t+.02)},Js=n=>440*Hi(2,(n-69)/12),Hr=(n,t,e=.16,i=ni)=>{Ke(Js(n),t,.34,e,"sine",0,i),Ke(Js(n)*3.93,t,.09,e*.42,"sine",0,i),bn(t,.02,2600,e*.5,2,0,"bandpass",i)},vc=(n,t=1,e=ni)=>{Ke(150*(t>.8?.86:1.2),n,.3*t+.08,.62*t,"sine",52,e),bn(n,.07,900,.22*t,.8,200,"bandpass",e)},hu=0,Gd=0,Wd=[0,2,4,7,9,12,14,16,19,21,24],i1={salt:n=>{Ke(260,n,.16,.16,"triangle",620),Ke(130,n,.1,.12,"sine",260)},plana:n=>bn(n,.4,500,.16,1.4,900),gir:n=>{bn(n,.3,500,.38,1.2,2600),bn(n+.12,.22,1400,.2,1.5,3800)},caixa:n=>{for(let t=0;t<3;t++)Ke(230-t*45+qt()*40,n+t*.028,.09,.26,"triangle",80),bn(n+t*.03,.09,1300-t*250,.34,.9,400)},cargol:n=>{js-Gd>1.1&&(hu=0),Gd=js,Hr(76+Wd[hn(hu,Wd.length-1)],n,.17),hu++},tabal:n=>{vc(n),Ke(180,n+.02,.3,.16,"triangle",540)},xafa:n=>{Ke(720,n,.13,.17,"square",170),bn(n,.08,700,.3,1)},vola:n=>Ke(420,n,.55,.15,"sine",1700),os:n=>{for(let t=0;t<8;t++)Hr(60+qt()*26|0,n+t*.045+qt()*.03,.16)},xof:n=>{bn(n,.55,1500,.5,.7,240,"lowpass");for(let t=0;t<5;t++)Ke(300+qt()*250,n+.18+t*.075,.08,.1,"sine",800+qt()*500)},foc:n=>bn(n,.6,260,.24,.6,520,"lowpass"),esclat:n=>{bn(n,.6,900,.75,.5,60,"lowpass"),Ke(110,n,.45,.5,"sine",32);for(let t=0;t<7;t++)bn(n+.1+t*.05,.05,3200,.2,2)},bip:n=>Ke(880,n,.08,.16,"square"),pc:n=>[69,73,76,81,85].forEach((t,e)=>Hr(t,n+e*.075,.18)),caputxa:n=>[62,69,74,78].forEach((t,e)=>Ke(Js(t),n+e*.05,.25,.13,"triangle")),perd:n=>[72,70,67,62,58].forEach((t,e)=>Ke(Js(t),n+e*.09,.18,.12,"square",Js(t)*.94)),fi:n=>[69,73,76,81,76,81,85,88].forEach((t,e)=>Hr(t,n+e*.1,.2)),vora:n=>{Ke(2100,n,.16,.09,"square",1500),Ke(3150,n,.12,.05,"square"),bn(n,.06,3e3,.3,2)},escut:n=>{for(let[t,e]of[[620,.2],[930,.13],[1460,.09],[2210,.06]])Ke(t,n,.38,e,"triangle",t*.985);bn(n,.05,2400,.4,1)},cop:n=>{bn(n,.12,300,.5,.8),Ke(90,n,.16,.4,"sine",45)}},js=0,Me=n=>{we&&!Gi&&i1[n](we.currentTime+.002)},s1=[[69,0,72,76,0,72],[70,0,74,77,0,74],[69,72,76,81,0,76],[80,0,76,74,0,71],[74,0,77,81,0,77],[72,0,76,81,79,76],[77,76,74,72,0,71],[68,0,71,76,0,0]],r1=[[45,52],[46,53],[45,52],[40,47],[50,57],[45,52],[41,48],[40,47]],o1=[[60,64],[62,65],[60,64],[59,62],[62,65],[60,64],[57,60],[56,62]];var wo=0,yc=0;function a1(){if(!we||we.state!=="running")return;let n=we.currentTime;wo<n-.3&&(wo=n+.06);let t=g.mode,e=t==="joc"&&ze.on,i=t==="final",s=e?.128:t==="titol"?.215:i?.165:.182,r=e?2:0;for(;wo<n+.14;){let o=(yc/6|0)%8,a=yc%6,c=s1[o][a],l=wo,h=t==="titol"?.6:g.mode==="pausa"?.25:1;if(a===0&&vc(l,.95*h,Qn),(a===2||a===3)&&vc(l,.5*h,Qn),e&&(a===1||a===5)&&vc(l,.34,Qn),c){let f=c+r+(i&&[72,79,77,70].includes(c)?1:0);Hr(f,l,.15*h,Qn),(e||i)&&Hr(f+12,l,.05,Qn)}if((a===0||a===3)&&Ke(Js(r1[o][a?1:0]+r),l,.3,.3*h,"triangle",0,Qn),t!=="titol"&&(a===2||a===5))for(let f of o1[o])Ke(Js(f+r),l,.07,.055,"square",0,Qn);t!=="titol"&&bn(l,.03,a%3?7e3:5200,.045,2,0,"highpass",Qn),yc++,wo+=s}}var g={mode:"titol",s:-1.5,x:0,y:0,vs:0,vx:0,vy:0,f:0,terra:!0,coy:0,buf:0,gir:0,gc:0,pla:0,plana:!1,inv:0,pl:null,cg:0,cx:0,md:0,t:0,cap:!1,pc:null,mT:0,volta:0,sol:0,h:0},Vt={x:0,y:0,salt:!1,dalla:!1},ze={on:!1,s:0,v:0,cau:0},vu=Vn.length,St={s:-1.5,x:0,y:0,phi:J-.38,pI:0,k:0,sh:0,yaw:0},Vr={},Fr=0,Xr=0,Mc=[],Uo=(n,t)=>Mc.push({t:n,f:t}),Xs=(n,t=1.7,e="")=>{let i=Se("av");i.textContent=n,i.className=e,i.offsetWidth,i.classList.add("v"),clearTimeout(Xs.t),Xs.t=setTimeout(()=>i.classList.remove("v"),t*1e3)},Wi=n=>{try{navigator.vibrate?.(n)}catch{}},Xd={},ii=[];function c1(){ii.length=0;for(let n of Go)n.s0<g.s+5&&n.s1>g.s-5&&ii.push(n);for(let n of Vn)n.viva&&Lt(n.s-g.s)<4&&(ii.push(n.b||(n.b={c:n}),n.b),ii.pop(),Object.assign(n.b,{s0:n.s-.5,s1:n.s+.5,x0:n.x-.5,x1:n.x+.5,y0:n.y,y1:n.y+1}))}var Xi=(n,t,e,i=.2)=>{let s=-99;for(let r of ys)n>r.s0-i&&n<r.s1+i&&t>r.x0-i&&t<r.x1+i&&r.y<=e+.36&&r.y>s&&(s=r.y);return s};function Or(n,t){if(!n.viva)return;if(n.t==="p"&&t!=="boom"){if(t==="gir"){n.viva=!1,g.cx++;let r=g.f;l1(n,r)}else n.cd||(n.cd=1.5,Me("bip"));return}n.viva=!1,g.cx++,Me(n.t==="p"?"esclat":"caixa");let e=Xt(n.s,n.x,n.y+.5),i=e.y-.5-(n.y-Et(-9,Xi(n.s,n.x,n.y))),s=n.t==="p"?[et("#d23a3a"),Nn]:n.t==="v"?[et("#7a55b0"),ke]:[et("#c98a4c"),et("#8a5230"),et("#e0a866")];for(let r=0;r<9;r++)Fu(kn.set(e.x+Rt(.35),e.y+Rt(.35),e.z+Rt(.35)),[Rt(5),3+qt()*5,Rt(5)],[.16+qt()*.12,.05,.4+qt()*.35],s[r%s.length],i,.9+qt()*.5);for(let r=0;r<5;r++)rn(0,e,[Rt(2.5),1+qt()*2,Rt(2.5)],Rc,{d:.45,m:.5,m1:1.1,f:2,k:3,a:.5});if(Wi(12),St.sh=Et(St.sh,.07),n.t==="n")for(let r=0;r<4;r++)Uo(.05+r*.075,()=>dp(Xt(n.s,n.x,n.y+.6),!0));else n.t==="v"&&(g.cap=!0,Me("caputxa"),$s(e,12,ke,1.2),Xs("Caputxa! T’aguanta un cop"));Zr()}function dp(n,t){if(g.cg++,Me("cargol"),t){let e=kt().copy(Kt.g.position);rn(1,n,[(e.x-n.x)*2.2+Rt(1),4,(e.z-n.z)*2.2+Rt(1)],Yi,{d:.4,m:.8,m1:.2,g:9})}for(let e=0;e<4;e++)rn(1,n,[Rt(2.2),1+qt()*2.4,Rt(2.2)],Nn,{d:.4,m:.4,m1:0,f:1,g:4});Zr()}var Sc=[];function l1(n,t){Sc.push({s:n.s,x:n.x,y:n.y+.4,vs:xt(t)*13,vx:Z(t)*13*.5,vy:6,t:0}),Me("cop"),Zr()}function zu(n,t,e,i){Me("esclat"),St.sh=.5,Wi(60);let s=Xt(n,t,e+.5),r=[Nn,Yi,up,et("#6ad8ff"),et("#ff7ad0"),et("#9aff7a")];for(let o=0;o<34;o++){let a=qt()*pe,c=qt()*J-.3,l=5+qt()*8;rn(1,s,[xt(a)*xt(c)*l,Z(c)*l+2,Z(a)*xt(c)*l],r[o%6],{d:.6+qt()*.5,m:.7,m1:.05,f:o%2,g:9,k:1.4})}for(let o=0;o<7;o++)rn(0,s,[Rt(4),1+qt()*3,Rt(4)],et("#a87a9c"),{d:.8,m:.8,m1:2.2,f:2,k:3,a:.5});rn(1,s,[0,0,0],Yi,{d:.2,m:4.6,m1:2,a:.7});for(let o of Vn)o.viva&&Ue(o.s-n,o.x-t)<2.3&&Lt(o.y-e)<2&&(o.t==="p"?(o.viva=!1,g.cx++,Uo(.12,()=>zu(o.s,o.x,o.y,i))):Or(o,"boom"));for(let o of Fn)o.viu&&Ue(o.s-n,o.x-t)<2.6&&yu(o,Br(o.x-t)||1);i&&Ue(g.s-n,g.x-t)<2.2&&Lt(g.y-e)<2&&Vo("foc")}function yu(n,t){if(!n.viu)return;n.viu=!1,Me("vola"),Me("xafa"),St.sh=Et(St.sh,.16),Wi(20);let e=g.f+Rt(.4);n.vol={s:n.s,x:n.x,y:n.y,vs:xt(e)*15,vx:Z(e)*15+t*3,vy:11,t:0},$s(Xt(n.s,n.x,n.y+.8),9,Nn,1.1)}function Vo(n){if(g.mode!=="joc"||g.mort||g.inv>0)return;if(g.cap&&n!=="aigua"&&n!=="closca"){g.cap=!1,g.inv=1.7,g.vy=7,g.vs=-xt(g.f)*6,g.vx=-Z(g.f)*4,g.terra=!1,Me("perd"),$s(Kt.g.position,10,et("#8a6ad8")),Wi(40);return}g.mort=n,g.mT=0,g.md++,g.gir=0,Wi([30,40,60]);let t=kt().copy(Kt.g.position),e=t.y-(g.y-Et(-9,Xi(g.s,g.x,g.y+1)));if(n==="aigua"){Me("xof"),t.y=Xt(g.s,g.x,Lc(g.s)).y,xn.position.copy(t),xn.rotation.set(0,Kt.g.rotation.y,0),xn.visible=!0,xn.t=0;for(let s=0;s<26;s++)rn(0,t,[Rt(3.4),4+qt()*6,Rt(3.4)],s%3?et("#7fc8ff"):zo,{d:.6+qt()*.4,m:.35,m1:.1,f:0,g:16})}else{Me("os"),St.sh=.35;for(let s=0;s<14;s++)Fu(kn.set(t.x+Rt(.3),t.y+.4+qt()*1.2,t.z+Rt(.3)),[Rt(5.5),4+qt()*6,Rt(5.5)],n==="closca"?[1.2,1.2,.4]:[1,1,1],ye,e,1.8,!0);$s(t,8,zo)}Uo(.25,()=>Me("perd")),Kt.g.visible=Kt.cua.visible=!1;let i=n==="aigua"?.45:0;Uo(.95+i,()=>ku(0)),Uo(1.45+i,h1)}function h1(){xn.visible=!1,g.pu=null,g.lent=!1,Vt.vola=0;let n=g.pc;g.s=n?n.s+.8:0,g.x=0,g.y=0,g.vs=g.vx=g.vy=0,g.f=0,g.mort=null,g.inv=1.2,g.terra=!0,g.pl=null,Kt.g.visible=Kt.cua.visible=!0,Kt.cp.forEach(t=>t.setScalar(1e4)),Kt.vq=6,ze.on=!1,ze.cau=0,ze.y=void 0,ze.xo=0,ln.g.visible=!1,St.tall=!0;for(let t of Fn)!t.viu&&t.s0>g.s&&(t.viu=!0,t.vol=null,t.s=t.s0,t.x=t.x0,t.y=t.y0,t.m.g.visible=!0,t.m.g.rotation.set(0,0,0),t.m.cs.rotation.set(0,0,0));St.s=g.s,St.x=0,St.y=0,ku(1),Me("caputxa")}function ku(n){Se("iris").classList.toggle("t",!n)}function u1(n){js+=n;for(let t=Mc.length-1;t>=0;t--){let e=Mc[t];e.t-=n,e.t<=0&&(Mc.splice(t,1),e.f())}Xr+=n;for(let t of qi)n1(t,Xr);v1(n),m1(n),g1(n),_1(n),y1(n),g.mode==="joc"&&!g.mort?f1(n):g.mode==="final"&&b1(n),g.mode==="joc"&&!g.mort&&(g.t+=n)}function f1(n){Vt.vola?g.terra?(Vt.vola===2||(Vt.vola-=n*4)<.2)&&(Vt.vola=0,Vt.fre=.12):Vt.vola=2:Vt.fre>0&&(Vt.fre-=n)<=0&&(Vt.x=Vt.y=0);let t=St.obj||0,e=Vt.x,i=Vt.y,s=Ue(e,i),r=Vt.auto;s>1&&(e/=s,i/=s),s<.15?Fr=t:Fr+=Ce(t-Fr,-1.5*n,1.5*n);let o=xt(Fr),a=Z(Fr),c=(i*o+e*a)*7,l=(-i*a+e*o)*6.4;if(g.s>117&&g.s<191&&(l=l*.35-g.x*3.2,Lt(c)>1.2&&(c=Br(c)*hn(7,Ue(c,l*0+(-i*a+e*o)*2.5)))),g.gz=(g.gz||0)-n,g.aturat>0&&(g.aturat-=n,c=g.vs*.9,l=g.vx*.9),g.gc-=n,g.inv-=n,g.pu){let w=g.pu;if(w.t+=n/.42,w.o)for(let[B,tt]of[["s","ds"],["x","dx"],["y","dy"]])w[B]+=w.o[tt],B!=="y"?w[B+"1"]+=w.o[tt]:w.y1+=w.o.dy;let F=hn(1,w.t),N=zt(0,.75,F),q=zt(.45,1,F);g.y=ie(w.y,w.y1,N)+.12*Z(J*F),g.s=ie(w.s,w.s1,q),g.x=ie(w.x,w.x1,q),Vt.saltP=Vt.dallaP=!1,F>=1&&(g.pu=null,g.y=w.y1,g.terra=!0,g.pl=w.o,g.vy=0,g.vs=(w.s1-w.s)*4,Kt.vq=-4);return}Vt.dallaP&&(Vt.dallaP=!1,g.gir<=0&&g.gc<=0&&(g.gir=.5,g.gc=.68,Me("gir"),Kt.volta=0)),g.gir>0&&(g.gir-=n);let f=ze.on||ze.cau,p=f?1:s;if(f&&(c=g.aturat>0?c:7,l=-e*6.4),r&&g.gir<=0&&g.gc<=0&&p1()&&(Vt.dallaP=!0),Vt.saltP&&(Vt.saltP=!1,!g.terra&&g.coy<=0&&r?g.pl2=!0:g.buf=.13),g.buf-=n,g.coy=g.terra?.1:g.coy-n,g.terra&&g.vy<=0&&(g.lent=!1),g.lent){let w=4.1/Et(4.1,Ue(c,l));c*=w,l*=w}g.terra&&g.y<.3&&(g.s>49.4&&g.s<57.3||g.s>261.8&&g.s<267.4)&&Lt(g.x)<1.1&&s>.1&&(l=l*.3-g.x*3.6);let u=(g.terra?52:g.lent&&g.vy>0?60:34)*n;if(g.vs+=Ce(c-g.vs,-u,u),g.vx+=Ce(l-g.vx,-u,u),p>.15){let w=qr(l,c),F=(w-g.f+J*3)%pe-J;g.f+=F*(1-Re(-n*16))}r&&g.terra&&p>.45&&(g.blc>.09?(g.blc=0,g.buf=.05):Ue(g.vs,g.vx)>3.6&&Mu(g.s+g.vs*.055,g.x+g.vx*.055,g.y)&&(g.buf=.05)),g.buf>0&&g.coy>0&&(g.pl2=!1,g.vy=11.3,g.terra=!1,g.coy=g.buf=0,g.pla=0,g.pl=null,Me("salt"),Kt.vq=5,ko(g.s,g.x,g.y,5,.8)),g.vy-=(g.vy>0?Vt.salt||r?30:58:34)*n,g.plana=!1,!g.terra&&g.vy<(g.pl2?3:0)&&(r?g.pl2:Vt.salt&&!g.reb)&&g.pla<(r?.5:.42)&&(g.pla===0&&Me("plana"),g.pla+=n,g.plana=!0,g.vy=r?-.5:Et(g.vy,-1.7)),g.vy=Et(g.vy,-21),g.vy<0&&(g.reb=!1),g.pl&&(g.s+=g.pl.ds,g.x+=g.pl.dx,g.y=g.pl.y),c1();let x=.34,v=1.45,m=(w,F,N,q,B=.3)=>w+x>q.s0&&w-x<q.s1&&F+x>q.x0&&F-x<q.x1&&N+B<q.y1&&N+v>q.y0,d=g.s,M=g.s+g.vs*n;for(let w of ii)if(m(M,g.x,g.y,w)&&!m(g.s,g.x,g.y,w)){if(g.gir>0&&w.c){Or(w.c,"gir");continue}M=g.vs>0?w.s0-x-.001:w.s1+x+.001,!w.c&&w.y1-g.y<3.3&&Lt(c)>2&&(g.blc=(g.blc||0)+n*2),g.vs=0}g.blc=Et(0,(g.blc||0)-n),r&&g.terra&&!g.pl&&g.buf<=0&&Mu(M,g.x,g.y)&&(M=g.s,g.vs=0,g.vora=.2),g.vora=Et(0,(g.vora||0)-n),g.s=Et(-12,M);let y=(w,F)=>ys.find(N=>g.y<N.y-.36&&g.y>N.y-12&&w>N.s0-.26&&w<N.s1+.26&&F>N.x0-.26&&F<N.x1+.26);if(!g.terra){let w=y(g.s,g.x);w&&!y(d,g.x)&&(g.s=g.s>d?w.s0-.265:w.s1+.265,g.vs=0)}let _=ty(g.s),R=Ce(g.x+g.vx*n,-_,_);!g.terra&&y(g.s,R)&&!y(g.s,g.x)&&(R=g.x,g.vx=0);for(let w of ii)if(m(g.s,R,g.y,w)&&!m(g.s,g.x,g.y,w)){if(g.gir>0&&w.c){Or(w.c,"gir");continue}R=g.vx>0?w.x0-x-.001:w.x1+x+.001,g.vx=0}if(g.x=R,!g.terra&&g.vy<1.5&&p>.3){let w=Lt(c)>Lt(l)?[Br(c),0]:[0,Br(l)],F=g.s+w[0]*.55,N=g.x+w[1]*.55,q=(B,tt,Y,at,ht,gt)=>{if(!(g.pu||ht<g.y+.3||ht>g.y+1.75||F<B||F>tt||N<Y||N>at||g.s>B-.02&&g.s<tt+.02&&g.x>Y-.02&&g.x<at+.02)){g.pu={t:0,s:g.s,x:g.x,y:g.y,y1:ht,o:gt,s1:w[0]?w[0]>0?B+.42:tt-.42:g.s,x1:w[1]?w[1]>0?Y+.42:at-.42:g.x},g.vy=g.vs=g.vx=0,g.gir=0,Me("vora"),Wi(18);for(let Jt=0;Jt<7;Jt++)rn(1,Xt(g.s+w[0]*.35,g.x+w[1]*.35,ht+.05),[Rt(2),1+qt()*2.5,Rt(2)],Nn,{d:.3,m:.35,g:9})}};for(let B of ys)q(B.s0,B.s1,B.x0,B.x1,B.y,null);for(let B of qi)q(B.s-B.w,B.s+B.w,B.x-B.w,B.x+B.w,B.y,B);for(let B of ii)!B.c&&B.y1-B.y0>1.3&&q(B.s0,B.s1,B.x0,B.x1,B.y1,null);if(g.pu)return}let A=g.y,I=A+g.vy*n,P=Xi(g.s,g.x,A,.12),E=null;for(let w of ii)!w.c&&w.y1<=A+.36&&g.s+x*.7>w.s0&&g.s-x*.7<w.s1&&g.x+x*.7>w.x0&&g.x-x*.7<w.x1&&w.y1>P&&(P=w.y1,E=w),w.c&&w.c.viva&&w.y1<=A+.36&&g.s+x>w.s0&&g.s-x<w.s1&&g.x+x>w.x0&&g.x-x<w.x1&&w.y1>P&&(P=w.y1,E=w);let S=null;for(let w of qi)Lt(g.s-w.s)<w.w+.15&&Lt(g.x-w.x)<w.w+.15&&w.y<=A+.4&&w.y>P&&(P=w.y,S=w,E=null);let D=g.terra;if(g.vy<=0&&I<=P+(D?.12:0)&&P>-50){let w=g.vy;g.y=P,E&&E.c&&E.c.viva&&!(D&&w>-3)?(Or(E.c,"salt"),g.vy=Vt.salt||r?11.6:8.2,g.pl2=!1,g.terra=!1,g.reb=!0,g.pla=0,Kt.vq=6,g.pl=null):(g.vy=0,D||(Kt.vq=w*.55,Kt.wq=-w*.16,w<-7&&(ko(g.s,g.x,g.y,w<-13?10:5,w<-13?1.2:.8),Me("cop"))),g.terra=!0,g.pl=S,g.pla=0)}else{if(g.y=I,g.vy>0)for(let w of ii)w.c&&w.c.viva&&g.s+x*.6>w.s0&&g.s-x*.6<w.s1&&g.x+x*.6>w.x0&&g.x-x*.6<w.x1&&I+v>w.y0&&A+v<=w.y0+.4&&(Or(w.c,w.c.t==="p"?"salt":"cap"),w.c.t==="p"?g.vy=-1.5:(g.vy*=.72,w.c.viva=!1));D&&g.vy<0&&(g.vy=hn(g.vy,0)),g.terra=!1,g.pl=null}if(g.gir>0)for(let w of Vn)w.viva&&Lt(w.s-g.s)<1.55&&Lt(w.x-g.x)<1.55&&Ue(w.s-g.s,w.x-g.x)<1.62&&w.y<g.y+1.5&&w.y+1>g.y+.1&&Or(w,"gir");for(let w of Wo)w.b=Et(0,w.b-n*3),Lt(g.s-w.s)<.95&&Lt(g.x-w.x)<.95&&g.vy<=0&&g.y<.75&&g.y>-.3&&(g.y=.7,g.pl2=!1,g.lent=!0,g.vy=16.6,g.terra=!1,g.reb=!0,g.pla=0,g.pl=null,w.b=1,Me("tabal"),Kt.vq=9,St.sh=Et(St.sh,.08),$s(Xt(w.s,w.x,.8),6,zo,.8));for(let w of mi)w.viu&&Lt(w.s-g.s)<1&&Lt(w.x-g.x)<1&&Lt(w.y-g.y-.7)<1.15&&(w.viu=!1,Un.m[(Ys+w.i)*3]=0,Un.o.geometry.attributes.aM.needsUpdate=!0,dp(Xt(w.s,w.x,w.y+.1)));for(let w of xi)if(!w.on&&g.s>w.s-.6){w.on=!0,(!g.pc||w.s>g.pc.s)&&(g.pc=w),Me("pc"),Me("foc"),Xs("Punt de control");for(let F of[-1,1])$s(Xt(w.s,F*w.w,1.2),9,Yi,1)}for(let w of Fn)if(w.viu&&Lt(w.s-g.s)<2.4){let F=w.s-g.s,N=w.x-g.x,q=g.y-w.y,B=w.t==="manaia"?1.45:.55,tt=Ue(F,N);if(w.esc&&q<.75&&q>-1.2&&tt<(g.gir>0?1.6:1.02)&&!(g.vy<-.5&&q>.55)){if(g.gz>0)continue;g.gz=.35,g.gir=0;let Y=tt||1;g.vs=-F/Y*9,g.vx=-N/Y*6,g.vy=5,g.terra=!1,g.pl=null,g.aturat=.32,w.pic=.45,Me("escut"),St.sh=Et(St.sh,.14),Wi(25);for(let at=0;at<9;at++)rn(1,Xt(g.s+F*.55,g.x+N*.55,w.y+.95),[Rt(3),1+qt()*3,Rt(3)],Nn,{d:.3,m:.4,f:1,g:8});g.tocs=(g.tocs||0)+1,js-(g.tA??-9)>3&&(g.tA=js,Xs(_s?"Toca abans i salta-li al cap!":"Salta-li al cap!",2.2));continue}if(g.gir>0&&tt<1.75&&q>-1.6&&q<B+.3){yu(w,Br(N)||1);continue}if(tt<.95&&g.vy<-.5&&q>B*.5&&q<B+.45){yu(w,0),w.vol.vy=3,w.vol.vs*=.2,w.vol.vx*=.2,w.vol.xaf=1,g.vy=Vt.salt||r?11.6:9,g.pl2=!1,g.reb=!0,g.pla=0,g.terra=!1,Kt.vq=6,Me("xafa");continue}tt<.72&&q<B*.6&&q>-1.2&&Vo("cop")}g.y<Lc(g.s)+.25&&(g.inv=0,g.cap=!1,Vo("aigua")),g.terra?g.h+=(g.y-g.h)*(1-Re(-n*6)):g.y<-1?g.h+=(-1-g.h)*(1-Re(-n*3)):g.y<g.h?g.h+=(g.y-g.h)*(1-Re(-n*5)):g.h+=(g.y*.45+g.h*.55-g.h)*(1-Re(-n*2.4)),!ze.on&&!ze.cau&&g.s>Qv+2&&(ze.on=!0,ze.s=g.s-10.5,ze.v=1.5,ze.r=.3,ze.y=9,ze.vy=-6,ln.g.visible=!0,St.phi=J,St.tall=!0,g.h=g.y,Xs("Corre!",1.7,"gran"),Wi([80,40,80])),g.s>jv&&g.terra&&S1();for(let[w,F,N]of[["a",-1.2,_s?"Arrossega el dit per córrer":"Fletxes per córrer"],["b",8,_s?"La dalla talla sola":"X: gira amb la dalla"],["c",13.4,_s?"Toca per saltar":"Espai: salta. Mantén-lo per planar"],["d",37.5,"Salta damunt del tabal"],["e",46.5,_s?"Toca a l’aire per planar":"Mantén Espai per planar"],["e2",60.8,"Les vermelles porten petards!"],["f",64.6,"Compte amb el foc!"]])!Xd[w]&&g.s>F&&(Xd[w]=1,Xs(N,2.6))}var Mu=(n,t,e)=>Xi(n,t,e,.02)<-50&&!d1(n,t,e),d1=(n,t,e)=>{if(Xi(n,t,e,.02)>e-1.2)return!0;for(let i of ii)if((!i.c||i.c.viva)&&n>i.s0-.05&&n<i.s1+.05&&t>i.x0-.05&&t<i.x1+.05&&i.y1<e+1.3&&i.y1>e-1.2)return!0;for(let i of qi)if(Lt(n-i.s)<i.w+.1&&Lt(t-i.x)<i.w+.1&&i.y>e-1.2&&i.y<e+.6)return!0;return!1},p1=()=>{let n=Ue(g.vs,g.vx),t=n>1?g.vs/n:xt(g.f),e=n>1?g.vx/n:Z(g.f);for(let i of Vn)if(i.viva&&!i.cd&&Lt(i.s-g.s)<2.2&&i.y<g.y+1.35&&i.y+1>g.y+.15){let s=i.s-g.s,r=i.x-g.x,o=Ue(s,r);if(o<1.42&&(s*t+r*e)/(o||1)>.35)return!0}for(let i of Fn)if(i.viu&&Lt(i.s-g.s)<3&&!(i.esc&&g.y-i.y<.8)){let s=i.s-g.s,r=i.x-g.x,o=Ue(s,r),a=g.y-i.y;if(o<1.95&&a>-1.6&&a<1.2&&(s*t+r*e)/(o||1)>-.1)return!0}return!1};function m1(n){for(let t of Vn){if(!t.viva)continue;if(t.cd){let i=t.cd;if(t.cd-=n,(i*2|0)!==(t.cd*2|0)&&Me("bip"),qt()<.5&&rn(1,Xt(t.s,t.x+.1,t.y+1.25),[Rt(1.4),1+qt()*2,Rt(1.4)],Nn,{d:.25,m:.35,g:5}),t.cd<=0){t.viva=!1,g.cx++,zu(t.s,t.x,t.y,!0),Zr();continue}}if(t.aire||t.y<=0)continue;let e=Et(0,Xi(t.s,t.x,t.y));for(let i of Go)t.s>i.s0&&t.s<i.s1&&i.y1<=t.y+.01&&i.y1>e&&(e=i.y1);for(let i of Vn)i!==t&&i.viva&&i.y<t.y&&Lt(i.s-t.s)<.8&&Lt(i.x-t.x)<.8&&(e=Et(e,i.y+1));t.y>e+.01&&(t.vy-=26*n,t.y+=t.vy*n,t.y<=e&&(t.y=e,t.vy<-4&&(Me("cop"),ko(t.s,t.x,e,3,.7)),t.vy=0))}}function g1(n){for(let t=Sc.length-1;t>=0;t--){let e=Sc[t];e.t+=n,e.vy-=20*n,e.s+=e.vs*n,e.x+=e.vx*n,e.y+=e.vy*n;let i=Xt(e.s,e.x,e.y);rn(1,i,[Rt(1),1,Rt(1)],t%2?Nn:Yi,{d:.35,m:.8,m1:.1}),(e.t>.62||e.y<.1)&&(Sc.splice(t,1),zu(e.s,e.x,Et(0,e.y),!1))}}var x1=(n,t=Xr)=>{let e=(t/2.7+n.f)%1;return e<.42?1:e>.86?.2:0};function _1(n){for(let t of Eu){if(Lt(t.s-g.s)>34)continue;let e=x1(t);e===1&&!t.on&&Lt(t.s-g.s)<16&&Me("foc"),t.on=e===1;let i=e===1?n*95:e?n*16:0;for(t.ac=(t.ac||0)+i;t.ac>1;){t.ac--;let s=t.d*2.55,r=Xt(t.s,s,.92),o=Ms(t.s),a=e===1?1:.18,c=-t.d*(7.5+qt()*2.4)*a;rn(1,r,[xt(o)*c+Rt(.5),Rt(.6)+.5,Z(o)*c+Rt(.5)],[Yi,Yi,up,et("#ffb63a")][qt()*4|0],{d:.36+qt()*.08,m:.5*a+.1,m1:1.15*a,k:.4,a:.5})}e===1&&g.mode==="joc"&&!g.mort&&Lt(g.s-t.s)<.55&&g.x*t.d>-.12&&g.y<1.3&&Vo("foc")}}function v1(n){for(let t of Fn){let e=t.m,i=e.g;if(Lt(t.s-g.s)>60&&!t.vol){i.visible=!1;continue}if(t.vol){let s=t.vol;s.t+=n,s.vy-=22*n,s.s+=s.vs*n,s.x+=s.vx*n,s.y+=s.vy*n,Xt(s.s,s.x,s.y,i.position),s.xaf?(e.cs.scale.set(1.35,.35,1.35),i.position.y+=.1):(e.cs.rotation.x-=13*n,e.cs.rotation.z+=7*n),s.t>1.15?(i.visible&&ko(s.s,s.x,s.y,6),i.visible=!1):i.visible=!0;continue}if(!t.viu){i.visible=!1;continue}if(i.visible=!0,e.cs.scale.set(1,1,1),t.t==="manaia"){let s=t.esc&&!g.mort&&g.s<t.s+1&&t.s-g.s<8.5;t.gu=(t.gu||0)+((s?1:0)-(t.gu||0))*(1-Re(-n*7)),t.pic=Et(0,(t.pic||0)-n),s||(t.k+=n*t.v/(t.as||t.ax)*1.25);let r=Z(t.k),o=xt(t.k),a=t.fa=(t.fa||0)+n*t.v*5.4*(s?.55:1);if(s){if(t.ax){let l=Ce(g.x-t.x,-1.5*n,1.5*n);t.x=Ce(t.x+l,-2.2,2.2),t.k=Math.asin(Ce((t.x-t.x0)/t.ax,-1,1))}}else t.s=t.s0+(t.as||0)*r,t.x=t.x0+(t.ax||0)*r;let c=s?J-qr(g.x-t.x,Et(.6,t.s-g.s)):t.as?o>0?0:J:o>0?J/2:-J/2;t.gx+=((c-t.gx+J*3)%pe-J)*(1-Re(-n*9)),Xt(t.s,t.x,t.y,i.position),i.rotation.y=Hn(t.s,t.gx),e.cR.rotation.x=Z(a)*.8,e.cL.rotation.x=-Z(a)*.8,e.cs.position.y=.06*Lt(Z(a)),e.cs.rotation.z=.07*Z(a),e.cap.rotation.y=.25*Z(a*.5),e.cap.position.y=.94+.02*Lt(xt(a)),e.bR.rotation.x=-.25+.12*Z(a),e.lla.rotation.x=.25-.12*Z(a),t.esc&&(e.bL.rotation.x=-1.25-.2*t.gu+.3*Z(t.pic*50)*t.pic,e.bL.position.x=.3-.16*t.gu,e.esc.rotation.x=1.25+.2*t.gu,e.cs.position.y-=.1*t.gu,e.cs.rotation.x=-.12*t.gu-.5*t.pic)}else{t.k+=n*t.v;let s=Z(t.k);t.s=t.s0+(t.as||0)*s,t.x=t.x0+(t.ax||0)*s,t.y=t.y0+.28*Z(t.k*2.3),Xt(t.s,t.x,t.y+.3,i.position);let r=t.as?xt(t.k)>0?.6:J-.6:J;t.gx+=((r-t.gx+J*3)%pe-J)*(1-Re(-n*5)),i.rotation.y=Hn(t.s,t.gx);let o=Z(Xr*17+t.s0)*.85;e.aL.rotation.z=o,e.aR.rotation.z=-o,e.cs.position.y=-o*.06}}}function y1(n){let t=ze;if(Do&&we&&Do.gain.setTargetAtTime(t.on&&!Gi?Ce(1.15-(g.s-t.s)/26):0,we.currentTime,.08),!t.on&&!t.cau)return;if(t.on&&!g.mort){let i=g.s-t.s,s=t.y!==void 0?2.5:i>13?9:i>8?7.7:i>5.2?7.12:6.7;t.v+=(s-t.v)*(1-Re(-n*1.7))}else t.on&&(t.v+=(3-t.v)*(1-Re(-n*2)));t.s+=t.v*n,t.r=(t.r||0)+t.v*n/ln.R;let e=ln.R;if(t.s>281.8||t.cau){if(t.cau||(t.cau=.001,t.vy=0,t.on=!1,St.sh=.7,Me("esclat")),t.cau+=n,t.vy-=20*n,t.y=(t.y===void 0?ln.R:t.y)+t.vy*n,t.v*=1-n*2.4,e=t.y,t.y<-3&&!t.xo){t.xo=1,Me("xof"),St.sh=.6;let i=Xt(t.s,0,0);i.y=Xt(t.s,0,Lc(t.s)).y;for(let s=0;s<60;s++)rn(0,kn.set(i.x+Rt(2),i.y,i.z+Rt(2)),[Rt(4),9+qt()*9,Rt(4)],s%3?et("#7fc8ff"):zo,{d:.9+qt()*.5,m:.6,m1:.15,g:17})}if(t.cau>2.5){ln.g.visible=!1;return}}else{if(t.xo=0,t.y!==void 0&&(t.vy-=38*n,t.y+=t.vy*n,t.y<=ln.R))if(t.vy<-9){Me("esclat"),St.sh=.75;for(let i=0;i<26;i++){let s=qt()*pe;rn(0,Xt(t.s+xt(s)*1.6,Z(s)*1.6,.3),[xt(s)*7+Rt(1),1+qt()*2,Z(s)*7+Rt(1)],Rc,{d:.8,m:.7,m1:2.2,f:2,k:3,a:.5})}t.y=ln.R,t.vy*=-.32}else t.y=void 0;e=t.y===void 0?ln.R+.12*Lt(Z(t.r*5)):t.y}if(ln.g.visible=!0,Xt(t.s,0,e,ln.g.position),ln.g.rotation.set(0,Hn(t.s),0),ln.r.rotation.x=t.r,ln.ulls.forEach((i,s)=>i.rotation.z=(s?1:-1)*Xr*7),t.on){let i=n*26;for(t.ac=(t.ac||0)+i;t.ac>1;)t.ac--,rn(0,Xt(t.s+1,Rt(2.6),.2),[Rt(2),1+qt()*2.4,Rt(2)],Rc,{d:.6,m:.5,m1:1.7,f:2,k:2,a:.45});for(let s of Vn)if(s.viva&&s.s<t.s+1.9&&s.s>t.s-3){s.viva=!1;let r=Xt(s.s,s.x,s.y+.5);for(let o=0;o<5;o++)Fu(r,[Rt(6),5+qt()*6,Rt(6)],[.2,.06,.5],et("#c98a4c"),r.y-.5,1);Me("caixa")}g.mort||(St.sh=Et(St.sh,.05+.14*Ce(1-(g.s-t.s-3)/8)),g.s-t.s<2.15&&g.y<3.6&&Vo("closca"))}}var ki=null;function M1(){if(ki)return;ki=[];for(let e=0;e<4;e++){let i=xu();i.dal.visible=!1,i.cua.visible=!1,He.add(i.g);let s=_e();if(e===0){V(s,G.cil(.03,.03,2.6,7),ep,[0,.5,0]),V(s,G.esfB,ke,[0,1.84,0],[0,0,0],.07);let o=new Ui(.95,.72,8,1);V(s,o,et("#17121f"),[.5,1.4,0],[0,0,0],1),V(s,o,et("#17121f"),[.5,1.4,-.01],[0,J,0],1),V(s,G.esf,ye,[.5,1.45,0],[0,0,0],[.16,.17,.03]);for(let a of[-1,1])V(s,G.esfB,je,[.5+a*.06,1.46,0],[0,0,0],[.045,.05,.04])}else if(e===1){V(s,G.cil(.3,.3,.07,22),ke,[0,0,.1],[J/2,0,0]),V(s,G.cil(.25,.25,.08,22),gi,[0,0,.1],[J/2,0,0]);for(let o=0;o<12;o++)V(s,G.cub,je,[Z(o*J/6)*.2,xt(o*J/6)*.2,.145],[0,0,-o*J/6],[.018,.05,.01])}else V(s,G.cil(.24,.17,.06,18),et("#b9a48a"),[0,0,.12]),V(s,G.esf,et("#6a6478"),[0,.05,.12],[0,0,0],[.18,.07,.18]);let r=new ee(sn(s),Oo);i.maR.add(r),i.pren=!0,r.position.y=-.1,r.rotation.x=2.6,e===1&&(r.rotation.x=1.6),i.g.scale.setScalar(e>1?.78:1),ki.push(i)}let n=xu();n.dal.visible=n.cua.visible=!1;let t=new ee(Ou,Gn);t.scale.setScalar(.5),t.position.set(0,.02,.42),n.tor.add(t),He.add(n.g),ki.t=n,pp(0,.016)}function pp(n,t){let e=yc%6/6,i=n*.55;ki.forEach((r,o)=>{let a=i+(o+1)*pe/5;Xt(304+xt(a)*2.6,Z(a)*2.6,0,r.g.position),r.g.rotation.y=Hn(304,a+J/2+.9*Z(n*2.7)),_u(r,{v:0,terra:!0,ball:(n/2.18+o*0)%1},t)});let s=ki.t;Xt(308.4,0,0,s.g.position),s.g.rotation.y=Hn(304,J),_u(s,{v:0,terra:!0,saluda:0},t),s.brL.rotation.set(-1-.5*Et(0,Z(n*11)),0,.2),s.brR.rotation.set(-1-.5*Et(0,-Z(n*11)),0,-.2),s.avL.rotation.x=s.avR.rotation.x=-.7,s.mand.rotation.x=.25+.15*Z(n*5.7)}function S1(){if(g.mode!=="final"){g.mode="final",Se("hud").hidden=!0,Se("av").classList.remove("v"),g.fT=0,St.tall=!0,ln.g.visible=!1,ze.on=!1,Me("fi"),M1(),Se("ctl").hidden=!0;try{let n=JSON.parse(localStorage.getItem("riure-1")||"{}");g.rec=!n.t||g.t<n.t,localStorage.setItem("riure-1",JSON.stringify({t:hn(n.t||1e9,g.t),cx:Et(n.cx||0,g.cx),cg:Et(n.cg||0,g.cg)}))}catch{}}}function b1(n){g.fT+=n;let t=g.fT*.55,e=304+xt(t)*2.6,i=Z(t)*2.6;if(g.fT<1.7){let s=1-Re(-n*3.4),r=g.s;g.vs=(304-2.6-g.s)*3,g.s+=(e-g.s)*s,g.x+=(i-g.x)*s,g.y=0,g.f=0,g.v9=Ce((g.s-r)/n/7)}else g.s=e,g.x=i,g.f=t+J/2+.9*Z(g.fT*2.7);g.vy=0,g.terra=!0,g.fT>2.3&&!g.pan&&(g.pan=!0,R1()),qt()<n*9&&$s(Xt(304+Rt(5),Rt(5),3+qt()*2.5),2,[Nn,Yi,et("#ff7ad0"),et("#6ad8ff")][qt()*4|0],.7)}var ps=kt(),Ao=kt(),qd=kt(),E1=kt();function mp(n,t){t=t||St.tall;let e=A=>t?1:1-Re(-n*A),i=g.s,s=cn?.62:1.3,r=zt(115,124,i)*(1-zt(180,189,i)),o=s*r,a=ie(cn?6.7:7.6,cn?9.2:11.8,r),c=ie(cn?4.3:3.7,cn?4.6:3.6,r),l=ie(4,cn?2.6:1.8,r),h=ie(.9,1.2,r),f=ie(.62,.2,Et(r,0));(ze.on||ze.cau||g.mort&&g.s>193)&&(o=J,a=7.6,c=cn?3.7:3.2,l=-2,h=1.35,f=.7);let p=g.mort==="aigua"||!g.terra&&!g.pu&&g.y<-1.1&&Mu(g.s,g.x,g.y+2);p&&(r>.5?(o=1.45,a=7,c=1.6,l=.6,h=-5):(a=2.6,c=7.4,l=.15,h=-3.4),f=1),St.tall&&(St.tall=!1,t=!0);let u=g.s,x=g.x,v=p?0:g.h;g.mode==="titol"?(o=J-.42+.1*Z(js*.4),a=cn?4.6:4.4,c=1.35,l=0,h=cn?1.62:1.1,f=1):g.mode==="final"&&(o=-.32+.3*Z(g.fT*.22),a=cn?10.8:9,c=cn?4.1:3,l=0,h=1.7,u=304,x=0,v=0,f=0),St.obj=o;let m=g.mode==="titol"?4:g.mode==="final"?1.6:St.k>0?3.2:9;St.k-=n,St.phi+=(o-St.phi)*e(g.mode==="joc"&&St.k<=0?7:2.6);for(let[A,I]of[["R",a],["H",c],["la",l],["ly",h],["kx",f]])St[A]=St[A]===void 0?I:St[A]+(I-St[A])*e(p?6.5:m*.6);St.s+=(u-St.s)*e(m*1.35),St.x+=(x-St.x)*e(m*.8),St.y+=(v-St.y)*e(5.5);let d=xt(St.phi),M=Z(St.phi);Xt(St.s-d*St.R,St.x*St.kx+M*St.R,St.y+St.H,ps),Xt(St.s+St.la,St.x*ie(St.kx,1,.35)*(1-r*.5),St.y+St.ly,Ao),g.mode==="titol"&&!cn&&Xt(St.s,St.x+1.3,St.y+St.ly,Ao),St.sh=Et(0,St.sh-n*1.6);let y=St.sh*St.sh*.9+St.sh*.05;ps.x+=Rt(y),ps.y+=Rt(y),ps.z+=Rt(y)*.6,En.position.copy(ps),En.lookAt(Ao);let R=(qr(Ao.x-ps.x,-(Ao.z-ps.z))-St.yaw+J*3)%pe-J;St.yaw+=R,wc.rotation.y=-St.yaw*.8,Dc.position.copy(ps)}var T1=()=>{if(g.mode!=="joc")return 0;let n=g.s>117&&g.s<191?9:3.35,t=xt(g.f),e=Z(g.f);for(let i of[0,.5,1,1.5,2.1,2.7]){let s=-.45+1.62*xt(i),r=.1-1.62*Z(i);if(Lt(g.x+r*e-s*t)<n)return i}return 1.5},uu=0;function w1(n){fi.value+=n,kr=0;let t=g.mode==="final"?g.fT<1.7&&g.v9||0:Ue(g.vs,g.vx)/7,e=g.mode==="joc"||g.mode==="pausa";g.gir>0?Kt.volta=(Kt.volta||0)+n*30:Kt.volta=(Kt.volta||0)*Et(0,1-n*30),Xt(g.s,g.x,g.y,Kt.g.position),Kt.g.rotation.y=g.mode==="titol"?Hn(g.s,.28):Hn(g.s,g.f),_u(Kt,{v:g.mode==="titol"?0:t,terra:g.terra,vy:g.vy,gir:g.gir>0,plana:g.plana,por:ze.on&&g.s-ze.s<9,volta:Kt.volta,saluda:g.mode==="titol",puja:g.pu?g.pu.t+.001:0,cau:!g.terra&&g.y<-.8&&g.vy<-6,fulla:T1(),ball:g.mode==="final"&&g.fT>=1.7?g.fT/2.18%1||.001:0},n),Kt.capu.visible=g.cap;let i=g.inv>0&&(fi.value*14|0)%2&&e&&!g.mort;if(g.mort||(Kt.g.visible=Kt.cua.visible=!i),Kt.g.updateMatrixWorld(!0),!g.mort){let a=Ms(g.s);Vy(Kt,hn(n,.033),qd.set(-Z(a)*g.vs*.35-xt(a)*g.vx*.35,.3,xt(a)*g.vs*.35-Z(a)*g.vx*.35))}lu.visible=g.gir>0,g.gir>0&&(Xt(g.s,g.x,g.y+.95,lu.position),lu.material.uniforms.a.value=hn(1,g.gir*5)*1.3,qt()<n*40&&rn(1,Xt(g.s+Rt(1.4),g.x+Rt(1.4),g.y+.9+Rt(.3)),[Rt(1),Rt(1),Rt(1)],Nn,{d:.22,m:.35,f:1})),g.terra&&t>.75&&e&&qt()<n*16&&ko(g.s-.2*xt(g.f),g.x+Rt(.15),g.y,1,.55),uu-=n,uu<0&&(uu=.1,Qd(g.s,g.x,g.y+1.6,g.lc||(g.lc=new Zt))),g.lc&&(zr.color.lerp(Ky.copy(g.lc).multiplyScalar(.8),1-Re(-n*6)),zr.intensity=1.55),zr.position.copy(Kt.g.position).add(qd.copy(En.position).sub(Kt.g.position).multiplyScalar(.55)).add(E1.set(0,5,0)),zr.target.position.copy(Kt.g.position),Ac.position.copy(Kt.g.position).addScaledVector(Iu,20),Ac.target.position.copy(Kt.g.position);let s=(a,c=12,l=66)=>a>g.s-(ze.on?26:c)&&a<g.s+l,r={n:0,p:0,v:0};for(let a of Vn)if(a.viva&&s(a.s,16)){let c=Hs[a.t],l=Hn(a.s),h=a.cd?1+.09*Lt(Z(Xr*22)):1;Xt(a.s,a.x,a.y,kn),zi.setFromEuler(pu.set(0,l,0)),c.setMatrixAt(r[a.t],Gr.compose(kn,zi,Po.set(h,h,h))),c.setColorAt(r[a.t]++,a.c),!a.aire&&(a.y===0||Go.some(f=>a.s>f.s0&&a.s<f.s1&&Lt(f.y1-a.y)<.02))?Ur(a.s,a.x,a.y,1.75):a.aire&&Ur(a.s,a.x,Et(0,Xi(a.s,a.x,1)),1.1)}for(let a in Hs)Hs[a].count=r[a],Hs[a].instanceMatrix.needsUpdate=!0,Hs[a].instanceColor&&(Hs[a].instanceColor.needsUpdate=!0);let o=0;for(let a of mi)if(a.viu&&s(a.s,14)){Xt(a.s,a.x,a.y+.08*Z(fi.value*3+a.s),kn);let c=En.position.x-kn.x,l=En.position.z-kn.z,h=.56*zt(2.2,4.6,Ue(c,l));zi.setFromEuler(pu.set(0,qr(c,l)+.75*Z(fi.value*2.6+a.s*.5),.12*Z(fi.value*2+a.s))),Lo.setMatrixAt(o++,Gr.compose(kn,zi,Po.set(h,h,h)))}if(Lo.count=o,Lo.instanceMatrix.needsUpdate=!0,!g.mort){let a=Xi(g.s,g.x,g.y+.1);for(let c of ii)(!c.c||c.c.viva)&&c.y1<=g.y+.2&&c.y1>a&&g.s>c.s0-.1&&g.s<c.s1+.1&&g.x>c.x0-.1&&g.x<c.x1+.1&&(a=c.y1);for(let c of qi)Lt(g.s-c.s)<c.w&&Lt(g.x-c.x)<c.w&&c.y<=g.y+.2&&c.y>a&&(a=c.y);a>-50&&Ur(g.s,g.x,a,ie(1.5,.85,Ce((g.y-a)/5)))}for(let a of Fn)if(a.viu&&s(a.s)){let c=a.t==="manaia"?a.y:Et(0,Xi(a.s,a.x,9));Ur(a.s,a.x,c,a.t==="manaia"?1.7:.9)}for(let a of Wo)if(s(a.s)){Ur(a.s,a.x,0,2.3);let c=a.b*Z(a.b*19);a.m.scale.set(1+c*.12,1-c*.3,1+c*.12)}if(ki){for(let a of[...ki,ki.t])kr<110&&Zs.setMatrixAt(kr++,Gr.compose(kn.copy(a.g.position).setY(a.g.position.y+.03),zi.identity(),Po.set(1.3,1,1.3)));pp(g.fT,n)}ln.g.visible&&ze.on&&Ur(ze.s,0,0,7),Zs.count=kr,Zs.instanceMatrix.needsUpdate=!0,xi.forEach((a,c)=>[-1,1].forEach((l,h)=>{let f=Ys+mi.length+c*2+h;Un.m[f*3]=a.on?2.1+.2*Z(fi.value*13+h):0,a.on&&s(a.s)&&qt()<n*14&&rn(1,Xt(a.s+Rt(.12),l*a.w+Rt(.12),1.15),[Rt(.3),1.6+qt(),Rt(.3)],qt()<.5?Yi:Nn,{d:.5,m:.55,m1:.05})})),Un.o.geometry.attributes.aM.needsUpdate=!0;for(let a of Zy.peces){let c=a.geometry.boundingSphere,l=Ue(c.center.x-En.position.x,c.center.z-En.position.z)-c.radius;a.visible=l<96}if(xn.visible){xn.t+=n;let a=zt(.12,.5,xn.t);xn.position.y=Xt(g.s,g.x,Lc(g.s)).y-1.1+a*1.22+.07*Z(xn.t*5),xn.rotation.z=.22*Z(xn.t*3.4),xn.rotation.x=-.45*a+.08*Z(xn.t*4.1)}$y(n),jy(n),mp(n),Bo.render(He,En)}mi.forEach((n,t)=>{let e=Xt(n.s,n.x,n.y);Un.p.set([e.x,e.y,e.z],(Ys+t)*3),Un.c.set([1,.55,.2,.7],(Ys+t)*4),Un.m.set([.95,0,1],(Ys+t)*3)});xi.forEach((n,t)=>[-1,1].forEach((e,i)=>{let s=Xt(n.s,e*n.w,1.35),r=Ys+mi.length+t*2+i;Un.p.set([s.x,s.y,s.z],r*3),Un.c.set([1,.5,.15,1],r*4)}));var _s=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;function Zr(){Se("hC").textContent=g.cg,Se("hK").textContent=g.cx+"/"+vu;for(let[n,t]of[["hC",g.cg],["hK",g.cx]]){let e=Se(n).parentNode;e.v9!==t&&(e.v9=t,e.classList.remove("b"),e.offsetWidth,e.classList.add("b"))}}var A1=n=>`${n/60|0}:${String(n%60|0).padStart(2,"0")}`;function gp(){Bu(),Me("pc"),g.mode="joc",Vt.auto=_s,Se("titol").hidden=!0,Se("hud").hidden=!1,Se("ctl").hidden=!_s,St.k=1.5,Fr=0,Kt.vq=5,Zr();try{_s&&screen.orientation?.lock?.("portrait").catch(()=>{})}catch{}}function Uc(n){ae.id=null,Nc.classList.remove("v"),Vt.x=Vt.y=0,n&&g.mode==="joc"?(g.mode="pausa",Se("pausa").hidden=!1):!n&&g.mode==="pausa"&&(g.mode="joc",Se("pausa").hidden=!0,Bu())}function R1(){let n=g.cx===vu;Se("fT").textContent=n?"Dalla d’or!":"Has arribat a la Dansa",Se("fP").textContent=n?"No n’ha quedat ni una caixa.":"La colla ja et trobava a faltar.",Se("f1").textContent=g.cg,Se("f2").textContent=g.cx+" de "+vu,Se("f3").textContent=A1(g.t)+(g.rec?" · rècord":""),Se("f4").textContent=g.md===1?"1 cop":g.md+" cops",Se("final").hidden=!1}function C1(){ku(0),setTimeout(()=>location.reload(),420)}Se("juga").onclick=gp;Se("segueix").onclick=()=>Uc(!1);Se("repeteix").onclick=Se("otra").onclick=C1;Se("bP").onclick=()=>Uc(!0);var xp=()=>{Se("so").textContent=Gi?"Posa el so":"Treu el so",ni&&(ni.gain.value=Gi?0:.9)};Se("so").onclick=()=>{Gi=!Gi;try{localStorage.setItem("riure-mut",Gi?"1":"0")}catch{}xp()};xp();document.addEventListener("visibilitychange",()=>{document.hidden?(Uc(!0),we?.suspend()):we?.resume()});var Yd=Se("ctl"),Nc=Se("joy"),I1=Se("pom"),ae={id:null,x:0,y:0,x0:0,y0:0,t:0,mog:!1,pend:!1,sol:-9,ux:0,uy:0},Su=()=>Ce(ms*.13,44,60),_p=()=>performance.now()/1e3,bc=()=>{Vt.saltP=!0,Wi(8)},vp=(n,t)=>{Nc.style.transform=`translate(${ae.x}px,${ae.y}px)`,I1.style.transform=`translate(calc(-50% + ${xt(t)*n*Su()}px),calc(-50% + ${Z(t)*n*Su()}px))`};Yd.addEventListener("pointerdown",n=>{if(n.preventDefault(),Bu(),Vt.auto=!0,ae.id!==null)return bc();Vt.fre=Vt.vola=0;let t=_p(),e=(t-ae.sol<.28||t-ae.sol<.5&&Ue(g.vs,g.vx)>2)&&Ue(ae.ux,ae.uy)>.3;Object.assign(ae,{id:n.pointerId,x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t,mog:!1,pend:!1});try{Yd.setPointerCapture(n.pointerId)}catch{}g.terra?e?(Vt.x=ae.ux,Vt.y=ae.uy,bc()):ae.pend=!0:bc(),vp(0,0),Nc.classList.add("v")});addEventListener("pointermove",n=>{if(n.pointerId!==ae.id||!ae.mog&&Ue(n.clientX-ae.x0,n.clientY-ae.y0)<9)return;ae.mog=!0;let t=Su(),e=n.clientX-ae.x,i=n.clientY-ae.y,s=Ue(e,i);if(s>t*1.25){let a=(s-t*1.25)/s;ae.x+=e*a,ae.y+=i*a,e=n.clientX-ae.x,i=n.clientY-ae.y}let r=hn(1,Ue(e,i)/t),o=qr(i,e);Vt.x=r<.18?0:xt(o)*r,Vt.y=r<.18?0:-Z(o)*r,ae.ux=Vt.x,ae.uy=Vt.y,vp(r,o)});var yp=n=>{if(n.pointerId!==ae.id)return;let t=_p();ae.id=null,ae.sol=ae.mog||t-ae.t<.4?t:-9,ae.pend&&!ae.mog&&t-ae.t<.3&&n.type==="pointerup"&&bc(),!ae.mog&&t-ae.t>.4&&(ae.ux=ae.uy=0),!ae.mog&&!ae.pend&&t-ae.t<.32?Vt.vola=1:Vt.fre=g.terra?.1:.04,Nc.classList.remove("v")};addEventListener("pointerup",yp);addEventListener("pointercancel",yp);for(let n of["touchmove","gesturestart","dblclick","contextmenu"])document.addEventListener(n,t=>{t.target.closest?.(".pan")||t.preventDefault()},{passive:!1});var Mp=()=>{ae.id===null&&(Vt.auto=!1,Vt.fre=0,Vt.x=(Vr.d?1:0)-(Vr.a?1:0),Vt.y=(Vr.w?1:0)-(Vr.s?1:0))},Sp={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d"};addEventListener("keydown",n=>{let t=Sp[n.code];if(t&&(Vr[t]=1,Mp(),g.mode==="joc"&&n.preventDefault()),!n.repeat){if(g.mode==="titol"&&(n.code==="Enter"||n.code==="Space"))return n.preventDefault(),gp();(n.code==="Space"||n.code==="KeyK")&&g.mode==="joc"&&(Vt.auto=!1,n.preventDefault(),Vt.salt=Vt.saltP=!0),["KeyX","KeyJ","ShiftLeft","ShiftRight"].includes(n.code)&&(Vt.dallaP=!0),(n.code==="Escape"||n.code==="KeyP")&&Uc(g.mode==="joc")}});addEventListener("keyup",n=>{let t=Sp[n.code];t&&(Vr[t]=0,Mp()),(n.code==="Space"||n.code==="KeyK")&&(Vt.salt=!1)});var bu=0,Zd=!1,fc=0,dc=16;function bp(n){if(g.mode!=="pausa"){let t=n;for(;t>0;){let e=hn(t,.011111111111111112);u1(e),t-=e}}else js+=n;a1(),w1(g.mode==="pausa"?0:n)}function Ep(n){Zd||requestAnimationFrame(Ep);let t=(n-bu)/1e3,e=hn(.05,t||.016);bu=n,!Zd&&(bp(e),t<.2&&(dc+=(t*1e3-dc)*.04,fc+=dc>21?e:-fc*e,fc>1.6&&Io>1&&(Io=Et(1,Io-.35),fc=0,dc=16,Pu())))}Pu();Zr();Kt.g.updateMatrixWorld(!0);mp(1,!0);Bo.compile(He,En);bp(.016);document.body.classList.add("llest");requestAnimationFrame(n=>{bu=n,Ep(n)});async function Tp(){if(g.mode==="titol")try{let n=(await(await fetch("versio.json?t="+Date.now(),{cache:"no-store"})).json()).v|0;n>2&&sessionStorage.getItem("riure-v")!==String(n)&&(sessionStorage.setItem("riure-v",n),await fetch(location.pathname,{cache:"reload"}),location.reload())}catch{}}Tp();document.addEventListener("visibilitychange",()=>{document.hidden||Tp()});
