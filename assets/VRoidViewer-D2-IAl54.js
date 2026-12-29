import{b as tn,o as So,e as Eo,w as xo,t as hn,g as nn,v as Ci,B as cr,k as Ct,H as si,j as Mo,T as To,F as lr,D as fr,y as dr,K as Ao,z as ci,f as Ro,q as bo,u as Co,n as Lo}from"./vendor-Cn4i2QXC.js";import{al as Wt,aC as wo,N as Bt,d as xn,h as wt,a as tt,j as Ua,i as Kt,a0 as He,aB as Po,f as ht,w as st,a4 as ur,c as ya,W as pr,d0 as Xt,b as mt,aH as on,H as ln,D as zt,B as It,k as In,a6 as Ut,d1 as Do,cu as Qn,cv as hr,d2 as Io,ab as Gt,ac as er,G as pt,ag as Uo,V as xt,ai as wn,aj as yo,av as Li,g as $t,ao as Ln,ap as Un,am as $n,an as Mn,J as _i,cw as No,a8 as Fo,X as Zn,L as Tt,a9 as gi,Z as Cn,bg as mr,aU as Oo,aV as Bo,ar as Vn,d3 as Go,d4 as Ho,d5 as Vo,d6 as ko,aW as Wo,aX as zo,aY as Xo,aZ as Ko,a_ as Yo,a$ as qo,b0 as $o,b1 as Zo,b2 as jo,b3 as Qo,as as Jo,aF as Na,aG as vi,aI as di,aJ as Xn,aK as Fa,U as Zt,aL as es,aM as ts,K as tr,aN as ns,O as nr,aO as is,aP as rs,aQ as as,aA as os,I as Je,d7 as ss,d8 as cs,d9 as Qt,ct as En,P as ui,Q as ls,a2 as jt,l as Kn,aS as sn,$ as fs,bw as Oa,bv as Ba,bu as Ga,bq as Si,bk as Ha,bl as Va,da as ka,ak as ir,bm as ds,bn as us,bo as ps,bp as hs,aE as Wa,br as ms,bs as _s,bt as gs,bx as wi,by as Pi,bz as Di,bA as Ii,bB as _r,bC as gr,bD as vr,bE as Sr,bF as Er,bG as xr,bH as Mr,bI as Tr,bJ as Ar,bK as Rr,bL as br,bM as Cr,bN as Lr,bO as wr,bP as Pr,bQ as Dr,bR as Ir,bS as Ur,bT as yr,bU as Nr,bV as Fr,bW as Or,bX as Br,bY as Gr,bZ as Hr,b_ as Vr,db as kr,dc as Wr,b$ as zr,c0 as Xr,c1 as Kr,c2 as Yr,bc as vs,bd as Ss,be as Es,bf as xs,bh as Ms,bi as Ts,bj as As,b4 as Rs,b5 as qr,b6 as bs,bb as pi,aq as Cs,b8 as $r,b9 as Zr,ba as jr,cV as za,dd as Ls,de as Lt,ay as Ei,cm as ws,cq as Ps,df as Xa,cU as rr,dg as Yi,a1 as Ka,C as Ya,cX as Ds,dh as qa,E as $a,z as Za,y as ja,x as Qa,v as Ja,u as eo,aT as Qr,aR as to,aw as Ui,ax as yi,cx as Is,cy as Us,di as Jr,dj as ys,ch as jn,ci as yn,M as Sn,dk as Ns,dl as Fs,ad as Os,ae as Bs,af as Gs,T as qi,cR as Hs,cQ as Vs,cP as ks,dm as Ws,dn as $i,dp as no,dq as zs,dr as qn,ds as io,c5 as Yt,r as Xs,o as Ks,p as hi,dt as Ys,au as an,a5 as qs,cj as ro,cY as $s,du as Zs,cW as js,cc as Qs,aa as Ni,ca as Js,c4 as ao,dv as ec,dw as tc,dx as nc,dy as ic,dz as rc,dA as ac,dB as Pn,cf as oo,dC as oc,dD as sc,dE as cc,dF as lc,dG as so,cr as fc,dH as ea,dI as ta,dJ as na,dK as dc,dL as co,cl as uc,e as pc,s as hc,dM as mc}from"./three.core-DfasspJs.js";import{_ as _c,p as gc}from"./index-Ca64CvOQ.js";import{f as vc,g as Sc,R as Ec,F as xc,h as Mc,i as Tc,j as Ac}from"./lucide-B-_Bdbnx.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lo(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Rc(e){const n=new WeakMap;function t(c,l){const d=c.array,v=c.usage,g=d.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,d,v),c.onUploadCallback();let _;if(d instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=e.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=e.SHORT;else if(d instanceof Uint32Array)_=e.UNSIGNED_INT;else if(d instanceof Int32Array)_=e.INT;else if(d instanceof Int8Array)_=e.BYTE;else if(d instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,l,d){const v=l.array,g=l.updateRanges;if(e.bindBuffer(d,c),g.length===0)e.bufferSubData(d,0,v);else{g.sort((_,T)=>_.start-T.start);let p=0;for(let _=1;_<g.length;_++){const T=g[p],y=g[_];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++p,g[p]=y)}g.length=p+1;for(let _=0,T=g.length;_<T;_++){const y=g[_];e.bufferSubData(d,y.start*v.BYTES_PER_ELEMENT,v,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=n.get(c);l&&(e.deleteBuffer(l.buffer),n.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const v=n.get(c);(!v||v.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=n.get(c);if(d===void 0)n.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:a,remove:r,update:o}}var bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cc=`#ifdef USE_ALPHAHASH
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
#endif`,Lc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ic=`#ifdef USE_AOMAP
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
#endif`,Uc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yc=`#ifdef USE_BATCHING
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
#endif`,Nc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gc=`#ifdef USE_IRIDESCENCE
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
#endif`,Hc=`#ifdef USE_BUMPMAP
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
#endif`,Vc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$c=`#define PI 3.141592653589793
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
} // validated`,Zc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jc=`vec3 transformedNormal = objectNormal;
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
#endif`,Qc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,el=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nl="gl_FragColor = linearToOutputTexel( gl_FragColor );",il=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rl=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,al=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ol=`#ifdef USE_ENVMAP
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
#endif`,sl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cl=`#ifdef USE_ENVMAP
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
#endif`,ll=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ul=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pl=`#ifdef USE_GRADIENTMAP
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
}`,hl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ml=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_l=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gl=`uniform bool receiveShadow;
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
#endif`,vl=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Sl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,El=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Al=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rl=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,bl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Cl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ll=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Il=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ul=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nl=`#if defined( USE_POINTS_UV )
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
#endif`,Fl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ol=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vl=`#ifdef USE_MORPHTARGETS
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
#endif`,kl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ql=`#ifdef USE_NORMALMAP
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
#endif`,$l=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ql=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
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
}`,uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ef=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cf=`uniform sampler2D t2D;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,yf=`#define DISTANCE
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
}`,Nf=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Vf=`uniform vec3 diffuse;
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
}`,kf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,zf=`#define MATCAP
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
}`,Xf=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,Yf=`#define NORMAL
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
}`,qf=`#define PHONG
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
}`,$f=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Zf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
}`,Qf=`#define TOON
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
}`,Jf=`#define TOON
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
}`,ed=`uniform float size;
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
}`,td=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,id=`uniform vec3 color;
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
}`,rd=`uniform float rotation;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:bc,alphahash_pars_fragment:Cc,alphamap_fragment:Lc,alphamap_pars_fragment:wc,alphatest_fragment:Pc,alphatest_pars_fragment:Dc,aomap_fragment:Ic,aomap_pars_fragment:Uc,batching_pars_vertex:yc,batching_vertex:Nc,begin_vertex:Fc,beginnormal_vertex:Oc,bsdfs:Bc,iridescence_fragment:Gc,bumpmap_pars_fragment:Hc,clipping_planes_fragment:Vc,clipping_planes_pars_fragment:kc,clipping_planes_pars_vertex:Wc,clipping_planes_vertex:zc,color_fragment:Xc,color_pars_fragment:Kc,color_pars_vertex:Yc,color_vertex:qc,common:$c,cube_uv_reflection_fragment:Zc,defaultnormal_vertex:jc,displacementmap_pars_vertex:Qc,displacementmap_vertex:Jc,emissivemap_fragment:el,emissivemap_pars_fragment:tl,colorspace_fragment:nl,colorspace_pars_fragment:il,envmap_fragment:rl,envmap_common_pars_fragment:al,envmap_pars_fragment:ol,envmap_pars_vertex:sl,envmap_physical_pars_fragment:vl,envmap_vertex:cl,fog_vertex:ll,fog_pars_vertex:fl,fog_fragment:dl,fog_pars_fragment:ul,gradientmap_pars_fragment:pl,lightmap_pars_fragment:hl,lights_lambert_fragment:ml,lights_lambert_pars_fragment:_l,lights_pars_begin:gl,lights_toon_fragment:Sl,lights_toon_pars_fragment:El,lights_phong_fragment:xl,lights_phong_pars_fragment:Ml,lights_physical_fragment:Tl,lights_physical_pars_fragment:Al,lights_fragment_begin:Rl,lights_fragment_maps:bl,lights_fragment_end:Cl,logdepthbuf_fragment:Ll,logdepthbuf_pars_fragment:wl,logdepthbuf_pars_vertex:Pl,logdepthbuf_vertex:Dl,map_fragment:Il,map_pars_fragment:Ul,map_particle_fragment:yl,map_particle_pars_fragment:Nl,metalnessmap_fragment:Fl,metalnessmap_pars_fragment:Ol,morphinstance_vertex:Bl,morphcolor_vertex:Gl,morphnormal_vertex:Hl,morphtarget_pars_vertex:Vl,morphtarget_vertex:kl,normal_fragment_begin:Wl,normal_fragment_maps:zl,normal_pars_fragment:Xl,normal_pars_vertex:Kl,normal_vertex:Yl,normalmap_pars_fragment:ql,clearcoat_normal_fragment_begin:$l,clearcoat_normal_fragment_maps:Zl,clearcoat_pars_fragment:jl,iridescence_pars_fragment:Ql,opaque_fragment:Jl,packing:ef,premultiplied_alpha_fragment:tf,project_vertex:nf,dithering_fragment:rf,dithering_pars_fragment:af,roughnessmap_fragment:of,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:lf,shadowmap_vertex:ff,shadowmask_pars_fragment:df,skinbase_vertex:uf,skinning_pars_vertex:pf,skinning_vertex:hf,skinnormal_vertex:mf,specularmap_fragment:_f,specularmap_pars_fragment:gf,tonemapping_fragment:vf,tonemapping_pars_fragment:Sf,transmission_fragment:Ef,transmission_pars_fragment:xf,uv_pars_fragment:Mf,uv_pars_vertex:Tf,uv_vertex:Af,worldpos_vertex:Rf,background_vert:bf,background_frag:Cf,backgroundCube_vert:Lf,backgroundCube_frag:wf,cube_vert:Pf,cube_frag:Df,depth_vert:If,depth_frag:Uf,distance_vert:yf,distance_frag:Nf,equirect_vert:Ff,equirect_frag:Of,linedashed_vert:Bf,linedashed_frag:Gf,meshbasic_vert:Hf,meshbasic_frag:Vf,meshlambert_vert:kf,meshlambert_frag:Wf,meshmatcap_vert:zf,meshmatcap_frag:Xf,meshnormal_vert:Kf,meshnormal_frag:Yf,meshphong_vert:qf,meshphong_frag:$f,meshphysical_vert:Zf,meshphysical_frag:jf,meshtoon_vert:Qf,meshtoon_frag:Jf,points_vert:ed,points_frag:td,shadow_vert:nd,shadow_frag:id,sprite_vert:rd,sprite_frag:ad},me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},kt={basic:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Lt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Lt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new tt(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Lt([me.points,me.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Lt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Lt([me.common,me.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Lt([me.sprite,me.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Lt([me.common,me.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Lt([me.lights,me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};kt.physical={uniforms:Lt([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const li={r:0,b:0,g:0},mn=new Ka,od=new Kt;function sd(e,n,t,i,a,r){const o=new tt(0);let c=a===!0?0:1,l,d,v=null,g=0,p=null;function _(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){const R=A.backgroundBlurriness>0;C=n.get(C,R)}return C}function T(A){let C=!1;const R=_(A);R===null?u(o,c):R&&R.isColor&&(u(R,1),C=!0);const F=e.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(A,C){const R=_(C);R&&(R.isCubeTexture||R.mapping===Ei)?(d===void 0&&(d=new Gt(new rr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Yi(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,I,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),mn.copy(C.backgroundRotation),mn.x*=-1,mn.y*=-1,mn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(od.makeRotationFromEuler(mn)),d.material.toneMapped=mt.getTransfer(R.colorSpace)!==pt,(v!==R||g!==R.version||p!==e.toneMapping)&&(d.material.needsUpdate=!0,v=R,g=R.version,p=e.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Gt(new ir(2,2),new Qt({name:"BackgroundMaterial",uniforms:Yi(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=mt.getTransfer(R.colorSpace)!==pt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||g!==R.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,v=R,g=R.version,p=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function u(A,C){A.getRGB(li,Xa(e)),t.buffers.color.setClear(li.r,li.g,li.b,C,r)}function f(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,C=1){o.set(A),c=C,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,u(o,c)},render:T,addToRenderList:y,dispose:f}}function cd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function c(D,Y,Z,q,J){let k=!1;const V=g(D,q,Z,Y);r!==V&&(r=V,d(r.object)),k=_(D,q,Z,J),k&&T(D,q,Z,J),J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,R(D,Y,Z,q),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function l(){return e.createVertexArray()}function d(D){return e.bindVertexArray(D)}function v(D){return e.deleteVertexArray(D)}function g(D,Y,Z,q){const J=q.wireframe===!0;let k=i[Y.id];k===void 0&&(k={},i[Y.id]=k);const V=D.isInstancedMesh===!0?D.id:0;let se=k[V];se===void 0&&(se={},k[V]=se);let de=se[Z.id];de===void 0&&(de={},se[Z.id]=de);let Pe=de[J];return Pe===void 0&&(Pe=p(l()),de[J]=Pe),Pe}function p(D){const Y=[],Z=[],q=[];for(let J=0;J<t;J++)Y[J]=0,Z[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Z,attributeDivisors:q,object:D,attributes:{},index:null}}function _(D,Y,Z,q){const J=r.attributes,k=Y.attributes;let V=0;const se=Z.getAttributes();for(const de in se)if(se[de].location>=0){const De=J[de];let Me=k[de];if(Me===void 0&&(de==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),de==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),De===void 0||De.attribute!==Me||Me&&De.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function T(D,Y,Z,q){const J={},k=Y.attributes;let V=0;const se=Z.getAttributes();for(const de in se)if(se[de].location>=0){let De=k[de];De===void 0&&(de==="instanceMatrix"&&D.instanceMatrix&&(De=D.instanceMatrix),de==="instanceColor"&&D.instanceColor&&(De=D.instanceColor));const Me={};Me.attribute=De,De&&De.data&&(Me.data=De.data),J[de]=Me,V++}r.attributes=J,r.attributesNum=V,r.index=q}function y(){const D=r.newAttributes;for(let Y=0,Z=D.length;Y<Z;Y++)D[Y]=0}function u(D){f(D,0)}function f(D,Y){const Z=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;Z[D]=1,q[D]===0&&(e.enableVertexAttribArray(D),q[D]=1),J[D]!==Y&&(e.vertexAttribDivisor(D,Y),J[D]=Y)}function A(){const D=r.newAttributes,Y=r.enabledAttributes;for(let Z=0,q=Y.length;Z<q;Z++)Y[Z]!==D[Z]&&(e.disableVertexAttribArray(Z),Y[Z]=0)}function C(D,Y,Z,q,J,k,V){V===!0?e.vertexAttribIPointer(D,Y,Z,J,k):e.vertexAttribPointer(D,Y,Z,q,J,k)}function R(D,Y,Z,q){y();const J=q.attributes,k=Z.getAttributes(),V=Y.defaultAttributeValues;for(const se in k){const de=k[se];if(de.location>=0){let Pe=J[se];if(Pe===void 0&&(se==="instanceMatrix"&&D.instanceMatrix&&(Pe=D.instanceMatrix),se==="instanceColor"&&D.instanceColor&&(Pe=D.instanceColor)),Pe!==void 0){const De=Pe.normalized,Me=Pe.itemSize,Ve=n.get(Pe);if(Ve===void 0)continue;const ct=Ve.buffer,rt=Ve.type,j=Ve.bytesPerElement,ae=rt===e.INT||rt===e.UNSIGNED_INT||Pe.gpuType===Wa;if(Pe.isInterleavedBufferAttribute){const ce=Pe.data,Be=ce.stride,Le=Pe.offset;if(ce.isInstancedInterleavedBuffer){for(let ye=0;ye<de.locationSize;ye++)f(de.location+ye,ce.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ye=0;ye<de.locationSize;ye++)u(de.location+ye);e.bindBuffer(e.ARRAY_BUFFER,ct);for(let ye=0;ye<de.locationSize;ye++)C(de.location+ye,Me/de.locationSize,rt,De,Be*j,(Le+Me/de.locationSize*ye)*j,ae)}else{if(Pe.isInstancedBufferAttribute){for(let ce=0;ce<de.locationSize;ce++)f(de.location+ce,Pe.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let ce=0;ce<de.locationSize;ce++)u(de.location+ce);e.bindBuffer(e.ARRAY_BUFFER,ct);for(let ce=0;ce<de.locationSize;ce++)C(de.location+ce,Me/de.locationSize,rt,De,Me*j,Me/de.locationSize*ce*j,ae)}}else if(V!==void 0){const De=V[se];if(De!==void 0)switch(De.length){case 2:e.vertexAttrib2fv(de.location,De);break;case 3:e.vertexAttrib3fv(de.location,De);break;case 4:e.vertexAttrib4fv(de.location,De);break;default:e.vertexAttrib1fv(de.location,De)}}}}A()}function F(){E();for(const D in i){const Y=i[D];for(const Z in Y){const q=Y[Z];for(const J in q){const k=q[J];for(const V in k)v(k[V].object),delete k[V];delete q[J]}}delete i[D]}}function I(D){if(i[D.id]===void 0)return;const Y=i[D.id];for(const Z in Y){const q=Y[Z];for(const J in q){const k=q[J];for(const V in k)v(k[V].object),delete k[V];delete q[J]}}delete i[D.id]}function G(D){for(const Y in i){const Z=i[Y];for(const q in Z){const J=Z[q];if(J[D.id]===void 0)continue;const k=J[D.id];for(const V in k)v(k[V].object),delete k[V];delete J[D.id]}}}function m(D){for(const Y in i){const Z=i[Y],q=D.isInstancedMesh===!0?D.id:0,J=Z[q];if(J!==void 0){for(const k in J){const V=J[k];for(const se in V)v(V[se].object),delete V[se];delete J[k]}delete Z[q],Object.keys(Z).length===0&&delete i[Y]}}}function E(){Q(),o=!0,r!==a&&(r=a,d(r.object))}function Q(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:E,resetDefaultState:Q,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfObject:m,releaseStatesOfProgram:G,initAttributes:y,enableAttribute:u,disableUnusedAttributes:A}}function ld(e,n,t){let i;function a(d){i=d}function r(d,v){e.drawArrays(i,d,v),t.update(v,i,1)}function o(d,v,g){g!==0&&(e.drawArraysInstanced(i,d,v,g),t.update(v,i,g))}function c(d,v,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,v,0,g);let _=0;for(let T=0;T<g;T++)_+=v[T];t.update(_,i,1)}function l(d,v,g,p){if(g===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let T=0;T<d.length;T++)o(d[T],v[T],p[T]);else{_.multiDrawArraysInstancedWEBGL(i,d,0,v,0,p,0,g);let T=0;for(let y=0;y<g;y++)T+=v[y]*p[y];t.update(T,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function fd(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const G=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(G){return!(G!==$t&&i.convert(G)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(G){const m=G===ln&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(G!==Wt&&i.convert(G)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==sn&&!m)}function l(G){if(G==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const v=l(d);v!==d&&(st("WebGLRenderer:",d,"not supported, using",v,"instead."),d=v);const g=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:T,maxTextureSize:y,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:R,maxSamples:F,samples:I}}function dd(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new os,c=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){const _=g.length!==0||p||i!==0||a;return a=p,i=g.length,_},this.beginShadows=function(){r=!0,v(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=v(g,p,0)},this.setState=function(g,p,_){const T=g.clippingPlanes,y=g.clipIntersection,u=g.clipShadows,f=e.get(g);if(!a||T===null||T.length===0||r&&!u)r?v(null):d();else{const A=r?0:i,C=A*4;let R=f.clippingState||null;l.value=R,R=v(T,p,C,_);for(let F=0;F!==C;++F)R[F]=t[F];f.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(g,p,_,T){const y=g!==null?g.length:0;let u=null;if(y!==0){if(u=l.value,T!==!0||u===null){const f=_+y*4,A=p.matrixWorldInverse;c.getNormalMatrix(A),(u===null||u.length<f)&&(u=new Float32Array(f));for(let C=0,R=_;C!==y;++C,R+=4)o.copy(g[C]).applyMatrix4(A,c),o.normal.toArray(u,R),u[R+3]=o.constant}l.value=u,l.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,u}}const cn=4,ia=[.125,.215,.35,.446,.526,.582],vn=20,ud=256,kn=new er,ra=new tt;let Fi=null,Oi=0,Bi=0,Gi=!1;const pd=new He;class aa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=pd}=r;Fi=this._renderer.getRenderTarget(),Oi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),Gi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,i,a,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ca(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Fi,Oi,Bi),this._renderer.xr.enabled=Gi,n.scissorTest=!1,An(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===jn||n.mapping===yn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Fi=this._renderer.getRenderTarget(),Oi=this._renderer.getActiveCubeFace(),Bi=this._renderer.getActiveMipmapLevel(),Gi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:ln,format:$t,colorSpace:Ut,depthBuffer:!1},a=oa(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oa(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=hd(r)),this._blurMaterial=_d(r,n,t),this._ggxMaterial=md(r,n,t)}return a}_compileMaterial(n){const t=new Gt(new Qn,n);this._renderer.compile(t,kn)}_sceneToCubeUV(n,t,i,a,r){const l=new wn(90,1,t,i),d=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,_=g.toneMapping;g.getClearColor(ra),g.toneMapping=Bt,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new rr,new Sn({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,u=y.material;let f=!1;const A=n.background;A?A.isColor&&(u.color.copy(A),n.background=null,f=!0):(u.color.copy(ra),f=!0);for(let C=0;C<6;C++){const R=C%3;R===0?(l.up.set(0,d[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+v[C],r.y,r.z)):R===1?(l.up.set(0,0,d[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+v[C],r.z)):(l.up.set(0,d[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+v[C]));const F=this._cubeSize;An(a,R*F,C>2?F:0,F,F),g.setRenderTarget(a),f&&g.render(y,l),g.render(n,l)}g.toneMapping=_,g.autoClear=p,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===jn||n.mapping===yn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ca()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sa());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const l=this._cubeSize;An(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,kn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,d=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),g=Math.sqrt(d*d-v*v),p=0+d*1.25,_=g*p,{_lodMax:T}=this,y=this._sizeLods[i],u=3*y*(i>T-cn?i-T+cn:0),f=4*(this._cubeSize-y);l.envMap.value=n.texture,l.roughness.value=_,l.mipInt.value=T-t,An(r,u,f,3*y,2*y),a.setRenderTarget(r),a.render(c,kn),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=T-i,An(n,u,f,3*y,2*y),a.setRenderTarget(n),a.render(c,kn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const l=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ht("blur direction must be either latitudinal or longitudinal!");const v=3,g=this._lodMeshes[a];g.material=d;const p=d.uniforms,_=this._sizeLods[i]-1,T=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*vn-1),y=r/T,u=isFinite(r)?1+Math.floor(v*y):vn;u>vn&&st(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${vn}`);const f=[];let A=0;for(let G=0;G<vn;++G){const m=G/y,E=Math.exp(-m*m/2);f.push(E),G===0?A+=E:G<u&&(A+=2*E)}for(let G=0;G<f.length;G++)f[G]=f[G]/A;p.envMap.value=n.texture,p.samples.value=u,p.weights.value=f,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:C}=this;p.dTheta.value=T,p.mipInt.value=C-i;const R=this._sizeLods[a],F=3*R*(a>C-cn?a-C+cn:0),I=4*(this._cubeSize-R);An(t,F,I,3*R,2*R),l.setRenderTarget(t),l.render(g,kn)}}function hd(e){const n=[],t=[],i=[];let a=e;const r=e-cn+1+ia.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let l=1/c;o>e-cn?l=ia[o-e+cn-1]:o===0&&(l=0),t.push(l);const d=1/(c-2),v=-d,g=1+d,p=[v,v,g,v,g,g,v,v,g,g,v,g],_=6,T=6,y=3,u=2,f=1,A=new Float32Array(y*T*_),C=new Float32Array(u*T*_),R=new Float32Array(f*T*_);for(let I=0;I<_;I++){const G=I%3*2/3-1,m=I>2?0:-1,E=[G,m,0,G+2/3,m,0,G+2/3,m+1,0,G,m,0,G+2/3,m+1,0,G,m+1,0];A.set(E,y*T*I),C.set(p,u*T*I);const Q=[I,I,I,I,I,I];R.set(Q,f*T*I)}const F=new Qn;F.setAttribute("position",new En(A,y)),F.setAttribute("uv",new En(C,u)),F.setAttribute("faceIndex",new En(R,f)),i.push(new Gt(F,null)),a>cn&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function oa(e,n,t){const i=new Xt(e,n,t);return i.texture.mapping=Ei,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function An(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function md(e,n,t){return new Qt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ud,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xi(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function _d(e,n,t){const i=new Float32Array(vn),a=new He(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:xi(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function sa(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xi(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function ca(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function xi(){return`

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
	`}class fo extends Xt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Ya(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new rr(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:jt});r.uniforms.tEquirect.value=t;const o=new Gt(a,r),c=t.minFilter;return t.minFilter===on&&(t.minFilter=Tt),new Ds(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function gd(e){let n=new WeakMap,t=new WeakMap,i=null;function a(p,_=!1){return p==null?null:_?o(p):r(p)}function r(p){if(p&&p.isTexture){const _=p.mapping;if(_===Ui||_===yi)if(n.has(p)){const T=n.get(p).texture;return c(T,p.mapping)}else{const T=p.image;if(T&&T.height>0){const y=new fo(T.height);return y.fromEquirectangularTexture(e,p),n.set(p,y),p.addEventListener("dispose",d),c(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const _=p.mapping,T=_===Ui||_===yi,y=_===jn||_===yn;if(T||y){let u=t.get(p);const f=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new aa(e)),u=T?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{const A=p.image;return T&&A&&A.height>0||y&&A&&l(A)?(i===null&&(i=new aa(e)),u=T?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",v),u.texture):null}}}return p}function c(p,_){return _===Ui?p.mapping=jn:_===yi&&(p.mapping=yn),p}function l(p){let _=0;const T=6;for(let y=0;y<T;y++)p[y]!==void 0&&_++;return _===T}function d(p){const _=p.target;_.removeEventListener("dispose",d);const T=n.get(_);T!==void 0&&(n.delete(_),T.dispose())}function v(p){const _=p.target;_.removeEventListener("dispose",v);const T=t.get(_);T!==void 0&&(t.delete(_),T.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function vd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&ya("WebGLRenderer: "+i+" extension not supported."),a}}}function Sd(e,n,t,i){const a={},r=new WeakMap;function o(g){const p=g.target;p.index!==null&&n.remove(p.index);for(const T in p.attributes)n.remove(p.attributes[T]);p.removeEventListener("dispose",o),delete a[p.id];const _=r.get(p);_&&(n.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(g,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function l(g){const p=g.attributes;for(const _ in p)n.update(p[_],e.ARRAY_BUFFER)}function d(g){const p=[],_=g.index,T=g.attributes.position;let y=0;if(T===void 0)return;if(_!==null){const A=_.array;y=_.version;for(let C=0,R=A.length;C<R;C+=3){const F=A[C+0],I=A[C+1],G=A[C+2];p.push(F,I,I,G,G,F)}}else{const A=T.array;y=T.version;for(let C=0,R=A.length/3-1;C<R;C+=3){const F=C+0,I=C+1,G=C+2;p.push(F,I,I,G,G,F)}}const u=new(T.count>=65535?Is:Us)(p,1);u.version=y;const f=r.get(g);f&&n.remove(f),r.set(g,u)}function v(g){const p=r.get(g);if(p){const _=g.index;_!==null&&p.version<_.version&&d(g)}else d(g);return r.get(g)}return{get:c,update:l,getWireframeAttribute:v}}function Ed(e,n,t){let i;function a(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function l(p,_){e.drawElements(i,_,r,p*o),t.update(_,i,1)}function d(p,_,T){T!==0&&(e.drawElementsInstanced(i,_,r,p*o,T),t.update(_,i,T))}function v(p,_,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,p,0,T);let u=0;for(let f=0;f<T;f++)u+=_[f];t.update(u,i,1)}function g(p,_,T,y){if(T===0)return;const u=n.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<p.length;f++)d(p[f]/o,_[f],y[f]);else{u.multiDrawElementsInstancedWEBGL(i,_,0,r,p,0,y,0,T);let f=0;for(let A=0;A<T;A++)f+=_[A]*y[A];t.update(f,i,1)}}this.setMode=a,this.setIndex=c,this.render=l,this.renderInstances=d,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function xd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Md(e,n,t){const i=new WeakMap,a=new wt;function r(o,c,l){const d=o.morphTargetInfluences,v=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=v!==void 0?v.length:0;let p=i.get(c);if(p===void 0||p.count!==g){let E=function(){G.dispose(),i.delete(c),c.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();const _=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,u=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let C=0;_===!0&&(C=1),T===!0&&(C=2),y===!0&&(C=3);let R=c.attributes.position.count*C,F=1;R>n.maxTextureSize&&(F=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const I=new Float32Array(R*F*4*g),G=new za(I,R,F,g);G.type=sn,G.needsUpdate=!0;const m=C*4;for(let Q=0;Q<g;Q++){const D=u[Q],Y=f[Q],Z=A[Q],q=R*F*4*Q;for(let J=0;J<D.count;J++){const k=J*m;_===!0&&(a.fromBufferAttribute(D,J),I[q+k+0]=a.x,I[q+k+1]=a.y,I[q+k+2]=a.z,I[q+k+3]=0),T===!0&&(a.fromBufferAttribute(Y,J),I[q+k+4]=a.x,I[q+k+5]=a.y,I[q+k+6]=a.z,I[q+k+7]=0),y===!0&&(a.fromBufferAttribute(Z,J),I[q+k+8]=a.x,I[q+k+9]=a.y,I[q+k+10]=a.z,I[q+k+11]=Z.itemSize===4?a.w:1)}}p={count:g,texture:G,size:new xt(R,F)},i.set(c,p),c.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let y=0;y<d.length;y++)_+=d[y];const T=c.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",T),l.getUniforms().setValue(e,"morphTargetInfluences",d)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function Td(e,n,t,i,a){let r=new WeakMap;function o(d){const v=a.render.frame,g=d.geometry,p=n.get(d,g);if(r.get(p)!==v&&(n.update(p),r.set(p,v)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),r.get(d)!==v&&(t.update(d.instanceMatrix,e.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,e.ARRAY_BUFFER),r.set(d,v))),d.isSkinnedMesh){const _=d.skeleton;r.get(_)!==v&&(_.update(),r.set(_,v))}return p}function c(){r=new WeakMap}function l(d){const v=d.target;v.removeEventListener("dispose",l),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:o,dispose:c}}const Ad={[eo]:"LINEAR_TONE_MAPPING",[Ja]:"REINHARD_TONE_MAPPING",[Qa]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[qa]:"CUSTOM_TONE_MAPPING"};function Rd(e,n,t,i,a){const r=new Xt(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new Xt(n,t,{type:ln,depthBuffer:!1,stencilBuffer:!1}),c=new Qn;c.setAttribute("position",new hr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new hr([0,2,0,0,2,0],2));const l=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Gt(c,l),v=new er(-1,1,1,-1,0,1);let g=null,p=null,_=!1,T,y=null,u=[],f=!1;this.setSize=function(A,C){r.setSize(A,C),o.setSize(A,C);for(let R=0;R<u.length;R++){const F=u[R];F.setSize&&F.setSize(A,C)}},this.setEffects=function(A){u=A,f=u.length>0&&u[0].isRenderPass===!0;const C=r.width,R=r.height;for(let F=0;F<u.length;F++){const I=u[F];I.setSize&&I.setSize(C,R)}},this.begin=function(A,C){if(_||A.toneMapping===Bt&&u.length===0)return!1;if(y=C,C!==null){const R=C.width,F=C.height;(r.width!==R||r.height!==F)&&this.setSize(R,F)}return f===!1&&A.setRenderTarget(r),T=A.toneMapping,A.toneMapping=Bt,!0},this.hasRenderPass=function(){return f},this.end=function(A,C){A.toneMapping=T,_=!0;let R=r,F=o;for(let I=0;I<u.length;I++){const G=u[I];if(G.enabled!==!1&&(G.render(A,F,R,C),G.needsSwap!==!1)){const m=R;R=F,F=m}}if(g!==A.outputColorSpace||p!==A.toneMapping){g=A.outputColorSpace,p=A.toneMapping,l.defines={},mt.getTransfer(g)===pt&&(l.defines.SRGB_TRANSFER="");const I=Ad[p];I&&(l.defines[I]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(y),A.render(d,v),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o.dispose(),c.dispose(),l.dispose()}}const uo=new qi,Zi=new _i(1,1),po=new za,ho=new Ns,mo=new Ya,la=[],fa=[],da=new Float32Array(16),ua=new Float32Array(9),pa=new Float32Array(4);function Nn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=la[a];if(r===void 0&&(r=new Float32Array(a),la[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function St(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Et(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Mi(e,n){let t=fa[n];t===void 0&&(t=new Int32Array(n),fa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function bd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2fv(this.addr,n),Et(t,n)}}function Ld(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(St(t,n))return;e.uniform3fv(this.addr,n),Et(t,n)}}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4fv(this.addr,n),Et(t,n)}}function Pd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Et(t,n)}else{if(St(t,i))return;pa.set(i),e.uniformMatrix2fv(this.addr,!1,pa),Et(t,i)}}function Dd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Et(t,n)}else{if(St(t,i))return;ua.set(i),e.uniformMatrix3fv(this.addr,!1,ua),Et(t,i)}}function Id(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Et(t,n)}else{if(St(t,i))return;da.set(i),e.uniformMatrix4fv(this.addr,!1,da),Et(t,i)}}function Ud(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function yd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2iv(this.addr,n),Et(t,n)}}function Nd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3iv(this.addr,n),Et(t,n)}}function Fd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4iv(this.addr,n),Et(t,n)}}function Od(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2uiv(this.addr,n),Et(t,n)}}function Gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3uiv(this.addr,n),Et(t,n)}}function Hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4uiv(this.addr,n),Et(t,n)}}function Vd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Zi.compareFunction=t.isReversedDepthBuffer()?tr:nr,r=Zi):r=uo,t.setTexture2D(n||r,a)}function kd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||ho,a)}function Wd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||mo,a)}function zd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||po,a)}function Xd(e){switch(e){case 5126:return bd;case 35664:return Cd;case 35665:return Ld;case 35666:return wd;case 35674:return Pd;case 35675:return Dd;case 35676:return Id;case 5124:case 35670:return Ud;case 35667:case 35671:return yd;case 35668:case 35672:return Nd;case 35669:case 35673:return Fd;case 5125:return Od;case 36294:return Bd;case 36295:return Gd;case 36296:return Hd;case 35678:case 36198:case 36298:case 36306:case 35682:return Vd;case 35679:case 36299:case 36307:return kd;case 35680:case 36300:case 36308:case 36293:return Wd;case 36289:case 36303:case 36311:case 36292:return zd}}function Kd(e,n){e.uniform1fv(this.addr,n)}function Yd(e,n){const t=Nn(n,this.size,2);e.uniform2fv(this.addr,t)}function qd(e,n){const t=Nn(n,this.size,3);e.uniform3fv(this.addr,t)}function $d(e,n){const t=Nn(n,this.size,4);e.uniform4fv(this.addr,t)}function Zd(e,n){const t=Nn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function jd(e,n){const t=Nn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Qd(e,n){const t=Nn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Jd(e,n){e.uniform1iv(this.addr,n)}function eu(e,n){e.uniform2iv(this.addr,n)}function tu(e,n){e.uniform3iv(this.addr,n)}function nu(e,n){e.uniform4iv(this.addr,n)}function iu(e,n){e.uniform1uiv(this.addr,n)}function ru(e,n){e.uniform2uiv(this.addr,n)}function au(e,n){e.uniform3uiv(this.addr,n)}function ou(e,n){e.uniform4uiv(this.addr,n)}function su(e,n,t){const i=this.cache,a=n.length,r=Mi(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Zi:o=uo;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function cu(e,n,t){const i=this.cache,a=n.length,r=Mi(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||ho,r[o])}function lu(e,n,t){const i=this.cache,a=n.length,r=Mi(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||mo,r[o])}function fu(e,n,t){const i=this.cache,a=n.length,r=Mi(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||po,r[o])}function du(e){switch(e){case 5126:return Kd;case 35664:return Yd;case 35665:return qd;case 35666:return $d;case 35674:return Zd;case 35675:return jd;case 35676:return Qd;case 5124:case 35670:return Jd;case 35667:case 35671:return eu;case 35668:case 35672:return tu;case 35669:case 35673:return nu;case 5125:return iu;case 36294:return ru;case 36295:return au;case 36296:return ou;case 35678:case 36198:case 36298:case 36306:case 35682:return su;case 35679:case 36299:case 36307:return cu;case 35680:case 36300:case 36308:case 36293:return lu;case 36289:case 36303:case 36311:case 36292:return fu}}class uu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xd(t.type)}}class pu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=du(t.type)}}class hu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const Hi=/(\w+)(\])?(\[|\.)?/g;function ha(e,n){e.seq.push(n),e.map[n.id]=n}function mu(e,n,t){const i=e.name,a=i.length;for(Hi.lastIndex=0;;){const r=Hi.exec(i),o=Hi.lastIndex;let c=r[1];const l=r[2]==="]",d=r[3];if(l&&(c=c|0),d===void 0||d==="["&&o+2===a){ha(t,d===void 0?new uu(c,e,n):new pu(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new hu(c),ha(t,g)),t=g}}}class mi{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),l=n.getUniformLocation(t,c.name);mu(c,l,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(n,l.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function ma(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const _u=37297;let gu=0;function vu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const _a=new Je;function Su(e){mt._getMatrix(_a,mt.workingColorSpace,e);const n=`mat3( ${_a.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(e)){case to:return[n,"LinearTransferOETF"];case pt:return[n,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ga(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vu(e.getShaderSource(n),c)}else return r}function Eu(e,n){const t=Su(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const xu={[eo]:"Linear",[Ja]:"Reinhard",[Qa]:"Cineon",[ja]:"ACESFilmic",[Za]:"AgX",[$a]:"Neutral",[qa]:"Custom"};function Mu(e,n){const t=xu[n];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fi=new He;function Tu(){mt.getLuminanceCoefficients(fi);const e=fi.x.toFixed(4),n=fi.y.toFixed(4),t=fi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Au(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function Ru(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function bu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function Yn(e){return e!==""}function va(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Sa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ji(e){return e.replace(Cu,wu)}const Lu=new Map;function wu(e,n){let t=ze[n];if(t===void 0){const i=Lu.get(n);if(i!==void 0)t=ze[i],st('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ji(t)}const Pu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ea(e){return e.replace(Pu,Du)}function Du(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function xa(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Iu={[ui]:"SHADOWMAP_TYPE_PCF",[Kn]:"SHADOWMAP_TYPE_VSM"};function Uu(e){return Iu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yu={[jn]:"ENVMAP_TYPE_CUBE",[yn]:"ENVMAP_TYPE_CUBE",[Ei]:"ENVMAP_TYPE_CUBE_UV"};function Nu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":yu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Fu={[yn]:"ENVMAP_MODE_REFRACTION"};function Ou(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Fu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bu={[Gs]:"ENVMAP_BLENDING_MULTIPLY",[Bs]:"ENVMAP_BLENDING_MIX",[Os]:"ENVMAP_BLENDING_ADD"};function Gu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Bu[e.combine]||"ENVMAP_BLENDING_NONE"}function Hu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=Uu(t),d=Nu(t),v=Ou(t),g=Gu(t),p=Hu(t),_=Au(t),T=Ru(r),y=a.createProgram();let u,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Yn).join(`
`),u.length>0&&(u+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Yn).join(`
`),f.length>0&&(f+=`
`)):(u=[xa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),f=[xa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+v:"",t.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?ze.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Mu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Eu("linearToOutputTexel",t.outputColorSpace),Tu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yn).join(`
`)),o=ji(o),o=va(o,t),o=Sa(o,t),c=ji(c),c=va(c,t),c=Sa(c,t),o=Ea(o),c=Ea(c),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,u=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,f=["#define varying in",t.glslVersion===Jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const C=A+u+o,R=A+f+c,F=ma(a,a.VERTEX_SHADER,C),I=ma(a,a.FRAGMENT_SHADER,R);a.attachShader(y,F),a.attachShader(y,I),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function G(D){if(e.debug.checkShaderErrors){const Y=a.getProgramInfoLog(y)||"",Z=a.getShaderInfoLog(F)||"",q=a.getShaderInfoLog(I)||"",J=Y.trim(),k=Z.trim(),V=q.trim();let se=!0,de=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(se=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,F,I);else{const Pe=ga(a,F,"vertex"),De=ga(a,I,"fragment");ht("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+Pe+`
`+De)}else J!==""?st("WebGLProgram: Program Info Log:",J):(k===""||V==="")&&(de=!1);de&&(D.diagnostics={runnable:se,programLog:J,vertexShader:{log:k,prefix:u},fragmentShader:{log:V,prefix:f}})}a.deleteShader(F),a.deleteShader(I),m=new mi(a,y),E=bu(a,y)}let m;this.getUniforms=function(){return m===void 0&&G(this),m};let E;this.getAttributes=function(){return E===void 0&&G(this),E};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=a.getProgramParameter(y,_u)),Q},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gu++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=I,this}let ku=0;class Wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new zu(n),t.set(n,i)),i}}class zu{constructor(n){this.id=ku++,this.code=n,this.usedTimes=0}}function Xu(e,n,t,i,a,r){const o=new ys,c=new Wu,l=new Set,d=[],v=new Map,g=i.logarithmicDepthBuffer;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,E,Q,D,Y){const Z=D.fog,q=Y.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=n.get(m.envMap||J,k),se=V&&V.mapping===Ei?V.image.height:null,de=_[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&st("WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));const Pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,De=Pe!==void 0?Pe.length:0;let Me=0;q.morphAttributes.position!==void 0&&(Me=1),q.morphAttributes.normal!==void 0&&(Me=2),q.morphAttributes.color!==void 0&&(Me=3);let Ve,ct,rt,j;if(de){const et=kt[de];Ve=et.vertexShader,ct=et.fragmentShader}else Ve=m.vertexShader,ct=m.fragmentShader,c.update(m),rt=c.getVertexShaderID(m),j=c.getFragmentShaderID(m);const ae=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Be=Y.isInstancedMesh===!0,Le=Y.isBatchedMesh===!0,ye=!!m.map,_t=!!m.matcap,Xe=!!V,$e=!!m.aoMap,Ze=!!m.lightMap,Ne=!!m.bumpMap,lt=!!m.normalMap,b=!!m.displacementMap,ft=!!m.emissiveMap,qe=!!m.metalnessMap,je=!!m.roughnessMap,Ee=m.anisotropy>0,S=m.clearcoat>0,s=m.dispersion>0,P=m.iridescence>0,$=m.sheen>0,ee=m.transmission>0,K=Ee&&!!m.anisotropyMap,ve=S&&!!m.clearcoatMap,oe=S&&!!m.clearcoatNormalMap,Ce=S&&!!m.clearcoatRoughnessMap,Ie=P&&!!m.iridescenceMap,ie=P&&!!m.iridescenceThicknessMap,re=$&&!!m.sheenColorMap,ge=$&&!!m.sheenRoughnessMap,xe=!!m.specularMap,_e=!!m.specularColorMap,We=!!m.specularIntensityMap,w=ee&&!!m.transmissionMap,le=ee&&!!m.thicknessMap,te=!!m.gradientMap,fe=!!m.alphaMap,ne=m.alphaTest>0,X=!!m.alphaHash,Te=!!m.extensions;let Oe=Bt;m.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Oe=e.toneMapping);const at={shaderID:de,shaderType:m.type,shaderName:m.name,vertexShader:Ve,fragmentShader:ct,defines:m.defines,customVertexShaderID:rt,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Le,batchingColor:Le&&Y._colorsTexture!==null,instancing:Be,instancingColor:Be&&Y.instanceColor!==null,instancingMorph:Be&&Y.morphTexture!==null,outputColorSpace:ae===null?e.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ut,alphaToCoverage:!!m.alphaToCoverage,map:ye,matcap:_t,envMap:Xe,envMapMode:Xe&&V.mapping,envMapCubeUVHeight:se,aoMap:$e,lightMap:Ze,bumpMap:Ne,normalMap:lt,displacementMap:b,emissiveMap:ft,normalMapObjectSpace:lt&&m.normalMapType===Ps,normalMapTangentSpace:lt&&m.normalMapType===ws,metalnessMap:qe,roughnessMap:je,anisotropy:Ee,anisotropyMap:K,clearcoat:S,clearcoatMap:ve,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ce,dispersion:s,iridescence:P,iridescenceMap:Ie,iridescenceThicknessMap:ie,sheen:$,sheenColorMap:re,sheenRoughnessMap:ge,specularMap:xe,specularColorMap:_e,specularIntensityMap:We,transmission:ee,transmissionMap:w,thicknessMap:le,gradientMap:te,opaque:m.transparent===!1&&m.blending===pi&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:ne,alphaHash:X,combine:m.combine,mapUv:ye&&T(m.map.channel),aoMapUv:$e&&T(m.aoMap.channel),lightMapUv:Ze&&T(m.lightMap.channel),bumpMapUv:Ne&&T(m.bumpMap.channel),normalMapUv:lt&&T(m.normalMap.channel),displacementMapUv:b&&T(m.displacementMap.channel),emissiveMapUv:ft&&T(m.emissiveMap.channel),metalnessMapUv:qe&&T(m.metalnessMap.channel),roughnessMapUv:je&&T(m.roughnessMap.channel),anisotropyMapUv:K&&T(m.anisotropyMap.channel),clearcoatMapUv:ve&&T(m.clearcoatMap.channel),clearcoatNormalMapUv:oe&&T(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&T(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&T(m.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&T(m.iridescenceThicknessMap.channel),sheenColorMapUv:re&&T(m.sheenColorMap.channel),sheenRoughnessMapUv:ge&&T(m.sheenRoughnessMap.channel),specularMapUv:xe&&T(m.specularMap.channel),specularColorMapUv:_e&&T(m.specularColorMap.channel),specularIntensityMapUv:We&&T(m.specularIntensityMap.channel),transmissionMapUv:w&&T(m.transmissionMap.channel),thicknessMapUv:le&&T(m.thicknessMap.channel),alphaMapUv:fe&&T(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(lt||Ee),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!q.attributes.uv&&(ye||fe),fog:!!Z,useFog:m.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||q.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ce,skinning:Y.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&Q.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ye&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===pt,decodeVideoTextureEmissive:ft&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zt,flipSided:m.side===It,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Te&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&m.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function u(m){const E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(const Q in m.defines)E.push(Q),E.push(m.defines[Q]);return m.isRawShaderMaterial===!1&&(f(E,m),A(E,m),E.push(e.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()}function f(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapCubeUVHeight),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.morphAttributeCount),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbes),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function A(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),m.push(o.mask)}function C(m){const E=_[m.type];let Q;if(E){const D=kt[E];Q=Ls.clone(D.uniforms)}else Q=m.uniforms;return Q}function R(m,E){let Q=v.get(E);return Q!==void 0?++Q.usedTimes:(Q=new Vu(e,E,m,a),d.push(Q),v.set(E,Q)),Q}function F(m){if(--m.usedTimes===0){const E=d.indexOf(m);d[E]=d[d.length-1],d.pop(),v.delete(m.cacheKey),m.destroy()}}function I(m){c.remove(m)}function G(){c.dispose()}return{getParameters:y,getProgramCacheKey:u,getUniforms:C,acquireProgram:R,releaseProgram:F,releaseShaderCache:I,programs:d,dispose:G}}function Ku(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,l){e.get(o)[c]=l}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Yu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ma(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ta(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p){let _=0;return p.isInstancedMesh&&(_+=2),p.isSkinnedMesh&&(_+=1),_}function c(p,_,T,y,u,f){let A=e[n];return A===void 0?(A={id:p.id,object:p,geometry:_,material:T,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:u,group:f},e[n]=A):(A.id=p.id,A.object=p,A.geometry=_,A.material=T,A.materialVariant=o(p),A.groupOrder=y,A.renderOrder=p.renderOrder,A.z=u,A.group=f),n++,A}function l(p,_,T,y,u,f){const A=c(p,_,T,y,u,f);T.transmission>0?i.push(A):T.transparent===!0?a.push(A):t.push(A)}function d(p,_,T,y,u,f){const A=c(p,_,T,y,u,f);T.transmission>0?i.unshift(A):T.transparent===!0?a.unshift(A):t.unshift(A)}function v(p,_){t.length>1&&t.sort(p||Yu),i.length>1&&i.sort(_||Ma),a.length>1&&a.sort(_||Ma)}function g(){for(let p=n,_=e.length;p<_;p++){const T=e[p];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:d,finish:g,sort:v}}function qu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Ta,e.set(i,[o])):a>=r.length?(o=new Ta,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function $u(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new He,color:new tt};break;case"SpotLight":t={position:new He,direction:new He,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new He,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new He,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new He,halfWidth:new He,halfHeight:new He};break}return e[n.id]=t,t}}}function Zu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ju=0;function Qu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Ju(e){const n=new $u,t=Zu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new He);const a=new He,r=new Kt,o=new Kt;function c(d){let v=0,g=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let _=0,T=0,y=0,u=0,f=0,A=0,C=0,R=0,F=0,I=0,G=0;d.sort(Qu);for(let E=0,Q=d.length;E<Q;E++){const D=d[E],Y=D.color,Z=D.intensity,q=D.distance;let J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zn?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)v+=Y.r*Z,g+=Y.g*Z,p+=Y.b*Z;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],Z);G++}else if(D.isDirectionalLight){const k=n.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,se=t.get(D);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,i.directionalShadow[_]=se,i.directionalShadowMap[_]=J,i.directionalShadowMatrix[_]=D.shadow.matrix,A++}i.directional[_]=k,_++}else if(D.isSpotLight){const k=n.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(Y).multiplyScalar(Z),k.distance=q,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[y]=k;const V=D.shadow;if(D.map&&(i.spotLightMap[F]=D.map,F++,V.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[y]=V.matrix,D.castShadow){const se=t.get(D);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=J,R++}y++}else if(D.isRectAreaLight){const k=n.get(D);k.color.copy(Y).multiplyScalar(Z),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[u]=k,u++}else if(D.isPointLight){const k=n.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const V=D.shadow,se=t.get(D);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,se.shadowCameraNear=V.camera.near,se.shadowCameraFar=V.camera.far,i.pointShadow[T]=se,i.pointShadowMap[T]=J,i.pointShadowMatrix[T]=D.shadow.matrix,C++}i.point[T]=k,T++}else if(D.isHemisphereLight){const k=n.get(D);k.skyColor.copy(D.color).multiplyScalar(Z),k.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[f]=k,f++}}u>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=g,i.ambient[2]=p;const m=i.hash;(m.directionalLength!==_||m.pointLength!==T||m.spotLength!==y||m.rectAreaLength!==u||m.hemiLength!==f||m.numDirectionalShadows!==A||m.numPointShadows!==C||m.numSpotShadows!==R||m.numSpotMaps!==F||m.numLightProbes!==G)&&(i.directional.length=_,i.spot.length=y,i.rectArea.length=u,i.point.length=T,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=R+F-I,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=G,m.directionalLength=_,m.pointLength=T,m.spotLength=y,m.rectAreaLength=u,m.hemiLength=f,m.numDirectionalShadows=A,m.numPointShadows=C,m.numSpotShadows=R,m.numSpotMaps=F,m.numLightProbes=G,i.version=ju++)}function l(d,v){let g=0,p=0,_=0,T=0,y=0;const u=v.matrixWorldInverse;for(let f=0,A=d.length;f<A;f++){const C=d[f];if(C.isDirectionalLight){const R=i.directional[g];R.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(u),g++}else if(C.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(u),_++}else if(C.isRectAreaLight){const R=i.rectArea[T];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(u),o.identity(),r.copy(C.matrixWorld),r.premultiply(u),o.extractRotation(r),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),T++}else if(C.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(u),p++}else if(C.isHemisphereLight){const R=i.hemi[y];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(u),y++}}}return{setup:c,setupView:l,state:i}}function Aa(e){const n=new Ju(e),t=[],i=[];function a(v){d.camera=v,t.length=0,i.length=0}function r(v){t.push(v)}function o(v){i.push(v)}function c(){n.setup(t)}function l(v){n.setupView(t,v)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function ep(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new Aa(e),n.set(a,[c])):r>=o.length?(c=new Aa(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const tp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,np=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ip=[new He(1,0,0),new He(-1,0,0),new He(0,1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1)],rp=[new He(0,-1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1),new He(0,-1,0),new He(0,-1,0)],Ra=new Kt,Wn=new He,Vi=new He;function ap(e,n,t){let i=new Ua;const a=new xt,r=new xt,o=new wt,c=new ss,l=new cs,d={},v=t.maxTextureSize,g={[In]:It,[It]:In,[zt]:zt},p=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:tp,fragmentShader:np}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const T=new Qn;T.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Gt(T,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ui;let f=this.type;this.render=function(I,G,m){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||I.length===0)return;this.type===ls&&(st("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ui);const E=e.getRenderTarget(),Q=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(jt),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const Z=f!==this.type;Z&&G.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(J=>J.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,J=I.length;q<J;q++){const k=I[q],V=k.shadow;if(V===void 0){st("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const se=V.getFrameExtents();a.multiply(se),r.copy(V.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(r.x=Math.floor(v/se.x),a.x=r.x*se.x,V.mapSize.x=r.x),a.y>v&&(r.y=Math.floor(v/se.y),a.y=r.y*se.y,V.mapSize.y=r.y));const de=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=de,V.map===null||Z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Kn){if(k.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Xt(a.x,a.y,{format:Zn,type:ln,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new _i(a.x,a.y,sn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Un,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else k.isPointLight?(V.map=new fo(a.x),V.map.depthTexture=new fs(a.x,Mn)):(V.map=new Xt(a.x,a.y),V.map.depthTexture=new _i(a.x,a.y,Mn)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Un,this.type===ui?(V.map.depthTexture.compareFunction=de?tr:nr,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}const Pe=V.map.isWebGLCubeRenderTarget?6:1;for(let De=0;De<Pe;De++){if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,De),e.clear();else{De===0&&(e.setRenderTarget(V.map),e.clear());const Me=V.getViewport(De);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Y.viewport(o)}if(k.isPointLight){const Me=V.camera,Ve=V.matrix,ct=k.distance||Me.far;ct!==Me.far&&(Me.far=ct,Me.updateProjectionMatrix()),Wn.setFromMatrixPosition(k.matrixWorld),Me.position.copy(Wn),Vi.copy(Me.position),Vi.add(ip[De]),Me.up.copy(rp[De]),Me.lookAt(Vi),Me.updateMatrixWorld(),Ve.makeTranslation(-Wn.x,-Wn.y,-Wn.z),Ra.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ra,Me.coordinateSystem,Me.reversedDepth)}else V.updateMatrices(k);i=V.getFrustum(),R(G,m,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===Kn&&A(V,m),V.needsUpdate=!1}f=this.type,u.needsUpdate=!1,e.setRenderTarget(E,Q,D)};function A(I,G){const m=n.update(y);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xt(a.x,a.y,{format:Zn,type:ln})),p.uniforms.shadow_pass.value=I.map.depthTexture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(G,null,m,p,y,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(G,null,m,_,y,null)}function C(I,G,m,E){let Q=null;const D=m.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)Q=D;else if(Q=m.isPointLight===!0?l:c,e.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){const Y=Q.uuid,Z=G.uuid;let q=d[Y];q===void 0&&(q={},d[Y]=q);let J=q[Z];J===void 0&&(J=Q.clone(),q[Z]=J,G.addEventListener("dispose",F)),Q=J}if(Q.visible=G.visible,Q.wireframe=G.wireframe,E===Kn?Q.side=G.shadowSide!==null?G.shadowSide:G.side:Q.side=G.shadowSide!==null?G.shadowSide:g[G.side],Q.alphaMap=G.alphaMap,Q.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,Q.map=G.map,Q.clipShadows=G.clipShadows,Q.clippingPlanes=G.clippingPlanes,Q.clipIntersection=G.clipIntersection,Q.displacementMap=G.displacementMap,Q.displacementScale=G.displacementScale,Q.displacementBias=G.displacementBias,Q.wireframeLinewidth=G.wireframeLinewidth,Q.linewidth=G.linewidth,m.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){const Y=e.properties.get(Q);Y.light=m}return Q}function R(I,G,m,E,Q){if(I.visible===!1)return;if(I.layers.test(G.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Q===Kn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,I.matrixWorld);const Z=n.update(I),q=I.material;if(Array.isArray(q)){const J=Z.groups;for(let k=0,V=J.length;k<V;k++){const se=J[k],de=q[se.materialIndex];if(de&&de.visible){const Pe=C(I,de,E,Q);I.onBeforeShadow(e,I,G,m,Z,Pe,se),e.renderBufferDirect(m,null,Z,Pe,I,se),I.onAfterShadow(e,I,G,m,Z,Pe,se)}}}else if(q.visible){const J=C(I,q,E,Q);I.onBeforeShadow(e,I,G,m,Z,J,null),e.renderBufferDirect(m,null,Z,J,I,null),I.onAfterShadow(e,I,G,m,Z,J,null)}}const Y=I.children;for(let Z=0,q=Y.length;Z<q;Z++)R(Y[Z],G,m,E,Q)}function F(I){I.target.removeEventListener("dispose",F);for(const m in d){const E=d[m],Q=I.target.uuid;Q in E&&(E[Q].dispose(),delete E[Q])}}}function op(e,n){function t(){let w=!1;const le=new wt;let te=null;const fe=new wt(0,0,0,0);return{setMask:function(ne){te!==ne&&!w&&(e.colorMask(ne,ne,ne,ne),te=ne)},setLocked:function(ne){w=ne},setClear:function(ne,X,Te,Oe,at){at===!0&&(ne*=Oe,X*=Oe,Te*=Oe),le.set(ne,X,Te,Oe),fe.equals(le)===!1&&(e.clearColor(ne,X,Te,Oe),fe.copy(le))},reset:function(){w=!1,te=null,fe.set(-1,0,0,0)}}}function i(){let w=!1,le=!1,te=null,fe=null,ne=null;return{setReversed:function(X){if(le!==X){const Te=n.get("EXT_clip_control");X?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=X;const Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return le},setTest:function(X){X?ae(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(X){te!==X&&!w&&(e.depthMask(X),te=X)},setFunc:function(X){if(le&&(X=Hs[X]),fe!==X){switch(X){case As:e.depthFunc(e.NEVER);break;case Ts:e.depthFunc(e.ALWAYS);break;case Ms:e.depthFunc(e.LESS);break;case mr:e.depthFunc(e.LEQUAL);break;case xs:e.depthFunc(e.EQUAL);break;case Es:e.depthFunc(e.GEQUAL);break;case Ss:e.depthFunc(e.GREATER);break;case vs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=X}},setLocked:function(X){w=X},setClear:function(X){ne!==X&&(ne=X,le&&(X=1-X),e.clearDepth(X))},reset:function(){w=!1,te=null,fe=null,ne=null,le=!1}}}function a(){let w=!1,le=null,te=null,fe=null,ne=null,X=null,Te=null,Oe=null,at=null;return{setTest:function(et){w||(et?ae(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(et){le!==et&&!w&&(e.stencilMask(et),le=et)},setFunc:function(et,Ft,Ot){(te!==et||fe!==Ft||ne!==Ot)&&(e.stencilFunc(et,Ft,Ot),te=et,fe=Ft,ne=Ot)},setOp:function(et,Ft,Ot){(X!==et||Te!==Ft||Oe!==Ot)&&(e.stencilOp(et,Ft,Ot),X=et,Te=Ft,Oe=Ot)},setLocked:function(et){w=et},setClear:function(et){at!==et&&(e.clearStencil(et),at=et)},reset:function(){w=!1,le=null,te=null,fe=null,ne=null,X=null,Te=null,Oe=null,at=null}}}const r=new t,o=new i,c=new a,l=new WeakMap,d=new WeakMap;let v={},g={},p=new WeakMap,_=[],T=null,y=!1,u=null,f=null,A=null,C=null,R=null,F=null,I=null,G=new tt(0,0,0),m=0,E=!1,Q=null,D=null,Y=null,Z=null,q=null;const J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const se=e.getParameter(e.VERSION);se.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(se)[1]),k=V>=1):se.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),k=V>=2);let de=null,Pe={};const De=e.getParameter(e.SCISSOR_BOX),Me=e.getParameter(e.VIEWPORT),Ve=new wt().fromArray(De),ct=new wt().fromArray(Me);function rt(w,le,te,fe){const ne=new Uint8Array(4),X=e.createTexture();e.bindTexture(w,X),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<te;Te++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(le,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,ne):e.texImage2D(le+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return X}const j={};j[e.TEXTURE_2D]=rt(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=rt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=rt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=rt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ae(e.DEPTH_TEST),o.setFunc(mr),Ne(!1),lt(qr),ae(e.CULL_FACE),$e(jt);function ae(w){v[w]!==!0&&(e.enable(w),v[w]=!0)}function ce(w){v[w]!==!1&&(e.disable(w),v[w]=!1)}function Be(w,le){return g[w]!==le?(e.bindFramebuffer(w,le),g[w]=le,w===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=le),w===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=le),!0):!1}function Le(w,le){let te=_,fe=!1;if(w){te=p.get(le),te===void 0&&(te=[],p.set(le,te));const ne=w.textures;if(te.length!==ne.length||te[0]!==e.COLOR_ATTACHMENT0){for(let X=0,Te=ne.length;X<Te;X++)te[X]=e.COLOR_ATTACHMENT0+X;te.length=ne.length,fe=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,fe=!0);fe&&e.drawBuffers(te)}function ye(w){return T!==w?(e.useProgram(w),T=w,!0):!1}const _t={[Vn]:e.FUNC_ADD,[Bo]:e.FUNC_SUBTRACT,[Oo]:e.FUNC_REVERSE_SUBTRACT};_t[Vs]=e.MIN,_t[ks]=e.MAX;const Xe={[Jo]:e.ZERO,[Qo]:e.ONE,[jo]:e.SRC_COLOR,[Zo]:e.SRC_ALPHA,[$o]:e.SRC_ALPHA_SATURATE,[qo]:e.DST_COLOR,[Yo]:e.DST_ALPHA,[Ko]:e.ONE_MINUS_SRC_COLOR,[Xo]:e.ONE_MINUS_SRC_ALPHA,[zo]:e.ONE_MINUS_DST_COLOR,[Wo]:e.ONE_MINUS_DST_ALPHA,[ko]:e.CONSTANT_COLOR,[Vo]:e.ONE_MINUS_CONSTANT_COLOR,[Ho]:e.CONSTANT_ALPHA,[Go]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(w,le,te,fe,ne,X,Te,Oe,at,et){if(w===jt){y===!0&&(ce(e.BLEND),y=!1);return}if(y===!1&&(ae(e.BLEND),y=!0),w!==Cs){if(w!==u||et!==E){if((f!==Vn||R!==Vn)&&(e.blendEquation(e.FUNC_ADD),f=Vn,R=Vn),et)switch(w){case pi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jr:e.blendFunc(e.ONE,e.ONE);break;case Zr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $r:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ht("WebGLState: Invalid blending: ",w);break}else switch(w){case pi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Zr:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $r:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",w);break}A=null,C=null,F=null,I=null,G.set(0,0,0),m=0,u=w,E=et}return}ne=ne||le,X=X||te,Te=Te||fe,(le!==f||ne!==R)&&(e.blendEquationSeparate(_t[le],_t[ne]),f=le,R=ne),(te!==A||fe!==C||X!==F||Te!==I)&&(e.blendFuncSeparate(Xe[te],Xe[fe],Xe[X],Xe[Te]),A=te,C=fe,F=X,I=Te),(Oe.equals(G)===!1||at!==m)&&(e.blendColor(Oe.r,Oe.g,Oe.b,at),G.copy(Oe),m=at),u=w,E=!1}function Ze(w,le){w.side===zt?ce(e.CULL_FACE):ae(e.CULL_FACE);let te=w.side===It;le&&(te=!te),Ne(te),w.blending===pi&&w.transparent===!1?$e(jt):$e(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),r.setMask(w.colorWrite);const fe=w.stencilWrite;c.setTest(fe),fe&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ft(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(w){Q!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),Q=w)}function lt(w){w!==Rs?(ae(e.CULL_FACE),w!==D&&(w===qr?e.cullFace(e.BACK):w===bs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),D=w}function b(w){w!==Y&&(k&&e.lineWidth(w),Y=w)}function ft(w,le,te){w?(ae(e.POLYGON_OFFSET_FILL),(Z!==le||q!==te)&&(Z=le,q=te,o.getReversed()&&(le=-le),e.polygonOffset(le,te))):ce(e.POLYGON_OFFSET_FILL)}function qe(w){w?ae(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function je(w){w===void 0&&(w=e.TEXTURE0+J-1),de!==w&&(e.activeTexture(w),de=w)}function Ee(w,le,te){te===void 0&&(de===null?te=e.TEXTURE0+J-1:te=de);let fe=Pe[te];fe===void 0&&(fe={type:void 0,texture:void 0},Pe[te]=fe),(fe.type!==w||fe.texture!==le)&&(de!==te&&(e.activeTexture(te),de=te),e.bindTexture(w,le||j[w]),fe.type=w,fe.texture=le)}function S(){const w=Pe[de];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(w){ht("WebGLState:",w)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(w){ht("WebGLState:",w)}}function $(){try{e.texSubImage2D(...arguments)}catch(w){ht("WebGLState:",w)}}function ee(){try{e.texSubImage3D(...arguments)}catch(w){ht("WebGLState:",w)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(w){ht("WebGLState:",w)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(w){ht("WebGLState:",w)}}function oe(){try{e.texStorage2D(...arguments)}catch(w){ht("WebGLState:",w)}}function Ce(){try{e.texStorage3D(...arguments)}catch(w){ht("WebGLState:",w)}}function Ie(){try{e.texImage2D(...arguments)}catch(w){ht("WebGLState:",w)}}function ie(){try{e.texImage3D(...arguments)}catch(w){ht("WebGLState:",w)}}function re(w){Ve.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),Ve.copy(w))}function ge(w){ct.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),ct.copy(w))}function xe(w,le){let te=d.get(le);te===void 0&&(te=new WeakMap,d.set(le,te));let fe=te.get(w);fe===void 0&&(fe=e.getUniformBlockIndex(le,w.name),te.set(w,fe))}function _e(w,le){const fe=d.get(le).get(w);l.get(le)!==fe&&(e.uniformBlockBinding(le,fe,w.__bindingPointIndex),l.set(le,fe))}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),v={},de=null,Pe={},g={},p=new WeakMap,_=[],T=null,y=!1,u=null,f=null,A=null,C=null,R=null,F=null,I=null,G=new tt(0,0,0),m=0,E=!1,Q=null,D=null,Y=null,Z=null,q=null,Ve.set(0,0,e.canvas.width,e.canvas.height),ct.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:ae,disable:ce,bindFramebuffer:Be,drawBuffers:Le,useProgram:ye,setBlending:$e,setMaterial:Ze,setFlipSided:Ne,setCullFace:lt,setLineWidth:b,setPolygonOffset:ft,setScissorTest:qe,activeTexture:je,bindTexture:Ee,unbindTexture:S,compressedTexImage2D:s,compressedTexImage3D:P,texImage2D:Ie,texImage3D:ie,updateUBOMapping:xe,uniformBlockBinding:_e,texStorage2D:oe,texStorage3D:Ce,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:K,compressedTexSubImage3D:ve,scissor:re,viewport:ge,reset:We}}function sp(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new xt,v=new WeakMap;let g;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(S,s){return _?new OffscreenCanvas(S,s):Fs("canvas")}function y(S,s,P){let $=1;const ee=Ee(S);if((ee.width>P||ee.height>P)&&($=P/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const K=Math.floor($*ee.width),ve=Math.floor($*ee.height);g===void 0&&(g=T(K,ve));const oe=s?T(K,ve):g;return oe.width=K,oe.height=ve,oe.getContext("2d").drawImage(S,0,0,K,ve),st("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+ve+")."),oe}else return"data"in S&&st("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function u(S){return S.generateMipmaps}function f(S){e.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(S,s,P,$,ee=!1){if(S!==null){if(e[S]!==void 0)return e[S];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=s;if(s===e.RED&&(P===e.FLOAT&&(K=e.R32F),P===e.HALF_FLOAT&&(K=e.R16F),P===e.UNSIGNED_BYTE&&(K=e.R8)),s===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(K=e.R8UI),P===e.UNSIGNED_SHORT&&(K=e.R16UI),P===e.UNSIGNED_INT&&(K=e.R32UI),P===e.BYTE&&(K=e.R8I),P===e.SHORT&&(K=e.R16I),P===e.INT&&(K=e.R32I)),s===e.RG&&(P===e.FLOAT&&(K=e.RG32F),P===e.HALF_FLOAT&&(K=e.RG16F),P===e.UNSIGNED_BYTE&&(K=e.RG8)),s===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(K=e.RG8UI),P===e.UNSIGNED_SHORT&&(K=e.RG16UI),P===e.UNSIGNED_INT&&(K=e.RG32UI),P===e.BYTE&&(K=e.RG8I),P===e.SHORT&&(K=e.RG16I),P===e.INT&&(K=e.RG32I)),s===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(K=e.RGB8UI),P===e.UNSIGNED_SHORT&&(K=e.RGB16UI),P===e.UNSIGNED_INT&&(K=e.RGB32UI),P===e.BYTE&&(K=e.RGB8I),P===e.SHORT&&(K=e.RGB16I),P===e.INT&&(K=e.RGB32I)),s===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),P===e.UNSIGNED_INT&&(K=e.RGBA32UI),P===e.BYTE&&(K=e.RGBA8I),P===e.SHORT&&(K=e.RGBA16I),P===e.INT&&(K=e.RGBA32I)),s===e.RGB&&(P===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),s===e.RGBA){const ve=ee?to:mt.getTransfer($);P===e.FLOAT&&(K=e.RGBA32F),P===e.HALF_FLOAT&&(K=e.RGBA16F),P===e.UNSIGNED_BYTE&&(K=ve===pt?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&n.get("EXT_color_buffer_float"),K}function R(S,s){let P;return S?s===null||s===Mn||s===$n?P=e.DEPTH24_STENCIL8:s===sn?P=e.DEPTH32F_STENCIL8:s===Si&&(P=e.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Mn||s===$n?P=e.DEPTH_COMPONENT24:s===sn?P=e.DEPTH_COMPONENT32F:s===Si&&(P=e.DEPTH_COMPONENT16),P}function F(S,s){return u(S)===!0||S.isFramebufferTexture&&S.minFilter!==Zt&&S.minFilter!==Tt?Math.log2(Math.max(s.width,s.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?s.mipmaps.length:1}function I(S){const s=S.target;s.removeEventListener("dispose",I),m(s),s.isVideoTexture&&v.delete(s)}function G(S){const s=S.target;s.removeEventListener("dispose",G),Q(s)}function m(S){const s=i.get(S);if(s.__webglInit===void 0)return;const P=S.source,$=p.get(P);if($){const ee=$[s.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(S),Object.keys($).length===0&&p.delete(P)}i.remove(S)}function E(S){const s=i.get(S);e.deleteTexture(s.__webglTexture);const P=S.source,$=p.get(P);delete $[s.__cacheKey],o.memory.textures--}function Q(S){const s=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(s.__webglFramebuffer[$]))for(let ee=0;ee<s.__webglFramebuffer[$].length;ee++)e.deleteFramebuffer(s.__webglFramebuffer[$][ee]);else e.deleteFramebuffer(s.__webglFramebuffer[$]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[$])}else{if(Array.isArray(s.__webglFramebuffer))for(let $=0;$<s.__webglFramebuffer.length;$++)e.deleteFramebuffer(s.__webglFramebuffer[$]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let $=0;$<s.__webglColorRenderbuffer.length;$++)s.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[$]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const P=S.textures;for(let $=0,ee=P.length;$<ee;$++){const K=i.get(P[$]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(P[$])}i.remove(S)}let D=0;function Y(){D=0}function Z(){const S=D;return S>=a.maxTextures&&st("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),D+=1,S}function q(S){const s=[];return s.push(S.wrapS),s.push(S.wrapT),s.push(S.wrapR||0),s.push(S.magFilter),s.push(S.minFilter),s.push(S.anisotropy),s.push(S.internalFormat),s.push(S.format),s.push(S.type),s.push(S.generateMipmaps),s.push(S.premultiplyAlpha),s.push(S.flipY),s.push(S.unpackAlignment),s.push(S.colorSpace),s.join()}function J(S,s){const P=i.get(S);if(S.isVideoTexture&&qe(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&P.__version!==S.version){const $=S.image;if($===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{j(P,S,s);return}}else S.isExternalTexture&&(P.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+s)}function k(S,s){const P=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){j(P,S,s);return}else S.isExternalTexture&&(P.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+s)}function V(S,s){const P=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){j(P,S,s);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+s)}function se(S,s){const P=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&P.__version!==S.version){ae(P,S,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+s)}const de={[vi]:e.REPEAT,[gi]:e.CLAMP_TO_EDGE,[Na]:e.MIRRORED_REPEAT},Pe={[Zt]:e.NEAREST,[Fa]:e.NEAREST_MIPMAP_NEAREST,[Xn]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[di]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},De={[as]:e.NEVER,[rs]:e.ALWAYS,[is]:e.LESS,[nr]:e.LEQUAL,[ns]:e.EQUAL,[tr]:e.GEQUAL,[ts]:e.GREATER,[es]:e.NOTEQUAL};function Me(S,s){if(s.type===sn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Tt||s.magFilter===di||s.magFilter===Xn||s.magFilter===on||s.minFilter===Tt||s.minFilter===di||s.minFilter===Xn||s.minFilter===on)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(S,e.TEXTURE_WRAP_S,de[s.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,de[s.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,de[s.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Pe[s.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Pe[s.minFilter]),s.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,De[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Zt||s.minFilter!==Xn&&s.minFilter!==on||s.type===sn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Ve(S,s){let P=!1;S.__webglInit===void 0&&(S.__webglInit=!0,s.addEventListener("dispose",I));const $=s.source;let ee=p.get($);ee===void 0&&(ee={},p.set($,ee));const K=q(s);if(K!==S.__cacheKey){ee[K]===void 0&&(ee[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),ee[K].usedTimes++;const ve=ee[S.__cacheKey];ve!==void 0&&(ee[S.__cacheKey].usedTimes--,ve.usedTimes===0&&E(s)),S.__cacheKey=K,S.__webglTexture=ee[K].texture}return P}function ct(S,s,P){return Math.floor(Math.floor(S/P)/s)}function rt(S,s,P,$){const K=S.updateRanges;if(K.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,P,$,s.data);else{K.sort((ie,re)=>ie.start-re.start);let ve=0;for(let ie=1;ie<K.length;ie++){const re=K[ve],ge=K[ie],xe=re.start+re.count,_e=ct(ge.start,s.width,4),We=ct(re.start,s.width,4);ge.start<=xe+1&&_e===We&&ct(ge.start+ge.count-1,s.width,4)===_e?re.count=Math.max(re.count,ge.start+ge.count-re.start):(++ve,K[ve]=ge)}K.length=ve+1;const oe=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),Ie=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ie=0,re=K.length;ie<re;ie++){const ge=K[ie],xe=Math.floor(ge.start/4),_e=Math.ceil(ge.count/4),We=xe%s.width,w=Math.floor(xe/s.width),le=_e,te=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,We),e.pixelStorei(e.UNPACK_SKIP_ROWS,w),t.texSubImage2D(e.TEXTURE_2D,0,We,w,le,te,P,$,s.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ie)}}function j(S,s,P){let $=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&($=e.TEXTURE_3D);const ee=Ve(S,s),K=s.source;t.bindTexture($,S.__webglTexture,e.TEXTURE0+P);const ve=i.get(K);if(K.version!==ve.__version||ee===!0){t.activeTexture(e.TEXTURE0+P);const oe=mt.getPrimaries(mt.workingColorSpace),Ce=s.colorSpace===Cn?null:mt.getPrimaries(s.colorSpace),Ie=s.colorSpace===Cn||oe===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ie=y(s.image,!1,a.maxTextureSize);ie=je(s,ie);const re=r.convert(s.format,s.colorSpace),ge=r.convert(s.type);let xe=C(s.internalFormat,re,ge,s.colorSpace,s.isVideoTexture);Me($,s);let _e;const We=s.mipmaps,w=s.isVideoTexture!==!0,le=ve.__version===void 0||ee===!0,te=K.dataReady,fe=F(s,ie);if(s.isDepthTexture)xe=R(s.format===Ln,s.type),le&&(w?t.texStorage2D(e.TEXTURE_2D,1,xe,ie.width,ie.height):t.texImage2D(e.TEXTURE_2D,0,xe,ie.width,ie.height,0,re,ge,null));else if(s.isDataTexture)if(We.length>0){w&&le&&t.texStorage2D(e.TEXTURE_2D,fe,xe,We[0].width,We[0].height);for(let ne=0,X=We.length;ne<X;ne++)_e=We[ne],w?te&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,re,ge,_e.data):t.texImage2D(e.TEXTURE_2D,ne,xe,_e.width,_e.height,0,re,ge,_e.data);s.generateMipmaps=!1}else w?(le&&t.texStorage2D(e.TEXTURE_2D,fe,xe,ie.width,ie.height),te&&rt(s,ie,re,ge)):t.texImage2D(e.TEXTURE_2D,0,xe,ie.width,ie.height,0,re,ge,ie.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){w&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,xe,We[0].width,We[0].height,ie.depth);for(let ne=0,X=We.length;ne<X;ne++)if(_e=We[ne],s.format!==$t)if(re!==null)if(w){if(te)if(s.layerUpdates.size>0){const Te=Qr(_e.width,_e.height,s.format,s.type);for(const Oe of s.layerUpdates){const at=_e.data.subarray(Oe*Te/_e.data.BYTES_PER_ELEMENT,(Oe+1)*Te/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Oe,_e.width,_e.height,1,re,at)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ie.depth,re,_e.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,xe,_e.width,_e.height,ie.depth,0,_e.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?te&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ie.depth,re,ge,_e.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ne,xe,_e.width,_e.height,ie.depth,0,re,ge,_e.data)}else{w&&le&&t.texStorage2D(e.TEXTURE_2D,fe,xe,We[0].width,We[0].height);for(let ne=0,X=We.length;ne<X;ne++)_e=We[ne],s.format!==$t?re!==null?w?te&&t.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,re,_e.data):t.compressedTexImage2D(e.TEXTURE_2D,ne,xe,_e.width,_e.height,0,_e.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?te&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,re,ge,_e.data):t.texImage2D(e.TEXTURE_2D,ne,xe,_e.width,_e.height,0,re,ge,_e.data)}else if(s.isDataArrayTexture)if(w){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,xe,ie.width,ie.height,ie.depth),te)if(s.layerUpdates.size>0){const ne=Qr(ie.width,ie.height,s.format,s.type);for(const X of s.layerUpdates){const Te=ie.data.subarray(X*ne/ie.data.BYTES_PER_ELEMENT,(X+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,ie.width,ie.height,1,re,ge,Te)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,re,ge,ie.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,xe,ie.width,ie.height,ie.depth,0,re,ge,ie.data);else if(s.isData3DTexture)w?(le&&t.texStorage3D(e.TEXTURE_3D,fe,xe,ie.width,ie.height,ie.depth),te&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,re,ge,ie.data)):t.texImage3D(e.TEXTURE_3D,0,xe,ie.width,ie.height,ie.depth,0,re,ge,ie.data);else if(s.isFramebufferTexture){if(le)if(w)t.texStorage2D(e.TEXTURE_2D,fe,xe,ie.width,ie.height);else{let ne=ie.width,X=ie.height;for(let Te=0;Te<fe;Te++)t.texImage2D(e.TEXTURE_2D,Te,xe,ne,X,0,re,ge,null),ne>>=1,X>>=1}}else if(We.length>0){if(w&&le){const ne=Ee(We[0]);t.texStorage2D(e.TEXTURE_2D,fe,xe,ne.width,ne.height)}for(let ne=0,X=We.length;ne<X;ne++)_e=We[ne],w?te&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,re,ge,_e):t.texImage2D(e.TEXTURE_2D,ne,xe,re,ge,_e);s.generateMipmaps=!1}else if(w){if(le){const ne=Ee(ie);t.texStorage2D(e.TEXTURE_2D,fe,xe,ne.width,ne.height)}te&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,ge,ie)}else t.texImage2D(e.TEXTURE_2D,0,xe,re,ge,ie);u(s)&&f($),ve.__version=K.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function ae(S,s,P){if(s.image.length!==6)return;const $=Ve(S,s),ee=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+P);const K=i.get(ee);if(ee.version!==K.__version||$===!0){t.activeTexture(e.TEXTURE0+P);const ve=mt.getPrimaries(mt.workingColorSpace),oe=s.colorSpace===Cn?null:mt.getPrimaries(s.colorSpace),Ce=s.colorSpace===Cn||ve===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Ie=s.isCompressedTexture||s.image[0].isCompressedTexture,ie=s.image[0]&&s.image[0].isDataTexture,re=[];for(let X=0;X<6;X++)!Ie&&!ie?re[X]=y(s.image[X],!0,a.maxCubemapSize):re[X]=ie?s.image[X].image:s.image[X],re[X]=je(s,re[X]);const ge=re[0],xe=r.convert(s.format,s.colorSpace),_e=r.convert(s.type),We=C(s.internalFormat,xe,_e,s.colorSpace),w=s.isVideoTexture!==!0,le=K.__version===void 0||$===!0,te=ee.dataReady;let fe=F(s,ge);Me(e.TEXTURE_CUBE_MAP,s);let ne;if(Ie){w&&le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,We,ge.width,ge.height);for(let X=0;X<6;X++){ne=re[X].mipmaps;for(let Te=0;Te<ne.length;Te++){const Oe=ne[Te];s.format!==$t?xe!==null?w?te&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te,0,0,Oe.width,Oe.height,xe,Oe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te,We,Oe.width,Oe.height,0,Oe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te,0,0,Oe.width,Oe.height,xe,_e,Oe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te,We,Oe.width,Oe.height,0,xe,_e,Oe.data)}}}else{if(ne=s.mipmaps,w&&le){ne.length>0&&fe++;const X=Ee(re[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,We,X.width,X.height)}for(let X=0;X<6;X++)if(ie){w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,re[X].width,re[X].height,xe,_e,re[X].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,We,re[X].width,re[X].height,0,xe,_e,re[X].data);for(let Te=0;Te<ne.length;Te++){const at=ne[Te].image[X].image;w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te+1,0,0,at.width,at.height,xe,_e,at.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te+1,We,at.width,at.height,0,xe,_e,at.data)}}else{w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,xe,_e,re[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,We,xe,_e,re[X]);for(let Te=0;Te<ne.length;Te++){const Oe=ne[Te];w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te+1,0,0,xe,_e,Oe.image[X]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te+1,We,xe,_e,Oe.image[X])}}}u(s)&&f(e.TEXTURE_CUBE_MAP),K.__version=ee.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function ce(S,s,P,$,ee,K){const ve=r.convert(P.format,P.colorSpace),oe=r.convert(P.type),Ce=C(P.internalFormat,ve,oe,P.colorSpace),Ie=i.get(s),ie=i.get(P);if(ie.__renderTarget=s,!Ie.__hasExternalTextures){const re=Math.max(1,s.width>>K),ge=Math.max(1,s.height>>K);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Ce,re,ge,s.depth,0,ve,oe,null):t.texImage2D(ee,K,Ce,re,ge,0,ve,oe,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,ee,ie.__webglTexture,0,b(s)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,ee,ie.__webglTexture,K),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(S,s,P){if(e.bindRenderbuffer(e.RENDERBUFFER,S),s.depthBuffer){const $=s.depthTexture,ee=$&&$.isDepthTexture?$.type:null,K=R(s.stencilBuffer,ee),ve=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),K,s.width,s.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),K,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,K,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,S)}else{const $=s.textures;for(let ee=0;ee<$.length;ee++){const K=$[ee],ve=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),Ce=C(K.internalFormat,ve,oe,K.colorSpace);ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),Ce,s.width,s.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),Ce,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Le(S,s,P){const $=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(s.depthTexture);if(ee.__renderTarget=s,(!ee.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),$){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,s.depthTexture.addEventListener("dispose",I)),ee.__webglTexture===void 0){ee.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),Me(e.TEXTURE_CUBE_MAP,s.depthTexture);const Ie=r.convert(s.depthTexture.format),ie=r.convert(s.depthTexture.type);let re;s.depthTexture.format===Un?re=e.DEPTH_COMPONENT24:s.depthTexture.format===Ln&&(re=e.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,re,s.width,s.height,0,Ie,ie,null)}}else J(s.depthTexture,0);const K=ee.__webglTexture,ve=b(s),oe=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,Ce=s.depthTexture.format===Ln?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Un)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,oe,K,0,ve):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,oe,K,0);else if(s.depthTexture.format===Ln)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ce,oe,K,0,ve):e.framebufferTexture2D(e.FRAMEBUFFER,Ce,oe,K,0);else throw new Error("Unknown depthTexture format")}function ye(S){const s=i.get(S),P=S.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==S.depthTexture){const $=S.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),$){const ee=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),s.__depthDisposeCallback=ee}s.__boundDepthTexture=$}if(S.depthTexture&&!s.__autoAllocateDepthBuffer)if(P)for(let $=0;$<6;$++)Le(s.__webglFramebuffer[$],S,$);else{const $=S.texture.mipmaps;$&&$.length>0?Le(s.__webglFramebuffer[0],S,0):Le(s.__webglFramebuffer,S,0)}else if(P){s.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[$]),s.__webglDepthbuffer[$]===void 0)s.__webglDepthbuffer[$]=e.createRenderbuffer(),Be(s.__webglDepthbuffer[$],S,!1);else{const ee=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=s.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,K)}}else{const $=S.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Be(s.__webglDepthbuffer,S,!1);else{const ee=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,K)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(S,s,P){const $=i.get(S);s!==void 0&&ce($.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&ye(S)}function Xe(S){const s=S.texture,P=i.get(S),$=i.get(s);S.addEventListener("dispose",G);const ee=S.textures,K=S.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=s.version,o.memory.textures++),K){P.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(s.mipmaps&&s.mipmaps.length>0){P.__webglFramebuffer[oe]=[];for(let Ce=0;Ce<s.mipmaps.length;Ce++)P.__webglFramebuffer[oe][Ce]=e.createFramebuffer()}else P.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){P.__webglFramebuffer=[];for(let oe=0;oe<s.mipmaps.length;oe++)P.__webglFramebuffer[oe]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(ve)for(let oe=0,Ce=ee.length;oe<Ce;oe++){const Ie=i.get(ee[oe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&ft(S)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){const Ce=ee[oe];P.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[oe]);const Ie=r.convert(Ce.format,Ce.colorSpace),ie=r.convert(Ce.type),re=C(Ce.internalFormat,Ie,ie,Ce.colorSpace,S.isXRRenderTarget===!0),ge=b(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,re,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,P.__webglColorRenderbuffer[oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),Be(P.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){t.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),Me(e.TEXTURE_CUBE_MAP,s);for(let oe=0;oe<6;oe++)if(s.mipmaps&&s.mipmaps.length>0)for(let Ce=0;Ce<s.mipmaps.length;Ce++)ce(P.__webglFramebuffer[oe][Ce],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce);else ce(P.__webglFramebuffer[oe],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);u(s)&&f(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let oe=0,Ce=ee.length;oe<Ce;oe++){const Ie=ee[oe],ie=i.get(Ie);let re=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(re=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,ie.__webglTexture),Me(re,Ie),ce(P.__webglFramebuffer,S,Ie,e.COLOR_ATTACHMENT0+oe,re,0),u(Ie)&&f(re)}t.unbindTexture()}else{let oe=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(oe=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,$.__webglTexture),Me(oe,s),s.mipmaps&&s.mipmaps.length>0)for(let Ce=0;Ce<s.mipmaps.length;Ce++)ce(P.__webglFramebuffer[Ce],S,s,e.COLOR_ATTACHMENT0,oe,Ce);else ce(P.__webglFramebuffer,S,s,e.COLOR_ATTACHMENT0,oe,0);u(s)&&f(oe),t.unbindTexture()}S.depthBuffer&&ye(S)}function $e(S){const s=S.textures;for(let P=0,$=s.length;P<$;P++){const ee=s[P];if(u(ee)){const K=A(S),ve=i.get(ee).__webglTexture;t.bindTexture(K,ve),f(K),t.unbindTexture()}}}const Ze=[],Ne=[];function lt(S){if(S.samples>0){if(ft(S)===!1){const s=S.textures,P=S.width,$=S.height;let ee=e.COLOR_BUFFER_BIT;const K=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(S),oe=s.length>1;if(oe)for(let Ie=0;Ie<s.length;Ie++)t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const Ce=S.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<s.length;Ie++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);const ie=i.get(s[Ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ie,0)}e.blitFramebuffer(0,0,P,$,0,0,P,$,ee,e.NEAREST),l===!0&&(Ze.length=0,Ne.length=0,Ze.push(e.COLOR_ATTACHMENT0+Ie),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ze.push(K),Ne.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ne)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let Ie=0;Ie<s.length;Ie++){t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);const ie=i.get(s[Ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ie,e.TEXTURE_2D,ie,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const s=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function b(S){return Math.min(a.maxSamples,S.samples)}function ft(S){const s=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function qe(S){const s=o.render.frame;v.get(S)!==s&&(v.set(S,s),S.update())}function je(S,s){const P=S.colorSpace,$=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||P!==Ut&&P!==Cn&&(mt.getTransfer(P)===pt?($!==$t||ee!==Wt)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",P)),s}function Ee(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(d.width=S.naturalWidth||S.width,d.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(d.width=S.displayWidth,d.height=S.displayHeight):(d.width=S.width,d.height=S.height),d}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=se,this.rebindTextures=_t,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cp(e,n){function t(i,a=Cn){let r;const o=mt.getTransfer(a);if(i===Wt)return e.UNSIGNED_BYTE;if(i===Ha)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ds)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===us)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ps)return e.BYTE;if(i===hs)return e.SHORT;if(i===Si)return e.UNSIGNED_SHORT;if(i===Wa)return e.INT;if(i===Mn)return e.UNSIGNED_INT;if(i===sn)return e.FLOAT;if(i===ln)return e.HALF_FLOAT;if(i===ms)return e.ALPHA;if(i===_s)return e.RGB;if(i===$t)return e.RGBA;if(i===Un)return e.DEPTH_COMPONENT;if(i===Ln)return e.DEPTH_STENCIL;if(i===gs)return e.RED;if(i===Ga)return e.RED_INTEGER;if(i===Zn)return e.RG;if(i===Ba)return e.RG_INTEGER;if(i===Oa)return e.RGBA_INTEGER;if(i===wi||i===Pi||i===Di||i===Ii)if(o===pt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Di)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ii)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Di)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ii)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_r||i===gr||i===vr||i===Sr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Er||i===xr||i===Mr||i===Tr||i===Ar||i===Rr||i===br)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Er||i===xr)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tr)return r.COMPRESSED_R11_EAC;if(i===Ar)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return r.COMPRESSED_RG11_EAC;if(i===br)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cr||i===Lr||i===wr||i===Pr||i===Dr||i===Ir||i===Ur||i===yr||i===Nr||i===Fr||i===Or||i===Br||i===Gr||i===Hr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ir)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ur)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Or)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Br)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===kr||i===Wr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Vr)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zr||i===Xr||i===Kr||i===Yr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$n?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const lp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fp=`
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

}`;class dp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ka(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Qt({vertexShader:lp,fragmentShader:fp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class up extends Uo{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",l=1,d=null,v=null,g=null,p=null,_=null,T=null;const y=typeof XRWebGLBinding<"u",u=new dp,f={},A=t.getContextAttributes();let C=null,R=null;const F=[],I=[],G=new xt;let m=null;const E=new wn;E.viewport=new wt;const Q=new wn;Q.viewport=new wt;const D=[E,Q],Y=new yo;let Z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=F[j];return ae===void 0&&(ae=new Li,F[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=F[j];return ae===void 0&&(ae=new Li,F[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=F[j];return ae===void 0&&(ae=new Li,F[j]=ae),ae.getHandSpace()};function J(j){const ae=I.indexOf(j.inputSource);if(ae===-1)return;const ce=F[ae];ce!==void 0&&(ce.update(j.inputSource,j.frame,d||o),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",V);for(let j=0;j<F.length;j++){const ae=I[j];ae!==null&&(I[j]=null,F[j].disconnect(ae))}Z=null,q=null,u.reset();for(const j in f)delete f[j];n.setRenderTarget(C),_=null,p=null,g=null,a=null,R=null,rt.stop(),i.isPresenting=!1,n.setPixelRatio(m),n.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){c=j,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(j){d=j},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(C=n.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",k),a.addEventListener("inputsourceschange",V),A.xrCompatible!==!0&&await t.makeXRCompatible(),m=n.getPixelRatio(),n.getSize(G),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Be=null,Le=null;A.depth&&(Le=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=A.stencil?Ln:Un,Be=A.stencil?$n:Mn);const ye={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(ye),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),R=new Xt(p.textureWidth,p.textureHeight,{format:$t,type:Wt,depthTexture:new _i(p.textureWidth,p.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,ce),a.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new Xt(_.framebufferWidth,_.framebufferHeight,{format:$t,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await a.requestReferenceSpace(c),rt.setContext(a),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function V(j){for(let ae=0;ae<j.removed.length;ae++){const ce=j.removed[ae],Be=I.indexOf(ce);Be>=0&&(I[Be]=null,F[Be].disconnect(ce))}for(let ae=0;ae<j.added.length;ae++){const ce=j.added[ae];let Be=I.indexOf(ce);if(Be===-1){for(let ye=0;ye<F.length;ye++)if(ye>=I.length){I.push(ce),Be=ye;break}else if(I[ye]===null){I[ye]=ce,Be=ye;break}if(Be===-1)break}const Le=F[Be];Le&&Le.connect(ce)}}const se=new He,de=new He;function Pe(j,ae,ce){se.setFromMatrixPosition(ae.matrixWorld),de.setFromMatrixPosition(ce.matrixWorld);const Be=se.distanceTo(de),Le=ae.projectionMatrix.elements,ye=ce.projectionMatrix.elements,_t=Le[14]/(Le[10]-1),Xe=Le[14]/(Le[10]+1),$e=(Le[9]+1)/Le[5],Ze=(Le[9]-1)/Le[5],Ne=(Le[8]-1)/Le[0],lt=(ye[8]+1)/ye[0],b=_t*Ne,ft=_t*lt,qe=Be/(-Ne+lt),je=qe*-Ne;if(ae.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(je),j.translateZ(qe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Le[10]===-1)j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Ee=_t+qe,S=Xe+qe,s=b-je,P=ft+(Be-je),$=$e*Xe/S*Ee,ee=Ze*Xe/S*Ee;j.projectionMatrix.makePerspective(s,P,$,ee,Ee,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function De(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let ae=j.near,ce=j.far;u.texture!==null&&(u.depthNear>0&&(ae=u.depthNear),u.depthFar>0&&(ce=u.depthFar)),Y.near=Q.near=E.near=ae,Y.far=Q.far=E.far=ce,(Z!==Y.near||q!==Y.far)&&(a.updateRenderState({depthNear:Y.near,depthFar:Y.far}),Z=Y.near,q=Y.far),Y.layers.mask=j.layers.mask|6,E.layers.mask=Y.layers.mask&-5,Q.layers.mask=Y.layers.mask&-3;const Be=j.parent,Le=Y.cameras;De(Y,Be);for(let ye=0;ye<Le.length;ye++)De(Le[ye],Be);Le.length===2?Pe(Y,E,Q):Y.projectionMatrix.copy(E.projectionMatrix),Me(j,Y,Be)};function Me(j,ae,ce){ce===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=No*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=j)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(Y)},this.getCameraTexture=function(j){return f[j]};let Ve=null;function ct(j,ae){if(v=ae.getViewerPose(d||o),T=ae,v!==null){const ce=v.views;_!==null&&(n.setRenderTargetFramebuffer(R,_.framebuffer),n.setRenderTarget(R));let Be=!1;ce.length!==Y.cameras.length&&(Y.cameras.length=0,Be=!0);for(let Xe=0;Xe<ce.length;Xe++){const $e=ce[Xe];let Ze=null;if(_!==null)Ze=_.getViewport($e);else{const lt=g.getViewSubImage(p,$e);Ze=lt.viewport,Xe===0&&(n.setRenderTargetTextures(R,lt.colorTexture,lt.depthStencilTexture),n.setRenderTarget(R))}let Ne=D[Xe];Ne===void 0&&(Ne=new wn,Ne.layers.enable(Xe),Ne.viewport=new wt,D[Xe]=Ne),Ne.matrix.fromArray($e.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray($e.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Xe===0&&(Y.matrix.copy(Ne.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Be===!0&&Y.cameras.push(Ne)}const Le=a.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){g=i.getBinding();const Xe=g.getDepthInformation(ce[0]);Xe&&Xe.isValid&&Xe.texture&&u.init(Xe,a.renderState)}if(Le&&Le.includes("camera-access")&&y){n.state.unbindTexture(),g=i.getBinding();for(let Xe=0;Xe<ce.length;Xe++){const $e=ce[Xe].camera;if($e){let Ze=f[$e];Ze||(Ze=new ka,f[$e]=Ze);const Ne=g.getCameraImage($e);Ze.sourceTexture=Ne}}}}for(let ce=0;ce<F.length;ce++){const Be=I[ce],Le=F[ce];Be!==null&&Le!==void 0&&Le.update(Be,ae,d||o)}Ve&&Ve(j,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),T=null}const rt=new lo;rt.setAnimationLoop(ct),this.setAnimationLoop=function(j){Ve=j},this.dispose=function(){}}}const _n=new Ka,pp=new Kt;function hp(e,n){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,Xa(e)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function a(u,f,A,C,R){f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),g(u,f)):f.isMeshPhongMaterial?(r(u,f),v(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),p(u,f),f.isMeshPhysicalMaterial&&_(u,f,R)):f.isMeshMatcapMaterial?(r(u,f),T(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),y(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(o(u,f),f.isLineDashedMaterial&&c(u,f)):f.isPointsMaterial?l(u,f,A,C):f.isSpriteMaterial?d(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===It&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===It&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);const A=n.get(f),C=A.envMap,R=A.envMapRotation;C&&(u.envMap.value=C,_n.copy(R),_n.x*=-1,_n.y*=-1,_n.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_n.y*=-1,_n.z*=-1),u.envMapRotation.value.setFromMatrix4(pp.makeRotationFromEuler(_n)),u.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function o(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function c(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,A,C){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*A,u.scale.value=C*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function d(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function v(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function g(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function _(u,f,A){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===It&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=A.texture,u.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function T(u,f){f.matcap&&(u.matcap.value=f.matcap)}function y(u,f){const A=n.get(f).light;u.referencePosition.value.setFromMatrixPosition(A.matrixWorld),u.nearDistance.value=A.shadow.camera.near,u.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function mp(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,C){const R=C.program;i.uniformBlockBinding(A,R)}function d(A,C){let R=a[A.id];R===void 0&&(T(A),R=v(A),a[A.id]=R,A.addEventListener("dispose",u));const F=C.program;i.updateUBOMapping(A,F);const I=n.render.frame;r[A.id]!==I&&(p(A),r[A.id]=I)}function v(A){const C=g();A.__bindingPointIndex=C;const R=e.createBuffer(),F=A.__size,I=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,F,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,R),R}function g(){for(let A=0;A<c;A++)if(o.indexOf(A)===-1)return o.push(A),A;return ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){const C=a[A.id],R=A.uniforms,F=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let I=0,G=R.length;I<G;I++){const m=Array.isArray(R[I])?R[I]:[R[I]];for(let E=0,Q=m.length;E<Q;E++){const D=m[E];if(_(D,I,E,F)===!0){const Y=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let J=0;J<Z.length;J++){const k=Z[J],V=y(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,Y+q,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(A,C,R,F){const I=A.value,G=C+"_"+R;if(F[G]===void 0)return typeof I=="number"||typeof I=="boolean"?F[G]=I:F[G]=I.clone(),!0;{const m=F[G];if(typeof I=="number"||typeof I=="boolean"){if(m!==I)return F[G]=I,!0}else if(m.equals(I)===!1)return m.copy(I),!0}return!1}function T(A){const C=A.uniforms;let R=0;const F=16;for(let G=0,m=C.length;G<m;G++){const E=Array.isArray(C[G])?C[G]:[C[G]];for(let Q=0,D=E.length;Q<D;Q++){const Y=E[Q],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let q=0,J=Z.length;q<J;q++){const k=Z[q],V=y(k),se=R%F,de=se%V.boundary,Pe=se+de;R+=de,Pe!==0&&F-Pe<V.storage&&(R+=F-Pe),Y.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=R,R+=V.storage}}}const I=R%F;return I>0&&(R+=F-I),A.__size=R,A.__cache={},this}function y(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):st("WebGLRenderer: Unsupported uniform value type.",A),C}function u(A){const C=A.target;C.removeEventListener("dispose",u);const R=o.indexOf(C.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function f(){for(const A in a)e.deleteBuffer(a[A]);o=[],a={},r={}}return{bind:l,update:d,dispose:f}}const _p=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ht=null;function gp(){return Ht===null&&(Ht=new Fo(_p,16,16,Zn,ln),Ht.name="DFG_LUT",Ht.minFilter=Tt,Ht.magFilter=Tt,Ht.wrapS=gi,Ht.wrapT=gi,Ht.generateMipmaps=!1,Ht.needsUpdate=!0),Ht}class vp{constructor(n={}){const{canvas:t=wo(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:_=Wt}=n;this.isWebGLRenderer=!0;let T;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=i.getContextAttributes().alpha}else T=o;const y=_,u=new Set([Oa,Ba,Ga]),f=new Set([Wt,Mn,Si,$n,Ha,Va]),A=new Uint32Array(4),C=new Int32Array(4);let R=null,F=null;const I=[],G=[];let m=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let Q=!1;this._outputColorSpace=xn;let D=0,Y=0,Z=null,q=-1,J=null;const k=new wt,V=new wt;let se=null;const de=new tt(0);let Pe=0,De=t.width,Me=t.height,Ve=1,ct=null,rt=null;const j=new wt(0,0,De,Me),ae=new wt(0,0,De,Me);let ce=!1;const Be=new Ua;let Le=!1,ye=!1;const _t=new Kt,Xe=new He,$e=new wt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function lt(){return Z===null?Ve:1}let b=i;function ft(h,U){return t.getContext(h,U)}try{const h={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Po}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",at,!1),b===null){const U="webgl2";if(b=ft(U,h),b===null)throw ft(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw ht("WebGLRenderer: "+h.message),h}let qe,je,Ee,S,s,P,$,ee,K,ve,oe,Ce,Ie,ie,re,ge,xe,_e,We,w,le,te,fe;function ne(){qe=new vd(b),qe.init(),le=new cp(b,qe),je=new fd(b,qe,n,le),Ee=new op(b,qe),je.reversedDepthBuffer&&p&&Ee.buffers.depth.setReversed(!0),S=new xd(b),s=new Ku,P=new sp(b,qe,Ee,s,je,le,S),$=new gd(E),ee=new Rc(b),te=new cd(b,ee),K=new Sd(b,ee,S,te),ve=new Td(b,K,ee,te,S),_e=new Md(b,je,P),re=new dd(s),oe=new Xu(E,$,qe,je,te,re),Ce=new hp(E,s),Ie=new qu,ie=new ep(qe),xe=new sd(E,$,Ee,ve,T,l),ge=new ap(E,ve,je),fe=new mp(b,S,je,Ee),We=new ld(b,qe,S),w=new Ed(b,qe,S),S.programs=oe.programs,E.capabilities=je,E.extensions=qe,E.properties=s,E.renderLists=Ie,E.shadowMap=ge,E.state=Ee,E.info=S}ne(),y!==Wt&&(m=new Rd(y,t.width,t.height,a,r));const X=new up(E,b);this.xr=X,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=qe.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=qe.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(h){h!==void 0&&(Ve=h,this.setSize(De,Me,!1))},this.getSize=function(h){return h.set(De,Me)},this.setSize=function(h,U,z=!0){if(X.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}De=h,Me=U,t.width=Math.floor(h*Ve),t.height=Math.floor(U*Ve),z===!0&&(t.style.width=h+"px",t.style.height=U+"px"),m!==null&&m.setSize(t.width,t.height),this.setViewport(0,0,h,U)},this.getDrawingBufferSize=function(h){return h.set(De*Ve,Me*Ve).floor()},this.setDrawingBufferSize=function(h,U,z){De=h,Me=U,Ve=z,t.width=Math.floor(h*z),t.height=Math.floor(U*z),this.setViewport(0,0,h,U)},this.setEffects=function(h){if(y===Wt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let U=0;U<h.length;U++)if(h[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}m.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(k)},this.getViewport=function(h){return h.copy(j)},this.setViewport=function(h,U,z,H){h.isVector4?j.set(h.x,h.y,h.z,h.w):j.set(h,U,z,H),Ee.viewport(k.copy(j).multiplyScalar(Ve).round())},this.getScissor=function(h){return h.copy(ae)},this.setScissor=function(h,U,z,H){h.isVector4?ae.set(h.x,h.y,h.z,h.w):ae.set(h,U,z,H),Ee.scissor(V.copy(ae).multiplyScalar(Ve).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(h){Ee.setScissorTest(ce=h)},this.setOpaqueSort=function(h){ct=h},this.setTransparentSort=function(h){rt=h},this.getClearColor=function(h){return h.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(h=!0,U=!0,z=!0){let H=0;if(h){let O=!1;if(Z!==null){const he=Z.texture.format;O=u.has(he)}if(O){const he=Z.texture.type,Se=f.has(he),pe=xe.getClearColor(),Ae=xe.getClearAlpha(),be=pe.r,Ge=pe.g,ke=pe.b;Se?(A[0]=be,A[1]=Ge,A[2]=ke,A[3]=Ae,b.clearBufferuiv(b.COLOR,0,A)):(C[0]=be,C[1]=Ge,C[2]=ke,C[3]=Ae,b.clearBufferiv(b.COLOR,0,C))}else H|=b.COLOR_BUFFER_BIT}U&&(H|=b.DEPTH_BUFFER_BIT),z&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",at,!1),xe.dispose(),Ie.dispose(),ie.dispose(),s.dispose(),$.dispose(),ve.dispose(),te.dispose(),fe.dispose(),oe.dispose(),X.dispose(),X.removeEventListener("sessionstart",ti),X.removeEventListener("sessionend",ni),qt.stop()};function Te(h){h.preventDefault(),ur("WebGLRenderer: Context Lost."),Q=!0}function Oe(){ur("WebGLRenderer: Context Restored."),Q=!1;const h=S.autoReset,U=ge.enabled,z=ge.autoUpdate,H=ge.needsUpdate,O=ge.type;ne(),S.autoReset=h,ge.enabled=U,ge.autoUpdate=z,ge.needsUpdate=H,ge.type=O}function at(h){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function et(h){const U=h.target;U.removeEventListener("dispose",et),Ft(U)}function Ft(h){Ot(h),s.remove(h)}function Ot(h){const U=s.get(h).programs;U!==void 0&&(U.forEach(function(z){oe.releaseProgram(z)}),h.isShaderMaterial&&oe.releaseShaderCache(h))}this.renderBufferDirect=function(h,U,z,H,O,he){U===null&&(U=Ze);const Se=O.isMesh&&O.matrixWorld.determinant()<0,pe=Ti(h,U,z,H,O);Ee.setMaterial(H,Se);let Ae=z.index,be=1;if(H.wireframe===!0){if(Ae=K.getWireframeAttribute(z),Ae===void 0)return;be=2}const Ge=z.drawRange,ke=z.attributes.position;let we=Ge.start*be,nt=(Ge.start+Ge.count)*be;he!==null&&(we=Math.max(we,he.start*be),nt=Math.min(nt,(he.start+he.count)*be)),Ae!==null?(we=Math.max(we,0),nt=Math.min(nt,Ae.count)):ke!=null&&(we=Math.max(we,0),nt=Math.min(nt,ke.count));const dt=nt-we;if(dt<0||dt===1/0)return;te.setup(O,H,pe,z,Ae);let ut,it=We;if(Ae!==null&&(ut=ee.get(Ae),it=w,it.setIndex(ut)),O.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*lt()),it.setMode(b.LINES)):it.setMode(b.TRIANGLES);else if(O.isLine){let vt=H.linewidth;vt===void 0&&(vt=1),Ee.setLineWidth(vt*lt()),O.isLineSegments?it.setMode(b.LINES):O.isLineLoop?it.setMode(b.LINE_LOOP):it.setMode(b.LINE_STRIP)}else O.isPoints?it.setMode(b.POINTS):O.isSprite&&it.setMode(b.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ya("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))it.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const vt=O._multiDrawStarts,Re=O._multiDrawCounts,At=O._multiDrawCount,Qe=Ae?ee.get(Ae).bytesPerElement:1,Rt=s.get(H).currentProgram.getUniforms();for(let yt=0;yt<At;yt++)Rt.setValue(b,"_gl_DrawID",yt),it.render(vt[yt]/Qe,Re[yt])}else if(O.isInstancedMesh)it.renderInstances(we,dt,O.count);else if(z.isInstancedBufferGeometry){const vt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Re=Math.min(z.instanceCount,vt);it.renderInstances(we,dt,Re)}else it.render(we,dt)};function Jn(h,U,z){h.transparent===!0&&h.side===zt&&h.forceSinglePass===!1?(h.side=It,h.needsUpdate=!0,fn(h,U,z),h.side=In,h.needsUpdate=!0,fn(h,U,z),h.side=zt):fn(h,U,z)}this.compile=function(h,U,z=null){z===null&&(z=h),F=ie.get(z),F.init(U),G.push(F),z.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(F.pushLight(O),O.castShadow&&F.pushShadow(O))}),h!==z&&h.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(F.pushLight(O),O.castShadow&&F.pushShadow(O))}),F.setupLights();const H=new Set;return h.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const he=O.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const pe=he[Se];Jn(pe,z,O),H.add(pe)}else Jn(he,z,O),H.add(he)}),F=G.pop(),H},this.compileAsync=function(h,U,z=null){const H=this.compile(h,U,z);return new Promise(O=>{function he(){if(H.forEach(function(Se){s.get(Se).currentProgram.isReady()&&H.delete(Se)}),H.size===0){O(h);return}setTimeout(he,10)}qe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Fn=null;function ei(h){Fn&&Fn(h)}function ti(){qt.stop()}function ni(){qt.start()}const qt=new lo;qt.setAnimationLoop(ei),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(h){Fn=h,X.setAnimationLoop(h),h===null?qt.stop():qt.start()},X.addEventListener("sessionstart",ti),X.addEventListener("sessionend",ni),this.render=function(h,U){if(U!==void 0&&U.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;const z=X.enabled===!0&&X.isPresenting===!0,H=m!==null&&(Z===null||z)&&m.begin(E,Z);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(m===null||m.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),h.isScene===!0&&h.onBeforeRender(E,h,U,Z),F=ie.get(h,G.length),F.init(U),G.push(F),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Be.setFromProjectionMatrix(_t,pr,U.reversedDepth),ye=this.localClippingEnabled,Le=re.init(this.clippingPlanes,ye),R=Ie.get(h,I.length),R.init(),I.push(R),X.enabled===!0&&X.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&On(Se,U,-1/0,E.sortObjects)}On(h,U,0,E.sortObjects),R.finish(),E.sortObjects===!0&&R.sort(ct,rt),Ne=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ne&&xe.addToRenderList(R,h),this.info.render.frame++,Le===!0&&re.beginShadows();const O=F.state.shadowsArray;if(ge.render(O,h,U),Le===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&m.hasRenderPass())===!1){const Se=R.opaque,pe=R.transmissive;if(F.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(pe.length>0)for(let be=0,Ge=Ae.length;be<Ge;be++){const ke=Ae[be];ii(Se,pe,h,ke)}Ne&&xe.render(h);for(let be=0,Ge=Ae.length;be<Ge;be++){const ke=Ae[be];Bn(R,h,ke,ke.viewport)}}else pe.length>0&&ii(Se,pe,h,U),Ne&&xe.render(h),Bn(R,h,U)}Z!==null&&Y===0&&(P.updateMultisampleRenderTarget(Z),P.updateRenderTargetMipmap(Z)),H&&m.end(E),h.isScene===!0&&h.onAfterRender(E,h,U),te.resetDefaultState(),q=-1,J=null,G.pop(),G.length>0?(F=G[G.length-1],Le===!0&&re.setGlobalState(E.clippingPlanes,F.state.camera)):F=null,I.pop(),I.length>0?R=I[I.length-1]:R=null};function On(h,U,z,H){if(h.visible===!1)return;if(h.layers.test(U.layers)){if(h.isGroup)z=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(U);else if(h.isLight)F.pushLight(h),h.castShadow&&F.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Be.intersectsSprite(h)){H&&$e.setFromMatrixPosition(h.matrixWorld).applyMatrix4(_t);const Se=ve.update(h),pe=h.material;pe.visible&&R.push(h,Se,pe,z,$e.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Be.intersectsObject(h))){const Se=ve.update(h),pe=h.material;if(H&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),$e.copy(h.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),$e.copy(Se.boundingSphere.center)),$e.applyMatrix4(h.matrixWorld).applyMatrix4(_t)),Array.isArray(pe)){const Ae=Se.groups;for(let be=0,Ge=Ae.length;be<Ge;be++){const ke=Ae[be],we=pe[ke.materialIndex];we&&we.visible&&R.push(h,Se,we,z,$e.z,ke)}}else pe.visible&&R.push(h,Se,pe,z,$e.z,null)}}const he=h.children;for(let Se=0,pe=he.length;Se<pe;Se++)On(he[Se],U,z,H)}function Bn(h,U,z,H){const{opaque:O,transmissive:he,transparent:Se}=h;F.setupLightsView(z),Le===!0&&re.setGlobalState(E.clippingPlanes,z),H&&Ee.viewport(k.copy(H)),O.length>0&&Tn(O,U,z),he.length>0&&Tn(he,U,z),Se.length>0&&Tn(Se,U,z),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ii(h,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[H.id]===void 0){const we=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[H.id]=new Xt(1,1,{generateMipmaps:!0,type:we?ln:Wt,minFilter:on,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const he=F.state.transmissionRenderTarget[H.id],Se=H.viewport||k;he.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const pe=E.getRenderTarget(),Ae=E.getActiveCubeFace(),be=E.getActiveMipmapLevel();E.setRenderTarget(he),E.getClearColor(de),Pe=E.getClearAlpha(),Pe<1&&E.setClearColor(16777215,.5),E.clear(),Ne&&xe.render(z);const Ge=E.toneMapping;E.toneMapping=Bt;const ke=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),F.setupLightsView(H),Le===!0&&re.setGlobalState(E.clippingPlanes,H),Tn(h,z,H),P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he),qe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let nt=0,dt=U.length;nt<dt;nt++){const ut=U[nt],{object:it,geometry:vt,material:Re,group:At}=ut;if(Re.side===zt&&it.layers.test(H.layers)){const Qe=Re.side;Re.side=It,Re.needsUpdate=!0,Jt(it,z,H,vt,Re,At),Re.side=Qe,Re.needsUpdate=!0,we=!0}}we===!0&&(P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he))}E.setRenderTarget(pe,Ae,be),E.setClearColor(de,Pe),ke!==void 0&&(H.viewport=ke),E.toneMapping=Ge}function Tn(h,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let O=0,he=h.length;O<he;O++){const Se=h[O],{object:pe,geometry:Ae,group:be}=Se;let Ge=Se.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),pe.layers.test(z.layers)&&Jt(pe,U,z,Ae,Ge,be)}}function Jt(h,U,z,H,O,he){h.onBeforeRender(E,U,z,H,O,he),h.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),O.onBeforeRender(E,U,z,H,h,he),O.transparent===!0&&O.side===zt&&O.forceSinglePass===!1?(O.side=It,O.needsUpdate=!0,E.renderBufferDirect(z,U,H,O,h,he),O.side=In,O.needsUpdate=!0,E.renderBufferDirect(z,U,H,O,h,he),O.side=zt):E.renderBufferDirect(z,U,H,O,h,he),h.onAfterRender(E,U,z,H,O,he)}function fn(h,U,z){U.isScene!==!0&&(U=Ze);const H=s.get(h),O=F.state.lights,he=F.state.shadowsArray,Se=O.state.version,pe=oe.getParameters(h,O.state,he,U,z),Ae=oe.getProgramCacheKey(pe);let be=H.programs;H.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ge=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;H.envMap=$.get(h.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&h.envMap===null?U.environmentRotation:h.envMapRotation,be===void 0&&(h.addEventListener("dispose",et),be=new Map,H.programs=be);let ke=be.get(Ae);if(ke!==void 0){if(H.currentProgram===ke&&H.lightsStateVersion===Se)return ri(h,pe),ke}else pe.uniforms=oe.getUniforms(h),h.onBeforeCompile(pe,E),ke=oe.acquireProgram(pe,Ae),be.set(Ae,ke),H.uniforms=pe.uniforms;const we=H.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(we.clippingPlanes=re.uniform),ri(h,pe),H.needsLights=ai(h),H.lightsStateVersion=Se,H.needsLights&&(we.ambientLightColor.value=O.state.ambient,we.lightProbe.value=O.state.probe,we.directionalLights.value=O.state.directional,we.directionalLightShadows.value=O.state.directionalShadow,we.spotLights.value=O.state.spot,we.spotLightShadows.value=O.state.spotShadow,we.rectAreaLights.value=O.state.rectArea,we.ltc_1.value=O.state.rectAreaLTC1,we.ltc_2.value=O.state.rectAreaLTC2,we.pointLights.value=O.state.point,we.pointLightShadows.value=O.state.pointShadow,we.hemisphereLights.value=O.state.hemi,we.directionalShadowMatrix.value=O.state.directionalShadowMatrix,we.spotLightMatrix.value=O.state.spotLightMatrix,we.spotLightMap.value=O.state.spotLightMap,we.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=ke,H.uniformsList=null,ke}function Gn(h){if(h.uniformsList===null){const U=h.currentProgram.getUniforms();h.uniformsList=mi.seqWithValue(U.seq,h.uniforms)}return h.uniformsList}function ri(h,U){const z=s.get(h);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Ti(h,U,z,H,O){U.isScene!==!0&&(U=Ze),P.resetTextureUnits();const he=U.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,pe=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ut,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,be=$.get(H.envMap||Se,Ae),Ge=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,ke=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!z.morphAttributes.position,nt=!!z.morphAttributes.normal,dt=!!z.morphAttributes.color;let ut=Bt;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ut=E.toneMapping);const it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=it!==void 0?it.length:0,Re=s.get(H),At=F.state.lights;if(Le===!0&&(ye===!0||h!==J)){const W=h===J&&H.id===q;re.setState(H,h,W)}let Qe=!1;H.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==At.state.version||Re.outputColorSpace!==pe||O.isBatchedMesh&&Re.batching===!1||!O.isBatchedMesh&&Re.batching===!0||O.isBatchedMesh&&Re.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Re.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Re.instancing===!1||!O.isInstancedMesh&&Re.instancing===!0||O.isSkinnedMesh&&Re.skinning===!1||!O.isSkinnedMesh&&Re.skinning===!0||O.isInstancedMesh&&Re.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Re.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Re.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Re.instancingMorph===!1&&O.morphTexture!==null||Re.envMap!==be||H.fog===!0&&Re.fog!==he||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==ke||Re.morphTargets!==we||Re.morphNormals!==nt||Re.morphColors!==dt||Re.toneMapping!==ut||Re.morphTargetsCount!==vt)&&(Qe=!0):(Qe=!0,Re.__version=H.version);let Rt=Re.currentProgram;Qe===!0&&(Rt=fn(H,U,O));let yt=!1,x=!1,B=!1;const N=Rt.getUniforms(),M=Re.uniforms;if(Ee.useProgram(Rt.program)&&(yt=!0,x=!0,B=!0),H.id!==q&&(q=H.id,x=!0),yt||J!==h){Ee.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),N.setValue(b,"projectionMatrix",h.projectionMatrix),N.setValue(b,"viewMatrix",h.matrixWorldInverse);const ue=N.map.cameraPosition;ue!==void 0&&ue.setValue(b,Xe.setFromMatrixPosition(h.matrixWorld)),je.logarithmicDepthBuffer&&N.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&N.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),J!==h&&(J=h,x=!0,B=!0)}if(Re.needsLights&&(At.state.directionalShadowMap.length>0&&N.setValue(b,"directionalShadowMap",At.state.directionalShadowMap,P),At.state.spotShadowMap.length>0&&N.setValue(b,"spotShadowMap",At.state.spotShadowMap,P),At.state.pointShadowMap.length>0&&N.setValue(b,"pointShadowMap",At.state.pointShadowMap,P)),O.isSkinnedMesh){N.setOptional(b,O,"bindMatrix"),N.setOptional(b,O,"bindMatrixInverse");const W=O.skeleton;W&&(W.boneTexture===null&&W.computeBoneTexture(),N.setValue(b,"boneTexture",W.boneTexture,P))}O.isBatchedMesh&&(N.setOptional(b,O,"batchingTexture"),N.setValue(b,"batchingTexture",O._matricesTexture,P),N.setOptional(b,O,"batchingIdTexture"),N.setValue(b,"batchingIdTexture",O._indirectTexture,P),N.setOptional(b,O,"batchingColorTexture"),O._colorsTexture!==null&&N.setValue(b,"batchingColorTexture",O._colorsTexture,P));const L=z.morphAttributes;if((L.position!==void 0||L.normal!==void 0||L.color!==void 0)&&_e.update(O,z,Rt),(x||Re.receiveShadow!==O.receiveShadow)&&(Re.receiveShadow=O.receiveShadow,N.setValue(b,"receiveShadow",O.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(M.envMapIntensity.value=U.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=gp()),x&&(N.setValue(b,"toneMappingExposure",E.toneMappingExposure),Re.needsLights&&Ai(M,B),he&&H.fog===!0&&Ce.refreshFogUniforms(M,he),Ce.refreshMaterialUniforms(M,H,Ve,Me,F.state.transmissionRenderTarget[h.id]),mi.upload(b,Gn(Re),M,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(mi.upload(b,Gn(Re),M,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&N.setValue(b,"center",O.center),N.setValue(b,"modelViewMatrix",O.modelViewMatrix),N.setValue(b,"normalMatrix",O.normalMatrix),N.setValue(b,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const W=H.uniformsGroups;for(let ue=0,Ue=W.length;ue<Ue;ue++){const Fe=W[ue];fe.update(Fe,Rt),fe.bind(Fe,Rt)}}return Rt}function Ai(h,U){h.ambientLightColor.needsUpdate=U,h.lightProbe.needsUpdate=U,h.directionalLights.needsUpdate=U,h.directionalLightShadows.needsUpdate=U,h.pointLights.needsUpdate=U,h.pointLightShadows.needsUpdate=U,h.spotLights.needsUpdate=U,h.spotLightShadows.needsUpdate=U,h.rectAreaLights.needsUpdate=U,h.hemisphereLights.needsUpdate=U}function ai(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(h,U,z){const H=s.get(h);H.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=U,s.get(h.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,U){const z=s.get(h);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Ri=b.createFramebuffer();this.setRenderTarget=function(h,U=0,z=0){Z=h,D=U,Y=z;let H=null,O=!1,he=!1;if(h){const pe=s.get(h);if(pe.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(b.FRAMEBUFFER,pe.__webglFramebuffer),k.copy(h.viewport),V.copy(h.scissor),se=h.scissorTest,Ee.viewport(k),Ee.scissor(V),Ee.setScissorTest(se),q=-1;return}else if(pe.__webglFramebuffer===void 0)P.setupRenderTarget(h);else if(pe.__hasExternalTextures)P.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ge=h.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&s.has(Ge)&&(h.width!==Ge.image.width||h.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(h)}}const Ae=h.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(he=!0);const be=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(be[U])?H=be[U][z]:H=be[U],O=!0):h.samples>0&&P.useMultisampledRTT(h)===!1?H=s.get(h).__webglMultisampledFramebuffer:Array.isArray(be)?H=be[z]:H=be,k.copy(h.viewport),V.copy(h.scissor),se=h.scissorTest}else k.copy(j).multiplyScalar(Ve).floor(),V.copy(ae).multiplyScalar(Ve).floor(),se=ce;if(z!==0&&(H=Ri),Ee.bindFramebuffer(b.FRAMEBUFFER,H)&&Ee.drawBuffers(h,H),Ee.viewport(k),Ee.scissor(V),Ee.setScissorTest(se),O){const pe=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,z)}else if(he){const pe=U;for(let Ae=0;Ae<h.textures.length;Ae++){const be=s.get(h.textures[Ae]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ae,be.__webglTexture,z,pe)}}else if(h!==null&&z!==0){const pe=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,pe.__webglTexture,z)}q=-1},this.readRenderTargetPixels=function(h,U,z,H,O,he,Se,pe=0){if(!(h&&h.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){Ee.bindFramebuffer(b.FRAMEBUFFER,Ae);try{const be=h.textures[pe],Ge=be.format,ke=be.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+pe),!je.textureFormatReadable(Ge)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ke)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=h.width-H&&z>=0&&z<=h.height-O&&b.readPixels(U,z,H,O,le.convert(Ge),le.convert(ke),he)}finally{const be=Z!==null?s.get(Z).__webglFramebuffer:null;Ee.bindFramebuffer(b.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(h,U,z,H,O,he,Se,pe=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(U>=0&&U<=h.width-H&&z>=0&&z<=h.height-O){Ee.bindFramebuffer(b.FRAMEBUFFER,Ae);const be=h.textures[pe],Ge=be.format,ke=be.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+pe),!je.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.bufferData(b.PIXEL_PACK_BUFFER,he.byteLength,b.STREAM_READ),b.readPixels(U,z,H,O,le.convert(Ge),le.convert(ke),0);const nt=Z!==null?s.get(Z).__webglFramebuffer:null;Ee.bindFramebuffer(b.FRAMEBUFFER,nt);const dt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Do(b,dt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,he),b.deleteBuffer(we),b.deleteSync(dt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,U=null,z=0){const H=Math.pow(2,-z),O=Math.floor(h.image.width*H),he=Math.floor(h.image.height*H),Se=U!==null?U.x:0,pe=U!==null?U.y:0;P.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,z,0,0,Se,pe,O,he),Ee.unbindTexture()};const bi=b.createFramebuffer(),oi=b.createFramebuffer();this.copyTextureToTexture=function(h,U,z=null,H=null,O=0,he=0){let Se,pe,Ae,be,Ge,ke,we,nt,dt;const ut=h.isCompressedTexture?h.mipmaps[he]:h.image;if(z!==null)Se=z.max.x-z.min.x,pe=z.max.y-z.min.y,Ae=z.isBox3?z.max.z-z.min.z:1,be=z.min.x,Ge=z.min.y,ke=z.isBox3?z.min.z:0;else{const M=Math.pow(2,-O);Se=Math.floor(ut.width*M),pe=Math.floor(ut.height*M),h.isDataArrayTexture?Ae=ut.depth:h.isData3DTexture?Ae=Math.floor(ut.depth*M):Ae=1,be=0,Ge=0,ke=0}H!==null?(we=H.x,nt=H.y,dt=H.z):(we=0,nt=0,dt=0);const it=le.convert(U.format),vt=le.convert(U.type);let Re;U.isData3DTexture?(P.setTexture3D(U,0),Re=b.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Re=b.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Re=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,U.unpackAlignment);const At=b.getParameter(b.UNPACK_ROW_LENGTH),Qe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Rt=b.getParameter(b.UNPACK_SKIP_PIXELS),yt=b.getParameter(b.UNPACK_SKIP_ROWS),x=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ut.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ut.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,be),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ge),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ke);const B=h.isDataArrayTexture||h.isData3DTexture,N=U.isDataArrayTexture||U.isData3DTexture;if(h.isDepthTexture){const M=s.get(h),L=s.get(U),W=s.get(M.__renderTarget),ue=s.get(L.__renderTarget);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,W.__webglFramebuffer),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ue=0;Ue<Ae;Ue++)B&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(h).__webglTexture,O,ke+Ue),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(U).__webglTexture,he,dt+Ue)),b.blitFramebuffer(be,Ge,Se,pe,we,nt,Se,pe,b.DEPTH_BUFFER_BIT,b.NEAREST);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(O!==0||h.isRenderTargetTexture||s.has(h)){const M=s.get(h),L=s.get(U);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,bi),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,oi);for(let W=0;W<Ae;W++)B?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,M.__webglTexture,O,ke+W):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,M.__webglTexture,O),N?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,L.__webglTexture,he,dt+W):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,L.__webglTexture,he),O!==0?b.blitFramebuffer(be,Ge,Se,pe,we,nt,Se,pe,b.COLOR_BUFFER_BIT,b.NEAREST):N?b.copyTexSubImage3D(Re,he,we,nt,dt+W,be,Ge,Se,pe):b.copyTexSubImage2D(Re,he,we,nt,be,Ge,Se,pe);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else N?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(Re,he,we,nt,dt,Se,pe,Ae,it,vt,ut.data):U.isCompressedArrayTexture?b.compressedTexSubImage3D(Re,he,we,nt,dt,Se,pe,Ae,it,ut.data):b.texSubImage3D(Re,he,we,nt,dt,Se,pe,Ae,it,vt,ut):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,he,we,nt,Se,pe,it,vt,ut.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,he,we,nt,ut.width,ut.height,it,ut.data):b.texSubImage2D(b.TEXTURE_2D,he,we,nt,Se,pe,it,vt,ut);b.pixelStorei(b.UNPACK_ROW_LENGTH,At),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Qe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Rt),b.pixelStorei(b.UNPACK_SKIP_ROWS,yt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,x),he===0&&U.generateMipmaps&&b.generateMipmap(Re),Ee.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&P.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?P.setTextureCube(h,0):h.isData3DTexture?P.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?P.setTexture2DArray(h,0):P.setTexture2D(h,0),Ee.unbindTexture()},this.resetState=function(){D=0,Y=0,Z=null,Ee.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(n),t.unpackColorSpace=mt._getUnpackColorSpace()}}function ba(e,n){if(n===Ws)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===$i||n===no){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)o.push(l);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===$i)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Sp(e){const n=new Map,t=new Map,i=e.clone();return _o(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function _o(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)_o(e.children[i],n.children[i],t)}class Ep extends zs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Ca(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ca(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bp(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const d=qn.extractUrlBase(n);o=qn.resolveURL(d,this.path)}else o=qn.extractUrlBase(n);this.manager.itemStart(n);const c=function(d){a?a(d):console.error(d),r.manager.itemError(n),r.manager.itemEnd(n)},l=new io(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(d){try{r.parse(d,o,function(v){t(v),r.manager.itemEnd(n)},c)}catch(v){c(v)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},c={},l=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===go){try{o[Ye.KHR_BINARY_GLTF]=new Gp(n)}catch(g){a&&a(g);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new Qp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let v=0;v<this.pluginCallbacks.length;v++){const g=this.pluginCallbacks[v](d);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,o[g.name]=!0}if(r.extensionsUsed)for(let v=0;v<r.extensionsUsed.length;++v){const g=r.extensionsUsed[v],p=r.extensionsRequired||[];switch(g){case Ye.KHR_MATERIALS_UNLIT:o[g]=new Tp;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[g]=new Hp(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[g]=new Vp;break;case Ye.KHR_MESH_QUANTIZATION:o[g]=new kp;break;default:p.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}d.setExtensions(o),d.setPlugins(c),d.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function xp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function gt(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Mp{constructor(n){this.parser=n,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let d;const v=new tt(16777215);l.color!==void 0&&v.setRGB(l.color[0],l.color[1],l.color[2],Ut);const g=l.range!==void 0?l.range:0;switch(l.type){case"directional":d=new hi(v),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Ks(v),d.distance=g;break;case"spot":d=new Xs(v),d.distance=g,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,d.angle=l.spot.outerConeAngle,d.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return d.position.set(0,0,0),Vt(d,l),l.intensity!==void 0&&(d.intensity=l.intensity),d.name=t.createUniqueName(l.name||"light_"+n),a=Promise.resolve(d),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(l){return i._getNodeRef(t.cache,c,l)})}}class Tp{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(n,t,i){const a=[];n.color=new tt(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Ut),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,xn))}return Promise.all(a)}}class Ap{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Rp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xt(r,r)}return Promise.all(a)}}class bp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Cp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Lp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new tt(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ut)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,xn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class wp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Pp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new tt().setRGB(r[0],r[1],r[2],Ut),Promise.all(a)}}class Dp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class Ip{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new tt().setRGB(r[0],r[1],r[2],Ut),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,xn)),Promise.all(a)}}class Up{constructor(n){this.parser=n,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class yp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return gt(this.parser,n,this.name)!==null?Yt:null}extendMaterialParams(n,t){const i=gt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Np{constructor(n){this.parser=n,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class Fp{constructor(n){this.parser=n,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let l=i.textureLoader;if(c.uri){const d=i.options.manager.getHandler(c.uri);d!==null&&(l=d)}return i.loadTextureImage(n,o.source,l)}}class Op{constructor(n){this.parser=n,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let l=i.textureLoader;if(c.uri){const d=i.options.manager.getHandler(c.uri);d!==null&&(l=d)}return i.loadTextureImage(n,o.source,l)}}class Ca{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){const l=a.byteOffset||0,d=a.byteLength||0,v=a.count,g=a.byteStride,p=new Uint8Array(c,l,d);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(v,g,p,a.mode,a.filter).then(function(_){return _.buffer}):o.ready.then(function(){const _=new ArrayBuffer(v*g);return o.decodeGltfBuffer(new Uint8Array(_),v,g,p,a.mode,a.filter),_})})}else return null}}class Bp{constructor(n){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const d of a.primitives)if(d.mode!==Nt.TRIANGLES&&d.mode!==Nt.TRIANGLE_STRIP&&d.mode!==Nt.TRIANGLE_FAN&&d.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],l={};for(const d in o)c.push(this.parser.getDependency("accessor",o[d]).then(v=>(l[d]=v,l[d])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(d=>{const v=d.pop(),g=v.isGroup?v.children:[v],p=d[0].count,_=[];for(const T of g){const y=new Kt,u=new He,f=new an,A=new He(1,1,1),C=new Ys(T.geometry,T.material,p);for(let R=0;R<p;R++)l.TRANSLATION&&u.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,R),l.SCALE&&A.fromBufferAttribute(l.SCALE,R),C.setMatrixAt(R,y.compose(u,f,A));for(const R in l)if(R==="_COLOR_0"){const F=l[R];C.instanceColor=new qs(F.array,F.itemSize,F.normalized)}else R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"&&T.geometry.setAttribute(R,l[R]);ro.prototype.copy.call(C,T),this.parser.assignFinalMaterial(C),_.push(C)}return v.isGroup?(v.clear(),v.add(..._),v):_[0]}))}}const go="glTF",zn=12,La={JSON:1313821514,BIN:5130562};class Gp{constructor(n){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,zn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==go)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-zn,r=new DataView(n,zn);let o=0;for(;o<a;){const c=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===La.JSON){const d=new Uint8Array(n,zn+o,c);this.content=i.decode(d)}else if(l===La.BIN){const d=zn+o;this.body=n.slice(d,d+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},l={},d={};for(const v in o){const g=Qi[v]||v.toLowerCase();c[g]=o[v]}for(const v in n.attributes){const g=Qi[v]||v.toLowerCase();if(o[v]!==void 0){const p=i.accessors[n.attributes[v]],_=Dn[p.componentType];d[g]=_.name,l[g]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(v){return new Promise(function(g,p){a.decodeDracoFile(v,function(_){for(const T in _.attributes){const y=_.attributes[T],u=l[T];u!==void 0&&(y.normalized=u)}g(_)},c,d,Ut,p)})})}}class Vp{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class kp{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}}class vo extends dc{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=c*2,d=c*3,v=a-t,g=(i-t)/v,p=g*g,_=p*g,T=n*d,y=T-d,u=-2*_+3*p,f=_-p,A=1-u,C=f-p+g;for(let R=0;R!==c;R++){const F=o[y+R+c],I=o[y+R+l]*v,G=o[T+R+c],m=o[T+R]*v;r[R]=A*F+C*I+u*G+f*m}return r}}const Wp=new an;class zp extends vo{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return Wp.fromArray(r).normalize().toArray(r),r}}const Nt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Dn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wa={9728:Zt,9729:Tt,9984:Fa,9985:di,9986:Xn,9987:on},Pa={33071:gi,33648:Na,10497:vi},ki={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xp={CUBICSPLINE:void 0,LINEAR:so,STEP:lc},Wi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Kp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ao({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),e.DefaultMaterial}function gn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Vt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Yp(e,n,t){let i=!1,a=!1,r=!1;for(let d=0,v=n.length;d<v;d++){const g=n[d];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(a=!0),g.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],c=[],l=[];for(let d=0,v=n.length;d<v;d++){const g=n[d];if(i){const p=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):e.attributes.position;o.push(p)}if(a){const p=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):e.attributes.normal;c.push(p)}if(r){const p=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):e.attributes.color;l.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(d){const v=d[0],g=d[1],p=d[2];return i&&(e.morphAttributes.position=v),a&&(e.morphAttributes.normal=g),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function qp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $p(e){let n;const t=e.extensions&&e.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+zi(t.attributes):n=e.indices+":"+zi(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+zi(e.targets[i]);return n}function zi(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Ji(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jp=new Kt;class Qp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new xp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const l=c.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new $s(this.options.manager):this.textureLoader=new Zs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return gn(r,c,a),Vt(c,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(c)})).then(function(){for(const l of c.scenes)l.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let c=0,l=o.length;c<l;c++)n[o[c]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,c)=>{const l=this.associations.get(o);l!=null&&this.associations.set(c,l);for(const[d,v]of o.children.entries())r(v,c.children[d])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(qn.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=ki[a.type],c=Dn[a.componentType],l=a.normalized===!0,d=new c(a.count*o);return Promise.resolve(new En(d,o,l))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const c=o[0],l=ki[a.type],d=Dn[a.componentType],v=d.BYTES_PER_ELEMENT,g=v*l,p=a.byteOffset||0,_=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,T=a.normalized===!0;let y,u;if(_&&_!==g){const f=Math.floor(p/_),A="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+f+":"+a.count;let C=t.cache.get(A);C||(y=new d(c,f*_,a.count*_/v),C=new js(y,_/v),t.cache.add(A,C)),u=new fc(C,l,p%_/v,T)}else c===null?y=new d(a.count*l):y=new d(c,p,a.count*l),u=new En(y,l,T);if(a.sparse!==void 0){const f=ki.SCALAR,A=Dn[a.sparse.indices.componentType],C=a.sparse.indices.byteOffset||0,R=a.sparse.values.byteOffset||0,F=new A(o[1],C,a.sparse.count*f),I=new d(o[2],R,a.sparse.count*l);c!==null&&(u=new En(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let G=0,m=F.length;G<m;G++){const E=F[G];if(u.setX(E,I[G*l]),l>=2&&u.setY(E,I[G*l+1]),l>=3&&u.setZ(E,I[G*l+2]),l>=4&&u.setW(E,I[G*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=T}return u})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let c=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(c=l)}return this.loadTextureImage(n,r,c)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],c=r.images[t],l=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const d=this.loadImageSource(t,i).then(function(v){v.flipY=!1,v.name=o.name||c.name||"",v.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(v.name=c.uri);const p=(r.samplers||{})[o.sampler]||{};return v.magFilter=wa[p.magFilter]||Tt,v.minFilter=wa[p.minFilter]||on,v.wrapS=Pa[p.wrapS]||vi,v.wrapT=Pa[p.wrapT]||vi,v.generateMipmaps=!v.isCompressedTexture&&v.minFilter!==Zt&&v.minFilter!==Tt,a.associations.set(v,{textures:n}),v}).catch(function(){return null});return this.textureCache[l]=d,d}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(g=>g.clone());const o=a.images[n],c=self.URL||self.webkitURL;let l=o.uri||"",d=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(g){d=!0;const p=new Blob([g],{type:o.mimeType});return l=c.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const v=Promise.resolve(l).then(function(g){return new Promise(function(p,_){let T=p;t.isImageBitmapLoader===!0&&(T=function(y){const u=new qi(y);u.needsUpdate=!0,p(u)}),t.load(qn.resolveURL(g,r.path),T,void 0,_)})}).then(function(g){return d===!0&&c.revokeObjectURL(l),Vt(g,o),g.userData.mimeType=o.mimeType||Zp(o.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),g});return this.sourceCache[n]=v,v}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const l=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,l)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let l=this.cache.get(c);l||(l=new Qs,Ni.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(c,l)),i=l}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let l=this.cache.get(c);l||(l=new Js,Ni.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(c,l)),i=l}if(a||r||o){let c="ClonedMaterial:"+i.uuid+":";a&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let l=this.cache.get(c);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(c,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return ao}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const c={},l=r.extensions||{},d=[];if(l[Ye.KHR_MATERIALS_UNLIT]){const g=a[Ye.KHR_MATERIALS_UNLIT];o=g.getMaterialType(),d.push(g.extendParams(c,r,t))}else{const g=r.pbrMetallicRoughness||{};if(c.color=new tt(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const p=g.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Ut),c.opacity=p[3]}g.baseColorTexture!==void 0&&d.push(t.assignTexture(c,"map",g.baseColorTexture,xn)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),d.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),d.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}r.doubleSided===!0&&(c.side=zt);const v=r.alphaMode||Wi.OPAQUE;if(v===Wi.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,v===Wi.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Sn&&(d.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new xt(1,1),r.normalTexture.scale!==void 0)){const g=r.normalTexture.scale;c.normalScale.set(g,g)}if(r.occlusionTexture!==void 0&&o!==Sn&&(d.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Sn){const g=r.emissiveFactor;c.emissive=new tt().setRGB(g[0],g[1],g[2],Ut)}return r.emissiveTexture!==void 0&&o!==Sn&&d.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,xn)),Promise.all(d).then(function(){const g=new o(c);return r.name&&(g.name=r.name),Vt(g,r),t.associations.set(g,{materials:n}),r.extensions&&gn(a,g,r),g})}createUniqueName(n){const t=ec.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(c){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(l){return Da(l,c,t)})}const o=[];for(let c=0,l=n.length;c<l;c++){const d=n[c],v=$p(d),g=a[v];if(g)o.push(g.promise);else{let p;d.extensions&&d.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?p=r(d):p=Da(new Qn,d,t),a[v]={primitive:d,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,c=[];for(let l=0,d=o.length;l<d;l++){const v=o[l].material===void 0?Kp(this.cache):this.getDependency("material",o[l].material);c.push(v)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(l){const d=l.slice(0,l.length-1),v=l[l.length-1],g=[];for(let _=0,T=v.length;_<T;_++){const y=v[_],u=o[_];let f;const A=d[_];if(u.mode===Nt.TRIANGLES||u.mode===Nt.TRIANGLE_STRIP||u.mode===Nt.TRIANGLE_FAN||u.mode===void 0)f=r.isSkinnedMesh===!0?new tc(y,A):new Gt(y,A),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),u.mode===Nt.TRIANGLE_STRIP?f.geometry=ba(f.geometry,no):u.mode===Nt.TRIANGLE_FAN&&(f.geometry=ba(f.geometry,$i));else if(u.mode===Nt.LINES)f=new nc(y,A);else if(u.mode===Nt.LINE_STRIP)f=new ic(y,A);else if(u.mode===Nt.LINE_LOOP)f=new rc(y,A);else if(u.mode===Nt.POINTS)f=new ac(y,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(f.geometry.morphAttributes).length>0&&qp(f,r),f.name=t.createUniqueName(r.name||"mesh_"+n),Vt(f,r),u.extensions&&gn(a,f,u),t.assignFinalMaterial(f),g.push(f)}for(let _=0,T=g.length;_<T;_++)t.associations.set(g[_],{meshes:n,primitives:_});if(g.length===1)return r.extensions&&gn(a,g[0],r),g[0];const p=new Pn;r.extensions&&gn(a,p,r),t.associations.set(p,{meshes:n});for(let _=0,T=g.length;_<T;_++)p.add(g[_]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new wn(oo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new er(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Vt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,c=[],l=[];for(let d=0,v=o.length;d<v;d++){const g=o[d];if(g){c.push(g);const p=new Kt;r!==null&&p.fromArray(r.array,d*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new oc(c,l)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],c=[],l=[],d=[],v=[];for(let g=0,p=a.channels.length;g<p;g++){const _=a.channels[g],T=a.samplers[_.sampler],y=_.target,u=y.node,f=a.parameters!==void 0?a.parameters[T.input]:T.input,A=a.parameters!==void 0?a.parameters[T.output]:T.output;y.node!==void 0&&(o.push(this.getDependency("node",u)),c.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",A)),d.push(T),v.push(y))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d),Promise.all(v)]).then(function(g){const p=g[0],_=g[1],T=g[2],y=g[3],u=g[4],f=[];for(let C=0,R=p.length;C<R;C++){const F=p[C],I=_[C],G=T[C],m=y[C],E=u[C];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();const Q=i._createAnimationTracks(F,I,G,m,E);if(Q)for(let D=0;D<Q.length;D++)f.push(Q[D])}const A=new sc(r,void 0,f);return Vt(A,a),A})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let l=0,d=a.weights.length;l<d;l++)c.morphTargetInfluences[l]=a.weights[l]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],c=a.children||[];for(let d=0,v=c.length;d<v;d++)o.push(i.getDependency("node",c[d]));const l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),l]).then(function(d){const v=d[0],g=d[1],p=d[2];p!==null&&v.traverse(function(_){_.isSkinnedMesh&&_.bind(p,jp)});for(let _=0,T=g.length;_<T;_++)v.add(g[_]);if(v.userData.pivot!==void 0&&g.length>0){const _=v.userData.pivot,T=g[0];v.pivot=new He().fromArray(_),v.position.x-=_[0],v.position.y-=_[1],v.position.z-=_[2],T.position.set(0,0,0),delete v.userData.pivot}return v})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",c=[],l=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(n)});return l&&c.push(l),r.camera!==void 0&&c.push(a.getDependency("camera",r.camera).then(function(d){return a._getNodeRef(a.cameraCache,r.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(n)}).forEach(function(d){c.push(d)}),this.nodeCache[n]=Promise.all(c).then(function(d){let v;if(r.isBone===!0?v=new cc:d.length>1?v=new Pn:d.length===1?v=d[0]:v=new ro,v!==d[0])for(let g=0,p=d.length;g<p;g++)v.add(d[g]);if(r.name&&(v.userData.name=r.name,v.name=o),Vt(v,r),r.extensions&&gn(i,v,r),r.matrix!==void 0){const g=new Kt;g.fromArray(r.matrix),v.applyMatrix4(g)}else r.translation!==void 0&&v.position.fromArray(r.translation),r.rotation!==void 0&&v.quaternion.fromArray(r.rotation),r.scale!==void 0&&v.scale.fromArray(r.scale);if(!a.associations.has(v))a.associations.set(v,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const g=a.associations.get(v);a.associations.set(v,{...g})}return a.associations.get(v).nodes=n,v}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new Pn;i.name&&(r.name=a.createUniqueName(i.name)),Vt(r,i),i.extensions&&gn(t,r,i);const o=i.nodes||[],c=[];for(let l=0,d=o.length;l<d;l++)c.push(a.getDependency("node",o[l]));return Promise.all(c).then(function(l){for(let v=0,g=l.length;v<g;v++){const p=l[v];p.parent!==null?r.add(Sp(p)):r.add(p)}const d=v=>{const g=new Map;for(const[p,_]of a.associations)(p instanceof Ni||p instanceof qi)&&g.set(p,_);return v.traverse(p=>{const _=a.associations.get(p);_!=null&&g.set(p,_)}),g};return a.associations=d(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],c=n.name?n.name:n.uuid,l=[];rn[r.path]===rn.weights?n.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(c);let d;switch(rn[r.path]){case rn.weights:d=ta;break;case rn.rotation:d=na;break;case rn.translation:case rn.scale:d=ea;break;default:switch(i.itemSize){case 1:d=ta;break;case 2:case 3:default:d=ea;break}break}const v=a.interpolation!==void 0?Xp[a.interpolation]:so,g=this._getArrayFromAccessor(i);for(let p=0,_=l.length;p<_;p++){const T=new d(l[p]+"."+rn[r.path],t.array,g,v);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),o.push(T)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Ji(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof na?zp:vo;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Jp(e,n,t){const i=n.attributes,a=new co;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],l=c.min,d=c.max;if(l!==void 0&&d!==void 0){if(a.set(new He(l[0],l[1],l[2]),new He(d[0],d[1],d[2])),c.normalized){const v=Ji(Dn[c.componentType]);a.min.multiplyScalar(v),a.max.multiplyScalar(v)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const c=new He,l=new He;for(let d=0,v=r.length;d<v;d++){const g=r[d];if(g.POSITION!==void 0){const p=t.json.accessors[g.POSITION],_=p.min,T=p.max;if(_!==void 0&&T!==void 0){if(l.setX(Math.max(Math.abs(_[0]),Math.abs(T[0]))),l.setY(Math.max(Math.abs(_[1]),Math.abs(T[1]))),l.setZ(Math.max(Math.abs(_[2]),Math.abs(T[2]))),p.normalized){const y=Ji(Dn[p.componentType]);l.multiplyScalar(y)}c.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}e.boundingBox=a;const o=new uc;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function Da(e,n,t){const i=n.attributes,a=[];function r(o,c){return t.getDependency("accessor",o).then(function(l){e.setAttribute(c,l)})}for(const o in i){const c=Qi[o]||o.toLowerCase();c in e.attributes||a.push(r(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});a.push(o)}return mt.workingColorSpace!==Ut&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Vt(e,n),Jp(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?Yp(e,n.targets,t):e})}const eh=["aria-label","aria-expanded"],th={key:0,class:"loading-state"},nh={key:1,class:"error-state"},ih={class:"error-message"},rh={key:0,class:"action-caption","aria-live":"polite"},ah=["aria-hidden"],oh=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],sh={class:"sector-inner"},ch={class:"sector-label"},lh={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},fh=["d"],dh=["tabindex"],uh={class:"hub-label"},Ia=28,ph=0,hh=268,Rn=124,bn=46,mh=5.2,Xi=.34,Ki=1.45,_h={__name:"VRoidViewer",props:{farewell:Boolean,scan:{type:Number,default:1}},setup(e){const n=tn(null),t=e,i=new xt(1,1);function a(x){x.uniforms.uScan={value:i},x.fragmentShader=`uniform vec2 uScan;
`+x.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
    if (uScan.x < 1.0) {
      float gap = uScan.x - gl_FragCoord.y / uScan.y;
      if (gap < -0.008) discard;
      float glow = 1.0 - smoothstep(0.0, 0.105, gap);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.56, 0.79, 1.0), glow);
      gl_FragColor.rgb += vec3(0.55) * exp(-abs(gap) * 74.0);
    }`)}const r=tn(null),o=tn(!0),c=tn(null),l=tn(!1),d=tn(-1),v=tn(""),g=tn(""),p=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,_=Math.PI/180,T=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5","upperLegL","lowerLegL","upperLegR","lowerLegR"],y=T.length,u=Object.fromEntries(T.map((x,B)=>[x,B])),f=new He(1,0,0),A=new He(0,1,0),C=new He(0,0,1),R=hh/2,F=[{id:"bow",label:"点头",caption:"点点头，你好呀～",icon:vc},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:Sc},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:Ec},{id:"kick",label:"踢腿",caption:"踢踢腿，活动一下～",icon:xc},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:Mc},{id:"wave",label:"挥手",caption:"下次见呀～",icon:Tc}];function I(x,B){const N=B*_;return[R+x*Math.cos(N),R+x*Math.sin(N)]}function G(){F.forEach((B,N)=>{const M=360/F.length,L=-90+N*M,W=M-mh,ue=L-W/2,Ue=L+W/2;B.mid=L;const Fe=[];for(let Dt=0;Dt<=12;Dt++)Fe.push(I(Rn,ue+W*Dt/12));for(let Dt=12;Dt>=0;Dt--)Fe.push(I(bn,ue+W*Dt/12));B.clip=`polygon(${Fe.map(Dt=>`${Dt[0].toFixed(2)}px ${Dt[1].toFixed(2)}px`).join(", ")})`;const[Ke,bt]=I(Rn,ue),[ot,Mt]=I(Rn,Ue),[Pt,en]=I(bn,Ue),[dn,un]=I(bn,ue);B.rim=`M${Ke.toFixed(2)} ${bt.toFixed(2)} A${Rn} ${Rn} 0 0 1 ${ot.toFixed(2)} ${Mt.toFixed(2)} L${Pt.toFixed(2)} ${en.toFixed(2)} A${bn} ${bn} 0 0 0 ${dn.toFixed(2)} ${un.toFixed(2)} Z`;const pn=(Rn+bn)/2-1,Hn=L*_;B.mx=R+Math.cos(Hn)*pn,B.my=R+Math.sin(Hn)*pn})}G();let m,E,Q,D=null,Y=null,Z=null,q=null,J=null,k=null,V=null,se=null,de=null,Pe=null,De=!1,Me=!0,Ve=null,ct=null,rt=!1;const j={},ae=[],ce=[],Be=[];let Le=!1,ye=0,_t=0,Xe={x:0,y:0},$e=0,Ze=0,Ne=0,lt=0,b=0,ft=0,qe=0,je=0,Ee=0,S=0,s=0,P=0,$=!1,ee=0,K=1.6,ve=0,oe=!1,Ce=3.6,Ie=-1,ie=0;const re=[];let ge=null,xe=0;function _e(){return{b:new Float32Array(y*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0,openPalm:0},reset(){this.b.fill(0);const x=this.ex;x.rootY=0,x.yaw=0,x.smile=0,x.blink=0,x.autoBlink=0,x.suppress=0,x.stretch=0,x.openPalm=0},add(x,B,N,M){const L=u[x];if(L===void 0)return;const W=L*3;this.b[W]+=B,this.b[W+1]+=N,this.b[W+2]+=M}}}const We=_e(),w={id:"idle",out:_e(),sampleFn:Ft,weight:1,t:0,fading:!1};function le(x,B,N){const M=x.b,L=B.b;for(let Ue=0;Ue<M.length;Ue++)M[Ue]+=L[Ue]*N;const W=x.ex,ue=B.ex;W.rootY+=ue.rootY*N,W.yaw+=ue.yaw*N,W.smile+=ue.smile*N,W.blink+=ue.blink*N,W.autoBlink+=ue.autoBlink*N,W.suppress+=ue.suppress*N,W.stretch+=ue.stretch*N,W.openPalm+=ue.openPalm*N}function te(x,B,N){return x<B?B:x>N?N:x}function fe(x){return x=te(x,0,1),x*x*(3-2*x)}function ne(x,B,N,M){return x<=0||x>=N+M?0:fe(x/B)*(1-fe((x-N)/M))}function X(x,B,N){const M=(x-B)/N;return M<=0||M>=1?0:M<.38?fe(M/.38):M<.52?1:1-fe((M-.52)/.48)}function Te(x){return x=te(x,0,1),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function Oe(x){const B=Math.sin(x*1.5),N=Math.sin(x*3+1.2)*.22;return Math.pow(Math.abs((B+1)/2),.7)*2-1+N*.15}function at(x){if(!$){if(K-=x,K>0){ve=0;return}$=!0,ee=0}ee+=x;const B=ee/.17;if(B>=1){$=!1,ee=0,ve=0,oe?(oe=!1,K=.24):(K=2.4+Math.random()*3.2,oe=Math.random()<.16);return}B<.38?ve=fe(B/.38):B<.52?ve=1:ve=1-fe((B-.52)/.48)}function et(x){if(Ie<0){Ce-=x,Ce<=0&&(Ie=0),ie=0;return}Ie+=x;const B=Ie/.5;if(B>=1){Ie=-1,Ce=4+Math.random()*5,ie=0;return}ie=Math.sin(B*Math.PI*4)*(1-B)*(1-B)*.16}function Ft(x,B,N){const M=N.out;M.reset();const L=p,W=Oe(x),ue=Math.sin(x*.62)*.65+Math.sin(x*.37+1.4)*.35,Ue=S,Fe=W*L;M.add("spine",Fe*.01,0,ue*.02*L+je*.03),M.add("chest",-Fe*.02,ue*.008*L,ue*.01*L),M.add("neck",Fe*.006,0,-ue*.008*L),M.add("head",Fe*.006,0,ue*.012*L);const Ke=Math.sin(x*.29)*.05+Math.sin(x*.71+1.3)*.018,bt=Math.sin(x*.37+.6)*.022+Math.sin(x*.83+2)*.008,ot=Math.sin(x*.23+1.7)*.03,Mt=Math.sin(x*4.3+.6)*.004*L,Pt=Ke*L+je*.24,en=bt*L-Ee*.13,dn=ot*L+Mt;M.add("neck",en*.32,Pt*.34,dn*.3),M.add("head",en*.85+Mt*.5,Pt*.9,dn),et(B);const un=ie;M.add("earL",-.05*Ue,.02*Math.sin(x*2.1)*L+.1*Ue,.025*Math.sin(x*1.7)*L-.1*Ue-un),M.add("earR",-.05*Ue,-.02*Math.sin(x*2.3)*L-.1*Ue,-.025*Math.sin(x*1.9+.5)*L+.1*Ue+un*.75),M.add("upperArmL",0,-.02*Fe,-.012*Fe-.01*ue*L+.03*Ue),M.add("upperArmR",0,.02*Fe,.012*Fe+.01*ue*L-.03*Ue),M.add("lowerArmL",-.012*Fe,0,.02*Ue),M.add("lowerArmR",-.012*Fe,0,-.02*Ue);const pn=1.55*x+1.05*Math.sin(1.1*x),Hn=Math.sin(pn),Dt=Math.sin(1.26*x+.5)*.68+Math.sin(2.3*x)*.32,ar=Ue+.45*Math.abs(je),or=X(x,dt,.48)-.52*X(x,dt+.38,.53);x>dt+.94&&(dt=x+2.2+Math.random()*3.6),M.add("tail1",0,.07*Hn,.05*Dt),M.add("tail2",0,.24*Hn-.1*je,.18*Dt+.12*ar),M.add("tail3",0,.13*Math.sin(pn-.7),.16*Math.sin(x*1.26)+.1*ar),M.add("tail4",0,0,.2*Math.sin(x*1.84-1.3)+.24*or),M.add("tail5",0,0,.26*Math.sin(x*1.84-2)+.54*or);const sr=Math.sin(x*1.1-1)*L;M.add("hairL",0,sr*.028,.018*Math.sin(x*.9+.4)*L+.02*Fe),M.add("hairR",0,sr*.028,-.018*Math.sin(x*.9+.7)*L-.02*Fe),M.add("ribbon",-.05+Math.sin(x*1.6)*.04*L+.05*Ue,0,Math.sin(x*1.1+.5)*.035*L+.03*Ue),M.add("skirt",0,Math.sin(x*.62+.4)*.035*L,ue*.015*L),at(B),M.ex.autoBlink=ve,M.ex.rootY=Fe*.0035+Math.sin(x*1.1)*.0015*L+Ue*.004*Math.abs(Math.sin(x*3.4))}function Ot(x,B,N){const M=N.out;M.reset();const L=ne(x,.45,2.6,.75);if(L<=0){M.ex.suppress=.5;return}const W=(X(x,.55,1.15)+.65*X(x,1.85,.95))*L,ue=Math.sin(x*2.2)*L;M.add("spine",.16*W,0,.02*ue),M.add("chest",.14*W,0,0),M.add("neck",.14*W,0,-.03*W),M.add("head",.3*W,0,.05*W+.03*ue),M.add("earL",.1*W,.04*ue,-6*_*W),M.add("earR",.1*W,-.04*ue,6*_*W),M.add("hairL",.1*W,0,.05*W+.03*ue),M.add("hairR",.1*W,0,-.05*W-.03*ue),M.add("ribbon",.16*W,0,.03*ue),M.add("skirt",0,.04*ue,.02*W),M.add("tail2",0,.12*ue,.21*W),M.add("tail4",0,0,-.16*W),M.ex.smile=.55*L,M.ex.suppress=.8*L,M.ex.rootY=.004*L*Math.sin(x*2.2)}function Jn(x,B,N){const M=N.out;M.reset();const L=ne(x,.45,2.7,.65);if(L<=0){M.ex.suppress=.5;return}const W=Math.sin(x*2.1)*L;M.add("spine",0,.02*L,4*_*L+.03*W),M.add("chest",-3*_*L,0,.02*W),M.add("neck",.03*L,0,-.05*L),M.add("head",5*_*L,2*_*L,-10*_*L+.035*W),M.add("earL",0,14*_*L+.07*W,-4*_*L),M.add("earR",0,-14*_*L-.07*W,4*_*L),M.add("upperArmL",0,-.1*L,12*_*L),M.add("upperArmR",0,.1*L,-12*_*L),M.add("lowerArmL",-25*_*L,-.25*L,.1*L),M.add("lowerArmR",-25*_*L,.25*L,-.1*L),M.add("handL",0,0,.2*L),M.add("handR",0,0,-.2*L),M.add("tail2",0,.14*W,.18*L),M.add("tail4",0,0,.25*L),M.ex.smile=.9*L,M.ex.blink=.28*L,M.ex.suppress=.95*L,M.ex.rootY=-.004*L+.007*L*Math.pow(Math.abs(Math.sin(x*2)),2)}function Fn(x,B,N){const M=N.out;M.reset();const L=te((x-Xi)/Ki,0,1);M.ex.yaw=Math.PI*2*Te(L);const W=Math.sin(Math.PI*L),ue=Math.sin(Math.PI*te(L,0,1))*(L>0&&L<1?1:0),Ue=fe(L/.22)*(1-fe((L-.76)/.24)),Fe=fe((x-.04)/.24)*(1-fe((x-.3)/.1)),Ke=fe((x-(Xi+Ki-.06))/.16)*(1-fe((x-(Xi+Ki+.08))/.4));M.add("upperArmL",0,-.1*Ue,27*_*Ue+.08*W),M.add("upperArmR",0,.1*Ue,-27*_*Ue-.08*W),M.add("lowerArmL",0,0,-6*_*Ue),M.add("lowerArmR",0,0,6*_*Ue),M.add("handL",0,0,12*_*Ue),M.add("handR",0,0,-12*_*Ue),M.add("spine",-.05*W,-.16*Fe,.1*Fe),M.add("chest",-.03*W,-.06*Fe,0),M.add("head",-.06*W,.1*ue,.05*W),M.add("earL",0,0,-.16*W-.22*ue),M.add("earR",0,0,.16*W+.22*ue),M.add("skirt",0,-.3*ue+.12*Fe,0),M.add("hairL",0,-.36*ue+.1*Fe,-.16*W-.08*Fe),M.add("hairR",0,-.36*ue+.1*Fe,.16*W+.08*Fe),M.add("tail2",0,.14*Fe,.16*Fe-.25*W+.2*Ke),M.add("tail4",0,0,-.34*W),M.add("ribbon",-.2*W,-.3*ue,0),M.ex.rootY=.055*W-.036*Fe-.03*Ke,M.ex.stretch=.035*W-.04*(Fe+Ke),M.ex.smile=.55*Math.max(W,Fe*.5),M.ex.suppress=.8*W}function ei(x,B,N){const M=(x-B)/N;return M<=0||M>=1?[0,0]:[Math.sin(Math.PI*M),fe(M/.25)*(1-fe((M-.3)/.22))]}function ti(x,B,N){const M=N.out;M.reset();const L=ne(x,.4,2.55,.65);if(L<=0){M.ex.suppress=.5;return}const[W,ue]=ei(x,.42,.72),[Ue,Fe]=ei(x,1.48,.72),Ke=W*L,bt=Ue*L,ot=Math.max(Ke,bt),Mt=Ke-bt,Pt=Math.sin(x*6.4)*L;M.add("upperLegL",-.58*Ke,0,.22*Ke),M.add("lowerLegL",(ue-.08*W)*L,0,0),M.add("upperLegR",-.58*bt,0,-.22*bt),M.add("lowerLegR",(Fe-.08*Ue)*L,0,0),M.add("spine",.07*L+.06*ot,0,.05*Mt),M.add("chest",.05*L+.05*ot,0,.04*Mt),M.add("neck",.08*ot,0,-.04*Mt),M.add("head",.1*L+.16*ot,.05*Mt,.06*Mt),M.add("earL",-8*_*ot,.05*Pt,-.06*ot),M.add("earR",-8*_*ot,.05*Pt,.06*ot),M.add("skirt",-.1*ot,.05*Mt,0),M.add("hairL",.06*ot,.05*Pt,-.05*ot+.04*Mt),M.add("hairR",.06*ot,.05*Pt,.05*ot+.04*Mt),M.add("ribbon",-.1*ot,0,.06*Pt),M.add("tail2",0,.22*Mt,.23*ot),M.add("tail4",0,0,-.32*ot),M.ex.smile=.7*L,M.ex.suppress=.85*L,M.ex.rootY=.008*ot-.002*L,M.ex.stretch=.02*ot}function ni(x,B,N){const M=N.out;M.reset();const L=ne(x,.42,2.7,.7);if(L<=0){M.ex.suppress=.5;return}const W=Math.sin((x-.42)*6.4)*Math.exp(-Math.max(0,x-.42)*2.2)*L,ue=Math.sin(x*2.4)*L;M.add("spine",0,.05*L,-6*_*L+.03*ue),M.add("chest",0,0,-.08*L),M.add("neck",.02*L,-.05*L,-.1*L),M.add("head",5*_*L,-6*_*L,-16*_*L+.05*W),M.add("earL",0,10*_*L+.08*W,-18*_*L+.05*W),M.add("earR",0,-8*_*L-.08*W,4*_*L+.03*W),M.add("upperArmL",0,-.3*L,-.1*L),M.add("upperArmR",0,.3*L,.1*L),M.add("lowerArmL",-.35*L,-.45*L,-.35*L),M.add("lowerArmR",-.35*L,.45*L,.35*L),M.add("handL",0,0,.25*L),M.add("handR",0,0,-.25*L),M.add("ribbon",-12*_*L+.05*W,0,.04*W),M.add("skirt",0,.1*W,0),M.add("hairL",0,0,.05*W),M.add("hairR",0,0,.05*W),M.add("tail3",0,-.16*L,.16*L),M.add("tail5",0,0,.42*L+.2*W);const Ue=X(x,.62,.2)+X(x,.94,.22);M.ex.blink=Math.min(1,Ue),M.ex.suppress=.95*L,M.ex.smile=.8*L,M.ex.rootY=.008*L*Math.abs(Math.sin(x*2.2))-.005*L}function qt(x,B,N){const M=N.out;M.reset();const L=ne(x,.68,2.54,.73),W=ne(x-.46,.32,1.77,.32),ue=(x-.62)*Math.PI*3,Ue=Math.sin(ue)*W;M.ex.openPalm=fe((L-.12)/.73),M.add("upperArmL",-150*_*L,30*_*L,(37*L+2*Ue)*_),M.add("lowerArmL",0,0,(L+15*Ue)*_),M.add("handL",0,0,9*_*Math.sin(ue-.55)*W),M.add("spine",0,0,_*(2*L-Ue)),M.add("head",0,-3*_*L,-7*_*L),M.add("tail2",0,-.24*L,.19*L),M.add("tail3",0,.14*W*Math.sin(ue*.5),.13*L),M.add("tail5",0,0,.32*L+.32*W*Math.sin(ue*.5-1)),M.ex.smile=L,M.ex.suppress=.8*L}const On={wave:{duration:3.3,fadeIn:.16,fadeOut:.18,sample:qt,spin:!1,caption:"下次见呀～"},bow:{duration:3.5,fadeIn:.3,fadeOut:.35,sample:Ot,spin:!1,caption:"点点头，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:Jn,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:Fn,spin:!0,caption:"转个圈圈～"},kick:{duration:3.3,fadeIn:.18,fadeOut:.3,sample:ti,spin:!1,caption:"踢踢腿，活动一下～"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:ni,spin:!1,caption:"歪头看着你～"}};function Bn(x,B=!1){const N=On[x];if(!N||!rt)return!1;for(const L of re)if(!L.fading){if(L.spin){const W=L.out.ex.yaw;$e+=W,Ze+=W,L.spin=!1,L.out.ex.yaw=0}L.fading=!0}const M={id:x,automatic:B,out:_e(),sampleFn:N.sample,t:0,weight:0,fading:!1,spin:!!N.spin,fadeIn:N.fadeIn,fadeOut:N.fadeOut,duration:N.duration};return re.push(M),ge=M,g.value=x,clearTimeout(xe),v.value=B?"":N.caption,B||(xe=window.setTimeout(()=>{v.value===N.caption&&(v.value="")},Math.max(900,N.duration*1e3-650))),!0}function ii(x){for(let B=re.length-1;B>=0;B--){const N=re[B];if(N.t+=x,N.fading)N.weight=Math.max(0,N.weight-x/.24),N.weight<=0&&(N.out.reset(),re.splice(B,1));else{const M=fe(N.t/N.fadeIn),L=fe((N.duration-N.t)/N.fadeOut);N.weight=Math.min(M,L),N.t>=N.duration&&(re.splice(B,1),ge===N&&(ge=null,g.value=""))}}}function Tn(){l.value||!rt||(l.value=!0,d.value=-1)}function Jt(){if(!l.value)return;l.value=!1,d.value=-1;const x=r.value;x&&document.activeElement&&x.contains(document.activeElement)&&document.activeElement.blur()}function fn(){l.value?Jt():(Tn(),Lo(()=>{const x=r.value&&r.value.querySelector(".sector");x&&document.activeElement===n.value&&x.focus()}))}function Gn(x){d.value=x}function ri(x){d.value===x&&(d.value=-1)}function Ti(x){Jt(),Bn(x)}function Ai(x){if(x.key==="Escape"){l.value&&(x.stopPropagation(),Jt());return}(x.key==="Enter"||x.key===" ")&&x.target===n.value&&(x.preventDefault(),fn())}function ai(x){if(!l.value)return;const B=r.value;B&&B.contains(x.target)||Jt()}So(()=>{Ri(),h(),he(),bi(),window.addEventListener("pointerdown",ai,!0),P=0,Pe=requestAnimationFrame(Rt)}),Eo(()=>{De=!0,Pe&&cancelAnimationFrame(Pe),Pe=null,clearTimeout(xe),window.removeEventListener("pointerdown",ai,!0),se&&se.disconnect(),se=null,de&&de.disconnect(),de=null,Se(),yt(),D&&m&&(m.remove(D),D.traverse(x=>{x.isMesh&&(x.geometry&&x.geometry.dispose(),(Array.isArray(x.material)?x.material:[x.material]).forEach(N=>{N&&(N.map&&N.map.dispose(),N.dispose())}))}),D=null),q&&(q=null),k&&m&&(m.remove(k),k.geometry.dispose(),V&&V.map&&V.map.dispose(),V&&V.dispose(),k=null,V=null),Q&&(Q.dispose(),Q.forceContextLoss(),Q.domElement.remove(),Q=null),m=null,E=null,rt=!1;for(const x of Object.keys(j))delete j[x];ae.length=0,ce.length=0,Be.length=0,re.length=0,ge=null});function Ri(){m=new pc,E=new wn(Ia,1,.2,20),E.position.set(0,.8,3.2),Q=new vp({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Q.setSize(200,200),Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setClearColor(0,0),Q.outputColorSpace=xn,Q.toneMapping=Bt,Q.shadowMap.enabled=!1,n.value&&n.value.appendChild(Q.domElement),m.add(new hc(16774894,9411512,1.15));const x=new hi(16775408,2.1);x.position.set(1.2,2.4,3.2),m.add(x);const B=new hi(13623551,.75);B.position.set(-2,1,1.8),m.add(B);const N=new hi(16777215,1.3);N.position.set(-.6,1.8,-2.6),m.add(N)}function bi(){n.value&&(se=new ResizeObserver(()=>oi()),se.observe(n.value),"IntersectionObserver"in window&&(de=new IntersectionObserver(x=>{x.forEach(B=>{Me=B.isIntersecting,P=0})},{rootMargin:"120px 0px"}),de.observe(n.value)))}function oi(){if(!n.value||!Q||!E)return;const x=Math.max(1,n.value.clientWidth),B=Math.max(1,n.value.clientHeight);Q.setSize(x,B),i.y=Q.domElement.height,E.aspect=x/B,J&&H(J),E.updateProjectionMatrix()}function h(){const x=new Ep;gc().then(B=>{if(!De)try{x.parse(B,"",N=>{if(!De)try{U(N)}catch(M){O(M)}},O)}catch{O()}}).catch(B=>{De||O()})}function U(x){q=x.scene,q.updateMatrixWorld(!0),D=new Pn,Y=new Pn,Z=new Pn,D.add(Y),Y.add(Z),Z.add(q),m.add(D),q.traverse(W=>{if(W.isBone&&T.includes(W.name)){const ue=new an;W.getWorldQuaternion(ue),j[W.name]={node:W,rest:W.quaternion.clone(),B:ue,conjB:ue.clone().invert()}}if(W.isSkinnedMesh){W.frustumCulled=!1;const ue=W.morphTargetDictionary;ue&&(ue.blink!==void 0&&ae.push({mesh:W,index:ue.blink}),ue.openPalm!==void 0&&Be.push({mesh:W,index:ue.openPalm}),ue.smile!==void 0&&ce.push({mesh:W,index:ue.smile})),(Array.isArray(W.material)?W.material:[W.material]).forEach(Fe=>{Fe&&(Fe.onBeforeCompile=a,"roughness"in Fe&&(Fe.roughness=Math.max(Fe.roughness,.82)),"metalness"in Fe&&(Fe.metalness=0))})}});const B=new co;q.traverse(W=>{W.isMesh&&W.geometry&&(W.geometry.boundingBox||W.geometry.computeBoundingBox(),W.geometry.boundingBox&&B.union(W.geometry.boundingBox))}),B.isEmpty()&&B.set(new He(-.34,0,-.34),new He(.34,1.46,.34)),J={top:B.max.y+.15,bottom:B.min.y-.03,centerX:(B.min.x+B.max.x)/2,halfWidth:Math.max(Math.abs(B.min.x),Math.abs(B.max.x))+.06};const N=document.createElement("canvas");N.width=N.height=128;const M=N.getContext("2d"),L=M.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(22, 26, 42, 0.62)"),L.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),L.addColorStop(1,"rgba(22, 26, 42, 0)"),M.fillStyle=L,M.fillRect(0,0,128,128),V=new Sn({map:new mc(N),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),k=new Gt(new ir(.8,.8),V),k.rotation.x=-Math.PI/2,k.position.set(.01,B.min.y+.004,.03),m.add(k),oi(),lt=0,b=0,ft=0,qe=0,je=0,Ee=0,Ne=0,$e=0,Ze=0,K=1.2+Math.random()*1.8,Ce=3+Math.random()*2.5,rt=!0,vt(0),Q.render(m,E),o.value=!1,z()}function z(){t.farewell?!ge&&!l.value&&!Le&&Bn("wave",!0):ge?.automatic&&(ge.fading=!0,ge=null,g.value="")}xo(()=>t.farewell,z);function H(x){const B=(x.top-x.bottom)/2,N=(x.top+x.bottom)/2,M=Math.tan(oo.degToRad(Ia)/2),L=E.aspect||1,ue=Math.max(B/M,x.halfWidth/(M*L))*1.02;E.position.set(x.centerX,N,ue),E.lookAt(x.centerX,N,0),E.near=Math.max(.2,ue-1.6),E.far=ue+4}function O(x){De||(o.value=!1,c.value="角色模型加载失败，请刷新重试")}function he(){const x=Q.domElement;x.style.touchAction="none",Ve={pointerdown:B=>{if(!l.value&&!(B.pointerType==="mouse"&&B.button!==0)){Le=!0,ye=0,_t=performance.now(),Ne=0,Xe={x:B.clientX,y:B.clientY};try{x.setPointerCapture(B.pointerId)}catch{}}},pointermove:B=>{if(rt){if(Le){const N=B.clientX-Xe.x,M=B.clientY-Xe.y;ye+=Math.abs(N)+Math.abs(M),Ne=N*.007,$e+=Ne,Xe={x:B.clientX,y:B.clientY}}else if(B.pointerType==="mouse"){const N=x.getBoundingClientRect();if(N.width<=0||N.height<=0)return;lt=te((B.clientX-(N.left+N.width/2))/(N.width/2),-1,1),b=te(-(B.clientY-(N.top+N.height/2))/(N.height/2),-1,1)}}},pointerup:B=>{if(Le){Le=!1;try{x.releasePointerCapture(B.pointerId)}catch{}ye<7&&performance.now()-_t<500&&fn()}},pointercancel:()=>{Le=!1},pointerenter:B=>{B.pointerType},pointerleave:()=>{Le=!1,lt=0,b=0}},Object.entries(Ve).forEach(([B,N])=>x.addEventListener(B,N))}function Se(){if(!Ve||!Q){Ve=null;return}const x=Q.domElement;Object.entries(Ve).forEach(([B,N])=>x.removeEventListener(B,N)),Ve=null}const pe=new an,Ae=new an,be=new an,Ge=new an,ke=new an;function we(x){if(l.value){const N=d.value;if(N>=0){const M=F[N].mid*_;ft=te(Math.cos(M)*.95,-1,1),qe=te(-Math.sin(M)*.85+.12,-1,1)}else ft=0,qe=.12}else ft=lt,qe=b;const B=x>0?1-Math.exp(-9*x):0;je+=(ft-je)*B,Ee+=(qe-Ee)*B,S+=((l.value?1:0)-S)*(x>0?1-Math.exp(-8*x):0)}const nt=[{pitch:.62,yaw:.27,bend:-.16,restAngle:-.95,gravity:.07,speed:18},{pitch:-.62,yaw:.32,minYaw:-.09,bend:-.34,restAngle:-.17,gravity:.2,speed:14},{pitch:0,yaw:.11,bend:-.1,restAngle:.67,gravity:.17,speed:11},{pitch:0,yaw:0,bend:.21,restAngle:1.31,gravity:.1,speed:9},{pitch:0,yaw:0,bend:.25,restAngle:1.75,gravity:.05,speed:8}].map((x,B)=>({...x,offset:u["tail"+(B+1)]*3,sweep:x.yaw,curl:x.bend,sweepV:0,curlV:0}));let dt=3.8,ut=null;function it(x,B,N){const M=ut===null,L=M?0:N-ut;ut=N;const W=B>0?te(Math.atan2(Math.sin(L),Math.cos(L))/B,-6,6):0,ue=Math.ceil(B*120),Ue=ue?B/ue:0;let Fe=0;for(const Ke of nt){const{offset:bt,speed:ot}=Ke,Mt=Ke.yaw*W*.1,Pt=Math.max(Ke.minYaw??-1/0,Ke.yaw+(x[bt+1]-Mt)*p),en=Ke.bend+x[bt+2]*p,dn=Ke.restAngle+Fe;M&&(Ke.sweep=Pt,Ke.curl=en-Ke.gravity*Math.cos(dn+en));for(let un=0;un<ue;un++){const pn=Ke.gravity*Math.cos(dn+Ke.curl);Ke.sweepV+=((Pt-Ke.sweep)*ot-1.5*Ke.sweepV)*ot*Ue,Ke.curlV+=((en-pn-Ke.curl)*ot-1.4*Ke.curlV)*ot*Ue,Ke.sweep+=Ke.sweepV*Ue,Ke.curl+=Ke.curlV*Ue}Fe+=Ke.curl,x[bt]=Ke.pitch,x[bt+1]=Ke.sweep,x[bt+2]=Ke.curl}}function vt(x){we(x),ii(x),w.sampleFn(s,x,w);const B=We;B.reset(),le(B,w.out,1);let N=0;for(const L of re)L.sampleFn(L.t,x,L),le(B,L.out,L.weight),L.spin&&!L.fading&&(N+=L.out.ex.yaw);!Le&&Math.abs(Ne)>4e-4&&($e+=Ne*(x*60)),Ne*=Math.pow(.88,x*60),Math.abs(Ne)<4e-4&&(Ne=0);const M=x>0?1-Math.exp(-6*x):1;if(Ze+=($e-Ze)*M,t.scan<1){const L=X(t.scan,.78,.22);B.add("hairL",0,0,-.065*L),B.add("hairR",0,0,.065*L),B.add("skirt",.035*L,0,0),B.add("tail3",0,0,.23*L)}it(B.b,x,Ze+N),Re(B),At(B),Qe(B,N)}function Re(x){for(let B=0;B<y;B++){const N=j[T[B]];if(!N)continue;const M=x.b[B*3],L=x.b[B*3+1],W=x.b[B*3+2];if(M===0&&L===0&&W===0){N.node.quaternion.copy(N.rest);continue}pe.setFromAxisAngle(f,M),Ae.setFromAxisAngle(A,L),be.setFromAxisAngle(C,W),Ge.copy(pe).multiply(Ae).multiply(be),ke.copy(N.conjB).multiply(Ge).multiply(N.B),N.node.quaternion.copy(N.rest).multiply(ke)}}function At(x){const B=te(x.ex.openPalm,0,1);for(const W of Be)W.mesh.morphTargetInfluences&&(W.mesh.morphTargetInfluences[W.index]=B);const N=te(x.ex.smile,0,1),M=te(x.ex.suppress,0,1),L=te(ph+x.ex.autoBlink*(1-M)+x.ex.blink,0,1);for(const W of ae)W.mesh.morphTargetInfluences&&(W.mesh.morphTargetInfluences[W.index]=L);for(const W of ce)W.mesh.morphTargetInfluences&&(W.mesh.morphTargetInfluences[W.index]=N)}function Qe(x,B){const N=1+te(x.ex.stretch,-.15,.15);if(i.x=t.scan,D.position.y=x.ex.rootY,Y.scale.set(1/Math.sqrt(N),N,1/Math.sqrt(N)),Z.rotation.y=Ze+B,k&&V){const M=te(x.ex.rootY/.16,0,1);k.scale.setScalar(1-M*.3),V.opacity=.36*(1-M*.55)*fe(t.scan*5)}}function Rt(x){Pe=requestAnimationFrame(Rt),P||(P=x);const B=Math.min(Math.max((x-P)/1e3,0),.05);P=x,!(!Q||!m||!E)&&(!Me||typeof document<"u"&&document.hidden||t.scan===0&&i.x===0||(s+=B,rt&&vt(B),Q.render(m,E)))}function yt(){ct&&typeof window<"u"&&window.__VRoidViewer===ct&&delete window.__VRoidViewer,ct=null}return(x,B)=>(nn(),hn("div",{ref_key:"container",ref:n,class:ci(["vroid-viewer",{"is-ready":!o.value&&!c.value,"wheel-open":l.value,"has-caption":!!v.value}]),role:"button",tabindex:"0","aria-label":l.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":l.value,onKeydown:Ai},[o.value?(nn(),hn("div",th,[...B[0]||(B[0]=[Ct("div",{class:"spinner"},null,-1),Ct("p",null,"加载模型中...",-1)])])):Ci("",!0),c.value?(nn(),hn("div",nh,[B[1]||(B[1]=Ct("p",null,"模型加载失败",-1)),Ct("p",ih,si(c.value),1)])):Ci("",!0),cr(To,{name:"caption"},{default:Mo(()=>[v.value?(nn(),hn("div",rh,si(v.value),1)):Ci("",!0)]),_:1}),Ct("div",{class:ci(["wheel-layer",{open:l.value}]),"aria-hidden":!l.value},[Ct("div",{ref_key:"wheelEl",ref:r,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[B[3]||(B[3]=Ct("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(nn(),hn(lr,null,fr(F,(N,M)=>Ct("button",{key:N.id,type:"button",class:ci(["sector",{hot:d.value===M}]),role:"menuitem","aria-label":N.label+"："+N.caption,tabindex:l.value?0:-1,style:Ao({clipPath:N.clip,"--mx":N.mx+"px","--my":N.my+"px","--d":M*42+"ms","--i":M}),onPointerenter:L=>Gn(M),onFocus:L=>Gn(M),onBlur:L=>ri(M),onClick:dr(L=>Ti(N.id),["stop"])},[B[2]||(B[2]=Ct("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),Ct("span",sh,[(nn(),Ro(bo(N.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),Ct("span",ch,si(N.label),1)])],46,oh)),64)),(nn(),hn("svg",lh,[(nn(),hn(lr,null,fr(F,(N,M)=>Ct("path",{key:N.id,d:N.rim,class:ci(["rim-wedge",{hot:d.value===M}])},null,10,fh)),64))])),Ct("button",{type:"button",class:"hub","aria-label":"关闭动作转盘",tabindex:l.value?0:-1,onClick:dr(Jt,["stop"])},[cr(Co(Ac),{size:23,"stroke-width":1.75,class:"hub-paw","aria-hidden":"true"}),Ct("span",uh,si(d.value>=0?F[d.value].label:"动作"),1)],8,dh)],512)],10,ah)],42,eh))}},Mh=_c(_h,[["__scopeId","data-v-0ded3e68"]]);export{Mh as default};
