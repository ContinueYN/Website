import{b as yt,o as Kr,e as Yr,f as ra,g as Ot,k as Xe,B as hn,u as ln,t as jt,v as li,y as ci,C as Ea,J as xa,H as bn,A as Ma,D as oa,F as sa,I as Fo,w as Oo,j as Bo,T as Go,K as Ho,z as Mi,q as Vo,n as ko}from"./vendor-Cn4i2QXC.js";import{Z as Qt,aj as Wo,N as Wt,S as Pn,d as Nt,y as at,f as qr,M as tn,a6 as We,ah as zo,e as mt,w as dt,c8 as Ta,b as $r,W as Aa,d0 as en,C as gt,ap as _n,H as Sn,D as Jt,B as Bt,g as Xn,ca as Gt,d1 as Xo,cf as hi,cg as Ra,d2 as Ko,K as zt,O as ma,ae as pt,G as Yo,V as bt,U as kn,X as qo,a8 as Hi,c as cn,a0 as Vn,a1 as Kn,_ as di,$ as Dn,J as Pi,ch as $o,bT as Zo,bi as ui,L as wt,an as Di,aD as Hn,b3 as ba,aG as jo,aH as Qo,a3 as ti,d3 as Jo,d4 as es,d5 as ts,d6 as ns,aI as is,aJ as as,aK as rs,aL as os,aM as ss,aN as ls,aO as cs,aP as fs,aQ as ds,aR as us,a4 as ps,am as Zr,ao as Ii,aq as Ri,ar as ri,as as jr,at as fn,au as hs,av as ms,aw as _a,ax as _s,ay as ga,az as gs,aA as vs,aB as Ss,ag as Es,af as Je,d7 as xs,d8 as Ms,d9 as un,cT as wn,P as bi,c4 as Ts,aW as dn,h as oi,aE as gn,c6 as As,bk as Qr,bj as Jr,bh as eo,bd as Ui,b7 as to,b8 as no,da as io,Y as va,b9 as Rs,ba as bs,bb as Cs,bc as Ls,al as ao,be as ws,bf as Ps,bg as Ds,bl as Vi,bm as ki,bn as Wi,bo as zi,bp as Ca,bq as La,br as wa,bs as Pa,bt as Da,bu as Ia,bv as Ua,bw as ya,bx as Na,by as Fa,bz as Oa,bA as Ba,bB as Ga,bC as Ha,bD as Va,bE as ka,bF as Wa,bG as za,bH as Xa,bI as Ka,bJ as Ya,bK as qa,bL as $a,bM as Za,bN as ja,bO as Qa,db as Ja,dc as er,bP as tr,bQ as nr,bR as ir,bS as ar,a$ as Is,b0 as Us,b1 as ys,b2 as Ns,b4 as Fs,b5 as Os,b6 as Bs,aS as Gs,aT as rr,aU as Hs,a_ as Ci,a2 as Vs,aX as or,aY as sr,aZ as lr,cW as ro,dd as ks,de as Ut,ab as yi,cM as Ws,cQ as zs,df as oo,cU as Sa,dg as la,c7 as so,x as lo,cV as Xs,dh as co,u as fo,t as uo,s as po,r as ho,q as mo,p as _o,aF as cr,aC as go,a9 as Xi,aa as Ki,ci as Ks,cj as Ys,di as fr,dj as qs,cH as pi,cI as Yn,E as Ln,dk as $s,dl as Zs,cc as js,cd as Qs,ce as Js,v as ca,cE as el,cD as tl,cC as nl,dm as il,dn as fa,dp as vo,dq as al,dr as fi,ds as So,bW as nn,m as rl,j as ol,k as Li,dt as sl,a7 as mn,c9 as ll,cJ as Eo,cY as cl,du as fl,cX as dl,c1 as ul,Q as Yi,b$ as pl,bV as xo,dv as hl,dw as ml,dx as _l,dy as gl,dz as vl,dA as Sl,dB as Wn,cl as Mo,dC as El,dD as xl,dE as Ml,dF as Tl,dG as To,cR as Al,dH as dr,dI as ur,dJ as pr,dK as Rl,dL as Ao,cL as bl,a as Cl,n as Ll,dM as wl}from"./three.core-C88pd4xn.js";import{_ as Ro,c as Pl,f as Dl,d as Il}from"./index-Cy3qrkBr.js";import{f as bo,X as Ul,G as yl,d as hr,I as Nl,g as Fl,h as Ol,R as Bl,F as Gl,i as Hl,j as Vl}from"./lucide-xJR71AG3.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Co(){let e=null,n=!1,t=null,i=null;function r(a,o){t(a,o),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function kl(e){const n=new WeakMap;function t(c,d){const u=c.array,g=c.usage,m=u.byteLength,p=e.createBuffer();e.bindBuffer(d,p),e.bufferData(d,u,g),c.onUploadCallback();let v;if(u instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=e.SHORT;else if(u instanceof Uint32Array)v=e.UNSIGNED_INT;else if(u instanceof Int32Array)v=e.INT;else if(u instanceof Int8Array)v=e.BYTE;else if(u instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function i(c,d,u){const g=d.array,m=d.updateRanges;if(e.bindBuffer(u,c),m.length===0)e.bufferSubData(u,0,g);else{m.sort((v,E)=>v.start-E.start);let p=0;for(let v=1;v<m.length;v++){const E=m[p],D=m[v];D.start<=E.start+E.count+1?E.count=Math.max(E.count,D.start+D.count-E.start):(++p,m[p]=D)}m.length=p+1;for(let v=0,E=m.length;v<E;v++){const D=m[v];e.bufferSubData(u,D.start*g.BYTES_PER_ELEMENT,g,D.start,D.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d&&(e.deleteBuffer(d.buffer),n.delete(c))}function o(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const g=n.get(c);(!g||g.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,d));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,d),u.version=c.version}}return{get:r,remove:a,update:o}}var Wl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zl=`#ifdef USE_ALPHAHASH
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
#endif`,Xl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ql=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$l=`#ifdef USE_AOMAP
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
#endif`,Zl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jl=`#ifdef USE_BATCHING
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
#endif`,Ql=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ec=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nc=`#ifdef USE_IRIDESCENCE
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
#endif`,ic=`#ifdef USE_BUMPMAP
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
#endif`,ac=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uc=`#define PI 3.141592653589793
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
} // validated`,pc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hc=`vec3 transformedNormal = objectNormal;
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
#endif`,mc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_c=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ec=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xc=`#ifdef USE_ENVMAP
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
#endif`,Mc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tc=`#ifdef USE_ENVMAP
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
#endif`,Ac=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rc=`#ifdef USE_ENVMAP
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
#endif`,bc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pc=`#ifdef USE_GRADIENTMAP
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
}`,Dc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ic=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yc=`uniform bool receiveShadow;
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
#endif`,Nc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hc=`PhysicalMaterial material;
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
#endif`,Vc=`uniform sampler2D dfgLUT;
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
}`,kc=`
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
#endif`,Wc=`#if defined( RE_IndirectDiffuse )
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
#endif`,zc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$c=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qc=`#if defined( USE_POINTS_UV )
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
#endif`,Jc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lf=`float getShadowMask() {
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
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,Df=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,jf=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`uniform float scale;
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
}`,nd=`uniform vec3 diffuse;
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
}`,id=`#include <common>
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
}`,ad=`uniform vec3 diffuse;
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
}`,rd=`#define LAMBERT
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
}`,od=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,ld=`#define MATCAP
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
}`,cd=`#define NORMAL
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
}`,fd=`#define NORMAL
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
}`,dd=`#define PHONG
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
}`,ud=`#define PHONG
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
}`,pd=`#define STANDARD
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
}`,hd=`#define STANDARD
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
}`,md=`#define TOON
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
}`,_d=`#define TOON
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
}`,gd=`uniform float size;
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
}`,vd=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,Ed=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,Md=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Wl,alphahash_pars_fragment:zl,alphamap_fragment:Xl,alphamap_pars_fragment:Kl,alphatest_fragment:Yl,alphatest_pars_fragment:ql,aomap_fragment:$l,aomap_pars_fragment:Zl,batching_pars_vertex:jl,batching_vertex:Ql,begin_vertex:Jl,beginnormal_vertex:ec,bsdfs:tc,iridescence_fragment:nc,bumpmap_pars_fragment:ic,clipping_planes_fragment:ac,clipping_planes_pars_fragment:rc,clipping_planes_pars_vertex:oc,clipping_planes_vertex:sc,color_fragment:lc,color_pars_fragment:cc,color_pars_vertex:fc,color_vertex:dc,common:uc,cube_uv_reflection_fragment:pc,defaultnormal_vertex:hc,displacementmap_pars_vertex:mc,displacementmap_vertex:_c,emissivemap_fragment:gc,emissivemap_pars_fragment:vc,colorspace_fragment:Sc,colorspace_pars_fragment:Ec,envmap_fragment:xc,envmap_common_pars_fragment:Mc,envmap_pars_fragment:Tc,envmap_pars_vertex:Ac,envmap_physical_pars_fragment:Nc,envmap_vertex:Rc,fog_vertex:bc,fog_pars_vertex:Cc,fog_fragment:Lc,fog_pars_fragment:wc,gradientmap_pars_fragment:Pc,lightmap_pars_fragment:Dc,lights_lambert_fragment:Ic,lights_lambert_pars_fragment:Uc,lights_pars_begin:yc,lights_toon_fragment:Fc,lights_toon_pars_fragment:Oc,lights_phong_fragment:Bc,lights_phong_pars_fragment:Gc,lights_physical_fragment:Hc,lights_physical_pars_fragment:Vc,lights_fragment_begin:kc,lights_fragment_maps:Wc,lights_fragment_end:zc,logdepthbuf_fragment:Xc,logdepthbuf_pars_fragment:Kc,logdepthbuf_pars_vertex:Yc,logdepthbuf_vertex:qc,map_fragment:$c,map_pars_fragment:Zc,map_particle_fragment:jc,map_particle_pars_fragment:Qc,metalnessmap_fragment:Jc,metalnessmap_pars_fragment:ef,morphinstance_vertex:tf,morphcolor_vertex:nf,morphnormal_vertex:af,morphtarget_pars_vertex:rf,morphtarget_vertex:of,normal_fragment_begin:sf,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:ff,normal_vertex:df,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:mf,iridescence_pars_fragment:_f,opaque_fragment:gf,packing:vf,premultiplied_alpha_fragment:Sf,project_vertex:Ef,dithering_fragment:xf,dithering_pars_fragment:Mf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:Af,shadowmap_pars_fragment:Rf,shadowmap_pars_vertex:bf,shadowmap_vertex:Cf,shadowmask_pars_fragment:Lf,skinbase_vertex:wf,skinning_pars_vertex:Pf,skinning_vertex:Df,skinnormal_vertex:If,specularmap_fragment:Uf,specularmap_pars_fragment:yf,tonemapping_fragment:Nf,tonemapping_pars_fragment:Ff,transmission_fragment:Of,transmission_pars_fragment:Bf,uv_pars_fragment:Gf,uv_pars_vertex:Hf,uv_vertex:Vf,worldpos_vertex:kf,background_vert:Wf,background_frag:zf,backgroundCube_vert:Xf,backgroundCube_frag:Kf,cube_vert:Yf,cube_frag:qf,depth_vert:$f,depth_frag:Zf,distance_vert:jf,distance_frag:Qf,equirect_vert:Jf,equirect_frag:ed,linedashed_vert:td,linedashed_frag:nd,meshbasic_vert:id,meshbasic_frag:ad,meshlambert_vert:rd,meshlambert_frag:od,meshmatcap_vert:sd,meshmatcap_frag:ld,meshnormal_vert:cd,meshnormal_frag:fd,meshphong_vert:dd,meshphong_frag:ud,meshphysical_vert:pd,meshphysical_frag:hd,meshtoon_vert:md,meshtoon_frag:_d,points_vert:gd,points_frag:vd,shadow_vert:Sd,shadow_frag:Ed,sprite_vert:xd,sprite_frag:Md},me={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Zt={basic:{uniforms:Ut([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ut([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ut([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ut([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ut([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new at(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ut([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ut([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ut([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ut([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ut([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ut([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Ut([me.common,me.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Ut([me.lights,me.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Zt.physical={uniforms:Ut([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ti={r:0,b:0,g:0},Tn=new so,Td=new tn;function Ad(e,n,t,i,r,a){const o=new at(0);let c=r===!0?0:1,d,u,g=null,m=0,p=null;function v(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){const R=A.backgroundBlurriness>0;C=n.get(C,R)}return C}function E(A){let C=!1;const R=v(A);R===null?l(o,c):R&&R.isColor&&(l(R,1),C=!0);const B=e.xr.getEnvironmentBlendMode();B==="additive"?t.buffers.color.setClear(0,0,0,1,a):B==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(A,C){const R=v(C);R&&(R.isCubeTexture||R.mapping===yi)?(u===void 0&&(u=new zt(new Sa(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:la(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Tn.copy(C.backgroundRotation),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Td.makeRotationFromEuler(Tn)),u.material.toneMapped=gt.getTransfer(R.colorSpace)!==pt,(g!==R||m!==R.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,g=R,m=R.version,p=e.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(d===void 0&&(d=new zt(new va(2,2),new un({name:"BackgroundMaterial",uniforms:la(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=R,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=gt.getTransfer(R.colorSpace)!==pt,R.matrixAutoUpdate===!0&&R.updateMatrix(),d.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||m!==R.version||p!==e.toneMapping)&&(d.material.needsUpdate=!0,g=R,m=R.version,p=e.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function l(A,C){A.getRGB(Ti,oo(e)),t.buffers.color.setClear(Ti.r,Ti.g,Ti.b,C,a)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,C=1){o.set(A),c=C,l(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,l(o,c)},render:E,addToRenderList:D,dispose:f}}function Rd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=p(null);let a=r,o=!1;function c(P,K,z,Y,Q){let W=!1;const H=m(P,Y,z,K);a!==H&&(a=H,u(a.object)),W=v(P,Y,z,Q),W&&E(P,Y,z,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,R(P,K,z,Y),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function d(){return e.createVertexArray()}function u(P){return e.bindVertexArray(P)}function g(P){return e.deleteVertexArray(P)}function m(P,K,z,Y){const Q=Y.wireframe===!0;let W=i[K.id];W===void 0&&(W={},i[K.id]=W);const H=P.isInstancedMesh===!0?P.id:0;let fe=W[H];fe===void 0&&(fe={},W[H]=fe);let oe=fe[z.id];oe===void 0&&(oe={},fe[z.id]=oe);let Ae=oe[Q];return Ae===void 0&&(Ae=p(d()),oe[Q]=Ae),Ae}function p(P){const K=[],z=[],Y=[];for(let Q=0;Q<t;Q++)K[Q]=0,z[Q]=0,Y[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:z,attributeDivisors:Y,object:P,attributes:{},index:null}}function v(P,K,z,Y){const Q=a.attributes,W=K.attributes;let H=0;const fe=z.getAttributes();for(const oe in fe)if(fe[oe].location>=0){const Ue=Q[oe];let Ee=W[oe];if(Ee===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(Ee=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(Ee=P.instanceColor)),Ue===void 0||Ue.attribute!==Ee||Ee&&Ue.data!==Ee.data)return!0;H++}return a.attributesNum!==H||a.index!==Y}function E(P,K,z,Y){const Q={},W=K.attributes;let H=0;const fe=z.getAttributes();for(const oe in fe)if(fe[oe].location>=0){let Ue=W[oe];Ue===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(Ue=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(Ue=P.instanceColor));const Ee={};Ee.attribute=Ue,Ue&&Ue.data&&(Ee.data=Ue.data),Q[oe]=Ee,H++}a.attributes=Q,a.attributesNum=H,a.index=Y}function D(){const P=a.newAttributes;for(let K=0,z=P.length;K<z;K++)P[K]=0}function l(P){f(P,0)}function f(P,K){const z=a.newAttributes,Y=a.enabledAttributes,Q=a.attributeDivisors;z[P]=1,Y[P]===0&&(e.enableVertexAttribArray(P),Y[P]=1),Q[P]!==K&&(e.vertexAttribDivisor(P,K),Q[P]=K)}function A(){const P=a.newAttributes,K=a.enabledAttributes;for(let z=0,Y=K.length;z<Y;z++)K[z]!==P[z]&&(e.disableVertexAttribArray(z),K[z]=0)}function C(P,K,z,Y,Q,W,H){H===!0?e.vertexAttribIPointer(P,K,z,Q,W):e.vertexAttribPointer(P,K,z,Y,Q,W)}function R(P,K,z,Y){D();const Q=Y.attributes,W=z.getAttributes(),H=K.defaultAttributeValues;for(const fe in W){const oe=W[fe];if(oe.location>=0){let Ae=Q[fe];if(Ae===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(Ae=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(Ae=P.instanceColor)),Ae!==void 0){const Ue=Ae.normalized,Ee=Ae.itemSize,Fe=n.get(Ae);if(Fe===void 0)continue;const st=Fe.buffer,lt=Fe.type,j=Fe.bytesPerElement,ie=lt===e.INT||lt===e.UNSIGNED_INT||Ae.gpuType===ao;if(Ae.isInterleavedBufferAttribute){const ce=Ae.data,Ge=ce.stride,Ie=Ae.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<oe.locationSize;Oe++)f(oe.location+Oe,ce.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<oe.locationSize;Oe++)l(oe.location+Oe);e.bindBuffer(e.ARRAY_BUFFER,st);for(let Oe=0;Oe<oe.locationSize;Oe++)C(oe.location+Oe,Ee/oe.locationSize,lt,Ue,Ge*j,(Ie+Ee/oe.locationSize*Oe)*j,ie)}else{if(Ae.isInstancedBufferAttribute){for(let ce=0;ce<oe.locationSize;ce++)f(oe.location+ce,Ae.meshPerAttribute);P.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ce=0;ce<oe.locationSize;ce++)l(oe.location+ce);e.bindBuffer(e.ARRAY_BUFFER,st);for(let ce=0;ce<oe.locationSize;ce++)C(oe.location+ce,Ee/oe.locationSize,lt,Ue,Ee*j,Ee/oe.locationSize*ce*j,ie)}}else if(H!==void 0){const Ue=H[fe];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(oe.location,Ue);break;case 3:e.vertexAttrib3fv(oe.location,Ue);break;case 4:e.vertexAttrib4fv(oe.location,Ue);break;default:e.vertexAttrib1fv(oe.location,Ue)}}}}A()}function B(){x();for(const P in i){const K=i[P];for(const z in K){const Y=K[z];for(const Q in Y){const W=Y[Q];for(const H in W)g(W[H].object),delete W[H];delete Y[Q]}}delete i[P]}}function U(P){if(i[P.id]===void 0)return;const K=i[P.id];for(const z in K){const Y=K[z];for(const Q in Y){const W=Y[Q];for(const H in W)g(W[H].object),delete W[H];delete Y[Q]}}delete i[P.id]}function N(P){for(const K in i){const z=i[K];for(const Y in z){const Q=z[Y];if(Q[P.id]===void 0)continue;const W=Q[P.id];for(const H in W)g(W[H].object),delete W[H];delete Q[P.id]}}}function _(P){for(const K in i){const z=i[K],Y=P.isInstancedMesh===!0?P.id:0,Q=z[Y];if(Q!==void 0){for(const W in Q){const H=Q[W];for(const fe in H)g(H[fe].object),delete H[fe];delete Q[W]}delete z[Y],Object.keys(z).length===0&&delete i[K]}}}function x(){te(),o=!0,a!==r&&(a=r,u(a.object))}function te(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:x,resetDefaultState:te,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfObject:_,releaseStatesOfProgram:N,initAttributes:D,enableAttribute:l,disableUnusedAttributes:A}}function bd(e,n,t){let i;function r(u){i=u}function a(u,g){e.drawArrays(i,u,g),t.update(g,i,1)}function o(u,g,m){m!==0&&(e.drawArraysInstanced(i,u,g,m),t.update(g,i,m))}function c(u,g,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,g,0,m);let v=0;for(let E=0;E<m;E++)v+=g[E];t.update(v,i,1)}function d(u,g,m,p){if(m===0)return;const v=n.get("WEBGL_multi_draw");if(v===null)for(let E=0;E<u.length;E++)o(u[E],g[E],p[E]);else{v.multiDrawArraysInstancedWEBGL(i,u,0,g,0,p,0,m);let E=0;for(let D=0;D<m;D++)E+=g[D]*p[D];t.update(E,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Cd(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(N){return!(N!==cn&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const _=N===Sn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==Qt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==gn&&!_)}function d(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const g=d(u);g!==u&&(dt("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);const m=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=e.getParameter(e.MAX_SAMPLES),U=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:E,maxTextureSize:D,maxCubemapSize:l,maxAttributes:f,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:R,maxSamples:B,samples:U}}function Ld(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new Es,c=new Je,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){const v=m.length!==0||p||i!==0||r;return r=p,i=m.length,v},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,p){t=g(m,p,0)},this.setState=function(m,p,v){const E=m.clippingPlanes,D=m.clipIntersection,l=m.clipShadows,f=e.get(m);if(!r||E===null||E.length===0||a&&!l)a?g(null):u();else{const A=a?0:i,C=A*4;let R=f.clippingState||null;d.value=R,R=g(E,p,C,v);for(let B=0;B!==C;++B)R[B]=t[B];f.clippingState=R,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=A}};function u(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function g(m,p,v,E){const D=m!==null?m.length:0;let l=null;if(D!==0){if(l=d.value,E!==!0||l===null){const f=v+D*4,A=p.matrixWorldInverse;c.getNormalMatrix(A),(l===null||l.length<f)&&(l=new Float32Array(f));for(let C=0,R=v;C!==D;++C,R+=4)o.copy(m[C]).applyMatrix4(A,c),o.normal.toArray(l,R),l[R+3]=o.constant}d.value=l,d.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,l}}const vn=4,mr=[.125,.215,.35,.446,.526,.582],Cn=20,wd=256,ni=new ma,_r=new at;let qi=null,$i=0,Zi=0,ji=!1;const Pd=new We;class gr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:c=Pd}=a;qi=this._renderer.getRenderTarget(),$i=this._renderer.getActiveCubeFace(),Zi=this._renderer.getActiveMipmapLevel(),ji=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(n,i,r,d,c),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Er(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(qi,$i,Zi),this._renderer.xr.enabled=ji,n.scissorTest=!1,On(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===pi||n.mapping===Yn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),qi=this._renderer.getRenderTarget(),$i=this._renderer.getActiveCubeFace(),Zi=this._renderer.getActiveMipmapLevel(),ji=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:Sn,format:cn,colorSpace:Gt,depthBuffer:!1},r=vr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vr(n,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dd(a)),this._blurMaterial=Ud(a,n,t),this._ggxMaterial=Id(a,n,t)}return r}_compileMaterial(n){const t=new zt(new hi,n);this._renderer.compile(t,ni)}_sceneToCubeUV(n,t,i,r,a){const d=new kn(90,1,t,i),u=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,v=m.toneMapping;m.getClearColor(_r),m.toneMapping=Wt,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new Sa,new Ln({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1})));const D=this._backgroundBox,l=D.material;let f=!1;const A=n.background;A?A.isColor&&(l.color.copy(A),n.background=null,f=!0):(l.color.copy(_r),f=!0);for(let C=0;C<6;C++){const R=C%3;R===0?(d.up.set(0,u[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+g[C],a.y,a.z)):R===1?(d.up.set(0,0,u[C]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+g[C],a.z)):(d.up.set(0,u[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+g[C]));const B=this._cubeSize;On(r,R*B,C>2?B:0,B,B),m.setRenderTarget(r),f&&m.render(D,d),m.render(n,d)}m.toneMapping=v,m.autoClear=p,n.background=A}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===pi||n.mapping===Yn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Er()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sr());const a=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const c=a.uniforms;c.envMap.value=n;const d=this._cubeSize;On(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(o,ni)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(n,a-1,a);t.autoClear=i}_applyGGXFilter(n,t,i){const r=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const d=o.uniforms,u=i/(this._lodMeshes.length-1),g=t/(this._lodMeshes.length-1),m=Math.sqrt(u*u-g*g),p=0+u*1.25,v=m*p,{_lodMax:E}=this,D=this._sizeLods[i],l=3*D*(i>E-vn?i-E+vn:0),f=4*(this._cubeSize-D);d.envMap.value=n.texture,d.roughness.value=v,d.mipInt.value=E-t,On(a,l,f,3*D,2*D),r.setRenderTarget(a),r.render(c,ni),d.envMap.value=a.texture,d.roughness.value=0,d.mipInt.value=E-i,On(n,l,f,3*D,2*D),r.setRenderTarget(n),r.render(c,ni)}_blur(n,t,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,r,"latitudinal",a),this._halfBlur(o,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,o,c){const d=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&mt("blur direction must be either latitudinal or longitudinal!");const g=3,m=this._lodMeshes[r];m.material=u;const p=u.uniforms,v=this._sizeLods[i]-1,E=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Cn-1),D=a/E,l=isFinite(a)?1+Math.floor(g*D):Cn;l>Cn&&dt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${Cn}`);const f=[];let A=0;for(let N=0;N<Cn;++N){const _=N/D,x=Math.exp(-_*_/2);f.push(x),N===0?A+=x:N<l&&(A+=2*x)}for(let N=0;N<f.length;N++)f[N]=f[N]/A;p.envMap.value=n.texture,p.samples.value=l,p.weights.value=f,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:C}=this;p.dTheta.value=E,p.mipInt.value=C-i;const R=this._sizeLods[r],B=3*R*(r>C-vn?r-C+vn:0),U=4*(this._cubeSize-R);On(t,B,U,3*R,2*R),d.setRenderTarget(t),d.render(m,ni)}}function Dd(e){const n=[],t=[],i=[];let r=e;const a=e-vn+1+mr.length;for(let o=0;o<a;o++){const c=Math.pow(2,r);n.push(c);let d=1/c;o>e-vn?d=mr[o-e+vn-1]:o===0&&(d=0),t.push(d);const u=1/(c-2),g=-u,m=1+u,p=[g,g,m,g,m,m,g,g,m,m,g,m],v=6,E=6,D=3,l=2,f=1,A=new Float32Array(D*E*v),C=new Float32Array(l*E*v),R=new Float32Array(f*E*v);for(let U=0;U<v;U++){const N=U%3*2/3-1,_=U>2?0:-1,x=[N,_,0,N+2/3,_,0,N+2/3,_+1,0,N,_,0,N+2/3,_+1,0,N,_+1,0];A.set(x,D*E*U),C.set(p,l*E*U);const te=[U,U,U,U,U,U];R.set(te,f*E*U)}const B=new hi;B.setAttribute("position",new wn(A,D)),B.setAttribute("uv",new wn(C,l)),B.setAttribute("faceIndex",new wn(R,f)),i.push(new zt(B,null)),r>vn&&r--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function vr(e,n,t){const i=new en(e,n,t);return i.texture.mapping=yi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function On(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Id(e,n,t){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wd,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ni(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Ud(e,n,t){const i=new Float32Array(Cn),r=new We(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Cn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ni(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Sr(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ni(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Er(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ni(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Ni(){return`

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
	`}class Lo extends en{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new lo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sa(5,5,5),a=new un({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:dn});a.uniforms.tEquirect.value=t;const o=new zt(r,a),c=t.minFilter;return t.minFilter===_n&&(t.minFilter=wt),new Xs(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}function yd(e){let n=new WeakMap,t=new WeakMap,i=null;function r(p,v=!1){return p==null?null:v?o(p):a(p)}function a(p){if(p&&p.isTexture){const v=p.mapping;if(v===Xi||v===Ki)if(n.has(p)){const E=n.get(p).texture;return c(E,p.mapping)}else{const E=p.image;if(E&&E.height>0){const D=new Lo(E.height);return D.fromEquirectangularTexture(e,p),n.set(p,D),p.addEventListener("dispose",u),c(D.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const v=p.mapping,E=v===Xi||v===Ki,D=v===pi||v===Yn;if(E||D){let l=t.get(p);const f=l!==void 0?l.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new gr(e)),l=E?i.fromEquirectangular(p,l):i.fromCubemap(p,l),l.texture.pmremVersion=p.pmremVersion,t.set(p,l),l.texture;if(l!==void 0)return l.texture;{const A=p.image;return E&&A&&A.height>0||D&&A&&d(A)?(i===null&&(i=new gr(e)),l=E?i.fromEquirectangular(p):i.fromCubemap(p),l.texture.pmremVersion=p.pmremVersion,t.set(p,l),p.addEventListener("dispose",g),l.texture):null}}}return p}function c(p,v){return v===Xi?p.mapping=pi:v===Ki&&(p.mapping=Yn),p}function d(p){let v=0;const E=6;for(let D=0;D<E;D++)p[D]!==void 0&&v++;return v===E}function u(p){const v=p.target;v.removeEventListener("dispose",u);const E=n.get(v);E!==void 0&&(n.delete(v),E.dispose())}function g(p){const v=p.target;v.removeEventListener("dispose",g);const E=t.get(v);E!==void 0&&(t.delete(v),E.dispose())}function m(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function Nd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$r("WebGLRenderer: "+i+" extension not supported."),r}}}function Fd(e,n,t,i){const r={},a=new WeakMap;function o(m){const p=m.target;p.index!==null&&n.remove(p.index);for(const E in p.attributes)n.remove(p.attributes[E]);p.removeEventListener("dispose",o),delete r[p.id];const v=a.get(p);v&&(n.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(m,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function d(m){const p=m.attributes;for(const v in p)n.update(p[v],e.ARRAY_BUFFER)}function u(m){const p=[],v=m.index,E=m.attributes.position;let D=0;if(E===void 0)return;if(v!==null){const A=v.array;D=v.version;for(let C=0,R=A.length;C<R;C+=3){const B=A[C+0],U=A[C+1],N=A[C+2];p.push(B,U,U,N,N,B)}}else{const A=E.array;D=E.version;for(let C=0,R=A.length/3-1;C<R;C+=3){const B=C+0,U=C+1,N=C+2;p.push(B,U,U,N,N,B)}}const l=new(E.count>=65535?Ks:Ys)(p,1);l.version=D;const f=a.get(m);f&&n.remove(f),a.set(m,l)}function g(m){const p=a.get(m);if(p){const v=m.index;v!==null&&p.version<v.version&&u(m)}else u(m);return a.get(m)}return{get:c,update:d,getWireframeAttribute:g}}function Od(e,n,t){let i;function r(p){i=p}let a,o;function c(p){a=p.type,o=p.bytesPerElement}function d(p,v){e.drawElements(i,v,a,p*o),t.update(v,i,1)}function u(p,v,E){E!==0&&(e.drawElementsInstanced(i,v,a,p*o,E),t.update(v,i,E))}function g(p,v,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,p,0,E);let l=0;for(let f=0;f<E;f++)l+=v[f];t.update(l,i,1)}function m(p,v,E,D){if(E===0)return;const l=n.get("WEBGL_multi_draw");if(l===null)for(let f=0;f<p.length;f++)u(p[f]/o,v[f],D[f]);else{l.multiDrawElementsInstancedWEBGL(i,v,0,a,p,0,D,0,E);let f=0;for(let A=0;A<E;A++)f+=v[A]*D[A];t.update(f,i,1)}}this.setMode=r,this.setIndex=c,this.render=d,this.renderInstances=u,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function Bd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(a/3);break;case e.LINES:t.lines+=c*(a/2);break;case e.LINE_STRIP:t.lines+=c*(a-1);break;case e.LINE_LOOP:t.lines+=c*a;break;case e.POINTS:t.points+=c*a;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Gd(e,n,t){const i=new WeakMap,r=new Nt;function a(o,c,d){const u=o.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=g!==void 0?g.length:0;let p=i.get(c);if(p===void 0||p.count!==m){let x=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();const v=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,D=c.morphAttributes.color!==void 0,l=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let C=0;v===!0&&(C=1),E===!0&&(C=2),D===!0&&(C=3);let R=c.attributes.position.count*C,B=1;R>n.maxTextureSize&&(B=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const U=new Float32Array(R*B*4*m),N=new ro(U,R,B,m);N.type=gn,N.needsUpdate=!0;const _=C*4;for(let te=0;te<m;te++){const P=l[te],K=f[te],z=A[te],Y=R*B*4*te;for(let Q=0;Q<P.count;Q++){const W=Q*_;v===!0&&(r.fromBufferAttribute(P,Q),U[Y+W+0]=r.x,U[Y+W+1]=r.y,U[Y+W+2]=r.z,U[Y+W+3]=0),E===!0&&(r.fromBufferAttribute(K,Q),U[Y+W+4]=r.x,U[Y+W+5]=r.y,U[Y+W+6]=r.z,U[Y+W+7]=0),D===!0&&(r.fromBufferAttribute(z,Q),U[Y+W+8]=r.x,U[Y+W+9]=r.y,U[Y+W+10]=r.z,U[Y+W+11]=z.itemSize===4?r.w:1)}}p={count:m,texture:N,size:new bt(R,B)},i.set(c,p),c.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)d.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let v=0;for(let D=0;D<u.length;D++)v+=u[D];const E=c.morphTargetsRelative?1:1-v;d.getUniforms().setValue(e,"morphTargetBaseInfluence",E),d.getUniforms().setValue(e,"morphTargetInfluences",u)}d.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),d.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:a}}function Hd(e,n,t,i,r){let a=new WeakMap;function o(u){const g=r.render.frame,m=u.geometry,p=n.get(u,m);if(a.get(p)!==g&&(n.update(p),a.set(p,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",d)===!1&&u.addEventListener("dispose",d),a.get(u)!==g&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),a.set(u,g))),u.isSkinnedMesh){const v=u.skeleton;a.get(v)!==g&&(v.update(),a.set(v,g))}return p}function c(){a=new WeakMap}function d(u){const g=u.target;g.removeEventListener("dispose",d),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:c}}const Vd={[_o]:"LINEAR_TONE_MAPPING",[mo]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[uo]:"AGX_TONE_MAPPING",[fo]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};function kd(e,n,t,i,r){const a=new en(n,t,{type:e,depthBuffer:i,stencilBuffer:r}),o=new en(n,t,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new hi;c.setAttribute("position",new Ra([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ra([0,2,0,0,2,0],2));const d=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(c,d),g=new ma(-1,1,1,-1,0,1);let m=null,p=null,v=!1,E,D=null,l=[],f=!1;this.setSize=function(A,C){a.setSize(A,C),o.setSize(A,C);for(let R=0;R<l.length;R++){const B=l[R];B.setSize&&B.setSize(A,C)}},this.setEffects=function(A){l=A,f=l.length>0&&l[0].isRenderPass===!0;const C=a.width,R=a.height;for(let B=0;B<l.length;B++){const U=l[B];U.setSize&&U.setSize(C,R)}},this.begin=function(A,C){if(v||A.toneMapping===Wt&&l.length===0)return!1;if(D=C,C!==null){const R=C.width,B=C.height;(a.width!==R||a.height!==B)&&this.setSize(R,B)}return f===!1&&A.setRenderTarget(a),E=A.toneMapping,A.toneMapping=Wt,!0},this.hasRenderPass=function(){return f},this.end=function(A,C){A.toneMapping=E,v=!0;let R=a,B=o;for(let U=0;U<l.length;U++){const N=l[U];if(N.enabled!==!1&&(N.render(A,B,R,C),N.needsSwap!==!1)){const _=R;R=B,B=_}}if(m!==A.outputColorSpace||p!==A.toneMapping){m=A.outputColorSpace,p=A.toneMapping,d.defines={},gt.getTransfer(m)===pt&&(d.defines.SRGB_TRANSFER="");const U=Vd[p];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(D),A.render(u,g),D=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o.dispose(),c.dispose(),d.dispose()}}const wo=new ca,da=new Pi(1,1),Po=new ro,Do=new $s,Io=new lo,xr=[],Mr=[],Tr=new Float32Array(16),Ar=new Float32Array(9),Rr=new Float32Array(4);function qn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=xr[r];if(a===void 0&&(a=new Float32Array(r),xr[r]=a),n!==0){i.toArray(a,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(a,c)}return a}function Tt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function At(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Fi(e,n){let t=Mr[n];t===void 0&&(t=new Int32Array(n),Mr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Wd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function zd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2fv(this.addr,n),At(t,n)}}function Xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Tt(t,n))return;e.uniform3fv(this.addr,n),At(t,n)}}function Kd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4fv(this.addr,n),At(t,n)}}function Yd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Tt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),At(t,n)}else{if(Tt(t,i))return;Rr.set(i),e.uniformMatrix2fv(this.addr,!1,Rr),At(t,i)}}function qd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Tt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),At(t,n)}else{if(Tt(t,i))return;Ar.set(i),e.uniformMatrix3fv(this.addr,!1,Ar),At(t,i)}}function $d(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Tt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),At(t,n)}else{if(Tt(t,i))return;Tr.set(i),e.uniformMatrix4fv(this.addr,!1,Tr),At(t,i)}}function Zd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function jd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2iv(this.addr,n),At(t,n)}}function Qd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3iv(this.addr,n),At(t,n)}}function Jd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4iv(this.addr,n),At(t,n)}}function eu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function tu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2uiv(this.addr,n),At(t,n)}}function nu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3uiv(this.addr,n),At(t,n)}}function iu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4uiv(this.addr,n),At(t,n)}}function au(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(da.compareFunction=t.isReversedDepthBuffer()?_a:ga,a=da):a=wo,t.setTexture2D(n||a,r)}function ru(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Do,r)}function ou(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Io,r)}function su(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Po,r)}function lu(e){switch(e){case 5126:return Wd;case 35664:return zd;case 35665:return Xd;case 35666:return Kd;case 35674:return Yd;case 35675:return qd;case 35676:return $d;case 5124:case 35670:return Zd;case 35667:case 35671:return jd;case 35668:case 35672:return Qd;case 35669:case 35673:return Jd;case 5125:return eu;case 36294:return tu;case 36295:return nu;case 36296:return iu;case 35678:case 36198:case 36298:case 36306:case 35682:return au;case 35679:case 36299:case 36307:return ru;case 35680:case 36300:case 36308:case 36293:return ou;case 36289:case 36303:case 36311:case 36292:return su}}function cu(e,n){e.uniform1fv(this.addr,n)}function fu(e,n){const t=qn(n,this.size,2);e.uniform2fv(this.addr,t)}function du(e,n){const t=qn(n,this.size,3);e.uniform3fv(this.addr,t)}function uu(e,n){const t=qn(n,this.size,4);e.uniform4fv(this.addr,t)}function pu(e,n){const t=qn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function hu(e,n){const t=qn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function mu(e,n){const t=qn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function _u(e,n){e.uniform1iv(this.addr,n)}function gu(e,n){e.uniform2iv(this.addr,n)}function vu(e,n){e.uniform3iv(this.addr,n)}function Su(e,n){e.uniform4iv(this.addr,n)}function Eu(e,n){e.uniform1uiv(this.addr,n)}function xu(e,n){e.uniform2uiv(this.addr,n)}function Mu(e,n){e.uniform3uiv(this.addr,n)}function Tu(e,n){e.uniform4uiv(this.addr,n)}function Au(e,n,t){const i=this.cache,r=n.length,a=Fi(t,r);Tt(i,a)||(e.uniform1iv(this.addr,a),At(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=da:o=wo;for(let c=0;c!==r;++c)t.setTexture2D(n[c]||o,a[c])}function Ru(e,n,t){const i=this.cache,r=n.length,a=Fi(t,r);Tt(i,a)||(e.uniform1iv(this.addr,a),At(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Do,a[o])}function bu(e,n,t){const i=this.cache,r=n.length,a=Fi(t,r);Tt(i,a)||(e.uniform1iv(this.addr,a),At(i,a));for(let o=0;o!==r;++o)t.setTextureCube(n[o]||Io,a[o])}function Cu(e,n,t){const i=this.cache,r=n.length,a=Fi(t,r);Tt(i,a)||(e.uniform1iv(this.addr,a),At(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Po,a[o])}function Lu(e){switch(e){case 5126:return cu;case 35664:return fu;case 35665:return du;case 35666:return uu;case 35674:return pu;case 35675:return hu;case 35676:return mu;case 5124:case 35670:return _u;case 35667:case 35671:return gu;case 35668:case 35672:return vu;case 35669:case 35673:return Su;case 5125:return Eu;case 36294:return xu;case 36295:return Mu;case 36296:return Tu;case 35678:case 36198:case 36298:case 36306:case 35682:return Au;case 35679:case 36299:case 36307:return Ru;case 35680:case 36300:case 36308:case 36293:return bu;case 36289:case 36303:case 36311:case 36292:return Cu}}class wu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lu(t.type)}}class Pu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lu(t.type)}}class Du{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const c=r[a];c.setValue(n,t[c.id],i)}}}const Qi=/(\w+)(\])?(\[|\.)?/g;function br(e,n){e.seq.push(n),e.map[n.id]=n}function Iu(e,n,t){const i=e.name,r=i.length;for(Qi.lastIndex=0;;){const a=Qi.exec(i),o=Qi.lastIndex;let c=a[1];const d=a[2]==="]",u=a[3];if(d&&(c=c|0),u===void 0||u==="["&&o+2===r){br(t,u===void 0?new wu(c,e,n):new Pu(c,e,n));break}else{let m=t.map[c];m===void 0&&(m=new Du(c),br(t,m)),t=m}}}class wi{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),d=n.getUniformLocation(t,c.name);Iu(c,d,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const c=t[a],d=i[c.id];d.needsUpdate!==!1&&c.setValue(n,d.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Cr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Uu=37297;let yu=0;function Nu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const Lr=new Je;function Fu(e){gt._getMatrix(Lr,gt.workingColorSpace,e);const n=`mat3( ${Lr.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(e)){case go:return[n,"LinearTransferOETF"];case pt:return[n,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function wr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Nu(e.getShaderSource(n),c)}else return a}function Ou(e,n){const t=Fu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Bu={[_o]:"Linear",[mo]:"Reinhard",[ho]:"Cineon",[po]:"ACESFilmic",[uo]:"AgX",[fo]:"Neutral",[co]:"Custom"};function Gu(e,n){const t=Bu[n];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ai=new We;function Hu(){gt.getLuminanceCoefficients(Ai);const e=Ai.x.toFixed(4),n=Ai.y.toFixed(4),t=Ai.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(si).join(`
`)}function ku(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Wu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let c=1;a.type===e.FLOAT_MAT2&&(c=2),a.type===e.FLOAT_MAT3&&(c=3),a.type===e.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function si(e){return e!==""}function Pr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Dr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const zu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(e){return e.replace(zu,Ku)}const Xu=new Map;function Ku(e,n){let t=Ye[n];if(t===void 0){const i=Xu.get(n);if(i!==void 0)t=Ye[i],dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ua(t)}const Yu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ir(e){return e.replace(Yu,qu)}function qu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ur(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const $u={[bi]:"SHADOWMAP_TYPE_PCF",[oi]:"SHADOWMAP_TYPE_VSM"};function Zu(e){return $u[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ju={[pi]:"ENVMAP_TYPE_CUBE",[Yn]:"ENVMAP_TYPE_CUBE",[yi]:"ENVMAP_TYPE_CUBE_UV"};function Qu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":ju[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ju={[Yn]:"ENVMAP_MODE_REFRACTION"};function ep(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ju[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tp={[Js]:"ENVMAP_BLENDING_MULTIPLY",[Qs]:"ENVMAP_BLENDING_MIX",[js]:"ENVMAP_BLENDING_ADD"};function np(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":tp[e.combine]||"ENVMAP_BLENDING_NONE"}function ip(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ap(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,c=t.fragmentShader;const d=Zu(t),u=Qu(t),g=ep(t),m=np(t),p=ip(t),v=Vu(t),E=ku(a),D=r.createProgram();let l,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(si).join(`
`),l.length>0&&(l+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(si).join(`
`),f.length>0&&(f+=`
`)):(l=[Ur(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(si).join(`
`),f=[Ur(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wt?"#define TONE_MAPPING":"",t.toneMapping!==Wt?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Wt?Gu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Ou("linearToOutputTexel",t.outputColorSpace),Hu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(si).join(`
`)),o=ua(o),o=Pr(o,t),o=Dr(o,t),c=ua(c),c=Pr(c,t),c=Dr(c,t),o=Ir(o),c=Ir(c),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,l=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,f=["#define varying in",t.glslVersion===fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const C=A+l+o,R=A+f+c,B=Cr(r,r.VERTEX_SHADER,C),U=Cr(r,r.FRAGMENT_SHADER,R);r.attachShader(D,B),r.attachShader(D,U),t.index0AttributeName!==void 0?r.bindAttribLocation(D,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(D,0,"position"),r.linkProgram(D);function N(P){if(e.debug.checkShaderErrors){const K=r.getProgramInfoLog(D)||"",z=r.getShaderInfoLog(B)||"",Y=r.getShaderInfoLog(U)||"",Q=K.trim(),W=z.trim(),H=Y.trim();let fe=!0,oe=!0;if(r.getProgramParameter(D,r.LINK_STATUS)===!1)if(fe=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,D,B,U);else{const Ae=wr(r,B,"vertex"),Ue=wr(r,U,"fragment");mt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(D,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Q+`
`+Ae+`
`+Ue)}else Q!==""?dt("WebGLProgram: Program Info Log:",Q):(W===""||H==="")&&(oe=!1);oe&&(P.diagnostics={runnable:fe,programLog:Q,vertexShader:{log:W,prefix:l},fragmentShader:{log:H,prefix:f}})}r.deleteShader(B),r.deleteShader(U),_=new wi(r,D),x=Wu(r,D)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let x;this.getAttributes=function(){return x===void 0&&N(this),x};let te=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return te===!1&&(te=r.getProgramParameter(D,Uu)),te},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yu++,this.cacheKey=n,this.usedTimes=1,this.program=D,this.vertexShader=B,this.fragmentShader=U,this}let rp=0;class op{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new sp(n),t.set(n,i)),i}}class sp{constructor(n){this.id=rp++,this.code=n,this.usedTimes=0}}function lp(e,n,t,i,r,a){const o=new qs,c=new op,d=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(_){return d.add(_),_===0?"uv":`uv${_}`}function D(_,x,te,P,K){const z=P.fog,Y=K.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=n.get(_.envMap||Q,W),fe=H&&H.mapping===yi?H.image.height:null,oe=v[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&dt("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const Ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ue=Ae!==void 0?Ae.length:0;let Ee=0;Y.morphAttributes.position!==void 0&&(Ee=1),Y.morphAttributes.normal!==void 0&&(Ee=2),Y.morphAttributes.color!==void 0&&(Ee=3);let Fe,st,lt,j;if(oe){const nt=Zt[oe];Fe=nt.vertexShader,st=nt.fragmentShader}else Fe=_.vertexShader,st=_.fragmentShader,c.update(_),lt=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);const ie=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Ge=K.isInstancedMesh===!0,Ie=K.isBatchedMesh===!0,Oe=!!_.map,vt=!!_.matcap,je=!!H,$e=!!_.aoMap,et=!!_.lightMap,ze=!!_.bumpMap,ut=!!_.normalMap,b=!!_.displacementMap,ft=!!_.emissiveMap,Ke=!!_.metalnessMap,tt=!!_.roughnessMap,Te=_.anisotropy>0,S=_.clearcoat>0,s=_.dispersion>0,I=_.iridescence>0,$=_.sheen>0,J=_.transmission>0,q=Te&&!!_.anisotropyMap,Se=S&&!!_.clearcoatMap,se=S&&!!_.clearcoatNormalMap,we=S&&!!_.clearcoatRoughnessMap,ye=I&&!!_.iridescenceMap,ee=I&&!!_.iridescenceThicknessMap,ae=$&&!!_.sheenColorMap,xe=$&&!!_.sheenRoughnessMap,Me=!!_.specularMap,_e=!!_.specularColorMap,Be=!!_.specularIntensityMap,w=J&&!!_.transmissionMap,le=J&&!!_.thicknessMap,re=!!_.gradientMap,ge=!!_.alphaMap,ne=_.alphaTest>0,k=!!_.alphaHash,de=!!_.extensions;let Ne=Wt;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ne=e.toneMapping);const Qe={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:st,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&K._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&K.instanceColor!==null,instancingMorph:Ge&&K.morphTexture!==null,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Gt,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:vt,envMap:je,envMapMode:je&&H.mapping,envMapCubeUVHeight:fe,aoMap:$e,lightMap:et,bumpMap:ze,normalMap:ut,displacementMap:b,emissiveMap:ft,normalMapObjectSpace:ut&&_.normalMapType===zs,normalMapTangentSpace:ut&&_.normalMapType===Ws,metalnessMap:Ke,roughnessMap:tt,anisotropy:Te,anisotropyMap:q,clearcoat:S,clearcoatMap:Se,clearcoatNormalMap:se,clearcoatRoughnessMap:we,dispersion:s,iridescence:I,iridescenceMap:ye,iridescenceThicknessMap:ee,sheen:$,sheenColorMap:ae,sheenRoughnessMap:xe,specularMap:Me,specularColorMap:_e,specularIntensityMap:Be,transmission:J,transmissionMap:w,thicknessMap:le,gradientMap:re,opaque:_.transparent===!1&&_.blending===Ci&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:ne,alphaHash:k,combine:_.combine,mapUv:Oe&&E(_.map.channel),aoMapUv:$e&&E(_.aoMap.channel),lightMapUv:et&&E(_.lightMap.channel),bumpMapUv:ze&&E(_.bumpMap.channel),normalMapUv:ut&&E(_.normalMap.channel),displacementMapUv:b&&E(_.displacementMap.channel),emissiveMapUv:ft&&E(_.emissiveMap.channel),metalnessMapUv:Ke&&E(_.metalnessMap.channel),roughnessMapUv:tt&&E(_.roughnessMap.channel),anisotropyMapUv:q&&E(_.anisotropyMap.channel),clearcoatMapUv:Se&&E(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&E(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&E(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&E(_.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&E(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&E(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&E(_.sheenRoughnessMap.channel),specularMapUv:Me&&E(_.specularMap.channel),specularColorMapUv:_e&&E(_.specularColorMap.channel),specularIntensityMapUv:Be&&E(_.specularIntensityMap.channel),transmissionMapUv:w&&E(_.transmissionMap.channel),thicknessMapUv:le&&E(_.thicknessMap.channel),alphaMapUv:ge&&E(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ut||Te),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Y.attributes.uv&&(Oe||ge),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Y.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ce,skinning:K.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Ee,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&te.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jt,flipSided:_.side===Bt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=d.has(1),Qe.vertexUv2s=d.has(2),Qe.vertexUv3s=d.has(3),d.clear(),Qe}function l(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const te in _.defines)x.push(te),x.push(_.defines[te]);return _.isRawShaderMaterial===!1&&(f(x,_),A(x,_),x.push(e.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function A(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function C(_){const x=v[_.type];let te;if(x){const P=Zt[x];te=ks.clone(P.uniforms)}else te=_.uniforms;return te}function R(_,x){let te=g.get(x);return te!==void 0?++te.usedTimes:(te=new ap(e,x,_,r),u.push(te),g.set(x,te)),te}function B(_){if(--_.usedTimes===0){const x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),g.delete(_.cacheKey),_.destroy()}}function U(_){c.remove(_)}function N(){c.dispose()}return{getParameters:D,getProgramCacheKey:l,getUniforms:C,acquireProgram:R,releaseProgram:B,releaseShaderCache:U,programs:u,dispose:N}}function cp(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function r(o,c,d){e.get(o)[c]=d}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function fp(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function yr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Nr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(p){let v=0;return p.isInstancedMesh&&(v+=2),p.isSkinnedMesh&&(v+=1),v}function c(p,v,E,D,l,f){let A=e[n];return A===void 0?(A={id:p.id,object:p,geometry:v,material:E,materialVariant:o(p),groupOrder:D,renderOrder:p.renderOrder,z:l,group:f},e[n]=A):(A.id=p.id,A.object=p,A.geometry=v,A.material=E,A.materialVariant=o(p),A.groupOrder=D,A.renderOrder=p.renderOrder,A.z=l,A.group=f),n++,A}function d(p,v,E,D,l,f){const A=c(p,v,E,D,l,f);E.transmission>0?i.push(A):E.transparent===!0?r.push(A):t.push(A)}function u(p,v,E,D,l,f){const A=c(p,v,E,D,l,f);E.transmission>0?i.unshift(A):E.transparent===!0?r.unshift(A):t.unshift(A)}function g(p,v){t.length>1&&t.sort(p||fp),i.length>1&&i.sort(v||yr),r.length>1&&r.sort(v||yr)}function m(){for(let p=n,v=e.length;p<v;p++){const E=e[p];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:d,unshift:u,finish:m,sort:g}}function dp(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new Nr,e.set(i,[o])):r>=a.length?(o=new Nr,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function up(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new We,color:new at};break;case"SpotLight":t={position:new We,direction:new We,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function pp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let hp=0;function mp(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function _p(e){const n=new up,t=pp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new We);const r=new We,a=new tn,o=new tn;function c(u){let g=0,m=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let v=0,E=0,D=0,l=0,f=0,A=0,C=0,R=0,B=0,U=0,N=0;u.sort(mp);for(let x=0,te=u.length;x<te;x++){const P=u[x],K=P.color,z=P.intensity,Y=P.distance;let Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ui?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)g+=K.r*z,m+=K.g*z,p+=K.b*z;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],z);N++}else if(P.isDirectionalLight){const W=n.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,fe=t.get(P);fe.shadowIntensity=H.intensity,fe.shadowBias=H.bias,fe.shadowNormalBias=H.normalBias,fe.shadowRadius=H.radius,fe.shadowMapSize=H.mapSize,i.directionalShadow[v]=fe,i.directionalShadowMap[v]=Q,i.directionalShadowMatrix[v]=P.shadow.matrix,A++}i.directional[v]=W,v++}else if(P.isSpotLight){const W=n.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(K).multiplyScalar(z),W.distance=Y,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[D]=W;const H=P.shadow;if(P.map&&(i.spotLightMap[B]=P.map,B++,H.updateMatrices(P),P.castShadow&&U++),i.spotLightMatrix[D]=H.matrix,P.castShadow){const fe=t.get(P);fe.shadowIntensity=H.intensity,fe.shadowBias=H.bias,fe.shadowNormalBias=H.normalBias,fe.shadowRadius=H.radius,fe.shadowMapSize=H.mapSize,i.spotShadow[D]=fe,i.spotShadowMap[D]=Q,R++}D++}else if(P.isRectAreaLight){const W=n.get(P);W.color.copy(K).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[l]=W,l++}else if(P.isPointLight){const W=n.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const H=P.shadow,fe=t.get(P);fe.shadowIntensity=H.intensity,fe.shadowBias=H.bias,fe.shadowNormalBias=H.normalBias,fe.shadowRadius=H.radius,fe.shadowMapSize=H.mapSize,fe.shadowCameraNear=H.camera.near,fe.shadowCameraFar=H.camera.far,i.pointShadow[E]=fe,i.pointShadowMap[E]=Q,i.pointShadowMatrix[E]=P.shadow.matrix,C++}i.point[E]=W,E++}else if(P.isHemisphereLight){const W=n.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[f]=W,f++}}l>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=p;const _=i.hash;(_.directionalLength!==v||_.pointLength!==E||_.spotLength!==D||_.rectAreaLength!==l||_.hemiLength!==f||_.numDirectionalShadows!==A||_.numPointShadows!==C||_.numSpotShadows!==R||_.numSpotMaps!==B||_.numLightProbes!==N)&&(i.directional.length=v,i.spot.length=D,i.rectArea.length=l,i.point.length=E,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=R+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=N,_.directionalLength=v,_.pointLength=E,_.spotLength=D,_.rectAreaLength=l,_.hemiLength=f,_.numDirectionalShadows=A,_.numPointShadows=C,_.numSpotShadows=R,_.numSpotMaps=B,_.numLightProbes=N,i.version=hp++)}function d(u,g){let m=0,p=0,v=0,E=0,D=0;const l=g.matrixWorldInverse;for(let f=0,A=u.length;f<A;f++){const C=u[f];if(C.isDirectionalLight){const R=i.directional[m];R.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(l),m++}else if(C.isSpotLight){const R=i.spot[v];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(l),R.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(l),v++}else if(C.isRectAreaLight){const R=i.rectArea[E];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(l),o.identity(),a.copy(C.matrixWorld),a.premultiply(l),o.extractRotation(a),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),E++}else if(C.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(l),p++}else if(C.isHemisphereLight){const R=i.hemi[D];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(l),D++}}}return{setup:c,setupView:d,state:i}}function Fr(e){const n=new _p(e),t=[],i=[];function r(g){u.camera=g,t.length=0,i.length=0}function a(g){t.push(g)}function o(g){i.push(g)}function c(){n.setup(t)}function d(g){n.setupView(t,g)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o}}function gp(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let c;return o===void 0?(c=new Fr(e),n.set(r,[c])):a>=o.length?(c=new Fr(e),o.push(c)):c=o[a],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sp=`uniform sampler2D shadow_pass;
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
}`,Ep=[new We(1,0,0),new We(-1,0,0),new We(0,1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1)],xp=[new We(0,-1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1),new We(0,-1,0),new We(0,-1,0)],Or=new tn,ii=new We,Ji=new We;function Mp(e,n,t){let i=new qr;const r=new bt,a=new bt,o=new Nt,c=new xs,d=new Ms,u={},g=t.maxTextureSize,m={[Xn]:Bt,[Bt]:Xn,[Jt]:Jt},p=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:vp,fragmentShader:Sp}),v=p.clone();v.defines.HORIZONTAL_PASS=1;const E=new hi;E.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new zt(E,p),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bi;let f=this.type;this.render=function(U,N,_){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||U.length===0)return;this.type===Ts&&(dt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=bi);const x=e.getRenderTarget(),te=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),K=e.state;K.setBlending(dn),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const z=f!==this.type;z&&N.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(Q=>Q.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,Q=U.length;Y<Q;Y++){const W=U[Y],H=W.shadow;if(H===void 0){dt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const fe=H.getFrameExtents();r.multiply(fe),a.copy(H.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(a.x=Math.floor(g/fe.x),r.x=a.x*fe.x,H.mapSize.x=a.x),r.y>g&&(a.y=Math.floor(g/fe.y),r.y=a.y*fe.y,H.mapSize.y=a.y));const oe=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=oe,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===oi){if(W.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new en(r.x,r.y,{format:ui,type:Sn,minFilter:wt,magFilter:wt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Pi(r.x,r.y,gn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Kn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else W.isPointLight?(H.map=new Lo(r.x),H.map.depthTexture=new As(r.x,Dn)):(H.map=new en(r.x,r.y),H.map.depthTexture=new Pi(r.x,r.y,Dn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Kn,this.type===bi?(H.map.depthTexture.compareFunction=oe?_a:ga,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}const Ae=H.map.isWebGLCubeRenderTarget?6:1;for(let Ue=0;Ue<Ae;Ue++){if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Ue),e.clear();else{Ue===0&&(e.setRenderTarget(H.map),e.clear());const Ee=H.getViewport(Ue);o.set(a.x*Ee.x,a.y*Ee.y,a.x*Ee.z,a.y*Ee.w),K.viewport(o)}if(W.isPointLight){const Ee=H.camera,Fe=H.matrix,st=W.distance||Ee.far;st!==Ee.far&&(Ee.far=st,Ee.updateProjectionMatrix()),ii.setFromMatrixPosition(W.matrixWorld),Ee.position.copy(ii),Ji.copy(Ee.position),Ji.add(Ep[Ue]),Ee.up.copy(xp[Ue]),Ee.lookAt(Ji),Ee.updateMatrixWorld(),Fe.makeTranslation(-ii.x,-ii.y,-ii.z),Or.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Or,Ee.coordinateSystem,Ee.reversedDepth)}else H.updateMatrices(W);i=H.getFrustum(),R(N,_,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===oi&&A(H,_),H.needsUpdate=!1}f=this.type,l.needsUpdate=!1,e.setRenderTarget(x,te,P)};function A(U,N){const _=n.update(D);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,v.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new en(r.x,r.y,{format:ui,type:Sn})),p.uniforms.shadow_pass.value=U.map.depthTexture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(N,null,_,p,D,null),v.uniforms.shadow_pass.value=U.mapPass.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(N,null,_,v,D,null)}function C(U,N,_,x){let te=null;const P=_.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(P!==void 0)te=P;else if(te=_.isPointLight===!0?d:c,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const K=te.uuid,z=N.uuid;let Y=u[K];Y===void 0&&(Y={},u[K]=Y);let Q=Y[z];Q===void 0&&(Q=te.clone(),Y[z]=Q,N.addEventListener("dispose",B)),te=Q}if(te.visible=N.visible,te.wireframe=N.wireframe,x===oi?te.side=N.shadowSide!==null?N.shadowSide:N.side:te.side=N.shadowSide!==null?N.shadowSide:m[N.side],te.alphaMap=N.alphaMap,te.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,te.map=N.map,te.clipShadows=N.clipShadows,te.clippingPlanes=N.clippingPlanes,te.clipIntersection=N.clipIntersection,te.displacementMap=N.displacementMap,te.displacementScale=N.displacementScale,te.displacementBias=N.displacementBias,te.wireframeLinewidth=N.wireframeLinewidth,te.linewidth=N.linewidth,_.isPointLight===!0&&te.isMeshDistanceMaterial===!0){const K=e.properties.get(te);K.light=_}return te}function R(U,N,_,x,te){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&te===oi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,U.matrixWorld);const z=n.update(U),Y=U.material;if(Array.isArray(Y)){const Q=z.groups;for(let W=0,H=Q.length;W<H;W++){const fe=Q[W],oe=Y[fe.materialIndex];if(oe&&oe.visible){const Ae=C(U,oe,x,te);U.onBeforeShadow(e,U,N,_,z,Ae,fe),e.renderBufferDirect(_,null,z,Ae,U,fe),U.onAfterShadow(e,U,N,_,z,Ae,fe)}}}else if(Y.visible){const Q=C(U,Y,x,te);U.onBeforeShadow(e,U,N,_,z,Q,null),e.renderBufferDirect(_,null,z,Q,U,null),U.onAfterShadow(e,U,N,_,z,Q,null)}}const K=U.children;for(let z=0,Y=K.length;z<Y;z++)R(K[z],N,_,x,te)}function B(U){U.target.removeEventListener("dispose",B);for(const _ in u){const x=u[_],te=U.target.uuid;te in x&&(x[te].dispose(),delete x[te])}}}function Tp(e,n){function t(){let w=!1;const le=new Nt;let re=null;const ge=new Nt(0,0,0,0);return{setMask:function(ne){re!==ne&&!w&&(e.colorMask(ne,ne,ne,ne),re=ne)},setLocked:function(ne){w=ne},setClear:function(ne,k,de,Ne,Qe){Qe===!0&&(ne*=Ne,k*=Ne,de*=Ne),le.set(ne,k,de,Ne),ge.equals(le)===!1&&(e.clearColor(ne,k,de,Ne),ge.copy(le))},reset:function(){w=!1,re=null,ge.set(-1,0,0,0)}}}function i(){let w=!1,le=!1,re=null,ge=null,ne=null;return{setReversed:function(k){if(le!==k){const de=n.get("EXT_clip_control");k?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),le=k;const Ne=ne;ne=null,this.setClear(Ne)}},getReversed:function(){return le},setTest:function(k){k?ie(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(k){re!==k&&!w&&(e.depthMask(k),re=k)},setFunc:function(k){if(le&&(k=el[k]),ge!==k){switch(k){case Bs:e.depthFunc(e.NEVER);break;case Os:e.depthFunc(e.ALWAYS);break;case Fs:e.depthFunc(e.LESS);break;case ba:e.depthFunc(e.LEQUAL);break;case Ns:e.depthFunc(e.EQUAL);break;case ys:e.depthFunc(e.GEQUAL);break;case Us:e.depthFunc(e.GREATER);break;case Is:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ge=k}},setLocked:function(k){w=k},setClear:function(k){ne!==k&&(ne=k,le&&(k=1-k),e.clearDepth(k))},reset:function(){w=!1,re=null,ge=null,ne=null,le=!1}}}function r(){let w=!1,le=null,re=null,ge=null,ne=null,k=null,de=null,Ne=null,Qe=null;return{setTest:function(nt){w||(nt?ie(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(nt){le!==nt&&!w&&(e.stencilMask(nt),le=nt)},setFunc:function(nt,Vt,kt){(re!==nt||ge!==Vt||ne!==kt)&&(e.stencilFunc(nt,Vt,kt),re=nt,ge=Vt,ne=kt)},setOp:function(nt,Vt,kt){(k!==nt||de!==Vt||Ne!==kt)&&(e.stencilOp(nt,Vt,kt),k=nt,de=Vt,Ne=kt)},setLocked:function(nt){w=nt},setClear:function(nt){Qe!==nt&&(e.clearStencil(nt),Qe=nt)},reset:function(){w=!1,le=null,re=null,ge=null,ne=null,k=null,de=null,Ne=null,Qe=null}}}const a=new t,o=new i,c=new r,d=new WeakMap,u=new WeakMap;let g={},m={},p=new WeakMap,v=[],E=null,D=!1,l=null,f=null,A=null,C=null,R=null,B=null,U=null,N=new at(0,0,0),_=0,x=!1,te=null,P=null,K=null,z=null,Y=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,H=0;const fe=e.getParameter(e.VERSION);fe.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(fe)[1]),W=H>=1):fe.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),W=H>=2);let oe=null,Ae={};const Ue=e.getParameter(e.SCISSOR_BOX),Ee=e.getParameter(e.VIEWPORT),Fe=new Nt().fromArray(Ue),st=new Nt().fromArray(Ee);function lt(w,le,re,ge){const ne=new Uint8Array(4),k=e.createTexture();e.bindTexture(w,k),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let de=0;de<re;de++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(le,0,e.RGBA,1,1,ge,0,e.RGBA,e.UNSIGNED_BYTE,ne):e.texImage2D(le+de,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return k}const j={};j[e.TEXTURE_2D]=lt(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=lt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=lt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=lt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ie(e.DEPTH_TEST),o.setFunc(ba),ze(!1),ut(rr),ie(e.CULL_FACE),$e(dn);function ie(w){g[w]!==!0&&(e.enable(w),g[w]=!0)}function ce(w){g[w]!==!1&&(e.disable(w),g[w]=!1)}function Ge(w,le){return m[w]!==le?(e.bindFramebuffer(w,le),m[w]=le,w===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=le),w===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(w,le){let re=v,ge=!1;if(w){re=p.get(le),re===void 0&&(re=[],p.set(le,re));const ne=w.textures;if(re.length!==ne.length||re[0]!==e.COLOR_ATTACHMENT0){for(let k=0,de=ne.length;k<de;k++)re[k]=e.COLOR_ATTACHMENT0+k;re.length=ne.length,ge=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,ge=!0);ge&&e.drawBuffers(re)}function Oe(w){return E!==w?(e.useProgram(w),E=w,!0):!1}const vt={[ti]:e.FUNC_ADD,[Qo]:e.FUNC_SUBTRACT,[jo]:e.FUNC_REVERSE_SUBTRACT};vt[tl]=e.MIN,vt[nl]=e.MAX;const je={[ps]:e.ZERO,[us]:e.ONE,[ds]:e.SRC_COLOR,[fs]:e.SRC_ALPHA,[cs]:e.SRC_ALPHA_SATURATE,[ls]:e.DST_COLOR,[ss]:e.DST_ALPHA,[os]:e.ONE_MINUS_SRC_COLOR,[rs]:e.ONE_MINUS_SRC_ALPHA,[as]:e.ONE_MINUS_DST_COLOR,[is]:e.ONE_MINUS_DST_ALPHA,[ns]:e.CONSTANT_COLOR,[ts]:e.ONE_MINUS_CONSTANT_COLOR,[es]:e.CONSTANT_ALPHA,[Jo]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(w,le,re,ge,ne,k,de,Ne,Qe,nt){if(w===dn){D===!0&&(ce(e.BLEND),D=!1);return}if(D===!1&&(ie(e.BLEND),D=!0),w!==Vs){if(w!==l||nt!==x){if((f!==ti||R!==ti)&&(e.blendEquation(e.FUNC_ADD),f=ti,R=ti),nt)switch(w){case Ci:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFunc(e.ONE,e.ONE);break;case sr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case or:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt("WebGLState: Invalid blending: ",w);break}else switch(w){case Ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case sr:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case or:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",w);break}A=null,C=null,B=null,U=null,N.set(0,0,0),_=0,l=w,x=nt}return}ne=ne||le,k=k||re,de=de||ge,(le!==f||ne!==R)&&(e.blendEquationSeparate(vt[le],vt[ne]),f=le,R=ne),(re!==A||ge!==C||k!==B||de!==U)&&(e.blendFuncSeparate(je[re],je[ge],je[k],je[de]),A=re,C=ge,B=k,U=de),(Ne.equals(N)===!1||Qe!==_)&&(e.blendColor(Ne.r,Ne.g,Ne.b,Qe),N.copy(Ne),_=Qe),l=w,x=!1}function et(w,le){w.side===Jt?ce(e.CULL_FACE):ie(e.CULL_FACE);let re=w.side===Bt;le&&(re=!re),ze(re),w.blending===Ci&&w.transparent===!1?$e(dn):$e(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),a.setMask(w.colorWrite);const ge=w.stencilWrite;c.setTest(ge),ge&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ft(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(w){te!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),te=w)}function ut(w){w!==Gs?(ie(e.CULL_FACE),w!==P&&(w===rr?e.cullFace(e.BACK):w===Hs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),P=w}function b(w){w!==K&&(W&&e.lineWidth(w),K=w)}function ft(w,le,re){w?(ie(e.POLYGON_OFFSET_FILL),(z!==le||Y!==re)&&(z=le,Y=re,o.getReversed()&&(le=-le),e.polygonOffset(le,re))):ce(e.POLYGON_OFFSET_FILL)}function Ke(w){w?ie(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function tt(w){w===void 0&&(w=e.TEXTURE0+Q-1),oe!==w&&(e.activeTexture(w),oe=w)}function Te(w,le,re){re===void 0&&(oe===null?re=e.TEXTURE0+Q-1:re=oe);let ge=Ae[re];ge===void 0&&(ge={type:void 0,texture:void 0},Ae[re]=ge),(ge.type!==w||ge.texture!==le)&&(oe!==re&&(e.activeTexture(re),oe=re),e.bindTexture(w,le||j[w]),ge.type=w,ge.texture=le)}function S(){const w=Ae[oe];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(w){mt("WebGLState:",w)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(w){mt("WebGLState:",w)}}function $(){try{e.texSubImage2D(...arguments)}catch(w){mt("WebGLState:",w)}}function J(){try{e.texSubImage3D(...arguments)}catch(w){mt("WebGLState:",w)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(w){mt("WebGLState:",w)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(w){mt("WebGLState:",w)}}function se(){try{e.texStorage2D(...arguments)}catch(w){mt("WebGLState:",w)}}function we(){try{e.texStorage3D(...arguments)}catch(w){mt("WebGLState:",w)}}function ye(){try{e.texImage2D(...arguments)}catch(w){mt("WebGLState:",w)}}function ee(){try{e.texImage3D(...arguments)}catch(w){mt("WebGLState:",w)}}function ae(w){Fe.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),Fe.copy(w))}function xe(w){st.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),st.copy(w))}function Me(w,le){let re=u.get(le);re===void 0&&(re=new WeakMap,u.set(le,re));let ge=re.get(w);ge===void 0&&(ge=e.getUniformBlockIndex(le,w.name),re.set(w,ge))}function _e(w,le){const ge=u.get(le).get(w);d.get(le)!==ge&&(e.uniformBlockBinding(le,ge,w.__bindingPointIndex),d.set(le,ge))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),g={},oe=null,Ae={},m={},p=new WeakMap,v=[],E=null,D=!1,l=null,f=null,A=null,C=null,R=null,B=null,U=null,N=new at(0,0,0),_=0,x=!1,te=null,P=null,K=null,z=null,Y=null,Fe.set(0,0,e.canvas.width,e.canvas.height),st.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:ie,disable:ce,bindFramebuffer:Ge,drawBuffers:Ie,useProgram:Oe,setBlending:$e,setMaterial:et,setFlipSided:ze,setCullFace:ut,setLineWidth:b,setPolygonOffset:ft,setScissorTest:Ke,activeTexture:tt,bindTexture:Te,unbindTexture:S,compressedTexImage2D:s,compressedTexImage3D:I,texImage2D:ye,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:_e,texStorage2D:se,texStorage3D:we,texSubImage2D:$,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:Se,scissor:ae,viewport:xe,reset:Be}}function Ap(e,n,t,i,r,a,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new bt,g=new WeakMap;let m;const p=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(S,s){return v?new OffscreenCanvas(S,s):Zs("canvas")}function D(S,s,I){let $=1;const J=Te(S);if((J.width>I||J.height>I)&&($=I/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const q=Math.floor($*J.width),Se=Math.floor($*J.height);m===void 0&&(m=E(q,Se));const se=s?E(q,Se):m;return se.width=q,se.height=Se,se.getContext("2d").drawImage(S,0,0,q,Se),dt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Se+")."),se}else return"data"in S&&dt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function l(S){return S.generateMipmaps}function f(S){e.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(S,s,I,$,J=!1){if(S!==null){if(e[S]!==void 0)return e[S];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let q=s;if(s===e.RED&&(I===e.FLOAT&&(q=e.R32F),I===e.HALF_FLOAT&&(q=e.R16F),I===e.UNSIGNED_BYTE&&(q=e.R8)),s===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(q=e.R8UI),I===e.UNSIGNED_SHORT&&(q=e.R16UI),I===e.UNSIGNED_INT&&(q=e.R32UI),I===e.BYTE&&(q=e.R8I),I===e.SHORT&&(q=e.R16I),I===e.INT&&(q=e.R32I)),s===e.RG&&(I===e.FLOAT&&(q=e.RG32F),I===e.HALF_FLOAT&&(q=e.RG16F),I===e.UNSIGNED_BYTE&&(q=e.RG8)),s===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(q=e.RG8UI),I===e.UNSIGNED_SHORT&&(q=e.RG16UI),I===e.UNSIGNED_INT&&(q=e.RG32UI),I===e.BYTE&&(q=e.RG8I),I===e.SHORT&&(q=e.RG16I),I===e.INT&&(q=e.RG32I)),s===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(q=e.RGB8UI),I===e.UNSIGNED_SHORT&&(q=e.RGB16UI),I===e.UNSIGNED_INT&&(q=e.RGB32UI),I===e.BYTE&&(q=e.RGB8I),I===e.SHORT&&(q=e.RGB16I),I===e.INT&&(q=e.RGB32I)),s===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),I===e.UNSIGNED_INT&&(q=e.RGBA32UI),I===e.BYTE&&(q=e.RGBA8I),I===e.SHORT&&(q=e.RGBA16I),I===e.INT&&(q=e.RGBA32I)),s===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),s===e.RGBA){const Se=J?go:gt.getTransfer($);I===e.FLOAT&&(q=e.RGBA32F),I===e.HALF_FLOAT&&(q=e.RGBA16F),I===e.UNSIGNED_BYTE&&(q=Se===pt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),q}function R(S,s){let I;return S?s===null||s===Dn||s===di?I=e.DEPTH24_STENCIL8:s===gn?I=e.DEPTH32F_STENCIL8:s===Ui&&(I=e.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Dn||s===di?I=e.DEPTH_COMPONENT24:s===gn?I=e.DEPTH_COMPONENT32F:s===Ui&&(I=e.DEPTH_COMPONENT16),I}function B(S,s){return l(S)===!0||S.isFramebufferTexture&&S.minFilter!==fn&&S.minFilter!==wt?Math.log2(Math.max(s.width,s.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?s.mipmaps.length:1}function U(S){const s=S.target;s.removeEventListener("dispose",U),_(s),s.isVideoTexture&&g.delete(s)}function N(S){const s=S.target;s.removeEventListener("dispose",N),te(s)}function _(S){const s=i.get(S);if(s.__webglInit===void 0)return;const I=S.source,$=p.get(I);if($){const J=$[s.__cacheKey];J.usedTimes--,J.usedTimes===0&&x(S),Object.keys($).length===0&&p.delete(I)}i.remove(S)}function x(S){const s=i.get(S);e.deleteTexture(s.__webglTexture);const I=S.source,$=p.get(I);delete $[s.__cacheKey],o.memory.textures--}function te(S){const s=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(s.__webglFramebuffer[$]))for(let J=0;J<s.__webglFramebuffer[$].length;J++)e.deleteFramebuffer(s.__webglFramebuffer[$][J]);else e.deleteFramebuffer(s.__webglFramebuffer[$]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[$])}else{if(Array.isArray(s.__webglFramebuffer))for(let $=0;$<s.__webglFramebuffer.length;$++)e.deleteFramebuffer(s.__webglFramebuffer[$]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let $=0;$<s.__webglColorRenderbuffer.length;$++)s.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[$]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const I=S.textures;for(let $=0,J=I.length;$<J;$++){const q=i.get(I[$]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(I[$])}i.remove(S)}let P=0;function K(){P=0}function z(){const S=P;return S>=r.maxTextures&&dt("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),P+=1,S}function Y(S){const s=[];return s.push(S.wrapS),s.push(S.wrapT),s.push(S.wrapR||0),s.push(S.magFilter),s.push(S.minFilter),s.push(S.anisotropy),s.push(S.internalFormat),s.push(S.format),s.push(S.type),s.push(S.generateMipmaps),s.push(S.premultiplyAlpha),s.push(S.flipY),s.push(S.unpackAlignment),s.push(S.colorSpace),s.join()}function Q(S,s){const I=i.get(S);if(S.isVideoTexture&&Ke(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){const $=S.image;if($===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,S,s);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+s)}function W(S,s){const I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){j(I,S,s);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+s)}function H(S,s){const I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){j(I,S,s);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+s)}function fe(S,s){const I=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&I.__version!==S.version){ie(I,S,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+s)}const oe={[Ii]:e.REPEAT,[Di]:e.CLAMP_TO_EDGE,[Zr]:e.MIRRORED_REPEAT},Ae={[fn]:e.NEAREST,[jr]:e.NEAREST_MIPMAP_NEAREST,[ri]:e.NEAREST_MIPMAP_LINEAR,[wt]:e.LINEAR,[Ri]:e.LINEAR_MIPMAP_NEAREST,[_n]:e.LINEAR_MIPMAP_LINEAR},Ue={[Ss]:e.NEVER,[vs]:e.ALWAYS,[gs]:e.LESS,[ga]:e.LEQUAL,[_s]:e.EQUAL,[_a]:e.GEQUAL,[ms]:e.GREATER,[hs]:e.NOTEQUAL};function Ee(S,s){if(s.type===gn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===wt||s.magFilter===Ri||s.magFilter===ri||s.magFilter===_n||s.minFilter===wt||s.minFilter===Ri||s.minFilter===ri||s.minFilter===_n)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(S,e.TEXTURE_WRAP_S,oe[s.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,oe[s.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,oe[s.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Ae[s.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Ae[s.minFilter]),s.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,Ue[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===fn||s.minFilter!==ri&&s.minFilter!==_n||s.type===gn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Fe(S,s){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,s.addEventListener("dispose",U));const $=s.source;let J=p.get($);J===void 0&&(J={},p.set($,J));const q=Y(s);if(q!==S.__cacheKey){J[q]===void 0&&(J[q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),J[q].usedTimes++;const Se=J[S.__cacheKey];Se!==void 0&&(J[S.__cacheKey].usedTimes--,Se.usedTimes===0&&x(s)),S.__cacheKey=q,S.__webglTexture=J[q].texture}return I}function st(S,s,I){return Math.floor(Math.floor(S/I)/s)}function lt(S,s,I,$){const q=S.updateRanges;if(q.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,I,$,s.data);else{q.sort((ee,ae)=>ee.start-ae.start);let Se=0;for(let ee=1;ee<q.length;ee++){const ae=q[Se],xe=q[ee],Me=ae.start+ae.count,_e=st(xe.start,s.width,4),Be=st(ae.start,s.width,4);xe.start<=Me+1&&_e===Be&&st(xe.start+xe.count-1,s.width,4)===_e?ae.count=Math.max(ae.count,xe.start+xe.count-ae.start):(++Se,q[Se]=xe)}q.length=Se+1;const se=e.getParameter(e.UNPACK_ROW_LENGTH),we=e.getParameter(e.UNPACK_SKIP_PIXELS),ye=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ee=0,ae=q.length;ee<ae;ee++){const xe=q[ee],Me=Math.floor(xe.start/4),_e=Math.ceil(xe.count/4),Be=Me%s.width,w=Math.floor(Me/s.width),le=_e,re=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Be),e.pixelStorei(e.UNPACK_SKIP_ROWS,w),t.texSubImage2D(e.TEXTURE_2D,0,Be,w,le,re,I,$,s.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,se),e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function j(S,s,I){let $=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&($=e.TEXTURE_3D);const J=Fe(S,s),q=s.source;t.bindTexture($,S.__webglTexture,e.TEXTURE0+I);const Se=i.get(q);if(q.version!==Se.__version||J===!0){t.activeTexture(e.TEXTURE0+I);const se=gt.getPrimaries(gt.workingColorSpace),we=s.colorSpace===Hn?null:gt.getPrimaries(s.colorSpace),ye=s.colorSpace===Hn||se===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ee=D(s.image,!1,r.maxTextureSize);ee=tt(s,ee);const ae=a.convert(s.format,s.colorSpace),xe=a.convert(s.type);let Me=C(s.internalFormat,ae,xe,s.colorSpace,s.isVideoTexture);Ee($,s);let _e;const Be=s.mipmaps,w=s.isVideoTexture!==!0,le=Se.__version===void 0||J===!0,re=q.dataReady,ge=B(s,ee);if(s.isDepthTexture)Me=R(s.format===Vn,s.type),le&&(w?t.texStorage2D(e.TEXTURE_2D,1,Me,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,Me,ee.width,ee.height,0,ae,xe,null));else if(s.isDataTexture)if(Be.length>0){w&&le&&t.texStorage2D(e.TEXTURE_2D,ge,Me,Be[0].width,Be[0].height);for(let ne=0,k=Be.length;ne<k;ne++)_e=Be[ne],w?re&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,ae,xe,_e.data):t.texImage2D(e.TEXTURE_2D,ne,Me,_e.width,_e.height,0,ae,xe,_e.data);s.generateMipmaps=!1}else w?(le&&t.texStorage2D(e.TEXTURE_2D,ge,Me,ee.width,ee.height),re&&lt(s,ee,ae,xe)):t.texImage2D(e.TEXTURE_2D,0,Me,ee.width,ee.height,0,ae,xe,ee.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){w&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Me,Be[0].width,Be[0].height,ee.depth);for(let ne=0,k=Be.length;ne<k;ne++)if(_e=Be[ne],s.format!==cn)if(ae!==null)if(w){if(re)if(s.layerUpdates.size>0){const de=cr(_e.width,_e.height,s.format,s.type);for(const Ne of s.layerUpdates){const Qe=_e.data.subarray(Ne*de/_e.data.BYTES_PER_ELEMENT,(Ne+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Ne,_e.width,_e.height,1,ae,Qe)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ee.depth,ae,_e.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Me,_e.width,_e.height,ee.depth,0,_e.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else w?re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,ee.depth,ae,xe,_e.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ne,Me,_e.width,_e.height,ee.depth,0,ae,xe,_e.data)}else{w&&le&&t.texStorage2D(e.TEXTURE_2D,ge,Me,Be[0].width,Be[0].height);for(let ne=0,k=Be.length;ne<k;ne++)_e=Be[ne],s.format!==cn?ae!==null?w?re&&t.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,ae,_e.data):t.compressedTexImage2D(e.TEXTURE_2D,ne,Me,_e.width,_e.height,0,_e.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):w?re&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,_e.width,_e.height,ae,xe,_e.data):t.texImage2D(e.TEXTURE_2D,ne,Me,_e.width,_e.height,0,ae,xe,_e.data)}else if(s.isDataArrayTexture)if(w){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ge,Me,ee.width,ee.height,ee.depth),re)if(s.layerUpdates.size>0){const ne=cr(ee.width,ee.height,s.format,s.type);for(const k of s.layerUpdates){const de=ee.data.subarray(k*ne/ee.data.BYTES_PER_ELEMENT,(k+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,k,ee.width,ee.height,1,ae,xe,de)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ae,xe,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Me,ee.width,ee.height,ee.depth,0,ae,xe,ee.data);else if(s.isData3DTexture)w?(le&&t.texStorage3D(e.TEXTURE_3D,ge,Me,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ae,xe,ee.data)):t.texImage3D(e.TEXTURE_3D,0,Me,ee.width,ee.height,ee.depth,0,ae,xe,ee.data);else if(s.isFramebufferTexture){if(le)if(w)t.texStorage2D(e.TEXTURE_2D,ge,Me,ee.width,ee.height);else{let ne=ee.width,k=ee.height;for(let de=0;de<ge;de++)t.texImage2D(e.TEXTURE_2D,de,Me,ne,k,0,ae,xe,null),ne>>=1,k>>=1}}else if(Be.length>0){if(w&&le){const ne=Te(Be[0]);t.texStorage2D(e.TEXTURE_2D,ge,Me,ne.width,ne.height)}for(let ne=0,k=Be.length;ne<k;ne++)_e=Be[ne],w?re&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,ae,xe,_e):t.texImage2D(e.TEXTURE_2D,ne,Me,ae,xe,_e);s.generateMipmaps=!1}else if(w){if(le){const ne=Te(ee);t.texStorage2D(e.TEXTURE_2D,ge,Me,ne.width,ne.height)}re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,xe,ee)}else t.texImage2D(e.TEXTURE_2D,0,Me,ae,xe,ee);l(s)&&f($),Se.__version=q.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function ie(S,s,I){if(s.image.length!==6)return;const $=Fe(S,s),J=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+I);const q=i.get(J);if(J.version!==q.__version||$===!0){t.activeTexture(e.TEXTURE0+I);const Se=gt.getPrimaries(gt.workingColorSpace),se=s.colorSpace===Hn?null:gt.getPrimaries(s.colorSpace),we=s.colorSpace===Hn||Se===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const ye=s.isCompressedTexture||s.image[0].isCompressedTexture,ee=s.image[0]&&s.image[0].isDataTexture,ae=[];for(let k=0;k<6;k++)!ye&&!ee?ae[k]=D(s.image[k],!0,r.maxCubemapSize):ae[k]=ee?s.image[k].image:s.image[k],ae[k]=tt(s,ae[k]);const xe=ae[0],Me=a.convert(s.format,s.colorSpace),_e=a.convert(s.type),Be=C(s.internalFormat,Me,_e,s.colorSpace),w=s.isVideoTexture!==!0,le=q.__version===void 0||$===!0,re=J.dataReady;let ge=B(s,xe);Ee(e.TEXTURE_CUBE_MAP,s);let ne;if(ye){w&&le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Be,xe.width,xe.height);for(let k=0;k<6;k++){ne=ae[k].mipmaps;for(let de=0;de<ne.length;de++){const Ne=ne[de];s.format!==cn?Me!==null?w?re&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,0,0,Ne.width,Ne.height,Me,Ne.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,Be,Ne.width,Ne.height,0,Ne.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):w?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,0,0,Ne.width,Ne.height,Me,_e,Ne.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de,Be,Ne.width,Ne.height,0,Me,_e,Ne.data)}}}else{if(ne=s.mipmaps,w&&le){ne.length>0&&ge++;const k=Te(ae[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ge,Be,k.width,k.height)}for(let k=0;k<6;k++)if(ee){w?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,ae[k].width,ae[k].height,Me,_e,ae[k].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Be,ae[k].width,ae[k].height,0,Me,_e,ae[k].data);for(let de=0;de<ne.length;de++){const Qe=ne[de].image[k].image;w?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,0,0,Qe.width,Qe.height,Me,_e,Qe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,Be,Qe.width,Qe.height,0,Me,_e,Qe.data)}}else{w?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Me,_e,ae[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Be,Me,_e,ae[k]);for(let de=0;de<ne.length;de++){const Ne=ne[de];w?re&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,0,0,Me,_e,Ne.image[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,de+1,Be,Me,_e,Ne.image[k])}}}l(s)&&f(e.TEXTURE_CUBE_MAP),q.__version=J.version,s.onUpdate&&s.onUpdate(s)}S.__version=s.version}function ce(S,s,I,$,J,q){const Se=a.convert(I.format,I.colorSpace),se=a.convert(I.type),we=C(I.internalFormat,Se,se,I.colorSpace),ye=i.get(s),ee=i.get(I);if(ee.__renderTarget=s,!ye.__hasExternalTextures){const ae=Math.max(1,s.width>>q),xe=Math.max(1,s.height>>q);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?t.texImage3D(J,q,we,ae,xe,s.depth,0,Se,se,null):t.texImage2D(J,q,we,ae,xe,0,Se,se,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,J,ee.__webglTexture,0,b(s)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,J,ee.__webglTexture,q),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ge(S,s,I){if(e.bindRenderbuffer(e.RENDERBUFFER,S),s.depthBuffer){const $=s.depthTexture,J=$&&$.isDepthTexture?$.type:null,q=R(s.stencilBuffer,J),Se=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),q,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),q,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,q,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,S)}else{const $=s.textures;for(let J=0;J<$.length;J++){const q=$[J],Se=a.convert(q.format,q.colorSpace),se=a.convert(q.type),we=C(q.internalFormat,Se,se,q.colorSpace);ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),we,s.width,s.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),we,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,we,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ie(S,s,I){const $=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(s.depthTexture);if(J.__renderTarget=s,(!J.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),$){if(J.__webglInit===void 0&&(J.__webglInit=!0,s.depthTexture.addEventListener("dispose",U)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),Ee(e.TEXTURE_CUBE_MAP,s.depthTexture);const ye=a.convert(s.depthTexture.format),ee=a.convert(s.depthTexture.type);let ae;s.depthTexture.format===Kn?ae=e.DEPTH_COMPONENT24:s.depthTexture.format===Vn&&(ae=e.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ae,s.width,s.height,0,ye,ee,null)}}else Q(s.depthTexture,0);const q=J.__webglTexture,Se=b(s),se=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,we=s.depthTexture.format===Vn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Kn)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,se,q,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,we,se,q,0);else if(s.depthTexture.format===Vn)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,we,se,q,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,we,se,q,0);else throw new Error("Unknown depthTexture format")}function Oe(S){const s=i.get(S),I=S.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==S.depthTexture){const $=S.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),$){const J=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),s.__depthDisposeCallback=J}s.__boundDepthTexture=$}if(S.depthTexture&&!s.__autoAllocateDepthBuffer)if(I)for(let $=0;$<6;$++)Ie(s.__webglFramebuffer[$],S,$);else{const $=S.texture.mipmaps;$&&$.length>0?Ie(s.__webglFramebuffer[0],S,0):Ie(s.__webglFramebuffer,S,0)}else if(I){s.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[$]),s.__webglDepthbuffer[$]===void 0)s.__webglDepthbuffer[$]=e.createRenderbuffer(),Ge(s.__webglDepthbuffer[$],S,!1);else{const J=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=s.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,q)}}else{const $=S.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Ge(s.__webglDepthbuffer,S,!1);else{const J=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,q)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function vt(S,s,I){const $=i.get(S);s!==void 0&&ce($.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Oe(S)}function je(S){const s=S.texture,I=i.get(S),$=i.get(s);S.addEventListener("dispose",N);const J=S.textures,q=S.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=s.version,o.memory.textures++),q){I.__webglFramebuffer=[];for(let se=0;se<6;se++)if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer[se]=[];for(let we=0;we<s.mipmaps.length;we++)I.__webglFramebuffer[se][we]=e.createFramebuffer()}else I.__webglFramebuffer[se]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){I.__webglFramebuffer=[];for(let se=0;se<s.mipmaps.length;se++)I.__webglFramebuffer[se]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Se)for(let se=0,we=J.length;se<we;se++){const ye=i.get(J[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&ft(S)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){const we=J[se];I.__webglColorRenderbuffer[se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[se]);const ye=a.convert(we.format,we.colorSpace),ee=a.convert(we.type),ae=C(we.internalFormat,ye,ee,we.colorSpace,S.isXRRenderTarget===!0),xe=b(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,ae,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,I.__webglColorRenderbuffer[se])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Ge(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){t.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),Ee(e.TEXTURE_CUBE_MAP,s);for(let se=0;se<6;se++)if(s.mipmaps&&s.mipmaps.length>0)for(let we=0;we<s.mipmaps.length;we++)ce(I.__webglFramebuffer[se][we],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,we);else ce(I.__webglFramebuffer[se],S,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);l(s)&&f(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let se=0,we=J.length;se<we;se++){const ye=J[se],ee=i.get(ye);let ae=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ae=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ae,ee.__webglTexture),Ee(ae,ye),ce(I.__webglFramebuffer,S,ye,e.COLOR_ATTACHMENT0+se,ae,0),l(ye)&&f(ae)}t.unbindTexture()}else{let se=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),Ee(se,s),s.mipmaps&&s.mipmaps.length>0)for(let we=0;we<s.mipmaps.length;we++)ce(I.__webglFramebuffer[we],S,s,e.COLOR_ATTACHMENT0,se,we);else ce(I.__webglFramebuffer,S,s,e.COLOR_ATTACHMENT0,se,0);l(s)&&f(se),t.unbindTexture()}S.depthBuffer&&Oe(S)}function $e(S){const s=S.textures;for(let I=0,$=s.length;I<$;I++){const J=s[I];if(l(J)){const q=A(S),Se=i.get(J).__webglTexture;t.bindTexture(q,Se),f(q),t.unbindTexture()}}}const et=[],ze=[];function ut(S){if(S.samples>0){if(ft(S)===!1){const s=S.textures,I=S.width,$=S.height;let J=e.COLOR_BUFFER_BIT;const q=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(S),se=s.length>1;if(se)for(let ye=0;ye<s.length;ye++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const we=S.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<s.length;ye++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),se){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const ee=i.get(s[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,I,$,0,0,I,$,J,e.NEAREST),d===!0&&(et.length=0,ze.length=0,et.push(e.COLOR_ATTACHMENT0+ye),S.depthBuffer&&S.resolveDepthBuffer===!1&&(et.push(q),ze.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ze)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<s.length;ye++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const ee=i.get(s[ye]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&d){const s=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function b(S){return Math.min(r.maxSamples,S.samples)}function ft(S){const s=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function Ke(S){const s=o.render.frame;g.get(S)!==s&&(g.set(S,s),S.update())}function tt(S,s){const I=S.colorSpace,$=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==Gt&&I!==Hn&&(gt.getTransfer(I)===pt?($!==cn||J!==Qt)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",I)),s}function Te(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(u.width=S.naturalWidth||S.width,u.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(u.width=S.displayWidth,u.height=S.displayHeight):(u.width=S.width,u.height=S.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=K,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=H,this.setTextureCube=fe,this.rebindTextures=vt,this.setupRenderTarget=je,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rp(e,n){function t(i,r=Hn){let a;const o=gt.getTransfer(r);if(i===Qt)return e.UNSIGNED_BYTE;if(i===to)return e.UNSIGNED_SHORT_4_4_4_4;if(i===no)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Rs)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cs)return e.BYTE;if(i===Ls)return e.SHORT;if(i===Ui)return e.UNSIGNED_SHORT;if(i===ao)return e.INT;if(i===Dn)return e.UNSIGNED_INT;if(i===gn)return e.FLOAT;if(i===Sn)return e.HALF_FLOAT;if(i===ws)return e.ALPHA;if(i===Ps)return e.RGB;if(i===cn)return e.RGBA;if(i===Kn)return e.DEPTH_COMPONENT;if(i===Vn)return e.DEPTH_STENCIL;if(i===Ds)return e.RED;if(i===eo)return e.RED_INTEGER;if(i===ui)return e.RG;if(i===Jr)return e.RG_INTEGER;if(i===Qr)return e.RGBA_INTEGER;if(i===Vi||i===ki||i===Wi||i===zi)if(o===pt)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Vi)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ki)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Vi)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ki)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wi)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zi)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===La||i===wa||i===Pa)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ca)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===La)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Da||i===Ia||i===Ua||i===ya||i===Na||i===Fa||i===Oa)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Da||i===Ia)return o===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ua)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ya)return a.COMPRESSED_R11_EAC;if(i===Na)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return a.COMPRESSED_RG11_EAC;if(i===Oa)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ba||i===Ga||i===Ha||i===Va||i===ka||i===Wa||i===za||i===Xa||i===Ka||i===Ya||i===qa||i===$a||i===Za||i===ja)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ba)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ga)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Va)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wa)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===za)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xa)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ka)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ya)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qa)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$a)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Za)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ja)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===Ja||i===er)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Qa)return o===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ja)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===er)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tr||i===nr||i===ir||i===ar)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===tr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===nr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ir)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ar)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===di?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const bp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cp=`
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

}`;class Lp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new io(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new un({vertexShader:bp,fragmentShader:Cp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wp extends Yo{constructor(n,t){super();const i=this;let r=null,a=1,o=null,c="local-floor",d=1,u=null,g=null,m=null,p=null,v=null,E=null;const D=typeof XRWebGLBinding<"u",l=new Lp,f={},A=t.getContextAttributes();let C=null,R=null;const B=[],U=[],N=new bt;let _=null;const x=new kn;x.viewport=new Nt;const te=new kn;te.viewport=new Nt;const P=[x,te],K=new qo;let z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=B[j];return ie===void 0&&(ie=new Hi,B[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=B[j];return ie===void 0&&(ie=new Hi,B[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=B[j];return ie===void 0&&(ie=new Hi,B[j]=ie),ie.getHandSpace()};function Q(j){const ie=U.indexOf(j.inputSource);if(ie===-1)return;const ce=B[ie];ce!==void 0&&(ce.update(j.inputSource,j.frame,u||o),ce.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",H);for(let j=0;j<B.length;j++){const ie=U[j];ie!==null&&(U[j]=null,B[j].disconnect(ie))}z=null,Y=null,l.reset();for(const j in f)delete f[j];n.setRenderTarget(C),v=null,p=null,m=null,r=null,R=null,lt.stop(),i.isPresenting=!1,n.setPixelRatio(_),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){c=j,i.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return m===null&&D&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",H),A.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(N),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Ge=null,Ie=null;A.depth&&(Ie=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=A.stencil?Vn:Kn,Ge=A.stencil?di:Dn);const Oe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};m=this.getBinding(),p=m.createProjectionLayer(Oe),r.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),R=new en(p.textureWidth,p.textureHeight,{format:cn,type:Qt,depthTexture:new Pi(p.textureWidth,p.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ce={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),R=new en(v.framebufferWidth,v.framebufferHeight,{format:cn,type:Qt,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(d),u=null,o=await r.requestReferenceSpace(c),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function H(j){for(let ie=0;ie<j.removed.length;ie++){const ce=j.removed[ie],Ge=U.indexOf(ce);Ge>=0&&(U[Ge]=null,B[Ge].disconnect(ce))}for(let ie=0;ie<j.added.length;ie++){const ce=j.added[ie];let Ge=U.indexOf(ce);if(Ge===-1){for(let Oe=0;Oe<B.length;Oe++)if(Oe>=U.length){U.push(ce),Ge=Oe;break}else if(U[Oe]===null){U[Oe]=ce,Ge=Oe;break}if(Ge===-1)break}const Ie=B[Ge];Ie&&Ie.connect(ce)}}const fe=new We,oe=new We;function Ae(j,ie,ce){fe.setFromMatrixPosition(ie.matrixWorld),oe.setFromMatrixPosition(ce.matrixWorld);const Ge=fe.distanceTo(oe),Ie=ie.projectionMatrix.elements,Oe=ce.projectionMatrix.elements,vt=Ie[14]/(Ie[10]-1),je=Ie[14]/(Ie[10]+1),$e=(Ie[9]+1)/Ie[5],et=(Ie[9]-1)/Ie[5],ze=(Ie[8]-1)/Ie[0],ut=(Oe[8]+1)/Oe[0],b=vt*ze,ft=vt*ut,Ke=Ge/(-ze+ut),tt=Ke*-ze;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(tt),j.translateZ(Ke),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ie[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Te=vt+Ke,S=je+Ke,s=b-tt,I=ft+(Ge-tt),$=$e*je/S*Te,J=et*je/S*Te;j.projectionMatrix.makePerspective(s,I,$,J,Te,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ue(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ie=j.near,ce=j.far;l.texture!==null&&(l.depthNear>0&&(ie=l.depthNear),l.depthFar>0&&(ce=l.depthFar)),K.near=te.near=x.near=ie,K.far=te.far=x.far=ce,(z!==K.near||Y!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),z=K.near,Y=K.far),K.layers.mask=j.layers.mask|6,x.layers.mask=K.layers.mask&-5,te.layers.mask=K.layers.mask&-3;const Ge=j.parent,Ie=K.cameras;Ue(K,Ge);for(let Oe=0;Oe<Ie.length;Oe++)Ue(Ie[Oe],Ge);Ie.length===2?Ae(K,x,te):K.projectionMatrix.copy(x.projectionMatrix),Ee(j,K,Ge)};function Ee(j,ie,ce){ce===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$o*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(p===null&&v===null))return d},this.setFoveation=function(j){d=j,p!==null&&(p.fixedFoveation=j),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=j)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(K)},this.getCameraTexture=function(j){return f[j]};let Fe=null;function st(j,ie){if(g=ie.getViewerPose(u||o),E=ie,g!==null){const ce=g.views;v!==null&&(n.setRenderTargetFramebuffer(R,v.framebuffer),n.setRenderTarget(R));let Ge=!1;ce.length!==K.cameras.length&&(K.cameras.length=0,Ge=!0);for(let je=0;je<ce.length;je++){const $e=ce[je];let et=null;if(v!==null)et=v.getViewport($e);else{const ut=m.getViewSubImage(p,$e);et=ut.viewport,je===0&&(n.setRenderTargetTextures(R,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(R))}let ze=P[je];ze===void 0&&(ze=new kn,ze.layers.enable(je),ze.viewport=new Nt,P[je]=ze),ze.matrix.fromArray($e.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray($e.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(et.x,et.y,et.width,et.height),je===0&&(K.matrix.copy(ze.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ge===!0&&K.cameras.push(ze)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){m=i.getBinding();const je=m.getDepthInformation(ce[0]);je&&je.isValid&&je.texture&&l.init(je,r.renderState)}if(Ie&&Ie.includes("camera-access")&&D){n.state.unbindTexture(),m=i.getBinding();for(let je=0;je<ce.length;je++){const $e=ce[je].camera;if($e){let et=f[$e];et||(et=new io,f[$e]=et);const ze=m.getCameraImage($e);et.sourceTexture=ze}}}}for(let ce=0;ce<B.length;ce++){const Ge=U[ce],Ie=B[ce];Ge!==null&&Ie!==void 0&&Ie.update(Ge,ie,u||o)}Fe&&Fe(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),E=null}const lt=new Co;lt.setAnimationLoop(st),this.setAnimationLoop=function(j){Fe=j},this.dispose=function(){}}}const An=new so,Pp=new tn;function Dp(e,n){function t(l,f){l.matrixAutoUpdate===!0&&l.updateMatrix(),f.value.copy(l.matrix)}function i(l,f){f.color.getRGB(l.fogColor.value,oo(e)),f.isFog?(l.fogNear.value=f.near,l.fogFar.value=f.far):f.isFogExp2&&(l.fogDensity.value=f.density)}function r(l,f,A,C,R){f.isMeshBasicMaterial?a(l,f):f.isMeshLambertMaterial?(a(l,f),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(l,f),m(l,f)):f.isMeshPhongMaterial?(a(l,f),g(l,f),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(l,f),p(l,f),f.isMeshPhysicalMaterial&&v(l,f,R)):f.isMeshMatcapMaterial?(a(l,f),E(l,f)):f.isMeshDepthMaterial?a(l,f):f.isMeshDistanceMaterial?(a(l,f),D(l,f)):f.isMeshNormalMaterial?a(l,f):f.isLineBasicMaterial?(o(l,f),f.isLineDashedMaterial&&c(l,f)):f.isPointsMaterial?d(l,f,A,C):f.isSpriteMaterial?u(l,f):f.isShadowMaterial?(l.color.value.copy(f.color),l.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(l,f){l.opacity.value=f.opacity,f.color&&l.diffuse.value.copy(f.color),f.emissive&&l.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(l.map.value=f.map,t(f.map,l.mapTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.bumpMap&&(l.bumpMap.value=f.bumpMap,t(f.bumpMap,l.bumpMapTransform),l.bumpScale.value=f.bumpScale,f.side===Bt&&(l.bumpScale.value*=-1)),f.normalMap&&(l.normalMap.value=f.normalMap,t(f.normalMap,l.normalMapTransform),l.normalScale.value.copy(f.normalScale),f.side===Bt&&l.normalScale.value.negate()),f.displacementMap&&(l.displacementMap.value=f.displacementMap,t(f.displacementMap,l.displacementMapTransform),l.displacementScale.value=f.displacementScale,l.displacementBias.value=f.displacementBias),f.emissiveMap&&(l.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,l.emissiveMapTransform)),f.specularMap&&(l.specularMap.value=f.specularMap,t(f.specularMap,l.specularMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest);const A=n.get(f),C=A.envMap,R=A.envMapRotation;C&&(l.envMap.value=C,An.copy(R),An.x*=-1,An.y*=-1,An.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),l.envMapRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(An)),l.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=f.reflectivity,l.ior.value=f.ior,l.refractionRatio.value=f.refractionRatio),f.lightMap&&(l.lightMap.value=f.lightMap,l.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,l.lightMapTransform)),f.aoMap&&(l.aoMap.value=f.aoMap,l.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,l.aoMapTransform))}function o(l,f){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,f.map&&(l.map.value=f.map,t(f.map,l.mapTransform))}function c(l,f){l.dashSize.value=f.dashSize,l.totalSize.value=f.dashSize+f.gapSize,l.scale.value=f.scale}function d(l,f,A,C){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,l.size.value=f.size*A,l.scale.value=C*.5,f.map&&(l.map.value=f.map,t(f.map,l.uvTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest)}function u(l,f){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,l.rotation.value=f.rotation,f.map&&(l.map.value=f.map,t(f.map,l.mapTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest)}function g(l,f){l.specular.value.copy(f.specular),l.shininess.value=Math.max(f.shininess,1e-4)}function m(l,f){f.gradientMap&&(l.gradientMap.value=f.gradientMap)}function p(l,f){l.metalness.value=f.metalness,f.metalnessMap&&(l.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,l.metalnessMapTransform)),l.roughness.value=f.roughness,f.roughnessMap&&(l.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,l.roughnessMapTransform)),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)}function v(l,f,A){l.ior.value=f.ior,f.sheen>0&&(l.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),l.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(l.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,l.sheenColorMapTransform)),f.sheenRoughnessMap&&(l.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,l.sheenRoughnessMapTransform))),f.clearcoat>0&&(l.clearcoat.value=f.clearcoat,l.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(l.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,l.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(l.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&l.clearcoatNormalScale.value.negate())),f.dispersion>0&&(l.dispersion.value=f.dispersion),f.iridescence>0&&(l.iridescence.value=f.iridescence,l.iridescenceIOR.value=f.iridescenceIOR,l.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(l.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,l.iridescenceMapTransform)),f.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),f.transmission>0&&(l.transmission.value=f.transmission,l.transmissionSamplerMap.value=A.texture,l.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(l.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,l.transmissionMapTransform)),l.thickness.value=f.thickness,f.thicknessMap&&(l.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=f.attenuationDistance,l.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(l.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(l.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=f.specularIntensity,l.specularColor.value.copy(f.specularColor),f.specularColorMap&&(l.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,l.specularColorMapTransform)),f.specularIntensityMap&&(l.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,l.specularIntensityMapTransform))}function E(l,f){f.matcap&&(l.matcap.value=f.matcap)}function D(l,f){const A=n.get(f).light;l.referencePosition.value.setFromMatrixPosition(A.matrixWorld),l.nearDistance.value=A.shadow.camera.near,l.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ip(e,n,t,i){let r={},a={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function d(A,C){const R=C.program;i.uniformBlockBinding(A,R)}function u(A,C){let R=r[A.id];R===void 0&&(E(A),R=g(A),r[A.id]=R,A.addEventListener("dispose",l));const B=C.program;i.updateUBOMapping(A,B);const U=n.render.frame;a[A.id]!==U&&(p(A),a[A.id]=U)}function g(A){const C=m();A.__bindingPointIndex=C;const R=e.createBuffer(),B=A.__size,U=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,B,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,R),R}function m(){for(let A=0;A<c;A++)if(o.indexOf(A)===-1)return o.push(A),A;return mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){const C=r[A.id],R=A.uniforms,B=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let U=0,N=R.length;U<N;U++){const _=Array.isArray(R[U])?R[U]:[R[U]];for(let x=0,te=_.length;x<te;x++){const P=_[x];if(v(P,U,x,B)===!0){const K=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let Q=0;Q<z.length;Q++){const W=z[Q],H=D(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,K+Y,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,Y),Y+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,K,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(A,C,R,B){const U=A.value,N=C+"_"+R;if(B[N]===void 0)return typeof U=="number"||typeof U=="boolean"?B[N]=U:B[N]=U.clone(),!0;{const _=B[N];if(typeof U=="number"||typeof U=="boolean"){if(_!==U)return B[N]=U,!0}else if(_.equals(U)===!1)return _.copy(U),!0}return!1}function E(A){const C=A.uniforms;let R=0;const B=16;for(let N=0,_=C.length;N<_;N++){const x=Array.isArray(C[N])?C[N]:[C[N]];for(let te=0,P=x.length;te<P;te++){const K=x[te],z=Array.isArray(K.value)?K.value:[K.value];for(let Y=0,Q=z.length;Y<Q;Y++){const W=z[Y],H=D(W),fe=R%B,oe=fe%H.boundary,Ae=fe+oe;R+=oe,Ae!==0&&B-Ae<H.storage&&(R+=B-Ae),K.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=R,R+=H.storage}}}const U=R%B;return U>0&&(R+=B-U),A.__size=R,A.__cache={},this}function D(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):dt("WebGLRenderer: Unsupported uniform value type.",A),C}function l(A){const C=A.target;C.removeEventListener("dispose",l);const R=o.indexOf(C.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function f(){for(const A in r)e.deleteBuffer(r[A]);o=[],r={},a={}}return{bind:d,update:u,dispose:f}}const Up=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qt=null;function yp(){return qt===null&&(qt=new Zo(Up,16,16,ui,Sn),qt.name="DFG_LUT",qt.minFilter=wt,qt.magFilter=wt,qt.wrapS=Di,qt.wrapT=Di,qt.generateMipmaps=!1,qt.needsUpdate=!0),qt}class Np{constructor(n={}){const{canvas:t=Wo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:v=Qt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=o;const D=v,l=new Set([Qr,Jr,eo]),f=new Set([Qt,Dn,Ui,di,to,no]),A=new Uint32Array(4),C=new Int32Array(4);let R=null,B=null;const U=[],N=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let te=!1;this._outputColorSpace=Pn;let P=0,K=0,z=null,Y=-1,Q=null;const W=new Nt,H=new Nt;let fe=null;const oe=new at(0);let Ae=0,Ue=t.width,Ee=t.height,Fe=1,st=null,lt=null;const j=new Nt(0,0,Ue,Ee),ie=new Nt(0,0,Ue,Ee);let ce=!1;const Ge=new qr;let Ie=!1,Oe=!1;const vt=new tn,je=new We,$e=new Nt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function ut(){return z===null?Fe:1}let b=i;function ft(h,y){return t.getContext(h,y)}try{const h={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zo}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),b===null){const y="webgl2";if(b=ft(y,h),b===null)throw ft(y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw mt("WebGLRenderer: "+h.message),h}let Ke,tt,Te,S,s,I,$,J,q,Se,se,we,ye,ee,ae,xe,Me,_e,Be,w,le,re,ge;function ne(){Ke=new Nd(b),Ke.init(),le=new Rp(b,Ke),tt=new Cd(b,Ke,n,le),Te=new Tp(b,Ke),tt.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),S=new Bd(b),s=new cp,I=new Ap(b,Ke,Te,s,tt,le,S),$=new yd(x),J=new kl(b),re=new Rd(b,J),q=new Fd(b,J,S,re),Se=new Hd(b,q,J,re,S),_e=new Gd(b,tt,I),ae=new Ld(s),se=new lp(x,$,Ke,tt,re,ae),we=new Dp(x,s),ye=new dp,ee=new gp(Ke),Me=new Ad(x,$,Te,Se,E,d),xe=new Mp(x,Se,tt),ge=new Ip(b,S,tt,Te),Be=new bd(b,Ke,S),w=new Od(b,Ke,S),S.programs=se.programs,x.capabilities=tt,x.extensions=Ke,x.properties=s,x.renderLists=ye,x.shadowMap=xe,x.state=Te,x.info=S}ne(),D!==Qt&&(_=new kd(D,t.width,t.height,r,a));const k=new wp(x,b);this.xr=k,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=Ke.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=Ke.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(h){h!==void 0&&(Fe=h,this.setSize(Ue,Ee,!1))},this.getSize=function(h){return h.set(Ue,Ee)},this.setSize=function(h,y,V=!0){if(k.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=h,Ee=y,t.width=Math.floor(h*Fe),t.height=Math.floor(y*Fe),V===!0&&(t.style.width=h+"px",t.style.height=y+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,h,y)},this.getDrawingBufferSize=function(h){return h.set(Ue*Fe,Ee*Fe).floor()},this.setDrawingBufferSize=function(h,y,V){Ue=h,Ee=y,Fe=V,t.width=Math.floor(h*V),t.height=Math.floor(y*V),this.setViewport(0,0,h,y)},this.setEffects=function(h){if(D===Qt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let y=0;y<h.length;y++)if(h[y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(W)},this.getViewport=function(h){return h.copy(j)},this.setViewport=function(h,y,V,G){h.isVector4?j.set(h.x,h.y,h.z,h.w):j.set(h,y,V,G),Te.viewport(W.copy(j).multiplyScalar(Fe).round())},this.getScissor=function(h){return h.copy(ie)},this.setScissor=function(h,y,V,G){h.isVector4?ie.set(h.x,h.y,h.z,h.w):ie.set(h,y,V,G),Te.scissor(H.copy(ie).multiplyScalar(Fe).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(h){Te.setScissorTest(ce=h)},this.setOpaqueSort=function(h){st=h},this.setTransparentSort=function(h){lt=h},this.getClearColor=function(h){return h.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(h=!0,y=!0,V=!0){let G=0;if(h){let O=!1;if(z!==null){const ue=z.texture.format;O=l.has(ue)}if(O){const ue=z.texture.type,ve=f.has(ue),pe=Me.getClearColor(),Re=Me.getClearAlpha(),Le=pe.r,Ve=pe.g,He=pe.b;ve?(A[0]=Le,A[1]=Ve,A[2]=He,A[3]=Re,b.clearBufferuiv(b.COLOR,0,A)):(C[0]=Le,C[1]=Ve,C[2]=He,C[3]=Re,b.clearBufferiv(b.COLOR,0,C))}else G|=b.COLOR_BUFFER_BIT}y&&(G|=b.DEPTH_BUFFER_BIT),V&&(G|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&b.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),Me.dispose(),ye.dispose(),ee.dispose(),s.dispose(),$.dispose(),Se.dispose(),re.dispose(),ge.dispose(),se.dispose(),k.dispose(),k.removeEventListener("sessionstart",In),k.removeEventListener("sessionend",_i),an.stop()};function de(h){h.preventDefault(),Ta("WebGLRenderer: Context Lost."),te=!0}function Ne(){Ta("WebGLRenderer: Context Restored."),te=!1;const h=S.autoReset,y=xe.enabled,V=xe.autoUpdate,G=xe.needsUpdate,O=xe.type;ne(),S.autoReset=h,xe.enabled=y,xe.autoUpdate=V,xe.needsUpdate=G,xe.type=O}function Qe(h){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function nt(h){const y=h.target;y.removeEventListener("dispose",nt),Vt(y)}function Vt(h){kt(h),s.remove(h)}function kt(h){const y=s.get(h).programs;y!==void 0&&(y.forEach(function(V){se.releaseProgram(V)}),h.isShaderMaterial&&se.releaseShaderCache(h))}this.renderBufferDirect=function(h,y,V,G,O,ue){y===null&&(y=et);const ve=O.isMesh&&O.matrixWorld.determinant()<0,pe=Oi(h,y,V,G,O);Te.setMaterial(G,ve);let Re=V.index,Le=1;if(G.wireframe===!0){if(Re=q.getWireframeAttribute(V),Re===void 0)return;Le=2}const Ve=V.drawRange,He=V.attributes.position;let De=Ve.start*Le,rt=(Ve.start+Ve.count)*Le;ue!==null&&(De=Math.max(De,ue.start*Le),rt=Math.min(rt,(ue.start+ue.count)*Le)),Re!==null?(De=Math.max(De,0),rt=Math.min(rt,Re.count)):He!=null&&(De=Math.max(De,0),rt=Math.min(rt,He.count));const _t=rt-De;if(_t<0||_t===1/0)return;re.setup(O,G,pe,V,Re);let ht,it=Be;if(Re!==null&&(ht=J.get(Re),it=w,it.setIndex(ht)),O.isMesh)G.wireframe===!0?(Te.setLineWidth(G.wireframeLinewidth*ut()),it.setMode(b.LINES)):it.setMode(b.TRIANGLES);else if(O.isLine){let xt=G.linewidth;xt===void 0&&(xt=1),Te.setLineWidth(xt*ut()),O.isLineSegments?it.setMode(b.LINES):O.isLineLoop?it.setMode(b.LINE_LOOP):it.setMode(b.LINE_STRIP)}else O.isPoints?it.setMode(b.POINTS):O.isSprite&&it.setMode(b.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)$r("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))it.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const xt=O._multiDrawStarts,be=O._multiDrawCounts,Pt=O._multiDrawCount,qe=Re?J.get(Re).bytesPerElement:1,Ct=s.get(G).currentProgram.getUniforms();for(let Dt=0;Dt<Pt;Dt++)Ct.setValue(b,"_gl_DrawID",Dt),it.render(xt[Dt]/qe,be[Dt])}else if(O.isInstancedMesh)it.renderInstances(De,_t,O.count);else if(V.isInstancedBufferGeometry){const xt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,be=Math.min(V.instanceCount,xt);it.renderInstances(De,_t,be)}else it.render(De,_t)};function mi(h,y,V){h.transparent===!0&&h.side===Jt&&h.forceSinglePass===!1?(h.side=Bt,h.needsUpdate=!0,yn(h,y,V),h.side=Xn,h.needsUpdate=!0,yn(h,y,V),h.side=Jt):yn(h,y,V)}this.compile=function(h,y,V=null){V===null&&(V=h),B=ee.get(V),B.init(y),N.push(B),V.traverseVisible(function(O){O.isLight&&O.layers.test(y.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),h!==V&&h.traverseVisible(function(O){O.isLight&&O.layers.test(y.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),B.setupLights();const G=new Set;return h.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ue=O.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){const pe=ue[ve];mi(pe,V,O),G.add(pe)}else mi(ue,V,O),G.add(ue)}),B=N.pop(),G},this.compileAsync=function(h,y,V=null){const G=this.compile(h,y,V);return new Promise(O=>{function ue(){if(G.forEach(function(ve){s.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){O(h);return}setTimeout(ue,10)}Ke.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let $n=null;function En(h){$n&&$n(h)}function In(){an.stop()}function _i(){an.start()}const an=new Co;an.setAnimationLoop(En),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(h){$n=h,k.setAnimationLoop(h),h===null?an.stop():an.start()},k.addEventListener("sessionstart",In),k.addEventListener("sessionend",_i),this.render=function(h,y){if(y!==void 0&&y.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(te===!0)return;const V=k.enabled===!0&&k.isPresenting===!0,G=_!==null&&(z===null||V)&&_.begin(x,z);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(y),y=k.getCamera()),h.isScene===!0&&h.onBeforeRender(x,h,y,z),B=ee.get(h,N.length),B.init(y),N.push(B),vt.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),Ge.setFromProjectionMatrix(vt,Aa,y.reversedDepth),Oe=this.localClippingEnabled,Ie=ae.init(this.clippingPlanes,Oe),R=ye.get(h,U.length),R.init(),U.push(R),k.enabled===!0&&k.isPresenting===!0){const ve=x.xr.getDepthSensingMesh();ve!==null&&Zn(ve,y,-1/0,x.sortObjects)}Zn(h,y,0,x.sortObjects),R.finish(),x.sortObjects===!0&&R.sort(st,lt),ze=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,ze&&Me.addToRenderList(R,h),this.info.render.frame++,Ie===!0&&ae.beginShadows();const O=B.state.shadowsArray;if(xe.render(O,h,y),Ie===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&_.hasRenderPass())===!1){const ve=R.opaque,pe=R.transmissive;if(B.setupLights(),y.isArrayCamera){const Re=y.cameras;if(pe.length>0)for(let Le=0,Ve=Re.length;Le<Ve;Le++){const He=Re[Le];gi(ve,pe,h,He)}ze&&Me.render(h);for(let Le=0,Ve=Re.length;Le<Ve;Le++){const He=Re[Le];jn(R,h,He,He.viewport)}}else pe.length>0&&gi(ve,pe,h,y),ze&&Me.render(h),jn(R,h,y)}z!==null&&K===0&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),G&&_.end(x),h.isScene===!0&&h.onAfterRender(x,h,y),re.resetDefaultState(),Y=-1,Q=null,N.pop(),N.length>0?(B=N[N.length-1],Ie===!0&&ae.setGlobalState(x.clippingPlanes,B.state.camera)):B=null,U.pop(),U.length>0?R=U[U.length-1]:R=null};function Zn(h,y,V,G){if(h.visible===!1)return;if(h.layers.test(y.layers)){if(h.isGroup)V=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(y);else if(h.isLight)B.pushLight(h),h.castShadow&&B.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Ge.intersectsSprite(h)){G&&$e.setFromMatrixPosition(h.matrixWorld).applyMatrix4(vt);const ve=Se.update(h),pe=h.material;pe.visible&&R.push(h,ve,pe,V,$e.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Ge.intersectsObject(h))){const ve=Se.update(h),pe=h.material;if(G&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),$e.copy(h.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),$e.copy(ve.boundingSphere.center)),$e.applyMatrix4(h.matrixWorld).applyMatrix4(vt)),Array.isArray(pe)){const Re=ve.groups;for(let Le=0,Ve=Re.length;Le<Ve;Le++){const He=Re[Le],De=pe[He.materialIndex];De&&De.visible&&R.push(h,ve,De,V,$e.z,He)}}else pe.visible&&R.push(h,ve,pe,V,$e.z,null)}}const ue=h.children;for(let ve=0,pe=ue.length;ve<pe;ve++)Zn(ue[ve],y,V,G)}function jn(h,y,V,G){const{opaque:O,transmissive:ue,transparent:ve}=h;B.setupLightsView(V),Ie===!0&&ae.setGlobalState(x.clippingPlanes,V),G&&Te.viewport(W.copy(G)),O.length>0&&Un(O,y,V),ue.length>0&&Un(ue,y,V),ve.length>0&&Un(ve,y,V),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function gi(h,y,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[G.id]===void 0){const De=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[G.id]=new en(1,1,{generateMipmaps:!0,type:De?Sn:Qt,minFilter:_n,samples:Math.max(4,tt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const ue=B.state.transmissionRenderTarget[G.id],ve=G.viewport||W;ue.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);const pe=x.getRenderTarget(),Re=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(ue),x.getClearColor(oe),Ae=x.getClearAlpha(),Ae<1&&x.setClearColor(16777215,.5),x.clear(),ze&&Me.render(V);const Ve=x.toneMapping;x.toneMapping=Wt;const He=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),B.setupLightsView(G),Ie===!0&&ae.setGlobalState(x.clippingPlanes,G),Un(h,V,G),I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let rt=0,_t=y.length;rt<_t;rt++){const ht=y[rt],{object:it,geometry:xt,material:be,group:Pt}=ht;if(be.side===Jt&&it.layers.test(G.layers)){const qe=be.side;be.side=Bt,be.needsUpdate=!0,vi(it,V,G,xt,be,Pt),be.side=qe,be.needsUpdate=!0,De=!0}}De===!0&&(I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue))}x.setRenderTarget(pe,Re,Le),x.setClearColor(oe,Ae),He!==void 0&&(G.viewport=He),x.toneMapping=Ve}function Un(h,y,V){const G=y.isScene===!0?y.overrideMaterial:null;for(let O=0,ue=h.length;O<ue;O++){const ve=h[O],{object:pe,geometry:Re,group:Le}=ve;let Ve=ve.material;Ve.allowOverride===!0&&G!==null&&(Ve=G),pe.layers.test(V.layers)&&vi(pe,y,V,Re,Ve,Le)}}function vi(h,y,V,G,O,ue){h.onBeforeRender(x,y,V,G,O,ue),h.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),O.onBeforeRender(x,y,V,G,h,ue),O.transparent===!0&&O.side===Jt&&O.forceSinglePass===!1?(O.side=Bt,O.needsUpdate=!0,x.renderBufferDirect(V,y,G,O,h,ue),O.side=Xn,O.needsUpdate=!0,x.renderBufferDirect(V,y,G,O,h,ue),O.side=Jt):x.renderBufferDirect(V,y,G,O,h,ue),h.onAfterRender(x,y,V,G,O,ue)}function yn(h,y,V){y.isScene!==!0&&(y=et);const G=s.get(h),O=B.state.lights,ue=B.state.shadowsArray,ve=O.state.version,pe=se.getParameters(h,O.state,ue,y,V),Re=se.getProgramCacheKey(pe);let Le=G.programs;G.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?y.environment:null,G.fog=y.fog;const Ve=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;G.envMap=$.get(h.envMap||G.environment,Ve),G.envMapRotation=G.environment!==null&&h.envMap===null?y.environmentRotation:h.envMapRotation,Le===void 0&&(h.addEventListener("dispose",nt),Le=new Map,G.programs=Le);let He=Le.get(Re);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===ve)return Si(h,pe),He}else pe.uniforms=se.getUniforms(h),h.onBeforeCompile(pe,x),He=se.acquireProgram(pe,Re),Le.set(Re,He),G.uniforms=pe.uniforms;const De=G.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(De.clippingPlanes=ae.uniform),Si(h,pe),G.needsLights=Bi(h),G.lightsStateVersion=ve,G.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function Qn(h){if(h.uniformsList===null){const y=h.currentProgram.getUniforms();h.uniformsList=wi.seqWithValue(y.seq,h.uniforms)}return h.uniformsList}function Si(h,y){const V=s.get(h);V.outputColorSpace=y.outputColorSpace,V.batching=y.batching,V.batchingColor=y.batchingColor,V.instancing=y.instancing,V.instancingColor=y.instancingColor,V.instancingMorph=y.instancingMorph,V.skinning=y.skinning,V.morphTargets=y.morphTargets,V.morphNormals=y.morphNormals,V.morphColors=y.morphColors,V.morphTargetsCount=y.morphTargetsCount,V.numClippingPlanes=y.numClippingPlanes,V.numIntersection=y.numClipIntersection,V.vertexAlphas=y.vertexAlphas,V.vertexTangents=y.vertexTangents,V.toneMapping=y.toneMapping}function Oi(h,y,V,G,O){y.isScene!==!0&&(y=et),I.resetTextureUnits();const ue=y.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?y.environment:null,pe=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Gt,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=$.get(G.envMap||ve,Re),Ve=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,He=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,_t=!!V.morphAttributes.color;let ht=Wt;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ht=x.toneMapping);const it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=it!==void 0?it.length:0,be=s.get(G),Pt=B.state.lights;if(Ie===!0&&(Oe===!0||h!==Q)){const St=h===Q&&G.id===Y;ae.setState(G,h,St)}let qe=!1;G.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Pt.state.version||be.outputColorSpace!==pe||O.isBatchedMesh&&be.batching===!1||!O.isBatchedMesh&&be.batching===!0||O.isBatchedMesh&&be.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&be.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&be.instancing===!1||!O.isInstancedMesh&&be.instancing===!0||O.isSkinnedMesh&&be.skinning===!1||!O.isSkinnedMesh&&be.skinning===!0||O.isInstancedMesh&&be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&be.instancingMorph===!1&&O.morphTexture!==null||be.envMap!==Le||G.fog===!0&&be.fog!==ue||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ae.numPlanes||be.numIntersection!==ae.numIntersection)||be.vertexAlphas!==Ve||be.vertexTangents!==He||be.morphTargets!==De||be.morphNormals!==rt||be.morphColors!==_t||be.toneMapping!==ht||be.morphTargetsCount!==xt)&&(qe=!0):(qe=!0,be.__version=G.version);let Ct=be.currentProgram;qe===!0&&(Ct=yn(G,y,O));let Dt=!1,rn=!1,on=!1;const ct=Ct.getUniforms(),Mt=be.uniforms;if(Te.useProgram(Ct.program)&&(Dt=!0,rn=!0,on=!0),G.id!==Y&&(Y=G.id,rn=!0),Dt||Q!==h){Te.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),ct.setValue(b,"projectionMatrix",h.projectionMatrix),ct.setValue(b,"viewMatrix",h.matrixWorldInverse);const Kt=ct.map.cameraPosition;Kt!==void 0&&Kt.setValue(b,je.setFromMatrixPosition(h.matrixWorld)),tt.logarithmicDepthBuffer&&ct.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),Q!==h&&(Q=h,rn=!0,on=!0)}if(be.needsLights&&(Pt.state.directionalShadowMap.length>0&&ct.setValue(b,"directionalShadowMap",Pt.state.directionalShadowMap,I),Pt.state.spotShadowMap.length>0&&ct.setValue(b,"spotShadowMap",Pt.state.spotShadowMap,I),Pt.state.pointShadowMap.length>0&&ct.setValue(b,"pointShadowMap",Pt.state.pointShadowMap,I)),O.isSkinnedMesh){ct.setOptional(b,O,"bindMatrix"),ct.setOptional(b,O,"bindMatrixInverse");const St=O.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ct.setValue(b,"boneTexture",St.boneTexture,I))}O.isBatchedMesh&&(ct.setOptional(b,O,"batchingTexture"),ct.setValue(b,"batchingTexture",O._matricesTexture,I),ct.setOptional(b,O,"batchingIdTexture"),ct.setValue(b,"batchingIdTexture",O._indirectTexture,I),ct.setOptional(b,O,"batchingColorTexture"),O._colorsTexture!==null&&ct.setValue(b,"batchingColorTexture",O._colorsTexture,I));const Xt=V.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&_e.update(O,V,Ct),(rn||be.receiveShadow!==O.receiveShadow)&&(be.receiveShadow=O.receiveShadow,ct.setValue(b,"receiveShadow",O.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&y.environment!==null&&(Mt.envMapIntensity.value=y.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=yp()),rn&&(ct.setValue(b,"toneMappingExposure",x.toneMappingExposure),be.needsLights&&xn(Mt,on),ue&&G.fog===!0&&we.refreshFogUniforms(Mt,ue),we.refreshMaterialUniforms(Mt,G,Fe,Ee,B.state.transmissionRenderTarget[h.id]),wi.upload(b,Qn(be),Mt,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wi.upload(b,Qn(be),Mt,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(b,"center",O.center),ct.setValue(b,"modelViewMatrix",O.modelViewMatrix),ct.setValue(b,"normalMatrix",O.normalMatrix),ct.setValue(b,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const St=G.uniformsGroups;for(let Kt=0,M=St.length;Kt<M;Kt++){const F=St[Kt];ge.update(F,Ct),ge.bind(F,Ct)}}return Ct}function xn(h,y){h.ambientLightColor.needsUpdate=y,h.lightProbe.needsUpdate=y,h.directionalLights.needsUpdate=y,h.directionalLightShadows.needsUpdate=y,h.pointLights.needsUpdate=y,h.pointLightShadows.needsUpdate=y,h.spotLights.needsUpdate=y,h.spotLightShadows.needsUpdate=y,h.rectAreaLights.needsUpdate=y,h.hemisphereLights.needsUpdate=y}function Bi(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(h,y,V){const G=s.get(h);G.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=y,s.get(h.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,y){const V=s.get(h);V.__webglFramebuffer=y,V.__useDefaultFramebuffer=y===void 0};const Ei=b.createFramebuffer();this.setRenderTarget=function(h,y=0,V=0){z=h,P=y,K=V;let G=null,O=!1,ue=!1;if(h){const pe=s.get(h);if(pe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(b.FRAMEBUFFER,pe.__webglFramebuffer),W.copy(h.viewport),H.copy(h.scissor),fe=h.scissorTest,Te.viewport(W),Te.scissor(H),Te.setScissorTest(fe),Y=-1;return}else if(pe.__webglFramebuffer===void 0)I.setupRenderTarget(h);else if(pe.__hasExternalTextures)I.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ve=h.depthTexture;if(pe.__boundDepthTexture!==Ve){if(Ve!==null&&s.has(Ve)&&(h.width!==Ve.image.width||h.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(h)}}const Re=h.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ue=!0);const Le=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Le[y])?G=Le[y][V]:G=Le[y],O=!0):h.samples>0&&I.useMultisampledRTT(h)===!1?G=s.get(h).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[V]:G=Le,W.copy(h.viewport),H.copy(h.scissor),fe=h.scissorTest}else W.copy(j).multiplyScalar(Fe).floor(),H.copy(ie).multiplyScalar(Fe).floor(),fe=ce;if(V!==0&&(G=Ei),Te.bindFramebuffer(b.FRAMEBUFFER,G)&&Te.drawBuffers(h,G),Te.viewport(W),Te.scissor(H),Te.setScissorTest(fe),O){const pe=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+y,pe.__webglTexture,V)}else if(ue){const pe=y;for(let Re=0;Re<h.textures.length;Re++){const Le=s.get(h.textures[Re]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Re,Le.__webglTexture,V,pe)}}else if(h!==null&&V!==0){const pe=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,pe.__webglTexture,V)}Y=-1},this.readRenderTargetPixels=function(h,y,V,G,O,ue,ve,pe=0){if(!(h&&h.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Re){Te.bindFramebuffer(b.FRAMEBUFFER,Re);try{const Le=h.textures[pe],Ve=Le.format,He=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+pe),!tt.textureFormatReadable(Ve)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(He)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=h.width-G&&V>=0&&V<=h.height-O&&b.readPixels(y,V,G,O,le.convert(Ve),le.convert(He),ue)}finally{const Le=z!==null?s.get(z).__webglFramebuffer:null;Te.bindFramebuffer(b.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(h,y,V,G,O,ue,ve,pe=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Re)if(y>=0&&y<=h.width-G&&V>=0&&V<=h.height-O){Te.bindFramebuffer(b.FRAMEBUFFER,Re);const Le=h.textures[pe],Ve=Le.format,He=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+pe),!tt.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,De),b.bufferData(b.PIXEL_PACK_BUFFER,ue.byteLength,b.STREAM_READ),b.readPixels(y,V,G,O,le.convert(Ve),le.convert(He),0);const rt=z!==null?s.get(z).__webglFramebuffer:null;Te.bindFramebuffer(b.FRAMEBUFFER,rt);const _t=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Xo(b,_t,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,De),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ue),b.deleteBuffer(De),b.deleteSync(_t),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,y=null,V=0){const G=Math.pow(2,-V),O=Math.floor(h.image.width*G),ue=Math.floor(h.image.height*G),ve=y!==null?y.x:0,pe=y!==null?y.y:0;I.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,V,0,0,ve,pe,O,ue),Te.unbindTexture()};const xi=b.createFramebuffer(),Gi=b.createFramebuffer();this.copyTextureToTexture=function(h,y,V=null,G=null,O=0,ue=0){let ve,pe,Re,Le,Ve,He,De,rt,_t;const ht=h.isCompressedTexture?h.mipmaps[ue]:h.image;if(V!==null)ve=V.max.x-V.min.x,pe=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,Ve=V.min.y,He=V.isBox3?V.min.z:0;else{const Mt=Math.pow(2,-O);ve=Math.floor(ht.width*Mt),pe=Math.floor(ht.height*Mt),h.isDataArrayTexture?Re=ht.depth:h.isData3DTexture?Re=Math.floor(ht.depth*Mt):Re=1,Le=0,Ve=0,He=0}G!==null?(De=G.x,rt=G.y,_t=G.z):(De=0,rt=0,_t=0);const it=le.convert(y.format),xt=le.convert(y.type);let be;y.isData3DTexture?(I.setTexture3D(y,0),be=b.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(I.setTexture2DArray(y,0),be=b.TEXTURE_2D_ARRAY):(I.setTexture2D(y,0),be=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,y.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,y.unpackAlignment);const Pt=b.getParameter(b.UNPACK_ROW_LENGTH),qe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Ct=b.getParameter(b.UNPACK_SKIP_PIXELS),Dt=b.getParameter(b.UNPACK_SKIP_ROWS),rn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ht.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ht.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Le),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ve),b.pixelStorei(b.UNPACK_SKIP_IMAGES,He);const on=h.isDataArrayTexture||h.isData3DTexture,ct=y.isDataArrayTexture||y.isData3DTexture;if(h.isDepthTexture){const Mt=s.get(h),Xt=s.get(y),St=s.get(Mt.__renderTarget),Kt=s.get(Xt.__renderTarget);Te.bindFramebuffer(b.READ_FRAMEBUFFER,St.__webglFramebuffer),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let M=0;M<Re;M++)on&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(h).__webglTexture,O,He+M),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(y).__webglTexture,ue,_t+M)),b.blitFramebuffer(Le,Ve,ve,pe,De,rt,ve,pe,b.DEPTH_BUFFER_BIT,b.NEAREST);Te.bindFramebuffer(b.READ_FRAMEBUFFER,null),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(O!==0||h.isRenderTargetTexture||s.has(h)){const Mt=s.get(h),Xt=s.get(y);Te.bindFramebuffer(b.READ_FRAMEBUFFER,xi),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,Gi);for(let St=0;St<Re;St++)on?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,O,He+St):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Mt.__webglTexture,O),ct?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Xt.__webglTexture,ue,_t+St):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Xt.__webglTexture,ue),O!==0?b.blitFramebuffer(Le,Ve,ve,pe,De,rt,ve,pe,b.COLOR_BUFFER_BIT,b.NEAREST):ct?b.copyTexSubImage3D(be,ue,De,rt,_t+St,Le,Ve,ve,pe):b.copyTexSubImage2D(be,ue,De,rt,Le,Ve,ve,pe);Te.bindFramebuffer(b.READ_FRAMEBUFFER,null),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else ct?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(be,ue,De,rt,_t,ve,pe,Re,it,xt,ht.data):y.isCompressedArrayTexture?b.compressedTexSubImage3D(be,ue,De,rt,_t,ve,pe,Re,it,ht.data):b.texSubImage3D(be,ue,De,rt,_t,ve,pe,Re,it,xt,ht):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ue,De,rt,ve,pe,it,xt,ht.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ue,De,rt,ht.width,ht.height,it,ht.data):b.texSubImage2D(b.TEXTURE_2D,ue,De,rt,ve,pe,it,xt,ht);b.pixelStorei(b.UNPACK_ROW_LENGTH,Pt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,qe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ct),b.pixelStorei(b.UNPACK_SKIP_ROWS,Dt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,rn),ue===0&&y.generateMipmaps&&b.generateMipmap(be),Te.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&I.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?I.setTextureCube(h,0):h.isData3DTexture?I.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?I.setTexture2DArray(h,0):I.setTexture2D(h,0),Te.unbindTexture()},this.resetState=function(){P=0,K=0,z=null,Te.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(n),t.unpackColorSpace=gt._getUnpackColorSpace()}}function Br(e,n){if(n===il)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===fa||n===vo){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let d=0;d<c.count;d++)o.push(d);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===fa)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=e.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Fp(e){const n=new Map,t=new Map,i=e.clone();return Uo(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),c=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=c.map(function(d){return t.get(d)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Uo(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)Uo(e.children[i],n.children[i],t)}class Op extends al{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Gr(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gr(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new th(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=fi.extractUrlBase(n);o=fi.resolveURL(u,this.path)}else o=fi.extractUrlBase(n);this.manager.itemStart(n);const c=function(u){r?r(u):console.error(u),a.manager.itemError(n),a.manager.itemEnd(n)},d=new So(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(n,function(u){try{a.parse(u,o,function(g){t(g),a.manager.itemEnd(n)},c)}catch(g){c(g)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},c={},d=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(d.decode(new Uint8Array(n,0,4))===yo){try{o[Ze.KHR_BINARY_GLTF]=new nh(n)}catch(m){r&&r(m);return}a=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else a=JSON.parse(d.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new mh(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let g=0;g<this.pluginCallbacks.length;g++){const m=this.pluginCallbacks[g](u);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,o[m.name]=!0}if(a.extensionsUsed)for(let g=0;g<a.extensionsUsed.length;++g){const m=a.extensionsUsed[g],p=a.extensionsRequired||[];switch(m){case Ze.KHR_MATERIALS_UNLIT:o[m]=new Hp;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[m]=new ih(a,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[m]=new ah;break;case Ze.KHR_MESH_QUANTIZATION:o[m]=new rh;break;default:p.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function Bp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function Et(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Gp{constructor(n){this.parser=n,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,d=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let u;const g=new at(16777215);d.color!==void 0&&g.setRGB(d.color[0],d.color[1],d.color[2],Gt);const m=d.range!==void 0?d.range:0;switch(d.type){case"directional":u=new Li(g),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new ol(g),u.distance=m;break;case"spot":u=new rl(g),u.distance=m,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,u.angle=d.spot.outerConeAngle,u.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return u.position.set(0,0,0),$t(u,d),d.intensity!==void 0&&(u.intensity=d.intensity),u.name=t.createUniqueName(d.name||"light_"+n),r=Promise.resolve(u),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],c=(a.extensions&&a.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(d){return i._getNodeRef(t.cache,c,d)})}}class Hp{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(n,t,i){const r=[];n.color=new at(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Gt),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,Pn))}return Promise.all(r)}}class Vp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class kp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new bt(a,a)}return Promise.all(r)}}class Wp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class zp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class Xp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new at(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Pn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class Kp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class Yp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new at().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}}class qp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class $p{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new at().setRGB(a[0],a[1],a[2],Gt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Pn)),Promise.all(r)}}class Zp{constructor(n){this.parser=n,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class jp{constructor(n){this.parser=n,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return Et(this.parser,n,this.name)!==null?nn:null}extendMaterialParams(n,t){const i=Et(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class Qp{constructor(n){this.parser=n,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class Jp{constructor(n){this.parser=n,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],c=r.images[o.source];let d=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(d=u)}return i.loadTextureImage(n,o.source,d)}}class eh{constructor(n){this.parser=n,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],c=r.images[o.source];let d=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(d=u)}return i.loadTextureImage(n,o.source,d)}}class Gr{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(c){const d=r.byteOffset||0,u=r.byteLength||0,g=r.count,m=r.byteStride,p=new Uint8Array(c,d,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(g,m,p,r.mode,r.filter).then(function(v){return v.buffer}):o.ready.then(function(){const v=new ArrayBuffer(g*m);return o.decodeGltfBuffer(new Uint8Array(v),g,m,p,r.mode,r.filter),v})})}else return null}}class th{constructor(n){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const u of r.primitives)if(u.mode!==Ht.TRIANGLES&&u.mode!==Ht.TRIANGLE_STRIP&&u.mode!==Ht.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],d={};for(const u in o)c.push(this.parser.getDependency("accessor",o[u]).then(g=>(d[u]=g,d[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(u=>{const g=u.pop(),m=g.isGroup?g.children:[g],p=u[0].count,v=[];for(const E of m){const D=new tn,l=new We,f=new mn,A=new We(1,1,1),C=new sl(E.geometry,E.material,p);for(let R=0;R<p;R++)d.TRANSLATION&&l.fromBufferAttribute(d.TRANSLATION,R),d.ROTATION&&f.fromBufferAttribute(d.ROTATION,R),d.SCALE&&A.fromBufferAttribute(d.SCALE,R),C.setMatrixAt(R,D.compose(l,f,A));for(const R in d)if(R==="_COLOR_0"){const B=d[R];C.instanceColor=new ll(B.array,B.itemSize,B.normalized)}else R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"&&E.geometry.setAttribute(R,d[R]);Eo.prototype.copy.call(C,E),this.parser.assignFinalMaterial(C),v.push(C)}return g.isGroup?(g.clear(),g.add(...v),g):v[0]}))}}const yo="glTF",ai=12,Hr={JSON:1313821514,BIN:5130562};class nh{constructor(n){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,ai),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-ai,a=new DataView(n,ai);let o=0;for(;o<r;){const c=a.getUint32(o,!0);o+=4;const d=a.getUint32(o,!0);if(o+=4,d===Hr.JSON){const u=new Uint8Array(n,ai+o,c);this.content=i.decode(u)}else if(d===Hr.BIN){const u=ai+o;this.body=n.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ih{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},d={},u={};for(const g in o){const m=pa[g]||g.toLowerCase();c[m]=o[g]}for(const g in n.attributes){const m=pa[g]||g.toLowerCase();if(o[g]!==void 0){const p=i.accessors[n.attributes[g]],v=zn[p.componentType];u[m]=v.name,d[m]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(g){return new Promise(function(m,p){r.decodeDracoFile(g,function(v){for(const E in v.attributes){const D=v.attributes[E],l=d[E];l!==void 0&&(D.normalized=l)}m(v)},c,u,Gt,p)})})}}class ah{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class rh{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class No extends Rl{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=c*2,u=c*3,g=r-t,m=(i-t)/g,p=m*m,v=p*m,E=n*u,D=E-u,l=-2*v+3*p,f=v-p,A=1-l,C=f-p+m;for(let R=0;R!==c;R++){const B=o[D+R+c],U=o[D+R+d]*g,N=o[E+R+c],_=o[E+R]*g;a[R]=A*B+C*U+l*N+f*_}return a}}const oh=new mn;class sh extends No{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return oh.fromArray(a).normalize().toArray(a),a}}const Ht={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vr={9728:fn,9729:wt,9984:jr,9985:Ri,9986:ri,9987:_n},kr={33071:Di,33648:Zr,10497:Ii},ea={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lh={CUBICSPLINE:void 0,LINEAR:To,STEP:Tl},ta={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ch(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new xo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),e.DefaultMaterial}function Rn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function $t(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function fh(e,n,t){let i=!1,r=!1,a=!1;for(let u=0,g=n.length;u<g;u++){const m=n[u];if(m.POSITION!==void 0&&(i=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],c=[],d=[];for(let u=0,g=n.length;u<g;u++){const m=n[u];if(i){const p=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):e.attributes.position;o.push(p)}if(r){const p=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):e.attributes.normal;c.push(p)}if(a){const p=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):e.attributes.color;d.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(d)]).then(function(u){const g=u[0],m=u[1],p=u[2];return i&&(e.morphAttributes.position=g),r&&(e.morphAttributes.normal=m),a&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function dh(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uh(e){let n;const t=e.extensions&&e.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+na(t.attributes):n=e.indices+":"+na(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+na(e.targets[i]);return n}function na(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function ha(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ph(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hh=new tn;class mh{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Bp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const d=c.match(/Version\/(\d+)/);r=i&&d?parseInt(d[1],10):-1,a=c.indexOf("Firefox")>-1,o=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?this.textureLoader=new cl(this.options.manager):this.textureLoader=new fl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Rn(a,c,r),$t(c,r),Promise.all(i._invokeAll(function(d){return d.afterRoot&&d.afterRoot(c)})).then(function(){for(const d of c.scenes)d.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let c=0,d=o.length;c<d;c++)n[o[c]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,c)=>{const d=this.associations.get(o);d!=null&&this.associations.set(c,d);for(const[u,g]of o.children.entries())a(g,c.children[u])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(fi.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=ea[r.type],c=zn[r.componentType],d=r.normalized===!0,u=new c(r.count*o);return Promise.resolve(new wn(u,o,d))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const c=o[0],d=ea[r.type],u=zn[r.componentType],g=u.BYTES_PER_ELEMENT,m=g*d,p=r.byteOffset||0,v=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,E=r.normalized===!0;let D,l;if(v&&v!==m){const f=Math.floor(p/v),A="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count;let C=t.cache.get(A);C||(D=new u(c,f*v,r.count*v/g),C=new dl(D,v/g),t.cache.add(A,C)),l=new Al(C,d,p%v/g,E)}else c===null?D=new u(r.count*d):D=new u(c,p,r.count*d),l=new wn(D,d,E);if(r.sparse!==void 0){const f=ea.SCALAR,A=zn[r.sparse.indices.componentType],C=r.sparse.indices.byteOffset||0,R=r.sparse.values.byteOffset||0,B=new A(o[1],C,r.sparse.count*f),U=new u(o[2],R,r.sparse.count*d);c!==null&&(l=new wn(l.array.slice(),l.itemSize,l.normalized)),l.normalized=!1;for(let N=0,_=B.length;N<_;N++){const x=B[N];if(l.setX(x,U[N*d]),d>=2&&l.setY(x,U[N*d+1]),d>=3&&l.setZ(x,U[N*d+2]),d>=4&&l.setW(x,U[N*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}l.normalized=E}return l})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let c=this.textureLoader;if(o.uri){const d=i.manager.getHandler(o.uri);d!==null&&(c=d)}return this.loadTextureImage(n,a,c)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],c=a.images[t],d=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[d])return this.textureCache[d];const u=this.loadImageSource(t,i).then(function(g){g.flipY=!1,g.name=o.name||c.name||"",g.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(g.name=c.uri);const p=(a.samplers||{})[o.sampler]||{};return g.magFilter=Vr[p.magFilter]||wt,g.minFilter=Vr[p.minFilter]||_n,g.wrapS=kr[p.wrapS]||Ii,g.wrapT=kr[p.wrapT]||Ii,g.generateMipmaps=!g.isCompressedTexture&&g.minFilter!==fn&&g.minFilter!==wt,r.associations.set(g,{textures:n}),g}).catch(function(){return null});return this.textureCache[d]=u,u}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(m=>m.clone());const o=r.images[n],c=self.URL||self.webkitURL;let d=o.uri||"",u=!1;if(o.bufferView!==void 0)d=i.getDependency("bufferView",o.bufferView).then(function(m){u=!0;const p=new Blob([m],{type:o.mimeType});return d=c.createObjectURL(p),d});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const g=Promise.resolve(d).then(function(m){return new Promise(function(p,v){let E=p;t.isImageBitmapLoader===!0&&(E=function(D){const l=new ca(D);l.needsUpdate=!0,p(l)}),t.load(fi.resolveURL(m,a.path),E,void 0,v)})}).then(function(m){return u===!0&&c.revokeObjectURL(d),$t(m,o),m.userData.mimeType=o.mimeType||ph(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),m});return this.sourceCache[n]=g,g}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const d=a.associations.get(o);o=a.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),a.associations.set(o,d)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let d=this.cache.get(c);d||(d=new ul,Yi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,d.sizeAttenuation=!1,this.cache.add(c,d)),i=d}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let d=this.cache.get(c);d||(d=new pl,Yi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,this.cache.add(c,d)),i=d}if(r||a||o){let c="ClonedMaterial:"+i.uuid+":";r&&(c+="derivative-tangents:"),a&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let d=this.cache.get(c);d||(d=i.clone(),a&&(d.vertexColors=!0),o&&(d.flatShading=!0),r&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(c,d),this.associations.set(d,this.associations.get(i))),i=d}n.material=i}getMaterialType(){return xo}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const c={},d=a.extensions||{},u=[];if(d[Ze.KHR_MATERIALS_UNLIT]){const m=r[Ze.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),u.push(m.extendParams(c,a,t))}else{const m=a.pbrMetallicRoughness||{};if(c.color=new at(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){const p=m.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Gt),c.opacity=p[3]}m.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",m.baseColorTexture,Pn)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}a.doubleSided===!0&&(c.side=Jt);const g=a.alphaMode||ta.OPAQUE;if(g===ta.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,g===ta.MASK&&(c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Ln&&(u.push(t.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new bt(1,1),a.normalTexture.scale!==void 0)){const m=a.normalTexture.scale;c.normalScale.set(m,m)}if(a.occlusionTexture!==void 0&&o!==Ln&&(u.push(t.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Ln){const m=a.emissiveFactor;c.emissive=new at().setRGB(m[0],m[1],m[2],Gt)}return a.emissiveTexture!==void 0&&o!==Ln&&u.push(t.assignTexture(c,"emissiveMap",a.emissiveTexture,Pn)),Promise.all(u).then(function(){const m=new o(c);return a.name&&(m.name=a.name),$t(m,a),t.associations.set(m,{materials:n}),a.extensions&&Rn(r,m,a),m})}createUniqueName(n){const t=hl.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(c){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(d){return Wr(d,c,t)})}const o=[];for(let c=0,d=n.length;c<d;c++){const u=n[c],g=uh(u),m=r[g];if(m)o.push(m.promise);else{let p;u.extensions&&u.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?p=a(u):p=Wr(new hi,u,t),r[g]={primitive:u,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,c=[];for(let d=0,u=o.length;d<u;d++){const g=o[d].material===void 0?ch(this.cache):this.getDependency("material",o[d].material);c.push(g)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(d){const u=d.slice(0,d.length-1),g=d[d.length-1],m=[];for(let v=0,E=g.length;v<E;v++){const D=g[v],l=o[v];let f;const A=u[v];if(l.mode===Ht.TRIANGLES||l.mode===Ht.TRIANGLE_STRIP||l.mode===Ht.TRIANGLE_FAN||l.mode===void 0)f=a.isSkinnedMesh===!0?new ml(D,A):new zt(D,A),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),l.mode===Ht.TRIANGLE_STRIP?f.geometry=Br(f.geometry,vo):l.mode===Ht.TRIANGLE_FAN&&(f.geometry=Br(f.geometry,fa));else if(l.mode===Ht.LINES)f=new _l(D,A);else if(l.mode===Ht.LINE_STRIP)f=new gl(D,A);else if(l.mode===Ht.LINE_LOOP)f=new vl(D,A);else if(l.mode===Ht.POINTS)f=new Sl(D,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+l.mode);Object.keys(f.geometry.morphAttributes).length>0&&dh(f,a),f.name=t.createUniqueName(a.name||"mesh_"+n),$t(f,a),l.extensions&&Rn(r,f,l),t.assignFinalMaterial(f),m.push(f)}for(let v=0,E=m.length;v<E;v++)t.associations.set(m[v],{meshes:n,primitives:v});if(m.length===1)return a.extensions&&Rn(r,m[0],a),m[0];const p=new Wn;a.extensions&&Rn(r,p,a),t.associations.set(p,{meshes:n});for(let v=0,E=m.length;v<E;v++)p.add(m[v]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new kn(Mo.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ma(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),$t(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,c=[],d=[];for(let u=0,g=o.length;u<g;u++){const m=o[u];if(m){c.push(m);const p=new tn;a!==null&&p.fromArray(a.array,u*16),d.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new El(c,d)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],c=[],d=[],u=[],g=[];for(let m=0,p=r.channels.length;m<p;m++){const v=r.channels[m],E=r.samplers[v.sampler],D=v.target,l=D.node,f=r.parameters!==void 0?r.parameters[E.input]:E.input,A=r.parameters!==void 0?r.parameters[E.output]:E.output;D.node!==void 0&&(o.push(this.getDependency("node",l)),c.push(this.getDependency("accessor",f)),d.push(this.getDependency("accessor",A)),u.push(E),g.push(D))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(d),Promise.all(u),Promise.all(g)]).then(function(m){const p=m[0],v=m[1],E=m[2],D=m[3],l=m[4],f=[];for(let C=0,R=p.length;C<R;C++){const B=p[C],U=v[C],N=E[C],_=D[C],x=l[C];if(B===void 0)continue;B.updateMatrix&&B.updateMatrix();const te=i._createAnimationTracks(B,U,N,_,x);if(te)for(let P=0;P<te.length;P++)f.push(te[P])}const A=new xl(a,void 0,f);return $t(A,r),A})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let d=0,u=r.weights.length;d<u;d++)c.morphTargetInfluences[d]=r.weights[d]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],c=r.children||[];for(let u=0,g=c.length;u<g;u++)o.push(i.getDependency("node",c[u]));const d=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),d]).then(function(u){const g=u[0],m=u[1],p=u[2];p!==null&&g.traverse(function(v){v.isSkinnedMesh&&v.bind(p,hh)});for(let v=0,E=m.length;v<E;v++)g.add(m[v]);if(g.userData.pivot!==void 0&&m.length>0){const v=g.userData.pivot,E=m[0];g.pivot=new We().fromArray(v),g.position.x-=v[0],g.position.y-=v[1],g.position.z-=v[2],E.position.set(0,0,0),delete g.userData.pivot}return g})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",c=[],d=r._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return d&&c.push(d),a.camera!==void 0&&c.push(r.getDependency("camera",a.camera).then(function(u){return r._getNodeRef(r.cameraCache,a.camera,u)})),r._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){c.push(u)}),this.nodeCache[n]=Promise.all(c).then(function(u){let g;if(a.isBone===!0?g=new Ml:u.length>1?g=new Wn:u.length===1?g=u[0]:g=new Eo,g!==u[0])for(let m=0,p=u.length;m<p;m++)g.add(u[m]);if(a.name&&(g.userData.name=a.name,g.name=o),$t(g,a),a.extensions&&Rn(i,g,a),a.matrix!==void 0){const m=new tn;m.fromArray(a.matrix),g.applyMatrix4(m)}else a.translation!==void 0&&g.position.fromArray(a.translation),a.rotation!==void 0&&g.quaternion.fromArray(a.rotation),a.scale!==void 0&&g.scale.fromArray(a.scale);if(!r.associations.has(g))r.associations.set(g,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const m=r.associations.get(g);r.associations.set(g,{...m})}return r.associations.get(g).nodes=n,g}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new Wn;i.name&&(a.name=r.createUniqueName(i.name)),$t(a,i),i.extensions&&Rn(t,a,i);const o=i.nodes||[],c=[];for(let d=0,u=o.length;d<u;d++)c.push(r.getDependency("node",o[d]));return Promise.all(c).then(function(d){for(let g=0,m=d.length;g<m;g++){const p=d[g];p.parent!==null?a.add(Fp(p)):a.add(p)}const u=g=>{const m=new Map;for(const[p,v]of r.associations)(p instanceof Yi||p instanceof ca)&&m.set(p,v);return g.traverse(p=>{const v=r.associations.get(p);v!=null&&m.set(p,v)}),m};return r.associations=u(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],c=n.name?n.name:n.uuid,d=[];pn[a.path]===pn.weights?n.traverse(function(p){p.morphTargetInfluences&&d.push(p.name?p.name:p.uuid)}):d.push(c);let u;switch(pn[a.path]){case pn.weights:u=ur;break;case pn.rotation:u=pr;break;case pn.translation:case pn.scale:u=dr;break;default:switch(i.itemSize){case 1:u=ur;break;case 2:case 3:default:u=dr;break}break}const g=r.interpolation!==void 0?lh[r.interpolation]:To,m=this._getArrayFromAccessor(i);for(let p=0,v=d.length;p<v;p++){const E=new u(d[p]+"."+pn[a.path],t.array,m,g);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),o.push(E)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=ha(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof pr?sh:No;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _h(e,n,t){const i=n.attributes,r=new Ao;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],d=c.min,u=c.max;if(d!==void 0&&u!==void 0){if(r.set(new We(d[0],d[1],d[2]),new We(u[0],u[1],u[2])),c.normalized){const g=ha(zn[c.componentType]);r.min.multiplyScalar(g),r.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const c=new We,d=new We;for(let u=0,g=a.length;u<g;u++){const m=a[u];if(m.POSITION!==void 0){const p=t.json.accessors[m.POSITION],v=p.min,E=p.max;if(v!==void 0&&E!==void 0){if(d.setX(Math.max(Math.abs(v[0]),Math.abs(E[0]))),d.setY(Math.max(Math.abs(v[1]),Math.abs(E[1]))),d.setZ(Math.max(Math.abs(v[2]),Math.abs(E[2]))),p.normalized){const D=ha(zn[p.componentType]);d.multiplyScalar(D)}c.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(c)}e.boundingBox=r;const o=new bl;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function Wr(e,n,t){const i=n.attributes,r=[];function a(o,c){return t.getDependency("accessor",o).then(function(d){e.setAttribute(c,d)})}for(const o in i){const c=pa[o]||o.toLowerCase();c in e.attributes||r.push(a(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});r.push(o)}return gt.workingColorSpace!==Gt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),$t(e,n),_h(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?fh(e,n.targets,t):e})}const zr={owner:"ContinueYN",repo:"Website"},gh={class:"fla-card"},vh={class:"fla-head"},Sh={class:"fla-head-main"},Eh={class:"fla-badge","aria-hidden":"true"},xh={class:"fla-apply","aria-label":"申请友链"},Mh={class:"fla-field"},Th={class:"fla-field"},Ah={type:"submit",class:"fla-btn fla-btn--primary"},Rh={key:0,class:"fla-msg fla-msg--error",role:"alert"},bh={key:1,class:"fla-msg fla-msg--ok",role:"status"},Ch=["href"],Lh={class:"fla-note"},wh={class:"fla-current","aria-label":"当前友链"},Ph={class:"fla-section-head"},Dh={class:"fla-count"},Ih={class:"fla-list"},Uh=["href","title"],yh={class:"fla-item-name"},Nh={class:"fla-item-url"},Fh={__name:"FriendLinksPanel",emits:["close"],setup(e,{emit:n}){const t=n,{lock:i}=Pl(),r=Dl,a=yt(""),o=yt(""),c=yt(""),d=yt(""),u=yt(""),g=v=>v.trim().replace(/\/+$/,"").toLowerCase();function m(){c.value="",d.value="",u.value="";const v=a.value.trim(),E=o.value.trim();if(!v){c.value="请填写网站名称";return}if(v.length>24){c.value="网站名称最多 24 个字";return}if(!/^https?:\/\/[^\s]+$/i.test(E)){c.value="网站地址需要以 http:// 或 https:// 开头";return}if(r.some(C=>g(C.url)===g(E))){c.value="这个地址已经在友链列表里了";return}if(r.some(C=>C.name===v)){c.value="已经有同名友链了，换个名称吧";return}const D="[友链申请] "+v,l=`### 网站名称
`+v+`

### 网站地址
`+E+`
`,f="https://github.com/"+zr.owner+"/"+zr.repo+"/issues/new?title="+encodeURIComponent(D)+"&body="+encodeURIComponent(l),A=window.open(f,"_blank");A&&(A.opener=null),u.value=f,d.value="已在新标签页打开 GitHub，登录并点击 Submit new issue 即可。"}function p(v){v.key==="Escape"&&(v.stopPropagation(),v.preventDefault(),t("close"))}return Kr(()=>{i(),window.addEventListener("keydown",p,!0)}),Yr(()=>{window.removeEventListener("keydown",p,!0)}),(v,E)=>(Ot(),ra(Fo,{to:"body"},[Xe("div",{class:"fla-overlay",role:"dialog","aria-modal":"true","aria-label":"添加友链",onClick:E[3]||(E[3]=ci(D=>v.$emit("close"),["self"])),onWheel:E[4]||(E[4]=ci(()=>{},["stop"]))},[Xe("div",gh,[Xe("header",vh,[Xe("div",Sh,[Xe("span",Eh,[hn(ln(bo),{size:17})]),E[5]||(E[5]=Xe("div",null,[Xe("h3",{class:"fla-title"},"添加友链"),Xe("p",{class:"fla-sub"},"用 GitHub 账号提交申请，自动收录到页脚友链列表")],-1))]),Xe("button",{type:"button",class:"fla-close","aria-label":"关闭添加友链",onClick:E[0]||(E[0]=D=>v.$emit("close"))},[hn(ln(Ul),{size:17,"aria-hidden":"true"})])]),Xe("section",xh,[Xe("form",{class:"fla-form",onSubmit:ci(m,["prevent"])},[Xe("label",Mh,[E[6]||(E[6]=Xe("span",{class:"fla-label"},"网站名称",-1)),Ea(Xe("input",{"onUpdate:modelValue":E[1]||(E[1]=D=>a.value=D),class:"fla-input",placeholder:"YN",maxlength:"24","aria-label":"网站名称",autocomplete:"off"},null,512),[[xa,a.value]])]),Xe("label",Th,[E[7]||(E[7]=Xe("span",{class:"fla-label"},"网站地址",-1)),Ea(Xe("input",{"onUpdate:modelValue":E[2]||(E[2]=D=>o.value=D),class:"fla-input",placeholder:"https://你的网站",inputmode:"url","aria-label":"网站地址",autocomplete:"off"},null,512),[[xa,o.value]])]),Xe("button",Ah,[hn(ln(yl),{size:17,"aria-hidden":"true"}),E[8]||(E[8]=Xe("span",null,"使用 GitHub 登录并提交",-1)),hn(ln(hr),{size:15,"aria-hidden":"true",class:"fla-btn-arrow"})])],32),c.value?(Ot(),jt("p",Rh,bn(c.value),1)):li("",!0),d.value?(Ot(),jt("p",bh,[Xe("span",null,bn(d.value),1),u.value?(Ot(),jt("a",{key:0,href:u.value,target:"_blank",rel:"noopener",class:"fla-fallback"},"手动打开 GitHub",8,Ch)):li("",!0)])):li("",!0),Xe("p",Lh,[hn(ln(Nl),{size:14,"aria-hidden":"true"}),E[9]||(E[9]=Xe("span",null,[Ma("点击后会打开 GitHub：没登录会先要求登录，填好后点 "),Xe("strong",null,"Submit new issue"),Ma("，机器人会自动收录并重新部署（约 1–2 分钟生效）。")],-1))])]),Xe("section",wh,[Xe("div",Ph,[E[10]||(E[10]=Xe("h4",{class:"fla-section-title"},"已收录友链",-1)),Xe("span",Dh,bn(ln(r).length),1)]),Xe("ul",Ih,[(Ot(!0),jt(sa,null,oa(ln(r),D=>(Ot(),jt("li",{key:D.url,class:"fla-item"},[Xe("a",{class:"fla-item-link",href:D.url,target:"_blank",rel:"noopener",title:D.url},[Xe("span",yh,bn(D.name),1),Xe("span",Nh,bn(D.url),1),hn(ln(hr),{size:14,"aria-hidden":"true",class:"fla-item-arrow"})],8,Uh)]))),128))])])])],32)]))}},Oh=Ro(Fh,[["__scopeId","data-v-705e4bcd"]]),Bh=["aria-label","aria-expanded"],Gh={key:0,class:"action-caption","aria-live":"polite"},Hh=["aria-hidden"],Vh=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],kh={class:"sector-inner"},Wh={class:"sector-label"},zh={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},Xh=["d"],Kh=["tabindex"],Xr=28,Yh=0,qh=268,Bn=124,Gn=46,$h=5.2,ia=.34,aa=1.45,Zh={__name:"CharacterViewer",props:{farewell:Boolean,scan:{type:Number,default:1}},emits:["ready","failed"],setup(e,{emit:n}){const t=yt(null),i=n,r=e,a=new bt(1,1);function o(M){M.uniforms.uScan={value:a},M.fragmentShader=`uniform vec2 uScan;
`+M.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
    if (uScan.x < 1.0) {
      float gap = uScan.x - gl_FragCoord.y / uScan.y;
      if (gap < -0.008) discard;
      float glow = 1.0 - smoothstep(0.0, 0.105, gap);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.56, 0.79, 1.0), glow);
      gl_FragColor.rgb += vec3(0.55) * exp(-abs(gap) * 74.0);
    }`)}const c=yt(null),d=yt(!0),u=yt(null),g=yt(!1),m=yt(!1),p=yt(-1),v=yt(""),E=yt(""),D=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,l=Math.PI/180,f=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5","upperLegL","lowerLegL","upperLegR","lowerLegR"],A=f.length,C=Object.fromEntries(f.map((M,F)=>[M,F])),R=new We(1,0,0),B=new We(0,1,0),U=new We(0,0,1),N=qh/2,_=[{id:"bow",label:"点头",caption:"点点头，你好呀～",icon:Fl},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:Ol},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:Bl},{id:"kick",label:"踢腿",caption:"踢踢腿，活动一下～",icon:Gl},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:Hl},{id:"wave",label:"挥手",caption:"下次见呀～",icon:Vl}];function x(M,F){const X=F*l;return[N+M*Math.cos(X),N+M*Math.sin(X)]}function te(){_.forEach((F,X)=>{const T=360/_.length,L=-90+X*T,Z=T-$h,he=L-Z/2,Ce=L+Z/2;F.mid=L;const Pe=[];for(let Lt=0;Lt<=12;Lt++)Pe.push(x(Bn,he+Z*Lt/12));for(let Lt=12;Lt>=0;Lt--)Pe.push(x(Gn,he+Z*Lt/12));F.clip=`polygon(${Pe.map(Lt=>`${Lt[0].toFixed(2)}px ${Lt[1].toFixed(2)}px`).join(", ")})`;const[ke,It]=x(Bn,he),[ot,Rt]=x(Bn,Ce),[Ft,Nn]=x(Gn,Ce),[Mn,Fn]=x(Gn,he);F.rim=`M${ke.toFixed(2)} ${It.toFixed(2)} A${Bn} ${Bn} 0 0 1 ${ot.toFixed(2)} ${Rt.toFixed(2)} L${Ft.toFixed(2)} ${Nn.toFixed(2)} A${Gn} ${Gn} 0 0 0 ${Mn.toFixed(2)} ${Fn.toFixed(2)} Z`;const sn=(Bn+Gn)/2-1,Yt=L*l;F.mx=N+Math.cos(Yt)*sn,F.my=N+Math.sin(Yt)*sn})}te();let P,K,z,Y=null,Q=null,W=null,H=null,fe=null,oe=null,Ae=null,Ue=null,Ee=null,Fe=null,st=!1,lt=null,j=null,ie=!1;const ce={},Ge=new Array(A),Ie=new Float32Array(A*3).fill(NaN),Oe=[],vt=[],je=[];let $e=!1,et=0,ze=0,ut={x:0,y:0},b=0,ft=0,Ke=0,tt=0,Te=0,S=0,s=0,I=0,$=0,J=0,q=0,Se=0,se=!1,we=0,ye=1.6,ee=0,ae=!1,xe=3.6,Me=-1,_e=0;const Be=[];let w=null,le=0;function re(){return{b:new Float32Array(A*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0,openPalm:0},reset(){this.b.fill(0);const M=this.ex;M.rootY=0,M.yaw=0,M.smile=0,M.blink=0,M.autoBlink=0,M.suppress=0,M.stretch=0,M.openPalm=0},add(M,F,X,T){const L=C[M];if(L===void 0)return;const Z=L*3;this.b[Z]+=F,this.b[Z+1]+=X,this.b[Z+2]+=T}}}const ge={id:"idle",out:re(),sampleFn:$n,weight:1,t:0,fading:!1};function ne(M,F,X){const T=M.b,L=F.b;for(let Ce=0;Ce<T.length;Ce++)T[Ce]+=L[Ce]*X;const Z=M.ex,he=F.ex;Z.rootY+=he.rootY*X,Z.yaw+=he.yaw*X,Z.smile+=he.smile*X,Z.blink+=he.blink*X,Z.autoBlink+=he.autoBlink*X,Z.suppress+=he.suppress*X,Z.stretch+=he.stretch*X,Z.openPalm+=he.openPalm*X}function k(M,F,X){return M<F?F:M>X?X:M}function de(M){return M=k(M,0,1),M*M*(3-2*M)}function Ne(M,F,X,T){return M<=0||M>=X+T?0:de(M/F)*(1-de((M-X)/T))}function Qe(M,F,X){const T=(M-F)/X;return T<=0||T>=1?0:T<.38?de(T/.38):T<.52?1:1-de((T-.52)/.48)}function nt(M){return M=k(M,0,1),M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2}function Vt(M){const F=Math.sin(M*1.5),X=Math.sin(M*3+1.2)*.22;return Math.pow(Math.abs((F+1)/2),.7)*2-1+X*.15}function kt(M){if(!se){if(ye-=M,ye>0){ee=0;return}se=!0,we=0}we+=M;const F=we/.17;if(F>=1){se=!1,we=0,ee=0,ae?(ae=!1,ye=.24):(ye=2.4+Math.random()*3.2,ae=Math.random()<.16);return}F<.38?ee=de(F/.38):F<.52?ee=1:ee=1-de((F-.52)/.48)}function mi(M){if(Me<0){xe-=M,xe<=0&&(Me=0),_e=0;return}Me+=M;const F=Me/.5;if(F>=1){Me=-1,xe=4+Math.random()*5,_e=0;return}_e=Math.sin(F*Math.PI*4)*(1-F)*(1-F)*.16}function $n(M,F,X){const T=X.out;T.reset();const L=D,Z=Vt(M),he=Math.sin(M*.62)*.65+Math.sin(M*.37+1.4)*.35,Ce=J,Pe=Z*L;T.add("spine",Pe*.01,0,he*.02*L+I*.03),T.add("chest",-Pe*.02,he*.008*L,he*.01*L),T.add("neck",Pe*.006,0,-he*.008*L),T.add("head",Pe*.006,0,he*.012*L);const ke=Math.sin(M*.29)*.05+Math.sin(M*.71+1.3)*.018,It=Math.sin(M*.37+.6)*.022+Math.sin(M*.83+2)*.008,ot=Math.sin(M*.23+1.7)*.03,Rt=Math.sin(M*4.3+.6)*.004*L,Ft=ke*L+I*.24,Nn=It*L-$*.13,Mn=ot*L+Rt;T.add("neck",Nn*.32,Ft*.34,Mn*.3),T.add("head",Nn*.85+Rt*.5,Ft*.9,Mn),mi(F);const Fn=_e;T.add("earL",-.05*Ce,.02*Math.sin(M*2.1)*L+.1*Ce,.025*Math.sin(M*1.7)*L-.1*Ce-Fn),T.add("earR",-.05*Ce,-.02*Math.sin(M*2.3)*L-.1*Ce,-.025*Math.sin(M*1.9+.5)*L+.1*Ce+Fn*.75),T.add("upperArmL",0,-.02*Pe,-.012*Pe-.01*he*L+.03*Ce),T.add("upperArmR",0,.02*Pe,.012*Pe+.01*he*L-.03*Ce),T.add("lowerArmL",-.012*Pe,0,.02*Ce),T.add("lowerArmR",-.012*Pe,0,-.02*Ce);const sn=1.55*M+.67*Math.sin(1.1*M),Yt=1.26*M+.5,Lt=Ce+.45*Math.abs(I),Jn=Qe(M,Ct,.55)-.46*Qe(M,Ct+.4,.54);M>Ct+.94&&(Ct=M+2.2+Math.random()*3.6),T.add("tail1",0,.08*Math.sin(sn),.04*Math.sin(Yt)),T.add("tail2",0,.23*Math.sin(sn-.25)-.1*I,.12*Math.sin(Yt-.26)+.09*Lt),T.add("tail3",0,.16*Math.sin(sn-.55),.14*Math.sin(Yt-.55)+.09*Lt),T.add("tail4",0,.06*Math.sin(sn-.86),.15*Math.sin(Yt-.95)+.13*Jn),T.add("tail5",0,0,.17*Math.sin(Yt-1.35)+.24*Jn);const ei=Math.sin(M*1.1-1)*L;T.add("hairL",0,ei*.028,.018*Math.sin(M*.9+.4)*L+.02*Pe),T.add("hairR",0,ei*.028,-.018*Math.sin(M*.9+.7)*L-.02*Pe),T.add("ribbon",-.05+Math.sin(M*1.6)*.04*L+.05*Ce,0,Math.sin(M*1.1+.5)*.035*L+.03*Ce),T.add("skirt",0,Math.sin(M*.62+.4)*.035*L,he*.015*L),kt(F),T.ex.autoBlink=ee,T.ex.rootY=Pe*.0035+Math.sin(M*1.1)*.0015*L+Ce*.004*Math.abs(Math.sin(M*3.4))}function En(M,F,X,T){const L=(M-F)/(M<F?X:T);return Math.exp(-L*L)}function In(M){return-.1*En(M,.22,.14,.16)+En(M,.66,.25,.34)+.59*En(M,1.48,.23,.32)-.06*En(M,2.06,.19,.29)}function _i(M,F,X){const T=X.out;T.reset();const L=Ne(M,.42,1.94,.76),Z=In(M)*D,he=In(M-.055)*D,Ce=In(M-.13)*D,Pe=.68*Ce+.32*L*D,ke=Math.sin(M*2.6)*L*D;T.add("head",15*l*Z,0,.032*ke),T.add("neck",6*l*he,-.018*ke,-.012*ke),T.add("chest",2.6*l*Pe,0,.009*ke),T.add("spine",1.8*l*Pe,0,.006*ke);const It=.23*(he-Z),ot=.19*(Ce-Z)-.055*he;T.add("earL",It,.024*ke,-.075*he),T.add("earR",It,-.024*ke,.068*Ce),T.add("hairL",ot,0,.035*Ce+.015*ke),T.add("hairR",ot,0,-.035*Ce+.015*ke),T.add("ribbon",.08*(Ce-he),0,.02*ke),T.add("skirt",0,.024*ke,.012*Pe),T.add("tail2",0,.09*ke,.14*Pe),T.add("tail4",0,0,-.11*Ce),T.ex.smile=.55*L,T.ex.blink=.95*En(M,.6,.085,.14),T.ex.suppress=L}function an(M,F,X){const T=X.out;T.reset();const L=Ne(M,.45,2.7,.65);if(L<=0){T.ex.suppress=.5;return}const Z=Math.sin(M*2.1)*L;T.add("spine",0,.02*L,4*l*L+.03*Z),T.add("chest",-3*l*L,0,.02*Z),T.add("neck",.03*L,0,-.05*L),T.add("head",5*l*L,2*l*L,-10*l*L+.035*Z),T.add("earL",0,14*l*L+.07*Z,-4*l*L),T.add("earR",0,-14*l*L-.07*Z,4*l*L),T.add("upperArmL",0,-.1*L,12*l*L),T.add("upperArmR",0,.1*L,-12*l*L),T.add("lowerArmL",-25*l*L,-.25*L,.1*L),T.add("lowerArmR",-25*l*L,.25*L,-.1*L),T.add("handL",0,0,.2*L),T.add("handR",0,0,-.2*L),T.add("tail2",0,.14*Z,.18*L),T.add("tail4",0,0,.25*L),T.ex.smile=.9*L,T.ex.blink=.28*L,T.ex.suppress=.95*L,T.ex.rootY=-.004*L+.007*L*Math.pow(Math.abs(Math.sin(M*2)),2)}function Zn(M,F,X){const T=X.out;T.reset();const L=k((M-ia)/aa,0,1);T.ex.yaw=Math.PI*2*nt(L);const Z=Math.sin(Math.PI*L),he=Math.sin(Math.PI*k(L,0,1))*(L>0&&L<1?1:0),Ce=de(L/.22)*(1-de((L-.76)/.24)),Pe=de((M-.04)/.24)*(1-de((M-.3)/.1)),ke=de((M-(ia+aa-.06))/.16)*(1-de((M-(ia+aa+.08))/.4));T.add("upperArmL",0,-.1*Ce,27*l*Ce+.08*Z),T.add("upperArmR",0,.1*Ce,-27*l*Ce-.08*Z),T.add("lowerArmL",0,0,-6*l*Ce),T.add("lowerArmR",0,0,6*l*Ce),T.add("handL",0,0,12*l*Ce),T.add("handR",0,0,-12*l*Ce),T.add("spine",-.05*Z,-.16*Pe,.1*Pe),T.add("chest",-.03*Z,-.06*Pe,0),T.add("head",-.06*Z,.1*he,.05*Z),T.add("earL",0,0,-.16*Z-.22*he),T.add("earR",0,0,.16*Z+.22*he),T.add("skirt",0,-.3*he+.12*Pe,0),T.add("hairL",0,-.36*he+.1*Pe,-.16*Z-.08*Pe),T.add("hairR",0,-.36*he+.1*Pe,.16*Z+.08*Pe),T.add("tail2",0,.14*Pe,.16*Pe-.25*Z+.2*ke),T.add("tail4",0,0,-.34*Z),T.add("ribbon",-.2*Z,-.3*he,0),T.ex.rootY=.055*Z-.036*Pe-.03*ke,T.ex.stretch=.035*Z-.04*(Pe+ke),T.ex.smile=.55*Math.max(Z,Pe*.5),T.ex.suppress=.8*Z}function jn(M,F,X){const T=(M-F)/X;return T<=0||T>=1?[0,0]:[Math.sin(Math.PI*T),de(T/.25)*(1-de((T-.3)/.22))]}function gi(M,F,X){const T=X.out;T.reset();const L=Ne(M,.4,2.55,.65);if(L<=0){T.ex.suppress=.5;return}const[Z,he]=jn(M,.42,.72),[Ce,Pe]=jn(M,1.48,.72),ke=Z*L,It=Ce*L,ot=Math.max(ke,It),Rt=ke-It,Ft=Math.sin(M*6.4)*L;T.add("upperLegL",-.58*ke,0,.22*ke),T.add("lowerLegL",(he-.08*Z)*L,0,0),T.add("upperLegR",-.58*It,0,-.22*It),T.add("lowerLegR",(Pe-.08*Ce)*L,0,0),T.add("spine",.07*L+.06*ot,0,.05*Rt),T.add("chest",.05*L+.05*ot,0,.04*Rt),T.add("neck",.08*ot,0,-.04*Rt),T.add("head",.1*L+.16*ot,.05*Rt,.06*Rt),T.add("earL",-8*l*ot,.05*Ft,-.06*ot),T.add("earR",-8*l*ot,.05*Ft,.06*ot),T.add("skirt",-.1*ot,.05*Rt,0),T.add("hairL",.06*ot,.05*Ft,-.05*ot+.04*Rt),T.add("hairR",.06*ot,.05*Ft,.05*ot+.04*Rt),T.add("ribbon",-.1*ot,0,.06*Ft),T.add("tail2",0,.22*Rt,.23*ot),T.add("tail4",0,0,-.32*ot),T.ex.smile=.7*L,T.ex.suppress=.85*L,T.ex.rootY=.008*ot-.002*L,T.ex.stretch=.02*ot}function Un(M,F,X){const T=X.out;T.reset();const L=Ne(M,.42,2.7,.7);if(L<=0){T.ex.suppress=.5;return}const Z=Math.sin((M-.42)*6.4)*Math.exp(-Math.max(0,M-.42)*2.2)*L,he=Math.sin(M*2.4)*L;T.add("spine",0,.05*L,-6*l*L+.03*he),T.add("chest",0,0,-.08*L),T.add("neck",.02*L,-.05*L,-.1*L),T.add("head",5*l*L,-6*l*L,-16*l*L+.05*Z),T.add("earL",0,10*l*L+.08*Z,-18*l*L+.05*Z),T.add("earR",0,-8*l*L-.08*Z,4*l*L+.03*Z),T.add("upperArmL",0,-.3*L,-.1*L),T.add("upperArmR",0,.3*L,.1*L),T.add("lowerArmL",-.35*L,-.45*L,-.35*L),T.add("lowerArmR",-.35*L,.45*L,.35*L),T.add("handL",0,0,.25*L),T.add("handR",0,0,-.25*L),T.add("ribbon",-12*l*L+.05*Z,0,.04*Z),T.add("skirt",0,.1*Z,0),T.add("hairL",0,0,.05*Z),T.add("hairR",0,0,.05*Z),T.add("tail3",0,-.16*L,.16*L),T.add("tail5",0,0,.42*L+.2*Z);const Ce=Qe(M,.62,.2)+Qe(M,.94,.22);T.ex.blink=Math.min(1,Ce),T.ex.suppress=.95*L,T.ex.smile=.8*L,T.ex.rootY=.008*L*Math.abs(Math.sin(M*2.2))-.005*L}function vi(M,F,X){const T=X.out;T.reset();const L=Ne(M,.68,2.54,.73),Z=Ne(M-.46,.32,1.77,.32),he=(M-.62)*Math.PI*3,Ce=Math.sin(he)*Z;T.ex.openPalm=de((L-.12)/.73),T.add("upperArmL",-150*l*L,30*l*L,(37*L+2*Ce)*l),T.add("lowerArmL",0,0,(L+15*Ce)*l),T.add("handL",0,0,9*l*Math.sin(he-.55)*Z),T.add("spine",0,0,l*(2*L-Ce)),T.add("head",0,-3*l*L,-7*l*L),T.add("tail2",0,-.24*L,.19*L),T.add("tail3",0,.14*Z*Math.sin(he*.5),.13*L),T.add("tail5",0,0,.32*L+.32*Z*Math.sin(he*.5-1)),T.ex.smile=L,T.ex.suppress=.8*L}const yn={wave:{duration:3.3,fadeIn:.16,fadeOut:.18,sample:vi,spin:!1,caption:"下次见呀～"},bow:{duration:2.7,fadeIn:.2,fadeOut:.3,sample:_i,spin:!1,caption:"点点头，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:an,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:Zn,spin:!0,caption:"转个圈圈～"},kick:{duration:3.3,fadeIn:.18,fadeOut:.3,sample:gi,spin:!1,caption:"踢踢腿，活动一下～"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:Un,spin:!1,caption:"歪头看着你～"}};function Qn(M,F=!1){const X=yn[M];if(!X||!ie)return!1;for(const L of Be)if(!L.fading){if(L.spin){const Z=L.out.ex.yaw;b+=Z,ft+=Z,L.spin=!1,L.out.ex.yaw=0}L.fading=!0}const T={id:M,automatic:F,out:re(),sampleFn:X.sample,t:0,weight:0,fading:!1,spin:!!X.spin,fadeIn:X.fadeIn,fadeOut:X.fadeOut,duration:X.duration};return Be.push(T),w=T,E.value=M,clearTimeout(le),v.value=F?"":X.caption,F||(le=window.setTimeout(()=>{v.value===X.caption&&(v.value="")},Math.max(900,X.duration*1e3-650))),!0}function Si(M){for(let F=Be.length-1;F>=0;F--){const X=Be[F];if(X.t+=M,X.fading)X.weight=Math.max(0,X.weight-M/.24),X.weight<=0&&(X.out.reset(),Be.splice(F,1));else{const T=de(X.t/X.fadeIn),L=de((X.duration-X.t)/X.fadeOut);X.weight=Math.min(T,L),X.t>=X.duration&&(Be.splice(F,1),w===X&&(w=null,E.value=""))}}}function Oi(){g.value||!ie||(g.value=!0,p.value=-1)}function xn(){if(!g.value)return;g.value=!1,p.value=-1;const M=c.value;M&&document.activeElement&&M.contains(document.activeElement)&&document.activeElement.blur()}function Bi(){xn(),m.value=!0}function Ei(){g.value?xn():(Oi(),ko(()=>{const M=c.value&&c.value.querySelector(".sector");M&&document.activeElement===t.value&&M.focus()}))}function xi(M){p.value=M}function Gi(M){p.value===M&&(p.value=-1)}function h(M){xn(),Qn(M)}function y(M){if(M.key==="Escape"){g.value&&(M.stopPropagation(),xn());return}(M.key==="Enter"||M.key===" ")&&M.target===t.value&&(M.preventDefault(),Ei())}function V(M){if(!g.value)return;const F=c.value;F&&F.contains(M.target)||xn()}Kr(()=>{try{O()}catch{He();return}pe(),De(),ue(),window.addEventListener("pointerdown",V,!0),Se=0,Fe=requestAnimationFrame(St)});function G(M){const F=new Set,X=new Set;M.traverse(T=>{if(!T.isMesh)return;T.geometry&&F.add(T.geometry),T.skeleton&&F.add(T.skeleton);const L=Array.isArray(T.material)?T.material:[T.material];for(const Z of L)if(!(!Z||F.has(Z))){for(const he of Object.values(Z))he?.isTexture&&(F.add(he),typeof ImageBitmap<"u"&&he.image instanceof ImageBitmap&&X.add(he.image));F.add(Z)}});for(const T of F)T.dispose();for(const T of X)T.close()}Yr(()=>{st=!0,Fe!==null&&cancelAnimationFrame(Fe),Fe=null,clearTimeout(le),window.removeEventListener("pointerdown",V,!0),Ue&&Ue.disconnect(),Ue=null,Ee&&Ee.disconnect(),Ee=null,rt(),Kt(),Y&&P&&(P.remove(Y),G(Y),Y=null),H&&(H=null),oe&&P&&(P.remove(oe),oe.geometry.dispose(),Ae&&Ae.map&&Ae.map.dispose(),Ae&&Ae.dispose(),oe=null,Ae=null),z&&(z.dispose(),z.forceContextLoss(),z.domElement.remove(),z=null),P=null,K=null,ie=!1;for(const M of Object.keys(ce))delete ce[M];Ge.fill(null),Oe.length=0,vt.length=0,je.length=0,Be.length=0,w=null});function O(){P=new Cl,K=new kn(Xr,1,.2,20),K.position.set(0,.8,3.2),z=new Np({alpha:!0,antialias:!0,powerPreference:"high-performance"}),z.setSize(200,200),z.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),z.setClearColor(0,0),z.outputColorSpace=Pn,z.toneMapping=Wt,z.shadowMap.enabled=!1,t.value&&t.value.appendChild(z.domElement),P.add(new Ll(16774894,9411512,1.15));const M=new Li(16775408,2.1);M.position.set(1.2,2.4,3.2),P.add(M);const F=new Li(13623551,.75);F.position.set(-2,1,1.8),P.add(F);const X=new Li(16777215,1.3);X.position.set(-.6,1.8,-2.6),P.add(X)}function ue(){t.value&&(Ue=new ResizeObserver(()=>ve()),Ue.observe(t.value),"IntersectionObserver"in window&&(Ee=new IntersectionObserver(M=>{st||u.value||M.forEach(F=>{Se=0,F.isIntersecting?Fe===null&&(Fe=requestAnimationFrame(St)):Fe!==null&&(cancelAnimationFrame(Fe),Fe=null)})},{rootMargin:"120px 0px"}),Ee.observe(t.value)))}function ve(){if(!t.value||!z||!K)return;const M=Math.max(1,t.value.clientWidth),F=Math.max(1,t.value.clientHeight);z.setSize(M,F),a.y=z.domElement.height,K.aspect=M/F,fe&&Ve(fe),K.updateProjectionMatrix()}function pe(){const M=new Op;Il().then(F=>{if(!st)try{M.parse(F,"",X=>{if(st){G(X.scene);return}try{Re(X)}catch(T){He(T)}},He)}catch{He()}}).catch(F=>{st||He()})}function Re(M){H=M.scene,H.updateMatrixWorld(!0),Y=new Wn,Q=new Wn,W=new Wn,Y.add(Q),Q.add(W),W.add(H),P.add(Y);const F=new Ao;Ie.fill(NaN),H.traverse(Z=>{if(Z.isBone&&Object.hasOwn(C,Z.name)){const he=new mn;Z.getWorldQuaternion(he);const Ce={node:Z,rest:Z.quaternion.clone(),B:he,conjB:he.clone().invert()};ce[Z.name]=Ce,Ge[C[Z.name]]=Ce,Z.matrixAutoUpdate=!1}if(Z.isMesh&&Z.geometry&&(Z.geometry.boundingBox||Z.geometry.computeBoundingBox(),Z.geometry.boundingBox&&F.union(Z.geometry.boundingBox)),Z.isSkinnedMesh){Z.frustumCulled=!1;const he=Z.morphTargetDictionary;he&&(he.blink!==void 0&&Oe.push({mesh:Z,index:he.blink}),he.openPalm!==void 0&&je.push({mesh:Z,index:he.openPalm}),he.smile!==void 0&&vt.push({mesh:Z,index:he.smile})),(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(Pe=>{Pe&&(Pe.onBeforeCompile=o,"roughness"in Pe&&(Pe.roughness=Math.max(Pe.roughness,.82)),"metalness"in Pe&&(Pe.metalness=0))})}}),F.isEmpty()&&F.set(new We(-.34,0,-.34),new We(.34,1.46,.34)),fe={top:F.max.y+.15,bottom:F.min.y-.03,centerX:(F.min.x+F.max.x)/2,halfWidth:Math.max(Math.abs(F.min.x),Math.abs(F.max.x))+.06};const X=document.createElement("canvas");X.width=X.height=128;const T=X.getContext("2d"),L=T.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(22, 26, 42, 0.62)"),L.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),L.addColorStop(1,"rgba(22, 26, 42, 0)"),T.fillStyle=L,T.fillRect(0,0,128,128),Ae=new Ln({map:new wl(X),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),oe=new zt(new va(.8,.8),Ae),oe.rotation.x=-Math.PI/2,oe.position.set(.01,F.min.y+.004,.03),P.add(oe),ve(),tt=0,Te=0,S=0,s=0,I=0,$=0,Ke=0,b=0,ft=0,ye=1.2+Math.random()*1.8,xe=3+Math.random()*2.5,ie=!0,on(0),z.render(P,K),d.value=!1,i("ready"),Le()}function Le(){r.farewell?!w&&!g.value&&!$e&&Qn("wave",!0):w?.automatic&&(w.fading=!0,w=null,E.value="")}Oo(()=>r.farewell,Le);function Ve(M){const F=(M.top-M.bottom)/2,X=(M.top+M.bottom)/2,T=Math.tan(Mo.degToRad(Xr)/2),L=K.aspect||1,he=Math.max(F/T,M.halfWidth/(T*L))*1.02;K.position.set(M.centerX,X,he),K.lookAt(M.centerX,X,0),K.near=Math.max(.2,he-1.6),K.far=he+4}function He(M){st||(Fe!==null&&cancelAnimationFrame(Fe),Fe=null,Ee?.disconnect(),d.value=!1,u.value="角色模型加载失败，请刷新重试",i("failed"))}function De(){const M=z.domElement;M.style.touchAction="none",lt={pointerdown:F=>{if(!g.value&&!(F.pointerType==="mouse"&&F.button!==0)){$e=!0,et=0,ze=performance.now(),Ke=0,ut={x:F.clientX,y:F.clientY};try{M.setPointerCapture(F.pointerId)}catch{}}},pointermove:F=>{if(ie){if($e){const X=F.clientX-ut.x,T=F.clientY-ut.y;et+=Math.abs(X)+Math.abs(T),Ke=X*.007,b+=Ke,ut={x:F.clientX,y:F.clientY}}else if(F.pointerType==="mouse"){const X=M.getBoundingClientRect();if(X.width<=0||X.height<=0)return;tt=k((F.clientX-(X.left+X.width/2))/(X.width/2),-1,1),Te=k(-(F.clientY-(X.top+X.height/2))/(X.height/2),-1,1)}}},pointerup:F=>{if($e){$e=!1;try{M.releasePointerCapture(F.pointerId)}catch{}et<7&&performance.now()-ze<500&&Ei()}},pointercancel:()=>{$e=!1},pointerenter:F=>{F.pointerType},pointerleave:()=>{$e=!1,tt=0,Te=0}},Object.entries(lt).forEach(([F,X])=>M.addEventListener(F,X))}function rt(){if(!lt||!z){lt=null;return}const M=z.domElement;Object.entries(lt).forEach(([F,X])=>M.removeEventListener(F,X)),lt=null}const _t=new mn,ht=new mn,it=new mn,xt=new mn,be=new mn;function Pt(M){if(g.value){const X=p.value;if(X>=0){const T=_[X].mid*l;S=k(Math.cos(T)*.95,-1,1),s=k(-Math.sin(T)*.85+.12,-1,1)}else S=0,s=.12}else S=tt,s=Te;const F=M>0?1-Math.exp(-9*M):0;I+=(S-I)*F,$+=(s-$)*F,J+=((g.value?1:0)-J)*(M>0?1-Math.exp(-8*M):0)}const qe=[{yawLimit:.09,bendLimit:.05,drag:.01,speed:18},{yawLimit:.26,bendLimit:.12,drag:.032,speed:15},{yawLimit:.19,bendLimit:.15,drag:.018,speed:12},{yawLimit:.11,bendLimit:.18,drag:.008,speed:10},{yawLimit:.05,bendLimit:.24,drag:.004,speed:8}].map((M,F)=>({...M,offset:C["tail"+(F+1)]*3,sweep:0,curl:0,sweepV:0,curlV:0}));let Ct=3.8,Dt=null;function rn(M,F,X){const T=Dt===null,L=T?0:X-Dt;Dt=X;const Z=F>0?k(Math.atan2(Math.sin(L),Math.cos(L))/F,-6,6):0,he=Math.ceil(F*120),Ce=he?F/he:0;for(let Pe=0;Pe<qe.length;Pe++){const ke=qe[Pe],{offset:It,speed:ot,yawLimit:Rt,bendLimit:Ft,drag:Nn}=ke,Mn=M[It+2],Fn=Pe?M[qe[Pe-1].offset+2]:0,sn=Pe+1<qe.length?M[qe[Pe+1].offset+2]:Mn,Yt=.5*Mn+.25*(Fn+sn),Lt=Rt*Math.tanh((M[It+1]-Nn*Z)/Rt)*D,Jn=Ft*Math.tanh(Yt/Ft)*D;T&&(ke.sweep=Lt,ke.curl=Jn);for(let ei=0;ei<he;ei++)ke.sweepV+=((Lt-ke.sweep)*ot-1.5*ke.sweepV)*ot*Ce,ke.curlV+=((Jn-ke.curl)*ot-1.5*ke.curlV)*ot*Ce,ke.sweep+=ke.sweepV*Ce,ke.curl+=ke.curlV*Ce}for(const Pe of qe){const{offset:ke}=Pe;M[ke]=.49*Pe.curl,M[ke+1]=Pe.sweep,M[ke+2]=.87*Pe.curl}}function on(M){Pt(M),Si(M),ge.sampleFn(q,M,ge);const F=ge.out;let X=0;for(const L of Be)L.sampleFn(L.t,M,L),ne(F,L.out,L.weight),L.spin&&!L.fading&&(X+=L.out.ex.yaw);!$e&&Math.abs(Ke)>4e-4&&(b+=Ke*(M*60)),Ke*=Math.pow(.88,M*60),Math.abs(Ke)<4e-4&&(Ke=0);const T=M>0?1-Math.exp(-6*M):1;if(ft+=(b-ft)*T,r.scan<1){const L=Qe(r.scan,.78,.22);F.add("hairL",0,0,-.065*L),F.add("hairR",0,0,.065*L),F.add("skirt",.035*L,0,0),F.add("tail3",0,0,.23*L)}rn(F.b,M,ft+X),ct(F),Mt(F),Xt(F,X)}function ct(M){const F=M.b;for(let X=0,T=0;X<A;X++,T+=3){const L=Ge[X];if(!L)continue;const Z=F[T],he=F[T+1],Ce=F[T+2];if(!(Ie[T]===Z&&Ie[T+1]===he&&Ie[T+2]===Ce)){if(Ie[T]=Z,Ie[T+1]=he,Ie[T+2]=Ce,Z===0&&he===0&&Ce===0){L.node.quaternion.copy(L.rest),L.node.updateMatrix();continue}_t.setFromAxisAngle(R,Z),ht.setFromAxisAngle(B,he),it.setFromAxisAngle(U,Ce),xt.copy(_t).multiply(ht).multiply(it),be.copy(L.conjB).multiply(xt).multiply(L.B),L.node.quaternion.copy(xt.copy(L.rest).multiply(be)),L.node.updateMatrix()}}}function Mt(M){const F=k(M.ex.openPalm,0,1);for(const Z of je)Z.mesh.morphTargetInfluences&&(Z.mesh.morphTargetInfluences[Z.index]=F);const X=k(M.ex.smile,0,1),T=k(M.ex.suppress,0,1),L=k(Yh+M.ex.autoBlink*(1-T)+M.ex.blink,0,1);for(const Z of Oe)Z.mesh.morphTargetInfluences&&(Z.mesh.morphTargetInfluences[Z.index]=L);for(const Z of vt)Z.mesh.morphTargetInfluences&&(Z.mesh.morphTargetInfluences[Z.index]=X)}function Xt(M,F){const X=1+k(M.ex.stretch,-.15,.15);a.x=r.scan,Y.position.y=M.ex.rootY;const T=1/Math.sqrt(X);if(Q.scale.set(T,X,T),W.rotation.y=ft+F,oe&&Ae){const L=k(M.ex.rootY/.16,0,1);oe.scale.setScalar(1-L*.3),Ae.opacity=.36*(1-L*.55)*de(r.scan*5)}}function St(M){Fe=requestAnimationFrame(St),Se||(Se=M);const F=Math.min(Math.max((M-Se)/1e3,0),.05);Se=M,!(!z||!P||!K)&&(typeof document<"u"&&document.hidden||r.scan===0&&a.x===0||(q+=F,ie&&(on(F),z.render(P,K))))}function Kt(){j&&typeof window<"u"&&window.__CharacterViewer===j&&delete window.__CharacterViewer,j=null}return(M,F)=>(Ot(),jt("div",{ref_key:"container",ref:t,class:Mi(["character-viewer",{"is-ready":!d.value&&!u.value,"wheel-open":g.value,"has-caption":!!v.value}]),role:"button",tabindex:"0","aria-label":g.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":g.value,onKeydown:y},[hn(Go,{name:"caption"},{default:Bo(()=>[v.value?(Ot(),jt("div",Gh,bn(v.value),1)):li("",!0)]),_:1}),Xe("div",{class:Mi(["wheel-layer",{open:g.value}]),"aria-hidden":!g.value},[Xe("div",{ref_key:"wheelEl",ref:c,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[F[3]||(F[3]=Xe("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(Ot(),jt(sa,null,oa(_,(X,T)=>Xe("button",{key:X.id,type:"button",class:Mi(["sector",{hot:p.value===T}]),role:"menuitem","aria-label":X.label+"："+X.caption,tabindex:g.value?0:-1,style:Ho({clipPath:X.clip,"--mx":X.mx+"px","--my":X.my+"px","--d":T*42+"ms","--i":T}),onPointerenter:L=>xi(T),onFocus:L=>xi(T),onBlur:L=>Gi(T),onClick:ci(L=>h(X.id),["stop"])},[F[1]||(F[1]=Xe("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),Xe("span",kh,[(Ot(),ra(Vo(X.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),Xe("span",Wh,bn(X.label),1)])],46,Vh)),64)),(Ot(),jt("svg",zh,[(Ot(),jt(sa,null,oa(_,(X,T)=>Xe("path",{key:X.id,d:X.rim,class:Mi(["rim-wedge",{hot:p.value===T}])},null,10,Xh)),64))])),Xe("button",{type:"button",class:"hub","aria-label":"添加友链：GitHub 登录后管理友情链接",tabindex:g.value?0:-1,onClick:ci(Bi,["stop"])},[hn(ln(bo),{size:21,"stroke-width":1.8,class:"hub-paw","aria-hidden":"true"}),F[2]||(F[2]=Xe("span",{class:"hub-label"},"添加友链",-1))],8,Kh)],512)],10,Hh),m.value?(Ot(),ra(Oh,{key:0,onClose:F[0]||(F[0]=X=>m.value=!1)})):li("",!0)],42,Bh))}},nm=Ro(Zh,[["__scopeId","data-v-6bffcd31"]]);export{nm as default};
