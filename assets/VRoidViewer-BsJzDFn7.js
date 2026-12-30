import{b as on,o as xo,e as Mo,w as To,t as _n,g as sn,v as Ii,B as fr,k as wt,H as ui,j as Ao,T as Ro,F as dr,D as ur,y as pr,K as bo,z as pi,f as Co,q as Lo,u as wo,n as Po}from"./vendor-Cn4i2QXC.js";import{Z as Kt,aj as Do,N as Gt,S as Tn,d as Dt,y as rt,f as Na,M as $t,a6 as Ve,ah as Io,e as pt,w as lt,c8 as hr,b as Fa,W as mr,d0 as qt,C as _t,ap as fn,H as pn,D as Yt,B as yt,g as On,ca as Nt,d1 as Uo,cf as ri,cg as _r,d2 as yo,K as Ht,O as ar,ae as dt,G as No,V as Tt,U as yn,X as Fo,a8 as Ui,c as en,a0 as Un,a1 as Bn,_ as ti,$ as An,J as xi,ch as Oo,bT as Bo,bi as ni,L as Rt,an as Mi,aD as In,b3 as gr,aG as Go,aH as Ho,a3 as Yn,d3 as Vo,d4 as ko,d5 as Wo,d6 as zo,aI as Xo,aJ as Ko,aK as Yo,aL as qo,aM as $o,aN as Zo,aO as jo,aP as Qo,aQ as Jo,aR as es,a4 as ts,am as Oa,ao as Ti,aq as _i,ar as jn,as as Ba,at as tn,au as ns,av as is,aw as or,ax as rs,ay as sr,az as as,aA as os,aB as ss,ag as cs,af as tt,d7 as ls,d8 as fs,d9 as rn,cT as Mn,P as gi,c4 as ds,aW as nn,h as Qn,aE as dn,c6 as us,bk as Ga,bj as Ha,bh as Va,bd as Ai,b7 as ka,b8 as Wa,da as za,Y as cr,b9 as ps,ba as hs,bb as ms,bc as _s,al as Xa,be as gs,bf as vs,bg as Ss,bl as yi,bm as Ni,bn as Fi,bo as Oi,bp as vr,bq as Sr,br as Er,bs as xr,bt as Mr,bu as Tr,bv as Ar,bw as Rr,bx as br,by as Cr,bz as Lr,bA as wr,bB as Pr,bC as Dr,bD as Ir,bE as Ur,bF as yr,bG as Nr,bH as Fr,bI as Or,bJ as Br,bK as Gr,bL as Hr,bM as Vr,bN as kr,bO as Wr,db as zr,dc as Xr,bP as Kr,bQ as Yr,bR as qr,bS as $r,a$ as Es,b0 as xs,b1 as Ms,b2 as Ts,b4 as As,b5 as Rs,b6 as bs,aS as Cs,aT as Zr,aU as Ls,a_ as vi,a2 as ws,aX as jr,aY as Qr,aZ as Jr,cW as Ka,dd as Ps,de as Pt,ab as Ri,cM as Ds,cQ as Is,df as Ya,cU as lr,dg as Qi,c7 as qa,x as $a,cV as Us,dh as Za,u as ja,t as Qa,s as Ja,r as eo,q as to,p as no,aF as ea,aC as io,a9 as Bi,aa as Gi,ci as ys,cj as Ns,di as ta,dj as Fs,cH as ii,cI as Gn,E as xn,dk as Os,dl as Bs,cc as Gs,cd as Hs,ce as Vs,v as Ji,cE as ks,cD as Ws,cC as zs,dm as Xs,dn as er,dp as ro,dq as Ks,dr as ei,ds as ao,bW as Zt,m as Ys,j as qs,k as Si,dt as $s,a7 as ln,c9 as Zs,cJ as oo,cY as js,du as Qs,cX as Js,c1 as ec,Q as Hi,b$ as tc,bV as so,dv as nc,dw as ic,dx as rc,dy as ac,dz as oc,dA as sc,dB as Nn,cl as co,dC as cc,dD as lc,dE as fc,dF as dc,dG as lo,cR as uc,dH as na,dI as ia,dJ as ra,dK as pc,dL as fo,cL as hc,a as mc,n as _c,dM as gc}from"./three.core-C88pd4xn.js";import{_ as vc,c as Sc}from"./index-B3J1DF4y.js";import{f as Ec,g as xc,R as Mc,F as Tc,h as Ac,i as Rc,j as bc}from"./lucide-B-_Bdbnx.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uo(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Cc(e){const n=new WeakMap;function t(c,l){const u=c.array,v=c.usage,g=u.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,u,v),c.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,l,u){const v=l.array,g=l.updateRanges;if(e.bindBuffer(u,c),g.length===0)e.bufferSubData(u,0,v);else{g.sort((_,T)=>_.start-T.start);let p=0;for(let _=1;_<g.length;_++){const T=g[p],y=g[_];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++p,g[p]=y)}g.length=p+1;for(let _=0,T=g.length;_<T;_++){const y=g[_];e.bufferSubData(u,y.start*v.BYTES_PER_ELEMENT,v,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=n.get(c);l&&(e.deleteBuffer(l.buffer),n.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const v=n.get(c);(!v||v.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:a,remove:r,update:o}}var Lc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wc=`#ifdef USE_ALPHAHASH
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
#endif`,Pc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ic=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yc=`#ifdef USE_AOMAP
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
#endif`,Nc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fc=`#ifdef USE_BATCHING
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
#endif`,Oc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vc=`#ifdef USE_IRIDESCENCE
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
#endif`,kc=`#ifdef USE_BUMPMAP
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
#endif`,Wc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jc=`#define PI 3.141592653589793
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
} // validated`,Qc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jc=`vec3 transformedNormal = objectNormal;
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
#endif`,el=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,il=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rl="gl_FragColor = linearToOutputTexel( gl_FragColor );",al=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ol=`#ifdef USE_ENVMAP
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
#endif`,sl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cl=`#ifdef USE_ENVMAP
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
#endif`,ll=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fl=`#ifdef USE_ENVMAP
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
#endif`,dl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ul=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ml=`#ifdef USE_GRADIENTMAP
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
}`,_l=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sl=`uniform bool receiveShadow;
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
#endif`,El=`#ifdef USE_ENVMAP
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
#endif`,xl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rl=`PhysicalMaterial material;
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
#endif`,bl=`uniform sampler2D dfgLUT;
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
}`,Cl=`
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
#endif`,Ll=`#if defined( RE_IndirectDiffuse )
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
#endif`,wl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Il=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ul=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ol=`#if defined( USE_POINTS_UV )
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
#endif`,Bl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wl=`#ifdef USE_MORPHTARGETS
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
#endif`,zl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ql=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$l=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zl=`#ifdef USE_NORMALMAP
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
#endif`,jl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ql=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pf=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`#ifdef ENVMAP_TYPE_CUBE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Nf=`#if DEPTH_PACKING == 3200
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
}`,Ff=`#define DISTANCE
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
}`,Of=`#define DISTANCE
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hf=`uniform float scale;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Wf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Xf=`#define LAMBERT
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
}`,Kf=`#define MATCAP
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
}`,Yf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,$f=`#define NORMAL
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
}`,Zf=`#define PHONG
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
}`,jf=`#define PHONG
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
}`,Qf=`#define STANDARD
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
}`,Jf=`#define STANDARD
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
}`,ed=`#define TOON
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
}`,td=`#define TOON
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
}`,nd=`uniform float size;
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
}`,id=`uniform vec3 diffuse;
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
}`,rd=`#include <common>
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
}`,ad=`uniform vec3 color;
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
}`,od=`uniform float rotation;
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
}`,sd=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Lc,alphahash_pars_fragment:wc,alphamap_fragment:Pc,alphamap_pars_fragment:Dc,alphatest_fragment:Ic,alphatest_pars_fragment:Uc,aomap_fragment:yc,aomap_pars_fragment:Nc,batching_pars_vertex:Fc,batching_vertex:Oc,begin_vertex:Bc,beginnormal_vertex:Gc,bsdfs:Hc,iridescence_fragment:Vc,bumpmap_pars_fragment:kc,clipping_planes_fragment:Wc,clipping_planes_pars_fragment:zc,clipping_planes_pars_vertex:Xc,clipping_planes_vertex:Kc,color_fragment:Yc,color_pars_fragment:qc,color_pars_vertex:$c,color_vertex:Zc,common:jc,cube_uv_reflection_fragment:Qc,defaultnormal_vertex:Jc,displacementmap_pars_vertex:el,displacementmap_vertex:tl,emissivemap_fragment:nl,emissivemap_pars_fragment:il,colorspace_fragment:rl,colorspace_pars_fragment:al,envmap_fragment:ol,envmap_common_pars_fragment:sl,envmap_pars_fragment:cl,envmap_pars_vertex:ll,envmap_physical_pars_fragment:El,envmap_vertex:fl,fog_vertex:dl,fog_pars_vertex:ul,fog_fragment:pl,fog_pars_fragment:hl,gradientmap_pars_fragment:ml,lightmap_pars_fragment:_l,lights_lambert_fragment:gl,lights_lambert_pars_fragment:vl,lights_pars_begin:Sl,lights_toon_fragment:xl,lights_toon_pars_fragment:Ml,lights_phong_fragment:Tl,lights_phong_pars_fragment:Al,lights_physical_fragment:Rl,lights_physical_pars_fragment:bl,lights_fragment_begin:Cl,lights_fragment_maps:Ll,lights_fragment_end:wl,logdepthbuf_fragment:Pl,logdepthbuf_pars_fragment:Dl,logdepthbuf_pars_vertex:Il,logdepthbuf_vertex:Ul,map_fragment:yl,map_pars_fragment:Nl,map_particle_fragment:Fl,map_particle_pars_fragment:Ol,metalnessmap_fragment:Bl,metalnessmap_pars_fragment:Gl,morphinstance_vertex:Hl,morphcolor_vertex:Vl,morphnormal_vertex:kl,morphtarget_pars_vertex:Wl,morphtarget_vertex:zl,normal_fragment_begin:Xl,normal_fragment_maps:Kl,normal_pars_fragment:Yl,normal_pars_vertex:ql,normal_vertex:$l,normalmap_pars_fragment:Zl,clearcoat_normal_fragment_begin:jl,clearcoat_normal_fragment_maps:Ql,clearcoat_pars_fragment:Jl,iridescence_pars_fragment:ef,opaque_fragment:tf,packing:nf,premultiplied_alpha_fragment:rf,project_vertex:af,dithering_fragment:of,dithering_pars_fragment:sf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:ff,shadowmap_pars_vertex:df,shadowmap_vertex:uf,shadowmask_pars_fragment:pf,skinbase_vertex:hf,skinning_pars_vertex:mf,skinning_vertex:_f,skinnormal_vertex:gf,specularmap_fragment:vf,specularmap_pars_fragment:Sf,tonemapping_fragment:Ef,tonemapping_pars_fragment:xf,transmission_fragment:Mf,transmission_pars_fragment:Tf,uv_pars_fragment:Af,uv_pars_vertex:Rf,uv_vertex:bf,worldpos_vertex:Cf,background_vert:Lf,background_frag:wf,backgroundCube_vert:Pf,backgroundCube_frag:Df,cube_vert:If,cube_frag:Uf,depth_vert:yf,depth_frag:Nf,distance_vert:Ff,distance_frag:Of,equirect_vert:Bf,equirect_frag:Gf,linedashed_vert:Hf,linedashed_frag:Vf,meshbasic_vert:kf,meshbasic_frag:Wf,meshlambert_vert:zf,meshlambert_frag:Xf,meshmatcap_vert:Kf,meshmatcap_frag:Yf,meshnormal_vert:qf,meshnormal_frag:$f,meshphong_vert:Zf,meshphong_frag:jf,meshphysical_vert:Qf,meshphysical_frag:Jf,meshtoon_vert:ed,meshtoon_frag:td,points_vert:nd,points_frag:id,shadow_vert:rd,shadow_frag:ad,sprite_vert:od,sprite_frag:sd},me={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Xt={basic:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Pt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Pt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Pt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new rt(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Pt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Pt([me.points,me.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Pt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Pt([me.common,me.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Pt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Pt([me.sprite,me.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Pt([me.common,me.displacementmap,{referencePosition:{value:new Ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Pt([me.lights,me.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Xt.physical={uniforms:Pt([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const hi={r:0,b:0,g:0},gn=new qa,cd=new $t;function ld(e,n,t,i,a,r){const o=new rt(0);let c=a===!0?0:1,l,u,v=null,g=0,p=null;function _(A){let L=A.isScene===!0?A.background:null;if(L&&L.isTexture){const R=A.backgroundBlurriness>0;L=n.get(L,R)}return L}function T(A){let L=!1;const R=_(A);R===null?d(o,c):R&&R.isColor&&(d(R,1),L=!0);const F=e.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(A,L){const R=_(L);R&&(R.isCubeTexture||R.mapping===Ri)?(u===void 0&&(u=new Ht(new lr(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Qi(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),gn.copy(L.backgroundRotation),gn.x*=-1,gn.y*=-1,gn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(gn.y*=-1,gn.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cd.makeRotationFromEuler(gn)),u.material.toneMapped=_t.getTransfer(R.colorSpace)!==dt,(v!==R||g!==R.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,v=R,g=R.version,p=e.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ht(new cr(2,2),new rn({name:"BackgroundMaterial",uniforms:Qi(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=_t.getTransfer(R.colorSpace)!==dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||g!==R.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,v=R,g=R.version,p=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function d(A,L){A.getRGB(hi,Ya(e)),t.buffers.color.setClear(hi.r,hi.g,hi.b,L,r)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,L=1){o.set(A),c=L,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,d(o,c)},render:T,addToRenderList:y,dispose:f}}function fd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function c(P,K,Z,q,J){let k=!1;const V=g(P,q,Z,K);r!==V&&(r=V,u(r.object)),k=_(P,q,Z,J),k&&T(P,q,Z,J),J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,R(P,K,Z,q),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function l(){return e.createVertexArray()}function u(P){return e.bindVertexArray(P)}function v(P){return e.deleteVertexArray(P)}function g(P,K,Z,q){const J=q.wireframe===!0;let k=i[K.id];k===void 0&&(k={},i[K.id]=k);const V=P.isInstancedMesh===!0?P.id:0;let se=k[V];se===void 0&&(se={},k[V]=se);let de=se[Z.id];de===void 0&&(de={},se[Z.id]=de);let Te=de[J];return Te===void 0&&(Te=p(l()),de[J]=Te),Te}function p(P){const K=[],Z=[],q=[];for(let J=0;J<t;J++)K[J]=0,Z[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:Z,attributeDivisors:q,object:P,attributes:{},index:null}}function _(P,K,Z,q){const J=r.attributes,k=K.attributes;let V=0;const se=Z.getAttributes();for(const de in se)if(se[de].location>=0){const Ie=J[de];let Ee=k[de];if(Ee===void 0&&(de==="instanceMatrix"&&P.instanceMatrix&&(Ee=P.instanceMatrix),de==="instanceColor"&&P.instanceColor&&(Ee=P.instanceColor)),Ie===void 0||Ie.attribute!==Ee||Ee&&Ie.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==q}function T(P,K,Z,q){const J={},k=K.attributes;let V=0;const se=Z.getAttributes();for(const de in se)if(se[de].location>=0){let Ie=k[de];Ie===void 0&&(de==="instanceMatrix"&&P.instanceMatrix&&(Ie=P.instanceMatrix),de==="instanceColor"&&P.instanceColor&&(Ie=P.instanceColor));const Ee={};Ee.attribute=Ie,Ie&&Ie.data&&(Ee.data=Ie.data),J[de]=Ee,V++}r.attributes=J,r.attributesNum=V,r.index=q}function y(){const P=r.newAttributes;for(let K=0,Z=P.length;K<Z;K++)P[K]=0}function d(P){f(P,0)}function f(P,K){const Z=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;Z[P]=1,q[P]===0&&(e.enableVertexAttribArray(P),q[P]=1),J[P]!==K&&(e.vertexAttribDivisor(P,K),J[P]=K)}function A(){const P=r.newAttributes,K=r.enabledAttributes;for(let Z=0,q=K.length;Z<q;Z++)K[Z]!==P[Z]&&(e.disableVertexAttribArray(Z),K[Z]=0)}function L(P,K,Z,q,J,k,V){V===!0?e.vertexAttribIPointer(P,K,Z,J,k):e.vertexAttribPointer(P,K,Z,q,J,k)}function R(P,K,Z,q){y();const J=q.attributes,k=Z.getAttributes(),V=K.defaultAttributeValues;for(const se in k){const de=k[se];if(de.location>=0){let Te=J[se];if(Te===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(Te=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(Te=P.instanceColor)),Te!==void 0){const Ie=Te.normalized,Ee=Te.itemSize,Xe=n.get(Te);if(Xe===void 0)continue;const ot=Xe.buffer,ft=Xe.type,j=Xe.bytesPerElement,re=ft===e.INT||ft===e.UNSIGNED_INT||Te.gpuType===Xa;if(Te.isInterleavedBufferAttribute){const ce=Te.data,Be=ce.stride,ye=Te.offset;if(ce.isInstancedInterleavedBuffer){for(let Ue=0;Ue<de.locationSize;Ue++)f(de.location+Ue,ce.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ue=0;Ue<de.locationSize;Ue++)d(de.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let Ue=0;Ue<de.locationSize;Ue++)L(de.location+Ue,Ee/de.locationSize,ft,Ie,Be*j,(ye+Ee/de.locationSize*Ue)*j,re)}else{if(Te.isInstancedBufferAttribute){for(let ce=0;ce<de.locationSize;ce++)f(de.location+ce,Te.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ce=0;ce<de.locationSize;ce++)d(de.location+ce);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let ce=0;ce<de.locationSize;ce++)L(de.location+ce,Ee/de.locationSize,ft,Ie,Ee*j,Ee/de.locationSize*ce*j,re)}}else if(V!==void 0){const Ie=V[se];if(Ie!==void 0)switch(Ie.length){case 2:e.vertexAttrib2fv(de.location,Ie);break;case 3:e.vertexAttrib3fv(de.location,Ie);break;case 4:e.vertexAttrib4fv(de.location,Ie);break;default:e.vertexAttrib1fv(de.location,Ie)}}}}A()}function F(){E();for(const P in i){const K=i[P];for(const Z in K){const q=K[Z];for(const J in q){const k=q[J];for(const V in k)v(k[V].object),delete k[V];delete q[J]}}delete i[P]}}function I(P){if(i[P.id]===void 0)return;const K=i[P.id];for(const Z in K){const q=K[Z];for(const J in q){const k=q[J];for(const V in k)v(k[V].object),delete k[V];delete q[J]}}delete i[P.id]}function B(P){for(const K in i){const Z=i[K];for(const q in Z){const J=Z[q];if(J[P.id]===void 0)continue;const k=J[P.id];for(const V in k)v(k[V].object),delete k[V];delete J[P.id]}}}function m(P){for(const K in i){const Z=i[K],q=P.isInstancedMesh===!0?P.id:0,J=Z[q];if(J!==void 0){for(const k in J){const V=J[k];for(const se in V)v(V[se].object),delete V[se];delete J[k]}delete Z[q],Object.keys(Z).length===0&&delete i[K]}}}function E(){Q(),o=!0,r!==a&&(r=a,u(r.object))}function Q(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:E,resetDefaultState:Q,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfObject:m,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:d,disableUnusedAttributes:A}}function dd(e,n,t){let i;function a(u){i=u}function r(u,v){e.drawArrays(i,u,v),t.update(v,i,1)}function o(u,v,g){g!==0&&(e.drawArraysInstanced(i,u,v,g),t.update(v,i,g))}function c(u,v,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,v,0,g);let _=0;for(let T=0;T<g;T++)_+=v[T];t.update(_,i,1)}function l(u,v,g,p){if(g===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let T=0;T<u.length;T++)o(u[T],v[T],p[T]);else{_.multiDrawArraysInstancedWEBGL(i,u,0,v,0,p,0,g);let T=0;for(let y=0;y<g;y++)T+=v[y]*p[y];t.update(T,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function ud(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const B=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(B){return!(B!==en&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(B){const m=B===pn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(B!==Kt&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==dn&&!m)}function l(B){if(B==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const v=l(u);v!==u&&(lt("WebGLRenderer:",u,"not supported, using",v,"instead."),u=v);const g=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:T,maxTextureSize:y,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:R,maxSamples:F,samples:I}}function pd(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new cs,c=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){const _=g.length!==0||p||i!==0||a;return a=p,i=g.length,_},this.beginShadows=function(){r=!0,v(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=v(g,p,0)},this.setState=function(g,p,_){const T=g.clippingPlanes,y=g.clipIntersection,d=g.clipShadows,f=e.get(g);if(!a||T===null||T.length===0||r&&!d)r?v(null):u();else{const A=r?0:i,L=A*4;let R=f.clippingState||null;l.value=R,R=v(T,p,L,_);for(let F=0;F!==L;++F)R[F]=t[F];f.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(g,p,_,T){const y=g!==null?g.length:0;let d=null;if(y!==0){if(d=l.value,T!==!0||d===null){const f=_+y*4,A=p.matrixWorldInverse;c.getNormalMatrix(A),(d===null||d.length<f)&&(d=new Float32Array(f));for(let L=0,R=_;L!==y;++L,R+=4)o.copy(g[L]).applyMatrix4(A,c),o.normal.toArray(d,R),d[R+3]=o.constant}l.value=d,l.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,d}}const un=4,aa=[.125,.215,.35,.446,.526,.582],En=20,hd=256,qn=new ar,oa=new rt;let Vi=null,ki=0,Wi=0,zi=!1;const md=new Ve;class sa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=md}=r;Vi=this._renderer.getRenderTarget(),ki=this._renderer.getActiveCubeFace(),Wi=this._renderer.getActiveMipmapLevel(),zi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,i,a,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=la(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Vi,ki,Wi),this._renderer.xr.enabled=zi,n.scissorTest=!1,wn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ii||n.mapping===Gn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Vi=this._renderer.getRenderTarget(),ki=this._renderer.getActiveCubeFace(),Wi=this._renderer.getActiveMipmapLevel(),zi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:pn,format:en,colorSpace:Nt,depthBuffer:!1},a=ca(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ca(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_d(r)),this._blurMaterial=vd(r,n,t),this._ggxMaterial=gd(r,n,t)}return a}_compileMaterial(n){const t=new Ht(new ri,n);this._renderer.compile(t,qn)}_sceneToCubeUV(n,t,i,a,r){const l=new yn(90,1,t,i),u=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,_=g.toneMapping;g.getClearColor(oa),g.toneMapping=Gt,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new lr,new xn({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,d=y.material;let f=!1;const A=n.background;A?A.isColor&&(d.color.copy(A),n.background=null,f=!0):(d.color.copy(oa),f=!0);for(let L=0;L<6;L++){const R=L%3;R===0?(l.up.set(0,u[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+v[L],r.y,r.z)):R===1?(l.up.set(0,0,u[L]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+v[L],r.z)):(l.up.set(0,u[L],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+v[L]));const F=this._cubeSize;wn(a,R*F,L>2?F:0,F,F),g.setRenderTarget(a),f&&g.render(y,l),g.render(n,l)}g.toneMapping=_,g.autoClear=p,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===ii||n.mapping===Gn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=fa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=la());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const l=this._cubeSize;wn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,qn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const l=o.uniforms,u=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),g=Math.sqrt(u*u-v*v),p=0+u*1.25,_=g*p,{_lodMax:T}=this,y=this._sizeLods[i],d=3*y*(i>T-un?i-T+un:0),f=4*(this._cubeSize-y);l.envMap.value=n.texture,l.roughness.value=_,l.mipInt.value=T-t,wn(r,d,f,3*y,2*y),a.setRenderTarget(r),a.render(c,qn),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=T-i,wn(n,d,f,3*y,2*y),a.setRenderTarget(n),a.render(c,qn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&pt("blur direction must be either latitudinal or longitudinal!");const v=3,g=this._lodMeshes[a];g.material=u;const p=u.uniforms,_=this._sizeLods[i]-1,T=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*En-1),y=r/T,d=isFinite(r)?1+Math.floor(v*y):En;d>En&&lt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${En}`);const f=[];let A=0;for(let B=0;B<En;++B){const m=B/y,E=Math.exp(-m*m/2);f.push(E),B===0?A+=E:B<d&&(A+=2*E)}for(let B=0;B<f.length;B++)f[B]=f[B]/A;p.envMap.value=n.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:L}=this;p.dTheta.value=T,p.mipInt.value=L-i;const R=this._sizeLods[a],F=3*R*(a>L-un?a-L+un:0),I=4*(this._cubeSize-R);wn(t,F,I,3*R,2*R),l.setRenderTarget(t),l.render(g,qn)}}function _d(e){const n=[],t=[],i=[];let a=e;const r=e-un+1+aa.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let l=1/c;o>e-un?l=aa[o-e+un-1]:o===0&&(l=0),t.push(l);const u=1/(c-2),v=-u,g=1+u,p=[v,v,g,v,g,g,v,v,g,g,v,g],_=6,T=6,y=3,d=2,f=1,A=new Float32Array(y*T*_),L=new Float32Array(d*T*_),R=new Float32Array(f*T*_);for(let I=0;I<_;I++){const B=I%3*2/3-1,m=I>2?0:-1,E=[B,m,0,B+2/3,m,0,B+2/3,m+1,0,B,m,0,B+2/3,m+1,0,B,m+1,0];A.set(E,y*T*I),L.set(p,d*T*I);const Q=[I,I,I,I,I,I];R.set(Q,f*T*I)}const F=new ri;F.setAttribute("position",new Mn(A,y)),F.setAttribute("uv",new Mn(L,d)),F.setAttribute("faceIndex",new Mn(R,f)),i.push(new Ht(F,null)),a>un&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function ca(e,n,t){const i=new qt(e,n,t);return i.texture.mapping=Ri,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wn(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function gd(e,n,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hd,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bi(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function vd(e,n,t){const i=new Float32Array(En),a=new Ve(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:En,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bi(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function la(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bi(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function fa(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function bi(){return`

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
	`}class po extends qt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new $a(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new lr(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yt,blending:nn});r.uniforms.tEquirect.value=t;const o=new Ht(a,r),c=t.minFilter;return t.minFilter===fn&&(t.minFilter=Rt),new Us(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function Sd(e){let n=new WeakMap,t=new WeakMap,i=null;function a(p,_=!1){return p==null?null:_?o(p):r(p)}function r(p){if(p&&p.isTexture){const _=p.mapping;if(_===Bi||_===Gi)if(n.has(p)){const T=n.get(p).texture;return c(T,p.mapping)}else{const T=p.image;if(T&&T.height>0){const y=new po(T.height);return y.fromEquirectangularTexture(e,p),n.set(p,y),p.addEventListener("dispose",u),c(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const _=p.mapping,T=_===Bi||_===Gi,y=_===ii||_===Gn;if(T||y){let d=t.get(p);const f=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new sa(e)),d=T?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const A=p.image;return T&&A&&A.height>0||y&&A&&l(A)?(i===null&&(i=new sa(e)),d=T?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",v),d.texture):null}}}return p}function c(p,_){return _===Bi?p.mapping=ii:_===Gi&&(p.mapping=Gn),p}function l(p){let _=0;const T=6;for(let y=0;y<T;y++)p[y]!==void 0&&_++;return _===T}function u(p){const _=p.target;_.removeEventListener("dispose",u);const T=n.get(_);T!==void 0&&(n.delete(_),T.dispose())}function v(p){const _=p.target;_.removeEventListener("dispose",v);const T=t.get(_);T!==void 0&&(t.delete(_),T.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function Ed(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Fa("WebGLRenderer: "+i+" extension not supported."),a}}}function xd(e,n,t,i){const a={},r=new WeakMap;function o(g){const p=g.target;p.index!==null&&n.remove(p.index);for(const T in p.attributes)n.remove(p.attributes[T]);p.removeEventListener("dispose",o),delete a[p.id];const _=r.get(p);_&&(n.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(g,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function l(g){const p=g.attributes;for(const _ in p)n.update(p[_],e.ARRAY_BUFFER)}function u(g){const p=[],_=g.index,T=g.attributes.position;let y=0;if(T===void 0)return;if(_!==null){const A=_.array;y=_.version;for(let L=0,R=A.length;L<R;L+=3){const F=A[L+0],I=A[L+1],B=A[L+2];p.push(F,I,I,B,B,F)}}else{const A=T.array;y=T.version;for(let L=0,R=A.length/3-1;L<R;L+=3){const F=L+0,I=L+1,B=L+2;p.push(F,I,I,B,B,F)}}const d=new(T.count>=65535?ys:Ns)(p,1);d.version=y;const f=r.get(g);f&&n.remove(f),r.set(g,d)}function v(g){const p=r.get(g);if(p){const _=g.index;_!==null&&p.version<_.version&&u(g)}else u(g);return r.get(g)}return{get:c,update:l,getWireframeAttribute:v}}function Md(e,n,t){let i;function a(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function l(p,_){e.drawElements(i,_,r,p*o),t.update(_,i,1)}function u(p,_,T){T!==0&&(e.drawElementsInstanced(i,_,r,p*o,T),t.update(_,i,T))}function v(p,_,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,p,0,T);let d=0;for(let f=0;f<T;f++)d+=_[f];t.update(d,i,1)}function g(p,_,T,y){if(T===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)u(p[f]/o,_[f],y[f]);else{d.multiDrawElementsInstancedWEBGL(i,_,0,r,p,0,y,0,T);let f=0;for(let A=0;A<T;A++)f+=_[A]*y[A];t.update(f,i,1)}}this.setMode=a,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function Td(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Ad(e,n,t){const i=new WeakMap,a=new Dt;function r(o,c,l){const u=o.morphTargetInfluences,v=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=v!==void 0?v.length:0;let p=i.get(c);if(p===void 0||p.count!==g){let E=function(){B.dispose(),i.delete(c),c.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();const _=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let L=0;_===!0&&(L=1),T===!0&&(L=2),y===!0&&(L=3);let R=c.attributes.position.count*L,F=1;R>n.maxTextureSize&&(F=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const I=new Float32Array(R*F*4*g),B=new Ka(I,R,F,g);B.type=dn,B.needsUpdate=!0;const m=L*4;for(let Q=0;Q<g;Q++){const P=d[Q],K=f[Q],Z=A[Q],q=R*F*4*Q;for(let J=0;J<P.count;J++){const k=J*m;_===!0&&(a.fromBufferAttribute(P,J),I[q+k+0]=a.x,I[q+k+1]=a.y,I[q+k+2]=a.z,I[q+k+3]=0),T===!0&&(a.fromBufferAttribute(K,J),I[q+k+4]=a.x,I[q+k+5]=a.y,I[q+k+6]=a.z,I[q+k+7]=0),y===!0&&(a.fromBufferAttribute(Z,J),I[q+k+8]=a.x,I[q+k+9]=a.y,I[q+k+10]=a.z,I[q+k+11]=Z.itemSize===4?a.w:1)}}p={count:g,texture:B,size:new Tt(R,F)},i.set(c,p),c.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let y=0;y<u.length;y++)_+=u[y];const T=c.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",T),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function Rd(e,n,t,i,a){let r=new WeakMap;function o(u){const v=a.render.frame,g=u.geometry,p=n.get(u,g);if(r.get(p)!==v&&(n.update(p),r.set(p,v)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==v&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,v))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==v&&(_.update(),r.set(_,v))}return p}function c(){r=new WeakMap}function l(u){const v=u.target;v.removeEventListener("dispose",l),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:o,dispose:c}}const bd={[no]:"LINEAR_TONE_MAPPING",[to]:"REINHARD_TONE_MAPPING",[eo]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[Qa]:"AGX_TONE_MAPPING",[ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function Cd(e,n,t,i,a){const r=new qt(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new qt(n,t,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new ri;c.setAttribute("position",new _r([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new _r([0,2,0,0,2,0],2));const l=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(c,l),v=new ar(-1,1,1,-1,0,1);let g=null,p=null,_=!1,T,y=null,d=[],f=!1;this.setSize=function(A,L){r.setSize(A,L),o.setSize(A,L);for(let R=0;R<d.length;R++){const F=d[R];F.setSize&&F.setSize(A,L)}},this.setEffects=function(A){d=A,f=d.length>0&&d[0].isRenderPass===!0;const L=r.width,R=r.height;for(let F=0;F<d.length;F++){const I=d[F];I.setSize&&I.setSize(L,R)}},this.begin=function(A,L){if(_||A.toneMapping===Gt&&d.length===0)return!1;if(y=L,L!==null){const R=L.width,F=L.height;(r.width!==R||r.height!==F)&&this.setSize(R,F)}return f===!1&&A.setRenderTarget(r),T=A.toneMapping,A.toneMapping=Gt,!0},this.hasRenderPass=function(){return f},this.end=function(A,L){A.toneMapping=T,_=!0;let R=r,F=o;for(let I=0;I<d.length;I++){const B=d[I];if(B.enabled!==!1&&(B.render(A,F,R,L),B.needsSwap!==!1)){const m=R;R=F,F=m}}if(g!==A.outputColorSpace||p!==A.toneMapping){g=A.outputColorSpace,p=A.toneMapping,l.defines={},_t.getTransfer(g)===dt&&(l.defines.SRGB_TRANSFER="");const I=bd[p];I&&(l.defines[I]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(y),A.render(u,v),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o.dispose(),c.dispose(),l.dispose()}}const ho=new Ji,tr=new xi(1,1),mo=new Ka,_o=new Os,go=new $a,da=[],ua=[],pa=new Float32Array(16),ha=new Float32Array(9),ma=new Float32Array(4);function Hn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=da[a];if(r===void 0&&(r=new Float32Array(a),da[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function Et(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function xt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ci(e,n){let t=ua[n];t===void 0&&(t=new Int32Array(n),ua[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ld(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2fv(this.addr,n),xt(t,n)}}function Pd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Et(t,n))return;e.uniform3fv(this.addr,n),xt(t,n)}}function Dd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4fv(this.addr,n),xt(t,n)}}function Id(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;ma.set(i),e.uniformMatrix2fv(this.addr,!1,ma),xt(t,i)}}function Ud(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;ha.set(i),e.uniformMatrix3fv(this.addr,!1,ha),xt(t,i)}}function yd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;pa.set(i),e.uniformMatrix4fv(this.addr,!1,pa),xt(t,i)}}function Nd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Fd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2iv(this.addr,n),xt(t,n)}}function Od(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Et(t,n))return;e.uniform3iv(this.addr,n),xt(t,n)}}function Bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4iv(this.addr,n),xt(t,n)}}function Gd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2uiv(this.addr,n),xt(t,n)}}function Vd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Et(t,n))return;e.uniform3uiv(this.addr,n),xt(t,n)}}function kd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4uiv(this.addr,n),xt(t,n)}}function Wd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(tr.compareFunction=t.isReversedDepthBuffer()?or:sr,r=tr):r=ho,t.setTexture2D(n||r,a)}function zd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||_o,a)}function Xd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||go,a)}function Kd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||mo,a)}function Yd(e){switch(e){case 5126:return Ld;case 35664:return wd;case 35665:return Pd;case 35666:return Dd;case 35674:return Id;case 35675:return Ud;case 35676:return yd;case 5124:case 35670:return Nd;case 35667:case 35671:return Fd;case 35668:case 35672:return Od;case 35669:case 35673:return Bd;case 5125:return Gd;case 36294:return Hd;case 36295:return Vd;case 36296:return kd;case 35678:case 36198:case 36298:case 36306:case 35682:return Wd;case 35679:case 36299:case 36307:return zd;case 35680:case 36300:case 36308:case 36293:return Xd;case 36289:case 36303:case 36311:case 36292:return Kd}}function qd(e,n){e.uniform1fv(this.addr,n)}function $d(e,n){const t=Hn(n,this.size,2);e.uniform2fv(this.addr,t)}function Zd(e,n){const t=Hn(n,this.size,3);e.uniform3fv(this.addr,t)}function jd(e,n){const t=Hn(n,this.size,4);e.uniform4fv(this.addr,t)}function Qd(e,n){const t=Hn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Jd(e,n){const t=Hn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function eu(e,n){const t=Hn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function tu(e,n){e.uniform1iv(this.addr,n)}function nu(e,n){e.uniform2iv(this.addr,n)}function iu(e,n){e.uniform3iv(this.addr,n)}function ru(e,n){e.uniform4iv(this.addr,n)}function au(e,n){e.uniform1uiv(this.addr,n)}function ou(e,n){e.uniform2uiv(this.addr,n)}function su(e,n){e.uniform3uiv(this.addr,n)}function cu(e,n){e.uniform4uiv(this.addr,n)}function lu(e,n,t){const i=this.cache,a=n.length,r=Ci(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=tr:o=ho;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function fu(e,n,t){const i=this.cache,a=n.length,r=Ci(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||_o,r[o])}function du(e,n,t){const i=this.cache,a=n.length,r=Ci(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||go,r[o])}function uu(e,n,t){const i=this.cache,a=n.length,r=Ci(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||mo,r[o])}function pu(e){switch(e){case 5126:return qd;case 35664:return $d;case 35665:return Zd;case 35666:return jd;case 35674:return Qd;case 35675:return Jd;case 35676:return eu;case 5124:case 35670:return tu;case 35667:case 35671:return nu;case 35668:case 35672:return iu;case 35669:case 35673:return ru;case 5125:return au;case 36294:return ou;case 36295:return su;case 36296:return cu;case 35678:case 36198:case 36298:case 36306:case 35682:return lu;case 35679:case 36299:case 36307:return fu;case 35680:case 36300:case 36308:case 36293:return du;case 36289:case 36303:case 36311:case 36292:return uu}}class hu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yd(t.type)}}class mu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pu(t.type)}}class _u{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const Xi=/(\w+)(\])?(\[|\.)?/g;function _a(e,n){e.seq.push(n),e.map[n.id]=n}function gu(e,n,t){const i=e.name,a=i.length;for(Xi.lastIndex=0;;){const r=Xi.exec(i),o=Xi.lastIndex;let c=r[1];const l=r[2]==="]",u=r[3];if(l&&(c=c|0),u===void 0||u==="["&&o+2===a){_a(t,u===void 0?new hu(c,e,n):new mu(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new _u(c),_a(t,g)),t=g}}}class Ei{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),l=n.getUniformLocation(t,c.name);gu(c,l,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],l=i[c.id];l.needsUpdate!==!1&&c.setValue(n,l.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function ga(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const vu=37297;let Su=0;function Eu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const va=new tt;function xu(e){_t._getMatrix(va,_t.workingColorSpace,e);const n=`mat3( ${va.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(e)){case io:return[n,"LinearTransferOETF"];case dt:return[n,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Sa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Eu(e.getShaderSource(n),c)}else return r}function Mu(e,n){const t=xu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Tu={[no]:"Linear",[to]:"Reinhard",[eo]:"Cineon",[Ja]:"ACESFilmic",[Qa]:"AgX",[ja]:"Neutral",[Za]:"Custom"};function Au(e,n){const t=Tu[n];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mi=new Ve;function Ru(){_t.getLuminanceCoefficients(mi);const e=mi.x.toFixed(4),n=mi.y.toFixed(4),t=mi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jn).join(`
`)}function Cu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Lu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function Jn(e){return e!==""}function Ea(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function xa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function nr(e){return e.replace(wu,Du)}const Pu=new Map;function Du(e,n){let t=ze[n];if(t===void 0){const i=Pu.get(n);if(i!==void 0)t=ze[i],lt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return nr(t)}const Iu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ma(e){return e.replace(Iu,Uu)}function Uu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Ta(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const yu={[gi]:"SHADOWMAP_TYPE_PCF",[Qn]:"SHADOWMAP_TYPE_VSM"};function Nu(e){return yu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fu={[ii]:"ENVMAP_TYPE_CUBE",[Gn]:"ENVMAP_TYPE_CUBE",[Ri]:"ENVMAP_TYPE_CUBE_UV"};function Ou(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Fu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Bu={[Gn]:"ENVMAP_MODE_REFRACTION"};function Gu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Bu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hu={[Vs]:"ENVMAP_BLENDING_MULTIPLY",[Hs]:"ENVMAP_BLENDING_MIX",[Gs]:"ENVMAP_BLENDING_ADD"};function Vu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Hu[e.combine]||"ENVMAP_BLENDING_NONE"}function ku(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Wu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const l=Nu(t),u=Ou(t),v=Gu(t),g=Vu(t),p=ku(t),_=bu(t),T=Cu(r),y=a.createProgram();let d,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Jn).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Jn).join(`
`),f.length>0&&(f+=`
`)):(d=[Ta(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),f=[Ta(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",t.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gt?"#define TONE_MAPPING":"",t.toneMapping!==Gt?ze.tonemapping_pars_fragment:"",t.toneMapping!==Gt?Au("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Mu("linearToOutputTexel",t.outputColorSpace),Ru(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jn).join(`
`)),o=nr(o),o=Ea(o,t),o=xa(o,t),c=nr(c),c=Ea(c,t),c=xa(c,t),o=Ma(o),c=Ma(c),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,d=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const L=A+d+o,R=A+f+c,F=ga(a,a.VERTEX_SHADER,L),I=ga(a,a.FRAGMENT_SHADER,R);a.attachShader(y,F),a.attachShader(y,I),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function B(P){if(e.debug.checkShaderErrors){const K=a.getProgramInfoLog(y)||"",Z=a.getShaderInfoLog(F)||"",q=a.getShaderInfoLog(I)||"",J=K.trim(),k=Z.trim(),V=q.trim();let se=!0,de=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(se=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,F,I);else{const Te=Sa(a,F,"vertex"),Ie=Sa(a,I,"fragment");pt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+J+`
`+Te+`
`+Ie)}else J!==""?lt("WebGLProgram: Program Info Log:",J):(k===""||V==="")&&(de=!1);de&&(P.diagnostics={runnable:se,programLog:J,vertexShader:{log:k,prefix:d},fragmentShader:{log:V,prefix:f}})}a.deleteShader(F),a.deleteShader(I),m=new Ei(a,y),E=Lu(a,y)}let m;this.getUniforms=function(){return m===void 0&&B(this),m};let E;this.getAttributes=function(){return E===void 0&&B(this),E};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=a.getProgramParameter(y,vu)),Q},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Su++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=I,this}let zu=0;class Xu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ku(n),t.set(n,i)),i}}class Ku{constructor(n){this.id=zu++,this.code=n,this.usedTimes=0}}function Yu(e,n,t,i,a,r){const o=new Fs,c=new Xu,l=new Set,u=[],v=new Map,g=i.logarithmicDepthBuffer;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,E,Q,P,K){const Z=P.fog,q=K.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=n.get(m.envMap||J,k),se=V&&V.mapping===Ri?V.image.height:null,de=_[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&lt("WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=Te!==void 0?Te.length:0;let Ee=0;q.morphAttributes.position!==void 0&&(Ee=1),q.morphAttributes.normal!==void 0&&(Ee=2),q.morphAttributes.color!==void 0&&(Ee=3);let Xe,ot,ft,j;if(de){const it=Xt[de];Xe=it.vertexShader,ot=it.fragmentShader}else Xe=m.vertexShader,ot=m.fragmentShader,c.update(m),ft=c.getVertexShaderID(m),j=c.getFragmentShaderID(m);const re=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Be=K.isInstancedMesh===!0,ye=K.isBatchedMesh===!0,Ue=!!m.map,gt=!!m.matcap,Ye=!!V,je=!!m.aoMap,Qe=!!m.lightMap,Fe=!!m.bumpMap,nt=!!m.normalMap,b=!!m.displacementMap,ut=!!m.emissiveMap,qe=!!m.metalnessMap,Je=!!m.roughnessMap,xe=m.anisotropy>0,S=m.clearcoat>0,s=m.dispersion>0,D=m.iridescence>0,Y=m.sheen>0,ee=m.transmission>0,X=xe&&!!m.anisotropyMap,Me=S&&!!m.clearcoatMap,oe=S&&!!m.clearcoatNormalMap,De=S&&!!m.clearcoatRoughnessMap,Ne=D&&!!m.iridescenceMap,ne=D&&!!m.iridescenceThicknessMap,ae=Y&&!!m.sheenColorMap,ge=Y&&!!m.sheenRoughnessMap,ve=!!m.specularMap,_e=!!m.specularColorMap,ke=!!m.specularIntensityMap,w=ee&&!!m.transmissionMap,fe=ee&&!!m.thicknessMap,te=!!m.gradientMap,le=!!m.alphaMap,ie=m.alphaTest>0,z=!!m.alphaHash,Ae=!!m.extensions;let Oe=Gt;m.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Oe=e.toneMapping);const ct={shaderID:de,shaderType:m.type,shaderName:m.name,vertexShader:Xe,fragmentShader:ot,defines:m.defines,customVertexShaderID:ft,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ye,batchingColor:ye&&K._colorsTexture!==null,instancing:Be,instancingColor:Be&&K.instanceColor!==null,instancingMorph:Be&&K.morphTexture!==null,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Nt,alphaToCoverage:!!m.alphaToCoverage,map:Ue,matcap:gt,envMap:Ye,envMapMode:Ye&&V.mapping,envMapCubeUVHeight:se,aoMap:je,lightMap:Qe,bumpMap:Fe,normalMap:nt,displacementMap:b,emissiveMap:ut,normalMapObjectSpace:nt&&m.normalMapType===Is,normalMapTangentSpace:nt&&m.normalMapType===Ds,metalnessMap:qe,roughnessMap:Je,anisotropy:xe,anisotropyMap:X,clearcoat:S,clearcoatMap:Me,clearcoatNormalMap:oe,clearcoatRoughnessMap:De,dispersion:s,iridescence:D,iridescenceMap:Ne,iridescenceThicknessMap:ne,sheen:Y,sheenColorMap:ae,sheenRoughnessMap:ge,specularMap:ve,specularColorMap:_e,specularIntensityMap:ke,transmission:ee,transmissionMap:w,thicknessMap:fe,gradientMap:te,opaque:m.transparent===!1&&m.blending===vi&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:ie,alphaHash:z,combine:m.combine,mapUv:Ue&&T(m.map.channel),aoMapUv:je&&T(m.aoMap.channel),lightMapUv:Qe&&T(m.lightMap.channel),bumpMapUv:Fe&&T(m.bumpMap.channel),normalMapUv:nt&&T(m.normalMap.channel),displacementMapUv:b&&T(m.displacementMap.channel),emissiveMapUv:ut&&T(m.emissiveMap.channel),metalnessMapUv:qe&&T(m.metalnessMap.channel),roughnessMapUv:Je&&T(m.roughnessMap.channel),anisotropyMapUv:X&&T(m.anisotropyMap.channel),clearcoatMapUv:Me&&T(m.clearcoatMap.channel),clearcoatNormalMapUv:oe&&T(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&T(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&T(m.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(m.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(m.sheenColorMap.channel),sheenRoughnessMapUv:ge&&T(m.sheenRoughnessMap.channel),specularMapUv:ve&&T(m.specularMap.channel),specularColorMapUv:_e&&T(m.specularColorMap.channel),specularIntensityMapUv:ke&&T(m.specularIntensityMap.channel),transmissionMapUv:w&&T(m.transmissionMap.channel),thicknessMapUv:fe&&T(m.thicknessMap.channel),alphaMapUv:le&&T(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(nt||xe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!q.attributes.uv&&(Ue||le),fog:!!Z,useFog:m.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||q.attributes.normal===void 0&&nt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ce,skinning:K.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ee,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&Q.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ue&&m.map.isVideoTexture===!0&&_t.getTransfer(m.map.colorSpace)===dt,decodeVideoTextureEmissive:ut&&m.emissiveMap.isVideoTexture===!0&&_t.getTransfer(m.emissiveMap.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===yt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ae&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&m.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function d(m){const E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(const Q in m.defines)E.push(Q),E.push(m.defines[Q]);return m.isRawShaderMaterial===!1&&(f(E,m),A(E,m),E.push(e.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()}function f(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapCubeUVHeight),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.morphAttributeCount),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbes),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function A(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),m.push(o.mask)}function L(m){const E=_[m.type];let Q;if(E){const P=Xt[E];Q=Ps.clone(P.uniforms)}else Q=m.uniforms;return Q}function R(m,E){let Q=v.get(E);return Q!==void 0?++Q.usedTimes:(Q=new Wu(e,E,m,a),u.push(Q),v.set(E,Q)),Q}function F(m){if(--m.usedTimes===0){const E=u.indexOf(m);u[E]=u[u.length-1],u.pop(),v.delete(m.cacheKey),m.destroy()}}function I(m){c.remove(m)}function B(){c.dispose()}return{getParameters:y,getProgramCacheKey:d,getUniforms:L,acquireProgram:R,releaseProgram:F,releaseShaderCache:I,programs:u,dispose:B}}function qu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,l){e.get(o)[c]=l}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function $u(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Aa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ra(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p){let _=0;return p.isInstancedMesh&&(_+=2),p.isSkinnedMesh&&(_+=1),_}function c(p,_,T,y,d,f){let A=e[n];return A===void 0?(A={id:p.id,object:p,geometry:_,material:T,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:d,group:f},e[n]=A):(A.id=p.id,A.object=p,A.geometry=_,A.material=T,A.materialVariant=o(p),A.groupOrder=y,A.renderOrder=p.renderOrder,A.z=d,A.group=f),n++,A}function l(p,_,T,y,d,f){const A=c(p,_,T,y,d,f);T.transmission>0?i.push(A):T.transparent===!0?a.push(A):t.push(A)}function u(p,_,T,y,d,f){const A=c(p,_,T,y,d,f);T.transmission>0?i.unshift(A):T.transparent===!0?a.unshift(A):t.unshift(A)}function v(p,_){t.length>1&&t.sort(p||$u),i.length>1&&i.sort(_||Aa),a.length>1&&a.sort(_||Aa)}function g(){for(let p=n,_=e.length;p<_;p++){const T=e[p];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:u,finish:g,sort:v}}function Zu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Ra,e.set(i,[o])):a>=r.length?(o=new Ra,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function ju(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ve,color:new rt};break;case"SpotLight":t={position:new Ve,direction:new Ve,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ve,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ve,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new Ve,halfWidth:new Ve,halfHeight:new Ve};break}return e[n.id]=t,t}}}function Qu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ju=0;function ep(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function tp(e){const n=new ju,t=Qu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Ve);const a=new Ve,r=new $t,o=new $t;function c(u){let v=0,g=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let _=0,T=0,y=0,d=0,f=0,A=0,L=0,R=0,F=0,I=0,B=0;u.sort(ep);for(let E=0,Q=u.length;E<Q;E++){const P=u[E],K=P.color,Z=P.intensity,q=P.distance;let J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ni?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=K.r*Z,g+=K.g*Z,p+=K.b*Z;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],Z);B++}else if(P.isDirectionalLight){const k=n.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,se=t.get(P);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,i.directionalShadow[_]=se,i.directionalShadowMap[_]=J,i.directionalShadowMatrix[_]=P.shadow.matrix,A++}i.directional[_]=k,_++}else if(P.isSpotLight){const k=n.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(K).multiplyScalar(Z),k.distance=q,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[y]=k;const V=P.shadow;if(P.map&&(i.spotLightMap[F]=P.map,F++,V.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[y]=V.matrix,P.castShadow){const se=t.get(P);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=J,R++}y++}else if(P.isRectAreaLight){const k=n.get(P);k.color.copy(K).multiplyScalar(Z),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[d]=k,d++}else if(P.isPointLight){const k=n.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const V=P.shadow,se=t.get(P);se.shadowIntensity=V.intensity,se.shadowBias=V.bias,se.shadowNormalBias=V.normalBias,se.shadowRadius=V.radius,se.shadowMapSize=V.mapSize,se.shadowCameraNear=V.camera.near,se.shadowCameraFar=V.camera.far,i.pointShadow[T]=se,i.pointShadowMap[T]=J,i.pointShadowMatrix[T]=P.shadow.matrix,L++}i.point[T]=k,T++}else if(P.isHemisphereLight){const k=n.get(P);k.skyColor.copy(P.color).multiplyScalar(Z),k.groundColor.copy(P.groundColor).multiplyScalar(Z),i.hemi[f]=k,f++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=g,i.ambient[2]=p;const m=i.hash;(m.directionalLength!==_||m.pointLength!==T||m.spotLength!==y||m.rectAreaLength!==d||m.hemiLength!==f||m.numDirectionalShadows!==A||m.numPointShadows!==L||m.numSpotShadows!==R||m.numSpotMaps!==F||m.numLightProbes!==B)&&(i.directional.length=_,i.spot.length=y,i.rectArea.length=d,i.point.length=T,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=R+F-I,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=B,m.directionalLength=_,m.pointLength=T,m.spotLength=y,m.rectAreaLength=d,m.hemiLength=f,m.numDirectionalShadows=A,m.numPointShadows=L,m.numSpotShadows=R,m.numSpotMaps=F,m.numLightProbes=B,i.version=Ju++)}function l(u,v){let g=0,p=0,_=0,T=0,y=0;const d=v.matrixWorldInverse;for(let f=0,A=u.length;f<A;f++){const L=u[f];if(L.isDirectionalLight){const R=i.directional[g];R.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(d),g++}else if(L.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(d),_++}else if(L.isRectAreaLight){const R=i.rectArea[T];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(d),o.identity(),r.copy(L.matrixWorld),r.premultiply(d),o.extractRotation(r),R.halfWidth.set(L.width*.5,0,0),R.halfHeight.set(0,L.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),T++}else if(L.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(d),p++}else if(L.isHemisphereLight){const R=i.hemi[y];R.direction.setFromMatrixPosition(L.matrixWorld),R.direction.transformDirection(d),y++}}}return{setup:c,setupView:l,state:i}}function ba(e){const n=new tp(e),t=[],i=[];function a(v){u.camera=v,t.length=0,i.length=0}function r(v){t.push(v)}function o(v){i.push(v)}function c(){n.setup(t)}function l(v){n.setupView(t,v)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function np(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new ba(e),n.set(a,[c])):r>=o.length?(c=new ba(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const ip=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rp=`uniform sampler2D shadow_pass;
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
}`,ap=[new Ve(1,0,0),new Ve(-1,0,0),new Ve(0,1,0),new Ve(0,-1,0),new Ve(0,0,1),new Ve(0,0,-1)],op=[new Ve(0,-1,0),new Ve(0,-1,0),new Ve(0,0,1),new Ve(0,0,-1),new Ve(0,-1,0),new Ve(0,-1,0)],Ca=new $t,$n=new Ve,Ki=new Ve;function sp(e,n,t){let i=new Na;const a=new Tt,r=new Tt,o=new Dt,c=new ls,l=new fs,u={},v=t.maxTextureSize,g={[On]:yt,[yt]:On,[Yt]:Yt},p=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:ip,fragmentShader:rp}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const T=new ri;T.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ht(T,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gi;let f=this.type;this.render=function(I,B,m){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||I.length===0)return;this.type===ds&&(lt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=gi);const E=e.getRenderTarget(),Q=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),K=e.state;K.setBlending(nn),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Z=f!==this.type;Z&&B.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(J=>J.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,J=I.length;q<J;q++){const k=I[q],V=k.shadow;if(V===void 0){lt("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const se=V.getFrameExtents();a.multiply(se),r.copy(V.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(r.x=Math.floor(v/se.x),a.x=r.x*se.x,V.mapSize.x=r.x),a.y>v&&(r.y=Math.floor(v/se.y),a.y=r.y*se.y,V.mapSize.y=r.y));const de=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=de,V.map===null||Z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Qn){if(k.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new qt(a.x,a.y,{format:ni,type:pn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new xi(a.x,a.y,dn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Bn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=tn,V.map.depthTexture.magFilter=tn}else k.isPointLight?(V.map=new po(a.x),V.map.depthTexture=new us(a.x,An)):(V.map=new qt(a.x,a.y),V.map.depthTexture=new xi(a.x,a.y,An)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Bn,this.type===gi?(V.map.depthTexture.compareFunction=de?or:sr,V.map.depthTexture.minFilter=Rt,V.map.depthTexture.magFilter=Rt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=tn,V.map.depthTexture.magFilter=tn);V.camera.updateProjectionMatrix()}const Te=V.map.isWebGLCubeRenderTarget?6:1;for(let Ie=0;Ie<Te;Ie++){if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ie),e.clear();else{Ie===0&&(e.setRenderTarget(V.map),e.clear());const Ee=V.getViewport(Ie);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),K.viewport(o)}if(k.isPointLight){const Ee=V.camera,Xe=V.matrix,ot=k.distance||Ee.far;ot!==Ee.far&&(Ee.far=ot,Ee.updateProjectionMatrix()),$n.setFromMatrixPosition(k.matrixWorld),Ee.position.copy($n),Ki.copy(Ee.position),Ki.add(ap[Ie]),Ee.up.copy(op[Ie]),Ee.lookAt(Ki),Ee.updateMatrixWorld(),Xe.makeTranslation(-$n.x,-$n.y,-$n.z),Ca.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ca,Ee.coordinateSystem,Ee.reversedDepth)}else V.updateMatrices(k);i=V.getFrustum(),R(B,m,V.camera,k,this.type)}V.isPointLightShadow!==!0&&this.type===Qn&&A(V,m),V.needsUpdate=!1}f=this.type,d.needsUpdate=!1,e.setRenderTarget(E,Q,P)};function A(I,B){const m=n.update(y);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new qt(a.x,a.y,{format:ni,type:pn})),p.uniforms.shadow_pass.value=I.map.depthTexture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(B,null,m,p,y,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(B,null,m,_,y,null)}function L(I,B,m,E){let Q=null;const P=m.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)Q=P;else if(Q=m.isPointLight===!0?l:c,e.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const K=Q.uuid,Z=B.uuid;let q=u[K];q===void 0&&(q={},u[K]=q);let J=q[Z];J===void 0&&(J=Q.clone(),q[Z]=J,B.addEventListener("dispose",F)),Q=J}if(Q.visible=B.visible,Q.wireframe=B.wireframe,E===Qn?Q.side=B.shadowSide!==null?B.shadowSide:B.side:Q.side=B.shadowSide!==null?B.shadowSide:g[B.side],Q.alphaMap=B.alphaMap,Q.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,Q.map=B.map,Q.clipShadows=B.clipShadows,Q.clippingPlanes=B.clippingPlanes,Q.clipIntersection=B.clipIntersection,Q.displacementMap=B.displacementMap,Q.displacementScale=B.displacementScale,Q.displacementBias=B.displacementBias,Q.wireframeLinewidth=B.wireframeLinewidth,Q.linewidth=B.linewidth,m.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){const K=e.properties.get(Q);K.light=m}return Q}function R(I,B,m,E,Q){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Q===Qn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,I.matrixWorld);const Z=n.update(I),q=I.material;if(Array.isArray(q)){const J=Z.groups;for(let k=0,V=J.length;k<V;k++){const se=J[k],de=q[se.materialIndex];if(de&&de.visible){const Te=L(I,de,E,Q);I.onBeforeShadow(e,I,B,m,Z,Te,se),e.renderBufferDirect(m,null,Z,Te,I,se),I.onAfterShadow(e,I,B,m,Z,Te,se)}}}else if(q.visible){const J=L(I,q,E,Q);I.onBeforeShadow(e,I,B,m,Z,J,null),e.renderBufferDirect(m,null,Z,J,I,null),I.onAfterShadow(e,I,B,m,Z,J,null)}}const K=I.children;for(let Z=0,q=K.length;Z<q;Z++)R(K[Z],B,m,E,Q)}function F(I){I.target.removeEventListener("dispose",F);for(const m in u){const E=u[m],Q=I.target.uuid;Q in E&&(E[Q].dispose(),delete E[Q])}}}function cp(e,n){function t(){let w=!1;const fe=new Dt;let te=null;const le=new Dt(0,0,0,0);return{setMask:function(ie){te!==ie&&!w&&(e.colorMask(ie,ie,ie,ie),te=ie)},setLocked:function(ie){w=ie},setClear:function(ie,z,Ae,Oe,ct){ct===!0&&(ie*=Oe,z*=Oe,Ae*=Oe),fe.set(ie,z,Ae,Oe),le.equals(fe)===!1&&(e.clearColor(ie,z,Ae,Oe),le.copy(fe))},reset:function(){w=!1,te=null,le.set(-1,0,0,0)}}}function i(){let w=!1,fe=!1,te=null,le=null,ie=null;return{setReversed:function(z){if(fe!==z){const Ae=n.get("EXT_clip_control");z?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),fe=z;const Oe=ie;ie=null,this.setClear(Oe)}},getReversed:function(){return fe},setTest:function(z){z?re(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(z){te!==z&&!w&&(e.depthMask(z),te=z)},setFunc:function(z){if(fe&&(z=ks[z]),le!==z){switch(z){case bs:e.depthFunc(e.NEVER);break;case Rs:e.depthFunc(e.ALWAYS);break;case As:e.depthFunc(e.LESS);break;case gr:e.depthFunc(e.LEQUAL);break;case Ts:e.depthFunc(e.EQUAL);break;case Ms:e.depthFunc(e.GEQUAL);break;case xs:e.depthFunc(e.GREATER);break;case Es:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=z}},setLocked:function(z){w=z},setClear:function(z){ie!==z&&(ie=z,fe&&(z=1-z),e.clearDepth(z))},reset:function(){w=!1,te=null,le=null,ie=null,fe=!1}}}function a(){let w=!1,fe=null,te=null,le=null,ie=null,z=null,Ae=null,Oe=null,ct=null;return{setTest:function(it){w||(it?re(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(it){fe!==it&&!w&&(e.stencilMask(it),fe=it)},setFunc:function(it,Bt,bt){(te!==it||le!==Bt||ie!==bt)&&(e.stencilFunc(it,Bt,bt),te=it,le=Bt,ie=bt)},setOp:function(it,Bt,bt){(z!==it||Ae!==Bt||Oe!==bt)&&(e.stencilOp(it,Bt,bt),z=it,Ae=Bt,Oe=bt)},setLocked:function(it){w=it},setClear:function(it){ct!==it&&(e.clearStencil(it),ct=it)},reset:function(){w=!1,fe=null,te=null,le=null,ie=null,z=null,Ae=null,Oe=null,ct=null}}}const r=new t,o=new i,c=new a,l=new WeakMap,u=new WeakMap;let v={},g={},p=new WeakMap,_=[],T=null,y=!1,d=null,f=null,A=null,L=null,R=null,F=null,I=null,B=new rt(0,0,0),m=0,E=!1,Q=null,P=null,K=null,Z=null,q=null;const J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const se=e.getParameter(e.VERSION);se.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(se)[1]),k=V>=1):se.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),k=V>=2);let de=null,Te={};const Ie=e.getParameter(e.SCISSOR_BOX),Ee=e.getParameter(e.VIEWPORT),Xe=new Dt().fromArray(Ie),ot=new Dt().fromArray(Ee);function ft(w,fe,te,le){const ie=new Uint8Array(4),z=e.createTexture();e.bindTexture(w,z),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<te;Ae++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ie):e.texImage2D(fe+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ie);return z}const j={};j[e.TEXTURE_2D]=ft(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=ft(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=ft(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=ft(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),re(e.DEPTH_TEST),o.setFunc(gr),Fe(!1),nt(Zr),re(e.CULL_FACE),je(nn);function re(w){v[w]!==!0&&(e.enable(w),v[w]=!0)}function ce(w){v[w]!==!1&&(e.disable(w),v[w]=!1)}function Be(w,fe){return g[w]!==fe?(e.bindFramebuffer(w,fe),g[w]=fe,w===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=fe),w===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function ye(w,fe){let te=_,le=!1;if(w){te=p.get(fe),te===void 0&&(te=[],p.set(fe,te));const ie=w.textures;if(te.length!==ie.length||te[0]!==e.COLOR_ATTACHMENT0){for(let z=0,Ae=ie.length;z<Ae;z++)te[z]=e.COLOR_ATTACHMENT0+z;te.length=ie.length,le=!0}}else te[0]!==e.BACK&&(te[0]=e.BACK,le=!0);le&&e.drawBuffers(te)}function Ue(w){return T!==w?(e.useProgram(w),T=w,!0):!1}const gt={[Yn]:e.FUNC_ADD,[Ho]:e.FUNC_SUBTRACT,[Go]:e.FUNC_REVERSE_SUBTRACT};gt[Ws]=e.MIN,gt[zs]=e.MAX;const Ye={[ts]:e.ZERO,[es]:e.ONE,[Jo]:e.SRC_COLOR,[Qo]:e.SRC_ALPHA,[jo]:e.SRC_ALPHA_SATURATE,[Zo]:e.DST_COLOR,[$o]:e.DST_ALPHA,[qo]:e.ONE_MINUS_SRC_COLOR,[Yo]:e.ONE_MINUS_SRC_ALPHA,[Ko]:e.ONE_MINUS_DST_COLOR,[Xo]:e.ONE_MINUS_DST_ALPHA,[zo]:e.CONSTANT_COLOR,[Wo]:e.ONE_MINUS_CONSTANT_COLOR,[ko]:e.CONSTANT_ALPHA,[Vo]:e.ONE_MINUS_CONSTANT_ALPHA};function je(w,fe,te,le,ie,z,Ae,Oe,ct,it){if(w===nn){y===!0&&(ce(e.BLEND),y=!1);return}if(y===!1&&(re(e.BLEND),y=!0),w!==ws){if(w!==d||it!==E){if((f!==Yn||R!==Yn)&&(e.blendEquation(e.FUNC_ADD),f=Yn,R=Yn),it)switch(w){case vi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jr:e.blendFunc(e.ONE,e.ONE);break;case Qr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt("WebGLState: Invalid blending: ",w);break}else switch(w){case vi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Qr:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jr:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",w);break}A=null,L=null,F=null,I=null,B.set(0,0,0),m=0,d=w,E=it}return}ie=ie||fe,z=z||te,Ae=Ae||le,(fe!==f||ie!==R)&&(e.blendEquationSeparate(gt[fe],gt[ie]),f=fe,R=ie),(te!==A||le!==L||z!==F||Ae!==I)&&(e.blendFuncSeparate(Ye[te],Ye[le],Ye[z],Ye[Ae]),A=te,L=le,F=z,I=Ae),(Oe.equals(B)===!1||ct!==m)&&(e.blendColor(Oe.r,Oe.g,Oe.b,ct),B.copy(Oe),m=ct),d=w,E=!1}function Qe(w,fe){w.side===Yt?ce(e.CULL_FACE):re(e.CULL_FACE);let te=w.side===yt;fe&&(te=!te),Fe(te),w.blending===vi&&w.transparent===!1?je(nn):je(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),r.setMask(w.colorWrite);const le=w.stencilWrite;c.setTest(le),le&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ut(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(w){Q!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),Q=w)}function nt(w){w!==Cs?(re(e.CULL_FACE),w!==P&&(w===Zr?e.cullFace(e.BACK):w===Ls?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),P=w}function b(w){w!==K&&(k&&e.lineWidth(w),K=w)}function ut(w,fe,te){w?(re(e.POLYGON_OFFSET_FILL),(Z!==fe||q!==te)&&(Z=fe,q=te,o.getReversed()&&(fe=-fe),e.polygonOffset(fe,te))):ce(e.POLYGON_OFFSET_FILL)}function qe(w){w?re(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function Je(w){w===void 0&&(w=e.TEXTURE0+J-1),de!==w&&(e.activeTexture(w),de=w)}function xe(w,fe,te){te===void 0&&(de===null?te=e.TEXTURE0+J-1:te=de);let le=Te[te];le===void 0&&(le={type:void 0,texture:void 0},Te[te]=le),(le.type!==w||le.texture!==fe)&&(de!==te&&(e.activeTexture(te),de=te),e.bindTexture(w,fe||j[w]),le.type=w,le.texture=fe)}function S(){const w=Te[de];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(w){pt("WebGLState:",w)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(w){pt("WebGLState:",w)}}function Y(){try{e.texSubImage2D(...arguments)}catch(w){pt("WebGLState:",w)}}function ee(){try{e.texSubImage3D(...arguments)}catch(w){pt("WebGLState:",w)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(w){pt("WebGLState:",w)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(w){pt("WebGLState:",w)}}function oe(){try{e.texStorage2D(...arguments)}catch(w){pt("WebGLState:",w)}}function De(){try{e.texStorage3D(...arguments)}catch(w){pt("WebGLState:",w)}}function Ne(){try{e.texImage2D(...arguments)}catch(w){pt("WebGLState:",w)}}function ne(){try{e.texImage3D(...arguments)}catch(w){pt("WebGLState:",w)}}function ae(w){Xe.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),Xe.copy(w))}function ge(w){ot.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),ot.copy(w))}function ve(w,fe){let te=u.get(fe);te===void 0&&(te=new WeakMap,u.set(fe,te));let le=te.get(w);le===void 0&&(le=e.getUniformBlockIndex(fe,w.name),te.set(w,le))}function _e(w,fe){const le=u.get(fe).get(w);l.get(fe)!==le&&(e.uniformBlockBinding(fe,le,w.__bindingPointIndex),l.set(fe,le))}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),v={},de=null,Te={},g={},p=new WeakMap,_=[],T=null,y=!1,d=null,f=null,A=null,L=null,R=null,F=null,I=null,B=new rt(0,0,0),m=0,E=!1,Q=null,P=null,K=null,Z=null,q=null,Xe.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:re,disable:ce,bindFramebuffer:Be,drawBuffers:ye,useProgram:Ue,setBlending:je,setMaterial:Qe,setFlipSided:Fe,setCullFace:nt,setLineWidth:b,setPolygonOffset:ut,setScissorTest:qe,activeTexture:Je,bindTexture:xe,unbindTexture:S,compressedTexImage2D:s,compressedTexImage3D:D,texImage2D:Ne,texImage3D:ne,updateUBOMapping:ve,uniformBlockBinding:_e,texStorage2D:oe,texStorage3D:De,texSubImage2D:Y,texSubImage3D:ee,compressedTexSubImage2D:X,compressedTexSubImage3D:Me,scissor:ae,viewport:ge,reset:ke}}function lp(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Tt,v=new WeakMap;let g;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(S,s){return _?new OffscreenCanvas(S,s):Bs("canvas")}function y(S,s,D){let Y=1;const ee=xe(S);if((ee.width>D||ee.height>D)&&(Y=D/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor(Y*ee.width),Me=Math.floor(Y*ee.height);g===void 0&&(g=T(X,Me));const oe=s?T(X,Me):g;return oe.width=X,oe.height=Me,oe.getContext("2d").drawImage(S,0,0,X,Me),lt("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+X+"x"+Me+")."),oe}else return"data"in S&&lt("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function d(S){return S.generateMipmaps}function f(S){e.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function L(S,s,D,Y,ee=!1){if(S!==null){if(e[S]!==void 0)return e[S];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=s;if(s===e.RED&&(D===e.FLOAT&&(X=e.R32F),D===e.HALF_FLOAT&&(X=e.R16F),D===e.UNSIGNED_BYTE&&(X=e.R8)),s===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.R8UI),D===e.UNSIGNED_SHORT&&(X=e.R16UI),D===e.UNSIGNED_INT&&(X=e.R32UI),D===e.BYTE&&(X=e.R8I),D===e.SHORT&&(X=e.R16I),D===e.INT&&(X=e.R32I)),s===e.RG&&(D===e.FLOAT&&(X=e.RG32F),D===e.HALF_FLOAT&&(X=e.RG16F),D===e.UNSIGNED_BYTE&&(X=e.RG8)),s===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RG8UI),D===e.UNSIGNED_SHORT&&(X=e.RG16UI),D===e.UNSIGNED_INT&&(X=e.RG32UI),D===e.BYTE&&(X=e.RG8I),D===e.SHORT&&(X=e.RG16I),D===e.INT&&(X=e.RG32I)),s===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RGB8UI),D===e.UNSIGNED_SHORT&&(X=e.RGB16UI),D===e.UNSIGNED_INT&&(X=e.RGB32UI),D===e.BYTE&&(X=e.RGB8I),D===e.SHORT&&(X=e.RGB16I),D===e.INT&&(X=e.RGB32I)),s===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),D===e.UNSIGNED_INT&&(X=e.RGBA32UI),D===e.BYTE&&(X=e.RGBA8I),D===e.SHORT&&(X=e.RGBA16I),D===e.INT&&(X=e.RGBA32I)),s===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),s===e.RGBA){const Me=ee?io:_t.getTransfer(Y);D===e.FLOAT&&(X=e.RGBA32F),D===e.HALF_FLOAT&&(X=e.RGBA16F),D===e.UNSIGNED_BYTE&&(X=Me===dt?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function R(S,s){let D;return S?s===null||s===An||s===ti?D=e.DEPTH24_STENCIL8:s===dn?D=e.DEPTH32F_STENCIL8:s===Ai&&(D=e.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===An||s===ti?D=e.DEPTH_COMPONENT24:s===dn?D=e.DEPTH_COMPONENT32F:s===Ai&&(D=e.DEPTH_COMPONENT16),D}function F(S,s){return d(S)===!0||S.isFramebufferTexture&&S.minFilter!==tn&&S.minFilter!==Rt?Math.log2(Math.max(s.width,s.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?s.mipmaps.length:1}function I(S){const s=S.target;s.removeEventListener("dispose",I),m(s),s.isVideoTexture&&v.delete(s)}function B(S){const s=S.target;s.removeEventListener("dispose",B),Q(s)}function m(S){const s=i.get(S);if(s.__webglInit===void 0)return;const D=S.source,Y=p.get(D);if(Y){const ee=Y[s.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(S),Object.keys(Y).length===0&&p.delete(D)}i.remove(S)}function E(S){const s=i.get(S);e.deleteTexture(s.__webglTexture);const D=S.source,Y=p.get(D);delete Y[s.__cacheKey],o.memory.textures--}function Q(S){const s=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(s.__webglFramebuffer[Y]))for(let ee=0;ee<s.__webglFramebuffer[Y].length;ee++)e.deleteFramebuffer(s.__webglFramebuffer[Y][ee]);else e.deleteFramebuffer(s.__webglFramebuffer[Y]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[Y])}else{if(Array.isArray(s.__webglFramebuffer))for(let Y=0;Y<s.__webglFramebuffer.length;Y++)e.deleteFramebuffer(s.__webglFramebuffer[Y]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let Y=0;Y<s.__webglColorRenderbuffer.length;Y++)s.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[Y]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const D=S.textures;for(let Y=0,ee=D.length;Y<ee;Y++){const X=i.get(D[Y]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(D[Y])}i.remove(S)}let P=0;function K(){P=0}function Z(){const S=P;return S>=a.maxTextures&&lt("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),P+=1,S}function q(S){const s=[];return s.push(S.wrapS),s.push(S.wrapT),s.push(S.wrapR||0),s.push(S.magFilter),s.push(S.minFilter),s.push(S.anisotropy),s.push(S.internalFormat),s.push(S.format),s.push(S.type),s.push(S.generateMipmaps),s.push(S.premultiplyAlpha),s.push(S.flipY),s.push(S.unpackAlignment),s.push(S.colorSpace),s.join()}function J(S,s){const D=i.get(S);if(S.isVideoTexture&&qe(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&D.__version!==S.version){const Y=S.image;if(Y===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(D,S,s);return}}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+s)}function k(S,s){const D=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){j(D,S,s);return}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+s)}function V(S,s){const D=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){j(D,S,s);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+s)}function se(S,s){const D=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&D.__version!==S.version){re(D,S,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+s)}const de={[Ti]:e.REPEAT,[Mi]:e.CLAMP_TO_EDGE,[Oa]:e.MIRRORED_REPEAT},Te={[tn]:e.NEAREST,[Ba]:e.NEAREST_MIPMAP_NEAREST,[jn]:e.NEAREST_MIPMAP_LINEAR,[Rt]:e.LINEAR,[_i]:e.LINEAR_MIPMAP_NEAREST,[fn]:e.LINEAR_MIPMAP_LINEAR},Ie={[ss]:e.NEVER,[os]:e.ALWAYS,[as]:e.LESS,[sr]:e.LEQUAL,[rs]:e.EQUAL,[or]:e.GEQUAL,[is]:e.GREATER,[ns]:e.NOTEQUAL};function Ee(S,s){if(s.type===dn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Rt||s.magFilter===_i||s.magFilter===jn||s.magFilter===fn||s.minFilter===Rt||s.minFilter===_i||s.minFilter===jn||s.minFilter===fn)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(S,e.TEXTURE_WRAP_S,de[s.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,de[s.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,de[s.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Te[s.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Te[s.minFilter]),s.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,Ie[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===tn||s.minFilter!==jn&&s.minFilter!==fn||s.type===dn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const D=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Xe(S,s){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,s.addEventListener("dispose",I));const Y=s.source;let ee=p.get(Y);ee===void 0&&(ee={},p.set(Y,ee));const X=q(s);if(X!==S.__cacheKey){ee[X]===void 0&&(ee[X]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),ee[X].usedTimes++;const Me=ee[S.__cacheKey];Me!==void 0&&(ee[S.__cacheKey].usedTimes--,Me.usedTimes===0&&E(s)),S.__cacheKey=X,S.__webglTexture=ee[X].texture}return D}function ot(S,s,D){return Math.floor(Math.floor(S/D)/s)}function ft(S,s,D,Y){const X=S.updateRanges;if(X.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,D,Y,s.data);else{X.sort((ne,ae)=>ne.start-ae.start);let Me=0;for(let ne=1;ne<X.length;ne++){const ae=X[Me],ge=X[ne],ve=ae.start+ae.count,_e=ot(ge.start,s.width,4),ke=ot(ae.start,s.width,4);ge.start<=ve+1&&_e===ke&&ot(ge.start+ge.count-1,s.width,4)===_e?ae.count=Math.max(ae.count,ge.start+ge.count-ae.start):(++Me,X[Me]=ge)}X.length=Me+1;const oe=e.getParameter(e.UNPACK_ROW_LENGTH),De=e.getParameter(e.UNPACK_SKIP_PIXELS),Ne=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ne=0,ae=X.length;ne<ae;ne++){const ge=X[ne],ve=Math.floor(ge.start/4),_e=Math.ceil(ge.count/4),ke=ve%s.width,w=Math.floor(ve/s.width),fe=_e,te=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ke),e.pixelStorei(e.UNPACK_SKIP_ROWS,w),t.texSubImage2D(e.TEXTURE_2D,0,ke,w,fe,te,D,Y,s.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ne)}}function j(S,s,D){let Y=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(Y=e.TEXTURE_3D);const ee=Xe(S,s),X=s.source;t.bindTexture(Y,S.__webglTexture,e.TEXTURE0+D);const Me=i.get(X);if(X.version!==Me.__version||ee===!0){t.activeTexture(e.TEXTURE0+D);const oe=_t.getPrimaries(_t.workingColorSpace),De=s.colorSpace===In?null:_t.getPrimaries(s.colorSpace),Ne=s.colorSpace===In||oe===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ne=y(s.image,!1,a.maxTextureSize);ne=Je(s,ne);const ae=r.convert(s.format,s.colorSpace),ge=r.convert(s.type);let ve=L(s.internalFormat,ae,ge,s.colorSpace,s.isVideoTexture);Ee(Y,s);let _e;const ke=s.mipmaps,w=s.isVideoTexture!==!0,fe=Me.__version===void 0||ee===!0,te=X.dataReady,le=F(s,ne);if(s.isDepthTexture)ve=R(s.format===Un,s.type),fe&&(w?t.texStorage2D(e.TEXTURE_2D,1,ve,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,ve,ne.width,ne.height,0,ae,ge,null));else if(s.isDataTexture)if(ke.length>0){w&&fe&&t.texStorage2D(e.TEXTURE_2D,le,ve,ke[0].width,ke[0].height);for(let ie=0,z=ke.length;ie<z;ie++)_e=ke[ie],w?te&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,_e.width,_e.height,ae,ge,_e.data):t.texImage2D(e.TEXTURE_2D,ie,ve,_e.width,_e.height,0,ae,ge,_e.data);s.generateMipmaps=!1}else w?(fe&&t.texStorage2D(e.TEXTURE_2D,le,ve,ne.width,ne.height),te&&ft(s,ne,ae,ge)):t.texImage2D(e.TEXTURE_2D,0,ve,ne.width,ne.height,0,ae,ge,ne.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){w&&fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,ve,ke[0].width,ke[0].height,ne.depth);for(let ie=0,z=ke.length;ie<z;ie++)if(_e=ke[ie],s.format!==en)if(ae!==null)if(w){if(te)if(s.layerUpdates.size>0){const Ae=ea(_e.width,_e.height,s.format,s.type);for(const Oe of s.layerUpdates){const ct=_e.data.subarray(Oe*Ae/_e.data.BYTES_PER_ELEMENT,(Oe+1)*Ae/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Oe,_e.width,_e.height,1,ae,ct)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,_e.width,_e.height,ne.depth,ae,_e.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,ve,_e.width,_e.height,ne.depth,0,_e.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?te&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,_e.width,_e.height,ne.depth,ae,ge,_e.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,ve,_e.width,_e.height,ne.depth,0,ae,ge,_e.data)}else{w&&fe&&t.texStorage2D(e.TEXTURE_2D,le,ve,ke[0].width,ke[0].height);for(let ie=0,z=ke.length;ie<z;ie++)_e=ke[ie],s.format!==en?ae!==null?w?te&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,_e.width,_e.height,ae,_e.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,ve,_e.width,_e.height,0,_e.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?te&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,_e.width,_e.height,ae,ge,_e.data):t.texImage2D(e.TEXTURE_2D,ie,ve,_e.width,_e.height,0,ae,ge,_e.data)}else if(s.isDataArrayTexture)if(w){if(fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,le,ve,ne.width,ne.height,ne.depth),te)if(s.layerUpdates.size>0){const ie=ea(ne.width,ne.height,s.format,s.type);for(const z of s.layerUpdates){const Ae=ne.data.subarray(z*ie/ne.data.BYTES_PER_ELEMENT,(z+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,z,ne.width,ne.height,1,ae,ge,Ae)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ae,ge,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,ne.width,ne.height,ne.depth,0,ae,ge,ne.data);else if(s.isData3DTexture)w?(fe&&t.texStorage3D(e.TEXTURE_3D,le,ve,ne.width,ne.height,ne.depth),te&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ae,ge,ne.data)):t.texImage3D(e.TEXTURE_3D,0,ve,ne.width,ne.height,ne.depth,0,ae,ge,ne.data);else if(s.isFramebufferTexture){if(fe)if(w)t.texStorage2D(e.TEXTURE_2D,le,ve,ne.width,ne.height);else{let ie=ne.width,z=ne.height;for(let Ae=0;Ae<le;Ae++)t.texImage2D(e.TEXTURE_2D,Ae,ve,ie,z,0,ae,ge,null),ie>>=1,z>>=1}}else if(ke.length>0){if(w&&fe){const ie=xe(ke[0]);t.texStorage2D(e.TEXTURE_2D,le,ve,ie.width,ie.height)}for(let ie=0,z=ke.length;ie<z;ie++)_e=ke[ie],w?te&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,ae,ge,_e):t.texImage2D(e.TEXTURE_2D,ie,ve,ae,ge,_e);s.generateMipmaps=!1}else if(w){if(fe){const ie=xe(ne);t.texStorage2D(e.TEXTURE_2D,le,ve,ie.width,ie.height)}te&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,ge,ne)}else t.texImage2D(e.TEXTURE_2D,0,ve,ae,ge,ne);d(s)&&f(Y),Me.__version=X.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function re(S,s,D){if(s.image.length!==6)return;const Y=Xe(S,s),ee=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+D);const X=i.get(ee);if(ee.version!==X.__version||Y===!0){t.activeTexture(e.TEXTURE0+D);const Me=_t.getPrimaries(_t.workingColorSpace),oe=s.colorSpace===In?null:_t.getPrimaries(s.colorSpace),De=s.colorSpace===In||Me===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ne=s.isCompressedTexture||s.image[0].isCompressedTexture,ne=s.image[0]&&s.image[0].isDataTexture,ae=[];for(let z=0;z<6;z++)!Ne&&!ne?ae[z]=y(s.image[z],!0,a.maxCubemapSize):ae[z]=ne?s.image[z].image:s.image[z],ae[z]=Je(s,ae[z]);const ge=ae[0],ve=r.convert(s.format,s.colorSpace),_e=r.convert(s.type),ke=L(s.internalFormat,ve,_e,s.colorSpace),w=s.isVideoTexture!==!0,fe=X.__version===void 0||Y===!0,te=ee.dataReady;let le=F(s,ge);Ee(e.TEXTURE_CUBE_MAP,s);let ie;if(Ne){w&&fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,ke,ge.width,ge.height);for(let z=0;z<6;z++){ie=ae[z].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){const Oe=ie[Ae];s.format!==en?ve!==null?w?te&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae,0,0,Oe.width,Oe.height,ve,Oe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae,ke,Oe.width,Oe.height,0,Oe.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae,0,0,Oe.width,Oe.height,ve,_e,Oe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae,ke,Oe.width,Oe.height,0,ve,_e,Oe.data)}}}else{if(ie=s.mipmaps,w&&fe){ie.length>0&&le++;const z=xe(ae[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,ke,z.width,z.height)}for(let z=0;z<6;z++)if(ne){w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ae[z].width,ae[z].height,ve,_e,ae[z].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ke,ae[z].width,ae[z].height,0,ve,_e,ae[z].data);for(let Ae=0;Ae<ie.length;Ae++){const ct=ie[Ae].image[z].image;w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae+1,0,0,ct.width,ct.height,ve,_e,ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae+1,ke,ct.width,ct.height,0,ve,_e,ct.data)}}else{w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ve,_e,ae[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ke,ve,_e,ae[z]);for(let Ae=0;Ae<ie.length;Ae++){const Oe=ie[Ae];w?te&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae+1,0,0,ve,_e,Oe.image[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae+1,ke,ve,_e,Oe.image[z])}}}d(s)&&f(e.TEXTURE_CUBE_MAP),X.__version=ee.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function ce(S,s,D,Y,ee,X){const Me=r.convert(D.format,D.colorSpace),oe=r.convert(D.type),De=L(D.internalFormat,Me,oe,D.colorSpace),Ne=i.get(s),ne=i.get(D);if(ne.__renderTarget=s,!Ne.__hasExternalTextures){const ae=Math.max(1,s.width>>X),ge=Math.max(1,s.height>>X);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?t.texImage3D(ee,X,De,ae,ge,s.depth,0,Me,oe,null):t.texImage2D(ee,X,De,ae,ge,0,Me,oe,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),ut(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,ee,ne.__webglTexture,0,b(s)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,ee,ne.__webglTexture,X),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(S,s,D){if(e.bindRenderbuffer(e.RENDERBUFFER,S),s.depthBuffer){const Y=s.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,X=R(s.stencilBuffer,ee),Me=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ut(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),X,s.width,s.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),X,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,X,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,S)}else{const Y=s.textures;for(let ee=0;ee<Y.length;ee++){const X=Y[ee],Me=r.convert(X.format,X.colorSpace),oe=r.convert(X.type),De=L(X.internalFormat,Me,oe,X.colorSpace);ut(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),De,s.width,s.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),De,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,De,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(S,s,D){const Y=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(s.depthTexture);if(ee.__renderTarget=s,(!ee.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Y){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,s.depthTexture.addEventListener("dispose",I)),ee.__webglTexture===void 0){ee.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),Ee(e.TEXTURE_CUBE_MAP,s.depthTexture);const Ne=r.convert(s.depthTexture.format),ne=r.convert(s.depthTexture.type);let ae;s.depthTexture.format===Bn?ae=e.DEPTH_COMPONENT24:s.depthTexture.format===Un&&(ae=e.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,s.width,s.height,0,Ne,ne,null)}}else J(s.depthTexture,0);const X=ee.__webglTexture,Me=b(s),oe=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,De=s.depthTexture.format===Un?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Bn)ut(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,De,oe,X,0,Me):e.framebufferTexture2D(e.FRAMEBUFFER,De,oe,X,0);else if(s.depthTexture.format===Un)ut(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,De,oe,X,0,Me):e.framebufferTexture2D(e.FRAMEBUFFER,De,oe,X,0);else throw new Error("Unknown depthTexture format")}function Ue(S){const s=i.get(S),D=S.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==S.depthTexture){const Y=S.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),Y){const ee=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),s.__depthDisposeCallback=ee}s.__boundDepthTexture=Y}if(S.depthTexture&&!s.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)ye(s.__webglFramebuffer[Y],S,Y);else{const Y=S.texture.mipmaps;Y&&Y.length>0?ye(s.__webglFramebuffer[0],S,0):ye(s.__webglFramebuffer,S,0)}else if(D){s.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[Y]),s.__webglDepthbuffer[Y]===void 0)s.__webglDepthbuffer[Y]=e.createRenderbuffer(),Be(s.__webglDepthbuffer[Y],S,!1);else{const ee=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=s.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,X)}}else{const Y=S.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Be(s.__webglDepthbuffer,S,!1);else{const ee=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,X)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(S,s,D){const Y=i.get(S);s!==void 0&&ce(Y.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Ue(S)}function Ye(S){const s=S.texture,D=i.get(S),Y=i.get(s);S.addEventListener("dispose",B);const ee=S.textures,X=S.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=s.version,o.memory.textures++),X){D.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer[oe]=[];for(let De=0;De<s.mipmaps.length;De++)D.__webglFramebuffer[oe][De]=e.createFramebuffer()}else D.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){D.__webglFramebuffer=[];for(let oe=0;oe<s.mipmaps.length;oe++)D.__webglFramebuffer[oe]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(Me)for(let oe=0,De=ee.length;oe<De;oe++){const Ne=i.get(ee[oe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&ut(S)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){const De=ee[oe];D.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[oe]);const Ne=r.convert(De.format,De.colorSpace),ne=r.convert(De.type),ae=L(De.internalFormat,Ne,ne,De.colorSpace,S.isXRRenderTarget===!0),ge=b(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,ae,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,D.__webglColorRenderbuffer[oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Be(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Ee(e.TEXTURE_CUBE_MAP,s);for(let oe=0;oe<6;oe++)if(s.mipmaps&&s.mipmaps.length>0)for(let De=0;De<s.mipmaps.length;De++)ce(D.__webglFramebuffer[oe][De],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De);else ce(D.__webglFramebuffer[oe],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(s)&&f(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,De=ee.length;oe<De;oe++){const Ne=ee[oe],ne=i.get(Ne);let ae=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ae=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ae,ne.__webglTexture),Ee(ae,Ne),ce(D.__webglFramebuffer,S,Ne,e.COLOR_ATTACHMENT0+oe,ae,0),d(Ne)&&f(ae)}t.unbindTexture()}else{let oe=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(oe=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),Ee(oe,s),s.mipmaps&&s.mipmaps.length>0)for(let De=0;De<s.mipmaps.length;De++)ce(D.__webglFramebuffer[De],S,s,e.COLOR_ATTACHMENT0,oe,De);else ce(D.__webglFramebuffer,S,s,e.COLOR_ATTACHMENT0,oe,0);d(s)&&f(oe),t.unbindTexture()}S.depthBuffer&&Ue(S)}function je(S){const s=S.textures;for(let D=0,Y=s.length;D<Y;D++){const ee=s[D];if(d(ee)){const X=A(S),Me=i.get(ee).__webglTexture;t.bindTexture(X,Me),f(X),t.unbindTexture()}}}const Qe=[],Fe=[];function nt(S){if(S.samples>0){if(ut(S)===!1){const s=S.textures,D=S.width,Y=S.height;let ee=e.COLOR_BUFFER_BIT;const X=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=i.get(S),oe=s.length>1;if(oe)for(let Ne=0;Ne<s.length;Ne++)t.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const De=S.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ne=0;Ne<s.length;Ne++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]);const ne=i.get(s[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,D,Y,0,0,D,Y,ee,e.NEAREST),l===!0&&(Qe.length=0,Fe.length=0,Qe.push(e.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Qe.push(X),Fe.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let Ne=0;Ne<s.length;Ne++){t.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Ne]);const ne=i.get(s[Ne]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const s=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function b(S){return Math.min(a.maxSamples,S.samples)}function ut(S){const s=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function qe(S){const s=o.render.frame;v.get(S)!==s&&(v.set(S,s),S.update())}function Je(S,s){const D=S.colorSpace,Y=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==Nt&&D!==In&&(_t.getTransfer(D)===dt?(Y!==en||ee!==Kt)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",D)),s}function xe(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(u.width=S.naturalWidth||S.width,u.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(u.width=S.displayWidth,u.height=S.displayHeight):(u.width=S.width,u.height=S.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=se,this.rebindTextures=gt,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fp(e,n){function t(i,a=In){let r;const o=_t.getTransfer(a);if(i===Kt)return e.UNSIGNED_BYTE;if(i===ka)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ps)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===hs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ms)return e.BYTE;if(i===_s)return e.SHORT;if(i===Ai)return e.UNSIGNED_SHORT;if(i===Xa)return e.INT;if(i===An)return e.UNSIGNED_INT;if(i===dn)return e.FLOAT;if(i===pn)return e.HALF_FLOAT;if(i===gs)return e.ALPHA;if(i===vs)return e.RGB;if(i===en)return e.RGBA;if(i===Bn)return e.DEPTH_COMPONENT;if(i===Un)return e.DEPTH_STENCIL;if(i===Ss)return e.RED;if(i===Va)return e.RED_INTEGER;if(i===ni)return e.RG;if(i===Ha)return e.RG_INTEGER;if(i===Ga)return e.RGBA_INTEGER;if(i===yi||i===Ni||i===Fi||i===Oi)if(o===dt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ni)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ni)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vr||i===Sr||i===Er||i===xr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Er)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mr||i===Tr||i===Ar||i===Rr||i===br||i===Cr||i===Lr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mr||i===Tr)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ar)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rr)return r.COMPRESSED_R11_EAC;if(i===br)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===Lr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wr||i===Pr||i===Dr||i===Ir||i===Ur||i===yr||i===Nr||i===Fr||i===Or||i===Br||i===Gr||i===Hr||i===Vr||i===kr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ir)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ur)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Or)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Br)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kr)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wr||i===zr||i===Xr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Wr)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kr||i===Yr||i===qr||i===$r)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$r)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ti?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const dp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,up=`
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

}`;class pp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new za(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new rn({vertexShader:dp,fragmentShader:up,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hp extends No{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",l=1,u=null,v=null,g=null,p=null,_=null,T=null;const y=typeof XRWebGLBinding<"u",d=new pp,f={},A=t.getContextAttributes();let L=null,R=null;const F=[],I=[],B=new Tt;let m=null;const E=new yn;E.viewport=new Dt;const Q=new yn;Q.viewport=new Dt;const P=[E,Q],K=new Fo;let Z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=F[j];return re===void 0&&(re=new Ui,F[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=F[j];return re===void 0&&(re=new Ui,F[j]=re),re.getGripSpace()},this.getHand=function(j){let re=F[j];return re===void 0&&(re=new Ui,F[j]=re),re.getHandSpace()};function J(j){const re=I.indexOf(j.inputSource);if(re===-1)return;const ce=F[re];ce!==void 0&&(ce.update(j.inputSource,j.frame,u||o),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",V);for(let j=0;j<F.length;j++){const re=I[j];re!==null&&(I[j]=null,F[j].disconnect(re))}Z=null,q=null,d.reset();for(const j in f)delete f[j];n.setRenderTarget(L),_=null,p=null,g=null,a=null,R=null,ft.stop(),i.isPresenting=!1,n.setPixelRatio(m),n.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){c=j,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(L=n.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",k),a.addEventListener("inputsourceschange",V),A.xrCompatible!==!0&&await t.makeXRCompatible(),m=n.getPixelRatio(),n.getSize(B),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Be=null,ye=null;A.depth&&(ye=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=A.stencil?Un:Bn,Be=A.stencil?ti:An);const Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Ue),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),R=new qt(p.textureWidth,p.textureHeight,{format:en,type:Kt,depthTexture:new xi(p.textureWidth,p.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,ce),a.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new qt(_.framebufferWidth,_.framebufferHeight,{format:en,type:Kt,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await a.requestReferenceSpace(c),ft.setContext(a),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(j){for(let re=0;re<j.removed.length;re++){const ce=j.removed[re],Be=I.indexOf(ce);Be>=0&&(I[Be]=null,F[Be].disconnect(ce))}for(let re=0;re<j.added.length;re++){const ce=j.added[re];let Be=I.indexOf(ce);if(Be===-1){for(let Ue=0;Ue<F.length;Ue++)if(Ue>=I.length){I.push(ce),Be=Ue;break}else if(I[Ue]===null){I[Ue]=ce,Be=Ue;break}if(Be===-1)break}const ye=F[Be];ye&&ye.connect(ce)}}const se=new Ve,de=new Ve;function Te(j,re,ce){se.setFromMatrixPosition(re.matrixWorld),de.setFromMatrixPosition(ce.matrixWorld);const Be=se.distanceTo(de),ye=re.projectionMatrix.elements,Ue=ce.projectionMatrix.elements,gt=ye[14]/(ye[10]-1),Ye=ye[14]/(ye[10]+1),je=(ye[9]+1)/ye[5],Qe=(ye[9]-1)/ye[5],Fe=(ye[8]-1)/ye[0],nt=(Ue[8]+1)/Ue[0],b=gt*Fe,ut=gt*nt,qe=Be/(-Fe+nt),Je=qe*-Fe;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Je),j.translateZ(qe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ye[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const xe=gt+qe,S=Ye+qe,s=b-Je,D=ut+(Be-Je),Y=je*Ye/S*xe,ee=Qe*Ye/S*xe;j.projectionMatrix.makePerspective(s,D,Y,ee,xe,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ie(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let re=j.near,ce=j.far;d.texture!==null&&(d.depthNear>0&&(re=d.depthNear),d.depthFar>0&&(ce=d.depthFar)),K.near=Q.near=E.near=re,K.far=Q.far=E.far=ce,(Z!==K.near||q!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),Z=K.near,q=K.far),K.layers.mask=j.layers.mask|6,E.layers.mask=K.layers.mask&-5,Q.layers.mask=K.layers.mask&-3;const Be=j.parent,ye=K.cameras;Ie(K,Be);for(let Ue=0;Ue<ye.length;Ue++)Ie(ye[Ue],Be);ye.length===2?Te(K,E,Q):K.projectionMatrix.copy(E.projectionMatrix),Ee(j,K,Be)};function Ee(j,re,ce){ce===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Oo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(K)},this.getCameraTexture=function(j){return f[j]};let Xe=null;function ot(j,re){if(v=re.getViewerPose(u||o),T=re,v!==null){const ce=v.views;_!==null&&(n.setRenderTargetFramebuffer(R,_.framebuffer),n.setRenderTarget(R));let Be=!1;ce.length!==K.cameras.length&&(K.cameras.length=0,Be=!0);for(let Ye=0;Ye<ce.length;Ye++){const je=ce[Ye];let Qe=null;if(_!==null)Qe=_.getViewport(je);else{const nt=g.getViewSubImage(p,je);Qe=nt.viewport,Ye===0&&(n.setRenderTargetTextures(R,nt.colorTexture,nt.depthStencilTexture),n.setRenderTarget(R))}let Fe=P[Ye];Fe===void 0&&(Fe=new yn,Fe.layers.enable(Ye),Fe.viewport=new Dt,P[Ye]=Fe),Fe.matrix.fromArray(je.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(je.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ye===0&&(K.matrix.copy(Fe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Be===!0&&K.cameras.push(Fe)}const ye=a.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){g=i.getBinding();const Ye=g.getDepthInformation(ce[0]);Ye&&Ye.isValid&&Ye.texture&&d.init(Ye,a.renderState)}if(ye&&ye.includes("camera-access")&&y){n.state.unbindTexture(),g=i.getBinding();for(let Ye=0;Ye<ce.length;Ye++){const je=ce[Ye].camera;if(je){let Qe=f[je];Qe||(Qe=new za,f[je]=Qe);const Fe=g.getCameraImage(je);Qe.sourceTexture=Fe}}}}for(let ce=0;ce<F.length;ce++){const Be=I[ce],ye=F[ce];Be!==null&&ye!==void 0&&ye.update(Be,re,u||o)}Xe&&Xe(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),T=null}const ft=new uo;ft.setAnimationLoop(ot),this.setAnimationLoop=function(j){Xe=j},this.dispose=function(){}}}const vn=new qa,mp=new $t;function _p(e,n){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Ya(e)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function a(d,f,A,L,R){f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),g(d,f)):f.isMeshPhongMaterial?(r(d,f),v(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&_(d,f,R)):f.isMeshMatcapMaterial?(r(d,f),T(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),y(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&c(d,f)):f.isPointsMaterial?l(d,f,A,L):f.isSpriteMaterial?u(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===yt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===yt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const A=n.get(f),L=A.envMap,R=A.envMapRotation;L&&(d.envMap.value=L,vn.copy(R),vn.x*=-1,vn.y*=-1,vn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),d.envMapRotation.value.setFromMatrix4(mp.makeRotationFromEuler(vn)),d.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function c(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,A,L){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*A,d.scale.value=L*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function v(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function g(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function _(d,f,A){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function T(d,f){f.matcap&&(d.matcap.value=f.matcap)}function y(d,f){const A=n.get(f).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function gp(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,L){const R=L.program;i.uniformBlockBinding(A,R)}function u(A,L){let R=a[A.id];R===void 0&&(T(A),R=v(A),a[A.id]=R,A.addEventListener("dispose",d));const F=L.program;i.updateUBOMapping(A,F);const I=n.render.frame;r[A.id]!==I&&(p(A),r[A.id]=I)}function v(A){const L=g();A.__bindingPointIndex=L;const R=e.createBuffer(),F=A.__size,I=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,F,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,L,R),R}function g(){for(let A=0;A<c;A++)if(o.indexOf(A)===-1)return o.push(A),A;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){const L=a[A.id],R=A.uniforms,F=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let I=0,B=R.length;I<B;I++){const m=Array.isArray(R[I])?R[I]:[R[I]];for(let E=0,Q=m.length;E<Q;E++){const P=m[E];if(_(P,I,E,F)===!0){const K=P.__offset,Z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let J=0;J<Z.length;J++){const k=Z[J],V=y(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,K+q,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,K,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(A,L,R,F){const I=A.value,B=L+"_"+R;if(F[B]===void 0)return typeof I=="number"||typeof I=="boolean"?F[B]=I:F[B]=I.clone(),!0;{const m=F[B];if(typeof I=="number"||typeof I=="boolean"){if(m!==I)return F[B]=I,!0}else if(m.equals(I)===!1)return m.copy(I),!0}return!1}function T(A){const L=A.uniforms;let R=0;const F=16;for(let B=0,m=L.length;B<m;B++){const E=Array.isArray(L[B])?L[B]:[L[B]];for(let Q=0,P=E.length;Q<P;Q++){const K=E[Q],Z=Array.isArray(K.value)?K.value:[K.value];for(let q=0,J=Z.length;q<J;q++){const k=Z[q],V=y(k),se=R%F,de=se%V.boundary,Te=se+de;R+=de,Te!==0&&F-Te<V.storage&&(R+=F-Te),K.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=R,R+=V.storage}}}const I=R%F;return I>0&&(R+=F-I),A.__size=R,A.__cache={},this}function y(A){const L={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(L.boundary=4,L.storage=4):A.isVector2?(L.boundary=8,L.storage=8):A.isVector3||A.isColor?(L.boundary=16,L.storage=12):A.isVector4?(L.boundary=16,L.storage=16):A.isMatrix3?(L.boundary=48,L.storage=48):A.isMatrix4?(L.boundary=64,L.storage=64):A.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):lt("WebGLRenderer: Unsupported uniform value type.",A),L}function d(A){const L=A.target;L.removeEventListener("dispose",d);const R=o.indexOf(L.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(a[L.id]),delete a[L.id],delete r[L.id]}function f(){for(const A in a)e.deleteBuffer(a[A]);o=[],a={},r={}}return{bind:l,update:u,dispose:f}}const vp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wt=null;function Sp(){return Wt===null&&(Wt=new Bo(vp,16,16,ni,pn),Wt.name="DFG_LUT",Wt.minFilter=Rt,Wt.magFilter=Rt,Wt.wrapS=Mi,Wt.wrapT=Mi,Wt.generateMipmaps=!1,Wt.needsUpdate=!0),Wt}class Ep{constructor(n={}){const{canvas:t=Do(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:_=Kt}=n;this.isWebGLRenderer=!0;let T;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=i.getContextAttributes().alpha}else T=o;const y=_,d=new Set([Ga,Ha,Va]),f=new Set([Kt,An,Ai,ti,ka,Wa]),A=new Uint32Array(4),L=new Int32Array(4);let R=null,F=null;const I=[],B=[];let m=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let Q=!1;this._outputColorSpace=Tn;let P=0,K=0,Z=null,q=-1,J=null;const k=new Dt,V=new Dt;let se=null;const de=new rt(0);let Te=0,Ie=t.width,Ee=t.height,Xe=1,ot=null,ft=null;const j=new Dt(0,0,Ie,Ee),re=new Dt(0,0,Ie,Ee);let ce=!1;const Be=new Na;let ye=!1,Ue=!1;const gt=new $t,Ye=new Ve,je=new Dt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function nt(){return Z===null?Xe:1}let b=i;function ut(h,U){return t.getContext(h,U)}try{const h={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ct,!1),b===null){const U="webgl2";if(b=ut(U,h),b===null)throw ut(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw pt("WebGLRenderer: "+h.message),h}let qe,Je,xe,S,s,D,Y,ee,X,Me,oe,De,Ne,ne,ae,ge,ve,_e,ke,w,fe,te,le;function ie(){qe=new Ed(b),qe.init(),fe=new fp(b,qe),Je=new ud(b,qe,n,fe),xe=new cp(b,qe),Je.reversedDepthBuffer&&p&&xe.buffers.depth.setReversed(!0),S=new Td(b),s=new qu,D=new lp(b,qe,xe,s,Je,fe,S),Y=new Sd(E),ee=new Cc(b),te=new fd(b,ee),X=new xd(b,ee,S,te),Me=new Rd(b,X,ee,te,S),_e=new Ad(b,Je,D),ae=new pd(s),oe=new Yu(E,Y,qe,Je,te,ae),De=new _p(E,s),Ne=new Zu,ne=new np(qe),ve=new ld(E,Y,xe,Me,T,l),ge=new sp(E,Me,Je),le=new gp(b,S,Je,xe),ke=new dd(b,qe,S),w=new Md(b,qe,S),S.programs=oe.programs,E.capabilities=Je,E.extensions=qe,E.properties=s,E.renderLists=Ne,E.shadowMap=ge,E.state=xe,E.info=S}ie(),y!==Kt&&(m=new Cd(y,t.width,t.height,a,r));const z=new hp(E,b);this.xr=z,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=qe.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=qe.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(h){h!==void 0&&(Xe=h,this.setSize(Ie,Ee,!1))},this.getSize=function(h){return h.set(Ie,Ee)},this.setSize=function(h,U,W=!0){if(z.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=h,Ee=U,t.width=Math.floor(h*Xe),t.height=Math.floor(U*Xe),W===!0&&(t.style.width=h+"px",t.style.height=U+"px"),m!==null&&m.setSize(t.width,t.height),this.setViewport(0,0,h,U)},this.getDrawingBufferSize=function(h){return h.set(Ie*Xe,Ee*Xe).floor()},this.setDrawingBufferSize=function(h,U,W){Ie=h,Ee=U,Xe=W,t.width=Math.floor(h*W),t.height=Math.floor(U*W),this.setViewport(0,0,h,U)},this.setEffects=function(h){if(y===Kt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let U=0;U<h.length;U++)if(h[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}m.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(k)},this.getViewport=function(h){return h.copy(j)},this.setViewport=function(h,U,W,H){h.isVector4?j.set(h.x,h.y,h.z,h.w):j.set(h,U,W,H),xe.viewport(k.copy(j).multiplyScalar(Xe).round())},this.getScissor=function(h){return h.copy(re)},this.setScissor=function(h,U,W,H){h.isVector4?re.set(h.x,h.y,h.z,h.w):re.set(h,U,W,H),xe.scissor(V.copy(re).multiplyScalar(Xe).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(h){xe.setScissorTest(ce=h)},this.setOpaqueSort=function(h){ot=h},this.setTransparentSort=function(h){ft=h},this.getClearColor=function(h){return h.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(h=!0,U=!0,W=!0){let H=0;if(h){let G=!1;if(Z!==null){const pe=Z.texture.format;G=d.has(pe)}if(G){const pe=Z.texture.type,Se=f.has(pe),ue=ve.getClearColor(),be=ve.getClearAlpha(),Le=ue.r,Ge=ue.g,We=ue.b;Se?(A[0]=Le,A[1]=Ge,A[2]=We,A[3]=be,b.clearBufferuiv(b.COLOR,0,A)):(L[0]=Le,L[1]=Ge,L[2]=We,L[3]=be,b.clearBufferiv(b.COLOR,0,L))}else H|=b.COLOR_BUFFER_BIT}U&&(H|=b.DEPTH_BUFFER_BIT),W&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),ve.dispose(),Ne.dispose(),ne.dispose(),s.dispose(),Y.dispose(),Me.dispose(),te.dispose(),le.dispose(),oe.dispose(),z.dispose(),z.removeEventListener("sessionstart",ai),z.removeEventListener("sessionend",kn),jt.stop()};function Ae(h){h.preventDefault(),hr("WebGLRenderer: Context Lost."),Q=!0}function Oe(){hr("WebGLRenderer: Context Restored."),Q=!1;const h=S.autoReset,U=ge.enabled,W=ge.autoUpdate,H=ge.needsUpdate,G=ge.type;ie(),S.autoReset=h,ge.enabled=U,ge.autoUpdate=W,ge.needsUpdate=H,ge.type=G}function ct(h){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function it(h){const U=h.target;U.removeEventListener("dispose",it),Bt(U)}function Bt(h){bt(h),s.remove(h)}function bt(h){const U=s.get(h).programs;U!==void 0&&(U.forEach(function(W){oe.releaseProgram(W)}),h.isShaderMaterial&&oe.releaseShaderCache(h))}this.renderBufferDirect=function(h,U,W,H,G,pe){U===null&&(U=Qe);const Se=G.isMesh&&G.matrixWorld.determinant()<0,ue=li(h,U,W,H,G);xe.setMaterial(H,Se);let be=W.index,Le=1;if(H.wireframe===!0){if(be=X.getWireframeAttribute(W),be===void 0)return;Le=2}const Ge=W.drawRange,We=W.attributes.position;let we=Ge.start*Le,et=(Ge.start+Ge.count)*Le;pe!==null&&(we=Math.max(we,pe.start*Le),et=Math.min(et,(pe.start+pe.count)*Le)),be!==null?(we=Math.max(we,0),et=Math.min(et,be.count)):We!=null&&(we=Math.max(we,0),et=Math.min(et,We.count));const ht=et-we;if(ht<0||ht===1/0)return;te.setup(G,H,ue,W,be);let mt,$e=ke;if(be!==null&&(mt=ee.get(be),$e=w,$e.setIndex(mt)),G.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*nt()),$e.setMode(b.LINES)):$e.setMode(b.TRIANGLES);else if(G.isLine){let vt=H.linewidth;vt===void 0&&(vt=1),xe.setLineWidth(vt*nt()),G.isLineSegments?$e.setMode(b.LINES):G.isLineLoop?$e.setMode(b.LINE_LOOP):$e.setMode(b.LINE_STRIP)}else G.isPoints?$e.setMode(b.POINTS):G.isSprite&&$e.setMode(b.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Fa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))$e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const vt=G._multiDrawStarts,Re=G._multiDrawCounts,Ct=G._multiDrawCount,Ze=be?ee.get(be).bytesPerElement:1,It=s.get(H).currentProgram.getUniforms();for(let Ft=0;Ft<Ct;Ft++)It.setValue(b,"_gl_DrawID",Ft),$e.render(vt[Ft]/Ze,Re[Ft])}else if(G.isInstancedMesh)$e.renderInstances(we,ht,G.count);else if(W.isInstancedBufferGeometry){const vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,vt);$e.renderInstances(we,ht,Re)}else $e.render(we,ht)};function Rn(h,U,W){h.transparent===!0&&h.side===Yt&&h.forceSinglePass===!1?(h.side=yt,h.needsUpdate=!0,bn(h,U,W),h.side=On,h.needsUpdate=!0,bn(h,U,W),h.side=Yt):bn(h,U,W)}this.compile=function(h,U,W=null){W===null&&(W=h),F=ne.get(W),F.init(U),B.push(F),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(F.pushLight(G),G.castShadow&&F.pushShadow(G))}),h!==W&&h.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(F.pushLight(G),G.castShadow&&F.pushShadow(G))}),F.setupLights();const H=new Set;return h.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const ue=pe[Se];Rn(ue,W,G),H.add(ue)}else Rn(pe,W,G),H.add(pe)}),F=B.pop(),H},this.compileAsync=function(h,U,W=null){const H=this.compile(h,U,W);return new Promise(G=>{function pe(){if(H.forEach(function(Se){s.get(Se).currentProgram.isReady()&&H.delete(Se)}),H.size===0){G(h);return}setTimeout(pe,10)}qe.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Vn=null;function Li(h){Vn&&Vn(h)}function ai(){jt.stop()}function kn(){jt.start()}const jt=new uo;jt.setAnimationLoop(Li),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(h){Vn=h,z.setAnimationLoop(h),h===null?jt.stop():jt.start()},z.addEventListener("sessionstart",ai),z.addEventListener("sessionend",kn),this.render=function(h,U){if(U!==void 0&&U.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;const W=z.enabled===!0&&z.isPresenting===!0,H=m!==null&&(Z===null||W)&&m.begin(E,Z);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(m===null||m.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(U),U=z.getCamera()),h.isScene===!0&&h.onBeforeRender(E,h,U,Z),F=ne.get(h,B.length),F.init(U),B.push(F),gt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Be.setFromProjectionMatrix(gt,mr,U.reversedDepth),Ue=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Ue),R=Ne.get(h,I.length),R.init(),I.push(R),z.enabled===!0&&z.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&Wn(Se,U,-1/0,E.sortObjects)}Wn(h,U,0,E.sortObjects),R.finish(),E.sortObjects===!0&&R.sort(ot,ft),Fe=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Fe&&ve.addToRenderList(R,h),this.info.render.frame++,ye===!0&&ae.beginShadows();const G=F.state.shadowsArray;if(ge.render(G,h,U),ye===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&m.hasRenderPass())===!1){const Se=R.opaque,ue=R.transmissive;if(F.setupLights(),U.isArrayCamera){const be=U.cameras;if(ue.length>0)for(let Le=0,Ge=be.length;Le<Ge;Le++){const We=be[Le];si(Se,ue,h,We)}Fe&&ve.render(h);for(let Le=0,Ge=be.length;Le<Ge;Le++){const We=be[Le];oi(R,h,We,We.viewport)}}else ue.length>0&&si(Se,ue,h,U),Fe&&ve.render(h),oi(R,h,U)}Z!==null&&K===0&&(D.updateMultisampleRenderTarget(Z),D.updateRenderTargetMipmap(Z)),H&&m.end(E),h.isScene===!0&&h.onAfterRender(E,h,U),te.resetDefaultState(),q=-1,J=null,B.pop(),B.length>0?(F=B[B.length-1],ye===!0&&ae.setGlobalState(E.clippingPlanes,F.state.camera)):F=null,I.pop(),I.length>0?R=I[I.length-1]:R=null};function Wn(h,U,W,H){if(h.visible===!1)return;if(h.layers.test(U.layers)){if(h.isGroup)W=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(U);else if(h.isLight)F.pushLight(h),h.castShadow&&F.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Be.intersectsSprite(h)){H&&je.setFromMatrixPosition(h.matrixWorld).applyMatrix4(gt);const Se=Me.update(h),ue=h.material;ue.visible&&R.push(h,Se,ue,W,je.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Be.intersectsObject(h))){const Se=Me.update(h),ue=h.material;if(H&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),je.copy(h.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),je.copy(Se.boundingSphere.center)),je.applyMatrix4(h.matrixWorld).applyMatrix4(gt)),Array.isArray(ue)){const be=Se.groups;for(let Le=0,Ge=be.length;Le<Ge;Le++){const We=be[Le],we=ue[We.materialIndex];we&&we.visible&&R.push(h,Se,we,W,je.z,We)}}else ue.visible&&R.push(h,Se,ue,W,je.z,null)}}const pe=h.children;for(let Se=0,ue=pe.length;Se<ue;Se++)Wn(pe[Se],U,W,H)}function oi(h,U,W,H){const{opaque:G,transmissive:pe,transparent:Se}=h;F.setupLightsView(W),ye===!0&&ae.setGlobalState(E.clippingPlanes,W),H&&xe.viewport(k.copy(H)),G.length>0&&hn(G,U,W),pe.length>0&&hn(pe,U,W),Se.length>0&&hn(Se,U,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function si(h,U,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[H.id]===void 0){const we=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[H.id]=new qt(1,1,{generateMipmaps:!0,type:we?pn:Kt,minFilter:fn,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const pe=F.state.transmissionRenderTarget[H.id],Se=H.viewport||k;pe.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const ue=E.getRenderTarget(),be=E.getActiveCubeFace(),Le=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(de),Te=E.getClearAlpha(),Te<1&&E.setClearColor(16777215,.5),E.clear(),Fe&&ve.render(W);const Ge=E.toneMapping;E.toneMapping=Gt;const We=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),F.setupLightsView(H),ye===!0&&ae.setGlobalState(E.clippingPlanes,H),hn(h,W,H),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),qe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let et=0,ht=U.length;et<ht;et++){const mt=U[et],{object:$e,geometry:vt,material:Re,group:Ct}=mt;if(Re.side===Yt&&$e.layers.test(H.layers)){const Ze=Re.side;Re.side=yt,Re.needsUpdate=!0,ci($e,W,H,vt,Re,Ct),Re.side=Ze,Re.needsUpdate=!0,we=!0}}we===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}E.setRenderTarget(ue,be,Le),E.setClearColor(de,Te),We!==void 0&&(H.viewport=We),E.toneMapping=Ge}function hn(h,U,W){const H=U.isScene===!0?U.overrideMaterial:null;for(let G=0,pe=h.length;G<pe;G++){const Se=h[G],{object:ue,geometry:be,group:Le}=Se;let Ge=Se.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),ue.layers.test(W.layers)&&ci(ue,U,W,be,Ge,Le)}}function ci(h,U,W,H,G,pe){h.onBeforeRender(E,U,W,H,G,pe),h.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),G.onBeforeRender(E,U,W,H,h,pe),G.transparent===!0&&G.side===Yt&&G.forceSinglePass===!1?(G.side=yt,G.needsUpdate=!0,E.renderBufferDirect(W,U,H,G,h,pe),G.side=On,G.needsUpdate=!0,E.renderBufferDirect(W,U,H,G,h,pe),G.side=Yt):E.renderBufferDirect(W,U,H,G,h,pe),h.onAfterRender(E,U,W,H,G,pe)}function bn(h,U,W){U.isScene!==!0&&(U=Qe);const H=s.get(h),G=F.state.lights,pe=F.state.shadowsArray,Se=G.state.version,ue=oe.getParameters(h,G.state,pe,U,W),be=oe.getProgramCacheKey(ue);let Le=H.programs;H.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ge=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;H.envMap=Y.get(h.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&h.envMap===null?U.environmentRotation:h.envMapRotation,Le===void 0&&(h.addEventListener("dispose",it),Le=new Map,H.programs=Le);let We=Le.get(be);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===Se)return zn(h,ue),We}else ue.uniforms=oe.getUniforms(h),h.onBeforeCompile(ue,E),We=oe.acquireProgram(ue,be),Le.set(be,We),H.uniforms=ue.uniforms;const we=H.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(we.clippingPlanes=ae.uniform),zn(h,ue),H.needsLights=Pi(h),H.lightsStateVersion=Se,H.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function an(h){if(h.uniformsList===null){const U=h.currentProgram.getUniforms();h.uniformsList=Ei.seqWithValue(U.seq,h.uniforms)}return h.uniformsList}function zn(h,U){const W=s.get(h);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function li(h,U,W,H,G){U.isScene!==!0&&(U=Qe),D.resetTextureUnits();const pe=U.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ue=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Nt,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=Y.get(H.envMap||Se,be),Ge=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,We=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,ht=!!W.morphAttributes.color;let mt=Gt;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=E.toneMapping);const $e=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=$e!==void 0?$e.length:0,Re=s.get(H),Ct=F.state.lights;if(ye===!0&&(Ue===!0||h!==J)){const O=h===J&&H.id===q;ae.setState(H,h,O)}let Ze=!1;H.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Ct.state.version||Re.outputColorSpace!==ue||G.isBatchedMesh&&Re.batching===!1||!G.isBatchedMesh&&Re.batching===!0||G.isBatchedMesh&&Re.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Re.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Re.instancing===!1||!G.isInstancedMesh&&Re.instancing===!0||G.isSkinnedMesh&&Re.skinning===!1||!G.isSkinnedMesh&&Re.skinning===!0||G.isInstancedMesh&&Re.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Re.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Re.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Re.instancingMorph===!1&&G.morphTexture!==null||Re.envMap!==Le||H.fog===!0&&Re.fog!==pe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ae.numPlanes||Re.numIntersection!==ae.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==We||Re.morphTargets!==we||Re.morphNormals!==et||Re.morphColors!==ht||Re.toneMapping!==mt||Re.morphTargetsCount!==vt)&&(Ze=!0):(Ze=!0,Re.__version=H.version);let It=Re.currentProgram;Ze===!0&&(It=bn(H,U,G));let Ft=!1,Qt=!1,Vt=!1;const st=It.getUniforms(),x=Re.uniforms;if(xe.useProgram(It.program)&&(Ft=!0,Qt=!0,Vt=!0),H.id!==q&&(q=H.id,Qt=!0),Ft||J!==h){xe.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),st.setValue(b,"projectionMatrix",h.projectionMatrix),st.setValue(b,"viewMatrix",h.matrixWorldInverse);const M=st.map.cameraPosition;M!==void 0&&M.setValue(b,Ye.setFromMatrixPosition(h.matrixWorld)),Je.logarithmicDepthBuffer&&st.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&st.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),J!==h&&(J=h,Qt=!0,Vt=!0)}if(Re.needsLights&&(Ct.state.directionalShadowMap.length>0&&st.setValue(b,"directionalShadowMap",Ct.state.directionalShadowMap,D),Ct.state.spotShadowMap.length>0&&st.setValue(b,"spotShadowMap",Ct.state.spotShadowMap,D),Ct.state.pointShadowMap.length>0&&st.setValue(b,"pointShadowMap",Ct.state.pointShadowMap,D)),G.isSkinnedMesh){st.setOptional(b,G,"bindMatrix"),st.setOptional(b,G,"bindMatrixInverse");const O=G.skeleton;O&&(O.boneTexture===null&&O.computeBoneTexture(),st.setValue(b,"boneTexture",O.boneTexture,D))}G.isBatchedMesh&&(st.setOptional(b,G,"batchingTexture"),st.setValue(b,"batchingTexture",G._matricesTexture,D),st.setOptional(b,G,"batchingIdTexture"),st.setValue(b,"batchingIdTexture",G._indirectTexture,D),st.setOptional(b,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(b,"batchingColorTexture",G._colorsTexture,D));const N=W.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&_e.update(G,W,It),(Qt||Re.receiveShadow!==G.receiveShadow)&&(Re.receiveShadow=G.receiveShadow,st.setValue(b,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(x.envMapIntensity.value=U.environmentIntensity),x.dfgLUT!==void 0&&(x.dfgLUT.value=Sp()),Qt&&(st.setValue(b,"toneMappingExposure",E.toneMappingExposure),Re.needsLights&&wi(x,Vt),pe&&H.fog===!0&&De.refreshFogUniforms(x,pe),De.refreshMaterialUniforms(x,H,Xe,Ee,F.state.transmissionRenderTarget[h.id]),Ei.upload(b,an(Re),x,D)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ei.upload(b,an(Re),x,D),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&st.setValue(b,"center",G.center),st.setValue(b,"modelViewMatrix",G.modelViewMatrix),st.setValue(b,"normalMatrix",G.normalMatrix),st.setValue(b,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const O=H.uniformsGroups;for(let M=0,C=O.length;M<C;M++){const $=O[M];le.update($,It),le.bind($,It)}}return It}function wi(h,U){h.ambientLightColor.needsUpdate=U,h.lightProbe.needsUpdate=U,h.directionalLights.needsUpdate=U,h.directionalLightShadows.needsUpdate=U,h.pointLights.needsUpdate=U,h.pointLightShadows.needsUpdate=U,h.spotLights.needsUpdate=U,h.spotLightShadows.needsUpdate=U,h.rectAreaLights.needsUpdate=U,h.hemisphereLights.needsUpdate=U}function Pi(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(h,U,W){const H=s.get(h);H.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=U,s.get(h.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,U){const W=s.get(h);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const Di=b.createFramebuffer();this.setRenderTarget=function(h,U=0,W=0){Z=h,P=U,K=W;let H=null,G=!1,pe=!1;if(h){const ue=s.get(h);if(ue.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(b.FRAMEBUFFER,ue.__webglFramebuffer),k.copy(h.viewport),V.copy(h.scissor),se=h.scissorTest,xe.viewport(k),xe.scissor(V),xe.setScissorTest(se),q=-1;return}else if(ue.__webglFramebuffer===void 0)D.setupRenderTarget(h);else if(ue.__hasExternalTextures)D.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ge=h.depthTexture;if(ue.__boundDepthTexture!==Ge){if(Ge!==null&&s.has(Ge)&&(h.width!==Ge.image.width||h.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(h)}}const be=h.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);const Le=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?H=Le[U][W]:H=Le[U],G=!0):h.samples>0&&D.useMultisampledRTT(h)===!1?H=s.get(h).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[W]:H=Le,k.copy(h.viewport),V.copy(h.scissor),se=h.scissorTest}else k.copy(j).multiplyScalar(Xe).floor(),V.copy(re).multiplyScalar(Xe).floor(),se=ce;if(W!==0&&(H=Di),xe.bindFramebuffer(b.FRAMEBUFFER,H)&&xe.drawBuffers(h,H),xe.viewport(k),xe.scissor(V),xe.setScissorTest(se),G){const ue=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,W)}else if(pe){const ue=U;for(let be=0;be<h.textures.length;be++){const Le=s.get(h.textures[be]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+be,Le.__webglTexture,W,ue)}}else if(h!==null&&W!==0){const ue=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ue.__webglTexture,W)}q=-1},this.readRenderTargetPixels=function(h,U,W,H,G,pe,Se,ue=0){if(!(h&&h.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be){xe.bindFramebuffer(b.FRAMEBUFFER,be);try{const Le=h.textures[ue],Ge=Le.format,We=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+ue),!Je.textureFormatReadable(Ge)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(We)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=h.width-H&&W>=0&&W<=h.height-G&&b.readPixels(U,W,H,G,fe.convert(Ge),fe.convert(We),pe)}finally{const Le=Z!==null?s.get(Z).__webglFramebuffer:null;xe.bindFramebuffer(b.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(h,U,W,H,G,pe,Se,ue=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se]),be)if(U>=0&&U<=h.width-H&&W>=0&&W<=h.height-G){xe.bindFramebuffer(b.FRAMEBUFFER,be);const Le=h.textures[ue],Ge=Le.format,We=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+ue),!Je.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.bufferData(b.PIXEL_PACK_BUFFER,pe.byteLength,b.STREAM_READ),b.readPixels(U,W,H,G,fe.convert(Ge),fe.convert(We),0);const et=Z!==null?s.get(Z).__webglFramebuffer:null;xe.bindFramebuffer(b.FRAMEBUFFER,et);const ht=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Uo(b,ht,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,pe),b.deleteBuffer(we),b.deleteSync(ht),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,U=null,W=0){const H=Math.pow(2,-W),G=Math.floor(h.image.width*H),pe=Math.floor(h.image.height*H),Se=U!==null?U.x:0,ue=U!==null?U.y:0;D.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,W,0,0,Se,ue,G,pe),xe.unbindTexture()};const fi=b.createFramebuffer(),di=b.createFramebuffer();this.copyTextureToTexture=function(h,U,W=null,H=null,G=0,pe=0){let Se,ue,be,Le,Ge,We,we,et,ht;const mt=h.isCompressedTexture?h.mipmaps[pe]:h.image;if(W!==null)Se=W.max.x-W.min.x,ue=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Ge=W.min.y,We=W.isBox3?W.min.z:0;else{const x=Math.pow(2,-G);Se=Math.floor(mt.width*x),ue=Math.floor(mt.height*x),h.isDataArrayTexture?be=mt.depth:h.isData3DTexture?be=Math.floor(mt.depth*x):be=1,Le=0,Ge=0,We=0}H!==null?(we=H.x,et=H.y,ht=H.z):(we=0,et=0,ht=0);const $e=fe.convert(U.format),vt=fe.convert(U.type);let Re;U.isData3DTexture?(D.setTexture3D(U,0),Re=b.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Re=b.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Re=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,U.unpackAlignment);const Ct=b.getParameter(b.UNPACK_ROW_LENGTH),Ze=b.getParameter(b.UNPACK_IMAGE_HEIGHT),It=b.getParameter(b.UNPACK_SKIP_PIXELS),Ft=b.getParameter(b.UNPACK_SKIP_ROWS),Qt=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,mt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,mt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Le),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ge),b.pixelStorei(b.UNPACK_SKIP_IMAGES,We);const Vt=h.isDataArrayTexture||h.isData3DTexture,st=U.isDataArrayTexture||U.isData3DTexture;if(h.isDepthTexture){const x=s.get(h),N=s.get(U),O=s.get(x.__renderTarget),M=s.get(N.__renderTarget);xe.bindFramebuffer(b.READ_FRAMEBUFFER,O.__webglFramebuffer),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let C=0;C<be;C++)Vt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(h).__webglTexture,G,We+C),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(U).__webglTexture,pe,ht+C)),b.blitFramebuffer(Le,Ge,Se,ue,we,et,Se,ue,b.DEPTH_BUFFER_BIT,b.NEAREST);xe.bindFramebuffer(b.READ_FRAMEBUFFER,null),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(G!==0||h.isRenderTargetTexture||s.has(h)){const x=s.get(h),N=s.get(U);xe.bindFramebuffer(b.READ_FRAMEBUFFER,fi),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,di);for(let O=0;O<be;O++)Vt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,x.__webglTexture,G,We+O):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,x.__webglTexture,G),st?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,N.__webglTexture,pe,ht+O):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,N.__webglTexture,pe),G!==0?b.blitFramebuffer(Le,Ge,Se,ue,we,et,Se,ue,b.COLOR_BUFFER_BIT,b.NEAREST):st?b.copyTexSubImage3D(Re,pe,we,et,ht+O,Le,Ge,Se,ue):b.copyTexSubImage2D(Re,pe,we,et,Le,Ge,Se,ue);xe.bindFramebuffer(b.READ_FRAMEBUFFER,null),xe.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else st?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(Re,pe,we,et,ht,Se,ue,be,$e,vt,mt.data):U.isCompressedArrayTexture?b.compressedTexSubImage3D(Re,pe,we,et,ht,Se,ue,be,$e,mt.data):b.texSubImage3D(Re,pe,we,et,ht,Se,ue,be,$e,vt,mt):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,pe,we,et,Se,ue,$e,vt,mt.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,pe,we,et,mt.width,mt.height,$e,mt.data):b.texSubImage2D(b.TEXTURE_2D,pe,we,et,Se,ue,$e,vt,mt);b.pixelStorei(b.UNPACK_ROW_LENGTH,Ct),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ze),b.pixelStorei(b.UNPACK_SKIP_PIXELS,It),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ft),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Qt),pe===0&&U.generateMipmaps&&b.generateMipmap(Re),xe.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&D.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?D.setTextureCube(h,0):h.isData3DTexture?D.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?D.setTexture2DArray(h,0):D.setTexture2D(h,0),xe.unbindTexture()},this.resetState=function(){P=0,K=0,Z=null,xe.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(n),t.unpackColorSpace=_t._getUnpackColorSpace()}}function La(e,n){if(n===Xs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===er||n===ro){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)o.push(l);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===er)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function xp(e){const n=new Map,t=new Map,i=e.clone();return vo(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function vo(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)vo(e.children[i],n.children[i],t)}class Mp extends Ks{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new wa(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wa(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hp(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=ei.extractUrlBase(n);o=ei.resolveURL(u,this.path)}else o=ei.extractUrlBase(n);this.manager.itemStart(n);const c=function(u){a?a(u):console.error(u),r.manager.itemError(n),r.manager.itemEnd(n)},l=new ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(u){try{r.parse(u,o,function(v){t(v),r.manager.itemEnd(n)},c)}catch(v){c(v)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},c={},l=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===So){try{o[Ke.KHR_BINARY_GLTF]=new Vp(n)}catch(g){a&&a(g);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new eh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let v=0;v<this.pluginCallbacks.length;v++){const g=this.pluginCallbacks[v](u);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,o[g.name]=!0}if(r.extensionsUsed)for(let v=0;v<r.extensionsUsed.length;++v){const g=r.extensionsUsed[v],p=r.extensionsRequired||[];switch(g){case Ke.KHR_MATERIALS_UNLIT:o[g]=new Rp;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[g]=new kp(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[g]=new Wp;break;case Ke.KHR_MESH_QUANTIZATION:o[g]=new zp;break;default:p.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function Tp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function St(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ap{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let u;const v=new rt(16777215);l.color!==void 0&&v.setRGB(l.color[0],l.color[1],l.color[2],Nt);const g=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new Si(v),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new qs(v),u.distance=g;break;case"spot":u=new Ys(v),u.distance=g,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),zt(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+n),a=Promise.resolve(u),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(l){return i._getNodeRef(t.cache,c,l)})}}class Rp{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(n,t,i){const a=[];n.color=new rt(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Nt),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,Tn))}return Promise.all(a)}}class bp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Cp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Tt(r,r)}return Promise.all(a)}}class Lp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class wp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Pp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new rt(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Tn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Dp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Ip{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new rt().setRGB(r[0],r[1],r[2],Nt),Promise.all(a)}}class Up{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class yp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new rt().setRGB(r[0],r[1],r[2],Nt),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Tn)),Promise.all(a)}}class Np{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Fp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return St(this.parser,n,this.name)!==null?Zt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Op{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class Bp{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let l=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(l=u)}return i.loadTextureImage(n,o.source,l)}}class Gp{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let l=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(l=u)}return i.loadTextureImage(n,o.source,l)}}class wa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){const l=a.byteOffset||0,u=a.byteLength||0,v=a.count,g=a.byteStride,p=new Uint8Array(c,l,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(v,g,p,a.mode,a.filter).then(function(_){return _.buffer}):o.ready.then(function(){const _=new ArrayBuffer(v*g);return o.decodeGltfBuffer(new Uint8Array(_),v,g,p,a.mode,a.filter),_})})}else return null}}class Hp{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const u of a.primitives)if(u.mode!==Ot.TRIANGLES&&u.mode!==Ot.TRIANGLE_STRIP&&u.mode!==Ot.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],l={};for(const u in o)c.push(this.parser.getDependency("accessor",o[u]).then(v=>(l[u]=v,l[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(u=>{const v=u.pop(),g=v.isGroup?v.children:[v],p=u[0].count,_=[];for(const T of g){const y=new $t,d=new Ve,f=new ln,A=new Ve(1,1,1),L=new $s(T.geometry,T.material,p);for(let R=0;R<p;R++)l.TRANSLATION&&d.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,R),l.SCALE&&A.fromBufferAttribute(l.SCALE,R),L.setMatrixAt(R,y.compose(d,f,A));for(const R in l)if(R==="_COLOR_0"){const F=l[R];L.instanceColor=new Zs(F.array,F.itemSize,F.normalized)}else R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"&&T.geometry.setAttribute(R,l[R]);oo.prototype.copy.call(L,T),this.parser.assignFinalMaterial(L),_.push(L)}return v.isGroup?(v.clear(),v.add(..._),v):_[0]}))}}const So="glTF",Zn=12,Pa={JSON:1313821514,BIN:5130562};class Vp{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Zn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==So)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Zn,r=new DataView(n,Zn);let o=0;for(;o<a;){const c=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Pa.JSON){const u=new Uint8Array(n,Zn+o,c);this.content=i.decode(u)}else if(l===Pa.BIN){const u=Zn+o;this.body=n.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class kp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},l={},u={};for(const v in o){const g=ir[v]||v.toLowerCase();c[g]=o[v]}for(const v in n.attributes){const g=ir[v]||v.toLowerCase();if(o[v]!==void 0){const p=i.accessors[n.attributes[v]],_=Fn[p.componentType];u[g]=_.name,l[g]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(v){return new Promise(function(g,p){a.decodeDracoFile(v,function(_){for(const T in _.attributes){const y=_.attributes[T],d=l[T];d!==void 0&&(y.normalized=d)}g(_)},c,u,Nt,p)})})}}class Wp{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class zp{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Eo extends pc{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=c*2,u=c*3,v=a-t,g=(i-t)/v,p=g*g,_=p*g,T=n*u,y=T-u,d=-2*_+3*p,f=_-p,A=1-d,L=f-p+g;for(let R=0;R!==c;R++){const F=o[y+R+c],I=o[y+R+l]*v,B=o[T+R+c],m=o[T+R]*v;r[R]=A*F+L*I+d*B+f*m}return r}}const Xp=new ln;class Kp extends Eo{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return Xp.fromArray(r).normalize().toArray(r),r}}const Ot={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Fn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Da={9728:tn,9729:Rt,9984:Ba,9985:_i,9986:jn,9987:fn},Ia={33071:Mi,33648:Oa,10497:Ti},Yi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ir={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yp={CUBICSPLINE:void 0,LINEAR:lo,STEP:dc},qi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new so({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),e.DefaultMaterial}function Sn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function zt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function $p(e,n,t){let i=!1,a=!1,r=!1;for(let u=0,v=n.length;u<v;u++){const g=n[u];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(a=!0),g.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],c=[],l=[];for(let u=0,v=n.length;u<v;u++){const g=n[u];if(i){const p=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):e.attributes.position;o.push(p)}if(a){const p=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):e.attributes.normal;c.push(p)}if(r){const p=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):e.attributes.color;l.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(u){const v=u[0],g=u[1],p=u[2];return i&&(e.morphAttributes.position=v),a&&(e.morphAttributes.normal=g),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function Zp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jp(e){let n;const t=e.extensions&&e.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+$i(t.attributes):n=e.indices+":"+$i(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+$i(e.targets[i]);return n}function $i(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function rr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jp=new $t;class eh{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Tp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const l=c.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new js(this.options.manager):this.textureLoader=new Qs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return Sn(r,c,a),zt(c,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(c)})).then(function(){for(const l of c.scenes)l.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let c=0,l=o.length;c<l;c++)n[o[c]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,c)=>{const l=this.associations.get(o);l!=null&&this.associations.set(c,l);for(const[u,v]of o.children.entries())r(v,c.children[u])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(ei.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=Yi[a.type],c=Fn[a.componentType],l=a.normalized===!0,u=new c(a.count*o);return Promise.resolve(new Mn(u,o,l))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const c=o[0],l=Yi[a.type],u=Fn[a.componentType],v=u.BYTES_PER_ELEMENT,g=v*l,p=a.byteOffset||0,_=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,T=a.normalized===!0;let y,d;if(_&&_!==g){const f=Math.floor(p/_),A="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+f+":"+a.count;let L=t.cache.get(A);L||(y=new u(c,f*_,a.count*_/v),L=new Js(y,_/v),t.cache.add(A,L)),d=new uc(L,l,p%_/v,T)}else c===null?y=new u(a.count*l):y=new u(c,p,a.count*l),d=new Mn(y,l,T);if(a.sparse!==void 0){const f=Yi.SCALAR,A=Fn[a.sparse.indices.componentType],L=a.sparse.indices.byteOffset||0,R=a.sparse.values.byteOffset||0,F=new A(o[1],L,a.sparse.count*f),I=new u(o[2],R,a.sparse.count*l);c!==null&&(d=new Mn(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let B=0,m=F.length;B<m;B++){const E=F[B];if(d.setX(E,I[B*l]),l>=2&&d.setY(E,I[B*l+1]),l>=3&&d.setZ(E,I[B*l+2]),l>=4&&d.setW(E,I[B*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=T}return d})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let c=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(c=l)}return this.loadTextureImage(n,r,c)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],c=r.images[t],l=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const u=this.loadImageSource(t,i).then(function(v){v.flipY=!1,v.name=o.name||c.name||"",v.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(v.name=c.uri);const p=(r.samplers||{})[o.sampler]||{};return v.magFilter=Da[p.magFilter]||Rt,v.minFilter=Da[p.minFilter]||fn,v.wrapS=Ia[p.wrapS]||Ti,v.wrapT=Ia[p.wrapT]||Ti,v.generateMipmaps=!v.isCompressedTexture&&v.minFilter!==tn&&v.minFilter!==Rt,a.associations.set(v,{textures:n}),v}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(g=>g.clone());const o=a.images[n],c=self.URL||self.webkitURL;let l=o.uri||"",u=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(g){u=!0;const p=new Blob([g],{type:o.mimeType});return l=c.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const v=Promise.resolve(l).then(function(g){return new Promise(function(p,_){let T=p;t.isImageBitmapLoader===!0&&(T=function(y){const d=new Ji(y);d.needsUpdate=!0,p(d)}),t.load(ei.resolveURL(g,r.path),T,void 0,_)})}).then(function(g){return u===!0&&c.revokeObjectURL(l),zt(g,o),g.userData.mimeType=o.mimeType||Qp(o.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),g});return this.sourceCache[n]=v,v}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,l)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let l=this.cache.get(c);l||(l=new ec,Hi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(c,l)),i=l}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let l=this.cache.get(c);l||(l=new tc,Hi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(c,l)),i=l}if(a||r||o){let c="ClonedMaterial:"+i.uuid+":";a&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let l=this.cache.get(c);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(c,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return so}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const c={},l=r.extensions||{},u=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const g=a[Ke.KHR_MATERIALS_UNLIT];o=g.getMaterialType(),u.push(g.extendParams(c,r,t))}else{const g=r.pbrMetallicRoughness||{};if(c.color=new rt(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const p=g.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Nt),c.opacity=p[3]}g.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",g.baseColorTexture,Tn)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}r.doubleSided===!0&&(c.side=Yt);const v=r.alphaMode||qi.OPAQUE;if(v===qi.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,v===qi.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xn&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Tt(1,1),r.normalTexture.scale!==void 0)){const g=r.normalTexture.scale;c.normalScale.set(g,g)}if(r.occlusionTexture!==void 0&&o!==xn&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xn){const g=r.emissiveFactor;c.emissive=new rt().setRGB(g[0],g[1],g[2],Nt)}return r.emissiveTexture!==void 0&&o!==xn&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Tn)),Promise.all(u).then(function(){const g=new o(c);return r.name&&(g.name=r.name),zt(g,r),t.associations.set(g,{materials:n}),r.extensions&&Sn(a,g,r),g})}createUniqueName(n){const t=nc.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(c){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(l){return Ua(l,c,t)})}const o=[];for(let c=0,l=n.length;c<l;c++){const u=n[c],v=jp(u),g=a[v];if(g)o.push(g.promise);else{let p;u.extensions&&u.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?p=r(u):p=Ua(new ri,u,t),a[v]={primitive:u,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,c=[];for(let l=0,u=o.length;l<u;l++){const v=o[l].material===void 0?qp(this.cache):this.getDependency("material",o[l].material);c.push(v)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(l){const u=l.slice(0,l.length-1),v=l[l.length-1],g=[];for(let _=0,T=v.length;_<T;_++){const y=v[_],d=o[_];let f;const A=u[_];if(d.mode===Ot.TRIANGLES||d.mode===Ot.TRIANGLE_STRIP||d.mode===Ot.TRIANGLE_FAN||d.mode===void 0)f=r.isSkinnedMesh===!0?new ic(y,A):new Ht(y,A),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),d.mode===Ot.TRIANGLE_STRIP?f.geometry=La(f.geometry,ro):d.mode===Ot.TRIANGLE_FAN&&(f.geometry=La(f.geometry,er));else if(d.mode===Ot.LINES)f=new rc(y,A);else if(d.mode===Ot.LINE_STRIP)f=new ac(y,A);else if(d.mode===Ot.LINE_LOOP)f=new oc(y,A);else if(d.mode===Ot.POINTS)f=new sc(y,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&Zp(f,r),f.name=t.createUniqueName(r.name||"mesh_"+n),zt(f,r),d.extensions&&Sn(a,f,d),t.assignFinalMaterial(f),g.push(f)}for(let _=0,T=g.length;_<T;_++)t.associations.set(g[_],{meshes:n,primitives:_});if(g.length===1)return r.extensions&&Sn(a,g[0],r),g[0];const p=new Nn;r.extensions&&Sn(a,p,r),t.associations.set(p,{meshes:n});for(let _=0,T=g.length;_<T;_++)p.add(g[_]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new yn(co.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new ar(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),zt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,c=[],l=[];for(let u=0,v=o.length;u<v;u++){const g=o[u];if(g){c.push(g);const p=new $t;r!==null&&p.fromArray(r.array,u*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new cc(c,l)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],c=[],l=[],u=[],v=[];for(let g=0,p=a.channels.length;g<p;g++){const _=a.channels[g],T=a.samplers[_.sampler],y=_.target,d=y.node,f=a.parameters!==void 0?a.parameters[T.input]:T.input,A=a.parameters!==void 0?a.parameters[T.output]:T.output;y.node!==void 0&&(o.push(this.getDependency("node",d)),c.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",A)),u.push(T),v.push(y))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u),Promise.all(v)]).then(function(g){const p=g[0],_=g[1],T=g[2],y=g[3],d=g[4],f=[];for(let L=0,R=p.length;L<R;L++){const F=p[L],I=_[L],B=T[L],m=y[L],E=d[L];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();const Q=i._createAnimationTracks(F,I,B,m,E);if(Q)for(let P=0;P<Q.length;P++)f.push(Q[P])}const A=new lc(r,void 0,f);return zt(A,a),A})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let l=0,u=a.weights.length;l<u;l++)c.morphTargetInfluences[l]=a.weights[l]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],c=a.children||[];for(let u=0,v=c.length;u<v;u++)o.push(i.getDependency("node",c[u]));const l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),l]).then(function(u){const v=u[0],g=u[1],p=u[2];p!==null&&v.traverse(function(_){_.isSkinnedMesh&&_.bind(p,Jp)});for(let _=0,T=g.length;_<T;_++)v.add(g[_]);if(v.userData.pivot!==void 0&&g.length>0){const _=v.userData.pivot,T=g[0];v.pivot=new Ve().fromArray(_),v.position.x-=_[0],v.position.y-=_[1],v.position.z-=_[2],T.position.set(0,0,0),delete v.userData.pivot}return v})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",c=[],l=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return l&&c.push(l),r.camera!==void 0&&c.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){c.push(u)}),this.nodeCache[n]=Promise.all(c).then(function(u){let v;if(r.isBone===!0?v=new fc:u.length>1?v=new Nn:u.length===1?v=u[0]:v=new oo,v!==u[0])for(let g=0,p=u.length;g<p;g++)v.add(u[g]);if(r.name&&(v.userData.name=r.name,v.name=o),zt(v,r),r.extensions&&Sn(i,v,r),r.matrix!==void 0){const g=new $t;g.fromArray(r.matrix),v.applyMatrix4(g)}else r.translation!==void 0&&v.position.fromArray(r.translation),r.rotation!==void 0&&v.quaternion.fromArray(r.rotation),r.scale!==void 0&&v.scale.fromArray(r.scale);if(!a.associations.has(v))a.associations.set(v,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const g=a.associations.get(v);a.associations.set(v,{...g})}return a.associations.get(v).nodes=n,v}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new Nn;i.name&&(r.name=a.createUniqueName(i.name)),zt(r,i),i.extensions&&Sn(t,r,i);const o=i.nodes||[],c=[];for(let l=0,u=o.length;l<u;l++)c.push(a.getDependency("node",o[l]));return Promise.all(c).then(function(l){for(let v=0,g=l.length;v<g;v++){const p=l[v];p.parent!==null?r.add(xp(p)):r.add(p)}const u=v=>{const g=new Map;for(const[p,_]of a.associations)(p instanceof Hi||p instanceof Ji)&&g.set(p,_);return v.traverse(p=>{const _=a.associations.get(p);_!=null&&g.set(p,_)}),g};return a.associations=u(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],c=n.name?n.name:n.uuid,l=[];cn[r.path]===cn.weights?n.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(c);let u;switch(cn[r.path]){case cn.weights:u=ia;break;case cn.rotation:u=ra;break;case cn.translation:case cn.scale:u=na;break;default:switch(i.itemSize){case 1:u=ia;break;case 2:case 3:default:u=na;break}break}const v=a.interpolation!==void 0?Yp[a.interpolation]:lo,g=this._getArrayFromAccessor(i);for(let p=0,_=l.length;p<_;p++){const T=new u(l[p]+"."+cn[r.path],t.array,g,v);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),o.push(T)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=rr(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof ra?Kp:Eo;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function th(e,n,t){const i=n.attributes,a=new fo;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],l=c.min,u=c.max;if(l!==void 0&&u!==void 0){if(a.set(new Ve(l[0],l[1],l[2]),new Ve(u[0],u[1],u[2])),c.normalized){const v=rr(Fn[c.componentType]);a.min.multiplyScalar(v),a.max.multiplyScalar(v)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const c=new Ve,l=new Ve;for(let u=0,v=r.length;u<v;u++){const g=r[u];if(g.POSITION!==void 0){const p=t.json.accessors[g.POSITION],_=p.min,T=p.max;if(_!==void 0&&T!==void 0){if(l.setX(Math.max(Math.abs(_[0]),Math.abs(T[0]))),l.setY(Math.max(Math.abs(_[1]),Math.abs(T[1]))),l.setZ(Math.max(Math.abs(_[2]),Math.abs(T[2]))),p.normalized){const y=rr(Fn[p.componentType]);l.multiplyScalar(y)}c.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}e.boundingBox=a;const o=new hc;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function Ua(e,n,t){const i=n.attributes,a=[];function r(o,c){return t.getDependency("accessor",o).then(function(l){e.setAttribute(c,l)})}for(const o in i){const c=ir[o]||o.toLowerCase();c in e.attributes||a.push(r(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});a.push(o)}return _t.workingColorSpace!==Nt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),zt(e,n),th(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?$p(e,n.targets,t):e})}const nh=["aria-label","aria-expanded"],ih={key:0,class:"loading-state"},rh={key:1,class:"error-state"},ah={class:"error-message"},oh={key:0,class:"action-caption","aria-live":"polite"},sh=["aria-hidden"],ch=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],lh={class:"sector-inner"},fh={class:"sector-label"},dh={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},uh=["d"],ph=["tabindex"],hh={class:"hub-label"},ya=28,mh=0,_h=268,Pn=124,Dn=46,gh=5.2,Zi=.34,ji=1.45,vh={__name:"VRoidViewer",props:{farewell:Boolean,scan:{type:Number,default:1}},setup(e){const n=on(null),t=e,i=new Tt(1,1);function a(x){x.uniforms.uScan={value:i},x.fragmentShader=`uniform vec2 uScan;
`+x.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
    if (uScan.x < 1.0) {
      float gap = uScan.x - gl_FragCoord.y / uScan.y;
      if (gap < -0.008) discard;
      float glow = 1.0 - smoothstep(0.0, 0.105, gap);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.56, 0.79, 1.0), glow);
      gl_FragColor.rgb += vec3(0.55) * exp(-abs(gap) * 74.0);
    }`)}const r=on(null),o=on(!0),c=on(null),l=on(!1),u=on(-1),v=on(""),g=on(""),p=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,_=Math.PI/180,T=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5","upperLegL","lowerLegL","upperLegR","lowerLegR"],y=T.length,d=Object.fromEntries(T.map((x,N)=>[x,N])),f=new Ve(1,0,0),A=new Ve(0,1,0),L=new Ve(0,0,1),R=_h/2,F=[{id:"bow",label:"点头",caption:"点点头，你好呀～",icon:Ec},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:xc},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:Mc},{id:"kick",label:"踢腿",caption:"踢踢腿，活动一下～",icon:Tc},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:Ac},{id:"wave",label:"挥手",caption:"下次见呀～",icon:Rc}];function I(x,N){const O=N*_;return[R+x*Math.cos(O),R+x*Math.sin(O)]}function B(){F.forEach((N,O)=>{const M=360/F.length,C=-90+O*M,$=M-gh,he=C-$/2,Ce=C+$/2;N.mid=C;const Pe=[];for(let At=0;At<=12;At++)Pe.push(I(Pn,he+$*At/12));for(let At=12;At>=0;At--)Pe.push(I(Dn,he+$*At/12));N.clip=`polygon(${Pe.map(At=>`${At[0].toFixed(2)}px ${At[1].toFixed(2)}px`).join(", ")})`;const[He,Lt]=I(Pn,he),[at,Mt]=I(Pn,Ce),[Ut,Cn]=I(Dn,Ce),[mn,Ln]=I(Dn,he);N.rim=`M${He.toFixed(2)} ${Lt.toFixed(2)} A${Pn} ${Pn} 0 0 1 ${at.toFixed(2)} ${Mt.toFixed(2)} L${Ut.toFixed(2)} ${Cn.toFixed(2)} A${Dn} ${Dn} 0 0 0 ${mn.toFixed(2)} ${Ln.toFixed(2)} Z`;const Jt=(Pn+Dn)/2-1,kt=C*_;N.mx=R+Math.cos(kt)*Jt,N.my=R+Math.sin(kt)*Jt})}B();let m,E,Q,P=null,K=null,Z=null,q=null,J=null,k=null,V=null,se=null,de=null,Te=null,Ie=!1,Ee=null,Xe=null,ot=!1;const ft={},j=new Array(y),re=new Float32Array(y*3).fill(NaN),ce=[],Be=[],ye=[];let Ue=!1,gt=0,Ye=0,je={x:0,y:0},Qe=0,Fe=0,nt=0,b=0,ut=0,qe=0,Je=0,xe=0,S=0,s=0,D=0,Y=0,ee=!1,X=0,Me=1.6,oe=0,De=!1,Ne=3.6,ne=-1,ae=0;const ge=[];let ve=null,_e=0;function ke(){return{b:new Float32Array(y*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0,openPalm:0},reset(){this.b.fill(0);const x=this.ex;x.rootY=0,x.yaw=0,x.smile=0,x.blink=0,x.autoBlink=0,x.suppress=0,x.stretch=0,x.openPalm=0},add(x,N,O,M){const C=d[x];if(C===void 0)return;const $=C*3;this.b[$]+=N,this.b[$+1]+=O,this.b[$+2]+=M}}}const w={id:"idle",out:ke(),sampleFn:Bt,weight:1,t:0,fading:!1};function fe(x,N,O){const M=x.b,C=N.b;for(let Ce=0;Ce<M.length;Ce++)M[Ce]+=C[Ce]*O;const $=x.ex,he=N.ex;$.rootY+=he.rootY*O,$.yaw+=he.yaw*O,$.smile+=he.smile*O,$.blink+=he.blink*O,$.autoBlink+=he.autoBlink*O,$.suppress+=he.suppress*O,$.stretch+=he.stretch*O,$.openPalm+=he.openPalm*O}function te(x,N,O){return x<N?N:x>O?O:x}function le(x){return x=te(x,0,1),x*x*(3-2*x)}function ie(x,N,O,M){return x<=0||x>=O+M?0:le(x/N)*(1-le((x-O)/M))}function z(x,N,O){const M=(x-N)/O;return M<=0||M>=1?0:M<.38?le(M/.38):M<.52?1:1-le((M-.52)/.48)}function Ae(x){return x=te(x,0,1),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function Oe(x){const N=Math.sin(x*1.5),O=Math.sin(x*3+1.2)*.22;return Math.pow(Math.abs((N+1)/2),.7)*2-1+O*.15}function ct(x){if(!ee){if(Me-=x,Me>0){oe=0;return}ee=!0,X=0}X+=x;const N=X/.17;if(N>=1){ee=!1,X=0,oe=0,De?(De=!1,Me=.24):(Me=2.4+Math.random()*3.2,De=Math.random()<.16);return}N<.38?oe=le(N/.38):N<.52?oe=1:oe=1-le((N-.52)/.48)}function it(x){if(ne<0){Ne-=x,Ne<=0&&(ne=0),ae=0;return}ne+=x;const N=ne/.5;if(N>=1){ne=-1,Ne=4+Math.random()*5,ae=0;return}ae=Math.sin(N*Math.PI*4)*(1-N)*(1-N)*.16}function Bt(x,N,O){const M=O.out;M.reset();const C=p,$=Oe(x),he=Math.sin(x*.62)*.65+Math.sin(x*.37+1.4)*.35,Ce=s,Pe=$*C;M.add("spine",Pe*.01,0,he*.02*C+xe*.03),M.add("chest",-Pe*.02,he*.008*C,he*.01*C),M.add("neck",Pe*.006,0,-he*.008*C),M.add("head",Pe*.006,0,he*.012*C);const He=Math.sin(x*.29)*.05+Math.sin(x*.71+1.3)*.018,Lt=Math.sin(x*.37+.6)*.022+Math.sin(x*.83+2)*.008,at=Math.sin(x*.23+1.7)*.03,Mt=Math.sin(x*4.3+.6)*.004*C,Ut=He*C+xe*.24,Cn=Lt*C-S*.13,mn=at*C+Mt;M.add("neck",Cn*.32,Ut*.34,mn*.3),M.add("head",Cn*.85+Mt*.5,Ut*.9,mn),it(N);const Ln=ae;M.add("earL",-.05*Ce,.02*Math.sin(x*2.1)*C+.1*Ce,.025*Math.sin(x*1.7)*C-.1*Ce-Ln),M.add("earR",-.05*Ce,-.02*Math.sin(x*2.3)*C-.1*Ce,-.025*Math.sin(x*1.9+.5)*C+.1*Ce+Ln*.75),M.add("upperArmL",0,-.02*Pe,-.012*Pe-.01*he*C+.03*Ce),M.add("upperArmR",0,.02*Pe,.012*Pe+.01*he*C-.03*Ce),M.add("lowerArmL",-.012*Pe,0,.02*Ce),M.add("lowerArmR",-.012*Pe,0,-.02*Ce);const Jt=1.55*x+.67*Math.sin(1.1*x),kt=1.26*x+.5,At=Ce+.45*Math.abs(xe),Xn=z(x,vt,.55)-.46*z(x,vt+.4,.54);x>vt+.94&&(vt=x+2.2+Math.random()*3.6),M.add("tail1",0,.08*Math.sin(Jt),.04*Math.sin(kt)),M.add("tail2",0,.23*Math.sin(Jt-.25)-.1*xe,.12*Math.sin(kt-.26)+.09*At),M.add("tail3",0,.16*Math.sin(Jt-.55),.14*Math.sin(kt-.55)+.09*At),M.add("tail4",0,.06*Math.sin(Jt-.86),.15*Math.sin(kt-.95)+.13*Xn),M.add("tail5",0,0,.17*Math.sin(kt-1.35)+.24*Xn);const Kn=Math.sin(x*1.1-1)*C;M.add("hairL",0,Kn*.028,.018*Math.sin(x*.9+.4)*C+.02*Pe),M.add("hairR",0,Kn*.028,-.018*Math.sin(x*.9+.7)*C-.02*Pe),M.add("ribbon",-.05+Math.sin(x*1.6)*.04*C+.05*Ce,0,Math.sin(x*1.1+.5)*.035*C+.03*Ce),M.add("skirt",0,Math.sin(x*.62+.4)*.035*C,he*.015*C),ct(N),M.ex.autoBlink=oe,M.ex.rootY=Pe*.0035+Math.sin(x*1.1)*.0015*C+Ce*.004*Math.abs(Math.sin(x*3.4))}function bt(x,N,O,M){const C=(x-N)/(x<N?O:M);return Math.exp(-C*C)}function Rn(x){return-.1*bt(x,.22,.14,.16)+bt(x,.66,.25,.34)+.59*bt(x,1.48,.23,.32)-.06*bt(x,2.06,.19,.29)}function Vn(x,N,O){const M=O.out;M.reset();const C=ie(x,.42,1.94,.76),$=Rn(x)*p,he=Rn(x-.055)*p,Ce=Rn(x-.13)*p,Pe=.68*Ce+.32*C*p,He=Math.sin(x*2.6)*C*p;M.add("head",15*_*$,0,.032*He),M.add("neck",6*_*he,-.018*He,-.012*He),M.add("chest",2.6*_*Pe,0,.009*He),M.add("spine",1.8*_*Pe,0,.006*He);const Lt=.23*(he-$),at=.19*(Ce-$)-.055*he;M.add("earL",Lt,.024*He,-.075*he),M.add("earR",Lt,-.024*He,.068*Ce),M.add("hairL",at,0,.035*Ce+.015*He),M.add("hairR",at,0,-.035*Ce+.015*He),M.add("ribbon",.08*(Ce-he),0,.02*He),M.add("skirt",0,.024*He,.012*Pe),M.add("tail2",0,.09*He,.14*Pe),M.add("tail4",0,0,-.11*Ce),M.ex.smile=.55*C,M.ex.blink=.95*bt(x,.6,.085,.14),M.ex.suppress=C}function Li(x,N,O){const M=O.out;M.reset();const C=ie(x,.45,2.7,.65);if(C<=0){M.ex.suppress=.5;return}const $=Math.sin(x*2.1)*C;M.add("spine",0,.02*C,4*_*C+.03*$),M.add("chest",-3*_*C,0,.02*$),M.add("neck",.03*C,0,-.05*C),M.add("head",5*_*C,2*_*C,-10*_*C+.035*$),M.add("earL",0,14*_*C+.07*$,-4*_*C),M.add("earR",0,-14*_*C-.07*$,4*_*C),M.add("upperArmL",0,-.1*C,12*_*C),M.add("upperArmR",0,.1*C,-12*_*C),M.add("lowerArmL",-25*_*C,-.25*C,.1*C),M.add("lowerArmR",-25*_*C,.25*C,-.1*C),M.add("handL",0,0,.2*C),M.add("handR",0,0,-.2*C),M.add("tail2",0,.14*$,.18*C),M.add("tail4",0,0,.25*C),M.ex.smile=.9*C,M.ex.blink=.28*C,M.ex.suppress=.95*C,M.ex.rootY=-.004*C+.007*C*Math.pow(Math.abs(Math.sin(x*2)),2)}function ai(x,N,O){const M=O.out;M.reset();const C=te((x-Zi)/ji,0,1);M.ex.yaw=Math.PI*2*Ae(C);const $=Math.sin(Math.PI*C),he=Math.sin(Math.PI*te(C,0,1))*(C>0&&C<1?1:0),Ce=le(C/.22)*(1-le((C-.76)/.24)),Pe=le((x-.04)/.24)*(1-le((x-.3)/.1)),He=le((x-(Zi+ji-.06))/.16)*(1-le((x-(Zi+ji+.08))/.4));M.add("upperArmL",0,-.1*Ce,27*_*Ce+.08*$),M.add("upperArmR",0,.1*Ce,-27*_*Ce-.08*$),M.add("lowerArmL",0,0,-6*_*Ce),M.add("lowerArmR",0,0,6*_*Ce),M.add("handL",0,0,12*_*Ce),M.add("handR",0,0,-12*_*Ce),M.add("spine",-.05*$,-.16*Pe,.1*Pe),M.add("chest",-.03*$,-.06*Pe,0),M.add("head",-.06*$,.1*he,.05*$),M.add("earL",0,0,-.16*$-.22*he),M.add("earR",0,0,.16*$+.22*he),M.add("skirt",0,-.3*he+.12*Pe,0),M.add("hairL",0,-.36*he+.1*Pe,-.16*$-.08*Pe),M.add("hairR",0,-.36*he+.1*Pe,.16*$+.08*Pe),M.add("tail2",0,.14*Pe,.16*Pe-.25*$+.2*He),M.add("tail4",0,0,-.34*$),M.add("ribbon",-.2*$,-.3*he,0),M.ex.rootY=.055*$-.036*Pe-.03*He,M.ex.stretch=.035*$-.04*(Pe+He),M.ex.smile=.55*Math.max($,Pe*.5),M.ex.suppress=.8*$}function kn(x,N,O){const M=(x-N)/O;return M<=0||M>=1?[0,0]:[Math.sin(Math.PI*M),le(M/.25)*(1-le((M-.3)/.22))]}function jt(x,N,O){const M=O.out;M.reset();const C=ie(x,.4,2.55,.65);if(C<=0){M.ex.suppress=.5;return}const[$,he]=kn(x,.42,.72),[Ce,Pe]=kn(x,1.48,.72),He=$*C,Lt=Ce*C,at=Math.max(He,Lt),Mt=He-Lt,Ut=Math.sin(x*6.4)*C;M.add("upperLegL",-.58*He,0,.22*He),M.add("lowerLegL",(he-.08*$)*C,0,0),M.add("upperLegR",-.58*Lt,0,-.22*Lt),M.add("lowerLegR",(Pe-.08*Ce)*C,0,0),M.add("spine",.07*C+.06*at,0,.05*Mt),M.add("chest",.05*C+.05*at,0,.04*Mt),M.add("neck",.08*at,0,-.04*Mt),M.add("head",.1*C+.16*at,.05*Mt,.06*Mt),M.add("earL",-8*_*at,.05*Ut,-.06*at),M.add("earR",-8*_*at,.05*Ut,.06*at),M.add("skirt",-.1*at,.05*Mt,0),M.add("hairL",.06*at,.05*Ut,-.05*at+.04*Mt),M.add("hairR",.06*at,.05*Ut,.05*at+.04*Mt),M.add("ribbon",-.1*at,0,.06*Ut),M.add("tail2",0,.22*Mt,.23*at),M.add("tail4",0,0,-.32*at),M.ex.smile=.7*C,M.ex.suppress=.85*C,M.ex.rootY=.008*at-.002*C,M.ex.stretch=.02*at}function Wn(x,N,O){const M=O.out;M.reset();const C=ie(x,.42,2.7,.7);if(C<=0){M.ex.suppress=.5;return}const $=Math.sin((x-.42)*6.4)*Math.exp(-Math.max(0,x-.42)*2.2)*C,he=Math.sin(x*2.4)*C;M.add("spine",0,.05*C,-6*_*C+.03*he),M.add("chest",0,0,-.08*C),M.add("neck",.02*C,-.05*C,-.1*C),M.add("head",5*_*C,-6*_*C,-16*_*C+.05*$),M.add("earL",0,10*_*C+.08*$,-18*_*C+.05*$),M.add("earR",0,-8*_*C-.08*$,4*_*C+.03*$),M.add("upperArmL",0,-.3*C,-.1*C),M.add("upperArmR",0,.3*C,.1*C),M.add("lowerArmL",-.35*C,-.45*C,-.35*C),M.add("lowerArmR",-.35*C,.45*C,.35*C),M.add("handL",0,0,.25*C),M.add("handR",0,0,-.25*C),M.add("ribbon",-12*_*C+.05*$,0,.04*$),M.add("skirt",0,.1*$,0),M.add("hairL",0,0,.05*$),M.add("hairR",0,0,.05*$),M.add("tail3",0,-.16*C,.16*C),M.add("tail5",0,0,.42*C+.2*$);const Ce=z(x,.62,.2)+z(x,.94,.22);M.ex.blink=Math.min(1,Ce),M.ex.suppress=.95*C,M.ex.smile=.8*C,M.ex.rootY=.008*C*Math.abs(Math.sin(x*2.2))-.005*C}function oi(x,N,O){const M=O.out;M.reset();const C=ie(x,.68,2.54,.73),$=ie(x-.46,.32,1.77,.32),he=(x-.62)*Math.PI*3,Ce=Math.sin(he)*$;M.ex.openPalm=le((C-.12)/.73),M.add("upperArmL",-150*_*C,30*_*C,(37*C+2*Ce)*_),M.add("lowerArmL",0,0,(C+15*Ce)*_),M.add("handL",0,0,9*_*Math.sin(he-.55)*$),M.add("spine",0,0,_*(2*C-Ce)),M.add("head",0,-3*_*C,-7*_*C),M.add("tail2",0,-.24*C,.19*C),M.add("tail3",0,.14*$*Math.sin(he*.5),.13*C),M.add("tail5",0,0,.32*C+.32*$*Math.sin(he*.5-1)),M.ex.smile=C,M.ex.suppress=.8*C}const si={wave:{duration:3.3,fadeIn:.16,fadeOut:.18,sample:oi,spin:!1,caption:"下次见呀～"},bow:{duration:2.7,fadeIn:.2,fadeOut:.3,sample:Vn,spin:!1,caption:"点点头，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:Li,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:ai,spin:!0,caption:"转个圈圈～"},kick:{duration:3.3,fadeIn:.18,fadeOut:.3,sample:jt,spin:!1,caption:"踢踢腿，活动一下～"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:Wn,spin:!1,caption:"歪头看着你～"}};function hn(x,N=!1){const O=si[x];if(!O||!ot)return!1;for(const C of ge)if(!C.fading){if(C.spin){const $=C.out.ex.yaw;Qe+=$,Fe+=$,C.spin=!1,C.out.ex.yaw=0}C.fading=!0}const M={id:x,automatic:N,out:ke(),sampleFn:O.sample,t:0,weight:0,fading:!1,spin:!!O.spin,fadeIn:O.fadeIn,fadeOut:O.fadeOut,duration:O.duration};return ge.push(M),ve=M,g.value=x,clearTimeout(_e),v.value=N?"":O.caption,N||(_e=window.setTimeout(()=>{v.value===O.caption&&(v.value="")},Math.max(900,O.duration*1e3-650))),!0}function ci(x){for(let N=ge.length-1;N>=0;N--){const O=ge[N];if(O.t+=x,O.fading)O.weight=Math.max(0,O.weight-x/.24),O.weight<=0&&(O.out.reset(),ge.splice(N,1));else{const M=le(O.t/O.fadeIn),C=le((O.duration-O.t)/O.fadeOut);O.weight=Math.min(M,C),O.t>=O.duration&&(ge.splice(N,1),ve===O&&(ve=null,g.value=""))}}}function bn(){l.value||!ot||(l.value=!0,u.value=-1)}function an(){if(!l.value)return;l.value=!1,u.value=-1;const x=r.value;x&&document.activeElement&&x.contains(document.activeElement)&&document.activeElement.blur()}function zn(){l.value?an():(bn(),Po(()=>{const x=r.value&&r.value.querySelector(".sector");x&&document.activeElement===n.value&&x.focus()}))}function li(x){u.value=x}function wi(x){u.value===x&&(u.value=-1)}function Pi(x){an(),hn(x)}function Di(x){if(x.key==="Escape"){l.value&&(x.stopPropagation(),an());return}(x.key==="Enter"||x.key===" ")&&x.target===n.value&&(x.preventDefault(),zn())}function fi(x){if(!l.value)return;const N=r.value;N&&N.contains(x.target)||an()}xo(()=>{try{h()}catch{ue();return}H(),be(),U(),window.addEventListener("pointerdown",fi,!0),Y=0,Te=requestAnimationFrame(Vt)});function di(x){const N=new Set,O=new Set;x.traverse(M=>{if(!M.isMesh)return;M.geometry&&N.add(M.geometry),M.skeleton&&N.add(M.skeleton);const C=Array.isArray(M.material)?M.material:[M.material];for(const $ of C)if(!(!$||N.has($))){for(const he of Object.values($))he?.isTexture&&(N.add(he),typeof ImageBitmap<"u"&&he.image instanceof ImageBitmap&&O.add(he.image));N.add($)}});for(const M of N)M.dispose();for(const M of O)M.close()}Mo(()=>{Ie=!0,Te!==null&&cancelAnimationFrame(Te),Te=null,clearTimeout(_e),window.removeEventListener("pointerdown",fi,!0),se&&se.disconnect(),se=null,de&&de.disconnect(),de=null,Le(),st(),P&&m&&(m.remove(P),di(P),P=null),q&&(q=null),k&&m&&(m.remove(k),k.geometry.dispose(),V&&V.map&&V.map.dispose(),V&&V.dispose(),k=null,V=null),Q&&(Q.dispose(),Q.forceContextLoss(),Q.domElement.remove(),Q=null),m=null,E=null,ot=!1;for(const x of Object.keys(ft))delete ft[x];j.fill(null),ce.length=0,Be.length=0,ye.length=0,ge.length=0,ve=null});function h(){m=new mc,E=new yn(ya,1,.2,20),E.position.set(0,.8,3.2),Q=new Ep({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Q.setSize(200,200),Q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Q.setClearColor(0,0),Q.outputColorSpace=Tn,Q.toneMapping=Gt,Q.shadowMap.enabled=!1,n.value&&n.value.appendChild(Q.domElement),m.add(new _c(16774894,9411512,1.15));const x=new Si(16775408,2.1);x.position.set(1.2,2.4,3.2),m.add(x);const N=new Si(13623551,.75);N.position.set(-2,1,1.8),m.add(N);const O=new Si(16777215,1.3);O.position.set(-.6,1.8,-2.6),m.add(O)}function U(){n.value&&(se=new ResizeObserver(()=>W()),se.observe(n.value),"IntersectionObserver"in window&&(de=new IntersectionObserver(x=>{Ie||c.value||x.forEach(N=>{Y=0,N.isIntersecting?Te===null&&(Te=requestAnimationFrame(Vt)):Te!==null&&(cancelAnimationFrame(Te),Te=null)})},{rootMargin:"120px 0px"}),de.observe(n.value)))}function W(){if(!n.value||!Q||!E)return;const x=Math.max(1,n.value.clientWidth),N=Math.max(1,n.value.clientHeight);Q.setSize(x,N),i.y=Q.domElement.height,E.aspect=x/N,J&&Se(J),E.updateProjectionMatrix()}function H(){const x=new Mp;Sc().then(N=>{if(!Ie)try{x.parse(N,"",O=>{if(Ie){di(O.scene);return}try{G(O)}catch(M){ue(M)}},ue)}catch{ue()}}).catch(N=>{Ie||ue()})}function G(x){q=x.scene,q.updateMatrixWorld(!0),P=new Nn,K=new Nn,Z=new Nn,P.add(K),K.add(Z),Z.add(q),m.add(P);const N=new fo;re.fill(NaN),q.traverse($=>{if($.isBone&&Object.hasOwn(d,$.name)){const he=new ln;$.getWorldQuaternion(he);const Ce={node:$,rest:$.quaternion.clone(),B:he,conjB:he.clone().invert()};ft[$.name]=Ce,j[d[$.name]]=Ce,$.matrixAutoUpdate=!1}if($.isMesh&&$.geometry&&($.geometry.boundingBox||$.geometry.computeBoundingBox(),$.geometry.boundingBox&&N.union($.geometry.boundingBox)),$.isSkinnedMesh){$.frustumCulled=!1;const he=$.morphTargetDictionary;he&&(he.blink!==void 0&&ce.push({mesh:$,index:he.blink}),he.openPalm!==void 0&&ye.push({mesh:$,index:he.openPalm}),he.smile!==void 0&&Be.push({mesh:$,index:he.smile})),(Array.isArray($.material)?$.material:[$.material]).forEach(Pe=>{Pe&&(Pe.onBeforeCompile=a,"roughness"in Pe&&(Pe.roughness=Math.max(Pe.roughness,.82)),"metalness"in Pe&&(Pe.metalness=0))})}}),N.isEmpty()&&N.set(new Ve(-.34,0,-.34),new Ve(.34,1.46,.34)),J={top:N.max.y+.15,bottom:N.min.y-.03,centerX:(N.min.x+N.max.x)/2,halfWidth:Math.max(Math.abs(N.min.x),Math.abs(N.max.x))+.06};const O=document.createElement("canvas");O.width=O.height=128;const M=O.getContext("2d"),C=M.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"rgba(22, 26, 42, 0.62)"),C.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),C.addColorStop(1,"rgba(22, 26, 42, 0)"),M.fillStyle=C,M.fillRect(0,0,128,128),V=new xn({map:new gc(O),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),k=new Ht(new cr(.8,.8),V),k.rotation.x=-Math.PI/2,k.position.set(.01,N.min.y+.004,.03),m.add(k),W(),b=0,ut=0,qe=0,Je=0,xe=0,S=0,nt=0,Qe=0,Fe=0,Me=1.2+Math.random()*1.8,Ne=3+Math.random()*2.5,ot=!0,Ze(0),Q.render(m,E),o.value=!1,pe()}function pe(){t.farewell?!ve&&!l.value&&!Ue&&hn("wave",!0):ve?.automatic&&(ve.fading=!0,ve=null,g.value="")}To(()=>t.farewell,pe);function Se(x){const N=(x.top-x.bottom)/2,O=(x.top+x.bottom)/2,M=Math.tan(co.degToRad(ya)/2),C=E.aspect||1,he=Math.max(N/M,x.halfWidth/(M*C))*1.02;E.position.set(x.centerX,O,he),E.lookAt(x.centerX,O,0),E.near=Math.max(.2,he-1.6),E.far=he+4}function ue(x){Ie||(Te!==null&&cancelAnimationFrame(Te),Te=null,de?.disconnect(),o.value=!1,c.value="角色模型加载失败，请刷新重试")}function be(){const x=Q.domElement;x.style.touchAction="none",Ee={pointerdown:N=>{if(!l.value&&!(N.pointerType==="mouse"&&N.button!==0)){Ue=!0,gt=0,Ye=performance.now(),nt=0,je={x:N.clientX,y:N.clientY};try{x.setPointerCapture(N.pointerId)}catch{}}},pointermove:N=>{if(ot){if(Ue){const O=N.clientX-je.x,M=N.clientY-je.y;gt+=Math.abs(O)+Math.abs(M),nt=O*.007,Qe+=nt,je={x:N.clientX,y:N.clientY}}else if(N.pointerType==="mouse"){const O=x.getBoundingClientRect();if(O.width<=0||O.height<=0)return;b=te((N.clientX-(O.left+O.width/2))/(O.width/2),-1,1),ut=te(-(N.clientY-(O.top+O.height/2))/(O.height/2),-1,1)}}},pointerup:N=>{if(Ue){Ue=!1;try{x.releasePointerCapture(N.pointerId)}catch{}gt<7&&performance.now()-Ye<500&&zn()}},pointercancel:()=>{Ue=!1},pointerenter:N=>{N.pointerType},pointerleave:()=>{Ue=!1,b=0,ut=0}},Object.entries(Ee).forEach(([N,O])=>x.addEventListener(N,O))}function Le(){if(!Ee||!Q){Ee=null;return}const x=Q.domElement;Object.entries(Ee).forEach(([N,O])=>x.removeEventListener(N,O)),Ee=null}const Ge=new ln,We=new ln,we=new ln,et=new ln,ht=new ln;function mt(x){if(l.value){const O=u.value;if(O>=0){const M=F[O].mid*_;qe=te(Math.cos(M)*.95,-1,1),Je=te(-Math.sin(M)*.85+.12,-1,1)}else qe=0,Je=.12}else qe=b,Je=ut;const N=x>0?1-Math.exp(-9*x):0;xe+=(qe-xe)*N,S+=(Je-S)*N,s+=((l.value?1:0)-s)*(x>0?1-Math.exp(-8*x):0)}const $e=[{yawLimit:.09,bendLimit:.05,drag:.01,speed:18},{yawLimit:.26,bendLimit:.12,drag:.032,speed:15},{yawLimit:.19,bendLimit:.15,drag:.018,speed:12},{yawLimit:.11,bendLimit:.18,drag:.008,speed:10},{yawLimit:.05,bendLimit:.24,drag:.004,speed:8}].map((x,N)=>({...x,offset:d["tail"+(N+1)]*3,sweep:0,curl:0,sweepV:0,curlV:0}));let vt=3.8,Re=null;function Ct(x,N,O){const M=Re===null,C=M?0:O-Re;Re=O;const $=N>0?te(Math.atan2(Math.sin(C),Math.cos(C))/N,-6,6):0,he=Math.ceil(N*120),Ce=he?N/he:0;for(let Pe=0;Pe<$e.length;Pe++){const He=$e[Pe],{offset:Lt,speed:at,yawLimit:Mt,bendLimit:Ut,drag:Cn}=He,mn=x[Lt+2],Ln=Pe?x[$e[Pe-1].offset+2]:0,Jt=Pe+1<$e.length?x[$e[Pe+1].offset+2]:mn,kt=.5*mn+.25*(Ln+Jt),At=Mt*Math.tanh((x[Lt+1]-Cn*$)/Mt)*p,Xn=Ut*Math.tanh(kt/Ut)*p;M&&(He.sweep=At,He.curl=Xn);for(let Kn=0;Kn<he;Kn++)He.sweepV+=((At-He.sweep)*at-1.5*He.sweepV)*at*Ce,He.curlV+=((Xn-He.curl)*at-1.5*He.curlV)*at*Ce,He.sweep+=He.sweepV*Ce,He.curl+=He.curlV*Ce}for(const Pe of $e){const{offset:He}=Pe;x[He]=.49*Pe.curl,x[He+1]=Pe.sweep,x[He+2]=.87*Pe.curl}}function Ze(x){mt(x),ci(x),w.sampleFn(D,x,w);const N=w.out;let O=0;for(const C of ge)C.sampleFn(C.t,x,C),fe(N,C.out,C.weight),C.spin&&!C.fading&&(O+=C.out.ex.yaw);!Ue&&Math.abs(nt)>4e-4&&(Qe+=nt*(x*60)),nt*=Math.pow(.88,x*60),Math.abs(nt)<4e-4&&(nt=0);const M=x>0?1-Math.exp(-6*x):1;if(Fe+=(Qe-Fe)*M,t.scan<1){const C=z(t.scan,.78,.22);N.add("hairL",0,0,-.065*C),N.add("hairR",0,0,.065*C),N.add("skirt",.035*C,0,0),N.add("tail3",0,0,.23*C)}Ct(N.b,x,Fe+O),It(N),Ft(N),Qt(N,O)}function It(x){const N=x.b;for(let O=0,M=0;O<y;O++,M+=3){const C=j[O];if(!C)continue;const $=N[M],he=N[M+1],Ce=N[M+2];if(!(re[M]===$&&re[M+1]===he&&re[M+2]===Ce)){if(re[M]=$,re[M+1]=he,re[M+2]=Ce,$===0&&he===0&&Ce===0){C.node.quaternion.copy(C.rest),C.node.updateMatrix();continue}Ge.setFromAxisAngle(f,$),We.setFromAxisAngle(A,he),we.setFromAxisAngle(L,Ce),et.copy(Ge).multiply(We).multiply(we),ht.copy(C.conjB).multiply(et).multiply(C.B),C.node.quaternion.copy(et.copy(C.rest).multiply(ht)),C.node.updateMatrix()}}}function Ft(x){const N=te(x.ex.openPalm,0,1);for(const $ of ye)$.mesh.morphTargetInfluences&&($.mesh.morphTargetInfluences[$.index]=N);const O=te(x.ex.smile,0,1),M=te(x.ex.suppress,0,1),C=te(mh+x.ex.autoBlink*(1-M)+x.ex.blink,0,1);for(const $ of ce)$.mesh.morphTargetInfluences&&($.mesh.morphTargetInfluences[$.index]=C);for(const $ of Be)$.mesh.morphTargetInfluences&&($.mesh.morphTargetInfluences[$.index]=O)}function Qt(x,N){const O=1+te(x.ex.stretch,-.15,.15);i.x=t.scan,P.position.y=x.ex.rootY;const M=1/Math.sqrt(O);if(K.scale.set(M,O,M),Z.rotation.y=Fe+N,k&&V){const C=te(x.ex.rootY/.16,0,1);k.scale.setScalar(1-C*.3),V.opacity=.36*(1-C*.55)*le(t.scan*5)}}function Vt(x){Te=requestAnimationFrame(Vt),Y||(Y=x);const N=Math.min(Math.max((x-Y)/1e3,0),.05);Y=x,!(!Q||!m||!E)&&(typeof document<"u"&&document.hidden||t.scan===0&&i.x===0||(D+=N,ot&&(Ze(N),Q.render(m,E))))}function st(){Xe&&typeof window<"u"&&window.__VRoidViewer===Xe&&delete window.__VRoidViewer,Xe=null}return(x,N)=>(sn(),_n("div",{ref_key:"container",ref:n,class:pi(["vroid-viewer",{"is-ready":!o.value&&!c.value,"wheel-open":l.value,"has-caption":!!v.value}]),role:"button",tabindex:"0","aria-label":l.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":l.value,onKeydown:Di},[o.value?(sn(),_n("div",ih,[...N[0]||(N[0]=[wt("div",{class:"spinner"},null,-1),wt("p",null,"加载模型中...",-1)])])):Ii("",!0),c.value?(sn(),_n("div",rh,[N[1]||(N[1]=wt("p",null,"模型加载失败",-1)),wt("p",ah,ui(c.value),1)])):Ii("",!0),fr(Ro,{name:"caption"},{default:Ao(()=>[v.value?(sn(),_n("div",oh,ui(v.value),1)):Ii("",!0)]),_:1}),wt("div",{class:pi(["wheel-layer",{open:l.value}]),"aria-hidden":!l.value},[wt("div",{ref_key:"wheelEl",ref:r,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[N[3]||(N[3]=wt("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(sn(),_n(dr,null,ur(F,(O,M)=>wt("button",{key:O.id,type:"button",class:pi(["sector",{hot:u.value===M}]),role:"menuitem","aria-label":O.label+"："+O.caption,tabindex:l.value?0:-1,style:bo({clipPath:O.clip,"--mx":O.mx+"px","--my":O.my+"px","--d":M*42+"ms","--i":M}),onPointerenter:C=>li(M),onFocus:C=>li(M),onBlur:C=>wi(M),onClick:pr(C=>Pi(O.id),["stop"])},[N[2]||(N[2]=wt("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),wt("span",lh,[(sn(),Co(Lo(O.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),wt("span",fh,ui(O.label),1)])],46,ch)),64)),(sn(),_n("svg",dh,[(sn(),_n(dr,null,ur(F,(O,M)=>wt("path",{key:O.id,d:O.rim,class:pi(["rim-wedge",{hot:u.value===M}])},null,10,uh)),64))])),wt("button",{type:"button",class:"hub","aria-label":"关闭动作转盘",tabindex:l.value?0:-1,onClick:pr(an,["stop"])},[fr(wo(bc),{size:23,"stroke-width":1.75,class:"hub-paw","aria-hidden":"true"}),wt("span",hh,ui(u.value>=0?F[u.value].label:"动作"),1)],8,ph)],512)],10,sh)],42,nh))}},Ah=vc(vh,[["__scopeId","data-v-74cf1370"]]);export{Ah as default};
