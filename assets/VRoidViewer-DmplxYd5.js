import{b as cn,o as Mo,e as To,w as Ao,t as Kn,g as Pn,B as dr,k as Wt,j as Ro,v as bo,H as Ui,T as Co,F as ur,D as pr,y as hr,K as Lo,z as mi,f as wo,q as Po,u as Do,n as Io}from"./vendor-Cn4i2QXC.js";import{Z as Yt,aj as Uo,N as Gt,S as An,d as Pt,y as nt,f as Fa,M as Zt,a6 as ke,ah as yo,e as ht,w as ft,c8 as mr,b as Oa,W as _r,d0 as $t,C as _t,ap as dn,H as hn,D as qt,B as yt,g as Gn,ca as Nt,d1 as No,cf as ri,cg as gr,d2 as Fo,K as Ht,O as or,ae as pt,G as Oo,V as Rt,U as Fn,X as Bo,a8 as yi,c as nn,a0 as Nn,a1 as Hn,_ as ti,$ as Rn,J as Ti,ch as Go,bT as Ho,bi as ni,L as Ct,an as Ai,aD as yn,b3 as vr,aG as Vo,aH as ko,a3 as Yn,d3 as Wo,d4 as zo,d5 as Xo,d6 as Ko,aI as Yo,aJ as qo,aK as $o,aL as Zo,aM as jo,aN as Qo,aO as Jo,aP as es,aQ as ts,aR as ns,a4 as is,am as Ba,ao as Ri,aq as vi,ar as jn,as as Ga,at as rn,au as rs,av as as,aw as sr,ax as os,ay as cr,az as ss,aA as cs,aB as ls,ag as fs,af as je,d7 as ds,d8 as us,d9 as on,cT as Tn,P as Si,c4 as ps,aW as an,h as Qn,aE as un,c6 as hs,bk as Ha,bj as Va,bh as ka,bd as bi,b7 as Wa,b8 as za,da as Xa,Y as lr,b9 as ms,ba as _s,bb as gs,bc as vs,al as Ka,be as Ss,bf as Es,bg as xs,bl as Ni,bm as Fi,bn as Oi,bo as Bi,bp as Sr,bq as Er,br as xr,bs as Mr,bt as Tr,bu as Ar,bv as Rr,bw as br,bx as Cr,by as Lr,bz as wr,bA as Pr,bB as Dr,bC as Ir,bD as Ur,bE as yr,bF as Nr,bG as Fr,bH as Or,bI as Br,bJ as Gr,bK as Hr,bL as Vr,bM as kr,bN as Wr,bO as zr,db as Xr,dc as Kr,bP as Yr,bQ as qr,bR as $r,bS as Zr,a$ as Ms,b0 as Ts,b1 as As,b2 as Rs,b4 as bs,b5 as Cs,b6 as Ls,aS as ws,aT as jr,aU as Ps,a_ as Ei,a2 as Ds,aX as Qr,aY as Jr,aZ as ea,cW as Ya,dd as Is,de as wt,ab as Ci,cM as Us,cQ as ys,df as qa,cU as fr,dg as Ji,c7 as $a,x as Za,cV as Ns,dh as ja,u as Qa,t as Ja,s as eo,r as to,q as no,p as io,aF as ta,aC as ro,a9 as Gi,aa as Hi,ci as Fs,cj as Os,di as na,dj as Bs,cH as ii,cI as Vn,E as Mn,dk as Gs,dl as Hs,cc as Vs,cd as ks,ce as Ws,v as er,cE as zs,cD as Xs,cC as Ks,dm as Ys,dn as tr,dp as ao,dq as qs,dr as ei,ds as oo,bW as jt,m as $s,j as Zs,k as xi,dt as js,a7 as fn,c9 as Qs,cJ as so,cY as Js,du as ec,cX as tc,c1 as nc,Q as Vi,b$ as ic,bV as co,dv as rc,dw as ac,dx as oc,dy as sc,dz as cc,dA as lc,dB as On,cl as lo,dC as fc,dD as dc,dE as uc,dF as pc,dG as fo,cR as hc,dH as ia,dI as ra,dJ as aa,dK as mc,dL as uo,cL as _c,a as gc,n as vc,dM as Sc}from"./three.core-C88pd4xn.js";import{_ as Ec,c as xc}from"./index-CCfKeFGd.js";import{f as Mc,g as Tc,R as Ac,F as Rc,h as bc,i as Cc,j as Lc}from"./lucide-B-_Bdbnx.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function po(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function wc(e){const n=new WeakMap;function t(c,f){const u=c.array,g=c.usage,m=u.byteLength,p=e.createBuffer();e.bindBuffer(f,p),e.bufferData(f,u,g),c.onUploadCallback();let S;if(u instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)S=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)S=e.SHORT;else if(u instanceof Uint32Array)S=e.UNSIGNED_INT;else if(u instanceof Int32Array)S=e.INT;else if(u instanceof Int8Array)S=e.BYTE;else if(u instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:S,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,f,u){const g=f.array,m=f.updateRanges;if(e.bindBuffer(u,c),m.length===0)e.bufferSubData(u,0,g);else{m.sort((S,T)=>S.start-T.start);let p=0;for(let S=1;S<m.length;S++){const T=m[p],R=m[S];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++p,m[p]=R)}m.length=p+1;for(let S=0,T=m.length;S<T;S++){const R=m[S];e.bufferSubData(u,R.start*g.BYTES_PER_ELEMENT,g,R.start,R.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f&&(e.deleteBuffer(f.buffer),n.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const g=n.get(c);(!g||g.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,f));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,f),u.version=c.version}}return{get:a,remove:r,update:o}}var Pc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dc=`#ifdef USE_ALPHAHASH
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
#endif`,Ic=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fc=`#ifdef USE_AOMAP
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
#endif`,Oc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bc=`#ifdef USE_BATCHING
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
#endif`,Gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wc=`#ifdef USE_IRIDESCENCE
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
#endif`,zc=`#ifdef USE_BUMPMAP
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
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$c=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jc=`#define PI 3.141592653589793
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
} // validated`,el=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tl=`vec3 transformedNormal = objectNormal;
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
#endif`,nl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,il=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,al=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ol="gl_FragColor = linearToOutputTexel( gl_FragColor );",sl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cl=`#ifdef USE_ENVMAP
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
#endif`,ll=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fl=`#ifdef USE_ENVMAP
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
#endif`,dl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ul=`#ifdef USE_ENVMAP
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
#endif`,pl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ml=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_l=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gl=`#ifdef USE_GRADIENTMAP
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
}`,vl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,El=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xl=`uniform bool receiveShadow;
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
#endif`,Ml=`#ifdef USE_ENVMAP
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
#endif`,Tl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cl=`PhysicalMaterial material;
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
#endif`,Ll=`uniform sampler2D dfgLUT;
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
}`,wl=`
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
#endif`,Pl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Il=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ul=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ol=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gl=`#if defined( USE_POINTS_UV )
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
#endif`,Hl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xl=`#ifdef USE_MORPHTARGETS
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
#endif`,Kl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ql=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$l=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ql=`#ifdef USE_NORMALMAP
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
#endif`,Jl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mf=`float getShadowMask() {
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
}`,_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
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
}`,Of=`#if DEPTH_PACKING == 3200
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
}`,Bf=`#define DISTANCE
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
}`,Gf=`#define DISTANCE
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`uniform float scale;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,Xf=`uniform vec3 diffuse;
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
}`,Kf=`#define LAMBERT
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
}`,Yf=`#define LAMBERT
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
}`,qf=`#define MATCAP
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
}`,$f=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,jf=`#define NORMAL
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
}`,Qf=`#define PHONG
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
}`,Jf=`#define PHONG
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
}`,ed=`#define STANDARD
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
}`,td=`#define STANDARD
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
}`,nd=`#define TOON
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
}`,id=`#define TOON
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
}`,rd=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,od=`#include <common>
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
}`,sd=`uniform vec3 color;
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
}`,cd=`uniform float rotation;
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
}`,ld=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Pc,alphahash_pars_fragment:Dc,alphamap_fragment:Ic,alphamap_pars_fragment:Uc,alphatest_fragment:yc,alphatest_pars_fragment:Nc,aomap_fragment:Fc,aomap_pars_fragment:Oc,batching_pars_vertex:Bc,batching_vertex:Gc,begin_vertex:Hc,beginnormal_vertex:Vc,bsdfs:kc,iridescence_fragment:Wc,bumpmap_pars_fragment:zc,clipping_planes_fragment:Xc,clipping_planes_pars_fragment:Kc,clipping_planes_pars_vertex:Yc,clipping_planes_vertex:qc,color_fragment:$c,color_pars_fragment:Zc,color_pars_vertex:jc,color_vertex:Qc,common:Jc,cube_uv_reflection_fragment:el,defaultnormal_vertex:tl,displacementmap_pars_vertex:nl,displacementmap_vertex:il,emissivemap_fragment:rl,emissivemap_pars_fragment:al,colorspace_fragment:ol,colorspace_pars_fragment:sl,envmap_fragment:cl,envmap_common_pars_fragment:ll,envmap_pars_fragment:fl,envmap_pars_vertex:dl,envmap_physical_pars_fragment:Ml,envmap_vertex:ul,fog_vertex:pl,fog_pars_vertex:hl,fog_fragment:ml,fog_pars_fragment:_l,gradientmap_pars_fragment:gl,lightmap_pars_fragment:vl,lights_lambert_fragment:Sl,lights_lambert_pars_fragment:El,lights_pars_begin:xl,lights_toon_fragment:Tl,lights_toon_pars_fragment:Al,lights_phong_fragment:Rl,lights_phong_pars_fragment:bl,lights_physical_fragment:Cl,lights_physical_pars_fragment:Ll,lights_fragment_begin:wl,lights_fragment_maps:Pl,lights_fragment_end:Dl,logdepthbuf_fragment:Il,logdepthbuf_pars_fragment:Ul,logdepthbuf_pars_vertex:yl,logdepthbuf_vertex:Nl,map_fragment:Fl,map_pars_fragment:Ol,map_particle_fragment:Bl,map_particle_pars_fragment:Gl,metalnessmap_fragment:Hl,metalnessmap_pars_fragment:Vl,morphinstance_vertex:kl,morphcolor_vertex:Wl,morphnormal_vertex:zl,morphtarget_pars_vertex:Xl,morphtarget_vertex:Kl,normal_fragment_begin:Yl,normal_fragment_maps:ql,normal_pars_fragment:$l,normal_pars_vertex:Zl,normal_vertex:jl,normalmap_pars_fragment:Ql,clearcoat_normal_fragment_begin:Jl,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:tf,iridescence_pars_fragment:nf,opaque_fragment:rf,packing:af,premultiplied_alpha_fragment:of,project_vertex:sf,dithering_fragment:cf,dithering_pars_fragment:lf,roughnessmap_fragment:ff,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:uf,shadowmap_pars_vertex:pf,shadowmap_vertex:hf,shadowmask_pars_fragment:mf,skinbase_vertex:_f,skinning_pars_vertex:gf,skinning_vertex:vf,skinnormal_vertex:Sf,specularmap_fragment:Ef,specularmap_pars_fragment:xf,tonemapping_fragment:Mf,tonemapping_pars_fragment:Tf,transmission_fragment:Af,transmission_pars_fragment:Rf,uv_pars_fragment:bf,uv_pars_vertex:Cf,uv_vertex:Lf,worldpos_vertex:wf,background_vert:Pf,background_frag:Df,backgroundCube_vert:If,backgroundCube_frag:Uf,cube_vert:yf,cube_frag:Nf,depth_vert:Ff,depth_frag:Of,distance_vert:Bf,distance_frag:Gf,equirect_vert:Hf,equirect_frag:Vf,linedashed_vert:kf,linedashed_frag:Wf,meshbasic_vert:zf,meshbasic_frag:Xf,meshlambert_vert:Kf,meshlambert_frag:Yf,meshmatcap_vert:qf,meshmatcap_frag:$f,meshnormal_vert:Zf,meshnormal_frag:jf,meshphong_vert:Qf,meshphong_frag:Jf,meshphysical_vert:ed,meshphysical_frag:td,meshtoon_vert:nd,meshtoon_frag:id,points_vert:rd,points_frag:ad,shadow_vert:od,shadow_frag:sd,sprite_vert:cd,sprite_frag:ld},me={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Kt={basic:{uniforms:wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:wt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:wt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:wt([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:wt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:wt([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:wt([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:wt([me.common,me.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:wt([me.lights,me.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Kt.physical={uniforms:wt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const _i={r:0,b:0,g:0},vn=new $a,fd=new Zt;function dd(e,n,t,i,a,r){const o=new nt(0);let c=a===!0?0:1,f,u,g=null,m=0,p=null;function S(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){const b=A.backgroundBlurriness>0;w=n.get(w,b)}return w}function T(A){let w=!1;const b=S(A);b===null?d(o,c):b&&b.isColor&&(d(b,1),w=!0);const B=e.xr.getEnvironmentBlendMode();B==="additive"?t.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function R(A,w){const b=S(w);b&&(b.isCubeTexture||b.mapping===Ci)?(u===void 0&&(u=new Ht(new fr(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ji(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),vn.copy(w.backgroundRotation),vn.x*=-1,vn.y*=-1,vn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fd.makeRotationFromEuler(vn)),u.material.toneMapped=_t.getTransfer(b.colorSpace)!==pt,(g!==b||m!==b.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,g=b,m=b.version,p=e.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new Ht(new lr(2,2),new on({name:"BackgroundMaterial",uniforms:Ji(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=_t.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||m!==b.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,g=b,m=b.version,p=e.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null))}function d(A,w){A.getRGB(_i,qa(e)),t.buffers.color.setClear(_i.r,_i.g,_i.b,w,r)}function l(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),c=w,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,d(o,c)},render:T,addToRenderList:R,dispose:l}}function ud(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function c(D,H,Y,q,Q){let W=!1;const X=m(D,q,Y,H);r!==X&&(r=X,u(r.object)),W=S(D,q,Y,Q),W&&T(D,q,Y,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(D,H,Y,q),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function f(){return e.createVertexArray()}function u(D){return e.bindVertexArray(D)}function g(D){return e.deleteVertexArray(D)}function m(D,H,Y,q){const Q=q.wireframe===!0;let W=i[H.id];W===void 0&&(W={},i[H.id]=W);const X=D.isInstancedMesh===!0?D.id:0;let re=W[X];re===void 0&&(re={},W[X]=re);let oe=re[Y.id];oe===void 0&&(oe={},re[Y.id]=oe);let De=oe[Q];return De===void 0&&(De=p(f()),oe[Q]=De),De}function p(D){const H=[],Y=[],q=[];for(let Q=0;Q<t;Q++)H[Q]=0,Y[Q]=0,q[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:q,object:D,attributes:{},index:null}}function S(D,H,Y,q){const Q=r.attributes,W=H.attributes;let X=0;const re=Y.getAttributes();for(const oe in re)if(re[oe].location>=0){const Ie=Q[oe];let _e=W[oe];if(_e===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),Ie===void 0||Ie.attribute!==_e||_e&&Ie.data!==_e.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function T(D,H,Y,q){const Q={},W=H.attributes;let X=0;const re=Y.getAttributes();for(const oe in re)if(re[oe].location>=0){let Ie=W[oe];Ie===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(Ie=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(Ie=D.instanceColor));const _e={};_e.attribute=Ie,Ie&&Ie.data&&(_e.data=Ie.data),Q[oe]=_e,X++}r.attributes=Q,r.attributesNum=X,r.index=q}function R(){const D=r.newAttributes;for(let H=0,Y=D.length;H<Y;H++)D[H]=0}function d(D){l(D,0)}function l(D,H){const Y=r.newAttributes,q=r.enabledAttributes,Q=r.attributeDivisors;Y[D]=1,q[D]===0&&(e.enableVertexAttribArray(D),q[D]=1),Q[D]!==H&&(e.vertexAttribDivisor(D,H),Q[D]=H)}function A(){const D=r.newAttributes,H=r.enabledAttributes;for(let Y=0,q=H.length;Y<q;Y++)H[Y]!==D[Y]&&(e.disableVertexAttribArray(Y),H[Y]=0)}function w(D,H,Y,q,Q,W,X){X===!0?e.vertexAttribIPointer(D,H,Y,Q,W):e.vertexAttribPointer(D,H,Y,q,Q,W)}function b(D,H,Y,q){R();const Q=q.attributes,W=Y.getAttributes(),X=H.defaultAttributeValues;for(const re in W){const oe=W[re];if(oe.location>=0){let De=Q[re];if(De===void 0&&(re==="instanceMatrix"&&D.instanceMatrix&&(De=D.instanceMatrix),re==="instanceColor"&&D.instanceColor&&(De=D.instanceColor)),De!==void 0){const Ie=De.normalized,_e=De.itemSize,We=n.get(De);if(We===void 0)continue;const ot=We.buffer,dt=We.type,Z=We.bytesPerElement,se=dt===e.INT||dt===e.UNSIGNED_INT||De.gpuType===Ka;if(De.isInterleavedBufferAttribute){const le=De.data,Fe=le.stride,ye=De.offset;if(le.isInstancedInterleavedBuffer){for(let Oe=0;Oe<oe.locationSize;Oe++)l(oe.location+Oe,le.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Oe=0;Oe<oe.locationSize;Oe++)d(oe.location+Oe);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let Oe=0;Oe<oe.locationSize;Oe++)w(oe.location+Oe,_e/oe.locationSize,dt,Ie,Fe*Z,(ye+_e/oe.locationSize*Oe)*Z,se)}else{if(De.isInstancedBufferAttribute){for(let le=0;le<oe.locationSize;le++)l(oe.location+le,De.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let le=0;le<oe.locationSize;le++)d(oe.location+le);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let le=0;le<oe.locationSize;le++)w(oe.location+le,_e/oe.locationSize,dt,Ie,_e*Z,_e/oe.locationSize*le*Z,se)}}else if(X!==void 0){const Ie=X[re];if(Ie!==void 0)switch(Ie.length){case 2:e.vertexAttrib2fv(oe.location,Ie);break;case 3:e.vertexAttrib3fv(oe.location,Ie);break;case 4:e.vertexAttrib4fv(oe.location,Ie);break;default:e.vertexAttrib1fv(oe.location,Ie)}}}}A()}function B(){x();for(const D in i){const H=i[D];for(const Y in H){const q=H[Y];for(const Q in q){const W=q[Q];for(const X in W)g(W[X].object),delete W[X];delete q[Q]}}delete i[D]}}function U(D){if(i[D.id]===void 0)return;const H=i[D.id];for(const Y in H){const q=H[Y];for(const Q in q){const W=q[Q];for(const X in W)g(W[X].object),delete W[X];delete q[Q]}}delete i[D.id]}function N(D){for(const H in i){const Y=i[H];for(const q in Y){const Q=Y[q];if(Q[D.id]===void 0)continue;const W=Q[D.id];for(const X in W)g(W[X].object),delete W[X];delete Q[D.id]}}}function _(D){for(const H in i){const Y=i[H],q=D.isInstancedMesh===!0?D.id:0,Q=Y[q];if(Q!==void 0){for(const W in Q){const X=Q[W];for(const re in X)g(X[re].object),delete X[re];delete Q[W]}delete Y[q],Object.keys(Y).length===0&&delete i[H]}}}function x(){J(),o=!0,r!==a&&(r=a,u(r.object))}function J(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:x,resetDefaultState:J,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfObject:_,releaseStatesOfProgram:N,initAttributes:R,enableAttribute:d,disableUnusedAttributes:A}}function pd(e,n,t){let i;function a(u){i=u}function r(u,g){e.drawArrays(i,u,g),t.update(g,i,1)}function o(u,g,m){m!==0&&(e.drawArraysInstanced(i,u,g,m),t.update(g,i,m))}function c(u,g,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,g,0,m);let S=0;for(let T=0;T<m;T++)S+=g[T];t.update(S,i,1)}function f(u,g,m,p){if(m===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<u.length;T++)o(u[T],g[T],p[T]);else{S.multiDrawArraysInstancedWEBGL(i,u,0,g,0,p,0,m);let T=0;for(let R=0;R<m;R++)T+=g[R]*p[R];t.update(T,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function hd(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(N){return!(N!==nn&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const _=N===hn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==Yt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==un&&!_)}function f(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const g=f(u);g!==u&&(ft("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);const m=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=e.getParameter(e.MAX_SAMPLES),U=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:S,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:b,maxSamples:B,samples:U}}function md(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new fs,c=new je,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){const S=m.length!==0||p||i!==0||a;return a=p,i=m.length,S},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=g(m,p,0)},this.setState=function(m,p,S){const T=m.clippingPlanes,R=m.clipIntersection,d=m.clipShadows,l=e.get(m);if(!a||T===null||T.length===0||r&&!d)r?g(null):u();else{const A=r?0:i,w=A*4;let b=l.clippingState||null;f.value=b,b=g(T,p,w,S);for(let B=0;B!==w;++B)b[B]=t[B];l.clippingState=b,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=A}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function g(m,p,S,T){const R=m!==null?m.length:0;let d=null;if(R!==0){if(d=f.value,T!==!0||d===null){const l=S+R*4,A=p.matrixWorldInverse;c.getNormalMatrix(A),(d===null||d.length<l)&&(d=new Float32Array(l));for(let w=0,b=S;w!==R;++w,b+=4)o.copy(m[w]).applyMatrix4(A,c),o.normal.toArray(d,b),d[b+3]=o.constant}f.value=d,f.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,d}}const pn=4,oa=[.125,.215,.35,.446,.526,.582],xn=20,_d=256,qn=new or,sa=new nt;let ki=null,Wi=0,zi=0,Xi=!1;const gd=new ke;class ca{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=gd}=r;ki=this._renderer.getRenderTarget(),Wi=this._renderer.getActiveCubeFace(),zi=this._renderer.getActiveMipmapLevel(),Xi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,i,a,f,c),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=da(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(ki,Wi,zi),this._renderer.xr.enabled=Xi,n.scissorTest=!1,Dn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ii||n.mapping===Vn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),ki=this._renderer.getRenderTarget(),Wi=this._renderer.getActiveCubeFace(),zi=this._renderer.getActiveMipmapLevel(),Xi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:hn,format:nn,colorSpace:Nt,depthBuffer:!1},a=la(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=la(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vd(r)),this._blurMaterial=Ed(r,n,t),this._ggxMaterial=Sd(r,n,t)}return a}_compileMaterial(n){const t=new Ht(new ri,n);this._renderer.compile(t,qn)}_sceneToCubeUV(n,t,i,a,r){const f=new Fn(90,1,t,i),u=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,S=m.toneMapping;m.getClearColor(sa),m.toneMapping=Gt,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(a),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new fr,new Mn({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,d=R.material;let l=!1;const A=n.background;A?A.isColor&&(d.color.copy(A),n.background=null,l=!0):(d.color.copy(sa),l=!0);for(let w=0;w<6;w++){const b=w%3;b===0?(f.up.set(0,u[w],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+g[w],r.y,r.z)):b===1?(f.up.set(0,0,u[w]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+g[w],r.z)):(f.up.set(0,u[w],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+g[w]));const B=this._cubeSize;Dn(a,b*B,w>2?B:0,B,B),m.setRenderTarget(a),l&&m.render(R,f),m.render(n,f)}m.toneMapping=S,m.autoClear=p,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===ii||n.mapping===Vn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=da()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fa());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const f=this._cubeSize;Dn(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,qn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const f=o.uniforms,u=i/(this._lodMeshes.length-1),g=t/(this._lodMeshes.length-1),m=Math.sqrt(u*u-g*g),p=0+u*1.25,S=m*p,{_lodMax:T}=this,R=this._sizeLods[i],d=3*R*(i>T-pn?i-T+pn:0),l=4*(this._cubeSize-R);f.envMap.value=n.texture,f.roughness.value=S,f.mipInt.value=T-t,Dn(r,d,l,3*R,2*R),a.setRenderTarget(r),a.render(c,qn),f.envMap.value=r.texture,f.roughness.value=0,f.mipInt.value=T-i,Dn(n,d,l,3*R,2*R),a.setRenderTarget(n),a.render(c,qn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ht("blur direction must be either latitudinal or longitudinal!");const g=3,m=this._lodMeshes[a];m.material=u;const p=u.uniforms,S=this._sizeLods[i]-1,T=isFinite(r)?Math.PI/(2*S):2*Math.PI/(2*xn-1),R=r/T,d=isFinite(r)?1+Math.floor(g*R):xn;d>xn&&ft(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${xn}`);const l=[];let A=0;for(let N=0;N<xn;++N){const _=N/R,x=Math.exp(-_*_/2);l.push(x),N===0?A+=x:N<d&&(A+=2*x)}for(let N=0;N<l.length;N++)l[N]=l[N]/A;p.envMap.value=n.texture,p.samples.value=d,p.weights.value=l,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:w}=this;p.dTheta.value=T,p.mipInt.value=w-i;const b=this._sizeLods[a],B=3*b*(a>w-pn?a-w+pn:0),U=4*(this._cubeSize-b);Dn(t,B,U,3*b,2*b),f.setRenderTarget(t),f.render(m,qn)}}function vd(e){const n=[],t=[],i=[];let a=e;const r=e-pn+1+oa.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let f=1/c;o>e-pn?f=oa[o-e+pn-1]:o===0&&(f=0),t.push(f);const u=1/(c-2),g=-u,m=1+u,p=[g,g,m,g,m,m,g,g,m,m,g,m],S=6,T=6,R=3,d=2,l=1,A=new Float32Array(R*T*S),w=new Float32Array(d*T*S),b=new Float32Array(l*T*S);for(let U=0;U<S;U++){const N=U%3*2/3-1,_=U>2?0:-1,x=[N,_,0,N+2/3,_,0,N+2/3,_+1,0,N,_,0,N+2/3,_+1,0,N,_+1,0];A.set(x,R*T*U),w.set(p,d*T*U);const J=[U,U,U,U,U,U];b.set(J,l*T*U)}const B=new ri;B.setAttribute("position",new Tn(A,R)),B.setAttribute("uv",new Tn(w,d)),B.setAttribute("faceIndex",new Tn(b,l)),i.push(new Ht(B,null)),a>pn&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function la(e,n,t){const i=new $t(e,n,t);return i.texture.mapping=Ci,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dn(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function Sd(e,n,t){return new on({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_d,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Li(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Ed(e,n,t){const i=new Float32Array(xn),a=new ke(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:xn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Li(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function fa(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Li(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function da(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Li(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function Li(){return`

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
	`}class ho extends $t{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Za(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fr(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yt,blending:an});r.uniforms.tEquirect.value=t;const o=new Ht(a,r),c=t.minFilter;return t.minFilter===dn&&(t.minFilter=Ct),new Ns(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function xd(e){let n=new WeakMap,t=new WeakMap,i=null;function a(p,S=!1){return p==null?null:S?o(p):r(p)}function r(p){if(p&&p.isTexture){const S=p.mapping;if(S===Gi||S===Hi)if(n.has(p)){const T=n.get(p).texture;return c(T,p.mapping)}else{const T=p.image;if(T&&T.height>0){const R=new ho(T.height);return R.fromEquirectangularTexture(e,p),n.set(p,R),p.addEventListener("dispose",u),c(R.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const S=p.mapping,T=S===Gi||S===Hi,R=S===ii||S===Vn;if(T||R){let d=t.get(p);const l=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==l)return i===null&&(i=new ca(e)),d=T?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const A=p.image;return T&&A&&A.height>0||R&&A&&f(A)?(i===null&&(i=new ca(e)),d=T?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",g),d.texture):null}}}return p}function c(p,S){return S===Gi?p.mapping=ii:S===Hi&&(p.mapping=Vn),p}function f(p){let S=0;const T=6;for(let R=0;R<T;R++)p[R]!==void 0&&S++;return S===T}function u(p){const S=p.target;S.removeEventListener("dispose",u);const T=n.get(S);T!==void 0&&(n.delete(S),T.dispose())}function g(p){const S=p.target;S.removeEventListener("dispose",g);const T=t.get(S);T!==void 0&&(t.delete(S),T.dispose())}function m(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:m}}function Md(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Oa("WebGLRenderer: "+i+" extension not supported."),a}}}function Td(e,n,t,i){const a={},r=new WeakMap;function o(m){const p=m.target;p.index!==null&&n.remove(p.index);for(const T in p.attributes)n.remove(p.attributes[T]);p.removeEventListener("dispose",o),delete a[p.id];const S=r.get(p);S&&(n.remove(S),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(m,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function f(m){const p=m.attributes;for(const S in p)n.update(p[S],e.ARRAY_BUFFER)}function u(m){const p=[],S=m.index,T=m.attributes.position;let R=0;if(T===void 0)return;if(S!==null){const A=S.array;R=S.version;for(let w=0,b=A.length;w<b;w+=3){const B=A[w+0],U=A[w+1],N=A[w+2];p.push(B,U,U,N,N,B)}}else{const A=T.array;R=T.version;for(let w=0,b=A.length/3-1;w<b;w+=3){const B=w+0,U=w+1,N=w+2;p.push(B,U,U,N,N,B)}}const d=new(T.count>=65535?Fs:Os)(p,1);d.version=R;const l=r.get(m);l&&n.remove(l),r.set(m,d)}function g(m){const p=r.get(m);if(p){const S=m.index;S!==null&&p.version<S.version&&u(m)}else u(m);return r.get(m)}return{get:c,update:f,getWireframeAttribute:g}}function Ad(e,n,t){let i;function a(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function f(p,S){e.drawElements(i,S,r,p*o),t.update(S,i,1)}function u(p,S,T){T!==0&&(e.drawElementsInstanced(i,S,r,p*o,T),t.update(S,i,T))}function g(p,S,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,r,p,0,T);let d=0;for(let l=0;l<T;l++)d+=S[l];t.update(d,i,1)}function m(p,S,T,R){if(T===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<p.length;l++)u(p[l]/o,S[l],R[l]);else{d.multiDrawElementsInstancedWEBGL(i,S,0,r,p,0,R,0,T);let l=0;for(let A=0;A<T;A++)l+=S[A]*R[A];t.update(l,i,1)}}this.setMode=a,this.setIndex=c,this.render=f,this.renderInstances=u,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function Rd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function bd(e,n,t){const i=new WeakMap,a=new Pt;function r(o,c,f){const u=o.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=g!==void 0?g.length:0;let p=i.get(c);if(p===void 0||p.count!==m){let x=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();const S=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,R=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],l=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let w=0;S===!0&&(w=1),T===!0&&(w=2),R===!0&&(w=3);let b=c.attributes.position.count*w,B=1;b>n.maxTextureSize&&(B=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const U=new Float32Array(b*B*4*m),N=new Ya(U,b,B,m);N.type=un,N.needsUpdate=!0;const _=w*4;for(let J=0;J<m;J++){const D=d[J],H=l[J],Y=A[J],q=b*B*4*J;for(let Q=0;Q<D.count;Q++){const W=Q*_;S===!0&&(a.fromBufferAttribute(D,Q),U[q+W+0]=a.x,U[q+W+1]=a.y,U[q+W+2]=a.z,U[q+W+3]=0),T===!0&&(a.fromBufferAttribute(H,Q),U[q+W+4]=a.x,U[q+W+5]=a.y,U[q+W+6]=a.z,U[q+W+7]=0),R===!0&&(a.fromBufferAttribute(Y,Q),U[q+W+8]=a.x,U[q+W+9]=a.y,U[q+W+10]=a.z,U[q+W+11]=Y.itemSize===4?a.w:1)}}p={count:m,texture:N,size:new Rt(b,B)},i.set(c,p),c.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let S=0;for(let R=0;R<u.length;R++)S+=u[R];const T=c.morphTargetsRelative?1:1-S;f.getUniforms().setValue(e,"morphTargetBaseInfluence",T),f.getUniforms().setValue(e,"morphTargetInfluences",u)}f.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function Cd(e,n,t,i,a){let r=new WeakMap;function o(u){const g=a.render.frame,m=u.geometry,p=n.get(u,m);if(r.get(p)!==g&&(n.update(p),r.set(p,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),r.get(u)!==g&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,g))),u.isSkinnedMesh){const S=u.skeleton;r.get(S)!==g&&(S.update(),r.set(S,g))}return p}function c(){r=new WeakMap}function f(u){const g=u.target;g.removeEventListener("dispose",f),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:c}}const Ld={[io]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[to]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[Qa]:"NEUTRAL_TONE_MAPPING",[ja]:"CUSTOM_TONE_MAPPING"};function wd(e,n,t,i,a){const r=new $t(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new $t(n,t,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new ri;c.setAttribute("position",new gr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gr([0,2,0,0,2,0],2));const f=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(c,f),g=new or(-1,1,1,-1,0,1);let m=null,p=null,S=!1,T,R=null,d=[],l=!1;this.setSize=function(A,w){r.setSize(A,w),o.setSize(A,w);for(let b=0;b<d.length;b++){const B=d[b];B.setSize&&B.setSize(A,w)}},this.setEffects=function(A){d=A,l=d.length>0&&d[0].isRenderPass===!0;const w=r.width,b=r.height;for(let B=0;B<d.length;B++){const U=d[B];U.setSize&&U.setSize(w,b)}},this.begin=function(A,w){if(S||A.toneMapping===Gt&&d.length===0)return!1;if(R=w,w!==null){const b=w.width,B=w.height;(r.width!==b||r.height!==B)&&this.setSize(b,B)}return l===!1&&A.setRenderTarget(r),T=A.toneMapping,A.toneMapping=Gt,!0},this.hasRenderPass=function(){return l},this.end=function(A,w){A.toneMapping=T,S=!0;let b=r,B=o;for(let U=0;U<d.length;U++){const N=d[U];if(N.enabled!==!1&&(N.render(A,B,b,w),N.needsSwap!==!1)){const _=b;b=B,B=_}}if(m!==A.outputColorSpace||p!==A.toneMapping){m=A.outputColorSpace,p=A.toneMapping,f.defines={},_t.getTransfer(m)===pt&&(f.defines.SRGB_TRANSFER="");const U=Ld[p];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,A.setRenderTarget(R),A.render(u,g),R=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){r.dispose(),o.dispose(),c.dispose(),f.dispose()}}const mo=new er,nr=new Ti(1,1),_o=new Ya,go=new Gs,vo=new Za,ua=[],pa=[],ha=new Float32Array(16),ma=new Float32Array(9),_a=new Float32Array(4);function kn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=ua[a];if(r===void 0&&(r=new Float32Array(a),ua[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function Et(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function xt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function wi(e,n){let t=pa[n];t===void 0&&(t=new Int32Array(n),pa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Pd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Dd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2fv(this.addr,n),xt(t,n)}}function Id(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Et(t,n))return;e.uniform3fv(this.addr,n),xt(t,n)}}function Ud(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4fv(this.addr,n),xt(t,n)}}function yd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;_a.set(i),e.uniformMatrix2fv(this.addr,!1,_a),xt(t,i)}}function Nd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;ma.set(i),e.uniformMatrix3fv(this.addr,!1,ma),xt(t,i)}}function Fd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Et(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),xt(t,n)}else{if(Et(t,i))return;ha.set(i),e.uniformMatrix4fv(this.addr,!1,ha),xt(t,i)}}function Od(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2iv(this.addr,n),xt(t,n)}}function Gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Et(t,n))return;e.uniform3iv(this.addr,n),xt(t,n)}}function Hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4iv(this.addr,n),xt(t,n)}}function Vd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function kd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Et(t,n))return;e.uniform2uiv(this.addr,n),xt(t,n)}}function Wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Et(t,n))return;e.uniform3uiv(this.addr,n),xt(t,n)}}function zd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Et(t,n))return;e.uniform4uiv(this.addr,n),xt(t,n)}}function Xd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(nr.compareFunction=t.isReversedDepthBuffer()?sr:cr,r=nr):r=mo,t.setTexture2D(n||r,a)}function Kd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||go,a)}function Yd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||vo,a)}function qd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||_o,a)}function $d(e){switch(e){case 5126:return Pd;case 35664:return Dd;case 35665:return Id;case 35666:return Ud;case 35674:return yd;case 35675:return Nd;case 35676:return Fd;case 5124:case 35670:return Od;case 35667:case 35671:return Bd;case 35668:case 35672:return Gd;case 35669:case 35673:return Hd;case 5125:return Vd;case 36294:return kd;case 36295:return Wd;case 36296:return zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Xd;case 35679:case 36299:case 36307:return Kd;case 35680:case 36300:case 36308:case 36293:return Yd;case 36289:case 36303:case 36311:case 36292:return qd}}function Zd(e,n){e.uniform1fv(this.addr,n)}function jd(e,n){const t=kn(n,this.size,2);e.uniform2fv(this.addr,t)}function Qd(e,n){const t=kn(n,this.size,3);e.uniform3fv(this.addr,t)}function Jd(e,n){const t=kn(n,this.size,4);e.uniform4fv(this.addr,t)}function eu(e,n){const t=kn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function tu(e,n){const t=kn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function nu(e,n){const t=kn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function iu(e,n){e.uniform1iv(this.addr,n)}function ru(e,n){e.uniform2iv(this.addr,n)}function au(e,n){e.uniform3iv(this.addr,n)}function ou(e,n){e.uniform4iv(this.addr,n)}function su(e,n){e.uniform1uiv(this.addr,n)}function cu(e,n){e.uniform2uiv(this.addr,n)}function lu(e,n){e.uniform3uiv(this.addr,n)}function fu(e,n){e.uniform4uiv(this.addr,n)}function du(e,n,t){const i=this.cache,a=n.length,r=wi(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=nr:o=mo;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function uu(e,n,t){const i=this.cache,a=n.length,r=wi(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||go,r[o])}function pu(e,n,t){const i=this.cache,a=n.length,r=wi(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||vo,r[o])}function hu(e,n,t){const i=this.cache,a=n.length,r=wi(t,a);Et(i,r)||(e.uniform1iv(this.addr,r),xt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||_o,r[o])}function mu(e){switch(e){case 5126:return Zd;case 35664:return jd;case 35665:return Qd;case 35666:return Jd;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return iu;case 35667:case 35671:return ru;case 35668:case 35672:return au;case 35669:case 35673:return ou;case 5125:return su;case 36294:return cu;case 36295:return lu;case 36296:return fu;case 35678:case 36198:case 36298:case 36306:case 35682:return du;case 35679:case 36299:case 36307:return uu;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return hu}}class _u{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$d(t.type)}}class gu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mu(t.type)}}class vu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const Ki=/(\w+)(\])?(\[|\.)?/g;function ga(e,n){e.seq.push(n),e.map[n.id]=n}function Su(e,n,t){const i=e.name,a=i.length;for(Ki.lastIndex=0;;){const r=Ki.exec(i),o=Ki.lastIndex;let c=r[1];const f=r[2]==="]",u=r[3];if(f&&(c=c|0),u===void 0||u==="["&&o+2===a){ga(t,u===void 0?new _u(c,e,n):new gu(c,e,n));break}else{let m=t.map[c];m===void 0&&(m=new vu(c),ga(t,m)),t=m}}}class Mi{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),f=n.getUniformLocation(t,c.name);Su(c,f,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],f=i[c.id];f.needsUpdate!==!1&&c.setValue(n,f.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function va(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Eu=37297;let xu=0;function Mu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const Sa=new je;function Tu(e){_t._getMatrix(Sa,_t.workingColorSpace,e);const n=`mat3( ${Sa.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(e)){case ro:return[n,"LinearTransferOETF"];case pt:return[n,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ea(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Mu(e.getShaderSource(n),c)}else return r}function Au(e,n){const t=Tu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ru={[io]:"Linear",[no]:"Reinhard",[to]:"Cineon",[eo]:"ACESFilmic",[Ja]:"AgX",[Qa]:"Neutral",[ja]:"Custom"};function bu(e,n){const t=Ru[n];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gi=new ke;function Cu(){_t.getLuminanceCoefficients(gi);const e=gi.x.toFixed(4),n=gi.y.toFixed(4),t=gi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jn).join(`
`)}function wu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Pu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function Jn(e){return e!==""}function xa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ma(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Du=/^[ \t]*#include +<([\w\d./]+)>/gm;function ir(e){return e.replace(Du,Uu)}const Iu=new Map;function Uu(e,n){let t=Ke[n];if(t===void 0){const i=Iu.get(n);if(i!==void 0)t=Ke[i],ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ir(t)}const yu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ta(e){return e.replace(yu,Nu)}function Nu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Aa(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Fu={[Si]:"SHADOWMAP_TYPE_PCF",[Qn]:"SHADOWMAP_TYPE_VSM"};function Ou(e){return Fu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bu={[ii]:"ENVMAP_TYPE_CUBE",[Vn]:"ENVMAP_TYPE_CUBE",[Ci]:"ENVMAP_TYPE_CUBE_UV"};function Gu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Bu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hu={[Vn]:"ENVMAP_MODE_REFRACTION"};function Vu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Hu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ku={[Ws]:"ENVMAP_BLENDING_MULTIPLY",[ks]:"ENVMAP_BLENDING_MIX",[Vs]:"ENVMAP_BLENDING_ADD"};function Wu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ku[e.combine]||"ENVMAP_BLENDING_NONE"}function zu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const f=Ou(t),u=Gu(t),g=Vu(t),m=Wu(t),p=zu(t),S=Lu(t),T=wu(r),R=a.createProgram();let d,l,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Jn).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Jn).join(`
`),l.length>0&&(l+=`
`)):(d=[Aa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),l=[Aa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gt?"#define TONE_MAPPING":"",t.toneMapping!==Gt?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Gt?bu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Au("linearToOutputTexel",t.outputColorSpace),Cu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jn).join(`
`)),o=ir(o),o=xa(o,t),o=Ma(o,t),c=ir(c),c=xa(c,t),c=Ma(c,t),o=Ta(o),c=Ta(c),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,d=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",t.glslVersion===na?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===na?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const w=A+d+o,b=A+l+c,B=va(a,a.VERTEX_SHADER,w),U=va(a,a.FRAGMENT_SHADER,b);a.attachShader(R,B),a.attachShader(R,U),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function N(D){if(e.debug.checkShaderErrors){const H=a.getProgramInfoLog(R)||"",Y=a.getShaderInfoLog(B)||"",q=a.getShaderInfoLog(U)||"",Q=H.trim(),W=Y.trim(),X=q.trim();let re=!0,oe=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(re=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,R,B,U);else{const De=Ea(a,B,"vertex"),Ie=Ea(a,U,"fragment");ht("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Q+`
`+De+`
`+Ie)}else Q!==""?ft("WebGLProgram: Program Info Log:",Q):(W===""||X==="")&&(oe=!1);oe&&(D.diagnostics={runnable:re,programLog:Q,vertexShader:{log:W,prefix:d},fragmentShader:{log:X,prefix:l}})}a.deleteShader(B),a.deleteShader(U),_=new Mi(a,R),x=Pu(a,R)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let x;this.getAttributes=function(){return x===void 0&&N(this),x};let J=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=a.getProgramParameter(R,Eu)),J},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xu++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=U,this}let Ku=0;class Yu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new qu(n),t.set(n,i)),i}}class qu{constructor(n){this.id=Ku++,this.code=n,this.usedTimes=0}}function $u(e,n,t,i,a,r){const o=new Bs,c=new Yu,f=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer;let p=i.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(_){return f.add(_),_===0?"uv":`uv${_}`}function R(_,x,J,D,H){const Y=D.fog,q=H.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=n.get(_.envMap||Q,W),re=X&&X.mapping===Ci?X.image.height:null,oe=S[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&ft("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const De=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=De!==void 0?De.length:0;let _e=0;q.morphAttributes.position!==void 0&&(_e=1),q.morphAttributes.normal!==void 0&&(_e=2),q.morphAttributes.color!==void 0&&(_e=3);let We,ot,dt,Z;if(oe){const Je=Kt[oe];We=Je.vertexShader,ot=Je.fragmentShader}else We=_.vertexShader,ot=_.fragmentShader,c.update(_),dt=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);const se=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Fe=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Oe=!!_.map,gt=!!_.matcap,ze=!!X,Ze=!!_.aoMap,it=!!_.lightMap,Ge=!!_.bumpMap,lt=!!_.normalMap,C=!!_.displacementMap,rt=!!_.emissiveMap,$e=!!_.metalnessMap,Qe=!!_.roughnessMap,Me=_.anisotropy>0,v=_.clearcoat>0,s=_.dispersion>0,I=_.iridescence>0,$=_.sheen>0,ee=_.transmission>0,K=Me&&!!_.anisotropyMap,Te=v&&!!_.clearcoatMap,ce=v&&!!_.clearcoatNormalMap,Le=v&&!!_.clearcoatRoughnessMap,Ue=I&&!!_.iridescenceMap,ne=I&&!!_.iridescenceThicknessMap,ie=$&&!!_.sheenColorMap,Se=$&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,de=!!_.specularColorMap,Be=!!_.specularIntensityMap,P=ee&&!!_.transmissionMap,fe=ee&&!!_.thicknessMap,ae=!!_.gradientMap,Ee=!!_.alphaMap,te=_.alphaTest>0,V=!!_.alphaHash,ge=!!_.extensions;let Ne=Gt;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ne=e.toneMapping);const ct={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:ot,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&H.instanceColor!==null,instancingMorph:Fe&&H.morphTexture!==null,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Nt,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:gt,envMap:ze,envMapMode:ze&&X.mapping,envMapCubeUVHeight:re,aoMap:Ze,lightMap:it,bumpMap:Ge,normalMap:lt,displacementMap:C,emissiveMap:rt,normalMapObjectSpace:lt&&_.normalMapType===ys,normalMapTangentSpace:lt&&_.normalMapType===Us,metalnessMap:$e,roughnessMap:Qe,anisotropy:Me,anisotropyMap:K,clearcoat:v,clearcoatMap:Te,clearcoatNormalMap:ce,clearcoatRoughnessMap:Le,dispersion:s,iridescence:I,iridescenceMap:Ue,iridescenceThicknessMap:ne,sheen:$,sheenColorMap:ie,sheenRoughnessMap:Se,specularMap:Ae,specularColorMap:de,specularIntensityMap:Be,transmission:ee,transmissionMap:P,thicknessMap:fe,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Ei&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:te,alphaHash:V,combine:_.combine,mapUv:Oe&&T(_.map.channel),aoMapUv:Ze&&T(_.aoMap.channel),lightMapUv:it&&T(_.lightMap.channel),bumpMapUv:Ge&&T(_.bumpMap.channel),normalMapUv:lt&&T(_.normalMap.channel),displacementMapUv:C&&T(_.displacementMap.channel),emissiveMapUv:rt&&T(_.emissiveMap.channel),metalnessMapUv:$e&&T(_.metalnessMap.channel),roughnessMapUv:Qe&&T(_.roughnessMap.channel),anisotropyMapUv:K&&T(_.anisotropyMap.channel),clearcoatMapUv:Te&&T(_.clearcoatMap.channel),clearcoatNormalMapUv:ce&&T(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&T(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&T(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(_.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&T(_.sheenColorMap.channel),sheenRoughnessMapUv:Se&&T(_.sheenRoughnessMap.channel),specularMapUv:Ae&&T(_.specularMap.channel),specularColorMapUv:de&&T(_.specularColorMap.channel),specularIntensityMapUv:Be&&T(_.specularIntensityMap.channel),transmissionMapUv:P&&T(_.transmissionMap.channel),thicknessMapUv:fe&&T(_.thicknessMap.channel),alphaMapUv:Ee&&T(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(lt||Me),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Oe||Ee),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||q.attributes.normal===void 0&&lt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:le,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:_e,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&J.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=f.has(1),ct.vertexUv2s=f.has(2),ct.vertexUv3s=f.has(3),f.clear(),ct}function d(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const J in _.defines)x.push(J),x.push(_.defines[J]);return _.isRawShaderMaterial===!1&&(l(x,_),A(x,_),x.push(e.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function l(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function A(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function w(_){const x=S[_.type];let J;if(x){const D=Kt[x];J=Is.clone(D.uniforms)}else J=_.uniforms;return J}function b(_,x){let J=g.get(x);return J!==void 0?++J.usedTimes:(J=new Xu(e,x,_,a),u.push(J),g.set(x,J)),J}function B(_){if(--_.usedTimes===0){const x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),g.delete(_.cacheKey),_.destroy()}}function U(_){c.remove(_)}function N(){c.dispose()}return{getParameters:R,getProgramCacheKey:d,getUniforms:w,acquireProgram:b,releaseProgram:B,releaseShaderCache:U,programs:u,dispose:N}}function Zu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,f){e.get(o)[c]=f}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function ju(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ra(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ba(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p){let S=0;return p.isInstancedMesh&&(S+=2),p.isSkinnedMesh&&(S+=1),S}function c(p,S,T,R,d,l){let A=e[n];return A===void 0?(A={id:p.id,object:p,geometry:S,material:T,materialVariant:o(p),groupOrder:R,renderOrder:p.renderOrder,z:d,group:l},e[n]=A):(A.id=p.id,A.object=p,A.geometry=S,A.material=T,A.materialVariant=o(p),A.groupOrder=R,A.renderOrder=p.renderOrder,A.z=d,A.group=l),n++,A}function f(p,S,T,R,d,l){const A=c(p,S,T,R,d,l);T.transmission>0?i.push(A):T.transparent===!0?a.push(A):t.push(A)}function u(p,S,T,R,d,l){const A=c(p,S,T,R,d,l);T.transmission>0?i.unshift(A):T.transparent===!0?a.unshift(A):t.unshift(A)}function g(p,S){t.length>1&&t.sort(p||ju),i.length>1&&i.sort(S||Ra),a.length>1&&a.sort(S||Ra)}function m(){for(let p=n,S=e.length;p<S;p++){const T=e[p];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:f,unshift:u,finish:m,sort:g}}function Qu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new ba,e.set(i,[o])):a>=r.length?(o=new ba,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ju(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new ke,color:new nt};break;case"SpotLight":t={position:new ke,direction:new ke,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function ep(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let tp=0;function np(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ip(e){const n=new Ju,t=ep(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new ke);const a=new ke,r=new Zt,o=new Zt;function c(u){let g=0,m=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let S=0,T=0,R=0,d=0,l=0,A=0,w=0,b=0,B=0,U=0,N=0;u.sort(np);for(let x=0,J=u.length;x<J;x++){const D=u[x],H=D.color,Y=D.intensity,q=D.distance;let Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ni?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)g+=H.r*Y,m+=H.g*Y,p+=H.b*Y;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],Y);N++}else if(D.isDirectionalLight){const W=n.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,re=t.get(D);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,i.directionalShadow[S]=re,i.directionalShadowMap[S]=Q,i.directionalShadowMatrix[S]=D.shadow.matrix,A++}i.directional[S]=W,S++}else if(D.isSpotLight){const W=n.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(H).multiplyScalar(Y),W.distance=q,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[R]=W;const X=D.shadow;if(D.map&&(i.spotLightMap[B]=D.map,B++,X.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[R]=X.matrix,D.castShadow){const re=t.get(D);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,i.spotShadow[R]=re,i.spotShadowMap[R]=Q,b++}R++}else if(D.isRectAreaLight){const W=n.get(D);W.color.copy(H).multiplyScalar(Y),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[d]=W,d++}else if(D.isPointLight){const W=n.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const X=D.shadow,re=t.get(D);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,re.shadowCameraNear=X.camera.near,re.shadowCameraFar=X.camera.far,i.pointShadow[T]=re,i.pointShadowMap[T]=Q,i.pointShadowMatrix[T]=D.shadow.matrix,w++}i.point[T]=W,T++}else if(D.isHemisphereLight){const W=n.get(D);W.skyColor.copy(D.color).multiplyScalar(Y),W.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[l]=W,l++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=p;const _=i.hash;(_.directionalLength!==S||_.pointLength!==T||_.spotLength!==R||_.rectAreaLength!==d||_.hemiLength!==l||_.numDirectionalShadows!==A||_.numPointShadows!==w||_.numSpotShadows!==b||_.numSpotMaps!==B||_.numLightProbes!==N)&&(i.directional.length=S,i.spot.length=R,i.rectArea.length=d,i.point.length=T,i.hemi.length=l,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=b+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=N,_.directionalLength=S,_.pointLength=T,_.spotLength=R,_.rectAreaLength=d,_.hemiLength=l,_.numDirectionalShadows=A,_.numPointShadows=w,_.numSpotShadows=b,_.numSpotMaps=B,_.numLightProbes=N,i.version=tp++)}function f(u,g){let m=0,p=0,S=0,T=0,R=0;const d=g.matrixWorldInverse;for(let l=0,A=u.length;l<A;l++){const w=u[l];if(w.isDirectionalLight){const b=i.directional[m];b.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(d),m++}else if(w.isSpotLight){const b=i.spot[S];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(d),S++}else if(w.isRectAreaLight){const b=i.rectArea[T];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),T++}else if(w.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){const b=i.hemi[R];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(d),R++}}}return{setup:c,setupView:f,state:i}}function Ca(e){const n=new ip(e),t=[],i=[];function a(g){u.camera=g,t.length=0,i.length=0}function r(g){t.push(g)}function o(g){i.push(g)}function c(){n.setup(t)}function f(g){n.setupView(t,g)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o}}function rp(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new Ca(e),n.set(a,[c])):r>=o.length?(c=new Ca(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const ap=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,op=`uniform sampler2D shadow_pass;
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
}`,sp=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],cp=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],La=new Zt,$n=new ke,Yi=new ke;function lp(e,n,t){let i=new Fa;const a=new Rt,r=new Rt,o=new Pt,c=new ds,f=new us,u={},g=t.maxTextureSize,m={[Gn]:yt,[yt]:Gn,[qt]:qt},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:ap,fragmentShader:op}),S=p.clone();S.defines.HORIZONTAL_PASS=1;const T=new ri;T.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ht(T,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Si;let l=this.type;this.render=function(U,N,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||U.length===0)return;this.type===ps&&(ft("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Si);const x=e.getRenderTarget(),J=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),H=e.state;H.setBlending(an),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=l!==this.type;Y&&N.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Q=>Q.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Q=U.length;q<Q;q++){const W=U[q],X=W.shadow;if(X===void 0){ft("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);const re=X.getFrameExtents();a.multiply(re),r.copy(X.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(r.x=Math.floor(g/re.x),a.x=r.x*re.x,X.mapSize.x=r.x),a.y>g&&(r.y=Math.floor(g/re.y),a.y=r.y*re.y,X.mapSize.y=r.y));const oe=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=oe,X.map===null||Y===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Qn){if(W.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new $t(a.x,a.y,{format:ni,type:hn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new Ti(a.x,a.y,un),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=Hn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn}else W.isPointLight?(X.map=new ho(a.x),X.map.depthTexture=new hs(a.x,Rn)):(X.map=new $t(a.x,a.y),X.map.depthTexture=new Ti(a.x,a.y,Rn)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=Hn,this.type===Si?(X.map.depthTexture.compareFunction=oe?sr:cr,X.map.depthTexture.minFilter=Ct,X.map.depthTexture.magFilter=Ct):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn);X.camera.updateProjectionMatrix()}const De=X.map.isWebGLCubeRenderTarget?6:1;for(let Ie=0;Ie<De;Ie++){if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Ie),e.clear();else{Ie===0&&(e.setRenderTarget(X.map),e.clear());const _e=X.getViewport(Ie);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),H.viewport(o)}if(W.isPointLight){const _e=X.camera,We=X.matrix,ot=W.distance||_e.far;ot!==_e.far&&(_e.far=ot,_e.updateProjectionMatrix()),$n.setFromMatrixPosition(W.matrixWorld),_e.position.copy($n),Yi.copy(_e.position),Yi.add(sp[Ie]),_e.up.copy(cp[Ie]),_e.lookAt(Yi),_e.updateMatrixWorld(),We.makeTranslation(-$n.x,-$n.y,-$n.z),La.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),X._frustum.setFromProjectionMatrix(La,_e.coordinateSystem,_e.reversedDepth)}else X.updateMatrices(W);i=X.getFrustum(),b(N,_,X.camera,W,this.type)}X.isPointLightShadow!==!0&&this.type===Qn&&A(X,_),X.needsUpdate=!1}l=this.type,d.needsUpdate=!1,e.setRenderTarget(x,J,D)};function A(U,N){const _=n.update(R);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new $t(a.x,a.y,{format:ni,type:hn})),p.uniforms.shadow_pass.value=U.map.depthTexture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(N,null,_,p,R,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(N,null,_,S,R,null)}function w(U,N,_,x){let J=null;const D=_.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(D!==void 0)J=D;else if(J=_.isPointLight===!0?f:c,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const H=J.uuid,Y=N.uuid;let q=u[H];q===void 0&&(q={},u[H]=q);let Q=q[Y];Q===void 0&&(Q=J.clone(),q[Y]=Q,N.addEventListener("dispose",B)),J=Q}if(J.visible=N.visible,J.wireframe=N.wireframe,x===Qn?J.side=N.shadowSide!==null?N.shadowSide:N.side:J.side=N.shadowSide!==null?N.shadowSide:m[N.side],J.alphaMap=N.alphaMap,J.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,J.map=N.map,J.clipShadows=N.clipShadows,J.clippingPlanes=N.clippingPlanes,J.clipIntersection=N.clipIntersection,J.displacementMap=N.displacementMap,J.displacementScale=N.displacementScale,J.displacementBias=N.displacementBias,J.wireframeLinewidth=N.wireframeLinewidth,J.linewidth=N.linewidth,_.isPointLight===!0&&J.isMeshDistanceMaterial===!0){const H=e.properties.get(J);H.light=_}return J}function b(U,N,_,x,J){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&J===Qn)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,U.matrixWorld);const Y=n.update(U),q=U.material;if(Array.isArray(q)){const Q=Y.groups;for(let W=0,X=Q.length;W<X;W++){const re=Q[W],oe=q[re.materialIndex];if(oe&&oe.visible){const De=w(U,oe,x,J);U.onBeforeShadow(e,U,N,_,Y,De,re),e.renderBufferDirect(_,null,Y,De,U,re),U.onAfterShadow(e,U,N,_,Y,De,re)}}}else if(q.visible){const Q=w(U,q,x,J);U.onBeforeShadow(e,U,N,_,Y,Q,null),e.renderBufferDirect(_,null,Y,Q,U,null),U.onAfterShadow(e,U,N,_,Y,Q,null)}}const H=U.children;for(let Y=0,q=H.length;Y<q;Y++)b(H[Y],N,_,x,J)}function B(U){U.target.removeEventListener("dispose",B);for(const _ in u){const x=u[_],J=U.target.uuid;J in x&&(x[J].dispose(),delete x[J])}}}function fp(e,n){function t(){let P=!1;const fe=new Pt;let ae=null;const Ee=new Pt(0,0,0,0);return{setMask:function(te){ae!==te&&!P&&(e.colorMask(te,te,te,te),ae=te)},setLocked:function(te){P=te},setClear:function(te,V,ge,Ne,ct){ct===!0&&(te*=Ne,V*=Ne,ge*=Ne),fe.set(te,V,ge,Ne),Ee.equals(fe)===!1&&(e.clearColor(te,V,ge,Ne),Ee.copy(fe))},reset:function(){P=!1,ae=null,Ee.set(-1,0,0,0)}}}function i(){let P=!1,fe=!1,ae=null,Ee=null,te=null;return{setReversed:function(V){if(fe!==V){const ge=n.get("EXT_clip_control");V?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),fe=V;const Ne=te;te=null,this.setClear(Ne)}},getReversed:function(){return fe},setTest:function(V){V?se(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(V){ae!==V&&!P&&(e.depthMask(V),ae=V)},setFunc:function(V){if(fe&&(V=zs[V]),Ee!==V){switch(V){case Ls:e.depthFunc(e.NEVER);break;case Cs:e.depthFunc(e.ALWAYS);break;case bs:e.depthFunc(e.LESS);break;case vr:e.depthFunc(e.LEQUAL);break;case Rs:e.depthFunc(e.EQUAL);break;case As:e.depthFunc(e.GEQUAL);break;case Ts:e.depthFunc(e.GREATER);break;case Ms:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ee=V}},setLocked:function(V){P=V},setClear:function(V){te!==V&&(te=V,fe&&(V=1-V),e.clearDepth(V))},reset:function(){P=!1,ae=null,Ee=null,te=null,fe=!1}}}function a(){let P=!1,fe=null,ae=null,Ee=null,te=null,V=null,ge=null,Ne=null,ct=null;return{setTest:function(Je){P||(Je?se(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(Je){fe!==Je&&!P&&(e.stencilMask(Je),fe=Je)},setFunc:function(Je,Ot,Bt){(ae!==Je||Ee!==Ot||te!==Bt)&&(e.stencilFunc(Je,Ot,Bt),ae=Je,Ee=Ot,te=Bt)},setOp:function(Je,Ot,Bt){(V!==Je||ge!==Ot||Ne!==Bt)&&(e.stencilOp(Je,Ot,Bt),V=Je,ge=Ot,Ne=Bt)},setLocked:function(Je){P=Je},setClear:function(Je){ct!==Je&&(e.clearStencil(Je),ct=Je)},reset:function(){P=!1,fe=null,ae=null,Ee=null,te=null,V=null,ge=null,Ne=null,ct=null}}}const r=new t,o=new i,c=new a,f=new WeakMap,u=new WeakMap;let g={},m={},p=new WeakMap,S=[],T=null,R=!1,d=null,l=null,A=null,w=null,b=null,B=null,U=null,N=new nt(0,0,0),_=0,x=!1,J=null,D=null,H=null,Y=null,q=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,X=0;const re=e.getParameter(e.VERSION);re.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(re)[1]),W=X>=1):re.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),W=X>=2);let oe=null,De={};const Ie=e.getParameter(e.SCISSOR_BOX),_e=e.getParameter(e.VIEWPORT),We=new Pt().fromArray(Ie),ot=new Pt().fromArray(_e);function dt(P,fe,ae,Ee){const te=new Uint8Array(4),V=e.createTexture();e.bindTexture(P,V),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<ae;ge++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,Ee,0,e.RGBA,e.UNSIGNED_BYTE,te):e.texImage2D(fe+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,te);return V}const Z={};Z[e.TEXTURE_2D]=dt(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=dt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=dt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=dt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),se(e.DEPTH_TEST),o.setFunc(vr),Ge(!1),lt(jr),se(e.CULL_FACE),Ze(an);function se(P){g[P]!==!0&&(e.enable(P),g[P]=!0)}function le(P){g[P]!==!1&&(e.disable(P),g[P]=!1)}function Fe(P,fe){return m[P]!==fe?(e.bindFramebuffer(P,fe),m[P]=fe,P===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=fe),P===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function ye(P,fe){let ae=S,Ee=!1;if(P){ae=p.get(fe),ae===void 0&&(ae=[],p.set(fe,ae));const te=P.textures;if(ae.length!==te.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let V=0,ge=te.length;V<ge;V++)ae[V]=e.COLOR_ATTACHMENT0+V;ae.length=te.length,Ee=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,Ee=!0);Ee&&e.drawBuffers(ae)}function Oe(P){return T!==P?(e.useProgram(P),T=P,!0):!1}const gt={[Yn]:e.FUNC_ADD,[ko]:e.FUNC_SUBTRACT,[Vo]:e.FUNC_REVERSE_SUBTRACT};gt[Xs]=e.MIN,gt[Ks]=e.MAX;const ze={[is]:e.ZERO,[ns]:e.ONE,[ts]:e.SRC_COLOR,[es]:e.SRC_ALPHA,[Jo]:e.SRC_ALPHA_SATURATE,[Qo]:e.DST_COLOR,[jo]:e.DST_ALPHA,[Zo]:e.ONE_MINUS_SRC_COLOR,[$o]:e.ONE_MINUS_SRC_ALPHA,[qo]:e.ONE_MINUS_DST_COLOR,[Yo]:e.ONE_MINUS_DST_ALPHA,[Ko]:e.CONSTANT_COLOR,[Xo]:e.ONE_MINUS_CONSTANT_COLOR,[zo]:e.CONSTANT_ALPHA,[Wo]:e.ONE_MINUS_CONSTANT_ALPHA};function Ze(P,fe,ae,Ee,te,V,ge,Ne,ct,Je){if(P===an){R===!0&&(le(e.BLEND),R=!1);return}if(R===!1&&(se(e.BLEND),R=!0),P!==Ds){if(P!==d||Je!==x){if((l!==Yn||b!==Yn)&&(e.blendEquation(e.FUNC_ADD),l=Yn,b=Yn),Je)switch(P){case Ei:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ea:e.blendFunc(e.ONE,e.ONE);break;case Jr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Ei:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ea:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Jr:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qr:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",P);break}A=null,w=null,B=null,U=null,N.set(0,0,0),_=0,d=P,x=Je}return}te=te||fe,V=V||ae,ge=ge||Ee,(fe!==l||te!==b)&&(e.blendEquationSeparate(gt[fe],gt[te]),l=fe,b=te),(ae!==A||Ee!==w||V!==B||ge!==U)&&(e.blendFuncSeparate(ze[ae],ze[Ee],ze[V],ze[ge]),A=ae,w=Ee,B=V,U=ge),(Ne.equals(N)===!1||ct!==_)&&(e.blendColor(Ne.r,Ne.g,Ne.b,ct),N.copy(Ne),_=ct),d=P,x=!1}function it(P,fe){P.side===qt?le(e.CULL_FACE):se(e.CULL_FACE);let ae=P.side===yt;fe&&(ae=!ae),Ge(ae),P.blending===Ei&&P.transparent===!1?Ze(an):Ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);const Ee=P.stencilWrite;c.setTest(Ee),Ee&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(P){J!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),J=P)}function lt(P){P!==ws?(se(e.CULL_FACE),P!==D&&(P===jr?e.cullFace(e.BACK):P===Ps?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),D=P}function C(P){P!==H&&(W&&e.lineWidth(P),H=P)}function rt(P,fe,ae){P?(se(e.POLYGON_OFFSET_FILL),(Y!==fe||q!==ae)&&(Y=fe,q=ae,o.getReversed()&&(fe=-fe),e.polygonOffset(fe,ae))):le(e.POLYGON_OFFSET_FILL)}function $e(P){P?se(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Qe(P){P===void 0&&(P=e.TEXTURE0+Q-1),oe!==P&&(e.activeTexture(P),oe=P)}function Me(P,fe,ae){ae===void 0&&(oe===null?ae=e.TEXTURE0+Q-1:ae=oe);let Ee=De[ae];Ee===void 0&&(Ee={type:void 0,texture:void 0},De[ae]=Ee),(Ee.type!==P||Ee.texture!==fe)&&(oe!==ae&&(e.activeTexture(ae),oe=ae),e.bindTexture(P,fe||Z[P]),Ee.type=P,Ee.texture=fe)}function v(){const P=De[oe];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function $(){try{e.texSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ee(){try{e.texSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function ce(){try{e.texStorage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function Le(){try{e.texStorage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Ue(){try{e.texImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ne(){try{e.texImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function ie(P){We.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),We.copy(P))}function Se(P){ot.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function Ae(P,fe){let ae=u.get(fe);ae===void 0&&(ae=new WeakMap,u.set(fe,ae));let Ee=ae.get(P);Ee===void 0&&(Ee=e.getUniformBlockIndex(fe,P.name),ae.set(P,Ee))}function de(P,fe){const Ee=u.get(fe).get(P);f.get(fe)!==Ee&&(e.uniformBlockBinding(fe,Ee,P.__bindingPointIndex),f.set(fe,Ee))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),g={},oe=null,De={},m={},p=new WeakMap,S=[],T=null,R=!1,d=null,l=null,A=null,w=null,b=null,B=null,U=null,N=new nt(0,0,0),_=0,x=!1,J=null,D=null,H=null,Y=null,q=null,We.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:se,disable:le,bindFramebuffer:Fe,drawBuffers:ye,useProgram:Oe,setBlending:Ze,setMaterial:it,setFlipSided:Ge,setCullFace:lt,setLineWidth:C,setPolygonOffset:rt,setScissorTest:$e,activeTexture:Qe,bindTexture:Me,unbindTexture:v,compressedTexImage2D:s,compressedTexImage3D:I,texImage2D:Ue,texImage3D:ne,updateUBOMapping:Ae,uniformBlockBinding:de,texStorage2D:ce,texStorage3D:Le,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:K,compressedTexSubImage3D:Te,scissor:ie,viewport:Se,reset:Be}}function dp(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Rt,g=new WeakMap;let m;const p=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(v,s){return S?new OffscreenCanvas(v,s):Hs("canvas")}function R(v,s,I){let $=1;const ee=Me(v);if((ee.width>I||ee.height>I)&&($=I/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const K=Math.floor($*ee.width),Te=Math.floor($*ee.height);m===void 0&&(m=T(K,Te));const ce=s?T(K,Te):m;return ce.width=K,ce.height=Te,ce.getContext("2d").drawImage(v,0,0,K,Te),ft("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Te+")."),ce}else return"data"in v&&ft("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),v;return v}function d(v){return v.generateMipmaps}function l(v){e.generateMipmap(v)}function A(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(v,s,I,$,ee=!1){if(v!==null){if(e[v]!==void 0)return e[v];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let K=s;if(s===e.RED&&(I===e.FLOAT&&(K=e.R32F),I===e.HALF_FLOAT&&(K=e.R16F),I===e.UNSIGNED_BYTE&&(K=e.R8)),s===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(K=e.R8UI),I===e.UNSIGNED_SHORT&&(K=e.R16UI),I===e.UNSIGNED_INT&&(K=e.R32UI),I===e.BYTE&&(K=e.R8I),I===e.SHORT&&(K=e.R16I),I===e.INT&&(K=e.R32I)),s===e.RG&&(I===e.FLOAT&&(K=e.RG32F),I===e.HALF_FLOAT&&(K=e.RG16F),I===e.UNSIGNED_BYTE&&(K=e.RG8)),s===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(K=e.RG8UI),I===e.UNSIGNED_SHORT&&(K=e.RG16UI),I===e.UNSIGNED_INT&&(K=e.RG32UI),I===e.BYTE&&(K=e.RG8I),I===e.SHORT&&(K=e.RG16I),I===e.INT&&(K=e.RG32I)),s===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(K=e.RGB8UI),I===e.UNSIGNED_SHORT&&(K=e.RGB16UI),I===e.UNSIGNED_INT&&(K=e.RGB32UI),I===e.BYTE&&(K=e.RGB8I),I===e.SHORT&&(K=e.RGB16I),I===e.INT&&(K=e.RGB32I)),s===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),I===e.UNSIGNED_INT&&(K=e.RGBA32UI),I===e.BYTE&&(K=e.RGBA8I),I===e.SHORT&&(K=e.RGBA16I),I===e.INT&&(K=e.RGBA32I)),s===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),s===e.RGBA){const Te=ee?ro:_t.getTransfer($);I===e.FLOAT&&(K=e.RGBA32F),I===e.HALF_FLOAT&&(K=e.RGBA16F),I===e.UNSIGNED_BYTE&&(K=Te===pt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&n.get("EXT_color_buffer_float"),K}function b(v,s){let I;return v?s===null||s===Rn||s===ti?I=e.DEPTH24_STENCIL8:s===un?I=e.DEPTH32F_STENCIL8:s===bi&&(I=e.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Rn||s===ti?I=e.DEPTH_COMPONENT24:s===un?I=e.DEPTH_COMPONENT32F:s===bi&&(I=e.DEPTH_COMPONENT16),I}function B(v,s){return d(v)===!0||v.isFramebufferTexture&&v.minFilter!==rn&&v.minFilter!==Ct?Math.log2(Math.max(s.width,s.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?s.mipmaps.length:1}function U(v){const s=v.target;s.removeEventListener("dispose",U),_(s),s.isVideoTexture&&g.delete(s)}function N(v){const s=v.target;s.removeEventListener("dispose",N),J(s)}function _(v){const s=i.get(v);if(s.__webglInit===void 0)return;const I=v.source,$=p.get(I);if($){const ee=$[s.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&x(v),Object.keys($).length===0&&p.delete(I)}i.remove(v)}function x(v){const s=i.get(v);e.deleteTexture(s.__webglTexture);const I=v.source,$=p.get(I);delete $[s.__cacheKey],o.memory.textures--}function J(v){const s=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(s.__webglFramebuffer[$]))for(let ee=0;ee<s.__webglFramebuffer[$].length;ee++)e.deleteFramebuffer(s.__webglFramebuffer[$][ee]);else e.deleteFramebuffer(s.__webglFramebuffer[$]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[$])}else{if(Array.isArray(s.__webglFramebuffer))for(let $=0;$<s.__webglFramebuffer.length;$++)e.deleteFramebuffer(s.__webglFramebuffer[$]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let $=0;$<s.__webglColorRenderbuffer.length;$++)s.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[$]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const I=v.textures;for(let $=0,ee=I.length;$<ee;$++){const K=i.get(I[$]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(I[$])}i.remove(v)}let D=0;function H(){D=0}function Y(){const v=D;return v>=a.maxTextures&&ft("WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+a.maxTextures),D+=1,v}function q(v){const s=[];return s.push(v.wrapS),s.push(v.wrapT),s.push(v.wrapR||0),s.push(v.magFilter),s.push(v.minFilter),s.push(v.anisotropy),s.push(v.internalFormat),s.push(v.format),s.push(v.type),s.push(v.generateMipmaps),s.push(v.premultiplyAlpha),s.push(v.flipY),s.push(v.unpackAlignment),s.push(v.colorSpace),s.join()}function Q(v,s){const I=i.get(v);if(v.isVideoTexture&&$e(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&I.__version!==v.version){const $=v.image;if($===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(I,v,s);return}}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+s)}function W(v,s){const I=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){Z(I,v,s);return}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+s)}function X(v,s){const I=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){Z(I,v,s);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+s)}function re(v,s){const I=i.get(v);if(v.isCubeDepthTexture!==!0&&v.version>0&&I.__version!==v.version){se(I,v,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+s)}const oe={[Ri]:e.REPEAT,[Ai]:e.CLAMP_TO_EDGE,[Ba]:e.MIRRORED_REPEAT},De={[rn]:e.NEAREST,[Ga]:e.NEAREST_MIPMAP_NEAREST,[jn]:e.NEAREST_MIPMAP_LINEAR,[Ct]:e.LINEAR,[vi]:e.LINEAR_MIPMAP_NEAREST,[dn]:e.LINEAR_MIPMAP_LINEAR},Ie={[ls]:e.NEVER,[cs]:e.ALWAYS,[ss]:e.LESS,[cr]:e.LEQUAL,[os]:e.EQUAL,[sr]:e.GEQUAL,[as]:e.GREATER,[rs]:e.NOTEQUAL};function _e(v,s){if(s.type===un&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Ct||s.magFilter===vi||s.magFilter===jn||s.magFilter===dn||s.minFilter===Ct||s.minFilter===vi||s.minFilter===jn||s.minFilter===dn)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(v,e.TEXTURE_WRAP_S,oe[s.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,oe[s.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,oe[s.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,De[s.magFilter]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,De[s.minFilter]),s.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,Ie[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===rn||s.minFilter!==jn&&s.minFilter!==dn||s.type===un&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(v,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function We(v,s){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,s.addEventListener("dispose",U));const $=s.source;let ee=p.get($);ee===void 0&&(ee={},p.set($,ee));const K=q(s);if(K!==v.__cacheKey){ee[K]===void 0&&(ee[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),ee[K].usedTimes++;const Te=ee[v.__cacheKey];Te!==void 0&&(ee[v.__cacheKey].usedTimes--,Te.usedTimes===0&&x(s)),v.__cacheKey=K,v.__webglTexture=ee[K].texture}return I}function ot(v,s,I){return Math.floor(Math.floor(v/I)/s)}function dt(v,s,I,$){const K=v.updateRanges;if(K.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,I,$,s.data);else{K.sort((ne,ie)=>ne.start-ie.start);let Te=0;for(let ne=1;ne<K.length;ne++){const ie=K[Te],Se=K[ne],Ae=ie.start+ie.count,de=ot(Se.start,s.width,4),Be=ot(ie.start,s.width,4);Se.start<=Ae+1&&de===Be&&ot(Se.start+Se.count-1,s.width,4)===de?ie.count=Math.max(ie.count,Se.start+Se.count-ie.start):(++Te,K[Te]=Se)}K.length=Te+1;const ce=e.getParameter(e.UNPACK_ROW_LENGTH),Le=e.getParameter(e.UNPACK_SKIP_PIXELS),Ue=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ne=0,ie=K.length;ne<ie;ne++){const Se=K[ne],Ae=Math.floor(Se.start/4),de=Math.ceil(Se.count/4),Be=Ae%s.width,P=Math.floor(Ae/s.width),fe=de,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Be),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),t.texSubImage2D(e.TEXTURE_2D,0,Be,P,fe,ae,I,$,s.data)}v.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ue)}}function Z(v,s,I){let $=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&($=e.TEXTURE_3D);const ee=We(v,s),K=s.source;t.bindTexture($,v.__webglTexture,e.TEXTURE0+I);const Te=i.get(K);if(K.version!==Te.__version||ee===!0){t.activeTexture(e.TEXTURE0+I);const ce=_t.getPrimaries(_t.workingColorSpace),Le=s.colorSpace===yn?null:_t.getPrimaries(s.colorSpace),Ue=s.colorSpace===yn||ce===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ne=R(s.image,!1,a.maxTextureSize);ne=Qe(s,ne);const ie=r.convert(s.format,s.colorSpace),Se=r.convert(s.type);let Ae=w(s.internalFormat,ie,Se,s.colorSpace,s.isVideoTexture);_e($,s);let de;const Be=s.mipmaps,P=s.isVideoTexture!==!0,fe=Te.__version===void 0||ee===!0,ae=K.dataReady,Ee=B(s,ne);if(s.isDepthTexture)Ae=b(s.format===Nn,s.type),fe&&(P?t.texStorage2D(e.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ie,Se,null));else if(s.isDataTexture)if(Be.length>0){P&&fe&&t.texStorage2D(e.TEXTURE_2D,Ee,Ae,Be[0].width,Be[0].height);for(let te=0,V=Be.length;te<V;te++)de=Be[te],P?ae&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,de.width,de.height,ie,Se,de.data):t.texImage2D(e.TEXTURE_2D,te,Ae,de.width,de.height,0,ie,Se,de.data);s.generateMipmaps=!1}else P?(fe&&t.texStorage2D(e.TEXTURE_2D,Ee,Ae,ne.width,ne.height),ae&&dt(s,ne,ie,Se)):t.texImage2D(e.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ie,Se,ne.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){P&&fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Ae,Be[0].width,Be[0].height,ne.depth);for(let te=0,V=Be.length;te<V;te++)if(de=Be[te],s.format!==nn)if(ie!==null)if(P){if(ae)if(s.layerUpdates.size>0){const ge=ta(de.width,de.height,s.format,s.type);for(const Ne of s.layerUpdates){const ct=de.data.subarray(Ne*ge/de.data.BYTES_PER_ELEMENT,(Ne+1)*ge/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,Ne,de.width,de.height,1,ie,ct)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ne.depth,ie,de.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,Ae,de.width,de.height,ne.depth,0,de.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,ne.depth,ie,Se,de.data):t.texImage3D(e.TEXTURE_2D_ARRAY,te,Ae,de.width,de.height,ne.depth,0,ie,Se,de.data)}else{P&&fe&&t.texStorage2D(e.TEXTURE_2D,Ee,Ae,Be[0].width,Be[0].height);for(let te=0,V=Be.length;te<V;te++)de=Be[te],s.format!==nn?ie!==null?P?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,de.width,de.height,ie,de.data):t.compressedTexImage2D(e.TEXTURE_2D,te,Ae,de.width,de.height,0,de.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ae&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,de.width,de.height,ie,Se,de.data):t.texImage2D(e.TEXTURE_2D,te,Ae,de.width,de.height,0,ie,Se,de.data)}else if(s.isDataArrayTexture)if(P){if(fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Ae,ne.width,ne.height,ne.depth),ae)if(s.layerUpdates.size>0){const te=ta(ne.width,ne.height,s.format,s.type);for(const V of s.layerUpdates){const ge=ne.data.subarray(V*te/ne.data.BYTES_PER_ELEMENT,(V+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,V,ne.width,ne.height,1,ie,Se,ge)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ie,Se,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,ie,Se,ne.data);else if(s.isData3DTexture)P?(fe&&t.texStorage3D(e.TEXTURE_3D,Ee,Ae,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ie,Se,ne.data)):t.texImage3D(e.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,ie,Se,ne.data);else if(s.isFramebufferTexture){if(fe)if(P)t.texStorage2D(e.TEXTURE_2D,Ee,Ae,ne.width,ne.height);else{let te=ne.width,V=ne.height;for(let ge=0;ge<Ee;ge++)t.texImage2D(e.TEXTURE_2D,ge,Ae,te,V,0,ie,Se,null),te>>=1,V>>=1}}else if(Be.length>0){if(P&&fe){const te=Me(Be[0]);t.texStorage2D(e.TEXTURE_2D,Ee,Ae,te.width,te.height)}for(let te=0,V=Be.length;te<V;te++)de=Be[te],P?ae&&t.texSubImage2D(e.TEXTURE_2D,te,0,0,ie,Se,de):t.texImage2D(e.TEXTURE_2D,te,Ae,ie,Se,de);s.generateMipmaps=!1}else if(P){if(fe){const te=Me(ne);t.texStorage2D(e.TEXTURE_2D,Ee,Ae,te.width,te.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,Se,ne)}else t.texImage2D(e.TEXTURE_2D,0,Ae,ie,Se,ne);d(s)&&l($),Te.__version=K.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function se(v,s,I){if(s.image.length!==6)return;const $=We(v,s),ee=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,v.__webglTexture,e.TEXTURE0+I);const K=i.get(ee);if(ee.version!==K.__version||$===!0){t.activeTexture(e.TEXTURE0+I);const Te=_t.getPrimaries(_t.workingColorSpace),ce=s.colorSpace===yn?null:_t.getPrimaries(s.colorSpace),Le=s.colorSpace===yn||Te===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ue=s.isCompressedTexture||s.image[0].isCompressedTexture,ne=s.image[0]&&s.image[0].isDataTexture,ie=[];for(let V=0;V<6;V++)!Ue&&!ne?ie[V]=R(s.image[V],!0,a.maxCubemapSize):ie[V]=ne?s.image[V].image:s.image[V],ie[V]=Qe(s,ie[V]);const Se=ie[0],Ae=r.convert(s.format,s.colorSpace),de=r.convert(s.type),Be=w(s.internalFormat,Ae,de,s.colorSpace),P=s.isVideoTexture!==!0,fe=K.__version===void 0||$===!0,ae=ee.dataReady;let Ee=B(s,Se);_e(e.TEXTURE_CUBE_MAP,s);let te;if(Ue){P&&fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,Be,Se.width,Se.height);for(let V=0;V<6;V++){te=ie[V].mipmaps;for(let ge=0;ge<te.length;ge++){const Ne=te[ge];s.format!==nn?Ae!==null?P?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge,0,0,Ne.width,Ne.height,Ae,Ne.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge,Be,Ne.width,Ne.height,0,Ne.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge,0,0,Ne.width,Ne.height,Ae,de,Ne.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge,Be,Ne.width,Ne.height,0,Ae,de,Ne.data)}}}else{if(te=s.mipmaps,P&&fe){te.length>0&&Ee++;const V=Me(ie[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,Be,V.width,V.height)}for(let V=0;V<6;V++)if(ne){P?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,ie[V].width,ie[V].height,Ae,de,ie[V].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Be,ie[V].width,ie[V].height,0,Ae,de,ie[V].data);for(let ge=0;ge<te.length;ge++){const ct=te[ge].image[V].image;P?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge+1,0,0,ct.width,ct.height,Ae,de,ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge+1,Be,ct.width,ct.height,0,Ae,de,ct.data)}}else{P?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Ae,de,ie[V]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,Be,Ae,de,ie[V]);for(let ge=0;ge<te.length;ge++){const Ne=te[ge];P?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge+1,0,0,Ae,de,Ne.image[V]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge+1,Be,Ae,de,Ne.image[V])}}}d(s)&&l(e.TEXTURE_CUBE_MAP),K.__version=ee.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function le(v,s,I,$,ee,K){const Te=r.convert(I.format,I.colorSpace),ce=r.convert(I.type),Le=w(I.internalFormat,Te,ce,I.colorSpace),Ue=i.get(s),ne=i.get(I);if(ne.__renderTarget=s,!Ue.__hasExternalTextures){const ie=Math.max(1,s.width>>K),Se=Math.max(1,s.height>>K);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Le,ie,Se,s.depth,0,Te,ce,null):t.texImage2D(ee,K,Le,ie,Se,0,Te,ce,null)}t.bindFramebuffer(e.FRAMEBUFFER,v),rt(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,ee,ne.__webglTexture,0,C(s)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,ee,ne.__webglTexture,K),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(v,s,I){if(e.bindRenderbuffer(e.RENDERBUFFER,v),s.depthBuffer){const $=s.depthTexture,ee=$&&$.isDepthTexture?$.type:null,K=b(s.stencilBuffer,ee),Te=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(s),K,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(s),K,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,K,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,v)}else{const $=s.textures;for(let ee=0;ee<$.length;ee++){const K=$[ee],Te=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Le=w(K.internalFormat,Te,ce,K.colorSpace);rt(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,C(s),Le,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,C(s),Le,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,Le,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(v,s,I){const $=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,v),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(s.depthTexture);if(ee.__renderTarget=s,(!ee.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),$){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,s.depthTexture.addEventListener("dispose",U)),ee.__webglTexture===void 0){ee.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),_e(e.TEXTURE_CUBE_MAP,s.depthTexture);const Ue=r.convert(s.depthTexture.format),ne=r.convert(s.depthTexture.type);let ie;s.depthTexture.format===Hn?ie=e.DEPTH_COMPONENT24:s.depthTexture.format===Nn&&(ie=e.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,s.width,s.height,0,Ue,ne,null)}}else Q(s.depthTexture,0);const K=ee.__webglTexture,Te=C(s),ce=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,Le=s.depthTexture.format===Nn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Hn)rt(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Le,ce,K,0,Te):e.framebufferTexture2D(e.FRAMEBUFFER,Le,ce,K,0);else if(s.depthTexture.format===Nn)rt(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Le,ce,K,0,Te):e.framebufferTexture2D(e.FRAMEBUFFER,Le,ce,K,0);else throw new Error("Unknown depthTexture format")}function Oe(v){const s=i.get(v),I=v.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==v.depthTexture){const $=v.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),$){const ee=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),s.__depthDisposeCallback=ee}s.__boundDepthTexture=$}if(v.depthTexture&&!s.__autoAllocateDepthBuffer)if(I)for(let $=0;$<6;$++)ye(s.__webglFramebuffer[$],v,$);else{const $=v.texture.mipmaps;$&&$.length>0?ye(s.__webglFramebuffer[0],v,0):ye(s.__webglFramebuffer,v,0)}else if(I){s.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[$]),s.__webglDepthbuffer[$]===void 0)s.__webglDepthbuffer[$]=e.createRenderbuffer(),Fe(s.__webglDepthbuffer[$],v,!1);else{const ee=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=s.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,K)}}else{const $=v.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Fe(s.__webglDepthbuffer,v,!1);else{const ee=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,K)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(v,s,I){const $=i.get(v);s!==void 0&&le($.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Oe(v)}function ze(v){const s=v.texture,I=i.get(v),$=i.get(s);v.addEventListener("dispose",N);const ee=v.textures,K=v.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=s.version,o.memory.textures++),K){I.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer[ce]=[];for(let Le=0;Le<s.mipmaps.length;Le++)I.__webglFramebuffer[ce][Le]=e.createFramebuffer()}else I.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer=[];for(let ce=0;ce<s.mipmaps.length;ce++)I.__webglFramebuffer[ce]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Te)for(let ce=0,Le=ee.length;ce<Le;ce++){const Ue=i.get(ee[ce]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=e.createTexture(),o.memory.textures++)}if(v.samples>0&&rt(v)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){const Le=ee[ce];I.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[ce]);const Ue=r.convert(Le.format,Le.colorSpace),ne=r.convert(Le.type),ie=w(Le.internalFormat,Ue,ne,Le.colorSpace,v.isXRRenderTarget===!0),Se=C(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,ie,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,I.__webglColorRenderbuffer[ce])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(I.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){t.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),_e(e.TEXTURE_CUBE_MAP,s);for(let ce=0;ce<6;ce++)if(s.mipmaps&&s.mipmaps.length>0)for(let Le=0;Le<s.mipmaps.length;Le++)le(I.__webglFramebuffer[ce][Le],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le);else le(I.__webglFramebuffer[ce],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);d(s)&&l(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,Le=ee.length;ce<Le;ce++){const Ue=ee[ce],ne=i.get(Ue);let ie=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ie=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,ne.__webglTexture),_e(ie,Ue),le(I.__webglFramebuffer,v,Ue,e.COLOR_ATTACHMENT0+ce,ie,0),d(Ue)&&l(ie)}t.unbindTexture()}else{let ce=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ce=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ce,$.__webglTexture),_e(ce,s),s.mipmaps&&s.mipmaps.length>0)for(let Le=0;Le<s.mipmaps.length;Le++)le(I.__webglFramebuffer[Le],v,s,e.COLOR_ATTACHMENT0,ce,Le);else le(I.__webglFramebuffer,v,s,e.COLOR_ATTACHMENT0,ce,0);d(s)&&l(ce),t.unbindTexture()}v.depthBuffer&&Oe(v)}function Ze(v){const s=v.textures;for(let I=0,$=s.length;I<$;I++){const ee=s[I];if(d(ee)){const K=A(v),Te=i.get(ee).__webglTexture;t.bindTexture(K,Te),l(K),t.unbindTexture()}}}const it=[],Ge=[];function lt(v){if(v.samples>0){if(rt(v)===!1){const s=v.textures,I=v.width,$=v.height;let ee=e.COLOR_BUFFER_BIT;const K=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(v),ce=s.length>1;if(ce)for(let Ue=0;Ue<s.length;Ue++)t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Le=v.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ue=0;Ue<s.length;Ue++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);const ne=i.get(s[Ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,I,$,0,0,I,$,ee,e.NEAREST),f===!0&&(it.length=0,Ge.length=0,it.push(e.COLOR_ATTACHMENT0+Ue),v.depthBuffer&&v.resolveDepthBuffer===!1&&(it.push(K),Ge.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Ue=0;Ue<s.length;Ue++){t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);const ne=i.get(s[Ue]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ue,e.TEXTURE_2D,ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&f){const s=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function C(v){return Math.min(a.maxSamples,v.samples)}function rt(v){const s=i.get(v);return v.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function $e(v){const s=o.render.frame;g.get(v)!==s&&(g.set(v,s),v.update())}function Qe(v,s){const I=v.colorSpace,$=v.format,ee=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==Nt&&I!==yn&&(_t.getTransfer(I)===pt?($!==nn||ee!==Yt)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",I)),s}function Me(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(u.width=v.naturalWidth||v.width,u.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(u.width=v.displayWidth,u.height=v.displayHeight):(u.width=v.width,u.height=v.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=re,this.rebindTextures=gt,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function up(e,n){function t(i,a=yn){let r;const o=_t.getTransfer(a);if(i===Yt)return e.UNSIGNED_BYTE;if(i===Wa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===za)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ms)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===_s)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===gs)return e.BYTE;if(i===vs)return e.SHORT;if(i===bi)return e.UNSIGNED_SHORT;if(i===Ka)return e.INT;if(i===Rn)return e.UNSIGNED_INT;if(i===un)return e.FLOAT;if(i===hn)return e.HALF_FLOAT;if(i===Ss)return e.ALPHA;if(i===Es)return e.RGB;if(i===nn)return e.RGBA;if(i===Hn)return e.DEPTH_COMPONENT;if(i===Nn)return e.DEPTH_STENCIL;if(i===xs)return e.RED;if(i===ka)return e.RED_INTEGER;if(i===ni)return e.RG;if(i===Va)return e.RG_INTEGER;if(i===Ha)return e.RGBA_INTEGER;if(i===Ni||i===Fi||i===Oi||i===Bi)if(o===pt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ni)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ni)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sr||i===Er||i===xr||i===Mr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Er)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tr||i===Ar||i===Rr||i===br||i===Cr||i===Lr||i===wr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tr||i===Ar)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===br)return r.COMPRESSED_R11_EAC;if(i===Cr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lr)return r.COMPRESSED_RG11_EAC;if(i===wr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pr||i===Dr||i===Ir||i===Ur||i===yr||i===Nr||i===Fr||i===Or||i===Br||i===Gr||i===Hr||i===Vr||i===kr||i===Wr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ir)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ur)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Or)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Br)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wr)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zr||i===Xr||i===Kr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===zr)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yr||i===qr||i===$r||i===Zr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ti?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const pp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hp=`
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

}`;class mp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Xa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new on({vertexShader:pp,fragmentShader:hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _p extends Oo{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",f=1,u=null,g=null,m=null,p=null,S=null,T=null;const R=typeof XRWebGLBinding<"u",d=new mp,l={},A=t.getContextAttributes();let w=null,b=null;const B=[],U=[],N=new Rt;let _=null;const x=new Fn;x.viewport=new Pt;const J=new Fn;J.viewport=new Pt;const D=[x,J],H=new Bo;let Y=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=B[Z];return se===void 0&&(se=new yi,B[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=B[Z];return se===void 0&&(se=new yi,B[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=B[Z];return se===void 0&&(se=new yi,B[Z]=se),se.getHandSpace()};function Q(Z){const se=U.indexOf(Z.inputSource);if(se===-1)return;const le=B[se];le!==void 0&&(le.update(Z.inputSource,Z.frame,u||o),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",W),a.removeEventListener("inputsourceschange",X);for(let Z=0;Z<B.length;Z++){const se=U[Z];se!==null&&(U[Z]=null,B[Z].disconnect(se))}Y=null,q=null,d.reset();for(const Z in l)delete l[Z];n.setRenderTarget(w),S=null,p=null,m=null,a=null,b=null,dt.stop(),i.isPresenting=!1,n.setPixelRatio(_),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return p!==null?p:S},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(w=n.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",W),a.addEventListener("inputsourceschange",X),A.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(N),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Fe=null,ye=null;A.depth&&(ye=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=A.stencil?Nn:Hn,Fe=A.stencil?ti:Rn);const Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Oe),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),b=new $t(p.textureWidth,p.textureHeight,{format:nn,type:Yt,depthTexture:new Ti(p.textureWidth,p.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const le={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};S=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new $t(S.framebufferWidth,S.framebufferHeight,{format:nn,type:Yt,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await a.requestReferenceSpace(c),dt.setContext(a),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(Z){for(let se=0;se<Z.removed.length;se++){const le=Z.removed[se],Fe=U.indexOf(le);Fe>=0&&(U[Fe]=null,B[Fe].disconnect(le))}for(let se=0;se<Z.added.length;se++){const le=Z.added[se];let Fe=U.indexOf(le);if(Fe===-1){for(let Oe=0;Oe<B.length;Oe++)if(Oe>=U.length){U.push(le),Fe=Oe;break}else if(U[Oe]===null){U[Oe]=le,Fe=Oe;break}if(Fe===-1)break}const ye=B[Fe];ye&&ye.connect(le)}}const re=new ke,oe=new ke;function De(Z,se,le){re.setFromMatrixPosition(se.matrixWorld),oe.setFromMatrixPosition(le.matrixWorld);const Fe=re.distanceTo(oe),ye=se.projectionMatrix.elements,Oe=le.projectionMatrix.elements,gt=ye[14]/(ye[10]-1),ze=ye[14]/(ye[10]+1),Ze=(ye[9]+1)/ye[5],it=(ye[9]-1)/ye[5],Ge=(ye[8]-1)/ye[0],lt=(Oe[8]+1)/Oe[0],C=gt*Ge,rt=gt*lt,$e=Fe/(-Ge+lt),Qe=$e*-Ge;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Qe),Z.translateZ($e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Me=gt+$e,v=ze+$e,s=C-Qe,I=rt+(Fe-Qe),$=Ze*ze/v*Me,ee=it*ze/v*Me;Z.projectionMatrix.makePerspective(s,I,$,ee,Me,v),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ie(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let se=Z.near,le=Z.far;d.texture!==null&&(d.depthNear>0&&(se=d.depthNear),d.depthFar>0&&(le=d.depthFar)),H.near=J.near=x.near=se,H.far=J.far=x.far=le,(Y!==H.near||q!==H.far)&&(a.updateRenderState({depthNear:H.near,depthFar:H.far}),Y=H.near,q=H.far),H.layers.mask=Z.layers.mask|6,x.layers.mask=H.layers.mask&-5,J.layers.mask=H.layers.mask&-3;const Fe=Z.parent,ye=H.cameras;Ie(H,Fe);for(let Oe=0;Oe<ye.length;Oe++)Ie(ye[Oe],Fe);ye.length===2?De(H,x,J):H.projectionMatrix.copy(x.projectionMatrix),_e(Z,H,Fe)};function _e(Z,se,le){le===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Go*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&S===null))return f},this.setFoveation=function(Z){f=Z,p!==null&&(p.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(Z){return l[Z]};let We=null;function ot(Z,se){if(g=se.getViewerPose(u||o),T=se,g!==null){const le=g.views;S!==null&&(n.setRenderTargetFramebuffer(b,S.framebuffer),n.setRenderTarget(b));let Fe=!1;le.length!==H.cameras.length&&(H.cameras.length=0,Fe=!0);for(let ze=0;ze<le.length;ze++){const Ze=le[ze];let it=null;if(S!==null)it=S.getViewport(Ze);else{const lt=m.getViewSubImage(p,Ze);it=lt.viewport,ze===0&&(n.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),n.setRenderTarget(b))}let Ge=D[ze];Ge===void 0&&(Ge=new Fn,Ge.layers.enable(ze),Ge.viewport=new Pt,D[ze]=Ge),Ge.matrix.fromArray(Ze.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ze.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(H.matrix.copy(Ge.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Fe===!0&&H.cameras.push(Ge)}const ye=a.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){m=i.getBinding();const ze=m.getDepthInformation(le[0]);ze&&ze.isValid&&ze.texture&&d.init(ze,a.renderState)}if(ye&&ye.includes("camera-access")&&R){n.state.unbindTexture(),m=i.getBinding();for(let ze=0;ze<le.length;ze++){const Ze=le[ze].camera;if(Ze){let it=l[Ze];it||(it=new Xa,l[Ze]=it);const Ge=m.getCameraImage(Ze);it.sourceTexture=Ge}}}}for(let le=0;le<B.length;le++){const Fe=U[le],ye=B[le];Fe!==null&&ye!==void 0&&ye.update(Fe,se,u||o)}We&&We(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),T=null}const dt=new po;dt.setAnimationLoop(ot),this.setAnimationLoop=function(Z){We=Z},this.dispose=function(){}}}const Sn=new $a,gp=new Zt;function vp(e,n){function t(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function i(d,l){l.color.getRGB(d.fogColor.value,qa(e)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function a(d,l,A,w,b){l.isMeshBasicMaterial?r(d,l):l.isMeshLambertMaterial?(r(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(d,l),m(d,l)):l.isMeshPhongMaterial?(r(d,l),g(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(d,l),p(d,l),l.isMeshPhysicalMaterial&&S(d,l,b)):l.isMeshMatcapMaterial?(r(d,l),T(d,l)):l.isMeshDepthMaterial?r(d,l):l.isMeshDistanceMaterial?(r(d,l),R(d,l)):l.isMeshNormalMaterial?r(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&c(d,l)):l.isPointsMaterial?f(d,l,A,w):l.isSpriteMaterial?u(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,t(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===yt&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,t(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===yt&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,t(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,t(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const A=n.get(l),w=A.envMap,b=A.envMapRotation;w&&(d.envMap.value=w,Sn.copy(b),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),d.envMapRotation.value.setFromMatrix4(gp.makeRotationFromEuler(Sn)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform))}function c(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function f(d,l,A,w){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*A,d.scale.value=w*.5,l.map&&(d.map.value=l.map,t(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function u(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function g(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function m(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function p(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function S(d,l,A){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===yt&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,d.specularIntensityMapTransform))}function T(d,l){l.matcap&&(d.matcap.value=l.matcap)}function R(d,l){const A=n.get(l).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Sp(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,w){const b=w.program;i.uniformBlockBinding(A,b)}function u(A,w){let b=a[A.id];b===void 0&&(T(A),b=g(A),a[A.id]=b,A.addEventListener("dispose",d));const B=w.program;i.updateUBOMapping(A,B);const U=n.render.frame;r[A.id]!==U&&(p(A),r[A.id]=U)}function g(A){const w=m();A.__bindingPointIndex=w;const b=e.createBuffer(),B=A.__size,U=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,B,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,b),b}function m(){for(let A=0;A<c;A++)if(o.indexOf(A)===-1)return o.push(A),A;return ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){const w=a[A.id],b=A.uniforms,B=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let U=0,N=b.length;U<N;U++){const _=Array.isArray(b[U])?b[U]:[b[U]];for(let x=0,J=_.length;x<J;x++){const D=_[x];if(S(D,U,x,B)===!0){const H=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let Q=0;Q<Y.length;Q++){const W=Y[Q],X=R(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,H+q,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(A,w,b,B){const U=A.value,N=w+"_"+b;if(B[N]===void 0)return typeof U=="number"||typeof U=="boolean"?B[N]=U:B[N]=U.clone(),!0;{const _=B[N];if(typeof U=="number"||typeof U=="boolean"){if(_!==U)return B[N]=U,!0}else if(_.equals(U)===!1)return _.copy(U),!0}return!1}function T(A){const w=A.uniforms;let b=0;const B=16;for(let N=0,_=w.length;N<_;N++){const x=Array.isArray(w[N])?w[N]:[w[N]];for(let J=0,D=x.length;J<D;J++){const H=x[J],Y=Array.isArray(H.value)?H.value:[H.value];for(let q=0,Q=Y.length;q<Q;q++){const W=Y[q],X=R(W),re=b%B,oe=re%X.boundary,De=re+oe;b+=oe,De!==0&&B-De<X.storage&&(b+=B-De),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=X.storage}}}const U=b%B;return U>0&&(b+=B-U),A.__size=b,A.__cache={},this}function R(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ft("WebGLRenderer: Unsupported uniform value type.",A),w}function d(A){const w=A.target;w.removeEventListener("dispose",d);const b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),e.deleteBuffer(a[w.id]),delete a[w.id],delete r[w.id]}function l(){for(const A in a)e.deleteBuffer(a[A]);o=[],a={},r={}}return{bind:f,update:u,dispose:l}}const Ep=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zt=null;function xp(){return zt===null&&(zt=new Ho(Ep,16,16,ni,hn),zt.name="DFG_LUT",zt.minFilter=Ct,zt.magFilter=Ct,zt.wrapS=Ai,zt.wrapT=Ai,zt.generateMipmaps=!1,zt.needsUpdate=!0),zt}class Mp{constructor(n={}){const{canvas:t=Uo(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:S=Yt}=n;this.isWebGLRenderer=!0;let T;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=i.getContextAttributes().alpha}else T=o;const R=S,d=new Set([Ha,Va,ka]),l=new Set([Yt,Rn,bi,ti,Wa,za]),A=new Uint32Array(4),w=new Int32Array(4);let b=null,B=null;const U=[],N=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let J=!1;this._outputColorSpace=An;let D=0,H=0,Y=null,q=-1,Q=null;const W=new Pt,X=new Pt;let re=null;const oe=new nt(0);let De=0,Ie=t.width,_e=t.height,We=1,ot=null,dt=null;const Z=new Pt(0,0,Ie,_e),se=new Pt(0,0,Ie,_e);let le=!1;const Fe=new Fa;let ye=!1,Oe=!1;const gt=new Zt,ze=new ke,Ze=new Pt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function lt(){return Y===null?We:1}let C=i;function rt(h,y){return t.getContext(h,y)}try{const h={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yo}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ct,!1),C===null){const y="webgl2";if(C=rt(y,h),C===null)throw rt(y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw ht("WebGLRenderer: "+h.message),h}let $e,Qe,Me,v,s,I,$,ee,K,Te,ce,Le,Ue,ne,ie,Se,Ae,de,Be,P,fe,ae,Ee;function te(){$e=new Md(C),$e.init(),fe=new up(C,$e),Qe=new hd(C,$e,n,fe),Me=new fp(C,$e),Qe.reversedDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),v=new Rd(C),s=new Zu,I=new dp(C,$e,Me,s,Qe,fe,v),$=new xd(x),ee=new wc(C),ae=new ud(C,ee),K=new Td(C,ee,v,ae),Te=new Cd(C,K,ee,ae,v),de=new bd(C,Qe,I),ie=new md(s),ce=new $u(x,$,$e,Qe,ae,ie),Le=new vp(x,s),Ue=new Qu,ne=new rp($e),Ae=new dd(x,$,Me,Te,T,f),Se=new lp(x,Te,Qe),Ee=new Sp(C,v,Qe,Me),Be=new pd(C,$e,v),P=new Ad(C,$e,v),v.programs=ce.programs,x.capabilities=Qe,x.extensions=$e,x.properties=s,x.renderLists=Ue,x.shadowMap=Se,x.state=Me,x.info=v}te(),R!==Yt&&(_=new wd(R,t.width,t.height,a,r));const V=new _p(x,C);this.xr=V,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const h=$e.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=$e.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(h){h!==void 0&&(We=h,this.setSize(Ie,_e,!1))},this.getSize=function(h){return h.set(Ie,_e)},this.setSize=function(h,y,z=!0){if(V.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=h,_e=y,t.width=Math.floor(h*We),t.height=Math.floor(y*We),z===!0&&(t.style.width=h+"px",t.style.height=y+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,h,y)},this.getDrawingBufferSize=function(h){return h.set(Ie*We,_e*We).floor()},this.setDrawingBufferSize=function(h,y,z){Ie=h,_e=y,We=z,t.width=Math.floor(h*z),t.height=Math.floor(y*z),this.setViewport(0,0,h,y)},this.setEffects=function(h){if(R===Yt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let y=0;y<h.length;y++)if(h[y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(W)},this.getViewport=function(h){return h.copy(Z)},this.setViewport=function(h,y,z,G){h.isVector4?Z.set(h.x,h.y,h.z,h.w):Z.set(h,y,z,G),Me.viewport(W.copy(Z).multiplyScalar(We).round())},this.getScissor=function(h){return h.copy(se)},this.setScissor=function(h,y,z,G){h.isVector4?se.set(h.x,h.y,h.z,h.w):se.set(h,y,z,G),Me.scissor(X.copy(se).multiplyScalar(We).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(h){Me.setScissorTest(le=h)},this.setOpaqueSort=function(h){ot=h},this.setTransparentSort=function(h){dt=h},this.getClearColor=function(h){return h.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(h=!0,y=!0,z=!0){let G=0;if(h){let O=!1;if(Y!==null){const pe=Y.texture.format;O=d.has(pe)}if(O){const pe=Y.texture.type,ve=l.has(pe),ue=Ae.getClearColor(),be=Ae.getClearAlpha(),Re=ue.r,He=ue.g,Xe=ue.b;ve?(A[0]=Re,A[1]=He,A[2]=Xe,A[3]=be,C.clearBufferuiv(C.COLOR,0,A)):(w[0]=Re,w[1]=He,w[2]=Xe,w[3]=be,C.clearBufferiv(C.COLOR,0,w))}else G|=C.COLOR_BUFFER_BIT}y&&(G|=C.DEPTH_BUFFER_BIT),z&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Ae.dispose(),Ue.dispose(),ne.dispose(),s.dispose(),$.dispose(),Te.dispose(),ae.dispose(),Ee.dispose(),ce.dispose(),V.dispose(),V.removeEventListener("sessionstart",oi),V.removeEventListener("sessionend",si),Jt.stop()};function ge(h){h.preventDefault(),mr("WebGLRenderer: Context Lost."),J=!0}function Ne(){mr("WebGLRenderer: Context Restored."),J=!1;const h=v.autoReset,y=Se.enabled,z=Se.autoUpdate,G=Se.needsUpdate,O=Se.type;te(),v.autoReset=h,Se.enabled=y,Se.autoUpdate=z,Se.needsUpdate=G,Se.type=O}function ct(h){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Je(h){const y=h.target;y.removeEventListener("dispose",Je),Ot(y)}function Ot(h){Bt(h),s.remove(h)}function Bt(h){const y=s.get(h).programs;y!==void 0&&(y.forEach(function(z){ce.releaseProgram(z)}),h.isShaderMaterial&&ce.releaseShaderCache(h))}this.renderBufferDirect=function(h,y,z,G,O,pe){y===null&&(y=it);const ve=O.isMesh&&O.matrixWorld.determinant()<0,ue=_n(h,y,z,G,O);Me.setMaterial(G,ve);let be=z.index,Re=1;if(G.wireframe===!0){if(be=K.getWireframeAttribute(z),be===void 0)return;Re=2}const He=z.drawRange,Xe=z.attributes.position;let we=He.start*Re,et=(He.start+He.count)*Re;pe!==null&&(we=Math.max(we,pe.start*Re),et=Math.min(et,(pe.start+pe.count)*Re)),be!==null?(we=Math.max(we,0),et=Math.min(et,be.count)):Xe!=null&&(we=Math.max(we,0),et=Math.min(et,Xe.count));const mt=et-we;if(mt<0||mt===1/0)return;ae.setup(O,G,ue,z,be);let ut,tt=Be;if(be!==null&&(ut=ee.get(be),tt=P,tt.setIndex(ut)),O.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*lt()),tt.setMode(C.LINES)):tt.setMode(C.TRIANGLES);else if(O.isLine){let Mt=G.linewidth;Mt===void 0&&(Mt=1),Me.setLineWidth(Mt*lt()),O.isLineSegments?tt.setMode(C.LINES):O.isLineLoop?tt.setMode(C.LINE_LOOP):tt.setMode(C.LINE_STRIP)}else O.isPoints?tt.setMode(C.POINTS):O.isSprite&&tt.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Oa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Mt=O._multiDrawStarts,xe=O._multiDrawCounts,Tt=O._multiDrawCount,qe=be?ee.get(be).bytesPerElement:1,Dt=s.get(G).currentProgram.getUniforms();for(let It=0;It<Tt;It++)Dt.setValue(C,"_gl_DrawID",It),tt.render(Mt[It]/qe,xe[It])}else if(O.isInstancedMesh)tt.renderInstances(we,mt,O.count);else if(z.isInstancedBufferGeometry){const Mt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,xe=Math.min(z.instanceCount,Mt);tt.renderInstances(we,mt,xe)}else tt.render(we,mt)};function ai(h,y,z){h.transparent===!0&&h.side===qt&&h.forceSinglePass===!1?(h.side=yt,h.needsUpdate=!0,mn(h,y,z),h.side=Gn,h.needsUpdate=!0,mn(h,y,z),h.side=qt):mn(h,y,z)}this.compile=function(h,y,z=null){z===null&&(z=h),B=ne.get(z),B.init(y),N.push(B),z.traverseVisible(function(O){O.isLight&&O.layers.test(y.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),h!==z&&h.traverseVisible(function(O){O.isLight&&O.layers.test(y.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),B.setupLights();const G=new Set;return h.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const pe=O.material;if(pe)if(Array.isArray(pe))for(let ve=0;ve<pe.length;ve++){const ue=pe[ve];ai(ue,z,O),G.add(ue)}else ai(pe,z,O),G.add(pe)}),B=N.pop(),G},this.compileAsync=function(h,y,z=null){const G=this.compile(h,y,z);return new Promise(O=>{function pe(){if(G.forEach(function(ve){s.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){O(h);return}setTimeout(pe,10)}$e.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Qt=null;function Wn(h){Qt&&Qt(h)}function oi(){Jt.stop()}function si(){Jt.start()}const Jt=new po;Jt.setAnimationLoop(Wn),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(h){Qt=h,V.setAnimationLoop(h),h===null?Jt.stop():Jt.start()},V.addEventListener("sessionstart",oi),V.addEventListener("sessionend",si),this.render=function(h,y){if(y!==void 0&&y.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;const z=V.enabled===!0&&V.isPresenting===!0,G=_!==null&&(Y===null||z)&&_.begin(x,Y);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(y),y=V.getCamera()),h.isScene===!0&&h.onBeforeRender(x,h,y,Y),B=ne.get(h,N.length),B.init(y),N.push(B),gt.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),Fe.setFromProjectionMatrix(gt,_r,y.reversedDepth),Oe=this.localClippingEnabled,ye=ie.init(this.clippingPlanes,Oe),b=Ue.get(h,U.length),b.init(),U.push(b),V.enabled===!0&&V.isPresenting===!0){const ve=x.xr.getDepthSensingMesh();ve!==null&&bn(ve,y,-1/0,x.sortObjects)}bn(h,y,0,x.sortObjects),b.finish(),x.sortObjects===!0&&b.sort(ot,dt),Ge=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ge&&Ae.addToRenderList(b,h),this.info.render.frame++,ye===!0&&ie.beginShadows();const O=B.state.shadowsArray;if(Se.render(O,h,y),ye===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&_.hasRenderPass())===!1){const ve=b.opaque,ue=b.transmissive;if(B.setupLights(),y.isArrayCamera){const be=y.cameras;if(ue.length>0)for(let Re=0,He=be.length;Re<He;Re++){const Xe=be[Re];li(ve,ue,h,Xe)}Ge&&Ae.render(h);for(let Re=0,He=be.length;Re<He;Re++){const Xe=be[Re];ci(b,h,Xe,Xe.viewport)}}else ue.length>0&&li(ve,ue,h,y),Ge&&Ae.render(h),ci(b,h,y)}Y!==null&&H===0&&(I.updateMultisampleRenderTarget(Y),I.updateRenderTargetMipmap(Y)),G&&_.end(x),h.isScene===!0&&h.onAfterRender(x,h,y),ae.resetDefaultState(),q=-1,Q=null,N.pop(),N.length>0?(B=N[N.length-1],ye===!0&&ie.setGlobalState(x.clippingPlanes,B.state.camera)):B=null,U.pop(),U.length>0?b=U[U.length-1]:b=null};function bn(h,y,z,G){if(h.visible===!1)return;if(h.layers.test(y.layers)){if(h.isGroup)z=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(y);else if(h.isLight)B.pushLight(h),h.castShadow&&B.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Fe.intersectsSprite(h)){G&&Ze.setFromMatrixPosition(h.matrixWorld).applyMatrix4(gt);const ve=Te.update(h),ue=h.material;ue.visible&&b.push(h,ve,ue,z,Ze.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Fe.intersectsObject(h))){const ve=Te.update(h),ue=h.material;if(G&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Ze.copy(h.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ze.copy(ve.boundingSphere.center)),Ze.applyMatrix4(h.matrixWorld).applyMatrix4(gt)),Array.isArray(ue)){const be=ve.groups;for(let Re=0,He=be.length;Re<He;Re++){const Xe=be[Re],we=ue[Xe.materialIndex];we&&we.visible&&b.push(h,ve,we,z,Ze.z,Xe)}}else ue.visible&&b.push(h,ve,ue,z,Ze.z,null)}}const pe=h.children;for(let ve=0,ue=pe.length;ve<ue;ve++)bn(pe[ve],y,z,G)}function ci(h,y,z,G){const{opaque:O,transmissive:pe,transparent:ve}=h;B.setupLightsView(z),ye===!0&&ie.setGlobalState(x.clippingPlanes,z),G&&Me.viewport(W.copy(G)),O.length>0&&Cn(O,y,z),pe.length>0&&Cn(pe,y,z),ve.length>0&&Cn(ve,y,z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function li(h,y,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[G.id]===void 0){const we=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[G.id]=new $t(1,1,{generateMipmaps:!0,type:we?hn:Yt,minFilter:dn,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const pe=B.state.transmissionRenderTarget[G.id],ve=G.viewport||W;pe.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);const ue=x.getRenderTarget(),be=x.getActiveCubeFace(),Re=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(oe),De=x.getClearAlpha(),De<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&Ae.render(z);const He=x.toneMapping;x.toneMapping=Gt;const Xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),B.setupLightsView(G),ye===!0&&ie.setGlobalState(x.clippingPlanes,G),Cn(h,z,G),I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let et=0,mt=y.length;et<mt;et++){const ut=y[et],{object:tt,geometry:Mt,material:xe,group:Tt}=ut;if(xe.side===qt&&tt.layers.test(G.layers)){const qe=xe.side;xe.side=yt,xe.needsUpdate=!0,fi(tt,z,G,Mt,xe,Tt),xe.side=qe,xe.needsUpdate=!0,we=!0}}we===!0&&(I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe))}x.setRenderTarget(ue,be,Re),x.setClearColor(oe,De),Xe!==void 0&&(G.viewport=Xe),x.toneMapping=He}function Cn(h,y,z){const G=y.isScene===!0?y.overrideMaterial:null;for(let O=0,pe=h.length;O<pe;O++){const ve=h[O],{object:ue,geometry:be,group:Re}=ve;let He=ve.material;He.allowOverride===!0&&G!==null&&(He=G),ue.layers.test(z.layers)&&fi(ue,y,z,be,He,Re)}}function fi(h,y,z,G,O,pe){h.onBeforeRender(x,y,z,G,O,pe),h.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),O.onBeforeRender(x,y,z,G,h,pe),O.transparent===!0&&O.side===qt&&O.forceSinglePass===!1?(O.side=yt,O.needsUpdate=!0,x.renderBufferDirect(z,y,G,O,h,pe),O.side=Gn,O.needsUpdate=!0,x.renderBufferDirect(z,y,G,O,h,pe),O.side=qt):x.renderBufferDirect(z,y,G,O,h,pe),h.onAfterRender(x,y,z,G,O,pe)}function mn(h,y,z){y.isScene!==!0&&(y=it);const G=s.get(h),O=B.state.lights,pe=B.state.shadowsArray,ve=O.state.version,ue=ce.getParameters(h,O.state,pe,y,z),be=ce.getProgramCacheKey(ue);let Re=G.programs;G.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?y.environment:null,G.fog=y.fog;const He=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;G.envMap=$.get(h.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&h.envMap===null?y.environmentRotation:h.envMapRotation,Re===void 0&&(h.addEventListener("dispose",Je),Re=new Map,G.programs=Re);let Xe=Re.get(be);if(Xe!==void 0){if(G.currentProgram===Xe&&G.lightsStateVersion===ve)return ui(h,ue),Xe}else ue.uniforms=ce.getUniforms(h),h.onBeforeCompile(ue,x),Xe=ce.acquireProgram(ue,be),Re.set(be,Xe),G.uniforms=ue.uniforms;const we=G.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(we.clippingPlanes=ie.uniform),ui(h,ue),G.needsLights=hi(h),G.lightsStateVersion=ve,G.needsLights&&(we.ambientLightColor.value=O.state.ambient,we.lightProbe.value=O.state.probe,we.directionalLights.value=O.state.directional,we.directionalLightShadows.value=O.state.directionalShadow,we.spotLights.value=O.state.spot,we.spotLightShadows.value=O.state.spotShadow,we.rectAreaLights.value=O.state.rectArea,we.ltc_1.value=O.state.rectAreaLTC1,we.ltc_2.value=O.state.rectAreaLTC2,we.pointLights.value=O.state.point,we.pointLightShadows.value=O.state.pointShadow,we.hemisphereLights.value=O.state.hemi,we.directionalShadowMatrix.value=O.state.directionalShadowMatrix,we.spotLightMatrix.value=O.state.spotLightMatrix,we.spotLightMap.value=O.state.spotLightMap,we.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Xe,G.uniformsList=null,Xe}function di(h){if(h.uniformsList===null){const y=h.currentProgram.getUniforms();h.uniformsList=Mi.seqWithValue(y.seq,h.uniforms)}return h.uniformsList}function ui(h,y){const z=s.get(h);z.outputColorSpace=y.outputColorSpace,z.batching=y.batching,z.batchingColor=y.batchingColor,z.instancing=y.instancing,z.instancingColor=y.instancingColor,z.instancingMorph=y.instancingMorph,z.skinning=y.skinning,z.morphTargets=y.morphTargets,z.morphNormals=y.morphNormals,z.morphColors=y.morphColors,z.morphTargetsCount=y.morphTargetsCount,z.numClippingPlanes=y.numClippingPlanes,z.numIntersection=y.numClipIntersection,z.vertexAlphas=y.vertexAlphas,z.vertexTangents=y.vertexTangents,z.toneMapping=y.toneMapping}function _n(h,y,z,G,O){y.isScene!==!0&&(y=it),I.resetTextureUnits();const pe=y.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?y.environment:null,ue=Y===null?x.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Nt,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=$.get(G.envMap||ve,be),He=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Xe=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!z.morphAttributes.position,et=!!z.morphAttributes.normal,mt=!!z.morphAttributes.color;let ut=Gt;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ut=x.toneMapping);const tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Mt=tt!==void 0?tt.length:0,xe=s.get(G),Tt=B.state.lights;if(ye===!0&&(Oe===!0||h!==Q)){const E=h===Q&&G.id===q;ie.setState(G,h,E)}let qe=!1;G.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Tt.state.version||xe.outputColorSpace!==ue||O.isBatchedMesh&&xe.batching===!1||!O.isBatchedMesh&&xe.batching===!0||O.isBatchedMesh&&xe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&xe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&xe.instancing===!1||!O.isInstancedMesh&&xe.instancing===!0||O.isSkinnedMesh&&xe.skinning===!1||!O.isSkinnedMesh&&xe.skinning===!0||O.isInstancedMesh&&xe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&xe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&xe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&xe.instancingMorph===!1&&O.morphTexture!==null||xe.envMap!==Re||G.fog===!0&&xe.fog!==pe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ie.numPlanes||xe.numIntersection!==ie.numIntersection)||xe.vertexAlphas!==He||xe.vertexTangents!==Xe||xe.morphTargets!==we||xe.morphNormals!==et||xe.morphColors!==mt||xe.toneMapping!==ut||xe.morphTargetsCount!==Mt)&&(qe=!0):(qe=!0,xe.__version=G.version);let Dt=xe.currentProgram;qe===!0&&(Dt=mn(G,y,O));let It=!1,en=!1,sn=!1;const st=Dt.getUniforms(),vt=xe.uniforms;if(Me.useProgram(Dt.program)&&(It=!0,en=!0,sn=!0),G.id!==q&&(q=G.id,en=!0),It||Q!==h){Me.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),st.setValue(C,"projectionMatrix",h.projectionMatrix),st.setValue(C,"viewMatrix",h.matrixWorldInverse);const F=st.map.cameraPosition;F!==void 0&&F.setValue(C,ze.setFromMatrixPosition(h.matrixWorld)),Qe.logarithmicDepthBuffer&&st.setValue(C,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&st.setValue(C,"isOrthographic",h.isOrthographicCamera===!0),Q!==h&&(Q=h,en=!0,sn=!0)}if(xe.needsLights&&(Tt.state.directionalShadowMap.length>0&&st.setValue(C,"directionalShadowMap",Tt.state.directionalShadowMap,I),Tt.state.spotShadowMap.length>0&&st.setValue(C,"spotShadowMap",Tt.state.spotShadowMap,I),Tt.state.pointShadowMap.length>0&&st.setValue(C,"pointShadowMap",Tt.state.pointShadowMap,I)),O.isSkinnedMesh){st.setOptional(C,O,"bindMatrix"),st.setOptional(C,O,"bindMatrixInverse");const E=O.skeleton;E&&(E.boneTexture===null&&E.computeBoneTexture(),st.setValue(C,"boneTexture",E.boneTexture,I))}O.isBatchedMesh&&(st.setOptional(C,O,"batchingTexture"),st.setValue(C,"batchingTexture",O._matricesTexture,I),st.setOptional(C,O,"batchingIdTexture"),st.setValue(C,"batchingIdTexture",O._indirectTexture,I),st.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&st.setValue(C,"batchingColorTexture",O._colorsTexture,I));const Vt=z.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&de.update(O,z,Dt),(en||xe.receiveShadow!==O.receiveShadow)&&(xe.receiveShadow=O.receiveShadow,st.setValue(C,"receiveShadow",O.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&y.environment!==null&&(vt.envMapIntensity.value=y.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=xp()),en&&(st.setValue(C,"toneMappingExposure",x.toneMappingExposure),xe.needsLights&&pi(vt,sn),pe&&G.fog===!0&&Le.refreshFogUniforms(vt,pe),Le.refreshMaterialUniforms(vt,G,We,_e,B.state.transmissionRenderTarget[h.id]),Mi.upload(C,di(xe),vt,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mi.upload(C,di(xe),vt,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&st.setValue(C,"center",O.center),st.setValue(C,"modelViewMatrix",O.modelViewMatrix),st.setValue(C,"normalMatrix",O.normalMatrix),st.setValue(C,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const E=G.uniformsGroups;for(let F=0,k=E.length;F<k;F++){const M=E[F];Ee.update(M,Dt),Ee.bind(M,Dt)}}return Dt}function pi(h,y){h.ambientLightColor.needsUpdate=y,h.lightProbe.needsUpdate=y,h.directionalLights.needsUpdate=y,h.directionalLightShadows.needsUpdate=y,h.pointLights.needsUpdate=y,h.pointLightShadows.needsUpdate=y,h.spotLights.needsUpdate=y,h.spotLightShadows.needsUpdate=y,h.rectAreaLights.needsUpdate=y,h.hemisphereLights.needsUpdate=y}function hi(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(h,y,z){const G=s.get(h);G.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=y,s.get(h.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,y){const z=s.get(h);z.__webglFramebuffer=y,z.__useDefaultFramebuffer=y===void 0};const Pi=C.createFramebuffer();this.setRenderTarget=function(h,y=0,z=0){Y=h,D=y,H=z;let G=null,O=!1,pe=!1;if(h){const ue=s.get(h);if(ue.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(C.FRAMEBUFFER,ue.__webglFramebuffer),W.copy(h.viewport),X.copy(h.scissor),re=h.scissorTest,Me.viewport(W),Me.scissor(X),Me.setScissorTest(re),q=-1;return}else if(ue.__webglFramebuffer===void 0)I.setupRenderTarget(h);else if(ue.__hasExternalTextures)I.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const He=h.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&s.has(He)&&(h.width!==He.image.width||h.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(h)}}const be=h.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);const Re=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Re[y])?G=Re[y][z]:G=Re[y],O=!0):h.samples>0&&I.useMultisampledRTT(h)===!1?G=s.get(h).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[z]:G=Re,W.copy(h.viewport),X.copy(h.scissor),re=h.scissorTest}else W.copy(Z).multiplyScalar(We).floor(),X.copy(se).multiplyScalar(We).floor(),re=le;if(z!==0&&(G=Pi),Me.bindFramebuffer(C.FRAMEBUFFER,G)&&Me.drawBuffers(h,G),Me.viewport(W),Me.scissor(X),Me.setScissorTest(re),O){const ue=s.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+y,ue.__webglTexture,z)}else if(pe){const ue=y;for(let be=0;be<h.textures.length;be++){const Re=s.get(h.textures[be]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+be,Re.__webglTexture,z,ue)}}else if(h!==null&&z!==0){const ue=s.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,z)}q=-1},this.readRenderTargetPixels=function(h,y,z,G,O,pe,ve,ue=0){if(!(h&&h.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){Me.bindFramebuffer(C.FRAMEBUFFER,be);try{const Re=h.textures[ue],He=Re.format,Xe=Re.type;if(h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ue),!Qe.textureFormatReadable(He)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Xe)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=h.width-G&&z>=0&&z<=h.height-O&&C.readPixels(y,z,G,O,fe.convert(He),fe.convert(Xe),pe)}finally{const Re=Y!==null?s.get(Y).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(h,y,z,G,O,pe,ve,ue=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be)if(y>=0&&y<=h.width-G&&z>=0&&z<=h.height-O){Me.bindFramebuffer(C.FRAMEBUFFER,be);const Re=h.textures[ue],He=Re.format,Xe=Re.type;if(h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ue),!Qe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,we),C.bufferData(C.PIXEL_PACK_BUFFER,pe.byteLength,C.STREAM_READ),C.readPixels(y,z,G,O,fe.convert(He),fe.convert(Xe),0);const et=Y!==null?s.get(Y).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,et);const mt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await No(C,mt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,we),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,pe),C.deleteBuffer(we),C.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,y=null,z=0){const G=Math.pow(2,-z),O=Math.floor(h.image.width*G),pe=Math.floor(h.image.height*G),ve=y!==null?y.x:0,ue=y!==null?y.y:0;I.setTexture2D(h,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,ve,ue,O,pe),Me.unbindTexture()};const Di=C.createFramebuffer(),Ii=C.createFramebuffer();this.copyTextureToTexture=function(h,y,z=null,G=null,O=0,pe=0){let ve,ue,be,Re,He,Xe,we,et,mt;const ut=h.isCompressedTexture?h.mipmaps[pe]:h.image;if(z!==null)ve=z.max.x-z.min.x,ue=z.max.y-z.min.y,be=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,He=z.min.y,Xe=z.isBox3?z.min.z:0;else{const vt=Math.pow(2,-O);ve=Math.floor(ut.width*vt),ue=Math.floor(ut.height*vt),h.isDataArrayTexture?be=ut.depth:h.isData3DTexture?be=Math.floor(ut.depth*vt):be=1,Re=0,He=0,Xe=0}G!==null?(we=G.x,et=G.y,mt=G.z):(we=0,et=0,mt=0);const tt=fe.convert(y.format),Mt=fe.convert(y.type);let xe;y.isData3DTexture?(I.setTexture3D(y,0),xe=C.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(I.setTexture2DArray(y,0),xe=C.TEXTURE_2D_ARRAY):(I.setTexture2D(y,0),xe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,y.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,y.unpackAlignment);const Tt=C.getParameter(C.UNPACK_ROW_LENGTH),qe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Dt=C.getParameter(C.UNPACK_SKIP_PIXELS),It=C.getParameter(C.UNPACK_SKIP_ROWS),en=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ut.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xe);const sn=h.isDataArrayTexture||h.isData3DTexture,st=y.isDataArrayTexture||y.isData3DTexture;if(h.isDepthTexture){const vt=s.get(h),Vt=s.get(y),E=s.get(vt.__renderTarget),F=s.get(Vt.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,E.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let k=0;k<be;k++)sn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,s.get(h).__webglTexture,O,Xe+k),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,s.get(y).__webglTexture,pe,mt+k)),C.blitFramebuffer(Re,He,ve,ue,we,et,ve,ue,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||h.isRenderTargetTexture||s.has(h)){const vt=s.get(h),Vt=s.get(y);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Di),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ii);for(let E=0;E<be;E++)sn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.__webglTexture,O,Xe+E):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,O),st?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vt.__webglTexture,pe,mt+E):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vt.__webglTexture,pe),O!==0?C.blitFramebuffer(Re,He,ve,ue,we,et,ve,ue,C.COLOR_BUFFER_BIT,C.NEAREST):st?C.copyTexSubImage3D(xe,pe,we,et,mt+E,Re,He,ve,ue):C.copyTexSubImage2D(xe,pe,we,et,Re,He,ve,ue);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else st?h.isDataTexture||h.isData3DTexture?C.texSubImage3D(xe,pe,we,et,mt,ve,ue,be,tt,Mt,ut.data):y.isCompressedArrayTexture?C.compressedTexSubImage3D(xe,pe,we,et,mt,ve,ue,be,tt,ut.data):C.texSubImage3D(xe,pe,we,et,mt,ve,ue,be,tt,Mt,ut):h.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,pe,we,et,ve,ue,tt,Mt,ut.data):h.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,pe,we,et,ut.width,ut.height,tt,ut.data):C.texSubImage2D(C.TEXTURE_2D,pe,we,et,ve,ue,tt,Mt,ut);C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,qe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Dt),C.pixelStorei(C.UNPACK_SKIP_ROWS,It),C.pixelStorei(C.UNPACK_SKIP_IMAGES,en),pe===0&&y.generateMipmaps&&C.generateMipmap(xe),Me.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&I.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?I.setTextureCube(h,0):h.isData3DTexture?I.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?I.setTexture2DArray(h,0):I.setTexture2D(h,0),Me.unbindTexture()},this.resetState=function(){D=0,H=0,Y=null,Me.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(n),t.unpackColorSpace=_t._getUnpackColorSpace()}}function wa(e,n){if(n===Ys)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===tr||n===ao){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let f=0;f<c.count;f++)o.push(f);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===tr)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Tp(e){const n=new Map,t=new Map,i=e.clone();return So(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(f){return t.get(f)}),r.bind(r.skeleton,r.bindMatrix)}),i}function So(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)So(e.children[i],n.children[i],t)}class Ap extends qs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Pa(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pa(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kp(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=ei.extractUrlBase(n);o=ei.resolveURL(u,this.path)}else o=ei.extractUrlBase(n);this.manager.itemStart(n);const c=function(u){a?a(u):console.error(u),r.manager.itemError(n),r.manager.itemEnd(n)},f=new oo(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(n,function(u){try{r.parse(u,o,function(g){t(g),r.manager.itemEnd(n)},c)}catch(g){c(g)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},c={},f=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(f.decode(new Uint8Array(n,0,4))===Eo){try{o[Ye.KHR_BINARY_GLTF]=new Wp(n)}catch(m){a&&a(m);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(f.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let g=0;g<this.pluginCallbacks.length;g++){const m=this.pluginCallbacks[g](u);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,o[m.name]=!0}if(r.extensionsUsed)for(let g=0;g<r.extensionsUsed.length;++g){const m=r.extensionsUsed[g],p=r.extensionsRequired||[];switch(m){case Ye.KHR_MATERIALS_UNLIT:o[m]=new Cp;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[m]=new zp(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[m]=new Xp;break;case Ye.KHR_MESH_QUANTIZATION:o[m]=new Kp;break;default:p.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function Rp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function St(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bp{constructor(n){this.parser=n,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,f=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let u;const g=new nt(16777215);f.color!==void 0&&g.setRGB(f.color[0],f.color[1],f.color[2],Nt);const m=f.range!==void 0?f.range:0;switch(f.type){case"directional":u=new xi(g),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Zs(g),u.distance=m;break;case"spot":u=new $s(g),u.distance=m,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,u.angle=f.spot.outerConeAngle,u.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return u.position.set(0,0,0),Xt(u,f),f.intensity!==void 0&&(u.intensity=f.intensity),u.name=t.createUniqueName(f.name||"light_"+n),a=Promise.resolve(u),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(f){return i._getNodeRef(t.cache,c,f)})}}class Cp{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(n,t,i){const a=[];n.color=new nt(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Nt),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,An))}return Promise.all(a)}}class Lp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class wp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Rt(r,r)}return Promise.all(a)}}class Pp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Dp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Ip{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,An)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Up{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class yp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(r[0],r[1],r[2],Nt),Promise.all(a)}}class Np{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class Fp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(r[0],r[1],r[2],Nt),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,An)),Promise.all(a)}}class Op{constructor(n){this.parser=n,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Bp{constructor(n){this.parser=n,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return St(this.parser,n,this.name)!==null?jt:null}extendMaterialParams(n,t){const i=St(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Gp{constructor(n){this.parser=n,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class Hp{constructor(n){this.parser=n,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class Vp{constructor(n){this.parser=n,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class Pa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){const f=a.byteOffset||0,u=a.byteLength||0,g=a.count,m=a.byteStride,p=new Uint8Array(c,f,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(g,m,p,a.mode,a.filter).then(function(S){return S.buffer}):o.ready.then(function(){const S=new ArrayBuffer(g*m);return o.decodeGltfBuffer(new Uint8Array(S),g,m,p,a.mode,a.filter),S})})}else return null}}class kp{constructor(n){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const u of a.primitives)if(u.mode!==Ft.TRIANGLES&&u.mode!==Ft.TRIANGLE_STRIP&&u.mode!==Ft.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],f={};for(const u in o)c.push(this.parser.getDependency("accessor",o[u]).then(g=>(f[u]=g,f[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(u=>{const g=u.pop(),m=g.isGroup?g.children:[g],p=u[0].count,S=[];for(const T of m){const R=new Zt,d=new ke,l=new fn,A=new ke(1,1,1),w=new js(T.geometry,T.material,p);for(let b=0;b<p;b++)f.TRANSLATION&&d.fromBufferAttribute(f.TRANSLATION,b),f.ROTATION&&l.fromBufferAttribute(f.ROTATION,b),f.SCALE&&A.fromBufferAttribute(f.SCALE,b),w.setMatrixAt(b,R.compose(d,l,A));for(const b in f)if(b==="_COLOR_0"){const B=f[b];w.instanceColor=new Qs(B.array,B.itemSize,B.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&T.geometry.setAttribute(b,f[b]);so.prototype.copy.call(w,T),this.parser.assignFinalMaterial(w),S.push(w)}return g.isGroup?(g.clear(),g.add(...S),g):S[0]}))}}const Eo="glTF",Zn=12,Da={JSON:1313821514,BIN:5130562};class Wp{constructor(n){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Zn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Eo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Zn,r=new DataView(n,Zn);let o=0;for(;o<a;){const c=r.getUint32(o,!0);o+=4;const f=r.getUint32(o,!0);if(o+=4,f===Da.JSON){const u=new Uint8Array(n,Zn+o,c);this.content=i.decode(u)}else if(f===Da.BIN){const u=Zn+o;this.body=n.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},f={},u={};for(const g in o){const m=rr[g]||g.toLowerCase();c[m]=o[g]}for(const g in n.attributes){const m=rr[g]||g.toLowerCase();if(o[g]!==void 0){const p=i.accessors[n.attributes[g]],S=Bn[p.componentType];u[m]=S.name,f[m]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(g){return new Promise(function(m,p){a.decodeDracoFile(g,function(S){for(const T in S.attributes){const R=S.attributes[T],d=f[T];d!==void 0&&(R.normalized=d)}m(S)},c,u,Nt,p)})})}}class Xp{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Kp{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}}class xo extends mc{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=c*2,u=c*3,g=a-t,m=(i-t)/g,p=m*m,S=p*m,T=n*u,R=T-u,d=-2*S+3*p,l=S-p,A=1-d,w=l-p+m;for(let b=0;b!==c;b++){const B=o[R+b+c],U=o[R+b+f]*g,N=o[T+b+c],_=o[T+b]*g;r[b]=A*B+w*U+d*N+l*_}return r}}const Yp=new fn;class qp extends xo{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return Yp.fromArray(r).normalize().toArray(r),r}}const Ft={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Bn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ia={9728:rn,9729:Ct,9984:Ga,9985:vi,9986:jn,9987:dn},Ua={33071:Ai,33648:Ba,10497:Ri},qi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ln={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$p={CUBICSPLINE:void 0,LINEAR:fo,STEP:pc},$i={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new co({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),e.DefaultMaterial}function En(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Xt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function jp(e,n,t){let i=!1,a=!1,r=!1;for(let u=0,g=n.length;u<g;u++){const m=n[u];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(a=!0),m.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],c=[],f=[];for(let u=0,g=n.length;u<g;u++){const m=n[u];if(i){const p=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):e.attributes.position;o.push(p)}if(a){const p=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):e.attributes.normal;c.push(p)}if(r){const p=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):e.attributes.color;f.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f)]).then(function(u){const g=u[0],m=u[1],p=u[2];return i&&(e.morphAttributes.position=g),a&&(e.morphAttributes.normal=m),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function Qp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jp(e){let n;const t=e.extensions&&e.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Zi(t.attributes):n=e.indices+":"+Zi(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+Zi(e.targets[i]);return n}function Zi(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function ar(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const th=new Zt;class nh{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Rp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const f=c.match(/Version\/(\d+)/);a=i&&f?parseInt(f[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return En(r,c,a),Xt(c,a),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(c)})).then(function(){for(const f of c.scenes)f.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let c=0,f=o.length;c<f;c++)n[o[c]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,c)=>{const f=this.associations.get(o);f!=null&&this.associations.set(c,f);for(const[u,g]of o.children.entries())r(g,c.children[u])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(ei.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=qi[a.type],c=Bn[a.componentType],f=a.normalized===!0,u=new c(a.count*o);return Promise.resolve(new Tn(u,o,f))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const c=o[0],f=qi[a.type],u=Bn[a.componentType],g=u.BYTES_PER_ELEMENT,m=g*f,p=a.byteOffset||0,S=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,T=a.normalized===!0;let R,d;if(S&&S!==m){const l=Math.floor(p/S),A="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+l+":"+a.count;let w=t.cache.get(A);w||(R=new u(c,l*S,a.count*S/g),w=new tc(R,S/g),t.cache.add(A,w)),d=new hc(w,f,p%S/g,T)}else c===null?R=new u(a.count*f):R=new u(c,p,a.count*f),d=new Tn(R,f,T);if(a.sparse!==void 0){const l=qi.SCALAR,A=Bn[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,b=a.sparse.values.byteOffset||0,B=new A(o[1],w,a.sparse.count*l),U=new u(o[2],b,a.sparse.count*f);c!==null&&(d=new Tn(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let N=0,_=B.length;N<_;N++){const x=B[N];if(d.setX(x,U[N*f]),f>=2&&d.setY(x,U[N*f+1]),f>=3&&d.setZ(x,U[N*f+2]),f>=4&&d.setW(x,U[N*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=T}return d})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let c=this.textureLoader;if(o.uri){const f=i.manager.getHandler(o.uri);f!==null&&(c=f)}return this.loadTextureImage(n,r,c)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],c=r.images[t],f=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[f])return this.textureCache[f];const u=this.loadImageSource(t,i).then(function(g){g.flipY=!1,g.name=o.name||c.name||"",g.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(g.name=c.uri);const p=(r.samplers||{})[o.sampler]||{};return g.magFilter=Ia[p.magFilter]||Ct,g.minFilter=Ia[p.minFilter]||dn,g.wrapS=Ua[p.wrapS]||Ri,g.wrapT=Ua[p.wrapT]||Ri,g.generateMipmaps=!g.isCompressedTexture&&g.minFilter!==rn&&g.minFilter!==Ct,a.associations.set(g,{textures:n}),g}).catch(function(){return null});return this.textureCache[f]=u,u}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(m=>m.clone());const o=a.images[n],c=self.URL||self.webkitURL;let f=o.uri||"",u=!1;if(o.bufferView!==void 0)f=i.getDependency("bufferView",o.bufferView).then(function(m){u=!0;const p=new Blob([m],{type:o.mimeType});return f=c.createObjectURL(p),f});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const g=Promise.resolve(f).then(function(m){return new Promise(function(p,S){let T=p;t.isImageBitmapLoader===!0&&(T=function(R){const d=new er(R);d.needsUpdate=!0,p(d)}),t.load(ei.resolveURL(m,r.path),T,void 0,S)})}).then(function(m){return u===!0&&c.revokeObjectURL(f),Xt(m,o),m.userData.mimeType=o.mimeType||eh(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),m});return this.sourceCache[n]=g,g}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const f=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,f)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new nc,Vi.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(c,f)),i=f}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new ic,Vi.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(c,f)),i=f}if(a||r||o){let c="ClonedMaterial:"+i.uuid+":";a&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let f=this.cache.get(c);f||(f=i.clone(),r&&(f.vertexColors=!0),o&&(f.flatShading=!0),a&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(c,f),this.associations.set(f,this.associations.get(i))),i=f}n.material=i}getMaterialType(){return co}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const c={},f=r.extensions||{},u=[];if(f[Ye.KHR_MATERIALS_UNLIT]){const m=a[Ye.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),u.push(m.extendParams(c,r,t))}else{const m=r.pbrMetallicRoughness||{};if(c.color=new nt(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){const p=m.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Nt),c.opacity=p[3]}m.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",m.baseColorTexture,An)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}r.doubleSided===!0&&(c.side=qt);const g=r.alphaMode||$i.OPAQUE;if(g===$i.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,g===$i.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mn&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Rt(1,1),r.normalTexture.scale!==void 0)){const m=r.normalTexture.scale;c.normalScale.set(m,m)}if(r.occlusionTexture!==void 0&&o!==Mn&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mn){const m=r.emissiveFactor;c.emissive=new nt().setRGB(m[0],m[1],m[2],Nt)}return r.emissiveTexture!==void 0&&o!==Mn&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,An)),Promise.all(u).then(function(){const m=new o(c);return r.name&&(m.name=r.name),Xt(m,r),t.associations.set(m,{materials:n}),r.extensions&&En(a,m,r),m})}createUniqueName(n){const t=rc.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(c){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(f){return ya(f,c,t)})}const o=[];for(let c=0,f=n.length;c<f;c++){const u=n[c],g=Jp(u),m=a[g];if(m)o.push(m.promise);else{let p;u.extensions&&u.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?p=r(u):p=ya(new ri,u,t),a[g]={primitive:u,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,c=[];for(let f=0,u=o.length;f<u;f++){const g=o[f].material===void 0?Zp(this.cache):this.getDependency("material",o[f].material);c.push(g)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(f){const u=f.slice(0,f.length-1),g=f[f.length-1],m=[];for(let S=0,T=g.length;S<T;S++){const R=g[S],d=o[S];let l;const A=u[S];if(d.mode===Ft.TRIANGLES||d.mode===Ft.TRIANGLE_STRIP||d.mode===Ft.TRIANGLE_FAN||d.mode===void 0)l=r.isSkinnedMesh===!0?new ac(R,A):new Ht(R,A),l.isSkinnedMesh===!0&&l.normalizeSkinWeights(),d.mode===Ft.TRIANGLE_STRIP?l.geometry=wa(l.geometry,ao):d.mode===Ft.TRIANGLE_FAN&&(l.geometry=wa(l.geometry,tr));else if(d.mode===Ft.LINES)l=new oc(R,A);else if(d.mode===Ft.LINE_STRIP)l=new sc(R,A);else if(d.mode===Ft.LINE_LOOP)l=new cc(R,A);else if(d.mode===Ft.POINTS)l=new lc(R,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(l.geometry.morphAttributes).length>0&&Qp(l,r),l.name=t.createUniqueName(r.name||"mesh_"+n),Xt(l,r),d.extensions&&En(a,l,d),t.assignFinalMaterial(l),m.push(l)}for(let S=0,T=m.length;S<T;S++)t.associations.set(m[S],{meshes:n,primitives:S});if(m.length===1)return r.extensions&&En(a,m[0],r),m[0];const p=new On;r.extensions&&En(a,p,r),t.associations.set(p,{meshes:n});for(let S=0,T=m.length;S<T;S++)p.add(m[S]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Fn(lo.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new or(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Xt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,c=[],f=[];for(let u=0,g=o.length;u<g;u++){const m=o[u];if(m){c.push(m);const p=new Zt;r!==null&&p.fromArray(r.array,u*16),f.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new fc(c,f)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],c=[],f=[],u=[],g=[];for(let m=0,p=a.channels.length;m<p;m++){const S=a.channels[m],T=a.samplers[S.sampler],R=S.target,d=R.node,l=a.parameters!==void 0?a.parameters[T.input]:T.input,A=a.parameters!==void 0?a.parameters[T.output]:T.output;R.node!==void 0&&(o.push(this.getDependency("node",d)),c.push(this.getDependency("accessor",l)),f.push(this.getDependency("accessor",A)),u.push(T),g.push(R))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f),Promise.all(u),Promise.all(g)]).then(function(m){const p=m[0],S=m[1],T=m[2],R=m[3],d=m[4],l=[];for(let w=0,b=p.length;w<b;w++){const B=p[w],U=S[w],N=T[w],_=R[w],x=d[w];if(B===void 0)continue;B.updateMatrix&&B.updateMatrix();const J=i._createAnimationTracks(B,U,N,_,x);if(J)for(let D=0;D<J.length;D++)l.push(J[D])}const A=new dc(r,void 0,l);return Xt(A,a),A})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let f=0,u=a.weights.length;f<u;f++)c.morphTargetInfluences[f]=a.weights[f]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],c=a.children||[];for(let u=0,g=c.length;u<g;u++)o.push(i.getDependency("node",c[u]));const f=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),f]).then(function(u){const g=u[0],m=u[1],p=u[2];p!==null&&g.traverse(function(S){S.isSkinnedMesh&&S.bind(p,th)});for(let S=0,T=m.length;S<T;S++)g.add(m[S]);if(g.userData.pivot!==void 0&&m.length>0){const S=g.userData.pivot,T=m[0];g.pivot=new ke().fromArray(S),g.position.x-=S[0],g.position.y-=S[1],g.position.z-=S[2],T.position.set(0,0,0),delete g.userData.pivot}return g})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",c=[],f=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return f&&c.push(f),r.camera!==void 0&&c.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){c.push(u)}),this.nodeCache[n]=Promise.all(c).then(function(u){let g;if(r.isBone===!0?g=new uc:u.length>1?g=new On:u.length===1?g=u[0]:g=new so,g!==u[0])for(let m=0,p=u.length;m<p;m++)g.add(u[m]);if(r.name&&(g.userData.name=r.name,g.name=o),Xt(g,r),r.extensions&&En(i,g,r),r.matrix!==void 0){const m=new Zt;m.fromArray(r.matrix),g.applyMatrix4(m)}else r.translation!==void 0&&g.position.fromArray(r.translation),r.rotation!==void 0&&g.quaternion.fromArray(r.rotation),r.scale!==void 0&&g.scale.fromArray(r.scale);if(!a.associations.has(g))a.associations.set(g,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const m=a.associations.get(g);a.associations.set(g,{...m})}return a.associations.get(g).nodes=n,g}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new On;i.name&&(r.name=a.createUniqueName(i.name)),Xt(r,i),i.extensions&&En(t,r,i);const o=i.nodes||[],c=[];for(let f=0,u=o.length;f<u;f++)c.push(a.getDependency("node",o[f]));return Promise.all(c).then(function(f){for(let g=0,m=f.length;g<m;g++){const p=f[g];p.parent!==null?r.add(Tp(p)):r.add(p)}const u=g=>{const m=new Map;for(const[p,S]of a.associations)(p instanceof Vi||p instanceof er)&&m.set(p,S);return g.traverse(p=>{const S=a.associations.get(p);S!=null&&m.set(p,S)}),m};return a.associations=u(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],c=n.name?n.name:n.uuid,f=[];ln[r.path]===ln.weights?n.traverse(function(p){p.morphTargetInfluences&&f.push(p.name?p.name:p.uuid)}):f.push(c);let u;switch(ln[r.path]){case ln.weights:u=ra;break;case ln.rotation:u=aa;break;case ln.translation:case ln.scale:u=ia;break;default:switch(i.itemSize){case 1:u=ra;break;case 2:case 3:default:u=ia;break}break}const g=a.interpolation!==void 0?$p[a.interpolation]:fo,m=this._getArrayFromAccessor(i);for(let p=0,S=f.length;p<S;p++){const T=new u(f[p]+"."+ln[r.path],t.array,m,g);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),o.push(T)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=ar(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof aa?qp:xo;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ih(e,n,t){const i=n.attributes,a=new uo;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],f=c.min,u=c.max;if(f!==void 0&&u!==void 0){if(a.set(new ke(f[0],f[1],f[2]),new ke(u[0],u[1],u[2])),c.normalized){const g=ar(Bn[c.componentType]);a.min.multiplyScalar(g),a.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const c=new ke,f=new ke;for(let u=0,g=r.length;u<g;u++){const m=r[u];if(m.POSITION!==void 0){const p=t.json.accessors[m.POSITION],S=p.min,T=p.max;if(S!==void 0&&T!==void 0){if(f.setX(Math.max(Math.abs(S[0]),Math.abs(T[0]))),f.setY(Math.max(Math.abs(S[1]),Math.abs(T[1]))),f.setZ(Math.max(Math.abs(S[2]),Math.abs(T[2]))),p.normalized){const R=ar(Bn[p.componentType]);f.multiplyScalar(R)}c.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}e.boundingBox=a;const o=new _c;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function ya(e,n,t){const i=n.attributes,a=[];function r(o,c){return t.getDependency("accessor",o).then(function(f){e.setAttribute(c,f)})}for(const o in i){const c=rr[o]||o.toLowerCase();c in e.attributes||a.push(r(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});a.push(o)}return _t.workingColorSpace!==Nt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Xt(e,n),ih(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?jp(e,n.targets,t):e})}const rh=["aria-label","aria-expanded"],ah={key:0,class:"action-caption","aria-live":"polite"},oh=["aria-hidden"],sh=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],ch={class:"sector-inner"},lh={class:"sector-label"},fh={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},dh=["d"],uh=["tabindex"],ph={class:"hub-label"},Na=28,hh=0,mh=268,In=124,Un=46,_h=5.2,ji=.34,Qi=1.45,gh={__name:"VRoidViewer",props:{farewell:Boolean,scan:{type:Number,default:1}},emits:["ready","failed"],setup(e,{emit:n}){const t=cn(null),i=n,a=e,r=new Rt(1,1);function o(E){E.uniforms.uScan={value:r},E.fragmentShader=`uniform vec2 uScan;
`+E.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
    if (uScan.x < 1.0) {
      float gap = uScan.x - gl_FragCoord.y / uScan.y;
      if (gap < -0.008) discard;
      float glow = 1.0 - smoothstep(0.0, 0.105, gap);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.56, 0.79, 1.0), glow);
      gl_FragColor.rgb += vec3(0.55) * exp(-abs(gap) * 74.0);
    }`)}const c=cn(null),f=cn(!0),u=cn(null),g=cn(!1),m=cn(-1),p=cn(""),S=cn(""),T=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,R=Math.PI/180,d=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5","upperLegL","lowerLegL","upperLegR","lowerLegR"],l=d.length,A=Object.fromEntries(d.map((E,F)=>[E,F])),w=new ke(1,0,0),b=new ke(0,1,0),B=new ke(0,0,1),U=mh/2,N=[{id:"bow",label:"点头",caption:"点点头，你好呀～",icon:Mc},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:Tc},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:Ac},{id:"kick",label:"踢腿",caption:"踢踢腿，活动一下～",icon:Rc},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:bc},{id:"wave",label:"挥手",caption:"下次见呀～",icon:Cc}];function _(E,F){const k=F*R;return[U+E*Math.cos(k),U+E*Math.sin(k)]}function x(){N.forEach((F,k)=>{const M=360/N.length,L=-90+k*M,j=M-_h,he=L-j/2,Ce=L+j/2;F.mid=L;const Pe=[];for(let bt=0;bt<=12;bt++)Pe.push(_(In,he+j*bt/12));for(let bt=12;bt>=0;bt--)Pe.push(_(Un,he+j*bt/12));F.clip=`polygon(${Pe.map(bt=>`${bt[0].toFixed(2)}px ${bt[1].toFixed(2)}px`).join(", ")})`;const[Ve,Lt]=_(In,he),[at,At]=_(In,Ce),[Ut,Ln]=_(Un,Ce),[gn,wn]=_(Un,he);F.rim=`M${Ve.toFixed(2)} ${Lt.toFixed(2)} A${In} ${In} 0 0 1 ${at.toFixed(2)} ${At.toFixed(2)} L${Ut.toFixed(2)} ${Ln.toFixed(2)} A${Un} ${Un} 0 0 0 ${gn.toFixed(2)} ${wn.toFixed(2)} Z`;const tn=(In+Un)/2-1,kt=L*R;F.mx=U+Math.cos(kt)*tn,F.my=U+Math.sin(kt)*tn})}x();let J,D,H,Y=null,q=null,Q=null,W=null,X=null,re=null,oe=null,De=null,Ie=null,_e=null,We=!1,ot=null,dt=null,Z=!1;const se={},le=new Array(l),Fe=new Float32Array(l*3).fill(NaN),ye=[],Oe=[],gt=[];let ze=!1,Ze=0,it=0,Ge={x:0,y:0},lt=0,C=0,rt=0,$e=0,Qe=0,Me=0,v=0,s=0,I=0,$=0,ee=0,K=0,Te=!1,ce=0,Le=1.6,Ue=0,ne=!1,ie=3.6,Se=-1,Ae=0;const de=[];let Be=null,P=0;function fe(){return{b:new Float32Array(l*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0,openPalm:0},reset(){this.b.fill(0);const E=this.ex;E.rootY=0,E.yaw=0,E.smile=0,E.blink=0,E.autoBlink=0,E.suppress=0,E.stretch=0,E.openPalm=0},add(E,F,k,M){const L=A[E];if(L===void 0)return;const j=L*3;this.b[j]+=F,this.b[j+1]+=k,this.b[j+2]+=M}}}const ae={id:"idle",out:fe(),sampleFn:ai,weight:1,t:0,fading:!1};function Ee(E,F,k){const M=E.b,L=F.b;for(let Ce=0;Ce<M.length;Ce++)M[Ce]+=L[Ce]*k;const j=E.ex,he=F.ex;j.rootY+=he.rootY*k,j.yaw+=he.yaw*k,j.smile+=he.smile*k,j.blink+=he.blink*k,j.autoBlink+=he.autoBlink*k,j.suppress+=he.suppress*k,j.stretch+=he.stretch*k,j.openPalm+=he.openPalm*k}function te(E,F,k){return E<F?F:E>k?k:E}function V(E){return E=te(E,0,1),E*E*(3-2*E)}function ge(E,F,k,M){return E<=0||E>=k+M?0:V(E/F)*(1-V((E-k)/M))}function Ne(E,F,k){const M=(E-F)/k;return M<=0||M>=1?0:M<.38?V(M/.38):M<.52?1:1-V((M-.52)/.48)}function ct(E){return E=te(E,0,1),E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2}function Je(E){const F=Math.sin(E*1.5),k=Math.sin(E*3+1.2)*.22;return Math.pow(Math.abs((F+1)/2),.7)*2-1+k*.15}function Ot(E){if(!Te){if(Le-=E,Le>0){Ue=0;return}Te=!0,ce=0}ce+=E;const F=ce/.17;if(F>=1){Te=!1,ce=0,Ue=0,ne?(ne=!1,Le=.24):(Le=2.4+Math.random()*3.2,ne=Math.random()<.16);return}F<.38?Ue=V(F/.38):F<.52?Ue=1:Ue=1-V((F-.52)/.48)}function Bt(E){if(Se<0){ie-=E,ie<=0&&(Se=0),Ae=0;return}Se+=E;const F=Se/.5;if(F>=1){Se=-1,ie=4+Math.random()*5,Ae=0;return}Ae=Math.sin(F*Math.PI*4)*(1-F)*(1-F)*.16}function ai(E,F,k){const M=k.out;M.reset();const L=T,j=Je(E),he=Math.sin(E*.62)*.65+Math.sin(E*.37+1.4)*.35,Ce=$,Pe=j*L;M.add("spine",Pe*.01,0,he*.02*L+s*.03),M.add("chest",-Pe*.02,he*.008*L,he*.01*L),M.add("neck",Pe*.006,0,-he*.008*L),M.add("head",Pe*.006,0,he*.012*L);const Ve=Math.sin(E*.29)*.05+Math.sin(E*.71+1.3)*.018,Lt=Math.sin(E*.37+.6)*.022+Math.sin(E*.83+2)*.008,at=Math.sin(E*.23+1.7)*.03,At=Math.sin(E*4.3+.6)*.004*L,Ut=Ve*L+s*.24,Ln=Lt*L-I*.13,gn=at*L+At;M.add("neck",Ln*.32,Ut*.34,gn*.3),M.add("head",Ln*.85+At*.5,Ut*.9,gn),Bt(F);const wn=Ae;M.add("earL",-.05*Ce,.02*Math.sin(E*2.1)*L+.1*Ce,.025*Math.sin(E*1.7)*L-.1*Ce-wn),M.add("earR",-.05*Ce,-.02*Math.sin(E*2.3)*L-.1*Ce,-.025*Math.sin(E*1.9+.5)*L+.1*Ce+wn*.75),M.add("upperArmL",0,-.02*Pe,-.012*Pe-.01*he*L+.03*Ce),M.add("upperArmR",0,.02*Pe,.012*Pe+.01*he*L-.03*Ce),M.add("lowerArmL",-.012*Pe,0,.02*Ce),M.add("lowerArmR",-.012*Pe,0,-.02*Ce);const tn=1.55*E+.67*Math.sin(1.1*E),kt=1.26*E+.5,bt=Ce+.45*Math.abs(s),zn=Ne(E,Tt,.55)-.46*Ne(E,Tt+.4,.54);E>Tt+.94&&(Tt=E+2.2+Math.random()*3.6),M.add("tail1",0,.08*Math.sin(tn),.04*Math.sin(kt)),M.add("tail2",0,.23*Math.sin(tn-.25)-.1*s,.12*Math.sin(kt-.26)+.09*bt),M.add("tail3",0,.16*Math.sin(tn-.55),.14*Math.sin(kt-.55)+.09*bt),M.add("tail4",0,.06*Math.sin(tn-.86),.15*Math.sin(kt-.95)+.13*zn),M.add("tail5",0,0,.17*Math.sin(kt-1.35)+.24*zn);const Xn=Math.sin(E*1.1-1)*L;M.add("hairL",0,Xn*.028,.018*Math.sin(E*.9+.4)*L+.02*Pe),M.add("hairR",0,Xn*.028,-.018*Math.sin(E*.9+.7)*L-.02*Pe),M.add("ribbon",-.05+Math.sin(E*1.6)*.04*L+.05*Ce,0,Math.sin(E*1.1+.5)*.035*L+.03*Ce),M.add("skirt",0,Math.sin(E*.62+.4)*.035*L,he*.015*L),Ot(F),M.ex.autoBlink=Ue,M.ex.rootY=Pe*.0035+Math.sin(E*1.1)*.0015*L+Ce*.004*Math.abs(Math.sin(E*3.4))}function Qt(E,F,k,M){const L=(E-F)/(E<F?k:M);return Math.exp(-L*L)}function Wn(E){return-.1*Qt(E,.22,.14,.16)+Qt(E,.66,.25,.34)+.59*Qt(E,1.48,.23,.32)-.06*Qt(E,2.06,.19,.29)}function oi(E,F,k){const M=k.out;M.reset();const L=ge(E,.42,1.94,.76),j=Wn(E)*T,he=Wn(E-.055)*T,Ce=Wn(E-.13)*T,Pe=.68*Ce+.32*L*T,Ve=Math.sin(E*2.6)*L*T;M.add("head",15*R*j,0,.032*Ve),M.add("neck",6*R*he,-.018*Ve,-.012*Ve),M.add("chest",2.6*R*Pe,0,.009*Ve),M.add("spine",1.8*R*Pe,0,.006*Ve);const Lt=.23*(he-j),at=.19*(Ce-j)-.055*he;M.add("earL",Lt,.024*Ve,-.075*he),M.add("earR",Lt,-.024*Ve,.068*Ce),M.add("hairL",at,0,.035*Ce+.015*Ve),M.add("hairR",at,0,-.035*Ce+.015*Ve),M.add("ribbon",.08*(Ce-he),0,.02*Ve),M.add("skirt",0,.024*Ve,.012*Pe),M.add("tail2",0,.09*Ve,.14*Pe),M.add("tail4",0,0,-.11*Ce),M.ex.smile=.55*L,M.ex.blink=.95*Qt(E,.6,.085,.14),M.ex.suppress=L}function si(E,F,k){const M=k.out;M.reset();const L=ge(E,.45,2.7,.65);if(L<=0){M.ex.suppress=.5;return}const j=Math.sin(E*2.1)*L;M.add("spine",0,.02*L,4*R*L+.03*j),M.add("chest",-3*R*L,0,.02*j),M.add("neck",.03*L,0,-.05*L),M.add("head",5*R*L,2*R*L,-10*R*L+.035*j),M.add("earL",0,14*R*L+.07*j,-4*R*L),M.add("earR",0,-14*R*L-.07*j,4*R*L),M.add("upperArmL",0,-.1*L,12*R*L),M.add("upperArmR",0,.1*L,-12*R*L),M.add("lowerArmL",-25*R*L,-.25*L,.1*L),M.add("lowerArmR",-25*R*L,.25*L,-.1*L),M.add("handL",0,0,.2*L),M.add("handR",0,0,-.2*L),M.add("tail2",0,.14*j,.18*L),M.add("tail4",0,0,.25*L),M.ex.smile=.9*L,M.ex.blink=.28*L,M.ex.suppress=.95*L,M.ex.rootY=-.004*L+.007*L*Math.pow(Math.abs(Math.sin(E*2)),2)}function Jt(E,F,k){const M=k.out;M.reset();const L=te((E-ji)/Qi,0,1);M.ex.yaw=Math.PI*2*ct(L);const j=Math.sin(Math.PI*L),he=Math.sin(Math.PI*te(L,0,1))*(L>0&&L<1?1:0),Ce=V(L/.22)*(1-V((L-.76)/.24)),Pe=V((E-.04)/.24)*(1-V((E-.3)/.1)),Ve=V((E-(ji+Qi-.06))/.16)*(1-V((E-(ji+Qi+.08))/.4));M.add("upperArmL",0,-.1*Ce,27*R*Ce+.08*j),M.add("upperArmR",0,.1*Ce,-27*R*Ce-.08*j),M.add("lowerArmL",0,0,-6*R*Ce),M.add("lowerArmR",0,0,6*R*Ce),M.add("handL",0,0,12*R*Ce),M.add("handR",0,0,-12*R*Ce),M.add("spine",-.05*j,-.16*Pe,.1*Pe),M.add("chest",-.03*j,-.06*Pe,0),M.add("head",-.06*j,.1*he,.05*j),M.add("earL",0,0,-.16*j-.22*he),M.add("earR",0,0,.16*j+.22*he),M.add("skirt",0,-.3*he+.12*Pe,0),M.add("hairL",0,-.36*he+.1*Pe,-.16*j-.08*Pe),M.add("hairR",0,-.36*he+.1*Pe,.16*j+.08*Pe),M.add("tail2",0,.14*Pe,.16*Pe-.25*j+.2*Ve),M.add("tail4",0,0,-.34*j),M.add("ribbon",-.2*j,-.3*he,0),M.ex.rootY=.055*j-.036*Pe-.03*Ve,M.ex.stretch=.035*j-.04*(Pe+Ve),M.ex.smile=.55*Math.max(j,Pe*.5),M.ex.suppress=.8*j}function bn(E,F,k){const M=(E-F)/k;return M<=0||M>=1?[0,0]:[Math.sin(Math.PI*M),V(M/.25)*(1-V((M-.3)/.22))]}function ci(E,F,k){const M=k.out;M.reset();const L=ge(E,.4,2.55,.65);if(L<=0){M.ex.suppress=.5;return}const[j,he]=bn(E,.42,.72),[Ce,Pe]=bn(E,1.48,.72),Ve=j*L,Lt=Ce*L,at=Math.max(Ve,Lt),At=Ve-Lt,Ut=Math.sin(E*6.4)*L;M.add("upperLegL",-.58*Ve,0,.22*Ve),M.add("lowerLegL",(he-.08*j)*L,0,0),M.add("upperLegR",-.58*Lt,0,-.22*Lt),M.add("lowerLegR",(Pe-.08*Ce)*L,0,0),M.add("spine",.07*L+.06*at,0,.05*At),M.add("chest",.05*L+.05*at,0,.04*At),M.add("neck",.08*at,0,-.04*At),M.add("head",.1*L+.16*at,.05*At,.06*At),M.add("earL",-8*R*at,.05*Ut,-.06*at),M.add("earR",-8*R*at,.05*Ut,.06*at),M.add("skirt",-.1*at,.05*At,0),M.add("hairL",.06*at,.05*Ut,-.05*at+.04*At),M.add("hairR",.06*at,.05*Ut,.05*at+.04*At),M.add("ribbon",-.1*at,0,.06*Ut),M.add("tail2",0,.22*At,.23*at),M.add("tail4",0,0,-.32*at),M.ex.smile=.7*L,M.ex.suppress=.85*L,M.ex.rootY=.008*at-.002*L,M.ex.stretch=.02*at}function li(E,F,k){const M=k.out;M.reset();const L=ge(E,.42,2.7,.7);if(L<=0){M.ex.suppress=.5;return}const j=Math.sin((E-.42)*6.4)*Math.exp(-Math.max(0,E-.42)*2.2)*L,he=Math.sin(E*2.4)*L;M.add("spine",0,.05*L,-6*R*L+.03*he),M.add("chest",0,0,-.08*L),M.add("neck",.02*L,-.05*L,-.1*L),M.add("head",5*R*L,-6*R*L,-16*R*L+.05*j),M.add("earL",0,10*R*L+.08*j,-18*R*L+.05*j),M.add("earR",0,-8*R*L-.08*j,4*R*L+.03*j),M.add("upperArmL",0,-.3*L,-.1*L),M.add("upperArmR",0,.3*L,.1*L),M.add("lowerArmL",-.35*L,-.45*L,-.35*L),M.add("lowerArmR",-.35*L,.45*L,.35*L),M.add("handL",0,0,.25*L),M.add("handR",0,0,-.25*L),M.add("ribbon",-12*R*L+.05*j,0,.04*j),M.add("skirt",0,.1*j,0),M.add("hairL",0,0,.05*j),M.add("hairR",0,0,.05*j),M.add("tail3",0,-.16*L,.16*L),M.add("tail5",0,0,.42*L+.2*j);const Ce=Ne(E,.62,.2)+Ne(E,.94,.22);M.ex.blink=Math.min(1,Ce),M.ex.suppress=.95*L,M.ex.smile=.8*L,M.ex.rootY=.008*L*Math.abs(Math.sin(E*2.2))-.005*L}function Cn(E,F,k){const M=k.out;M.reset();const L=ge(E,.68,2.54,.73),j=ge(E-.46,.32,1.77,.32),he=(E-.62)*Math.PI*3,Ce=Math.sin(he)*j;M.ex.openPalm=V((L-.12)/.73),M.add("upperArmL",-150*R*L,30*R*L,(37*L+2*Ce)*R),M.add("lowerArmL",0,0,(L+15*Ce)*R),M.add("handL",0,0,9*R*Math.sin(he-.55)*j),M.add("spine",0,0,R*(2*L-Ce)),M.add("head",0,-3*R*L,-7*R*L),M.add("tail2",0,-.24*L,.19*L),M.add("tail3",0,.14*j*Math.sin(he*.5),.13*L),M.add("tail5",0,0,.32*L+.32*j*Math.sin(he*.5-1)),M.ex.smile=L,M.ex.suppress=.8*L}const fi={wave:{duration:3.3,fadeIn:.16,fadeOut:.18,sample:Cn,spin:!1,caption:"下次见呀～"},bow:{duration:2.7,fadeIn:.2,fadeOut:.3,sample:oi,spin:!1,caption:"点点头，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:si,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:Jt,spin:!0,caption:"转个圈圈～"},kick:{duration:3.3,fadeIn:.18,fadeOut:.3,sample:ci,spin:!1,caption:"踢踢腿，活动一下～"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:li,spin:!1,caption:"歪头看着你～"}};function mn(E,F=!1){const k=fi[E];if(!k||!Z)return!1;for(const L of de)if(!L.fading){if(L.spin){const j=L.out.ex.yaw;lt+=j,C+=j,L.spin=!1,L.out.ex.yaw=0}L.fading=!0}const M={id:E,automatic:F,out:fe(),sampleFn:k.sample,t:0,weight:0,fading:!1,spin:!!k.spin,fadeIn:k.fadeIn,fadeOut:k.fadeOut,duration:k.duration};return de.push(M),Be=M,S.value=E,clearTimeout(P),p.value=F?"":k.caption,F||(P=window.setTimeout(()=>{p.value===k.caption&&(p.value="")},Math.max(900,k.duration*1e3-650))),!0}function di(E){for(let F=de.length-1;F>=0;F--){const k=de[F];if(k.t+=E,k.fading)k.weight=Math.max(0,k.weight-E/.24),k.weight<=0&&(k.out.reset(),de.splice(F,1));else{const M=V(k.t/k.fadeIn),L=V((k.duration-k.t)/k.fadeOut);k.weight=Math.min(M,L),k.t>=k.duration&&(de.splice(F,1),Be===k&&(Be=null,S.value=""))}}}function ui(){g.value||!Z||(g.value=!0,m.value=-1)}function _n(){if(!g.value)return;g.value=!1,m.value=-1;const E=c.value;E&&document.activeElement&&E.contains(document.activeElement)&&document.activeElement.blur()}function pi(){g.value?_n():(ui(),Io(()=>{const E=c.value&&c.value.querySelector(".sector");E&&document.activeElement===t.value&&E.focus()}))}function hi(E){m.value=E}function Pi(E){m.value===E&&(m.value=-1)}function Di(E){_n(),mn(E)}function Ii(E){if(E.key==="Escape"){g.value&&(E.stopPropagation(),_n());return}(E.key==="Enter"||E.key===" ")&&E.target===t.value&&(E.preventDefault(),pi())}function h(E){if(!g.value)return;const F=c.value;F&&F.contains(E.target)||_n()}Mo(()=>{try{z()}catch{Re();return}pe(),He(),G(),window.addEventListener("pointerdown",h,!0),K=0,_e=requestAnimationFrame(vt)});function y(E){const F=new Set,k=new Set;E.traverse(M=>{if(!M.isMesh)return;M.geometry&&F.add(M.geometry),M.skeleton&&F.add(M.skeleton);const L=Array.isArray(M.material)?M.material:[M.material];for(const j of L)if(!(!j||F.has(j))){for(const he of Object.values(j))he?.isTexture&&(F.add(he),typeof ImageBitmap<"u"&&he.image instanceof ImageBitmap&&k.add(he.image));F.add(j)}});for(const M of F)M.dispose();for(const M of k)M.close()}To(()=>{We=!0,_e!==null&&cancelAnimationFrame(_e),_e=null,clearTimeout(P),window.removeEventListener("pointerdown",h,!0),De&&De.disconnect(),De=null,Ie&&Ie.disconnect(),Ie=null,Xe(),Vt(),Y&&J&&(J.remove(Y),y(Y),Y=null),W&&(W=null),re&&J&&(J.remove(re),re.geometry.dispose(),oe&&oe.map&&oe.map.dispose(),oe&&oe.dispose(),re=null,oe=null),H&&(H.dispose(),H.forceContextLoss(),H.domElement.remove(),H=null),J=null,D=null,Z=!1;for(const E of Object.keys(se))delete se[E];le.fill(null),ye.length=0,Oe.length=0,gt.length=0,de.length=0,Be=null});function z(){J=new gc,D=new Fn(Na,1,.2,20),D.position.set(0,.8,3.2),H=new Mp({alpha:!0,antialias:!0,powerPreference:"high-performance"}),H.setSize(200,200),H.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),H.setClearColor(0,0),H.outputColorSpace=An,H.toneMapping=Gt,H.shadowMap.enabled=!1,t.value&&t.value.appendChild(H.domElement),J.add(new vc(16774894,9411512,1.15));const E=new xi(16775408,2.1);E.position.set(1.2,2.4,3.2),J.add(E);const F=new xi(13623551,.75);F.position.set(-2,1,1.8),J.add(F);const k=new xi(16777215,1.3);k.position.set(-.6,1.8,-2.6),J.add(k)}function G(){t.value&&(De=new ResizeObserver(()=>O()),De.observe(t.value),"IntersectionObserver"in window&&(Ie=new IntersectionObserver(E=>{We||u.value||E.forEach(F=>{K=0,F.isIntersecting?_e===null&&(_e=requestAnimationFrame(vt)):_e!==null&&(cancelAnimationFrame(_e),_e=null)})},{rootMargin:"120px 0px"}),Ie.observe(t.value)))}function O(){if(!t.value||!H||!D)return;const E=Math.max(1,t.value.clientWidth),F=Math.max(1,t.value.clientHeight);H.setSize(E,F),r.y=H.domElement.height,D.aspect=E/F,X&&be(X),D.updateProjectionMatrix()}function pe(){const E=new Ap;xc().then(F=>{if(!We)try{E.parse(F,"",k=>{if(We){y(k.scene);return}try{ve(k)}catch(M){Re(M)}},Re)}catch{Re()}}).catch(F=>{We||Re()})}function ve(E){W=E.scene,W.updateMatrixWorld(!0),Y=new On,q=new On,Q=new On,Y.add(q),q.add(Q),Q.add(W),J.add(Y);const F=new uo;Fe.fill(NaN),W.traverse(j=>{if(j.isBone&&Object.hasOwn(A,j.name)){const he=new fn;j.getWorldQuaternion(he);const Ce={node:j,rest:j.quaternion.clone(),B:he,conjB:he.clone().invert()};se[j.name]=Ce,le[A[j.name]]=Ce,j.matrixAutoUpdate=!1}if(j.isMesh&&j.geometry&&(j.geometry.boundingBox||j.geometry.computeBoundingBox(),j.geometry.boundingBox&&F.union(j.geometry.boundingBox)),j.isSkinnedMesh){j.frustumCulled=!1;const he=j.morphTargetDictionary;he&&(he.blink!==void 0&&ye.push({mesh:j,index:he.blink}),he.openPalm!==void 0&&gt.push({mesh:j,index:he.openPalm}),he.smile!==void 0&&Oe.push({mesh:j,index:he.smile})),(Array.isArray(j.material)?j.material:[j.material]).forEach(Pe=>{Pe&&(Pe.onBeforeCompile=o,"roughness"in Pe&&(Pe.roughness=Math.max(Pe.roughness,.82)),"metalness"in Pe&&(Pe.metalness=0))})}}),F.isEmpty()&&F.set(new ke(-.34,0,-.34),new ke(.34,1.46,.34)),X={top:F.max.y+.15,bottom:F.min.y-.03,centerX:(F.min.x+F.max.x)/2,halfWidth:Math.max(Math.abs(F.min.x),Math.abs(F.max.x))+.06};const k=document.createElement("canvas");k.width=k.height=128;const M=k.getContext("2d"),L=M.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(22, 26, 42, 0.62)"),L.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),L.addColorStop(1,"rgba(22, 26, 42, 0)"),M.fillStyle=L,M.fillRect(0,0,128,128),oe=new Mn({map:new Sc(k),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),re=new Ht(new lr(.8,.8),oe),re.rotation.x=-Math.PI/2,re.position.set(.01,F.min.y+.004,.03),J.add(re),O(),$e=0,Qe=0,Me=0,v=0,s=0,I=0,rt=0,lt=0,C=0,Le=1.2+Math.random()*1.8,ie=3+Math.random()*2.5,Z=!0,It(0),H.render(J,D),f.value=!1,i("ready"),ue()}function ue(){a.farewell?!Be&&!g.value&&!ze&&mn("wave",!0):Be?.automatic&&(Be.fading=!0,Be=null,S.value="")}Ao(()=>a.farewell,ue);function be(E){const F=(E.top-E.bottom)/2,k=(E.top+E.bottom)/2,M=Math.tan(lo.degToRad(Na)/2),L=D.aspect||1,he=Math.max(F/M,E.halfWidth/(M*L))*1.02;D.position.set(E.centerX,k,he),D.lookAt(E.centerX,k,0),D.near=Math.max(.2,he-1.6),D.far=he+4}function Re(E){We||(_e!==null&&cancelAnimationFrame(_e),_e=null,Ie?.disconnect(),f.value=!1,u.value="角色模型加载失败，请刷新重试",i("failed"))}function He(){const E=H.domElement;E.style.touchAction="none",ot={pointerdown:F=>{if(!g.value&&!(F.pointerType==="mouse"&&F.button!==0)){ze=!0,Ze=0,it=performance.now(),rt=0,Ge={x:F.clientX,y:F.clientY};try{E.setPointerCapture(F.pointerId)}catch{}}},pointermove:F=>{if(Z){if(ze){const k=F.clientX-Ge.x,M=F.clientY-Ge.y;Ze+=Math.abs(k)+Math.abs(M),rt=k*.007,lt+=rt,Ge={x:F.clientX,y:F.clientY}}else if(F.pointerType==="mouse"){const k=E.getBoundingClientRect();if(k.width<=0||k.height<=0)return;$e=te((F.clientX-(k.left+k.width/2))/(k.width/2),-1,1),Qe=te(-(F.clientY-(k.top+k.height/2))/(k.height/2),-1,1)}}},pointerup:F=>{if(ze){ze=!1;try{E.releasePointerCapture(F.pointerId)}catch{}Ze<7&&performance.now()-it<500&&pi()}},pointercancel:()=>{ze=!1},pointerenter:F=>{F.pointerType},pointerleave:()=>{ze=!1,$e=0,Qe=0}},Object.entries(ot).forEach(([F,k])=>E.addEventListener(F,k))}function Xe(){if(!ot||!H){ot=null;return}const E=H.domElement;Object.entries(ot).forEach(([F,k])=>E.removeEventListener(F,k)),ot=null}const we=new fn,et=new fn,mt=new fn,ut=new fn,tt=new fn;function Mt(E){if(g.value){const k=m.value;if(k>=0){const M=N[k].mid*R;Me=te(Math.cos(M)*.95,-1,1),v=te(-Math.sin(M)*.85+.12,-1,1)}else Me=0,v=.12}else Me=$e,v=Qe;const F=E>0?1-Math.exp(-9*E):0;s+=(Me-s)*F,I+=(v-I)*F,$+=((g.value?1:0)-$)*(E>0?1-Math.exp(-8*E):0)}const xe=[{yawLimit:.09,bendLimit:.05,drag:.01,speed:18},{yawLimit:.26,bendLimit:.12,drag:.032,speed:15},{yawLimit:.19,bendLimit:.15,drag:.018,speed:12},{yawLimit:.11,bendLimit:.18,drag:.008,speed:10},{yawLimit:.05,bendLimit:.24,drag:.004,speed:8}].map((E,F)=>({...E,offset:A["tail"+(F+1)]*3,sweep:0,curl:0,sweepV:0,curlV:0}));let Tt=3.8,qe=null;function Dt(E,F,k){const M=qe===null,L=M?0:k-qe;qe=k;const j=F>0?te(Math.atan2(Math.sin(L),Math.cos(L))/F,-6,6):0,he=Math.ceil(F*120),Ce=he?F/he:0;for(let Pe=0;Pe<xe.length;Pe++){const Ve=xe[Pe],{offset:Lt,speed:at,yawLimit:At,bendLimit:Ut,drag:Ln}=Ve,gn=E[Lt+2],wn=Pe?E[xe[Pe-1].offset+2]:0,tn=Pe+1<xe.length?E[xe[Pe+1].offset+2]:gn,kt=.5*gn+.25*(wn+tn),bt=At*Math.tanh((E[Lt+1]-Ln*j)/At)*T,zn=Ut*Math.tanh(kt/Ut)*T;M&&(Ve.sweep=bt,Ve.curl=zn);for(let Xn=0;Xn<he;Xn++)Ve.sweepV+=((bt-Ve.sweep)*at-1.5*Ve.sweepV)*at*Ce,Ve.curlV+=((zn-Ve.curl)*at-1.5*Ve.curlV)*at*Ce,Ve.sweep+=Ve.sweepV*Ce,Ve.curl+=Ve.curlV*Ce}for(const Pe of xe){const{offset:Ve}=Pe;E[Ve]=.49*Pe.curl,E[Ve+1]=Pe.sweep,E[Ve+2]=.87*Pe.curl}}function It(E){Mt(E),di(E),ae.sampleFn(ee,E,ae);const F=ae.out;let k=0;for(const L of de)L.sampleFn(L.t,E,L),Ee(F,L.out,L.weight),L.spin&&!L.fading&&(k+=L.out.ex.yaw);!ze&&Math.abs(rt)>4e-4&&(lt+=rt*(E*60)),rt*=Math.pow(.88,E*60),Math.abs(rt)<4e-4&&(rt=0);const M=E>0?1-Math.exp(-6*E):1;if(C+=(lt-C)*M,a.scan<1){const L=Ne(a.scan,.78,.22);F.add("hairL",0,0,-.065*L),F.add("hairR",0,0,.065*L),F.add("skirt",.035*L,0,0),F.add("tail3",0,0,.23*L)}Dt(F.b,E,C+k),en(F),sn(F),st(F,k)}function en(E){const F=E.b;for(let k=0,M=0;k<l;k++,M+=3){const L=le[k];if(!L)continue;const j=F[M],he=F[M+1],Ce=F[M+2];if(!(Fe[M]===j&&Fe[M+1]===he&&Fe[M+2]===Ce)){if(Fe[M]=j,Fe[M+1]=he,Fe[M+2]=Ce,j===0&&he===0&&Ce===0){L.node.quaternion.copy(L.rest),L.node.updateMatrix();continue}we.setFromAxisAngle(w,j),et.setFromAxisAngle(b,he),mt.setFromAxisAngle(B,Ce),ut.copy(we).multiply(et).multiply(mt),tt.copy(L.conjB).multiply(ut).multiply(L.B),L.node.quaternion.copy(ut.copy(L.rest).multiply(tt)),L.node.updateMatrix()}}}function sn(E){const F=te(E.ex.openPalm,0,1);for(const j of gt)j.mesh.morphTargetInfluences&&(j.mesh.morphTargetInfluences[j.index]=F);const k=te(E.ex.smile,0,1),M=te(E.ex.suppress,0,1),L=te(hh+E.ex.autoBlink*(1-M)+E.ex.blink,0,1);for(const j of ye)j.mesh.morphTargetInfluences&&(j.mesh.morphTargetInfluences[j.index]=L);for(const j of Oe)j.mesh.morphTargetInfluences&&(j.mesh.morphTargetInfluences[j.index]=k)}function st(E,F){const k=1+te(E.ex.stretch,-.15,.15);r.x=a.scan,Y.position.y=E.ex.rootY;const M=1/Math.sqrt(k);if(q.scale.set(M,k,M),Q.rotation.y=C+F,re&&oe){const L=te(E.ex.rootY/.16,0,1);re.scale.setScalar(1-L*.3),oe.opacity=.36*(1-L*.55)*V(a.scan*5)}}function vt(E){_e=requestAnimationFrame(vt),K||(K=E);const F=Math.min(Math.max((E-K)/1e3,0),.05);K=E,!(!H||!J||!D)&&(typeof document<"u"&&document.hidden||a.scan===0&&r.x===0||(ee+=F,Z&&(It(F),H.render(J,D))))}function Vt(){dt&&typeof window<"u"&&window.__VRoidViewer===dt&&delete window.__VRoidViewer,dt=null}return(E,F)=>(Pn(),Kn("div",{ref_key:"container",ref:t,class:mi(["vroid-viewer",{"is-ready":!f.value&&!u.value,"wheel-open":g.value,"has-caption":!!p.value}]),role:"button",tabindex:"0","aria-label":g.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":g.value,onKeydown:Ii},[dr(Co,{name:"caption"},{default:Ro(()=>[p.value?(Pn(),Kn("div",ah,Ui(p.value),1)):bo("",!0)]),_:1}),Wt("div",{class:mi(["wheel-layer",{open:g.value}]),"aria-hidden":!g.value},[Wt("div",{ref_key:"wheelEl",ref:c,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[F[1]||(F[1]=Wt("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(Pn(),Kn(ur,null,pr(N,(k,M)=>Wt("button",{key:k.id,type:"button",class:mi(["sector",{hot:m.value===M}]),role:"menuitem","aria-label":k.label+"："+k.caption,tabindex:g.value?0:-1,style:Lo({clipPath:k.clip,"--mx":k.mx+"px","--my":k.my+"px","--d":M*42+"ms","--i":M}),onPointerenter:L=>hi(M),onFocus:L=>hi(M),onBlur:L=>Pi(M),onClick:hr(L=>Di(k.id),["stop"])},[F[0]||(F[0]=Wt("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),Wt("span",ch,[(Pn(),wo(Po(k.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),Wt("span",lh,Ui(k.label),1)])],46,sh)),64)),(Pn(),Kn("svg",fh,[(Pn(),Kn(ur,null,pr(N,(k,M)=>Wt("path",{key:k.id,d:k.rim,class:mi(["rim-wedge",{hot:m.value===M}])},null,10,dh)),64))])),Wt("button",{type:"button",class:"hub","aria-label":"关闭动作转盘",tabindex:g.value?0:-1,onClick:hr(_n,["stop"])},[dr(Do(Lc),{size:23,"stroke-width":1.75,class:"hub-paw","aria-hidden":"true"}),Wt("span",ph,Ui(m.value>=0?N[m.value].label:"动作"),1)],8,uh)],512)],10,oh)],42,rh))}},Th=Ec(gh,[["__scopeId","data-v-b8e923cf"]]);export{Th as default};
