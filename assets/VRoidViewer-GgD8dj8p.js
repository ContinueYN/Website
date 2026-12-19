import{r as nn,o as mo,e as _o,f as rn,x as qt,E as ii,j as ar,g as Ct,v as ri,k as go,T as vo,F as or,A as sr,l as cr,t as Eo,m as ai,C as So,M as xo,u as Mo,n as To}from"./vendor-1DyqL0BI.js";import{al as kt,aC as Ao,N as Ft,d as _n,h as Pt,a as Je,j as wa,i as Xt,a0 as Ve,aB as Ro,f as lt,w as at,a4 as lr,c as Da,W as fr,d0 as zt,b as pt,aH as on,H as ln,D as Wt,B as Dt,k as Dn,a6 as It,d1 as bo,cu as qn,cv as dr,d2 as Co,ab as Ot,ac as ji,G as ct,ag as Lo,V as Rt,ai as Ln,aj as Po,av as Ri,g as $t,ao as Cn,ap as In,am as Xn,an as gn,J as pi,cw as wo,a8 as Do,X as Kn,L as At,a9 as hi,Z as bn,bg as ur,aU as Io,aV as Uo,ar as On,d3 as yo,d4 as No,d5 as Fo,d6 as Oo,aW as Bo,aX as Go,aY as Ho,aZ as Vo,a_ as ko,a$ as Wo,b0 as zo,b1 as Xo,b2 as Ko,b3 as Yo,as as qo,aF as Ia,aG as mi,aI as ci,aJ as Vn,aK as Ua,U as Zt,aL as $o,aM as Zo,K as Qi,aN as jo,O as Ji,aO as Qo,aP as Jo,aQ as es,aA as ts,I as je,d7 as ns,d8 as is,d9 as Qt,ct as mn,P as li,Q as rs,a2 as jt,l as kn,aS as sn,$ as as,bw as ya,bv as Na,bu as Fa,bq as _i,bk as Oa,bl as Ba,da as Ga,ak as er,bm as os,bn as ss,bo as cs,bp as ls,aE as Ha,br as fs,bs as ds,bt as us,bx as bi,by as Ci,bz as Li,bA as Pi,bB as pr,bC as hr,bD as mr,bE as _r,bF as gr,bG as vr,bH as Er,bI as Sr,bJ as xr,bK as Mr,bL as Tr,bM as Ar,bN as Rr,bO as br,bP as Cr,bQ as Lr,bR as Pr,bS as wr,bT as Dr,bU as Ir,bV as Ur,bW as yr,bX as Nr,bY as Fr,bZ as Or,b_ as Br,db as Gr,dc as Hr,b$ as Vr,c0 as kr,c1 as Wr,c2 as zr,bc as ps,bd as hs,be as ms,bf as _s,bh as gs,bi as vs,bj as Es,b4 as Ss,b5 as Xr,b6 as xs,bb as fi,aq as Ms,b8 as Kr,b9 as Yr,ba as qr,cV as Va,dd as Ts,de as Lt,ay as gi,cm as As,cq as Rs,df as ka,cU as tr,dg as zi,a1 as nr,C as Wa,cX as bs,dh as za,E as Xa,z as Ka,y as Ya,x as qa,v as $a,u as Za,aT as $r,aR as ja,aw as wi,ax as Di,cx as Cs,cy as Ls,di as Zr,dj as Ps,ch as Yn,ci as Un,M as hn,dk as ws,dl as Ds,ad as Is,ae as Us,af as ys,T as Xi,cR as Ns,cQ as Fs,cP as Os,dm as Bs,dn as Ki,dp as Qa,dq as Gs,dr as zn,ds as Ja,c5 as Kt,r as Hs,o as Vs,p as di,dt as ks,au as wt,a5 as Ws,cj as eo,cY as zs,du as Xs,cW as Ks,cc as Ys,aa as Ii,ca as qs,c4 as to,dv as $s,dw as Zs,dx as js,dy as Qs,dz as Js,dA as ec,dB as Pn,cf as no,dC as tc,dD as nc,dE as ic,dF as rc,dG as io,cr as ac,dH as jr,dI as Qr,dJ as Jr,dK as oc,dL as ro,cl as sc,e as cc,s as lc,dM as fc}from"./three.core-DfasspJs.js";import{_ as dc,p as uc}from"./index-Y1ah7SAg.js";import{H as pc,S as hc,R as mc,A as _c,b as gc,c as vc}from"./lucide-DpjXPmCK.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ao(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Ec(e){const n=new WeakMap;function t(c,f){const u=c.array,m=c.usage,g=u.byteLength,p=e.createBuffer();e.bindBuffer(f,p),e.bufferData(f,u,m),c.onUploadCallback();let E;if(u instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)E=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)E=e.SHORT;else if(u instanceof Uint32Array)E=e.UNSIGNED_INT;else if(u instanceof Int32Array)E=e.INT;else if(u instanceof Int8Array)E=e.BYTE;else if(u instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:E,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,f,u){const m=f.array,g=f.updateRanges;if(e.bindBuffer(u,c),g.length===0)e.bufferSubData(u,0,m);else{g.sort((E,T)=>E.start-T.start);let p=0;for(let E=1;E<g.length;E++){const T=g[p],N=g[E];N.start<=T.start+T.count+1?T.count=Math.max(T.count,N.start+N.count-T.start):(++p,g[p]=N)}g.length=p+1;for(let E=0,T=g.length;E<T;E++){const N=g[E];e.bufferSubData(u,N.start*m.BYTES_PER_ELEMENT,m,N.start,N.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f&&(e.deleteBuffer(f.buffer),n.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=n.get(c);(!m||m.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,f));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,f),u.version=c.version}}return{get:a,remove:r,update:o}}var Sc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xc=`#ifdef USE_ALPHAHASH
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
#endif`,Mc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ac=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bc=`#ifdef USE_AOMAP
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
#endif`,Cc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lc=`#ifdef USE_BATCHING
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
#endif`,Pc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ic=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uc=`#ifdef USE_IRIDESCENCE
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
#endif`,yc=`#ifdef USE_BUMPMAP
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wc=`#define PI 3.141592653589793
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
} // validated`,zc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xc=`vec3 transformedNormal = objectNormal;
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
#endif`,Kc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$c=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",jc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,el=`#ifdef USE_ENVMAP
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
#endif`,tl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nl=`#ifdef USE_ENVMAP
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
#endif`,il=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,al=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ol=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sl=`#ifdef USE_GRADIENTMAP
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
}`,cl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ll=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dl=`uniform bool receiveShadow;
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
#endif`,ul=`#ifdef USE_ENVMAP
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
#endif`,pl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ml=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_l=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gl=`PhysicalMaterial material;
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
#endif`,vl=`uniform sampler2D dfgLUT;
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
}`,El=`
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
#endif`,Sl=`#if defined( RE_IndirectDiffuse )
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
#endif`,xl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Al=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ll=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pl=`#if defined( USE_POINTS_UV )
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
#endif`,wl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Il=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ul=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nl=`#ifdef USE_MORPHTARGETS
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
#endif`,Fl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ol=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kl=`#ifdef USE_NORMALMAP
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
#endif`,Wl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ql=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$l=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ql=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,af=`float getShadowMask() {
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xf=`uniform sampler2D t2D;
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`#include <common>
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
}`,Cf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Pf=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,yf=`#include <common>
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Vf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Wf=`#define PHONG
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
}`,zf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,Kf=`#define TOON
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
}`,Yf=`#define TOON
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
}`,qf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Sc,alphahash_pars_fragment:xc,alphamap_fragment:Mc,alphamap_pars_fragment:Tc,alphatest_fragment:Ac,alphatest_pars_fragment:Rc,aomap_fragment:bc,aomap_pars_fragment:Cc,batching_pars_vertex:Lc,batching_vertex:Pc,begin_vertex:wc,beginnormal_vertex:Dc,bsdfs:Ic,iridescence_fragment:Uc,bumpmap_pars_fragment:yc,clipping_planes_fragment:Nc,clipping_planes_pars_fragment:Fc,clipping_planes_pars_vertex:Oc,clipping_planes_vertex:Bc,color_fragment:Gc,color_pars_fragment:Hc,color_pars_vertex:Vc,color_vertex:kc,common:Wc,cube_uv_reflection_fragment:zc,defaultnormal_vertex:Xc,displacementmap_pars_vertex:Kc,displacementmap_vertex:Yc,emissivemap_fragment:qc,emissivemap_pars_fragment:$c,colorspace_fragment:Zc,colorspace_pars_fragment:jc,envmap_fragment:Qc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:el,envmap_pars_vertex:tl,envmap_physical_pars_fragment:ul,envmap_vertex:nl,fog_vertex:il,fog_pars_vertex:rl,fog_fragment:al,fog_pars_fragment:ol,gradientmap_pars_fragment:sl,lightmap_pars_fragment:cl,lights_lambert_fragment:ll,lights_lambert_pars_fragment:fl,lights_pars_begin:dl,lights_toon_fragment:pl,lights_toon_pars_fragment:hl,lights_phong_fragment:ml,lights_phong_pars_fragment:_l,lights_physical_fragment:gl,lights_physical_pars_fragment:vl,lights_fragment_begin:El,lights_fragment_maps:Sl,lights_fragment_end:xl,logdepthbuf_fragment:Ml,logdepthbuf_pars_fragment:Tl,logdepthbuf_pars_vertex:Al,logdepthbuf_vertex:Rl,map_fragment:bl,map_pars_fragment:Cl,map_particle_fragment:Ll,map_particle_pars_fragment:Pl,metalnessmap_fragment:wl,metalnessmap_pars_fragment:Dl,morphinstance_vertex:Il,morphcolor_vertex:Ul,morphnormal_vertex:yl,morphtarget_pars_vertex:Nl,morphtarget_vertex:Fl,normal_fragment_begin:Ol,normal_fragment_maps:Bl,normal_pars_fragment:Gl,normal_pars_vertex:Hl,normal_vertex:Vl,normalmap_pars_fragment:kl,clearcoat_normal_fragment_begin:Wl,clearcoat_normal_fragment_maps:zl,clearcoat_pars_fragment:Xl,iridescence_pars_fragment:Kl,opaque_fragment:Yl,packing:ql,premultiplied_alpha_fragment:$l,project_vertex:Zl,dithering_fragment:jl,dithering_pars_fragment:Ql,roughnessmap_fragment:Jl,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:nf,shadowmap_vertex:rf,shadowmask_pars_fragment:af,skinbase_vertex:of,skinning_pars_vertex:sf,skinning_vertex:cf,skinnormal_vertex:lf,specularmap_fragment:ff,specularmap_pars_fragment:df,tonemapping_fragment:uf,tonemapping_pars_fragment:pf,transmission_fragment:hf,transmission_pars_fragment:mf,uv_pars_fragment:_f,uv_pars_vertex:gf,uv_vertex:vf,worldpos_vertex:Ef,background_vert:Sf,background_frag:xf,backgroundCube_vert:Mf,backgroundCube_frag:Tf,cube_vert:Af,cube_frag:Rf,depth_vert:bf,depth_frag:Cf,distance_vert:Lf,distance_frag:Pf,equirect_vert:wf,equirect_frag:Df,linedashed_vert:If,linedashed_frag:Uf,meshbasic_vert:yf,meshbasic_frag:Nf,meshlambert_vert:Ff,meshlambert_frag:Of,meshmatcap_vert:Bf,meshmatcap_frag:Gf,meshnormal_vert:Hf,meshnormal_frag:Vf,meshphong_vert:kf,meshphong_frag:Wf,meshphysical_vert:zf,meshphysical_frag:Xf,meshtoon_vert:Kf,meshtoon_frag:Yf,points_vert:qf,points_frag:$f,shadow_vert:Zf,shadow_frag:jf,sprite_vert:Qf,sprite_frag:Jf},me={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Vt={basic:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Lt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Lt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Lt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Lt([me.points,me.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Lt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Lt([me.common,me.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Lt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Lt([me.sprite,me.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Lt([me.common,me.displacementmap,{referencePosition:{value:new Ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Lt([me.lights,me.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Vt.physical={uniforms:Lt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const oi={r:0,b:0,g:0},fn=new nr,ed=new Xt;function td(e,n,t,i,a,r){const o=new Je(0);let c=a===!0?0:1,f,u,m=null,g=0,p=null;function E(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){const A=M.backgroundBlurriness>0;C=n.get(C,A)}return C}function T(M){let C=!1;const A=E(M);A===null?d(o,c):A&&A.isColor&&(d(A,1),C=!0);const F=e.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function N(M,C){const A=E(C);A&&(A.isCubeTexture||A.mapping===gi)?(u===void 0&&(u=new Ot(new tr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:zi(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),fn.copy(C.backgroundRotation),fn.x*=-1,fn.y*=-1,fn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ed.makeRotationFromEuler(fn)),u.material.toneMapped=pt.getTransfer(A.colorSpace)!==ct,(m!==A||g!==A.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,m=A,g=A.version,p=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new Ot(new er(2,2),new Qt({name:"BackgroundMaterial",uniforms:zi(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=pt.getTransfer(A.colorSpace)!==ct,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(m!==A||g!==A.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,m=A,g=A.version,p=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null))}function d(M,C){M.getRGB(oi,ka(e)),t.buffers.color.setClear(oi.r,oi.g,oi.b,C,r)}function l(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),c=C,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:T,addToRenderList:N,dispose:l}}function nd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function c(D,q,Y,X,j){let V=!1;const H=g(D,X,Y,q);r!==H&&(r=H,u(r.object)),V=E(D,X,Y,j),V&&T(D,X,Y,j),j!==null&&n.update(j,e.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,A(D,q,Y,X),j!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(j).buffer))}function f(){return e.createVertexArray()}function u(D){return e.bindVertexArray(D)}function m(D){return e.deleteVertexArray(D)}function g(D,q,Y,X){const j=X.wireframe===!0;let V=i[q.id];V===void 0&&(V={},i[q.id]=V);const H=D.isInstancedMesh===!0?D.id:0;let ce=V[H];ce===void 0&&(ce={},V[H]=ce);let ue=ce[Y.id];ue===void 0&&(ue={},ce[Y.id]=ue);let De=ue[j];return De===void 0&&(De=p(f()),ue[j]=De),De}function p(D){const q=[],Y=[],X=[];for(let j=0;j<t;j++)q[j]=0,Y[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Y,attributeDivisors:X,object:D,attributes:{},index:null}}function E(D,q,Y,X){const j=r.attributes,V=q.attributes;let H=0;const ce=Y.getAttributes();for(const ue in ce)if(ce[ue].location>=0){const Ue=j[ue];let ge=V[ue];if(ge===void 0&&(ue==="instanceMatrix"&&D.instanceMatrix&&(ge=D.instanceMatrix),ue==="instanceColor"&&D.instanceColor&&(ge=D.instanceColor)),Ue===void 0||Ue.attribute!==ge||ge&&Ue.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==X}function T(D,q,Y,X){const j={},V=q.attributes;let H=0;const ce=Y.getAttributes();for(const ue in ce)if(ce[ue].location>=0){let Ue=V[ue];Ue===void 0&&(ue==="instanceMatrix"&&D.instanceMatrix&&(Ue=D.instanceMatrix),ue==="instanceColor"&&D.instanceColor&&(Ue=D.instanceColor));const ge={};ge.attribute=Ue,Ue&&Ue.data&&(ge.data=Ue.data),j[ue]=ge,H++}r.attributes=j,r.attributesNum=H,r.index=X}function N(){const D=r.newAttributes;for(let q=0,Y=D.length;q<Y;q++)D[q]=0}function d(D){l(D,0)}function l(D,q){const Y=r.newAttributes,X=r.enabledAttributes,j=r.attributeDivisors;Y[D]=1,X[D]===0&&(e.enableVertexAttribArray(D),X[D]=1),j[D]!==q&&(e.vertexAttribDivisor(D,q),j[D]=q)}function M(){const D=r.newAttributes,q=r.enabledAttributes;for(let Y=0,X=q.length;Y<X;Y++)q[Y]!==D[Y]&&(e.disableVertexAttribArray(Y),q[Y]=0)}function C(D,q,Y,X,j,V,H){H===!0?e.vertexAttribIPointer(D,q,Y,j,V):e.vertexAttribPointer(D,q,Y,X,j,V)}function A(D,q,Y,X){N();const j=X.attributes,V=Y.getAttributes(),H=q.defaultAttributeValues;for(const ce in V){const ue=V[ce];if(ue.location>=0){let De=j[ce];if(De===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(De=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(De=D.instanceColor)),De!==void 0){const Ue=De.normalized,ge=De.itemSize,We=n.get(De);if(We===void 0)continue;const ot=We.buffer,st=We.type,$=We.bytesPerElement,se=st===e.INT||st===e.UNSIGNED_INT||De.gpuType===Ha;if(De.isInterleavedBufferAttribute){const fe=De.data,Oe=fe.stride,Ie=De.offset;if(fe.isInstancedInterleavedBuffer){for(let Ne=0;Ne<ue.locationSize;Ne++)l(ue.location+Ne,fe.meshPerAttribute);D.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ne=0;Ne<ue.locationSize;Ne++)d(ue.location+Ne);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let Ne=0;Ne<ue.locationSize;Ne++)C(ue.location+Ne,ge/ue.locationSize,st,Ue,Oe*$,(Ie+ge/ue.locationSize*Ne)*$,se)}else{if(De.isInstancedBufferAttribute){for(let fe=0;fe<ue.locationSize;fe++)l(ue.location+fe,De.meshPerAttribute);D.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let fe=0;fe<ue.locationSize;fe++)d(ue.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let fe=0;fe<ue.locationSize;fe++)C(ue.location+fe,ge/ue.locationSize,st,Ue,ge*$,ge/ue.locationSize*fe*$,se)}}else if(H!==void 0){const Ue=H[ce];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(ue.location,Ue);break;case 3:e.vertexAttrib3fv(ue.location,Ue);break;case 4:e.vertexAttrib4fv(ue.location,Ue);break;default:e.vertexAttrib1fv(ue.location,Ue)}}}}M()}function F(){x();for(const D in i){const q=i[D];for(const Y in q){const X=q[Y];for(const j in X){const V=X[j];for(const H in V)m(V[H].object),delete V[H];delete X[j]}}delete i[D]}}function P(D){if(i[D.id]===void 0)return;const q=i[D.id];for(const Y in q){const X=q[Y];for(const j in X){const V=X[j];for(const H in V)m(V[H].object),delete V[H];delete X[j]}}delete i[D.id]}function y(D){for(const q in i){const Y=i[q];for(const X in Y){const j=Y[X];if(j[D.id]===void 0)continue;const V=j[D.id];for(const H in V)m(V[H].object),delete V[H];delete j[D.id]}}}function _(D){for(const q in i){const Y=i[q],X=D.isInstancedMesh===!0?D.id:0,j=Y[X];if(j!==void 0){for(const V in j){const H=j[V];for(const ce in H)m(H[ce].object),delete H[ce];delete j[V]}delete Y[X],Object.keys(Y).length===0&&delete i[q]}}}function x(){te(),o=!0,r!==a&&(r=a,u(r.object))}function te(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:x,resetDefaultState:te,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:N,enableAttribute:d,disableUnusedAttributes:M}}function id(e,n,t){let i;function a(u){i=u}function r(u,m){e.drawArrays(i,u,m),t.update(m,i,1)}function o(u,m,g){g!==0&&(e.drawArraysInstanced(i,u,m,g),t.update(m,i,g))}function c(u,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,m,0,g);let E=0;for(let T=0;T<g;T++)E+=m[T];t.update(E,i,1)}function f(u,m,g,p){if(g===0)return;const E=n.get("WEBGL_multi_draw");if(E===null)for(let T=0;T<u.length;T++)o(u[T],m[T],p[T]);else{E.multiDrawArraysInstancedWEBGL(i,u,0,m,0,p,0,g);let T=0;for(let N=0;N<g;N++)T+=m[N]*p[N];t.update(T,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function rd(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const y=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(y){return!(y!==$t&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){const _=y===ln&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(y!==kt&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==sn&&!_)}function f(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const m=f(u);m!==u&&(at("WebGLRenderer:",u,"not supported, using",m,"instead."),u=m);const g=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:E,maxVertexTextures:T,maxTextureSize:N,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:A,maxSamples:F,samples:P}}function ad(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new ts,c=new je,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){const E=g.length!==0||p||i!==0||a;return a=p,i=g.length,E},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=m(g,p,0)},this.setState=function(g,p,E){const T=g.clippingPlanes,N=g.clipIntersection,d=g.clipShadows,l=e.get(g);if(!a||T===null||T.length===0||r&&!d)r?m(null):u();else{const M=r?0:i,C=M*4;let A=l.clippingState||null;f.value=A,A=m(T,p,C,E);for(let F=0;F!==C;++F)A[F]=t[F];l.clippingState=A,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(g,p,E,T){const N=g!==null?g.length:0;let d=null;if(N!==0){if(d=f.value,T!==!0||d===null){const l=E+N*4,M=p.matrixWorldInverse;c.getNormalMatrix(M),(d===null||d.length<l)&&(d=new Float32Array(l));for(let C=0,A=E;C!==N;++C,A+=4)o.copy(g[C]).applyMatrix4(M,c),o.normal.toArray(d,A),d[A+3]=o.constant}f.value=d,f.needsUpdate=!0}return n.numPlanes=N,n.numIntersection=0,d}}const cn=4,ea=[.125,.215,.35,.446,.526,.582],pn=20,od=256,Bn=new ji,ta=new Je;let Ui=null,yi=0,Ni=0,Fi=!1;const sd=new Ve;class na{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=sd}=r;Ui=this._renderer.getRenderTarget(),yi=this._renderer.getActiveCubeFace(),Ni=this._renderer.getActiveMipmapLevel(),Fi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,i,a,f,c),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=aa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ra(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Ui,yi,Ni),this._renderer.xr.enabled=Fi,n.scissorTest=!1,Tn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Yn||n.mapping===Un?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ui=this._renderer.getRenderTarget(),yi=this._renderer.getActiveCubeFace(),Ni=this._renderer.getActiveMipmapLevel(),Fi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:ln,format:$t,colorSpace:It,depthBuffer:!1},a=ia(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ia(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=cd(r)),this._blurMaterial=fd(r,n,t),this._ggxMaterial=ld(r,n,t)}return a}_compileMaterial(n){const t=new Ot(new qn,n);this._renderer.compile(t,Bn)}_sceneToCubeUV(n,t,i,a,r){const f=new Ln(90,1,t,i),u=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,E=g.toneMapping;g.getClearColor(ta),g.toneMapping=Ft,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ot(new tr,new hn({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1})));const N=this._backgroundBox,d=N.material;let l=!1;const M=n.background;M?M.isColor&&(d.color.copy(M),n.background=null,l=!0):(d.color.copy(ta),l=!0);for(let C=0;C<6;C++){const A=C%3;A===0?(f.up.set(0,u[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+m[C],r.y,r.z)):A===1?(f.up.set(0,0,u[C]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+m[C],r.z)):(f.up.set(0,u[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+m[C]));const F=this._cubeSize;Tn(a,A*F,C>2?F:0,F,F),g.setRenderTarget(a),l&&g.render(N,f),g.render(n,f)}g.toneMapping=E,g.autoClear=p,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===Yn||n.mapping===Un;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=aa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ra());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const f=this._cubeSize;Tn(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,Bn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const f=o.uniforms,u=i/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),g=Math.sqrt(u*u-m*m),p=0+u*1.25,E=g*p,{_lodMax:T}=this,N=this._sizeLods[i],d=3*N*(i>T-cn?i-T+cn:0),l=4*(this._cubeSize-N);f.envMap.value=n.texture,f.roughness.value=E,f.mipInt.value=T-t,Tn(r,d,l,3*N,2*N),a.setRenderTarget(r),a.render(c,Bn),f.envMap.value=r.texture,f.roughness.value=0,f.mipInt.value=T-i,Tn(n,d,l,3*N,2*N),a.setRenderTarget(n),a.render(c,Bn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&lt("blur direction must be either latitudinal or longitudinal!");const m=3,g=this._lodMeshes[a];g.material=u;const p=u.uniforms,E=this._sizeLods[i]-1,T=isFinite(r)?Math.PI/(2*E):2*Math.PI/(2*pn-1),N=r/T,d=isFinite(r)?1+Math.floor(m*N):pn;d>pn&&at(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${pn}`);const l=[];let M=0;for(let y=0;y<pn;++y){const _=y/N,x=Math.exp(-_*_/2);l.push(x),y===0?M+=x:y<d&&(M+=2*x)}for(let y=0;y<l.length;y++)l[y]=l[y]/M;p.envMap.value=n.texture,p.samples.value=d,p.weights.value=l,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:C}=this;p.dTheta.value=T,p.mipInt.value=C-i;const A=this._sizeLods[a],F=3*A*(a>C-cn?a-C+cn:0),P=4*(this._cubeSize-A);Tn(t,F,P,3*A,2*A),f.setRenderTarget(t),f.render(g,Bn)}}function cd(e){const n=[],t=[],i=[];let a=e;const r=e-cn+1+ea.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let f=1/c;o>e-cn?f=ea[o-e+cn-1]:o===0&&(f=0),t.push(f);const u=1/(c-2),m=-u,g=1+u,p=[m,m,g,m,g,g,m,m,g,g,m,g],E=6,T=6,N=3,d=2,l=1,M=new Float32Array(N*T*E),C=new Float32Array(d*T*E),A=new Float32Array(l*T*E);for(let P=0;P<E;P++){const y=P%3*2/3-1,_=P>2?0:-1,x=[y,_,0,y+2/3,_,0,y+2/3,_+1,0,y,_,0,y+2/3,_+1,0,y,_+1,0];M.set(x,N*T*P),C.set(p,d*T*P);const te=[P,P,P,P,P,P];A.set(te,l*T*P)}const F=new qn;F.setAttribute("position",new mn(M,N)),F.setAttribute("uv",new mn(C,d)),F.setAttribute("faceIndex",new mn(A,l)),i.push(new Ot(F,null)),a>cn&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function ia(e,n,t){const i=new zt(e,n,t);return i.texture.mapping=gi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tn(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function ld(e,n,t){return new Qt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:od,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vi(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function fd(e,n,t){const i=new Float32Array(pn),a=new Ve(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:pn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:vi(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function ra(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vi(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function aa(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function vi(){return`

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
	`}class oo extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Wa(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new tr(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:jt});r.uniforms.tEquirect.value=t;const o=new Ot(a,r),c=t.minFilter;return t.minFilter===on&&(t.minFilter=At),new bs(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function dd(e){let n=new WeakMap,t=new WeakMap,i=null;function a(p,E=!1){return p==null?null:E?o(p):r(p)}function r(p){if(p&&p.isTexture){const E=p.mapping;if(E===wi||E===Di)if(n.has(p)){const T=n.get(p).texture;return c(T,p.mapping)}else{const T=p.image;if(T&&T.height>0){const N=new oo(T.height);return N.fromEquirectangularTexture(e,p),n.set(p,N),p.addEventListener("dispose",u),c(N.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const E=p.mapping,T=E===wi||E===Di,N=E===Yn||E===Un;if(T||N){let d=t.get(p);const l=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==l)return i===null&&(i=new na(e)),d=T?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const M=p.image;return T&&M&&M.height>0||N&&M&&f(M)?(i===null&&(i=new na(e)),d=T?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",m),d.texture):null}}}return p}function c(p,E){return E===wi?p.mapping=Yn:E===Di&&(p.mapping=Un),p}function f(p){let E=0;const T=6;for(let N=0;N<T;N++)p[N]!==void 0&&E++;return E===T}function u(p){const E=p.target;E.removeEventListener("dispose",u);const T=n.get(E);T!==void 0&&(n.delete(E),T.dispose())}function m(p){const E=p.target;E.removeEventListener("dispose",m);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function ud(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Da("WebGLRenderer: "+i+" extension not supported."),a}}}function pd(e,n,t,i){const a={},r=new WeakMap;function o(g){const p=g.target;p.index!==null&&n.remove(p.index);for(const T in p.attributes)n.remove(p.attributes[T]);p.removeEventListener("dispose",o),delete a[p.id];const E=r.get(p);E&&(n.remove(E),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(g,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function f(g){const p=g.attributes;for(const E in p)n.update(p[E],e.ARRAY_BUFFER)}function u(g){const p=[],E=g.index,T=g.attributes.position;let N=0;if(T===void 0)return;if(E!==null){const M=E.array;N=E.version;for(let C=0,A=M.length;C<A;C+=3){const F=M[C+0],P=M[C+1],y=M[C+2];p.push(F,P,P,y,y,F)}}else{const M=T.array;N=T.version;for(let C=0,A=M.length/3-1;C<A;C+=3){const F=C+0,P=C+1,y=C+2;p.push(F,P,P,y,y,F)}}const d=new(T.count>=65535?Cs:Ls)(p,1);d.version=N;const l=r.get(g);l&&n.remove(l),r.set(g,d)}function m(g){const p=r.get(g);if(p){const E=g.index;E!==null&&p.version<E.version&&u(g)}else u(g);return r.get(g)}return{get:c,update:f,getWireframeAttribute:m}}function hd(e,n,t){let i;function a(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function f(p,E){e.drawElements(i,E,r,p*o),t.update(E,i,1)}function u(p,E,T){T!==0&&(e.drawElementsInstanced(i,E,r,p*o,T),t.update(E,i,T))}function m(p,E,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,E,0,r,p,0,T);let d=0;for(let l=0;l<T;l++)d+=E[l];t.update(d,i,1)}function g(p,E,T,N){if(T===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<p.length;l++)u(p[l]/o,E[l],N[l]);else{d.multiDrawElementsInstancedWEBGL(i,E,0,r,p,0,N,0,T);let l=0;for(let M=0;M<T;M++)l+=E[M]*N[M];t.update(l,i,1)}}this.setMode=a,this.setIndex=c,this.render=f,this.renderInstances=u,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function md(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function _d(e,n,t){const i=new WeakMap,a=new Pt;function r(o,c,f){const u=o.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0;let p=i.get(c);if(p===void 0||p.count!==g){let x=function(){y.dispose(),i.delete(c),c.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();const E=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,N=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],l=c.morphAttributes.normal||[],M=c.morphAttributes.color||[];let C=0;E===!0&&(C=1),T===!0&&(C=2),N===!0&&(C=3);let A=c.attributes.position.count*C,F=1;A>n.maxTextureSize&&(F=Math.ceil(A/n.maxTextureSize),A=n.maxTextureSize);const P=new Float32Array(A*F*4*g),y=new Va(P,A,F,g);y.type=sn,y.needsUpdate=!0;const _=C*4;for(let te=0;te<g;te++){const D=d[te],q=l[te],Y=M[te],X=A*F*4*te;for(let j=0;j<D.count;j++){const V=j*_;E===!0&&(a.fromBufferAttribute(D,j),P[X+V+0]=a.x,P[X+V+1]=a.y,P[X+V+2]=a.z,P[X+V+3]=0),T===!0&&(a.fromBufferAttribute(q,j),P[X+V+4]=a.x,P[X+V+5]=a.y,P[X+V+6]=a.z,P[X+V+7]=0),N===!0&&(a.fromBufferAttribute(Y,j),P[X+V+8]=a.x,P[X+V+9]=a.y,P[X+V+10]=a.z,P[X+V+11]=Y.itemSize===4?a.w:1)}}p={count:g,texture:y,size:new Rt(A,F)},i.set(c,p),c.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let E=0;for(let N=0;N<u.length;N++)E+=u[N];const T=c.morphTargetsRelative?1:1-E;f.getUniforms().setValue(e,"morphTargetBaseInfluence",T),f.getUniforms().setValue(e,"morphTargetInfluences",u)}f.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function gd(e,n,t,i,a){let r=new WeakMap;function o(u){const m=a.render.frame,g=u.geometry,p=n.get(u,g);if(r.get(p)!==m&&(n.update(p),r.set(p,m)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),r.get(u)!==m&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,m))),u.isSkinnedMesh){const E=u.skeleton;r.get(E)!==m&&(E.update(),r.set(E,m))}return p}function c(){r=new WeakMap}function f(u){const m=u.target;m.removeEventListener("dispose",f),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:c}}const vd={[Za]:"LINEAR_TONE_MAPPING",[$a]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Ka]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function Ed(e,n,t,i,a){const r=new zt(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new zt(n,t,{type:ln,depthBuffer:!1,stencilBuffer:!1}),c=new qn;c.setAttribute("position",new dr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new dr([0,2,0,0,2,0],2));const f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(c,f),m=new ji(-1,1,1,-1,0,1);let g=null,p=null,E=!1,T,N=null,d=[],l=!1;this.setSize=function(M,C){r.setSize(M,C),o.setSize(M,C);for(let A=0;A<d.length;A++){const F=d[A];F.setSize&&F.setSize(M,C)}},this.setEffects=function(M){d=M,l=d.length>0&&d[0].isRenderPass===!0;const C=r.width,A=r.height;for(let F=0;F<d.length;F++){const P=d[F];P.setSize&&P.setSize(C,A)}},this.begin=function(M,C){if(E||M.toneMapping===Ft&&d.length===0)return!1;if(N=C,C!==null){const A=C.width,F=C.height;(r.width!==A||r.height!==F)&&this.setSize(A,F)}return l===!1&&M.setRenderTarget(r),T=M.toneMapping,M.toneMapping=Ft,!0},this.hasRenderPass=function(){return l},this.end=function(M,C){M.toneMapping=T,E=!0;let A=r,F=o;for(let P=0;P<d.length;P++){const y=d[P];if(y.enabled!==!1&&(y.render(M,F,A,C),y.needsSwap!==!1)){const _=A;A=F,F=_}}if(g!==M.outputColorSpace||p!==M.toneMapping){g=M.outputColorSpace,p=M.toneMapping,f.defines={},pt.getTransfer(g)===ct&&(f.defines.SRGB_TRANSFER="");const P=vd[p];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(N),M.render(u,m),N=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){r.dispose(),o.dispose(),c.dispose(),f.dispose()}}const so=new Xi,Yi=new pi(1,1),co=new Va,lo=new ws,fo=new Wa,oa=[],sa=[],ca=new Float32Array(16),la=new Float32Array(9),fa=new Float32Array(4);function yn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=oa[a];if(r===void 0&&(r=new Float32Array(a),oa[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function vt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Et(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ei(e,n){let t=sa[n];t===void 0&&(t=new Int32Array(n),sa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Sd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2fv(this.addr,n),Et(t,n)}}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(vt(t,n))return;e.uniform3fv(this.addr,n),Et(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4fv(this.addr,n),Et(t,n)}}function Ad(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Et(t,n)}else{if(vt(t,i))return;fa.set(i),e.uniformMatrix2fv(this.addr,!1,fa),Et(t,i)}}function Rd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Et(t,n)}else{if(vt(t,i))return;la.set(i),e.uniformMatrix3fv(this.addr,!1,la),Et(t,i)}}function bd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Et(t,n)}else{if(vt(t,i))return;ca.set(i),e.uniformMatrix4fv(this.addr,!1,ca),Et(t,i)}}function Cd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Ld(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2iv(this.addr,n),Et(t,n)}}function Pd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3iv(this.addr,n),Et(t,n)}}function wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4iv(this.addr,n),Et(t,n)}}function Dd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Id(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2uiv(this.addr,n),Et(t,n)}}function Ud(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3uiv(this.addr,n),Et(t,n)}}function yd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4uiv(this.addr,n),Et(t,n)}}function Nd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Yi.compareFunction=t.isReversedDepthBuffer()?Qi:Ji,r=Yi):r=so,t.setTexture2D(n||r,a)}function Fd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||lo,a)}function Od(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||fo,a)}function Bd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||co,a)}function Gd(e){switch(e){case 5126:return Sd;case 35664:return xd;case 35665:return Md;case 35666:return Td;case 35674:return Ad;case 35675:return Rd;case 35676:return bd;case 5124:case 35670:return Cd;case 35667:case 35671:return Ld;case 35668:case 35672:return Pd;case 35669:case 35673:return wd;case 5125:return Dd;case 36294:return Id;case 36295:return Ud;case 36296:return yd;case 35678:case 36198:case 36298:case 36306:case 35682:return Nd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return Od;case 36289:case 36303:case 36311:case 36292:return Bd}}function Hd(e,n){e.uniform1fv(this.addr,n)}function Vd(e,n){const t=yn(n,this.size,2);e.uniform2fv(this.addr,t)}function kd(e,n){const t=yn(n,this.size,3);e.uniform3fv(this.addr,t)}function Wd(e,n){const t=yn(n,this.size,4);e.uniform4fv(this.addr,t)}function zd(e,n){const t=yn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Xd(e,n){const t=yn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Kd(e,n){const t=yn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Yd(e,n){e.uniform1iv(this.addr,n)}function qd(e,n){e.uniform2iv(this.addr,n)}function $d(e,n){e.uniform3iv(this.addr,n)}function Zd(e,n){e.uniform4iv(this.addr,n)}function jd(e,n){e.uniform1uiv(this.addr,n)}function Qd(e,n){e.uniform2uiv(this.addr,n)}function Jd(e,n){e.uniform3uiv(this.addr,n)}function eu(e,n){e.uniform4uiv(this.addr,n)}function tu(e,n,t){const i=this.cache,a=n.length,r=Ei(t,a);vt(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Yi:o=so;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function nu(e,n,t){const i=this.cache,a=n.length,r=Ei(t,a);vt(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||lo,r[o])}function iu(e,n,t){const i=this.cache,a=n.length,r=Ei(t,a);vt(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||fo,r[o])}function ru(e,n,t){const i=this.cache,a=n.length,r=Ei(t,a);vt(i,r)||(e.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||co,r[o])}function au(e){switch(e){case 5126:return Hd;case 35664:return Vd;case 35665:return kd;case 35666:return Wd;case 35674:return zd;case 35675:return Xd;case 35676:return Kd;case 5124:case 35670:return Yd;case 35667:case 35671:return qd;case 35668:case 35672:return $d;case 35669:case 35673:return Zd;case 5125:return jd;case 36294:return Qd;case 36295:return Jd;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return ru}}class ou{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gd(t.type)}}class su{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=au(t.type)}}class cu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const Oi=/(\w+)(\])?(\[|\.)?/g;function da(e,n){e.seq.push(n),e.map[n.id]=n}function lu(e,n,t){const i=e.name,a=i.length;for(Oi.lastIndex=0;;){const r=Oi.exec(i),o=Oi.lastIndex;let c=r[1];const f=r[2]==="]",u=r[3];if(f&&(c=c|0),u===void 0||u==="["&&o+2===a){da(t,u===void 0?new ou(c,e,n):new su(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new cu(c),da(t,g)),t=g}}}class ui{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),f=n.getUniformLocation(t,c.name);lu(c,f,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],f=i[c.id];f.needsUpdate!==!1&&c.setValue(n,f.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function ua(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const fu=37297;let du=0;function uu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const pa=new je;function pu(e){pt._getMatrix(pa,pt.workingColorSpace,e);const n=`mat3( ${pa.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case ja:return[n,"LinearTransferOETF"];case ct:return[n,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ha(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+uu(e.getShaderSource(n),c)}else return r}function hu(e,n){const t=pu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const mu={[Za]:"Linear",[$a]:"Reinhard",[qa]:"Cineon",[Ya]:"ACESFilmic",[Ka]:"AgX",[Xa]:"Neutral",[za]:"Custom"};function _u(e,n){const t=mu[n];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const si=new Ve;function gu(){pt.getLuminanceCoefficients(si);const e=si.x.toFixed(4),n=si.y.toFixed(4),t=si.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wn).join(`
`)}function Eu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Su(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function Wn(e){return e!==""}function ma(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function _a(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function qi(e){return e.replace(xu,Tu)}const Mu=new Map;function Tu(e,n){let t=ze[n];if(t===void 0){const i=Mu.get(n);if(i!==void 0)t=ze[i],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return qi(t)}const Au=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ga(e){return e.replace(Au,Ru)}function Ru(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function va(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const bu={[li]:"SHADOWMAP_TYPE_PCF",[kn]:"SHADOWMAP_TYPE_VSM"};function Cu(e){return bu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lu={[Yn]:"ENVMAP_TYPE_CUBE",[Un]:"ENVMAP_TYPE_CUBE",[gi]:"ENVMAP_TYPE_CUBE_UV"};function Pu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Lu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const wu={[Un]:"ENVMAP_MODE_REFRACTION"};function Du(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":wu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Iu={[ys]:"ENVMAP_BLENDING_MULTIPLY",[Us]:"ENVMAP_BLENDING_MIX",[Is]:"ENVMAP_BLENDING_ADD"};function Uu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Iu[e.combine]||"ENVMAP_BLENDING_NONE"}function yu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const f=Cu(t),u=Pu(t),m=Du(t),g=Uu(t),p=yu(t),E=vu(t),T=Eu(r),N=a.createProgram();let d,l,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Wn).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Wn).join(`
`),l.length>0&&(l+=`
`)):(d=[va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wn).join(`
`),l=[va(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ft?"#define TONE_MAPPING":"",t.toneMapping!==Ft?ze.tonemapping_pars_fragment:"",t.toneMapping!==Ft?_u("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,hu("linearToOutputTexel",t.outputColorSpace),gu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wn).join(`
`)),o=qi(o),o=ma(o,t),o=_a(o,t),c=qi(c),c=ma(c,t),c=_a(c,t),o=ga(o),c=ga(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",t.glslVersion===Zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const C=M+d+o,A=M+l+c,F=ua(a,a.VERTEX_SHADER,C),P=ua(a,a.FRAGMENT_SHADER,A);a.attachShader(N,F),a.attachShader(N,P),t.index0AttributeName!==void 0?a.bindAttribLocation(N,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(N,0,"position"),a.linkProgram(N);function y(D){if(e.debug.checkShaderErrors){const q=a.getProgramInfoLog(N)||"",Y=a.getShaderInfoLog(F)||"",X=a.getShaderInfoLog(P)||"",j=q.trim(),V=Y.trim(),H=X.trim();let ce=!0,ue=!0;if(a.getProgramParameter(N,a.LINK_STATUS)===!1)if(ce=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,N,F,P);else{const De=ha(a,F,"vertex"),Ue=ha(a,P,"fragment");lt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(N,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+j+`
`+De+`
`+Ue)}else j!==""?at("WebGLProgram: Program Info Log:",j):(V===""||H==="")&&(ue=!1);ue&&(D.diagnostics={runnable:ce,programLog:j,vertexShader:{log:V,prefix:d},fragmentShader:{log:H,prefix:l}})}a.deleteShader(F),a.deleteShader(P),_=new ui(a,N),x=Su(a,N)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let te=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return te===!1&&(te=a.getProgramParameter(N,fu)),te},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(N),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=du++,this.cacheKey=n,this.usedTimes=1,this.program=N,this.vertexShader=F,this.fragmentShader=P,this}let Fu=0;class Ou{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Bu(n),t.set(n,i)),i}}class Bu{constructor(n){this.id=Fu++,this.code=n,this.usedTimes=0}}function Gu(e,n,t,i,a,r){const o=new Ps,c=new Ou,f=new Set,u=[],m=new Map,g=i.logarithmicDepthBuffer;let p=i.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(_){return f.add(_),_===0?"uv":`uv${_}`}function N(_,x,te,D,q){const Y=D.fog,X=q.geometry,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=n.get(_.envMap||j,V),ce=H&&H.mapping===gi?H.image.height:null,ue=E[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&at("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const De=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ue=De!==void 0?De.length:0;let ge=0;X.morphAttributes.position!==void 0&&(ge=1),X.morphAttributes.normal!==void 0&&(ge=2),X.morphAttributes.color!==void 0&&(ge=3);let We,ot,st,$;if(ue){const Qe=Vt[ue];We=Qe.vertexShader,ot=Qe.fragmentShader}else We=_.vertexShader,ot=_.fragmentShader,c.update(_),st=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);const se=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Oe=q.isInstancedMesh===!0,Ie=q.isBatchedMesh===!0,Ne=!!_.map,nt=!!_.matcap,Xe=!!H,Ye=!!_.aoMap,qe=!!_.lightMap,Ge=!!_.bumpMap,rt=!!_.normalMap,b=!!_.displacementMap,ft=!!_.emissiveMap,$e=!!_.metalnessMap,Ze=!!_.roughnessMap,Te=_.anisotropy>0,v=_.clearcoat>0,s=_.dispersion>0,w=_.iridescence>0,Z=_.sheen>0,J=_.transmission>0,z=Te&&!!_.anisotropyMap,Ee=v&&!!_.clearcoatMap,re=v&&!!_.clearcoatNormalMap,Pe=v&&!!_.clearcoatRoughnessMap,ye=w&&!!_.iridescenceMap,ne=w&&!!_.iridescenceThicknessMap,oe=Z&&!!_.sheenColorMap,xe=Z&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,de=!!_.specularColorMap,Se=!!_.specularIntensityMap,L=J&&!!_.transmissionMap,le=J&&!!_.thicknessMap,ae=!!_.gradientMap,ve=!!_.alphaMap,ie=_.alphaTest>0,K=!!_.alphaHash,Re=!!_.extensions;let Be=Ft;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Be=e.toneMapping);const it={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:ot,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&q._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&q.instanceColor!==null,instancingMorph:Oe&&q.morphTexture!==null,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:It,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:nt,envMap:Xe,envMapMode:Xe&&H.mapping,envMapCubeUVHeight:ce,aoMap:Ye,lightMap:qe,bumpMap:Ge,normalMap:rt,displacementMap:b,emissiveMap:ft,normalMapObjectSpace:rt&&_.normalMapType===Rs,normalMapTangentSpace:rt&&_.normalMapType===As,metalnessMap:$e,roughnessMap:Ze,anisotropy:Te,anisotropyMap:z,clearcoat:v,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:Pe,dispersion:s,iridescence:w,iridescenceMap:ye,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:oe,sheenRoughnessMap:xe,specularMap:Ae,specularColorMap:de,specularIntensityMap:Se,transmission:J,transmissionMap:L,thicknessMap:le,gradientMap:ae,opaque:_.transparent===!1&&_.blending===fi&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:ie,alphaHash:K,combine:_.combine,mapUv:Ne&&T(_.map.channel),aoMapUv:Ye&&T(_.aoMap.channel),lightMapUv:qe&&T(_.lightMap.channel),bumpMapUv:Ge&&T(_.bumpMap.channel),normalMapUv:rt&&T(_.normalMap.channel),displacementMapUv:b&&T(_.displacementMap.channel),emissiveMapUv:ft&&T(_.emissiveMap.channel),metalnessMapUv:$e&&T(_.metalnessMap.channel),roughnessMapUv:Ze&&T(_.roughnessMap.channel),anisotropyMapUv:z&&T(_.anisotropyMap.channel),clearcoatMapUv:Ee&&T(_.clearcoatMap.channel),clearcoatNormalMapUv:re&&T(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&T(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&T(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&T(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&T(_.sheenRoughnessMap.channel),specularMapUv:Ae&&T(_.specularMap.channel),specularColorMapUv:de&&T(_.specularColorMap.channel),specularIntensityMapUv:Se&&T(_.specularIntensityMap.channel),transmissionMapUv:L&&T(_.transmissionMap.channel),thicknessMapUv:le&&T(_.thicknessMap.channel),alphaMapUv:ve&&T(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(rt||Te),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!X.attributes.uv&&(Ne||ve),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||X.attributes.normal===void 0&&rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:fe,skinning:q.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&te.length>0,shadowMapType:e.shadowMap.type,toneMapping:Be,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===Dt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&_.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=f.has(1),it.vertexUv2s=f.has(2),it.vertexUv3s=f.has(3),f.clear(),it}function d(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const te in _.defines)x.push(te),x.push(_.defines[te]);return _.isRawShaderMaterial===!1&&(l(x,_),M(x,_),x.push(e.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function l(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function C(_){const x=E[_.type];let te;if(x){const D=Vt[x];te=Ts.clone(D.uniforms)}else te=_.uniforms;return te}function A(_,x){let te=m.get(x);return te!==void 0?++te.usedTimes:(te=new Nu(e,x,_,a),u.push(te),m.set(x,te)),te}function F(_){if(--_.usedTimes===0){const x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),m.delete(_.cacheKey),_.destroy()}}function P(_){c.remove(_)}function y(){c.dispose()}return{getParameters:N,getProgramCacheKey:d,getUniforms:C,acquireProgram:A,releaseProgram:F,releaseShaderCache:P,programs:u,dispose:y}}function Hu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,f){e.get(o)[c]=f}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Vu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ea(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Sa(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p){let E=0;return p.isInstancedMesh&&(E+=2),p.isSkinnedMesh&&(E+=1),E}function c(p,E,T,N,d,l){let M=e[n];return M===void 0?(M={id:p.id,object:p,geometry:E,material:T,materialVariant:o(p),groupOrder:N,renderOrder:p.renderOrder,z:d,group:l},e[n]=M):(M.id=p.id,M.object=p,M.geometry=E,M.material=T,M.materialVariant=o(p),M.groupOrder=N,M.renderOrder=p.renderOrder,M.z=d,M.group=l),n++,M}function f(p,E,T,N,d,l){const M=c(p,E,T,N,d,l);T.transmission>0?i.push(M):T.transparent===!0?a.push(M):t.push(M)}function u(p,E,T,N,d,l){const M=c(p,E,T,N,d,l);T.transmission>0?i.unshift(M):T.transparent===!0?a.unshift(M):t.unshift(M)}function m(p,E){t.length>1&&t.sort(p||Vu),i.length>1&&i.sort(E||Ea),a.length>1&&a.sort(E||Ea)}function g(){for(let p=n,E=e.length;p<E;p++){const T=e[p];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:f,unshift:u,finish:g,sort:m}}function ku(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Sa,e.set(i,[o])):a>=r.length?(o=new Sa,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Wu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ve,color:new Je};break;case"SpotLight":t={position:new Ve,direction:new Ve,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ve,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ve,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new Ve,halfWidth:new Ve,halfHeight:new Ve};break}return e[n.id]=t,t}}}function zu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Xu=0;function Ku(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Yu(e){const n=new Wu,t=zu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Ve);const a=new Ve,r=new Xt,o=new Xt;function c(u){let m=0,g=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let E=0,T=0,N=0,d=0,l=0,M=0,C=0,A=0,F=0,P=0,y=0;u.sort(Ku);for(let x=0,te=u.length;x<te;x++){const D=u[x],q=D.color,Y=D.intensity,X=D.distance;let j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Kn?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)m+=q.r*Y,g+=q.g*Y,p+=q.b*Y;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],Y);y++}else if(D.isDirectionalLight){const V=n.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const H=D.shadow,ce=t.get(D);ce.shadowIntensity=H.intensity,ce.shadowBias=H.bias,ce.shadowNormalBias=H.normalBias,ce.shadowRadius=H.radius,ce.shadowMapSize=H.mapSize,i.directionalShadow[E]=ce,i.directionalShadowMap[E]=j,i.directionalShadowMatrix[E]=D.shadow.matrix,M++}i.directional[E]=V,E++}else if(D.isSpotLight){const V=n.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(q).multiplyScalar(Y),V.distance=X,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[N]=V;const H=D.shadow;if(D.map&&(i.spotLightMap[F]=D.map,F++,H.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[N]=H.matrix,D.castShadow){const ce=t.get(D);ce.shadowIntensity=H.intensity,ce.shadowBias=H.bias,ce.shadowNormalBias=H.normalBias,ce.shadowRadius=H.radius,ce.shadowMapSize=H.mapSize,i.spotShadow[N]=ce,i.spotShadowMap[N]=j,A++}N++}else if(D.isRectAreaLight){const V=n.get(D);V.color.copy(q).multiplyScalar(Y),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[d]=V,d++}else if(D.isPointLight){const V=n.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const H=D.shadow,ce=t.get(D);ce.shadowIntensity=H.intensity,ce.shadowBias=H.bias,ce.shadowNormalBias=H.normalBias,ce.shadowRadius=H.radius,ce.shadowMapSize=H.mapSize,ce.shadowCameraNear=H.camera.near,ce.shadowCameraFar=H.camera.far,i.pointShadow[T]=ce,i.pointShadowMap[T]=j,i.pointShadowMatrix[T]=D.shadow.matrix,C++}i.point[T]=V,T++}else if(D.isHemisphereLight){const V=n.get(D);V.skyColor.copy(D.color).multiplyScalar(Y),V.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[l]=V,l++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=p;const _=i.hash;(_.directionalLength!==E||_.pointLength!==T||_.spotLength!==N||_.rectAreaLength!==d||_.hemiLength!==l||_.numDirectionalShadows!==M||_.numPointShadows!==C||_.numSpotShadows!==A||_.numSpotMaps!==F||_.numLightProbes!==y)&&(i.directional.length=E,i.spot.length=N,i.rectArea.length=d,i.point.length=T,i.hemi.length=l,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+F-P,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=y,_.directionalLength=E,_.pointLength=T,_.spotLength=N,_.rectAreaLength=d,_.hemiLength=l,_.numDirectionalShadows=M,_.numPointShadows=C,_.numSpotShadows=A,_.numSpotMaps=F,_.numLightProbes=y,i.version=Xu++)}function f(u,m){let g=0,p=0,E=0,T=0,N=0;const d=m.matrixWorldInverse;for(let l=0,M=u.length;l<M;l++){const C=u[l];if(C.isDirectionalLight){const A=i.directional[g];A.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(d),g++}else if(C.isSpotLight){const A=i.spot[E];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(d),E++}else if(C.isRectAreaLight){const A=i.rectArea[T];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(C.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(C.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(d),p++}else if(C.isHemisphereLight){const A=i.hemi[N];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(d),N++}}}return{setup:c,setupView:f,state:i}}function xa(e){const n=new Yu(e),t=[],i=[];function a(m){u.camera=m,t.length=0,i.length=0}function r(m){t.push(m)}function o(m){i.push(m)}function c(){n.setup(t)}function f(m){n.setupView(t,m)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o}}function qu(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new xa(e),n.set(a,[c])):r>=o.length?(c=new xa(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const $u=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zu=`uniform sampler2D shadow_pass;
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
}`,ju=[new Ve(1,0,0),new Ve(-1,0,0),new Ve(0,1,0),new Ve(0,-1,0),new Ve(0,0,1),new Ve(0,0,-1)],Qu=[new Ve(0,-1,0),new Ve(0,-1,0),new Ve(0,0,1),new Ve(0,0,-1),new Ve(0,-1,0),new Ve(0,-1,0)],Ma=new Xt,Gn=new Ve,Bi=new Ve;function Ju(e,n,t){let i=new wa;const a=new Rt,r=new Rt,o=new Pt,c=new ns,f=new is,u={},m=t.maxTextureSize,g={[Dn]:Dt,[Dt]:Dn,[Wt]:Wt},p=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:$u,fragmentShader:Zu}),E=p.clone();E.defines.HORIZONTAL_PASS=1;const T=new qn;T.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Ot(T,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=li;let l=this.type;this.render=function(P,y,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;this.type===rs&&(at("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=li);const x=e.getRenderTarget(),te=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),q=e.state;q.setBlending(jt),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const Y=l!==this.type;Y&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(j=>j.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,j=P.length;X<j;X++){const V=P[X],H=V.shadow;if(H===void 0){at("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const ce=H.getFrameExtents();a.multiply(ce),r.copy(H.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/ce.x),a.x=r.x*ce.x,H.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/ce.y),a.y=r.y*ce.y,H.mapSize.y=r.y));const ue=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ue,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===kn){if(V.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(a.x,a.y,{format:Kn,type:ln,minFilter:At,magFilter:At,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new pi(a.x,a.y,sn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=In,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt}else V.isPointLight?(H.map=new oo(a.x),H.map.depthTexture=new as(a.x,gn)):(H.map=new zt(a.x,a.y),H.map.depthTexture=new pi(a.x,a.y,gn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=In,this.type===li?(H.map.depthTexture.compareFunction=ue?Qi:Ji,H.map.depthTexture.minFilter=At,H.map.depthTexture.magFilter=At):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt);H.camera.updateProjectionMatrix()}const De=H.map.isWebGLCubeRenderTarget?6:1;for(let Ue=0;Ue<De;Ue++){if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Ue),e.clear();else{Ue===0&&(e.setRenderTarget(H.map),e.clear());const ge=H.getViewport(Ue);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),q.viewport(o)}if(V.isPointLight){const ge=H.camera,We=H.matrix,ot=V.distance||ge.far;ot!==ge.far&&(ge.far=ot,ge.updateProjectionMatrix()),Gn.setFromMatrixPosition(V.matrixWorld),ge.position.copy(Gn),Bi.copy(ge.position),Bi.add(ju[Ue]),ge.up.copy(Qu[Ue]),ge.lookAt(Bi),ge.updateMatrixWorld(),We.makeTranslation(-Gn.x,-Gn.y,-Gn.z),Ma.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ma,ge.coordinateSystem,ge.reversedDepth)}else H.updateMatrices(V);i=H.getFrustum(),A(y,_,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===kn&&M(H,_),H.needsUpdate=!1}l=this.type,d.needsUpdate=!1,e.setRenderTarget(x,te,D)};function M(P,y){const _=n.update(N);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new zt(a.x,a.y,{format:Kn,type:ln})),p.uniforms.shadow_pass.value=P.map.depthTexture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(y,null,_,p,N,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value=P.mapSize,E.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(y,null,_,E,N,null)}function C(P,y,_,x){let te=null;const D=_.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)te=D;else if(te=_.isPointLight===!0?f:c,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const q=te.uuid,Y=y.uuid;let X=u[q];X===void 0&&(X={},u[q]=X);let j=X[Y];j===void 0&&(j=te.clone(),X[Y]=j,y.addEventListener("dispose",F)),te=j}if(te.visible=y.visible,te.wireframe=y.wireframe,x===kn?te.side=y.shadowSide!==null?y.shadowSide:y.side:te.side=y.shadowSide!==null?y.shadowSide:g[y.side],te.alphaMap=y.alphaMap,te.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,te.map=y.map,te.clipShadows=y.clipShadows,te.clippingPlanes=y.clippingPlanes,te.clipIntersection=y.clipIntersection,te.displacementMap=y.displacementMap,te.displacementScale=y.displacementScale,te.displacementBias=y.displacementBias,te.wireframeLinewidth=y.wireframeLinewidth,te.linewidth=y.linewidth,_.isPointLight===!0&&te.isMeshDistanceMaterial===!0){const q=e.properties.get(te);q.light=_}return te}function A(P,y,_,x,te){if(P.visible===!1)return;if(P.layers.test(y.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&te===kn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,P.matrixWorld);const Y=n.update(P),X=P.material;if(Array.isArray(X)){const j=Y.groups;for(let V=0,H=j.length;V<H;V++){const ce=j[V],ue=X[ce.materialIndex];if(ue&&ue.visible){const De=C(P,ue,x,te);P.onBeforeShadow(e,P,y,_,Y,De,ce),e.renderBufferDirect(_,null,Y,De,P,ce),P.onAfterShadow(e,P,y,_,Y,De,ce)}}}else if(X.visible){const j=C(P,X,x,te);P.onBeforeShadow(e,P,y,_,Y,j,null),e.renderBufferDirect(_,null,Y,j,P,null),P.onAfterShadow(e,P,y,_,Y,j,null)}}const q=P.children;for(let Y=0,X=q.length;Y<X;Y++)A(q[Y],y,_,x,te)}function F(P){P.target.removeEventListener("dispose",F);for(const _ in u){const x=u[_],te=P.target.uuid;te in x&&(x[te].dispose(),delete x[te])}}}function ep(e,n){function t(){let L=!1;const le=new Pt;let ae=null;const ve=new Pt(0,0,0,0);return{setMask:function(ie){ae!==ie&&!L&&(e.colorMask(ie,ie,ie,ie),ae=ie)},setLocked:function(ie){L=ie},setClear:function(ie,K,Re,Be,it){it===!0&&(ie*=Be,K*=Be,Re*=Be),le.set(ie,K,Re,Be),ve.equals(le)===!1&&(e.clearColor(ie,K,Re,Be),ve.copy(le))},reset:function(){L=!1,ae=null,ve.set(-1,0,0,0)}}}function i(){let L=!1,le=!1,ae=null,ve=null,ie=null;return{setReversed:function(K){if(le!==K){const Re=n.get("EXT_clip_control");K?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),le=K;const Be=ie;ie=null,this.setClear(Be)}},getReversed:function(){return le},setTest:function(K){K?se(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(K){ae!==K&&!L&&(e.depthMask(K),ae=K)},setFunc:function(K){if(le&&(K=Ns[K]),ve!==K){switch(K){case Es:e.depthFunc(e.NEVER);break;case vs:e.depthFunc(e.ALWAYS);break;case gs:e.depthFunc(e.LESS);break;case ur:e.depthFunc(e.LEQUAL);break;case _s:e.depthFunc(e.EQUAL);break;case ms:e.depthFunc(e.GEQUAL);break;case hs:e.depthFunc(e.GREATER);break;case ps:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ve=K}},setLocked:function(K){L=K},setClear:function(K){ie!==K&&(ie=K,le&&(K=1-K),e.clearDepth(K))},reset:function(){L=!1,ae=null,ve=null,ie=null,le=!1}}}function a(){let L=!1,le=null,ae=null,ve=null,ie=null,K=null,Re=null,Be=null,it=null;return{setTest:function(Qe){L||(Qe?se(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Qe){le!==Qe&&!L&&(e.stencilMask(Qe),le=Qe)},setFunc:function(Qe,mt,Ut){(ae!==Qe||ve!==mt||ie!==Ut)&&(e.stencilFunc(Qe,mt,Ut),ae=Qe,ve=mt,ie=Ut)},setOp:function(Qe,mt,Ut){(K!==Qe||Re!==mt||Be!==Ut)&&(e.stencilOp(Qe,mt,Ut),K=Qe,Re=mt,Be=Ut)},setLocked:function(Qe){L=Qe},setClear:function(Qe){it!==Qe&&(e.clearStencil(Qe),it=Qe)},reset:function(){L=!1,le=null,ae=null,ve=null,ie=null,K=null,Re=null,Be=null,it=null}}}const r=new t,o=new i,c=new a,f=new WeakMap,u=new WeakMap;let m={},g={},p=new WeakMap,E=[],T=null,N=!1,d=null,l=null,M=null,C=null,A=null,F=null,P=null,y=new Je(0,0,0),_=0,x=!1,te=null,D=null,q=null,Y=null,X=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,H=0;const ce=e.getParameter(e.VERSION);ce.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ce)[1]),V=H>=1):ce.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),V=H>=2);let ue=null,De={};const Ue=e.getParameter(e.SCISSOR_BOX),ge=e.getParameter(e.VIEWPORT),We=new Pt().fromArray(Ue),ot=new Pt().fromArray(ge);function st(L,le,ae,ve){const ie=new Uint8Array(4),K=e.createTexture();e.bindTexture(L,K),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<ae;Re++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(le,0,e.RGBA,1,1,ve,0,e.RGBA,e.UNSIGNED_BYTE,ie):e.texImage2D(le+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ie);return K}const $={};$[e.TEXTURE_2D]=st(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=st(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=st(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=st(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),se(e.DEPTH_TEST),o.setFunc(ur),Ge(!1),rt(Xr),se(e.CULL_FACE),Ye(jt);function se(L){m[L]!==!0&&(e.enable(L),m[L]=!0)}function fe(L){m[L]!==!1&&(e.disable(L),m[L]=!1)}function Oe(L,le){return g[L]!==le?(e.bindFramebuffer(L,le),g[L]=le,L===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=le),L===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(L,le){let ae=E,ve=!1;if(L){ae=p.get(le),ae===void 0&&(ae=[],p.set(le,ae));const ie=L.textures;if(ae.length!==ie.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let K=0,Re=ie.length;K<Re;K++)ae[K]=e.COLOR_ATTACHMENT0+K;ae.length=ie.length,ve=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,ve=!0);ve&&e.drawBuffers(ae)}function Ne(L){return T!==L?(e.useProgram(L),T=L,!0):!1}const nt={[On]:e.FUNC_ADD,[Uo]:e.FUNC_SUBTRACT,[Io]:e.FUNC_REVERSE_SUBTRACT};nt[Fs]=e.MIN,nt[Os]=e.MAX;const Xe={[qo]:e.ZERO,[Yo]:e.ONE,[Ko]:e.SRC_COLOR,[Xo]:e.SRC_ALPHA,[zo]:e.SRC_ALPHA_SATURATE,[Wo]:e.DST_COLOR,[ko]:e.DST_ALPHA,[Vo]:e.ONE_MINUS_SRC_COLOR,[Ho]:e.ONE_MINUS_SRC_ALPHA,[Go]:e.ONE_MINUS_DST_COLOR,[Bo]:e.ONE_MINUS_DST_ALPHA,[Oo]:e.CONSTANT_COLOR,[Fo]:e.ONE_MINUS_CONSTANT_COLOR,[No]:e.CONSTANT_ALPHA,[yo]:e.ONE_MINUS_CONSTANT_ALPHA};function Ye(L,le,ae,ve,ie,K,Re,Be,it,Qe){if(L===jt){N===!0&&(fe(e.BLEND),N=!1);return}if(N===!1&&(se(e.BLEND),N=!0),L!==Ms){if(L!==d||Qe!==x){if((l!==On||A!==On)&&(e.blendEquation(e.FUNC_ADD),l=On,A=On),Qe)switch(L){case fi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qr:e.blendFunc(e.ONE,e.ONE);break;case Yr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Kr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case fi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Yr:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kr:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}M=null,C=null,F=null,P=null,y.set(0,0,0),_=0,d=L,x=Qe}return}ie=ie||le,K=K||ae,Re=Re||ve,(le!==l||ie!==A)&&(e.blendEquationSeparate(nt[le],nt[ie]),l=le,A=ie),(ae!==M||ve!==C||K!==F||Re!==P)&&(e.blendFuncSeparate(Xe[ae],Xe[ve],Xe[K],Xe[Re]),M=ae,C=ve,F=K,P=Re),(Be.equals(y)===!1||it!==_)&&(e.blendColor(Be.r,Be.g,Be.b,it),y.copy(Be),_=it),d=L,x=!1}function qe(L,le){L.side===Wt?fe(e.CULL_FACE):se(e.CULL_FACE);let ae=L.side===Dt;le&&(ae=!ae),Ge(ae),L.blending===fi&&L.transparent===!1?Ye(jt):Ye(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const ve=L.stencilWrite;c.setTest(ve),ve&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(L){te!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),te=L)}function rt(L){L!==Ss?(se(e.CULL_FACE),L!==D&&(L===Xr?e.cullFace(e.BACK):L===xs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),D=L}function b(L){L!==q&&(V&&e.lineWidth(L),q=L)}function ft(L,le,ae){L?(se(e.POLYGON_OFFSET_FILL),(Y!==le||X!==ae)&&(Y=le,X=ae,o.getReversed()&&(le=-le),e.polygonOffset(le,ae))):fe(e.POLYGON_OFFSET_FILL)}function $e(L){L?se(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Ze(L){L===void 0&&(L=e.TEXTURE0+j-1),ue!==L&&(e.activeTexture(L),ue=L)}function Te(L,le,ae){ae===void 0&&(ue===null?ae=e.TEXTURE0+j-1:ae=ue);let ve=De[ae];ve===void 0&&(ve={type:void 0,texture:void 0},De[ae]=ve),(ve.type!==L||ve.texture!==le)&&(ue!==ae&&(e.activeTexture(ae),ue=ae),e.bindTexture(L,le||$[L]),ve.type=L,ve.texture=le)}function v(){const L=De[ue];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function w(){try{e.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function Z(){try{e.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function J(){try{e.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function re(){try{e.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Pe(){try{e.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function ye(){try{e.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function ne(){try{e.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function oe(L){We.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),We.copy(L))}function xe(L){ot.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function Ae(L,le){let ae=u.get(le);ae===void 0&&(ae=new WeakMap,u.set(le,ae));let ve=ae.get(L);ve===void 0&&(ve=e.getUniformBlockIndex(le,L.name),ae.set(L,ve))}function de(L,le){const ve=u.get(le).get(L);f.get(le)!==ve&&(e.uniformBlockBinding(le,ve,L.__bindingPointIndex),f.set(le,ve))}function Se(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},ue=null,De={},g={},p=new WeakMap,E=[],T=null,N=!1,d=null,l=null,M=null,C=null,A=null,F=null,P=null,y=new Je(0,0,0),_=0,x=!1,te=null,D=null,q=null,Y=null,X=null,We.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:se,disable:fe,bindFramebuffer:Oe,drawBuffers:Ie,useProgram:Ne,setBlending:Ye,setMaterial:qe,setFlipSided:Ge,setCullFace:rt,setLineWidth:b,setPolygonOffset:ft,setScissorTest:$e,activeTexture:Ze,bindTexture:Te,unbindTexture:v,compressedTexImage2D:s,compressedTexImage3D:w,texImage2D:ye,texImage3D:ne,updateUBOMapping:Ae,uniformBlockBinding:de,texStorage2D:re,texStorage3D:Pe,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:z,compressedTexSubImage3D:Ee,scissor:oe,viewport:xe,reset:Se}}function tp(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Rt,m=new WeakMap;let g;const p=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(v,s){return E?new OffscreenCanvas(v,s):Ds("canvas")}function N(v,s,w){let Z=1;const J=Te(v);if((J.width>w||J.height>w)&&(Z=w/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const z=Math.floor(Z*J.width),Ee=Math.floor(Z*J.height);g===void 0&&(g=T(z,Ee));const re=s?T(z,Ee):g;return re.width=z,re.height=Ee,re.getContext("2d").drawImage(v,0,0,z,Ee),at("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+z+"x"+Ee+")."),re}else return"data"in v&&at("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),v;return v}function d(v){return v.generateMipmaps}function l(v){e.generateMipmap(v)}function M(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(v,s,w,Z,J=!1){if(v!==null){if(e[v]!==void 0)return e[v];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let z=s;if(s===e.RED&&(w===e.FLOAT&&(z=e.R32F),w===e.HALF_FLOAT&&(z=e.R16F),w===e.UNSIGNED_BYTE&&(z=e.R8)),s===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(z=e.R8UI),w===e.UNSIGNED_SHORT&&(z=e.R16UI),w===e.UNSIGNED_INT&&(z=e.R32UI),w===e.BYTE&&(z=e.R8I),w===e.SHORT&&(z=e.R16I),w===e.INT&&(z=e.R32I)),s===e.RG&&(w===e.FLOAT&&(z=e.RG32F),w===e.HALF_FLOAT&&(z=e.RG16F),w===e.UNSIGNED_BYTE&&(z=e.RG8)),s===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(z=e.RG8UI),w===e.UNSIGNED_SHORT&&(z=e.RG16UI),w===e.UNSIGNED_INT&&(z=e.RG32UI),w===e.BYTE&&(z=e.RG8I),w===e.SHORT&&(z=e.RG16I),w===e.INT&&(z=e.RG32I)),s===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(z=e.RGB8UI),w===e.UNSIGNED_SHORT&&(z=e.RGB16UI),w===e.UNSIGNED_INT&&(z=e.RGB32UI),w===e.BYTE&&(z=e.RGB8I),w===e.SHORT&&(z=e.RGB16I),w===e.INT&&(z=e.RGB32I)),s===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),w===e.UNSIGNED_INT&&(z=e.RGBA32UI),w===e.BYTE&&(z=e.RGBA8I),w===e.SHORT&&(z=e.RGBA16I),w===e.INT&&(z=e.RGBA32I)),s===e.RGB&&(w===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),w===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),s===e.RGBA){const Ee=J?ja:pt.getTransfer(Z);w===e.FLOAT&&(z=e.RGBA32F),w===e.HALF_FLOAT&&(z=e.RGBA16F),w===e.UNSIGNED_BYTE&&(z=Ee===ct?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),z}function A(v,s){let w;return v?s===null||s===gn||s===Xn?w=e.DEPTH24_STENCIL8:s===sn?w=e.DEPTH32F_STENCIL8:s===_i&&(w=e.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===gn||s===Xn?w=e.DEPTH_COMPONENT24:s===sn?w=e.DEPTH_COMPONENT32F:s===_i&&(w=e.DEPTH_COMPONENT16),w}function F(v,s){return d(v)===!0||v.isFramebufferTexture&&v.minFilter!==Zt&&v.minFilter!==At?Math.log2(Math.max(s.width,s.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?s.mipmaps.length:1}function P(v){const s=v.target;s.removeEventListener("dispose",P),_(s),s.isVideoTexture&&m.delete(s)}function y(v){const s=v.target;s.removeEventListener("dispose",y),te(s)}function _(v){const s=i.get(v);if(s.__webglInit===void 0)return;const w=v.source,Z=p.get(w);if(Z){const J=Z[s.__cacheKey];J.usedTimes--,J.usedTimes===0&&x(v),Object.keys(Z).length===0&&p.delete(w)}i.remove(v)}function x(v){const s=i.get(v);e.deleteTexture(s.__webglTexture);const w=v.source,Z=p.get(w);delete Z[s.__cacheKey],o.memory.textures--}function te(v){const s=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(s.__webglFramebuffer[Z]))for(let J=0;J<s.__webglFramebuffer[Z].length;J++)e.deleteFramebuffer(s.__webglFramebuffer[Z][J]);else e.deleteFramebuffer(s.__webglFramebuffer[Z]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[Z])}else{if(Array.isArray(s.__webglFramebuffer))for(let Z=0;Z<s.__webglFramebuffer.length;Z++)e.deleteFramebuffer(s.__webglFramebuffer[Z]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let Z=0;Z<s.__webglColorRenderbuffer.length;Z++)s.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[Z]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const w=v.textures;for(let Z=0,J=w.length;Z<J;Z++){const z=i.get(w[Z]);z.__webglTexture&&(e.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(w[Z])}i.remove(v)}let D=0;function q(){D=0}function Y(){const v=D;return v>=a.maxTextures&&at("WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+a.maxTextures),D+=1,v}function X(v){const s=[];return s.push(v.wrapS),s.push(v.wrapT),s.push(v.wrapR||0),s.push(v.magFilter),s.push(v.minFilter),s.push(v.anisotropy),s.push(v.internalFormat),s.push(v.format),s.push(v.type),s.push(v.generateMipmaps),s.push(v.premultiplyAlpha),s.push(v.flipY),s.push(v.unpackAlignment),s.push(v.colorSpace),s.join()}function j(v,s){const w=i.get(v);if(v.isVideoTexture&&$e(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&w.__version!==v.version){const Z=v.image;if(Z===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{$(w,v,s);return}}else v.isExternalTexture&&(w.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+s)}function V(v,s){const w=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){$(w,v,s);return}else v.isExternalTexture&&(w.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+s)}function H(v,s){const w=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){$(w,v,s);return}t.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+s)}function ce(v,s){const w=i.get(v);if(v.isCubeDepthTexture!==!0&&v.version>0&&w.__version!==v.version){se(w,v,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+s)}const ue={[mi]:e.REPEAT,[hi]:e.CLAMP_TO_EDGE,[Ia]:e.MIRRORED_REPEAT},De={[Zt]:e.NEAREST,[Ua]:e.NEAREST_MIPMAP_NEAREST,[Vn]:e.NEAREST_MIPMAP_LINEAR,[At]:e.LINEAR,[ci]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},Ue={[es]:e.NEVER,[Jo]:e.ALWAYS,[Qo]:e.LESS,[Ji]:e.LEQUAL,[jo]:e.EQUAL,[Qi]:e.GEQUAL,[Zo]:e.GREATER,[$o]:e.NOTEQUAL};function ge(v,s){if(s.type===sn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===At||s.magFilter===ci||s.magFilter===Vn||s.magFilter===on||s.minFilter===At||s.minFilter===ci||s.minFilter===Vn||s.minFilter===on)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(v,e.TEXTURE_WRAP_S,ue[s.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,ue[s.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,ue[s.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,De[s.magFilter]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,De[s.minFilter]),s.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,Ue[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Zt||s.minFilter!==Vn&&s.minFilter!==on||s.type===sn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const w=n.get("EXT_texture_filter_anisotropic");e.texParameterf(v,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function We(v,s){let w=!1;v.__webglInit===void 0&&(v.__webglInit=!0,s.addEventListener("dispose",P));const Z=s.source;let J=p.get(Z);J===void 0&&(J={},p.set(Z,J));const z=X(s);if(z!==v.__cacheKey){J[z]===void 0&&(J[z]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,w=!0),J[z].usedTimes++;const Ee=J[v.__cacheKey];Ee!==void 0&&(J[v.__cacheKey].usedTimes--,Ee.usedTimes===0&&x(s)),v.__cacheKey=z,v.__webglTexture=J[z].texture}return w}function ot(v,s,w){return Math.floor(Math.floor(v/w)/s)}function st(v,s,w,Z){const z=v.updateRanges;if(z.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,w,Z,s.data);else{z.sort((ne,oe)=>ne.start-oe.start);let Ee=0;for(let ne=1;ne<z.length;ne++){const oe=z[Ee],xe=z[ne],Ae=oe.start+oe.count,de=ot(xe.start,s.width,4),Se=ot(oe.start,s.width,4);xe.start<=Ae+1&&de===Se&&ot(xe.start+xe.count-1,s.width,4)===de?oe.count=Math.max(oe.count,xe.start+xe.count-oe.start):(++Ee,z[Ee]=xe)}z.length=Ee+1;const re=e.getParameter(e.UNPACK_ROW_LENGTH),Pe=e.getParameter(e.UNPACK_SKIP_PIXELS),ye=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ne=0,oe=z.length;ne<oe;ne++){const xe=z[ne],Ae=Math.floor(xe.start/4),de=Math.ceil(xe.count/4),Se=Ae%s.width,L=Math.floor(Ae/s.width),le=de,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),t.texSubImage2D(e.TEXTURE_2D,0,Se,L,le,ae,w,Z,s.data)}v.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,re),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),e.pixelStorei(e.UNPACK_SKIP_ROWS,ye)}}function $(v,s,w){let Z=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(Z=e.TEXTURE_3D);const J=We(v,s),z=s.source;t.bindTexture(Z,v.__webglTexture,e.TEXTURE0+w);const Ee=i.get(z);if(z.version!==Ee.__version||J===!0){t.activeTexture(e.TEXTURE0+w);const re=pt.getPrimaries(pt.workingColorSpace),Pe=s.colorSpace===bn?null:pt.getPrimaries(s.colorSpace),ye=s.colorSpace===bn||re===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ne=N(s.image,!1,a.maxTextureSize);ne=Ze(s,ne);const oe=r.convert(s.format,s.colorSpace),xe=r.convert(s.type);let Ae=C(s.internalFormat,oe,xe,s.colorSpace,s.isVideoTexture);ge(Z,s);let de;const Se=s.mipmaps,L=s.isVideoTexture!==!0,le=Ee.__version===void 0||J===!0,ae=z.dataReady,ve=F(s,ne);if(s.isDepthTexture)Ae=A(s.format===Cn,s.type),le&&(L?t.texStorage2D(e.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,Ae,ne.width,ne.height,0,oe,xe,null));else if(s.isDataTexture)if(Se.length>0){L&&le&&t.texStorage2D(e.TEXTURE_2D,ve,Ae,Se[0].width,Se[0].height);for(let ie=0,K=Se.length;ie<K;ie++)de=Se[ie],L?ae&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,de.width,de.height,oe,xe,de.data):t.texImage2D(e.TEXTURE_2D,ie,Ae,de.width,de.height,0,oe,xe,de.data);s.generateMipmaps=!1}else L?(le&&t.texStorage2D(e.TEXTURE_2D,ve,Ae,ne.width,ne.height),ae&&st(s,ne,oe,xe)):t.texImage2D(e.TEXTURE_2D,0,Ae,ne.width,ne.height,0,oe,xe,ne.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){L&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Ae,Se[0].width,Se[0].height,ne.depth);for(let ie=0,K=Se.length;ie<K;ie++)if(de=Se[ie],s.format!==$t)if(oe!==null)if(L){if(ae)if(s.layerUpdates.size>0){const Re=$r(de.width,de.height,s.format,s.type);for(const Be of s.layerUpdates){const it=de.data.subarray(Be*Re/de.data.BYTES_PER_ELEMENT,(Be+1)*Re/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,Be,de.width,de.height,1,oe,it)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ne.depth,oe,de.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Ae,de.width,de.height,ne.depth,0,de.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ne.depth,oe,xe,de.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,Ae,de.width,de.height,ne.depth,0,oe,xe,de.data)}else{L&&le&&t.texStorage2D(e.TEXTURE_2D,ve,Ae,Se[0].width,Se[0].height);for(let ie=0,K=Se.length;ie<K;ie++)de=Se[ie],s.format!==$t?oe!==null?L?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,de.width,de.height,oe,de.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,Ae,de.width,de.height,0,de.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,de.width,de.height,oe,xe,de.data):t.texImage2D(e.TEXTURE_2D,ie,Ae,de.width,de.height,0,oe,xe,de.data)}else if(s.isDataArrayTexture)if(L){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Ae,ne.width,ne.height,ne.depth),ae)if(s.layerUpdates.size>0){const ie=$r(ne.width,ne.height,s.format,s.type);for(const K of s.layerUpdates){const Re=ne.data.subarray(K*ie/ne.data.BYTES_PER_ELEMENT,(K+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,oe,xe,Re)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,oe,xe,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,oe,xe,ne.data);else if(s.isData3DTexture)L?(le&&t.texStorage3D(e.TEXTURE_3D,ve,Ae,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,oe,xe,ne.data)):t.texImage3D(e.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,oe,xe,ne.data);else if(s.isFramebufferTexture){if(le)if(L)t.texStorage2D(e.TEXTURE_2D,ve,Ae,ne.width,ne.height);else{let ie=ne.width,K=ne.height;for(let Re=0;Re<ve;Re++)t.texImage2D(e.TEXTURE_2D,Re,Ae,ie,K,0,oe,xe,null),ie>>=1,K>>=1}}else if(Se.length>0){if(L&&le){const ie=Te(Se[0]);t.texStorage2D(e.TEXTURE_2D,ve,Ae,ie.width,ie.height)}for(let ie=0,K=Se.length;ie<K;ie++)de=Se[ie],L?ae&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,oe,xe,de):t.texImage2D(e.TEXTURE_2D,ie,Ae,oe,xe,de);s.generateMipmaps=!1}else if(L){if(le){const ie=Te(ne);t.texStorage2D(e.TEXTURE_2D,ve,Ae,ie.width,ie.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,xe,ne)}else t.texImage2D(e.TEXTURE_2D,0,Ae,oe,xe,ne);d(s)&&l(Z),Ee.__version=z.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function se(v,s,w){if(s.image.length!==6)return;const Z=We(v,s),J=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,v.__webglTexture,e.TEXTURE0+w);const z=i.get(J);if(J.version!==z.__version||Z===!0){t.activeTexture(e.TEXTURE0+w);const Ee=pt.getPrimaries(pt.workingColorSpace),re=s.colorSpace===bn?null:pt.getPrimaries(s.colorSpace),Pe=s.colorSpace===bn||Ee===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const ye=s.isCompressedTexture||s.image[0].isCompressedTexture,ne=s.image[0]&&s.image[0].isDataTexture,oe=[];for(let K=0;K<6;K++)!ye&&!ne?oe[K]=N(s.image[K],!0,a.maxCubemapSize):oe[K]=ne?s.image[K].image:s.image[K],oe[K]=Ze(s,oe[K]);const xe=oe[0],Ae=r.convert(s.format,s.colorSpace),de=r.convert(s.type),Se=C(s.internalFormat,Ae,de,s.colorSpace),L=s.isVideoTexture!==!0,le=z.__version===void 0||Z===!0,ae=J.dataReady;let ve=F(s,xe);ge(e.TEXTURE_CUBE_MAP,s);let ie;if(ye){L&&le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Se,xe.width,xe.height);for(let K=0;K<6;K++){ie=oe[K].mipmaps;for(let Re=0;Re<ie.length;Re++){const Be=ie[Re];s.format!==$t?Ae!==null?L?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,Be.width,Be.height,Ae,Be.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,Se,Be.width,Be.height,0,Be.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,0,0,Be.width,Be.height,Ae,de,Be.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re,Se,Be.width,Be.height,0,Ae,de,Be.data)}}}else{if(ie=s.mipmaps,L&&le){ie.length>0&&ve++;const K=Te(oe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Se,K.width,K.height)}for(let K=0;K<6;K++)if(ne){L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,oe[K].width,oe[K].height,Ae,de,oe[K].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Se,oe[K].width,oe[K].height,0,Ae,de,oe[K].data);for(let Re=0;Re<ie.length;Re++){const it=ie[Re].image[K].image;L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,it.width,it.height,Ae,de,it.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,Se,it.width,it.height,0,Ae,de,it.data)}}else{L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ae,de,oe[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Se,Ae,de,oe[K]);for(let Re=0;Re<ie.length;Re++){const Be=ie[Re];L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,0,0,Ae,de,Be.image[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re+1,Se,Ae,de,Be.image[K])}}}d(s)&&l(e.TEXTURE_CUBE_MAP),z.__version=J.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function fe(v,s,w,Z,J,z){const Ee=r.convert(w.format,w.colorSpace),re=r.convert(w.type),Pe=C(w.internalFormat,Ee,re,w.colorSpace),ye=i.get(s),ne=i.get(w);if(ne.__renderTarget=s,!ye.__hasExternalTextures){const oe=Math.max(1,s.width>>z),xe=Math.max(1,s.height>>z);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?t.texImage3D(J,z,Pe,oe,xe,s.depth,0,Ee,re,null):t.texImage2D(J,z,Pe,oe,xe,0,Ee,re,null)}t.bindFramebuffer(e.FRAMEBUFFER,v),ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,J,ne.__webglTexture,0,b(s)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,J,ne.__webglTexture,z),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(v,s,w){if(e.bindRenderbuffer(e.RENDERBUFFER,v),s.depthBuffer){const Z=s.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,z=A(s.stencilBuffer,J),Ee=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),z,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),z,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,z,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,v)}else{const Z=s.textures;for(let J=0;J<Z.length;J++){const z=Z[J],Ee=r.convert(z.format,z.colorSpace),re=r.convert(z.type),Pe=C(z.internalFormat,Ee,re,z.colorSpace);ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),Pe,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),Pe,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,Pe,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ie(v,s,w){const Z=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,v),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(s.depthTexture);if(J.__renderTarget=s,(!J.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Z){if(J.__webglInit===void 0&&(J.__webglInit=!0,s.depthTexture.addEventListener("dispose",P)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),ge(e.TEXTURE_CUBE_MAP,s.depthTexture);const ye=r.convert(s.depthTexture.format),ne=r.convert(s.depthTexture.type);let oe;s.depthTexture.format===In?oe=e.DEPTH_COMPONENT24:s.depthTexture.format===Cn&&(oe=e.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,s.width,s.height,0,ye,ne,null)}}else j(s.depthTexture,0);const z=J.__webglTexture,Ee=b(s),re=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+w:e.TEXTURE_2D,Pe=s.depthTexture.format===Cn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===In)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pe,re,z,0,Ee):e.framebufferTexture2D(e.FRAMEBUFFER,Pe,re,z,0);else if(s.depthTexture.format===Cn)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pe,re,z,0,Ee):e.framebufferTexture2D(e.FRAMEBUFFER,Pe,re,z,0);else throw new Error("Unknown depthTexture format")}function Ne(v){const s=i.get(v),w=v.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==v.depthTexture){const Z=v.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),Z){const J=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),s.__depthDisposeCallback=J}s.__boundDepthTexture=Z}if(v.depthTexture&&!s.__autoAllocateDepthBuffer)if(w)for(let Z=0;Z<6;Z++)Ie(s.__webglFramebuffer[Z],v,Z);else{const Z=v.texture.mipmaps;Z&&Z.length>0?Ie(s.__webglFramebuffer[0],v,0):Ie(s.__webglFramebuffer,v,0)}else if(w){s.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[Z]),s.__webglDepthbuffer[Z]===void 0)s.__webglDepthbuffer[Z]=e.createRenderbuffer(),Oe(s.__webglDepthbuffer[Z],v,!1);else{const J=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,z=s.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,z),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,z)}}else{const Z=v.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Oe(s.__webglDepthbuffer,v,!1);else{const J=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,z=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,z),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,z)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(v,s,w){const Z=i.get(v);s!==void 0&&fe(Z.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&Ne(v)}function Xe(v){const s=v.texture,w=i.get(v),Z=i.get(s);v.addEventListener("dispose",y);const J=v.textures,z=v.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=s.version,o.memory.textures++),z){w.__webglFramebuffer=[];for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer[re]=[];for(let Pe=0;Pe<s.mipmaps.length;Pe++)w.__webglFramebuffer[re][Pe]=e.createFramebuffer()}else w.__webglFramebuffer[re]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer=[];for(let re=0;re<s.mipmaps.length;re++)w.__webglFramebuffer[re]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let re=0,Pe=J.length;re<Pe;re++){const ye=i.get(J[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),o.memory.textures++)}if(v.samples>0&&ft(v)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){const Pe=J[re];w.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[re]);const ye=r.convert(Pe.format,Pe.colorSpace),ne=r.convert(Pe.type),oe=C(Pe.internalFormat,ye,ne,Pe.colorSpace,v.isXRRenderTarget===!0),xe=b(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,oe,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,w.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(w.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(z){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),ge(e.TEXTURE_CUBE_MAP,s);for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0)for(let Pe=0;Pe<s.mipmaps.length;Pe++)fe(w.__webglFramebuffer[re][Pe],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe);else fe(w.__webglFramebuffer[re],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);d(s)&&l(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let re=0,Pe=J.length;re<Pe;re++){const ye=J[re],ne=i.get(ye);let oe=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(oe=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(oe,ne.__webglTexture),ge(oe,ye),fe(w.__webglFramebuffer,v,ye,e.COLOR_ATTACHMENT0+re,oe,0),d(ye)&&l(oe)}t.unbindTexture()}else{let re=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(re=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),ge(re,s),s.mipmaps&&s.mipmaps.length>0)for(let Pe=0;Pe<s.mipmaps.length;Pe++)fe(w.__webglFramebuffer[Pe],v,s,e.COLOR_ATTACHMENT0,re,Pe);else fe(w.__webglFramebuffer,v,s,e.COLOR_ATTACHMENT0,re,0);d(s)&&l(re),t.unbindTexture()}v.depthBuffer&&Ne(v)}function Ye(v){const s=v.textures;for(let w=0,Z=s.length;w<Z;w++){const J=s[w];if(d(J)){const z=M(v),Ee=i.get(J).__webglTexture;t.bindTexture(z,Ee),l(z),t.unbindTexture()}}}const qe=[],Ge=[];function rt(v){if(v.samples>0){if(ft(v)===!1){const s=v.textures,w=v.width,Z=v.height;let J=e.COLOR_BUFFER_BIT;const z=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(v),re=s.length>1;if(re)for(let ye=0;ye<s.length;ye++)t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Pe=v.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<s.length;ye++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const ne=i.get(s[ye]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,w,Z,0,0,w,Z,J,e.NEAREST),f===!0&&(qe.length=0,Ge.length=0,qe.push(e.COLOR_ATTACHMENT0+ye),v.depthBuffer&&v.resolveDepthBuffer===!1&&(qe.push(z),Ge.push(z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<s.length;ye++){t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const ne=i.get(s[ye]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ye,e.TEXTURE_2D,ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&f){const s=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function b(v){return Math.min(a.maxSamples,v.samples)}function ft(v){const s=i.get(v);return v.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function $e(v){const s=o.render.frame;m.get(v)!==s&&(m.set(v,s),v.update())}function Ze(v,s){const w=v.colorSpace,Z=v.format,J=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||w!==It&&w!==bn&&(pt.getTransfer(w)===ct?(Z!==$t||J!==kt)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",w)),s}function Te(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(u.width=v.naturalWidth||v.width,u.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(u.width=v.displayWidth,u.height=v.displayHeight):(u.width=v.width,u.height=v.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=ce,this.rebindTextures=nt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function np(e,n){function t(i,a=bn){let r;const o=pt.getTransfer(a);if(i===kt)return e.UNSIGNED_BYTE;if(i===Oa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return e.UNSIGNED_SHORT_5_5_5_1;if(i===os)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ss)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===cs)return e.BYTE;if(i===ls)return e.SHORT;if(i===_i)return e.UNSIGNED_SHORT;if(i===Ha)return e.INT;if(i===gn)return e.UNSIGNED_INT;if(i===sn)return e.FLOAT;if(i===ln)return e.HALF_FLOAT;if(i===fs)return e.ALPHA;if(i===ds)return e.RGB;if(i===$t)return e.RGBA;if(i===In)return e.DEPTH_COMPONENT;if(i===Cn)return e.DEPTH_STENCIL;if(i===us)return e.RED;if(i===Fa)return e.RED_INTEGER;if(i===Kn)return e.RG;if(i===Na)return e.RG_INTEGER;if(i===ya)return e.RGBA_INTEGER;if(i===bi||i===Ci||i===Li||i===Pi)if(o===ct)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ci)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Li)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ci)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Li)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pr||i===hr||i===mr||i===_r)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_r)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gr||i===vr||i===Er||i===Sr||i===xr||i===Mr||i===Tr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gr||i===vr)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Er)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sr)return r.COMPRESSED_R11_EAC;if(i===xr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mr)return r.COMPRESSED_RG11_EAC;if(i===Tr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ar||i===Rr||i===br||i===Cr||i===Lr||i===Pr||i===wr||i===Dr||i===Ir||i===Ur||i===yr||i===Nr||i===Fr||i===Or)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ar)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===br)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ir)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ur)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Or)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Br||i===Gr||i===Hr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Br)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vr||i===kr||i===Wr||i===zr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ip=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rp=`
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

}`;class ap{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ga(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Qt({vertexShader:ip,fragmentShader:rp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class op extends Lo{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",f=1,u=null,m=null,g=null,p=null,E=null,T=null;const N=typeof XRWebGLBinding<"u",d=new ap,l={},M=t.getContextAttributes();let C=null,A=null;const F=[],P=[],y=new Rt;let _=null;const x=new Ln;x.viewport=new Pt;const te=new Ln;te.viewport=new Pt;const D=[x,te],q=new Po;let Y=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=F[$];return se===void 0&&(se=new Ri,F[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=F[$];return se===void 0&&(se=new Ri,F[$]=se),se.getGripSpace()},this.getHand=function($){let se=F[$];return se===void 0&&(se=new Ri,F[$]=se),se.getHandSpace()};function j($){const se=P.indexOf($.inputSource);if(se===-1)return;const fe=F[se];fe!==void 0&&(fe.update($.inputSource,$.frame,u||o),fe.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",H);for(let $=0;$<F.length;$++){const se=P[$];se!==null&&(P[$]=null,F[$].disconnect(se))}Y=null,X=null,d.reset();for(const $ in l)delete l[$];n.setRenderTarget(C),E=null,p=null,g=null,a=null,A=null,st.stop(),i.isPresenting=!1,n.setPixelRatio(_),n.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return p!==null?p:E},this.getBinding=function(){return g===null&&N&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(C=n.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",V),a.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(y),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Oe=null,Ie=null;M.depth&&(Ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?Cn:In,Oe=M.stencil?Xn:gn);const Ne={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Ne),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),A=new zt(p.textureWidth,p.textureHeight,{format:$t,type:kt,depthTexture:new pi(p.textureWidth,p.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};E=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),A=new zt(E.framebufferWidth,E.framebufferHeight,{format:$t,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await a.requestReferenceSpace(c),st.setContext(a),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H($){for(let se=0;se<$.removed.length;se++){const fe=$.removed[se],Oe=P.indexOf(fe);Oe>=0&&(P[Oe]=null,F[Oe].disconnect(fe))}for(let se=0;se<$.added.length;se++){const fe=$.added[se];let Oe=P.indexOf(fe);if(Oe===-1){for(let Ne=0;Ne<F.length;Ne++)if(Ne>=P.length){P.push(fe),Oe=Ne;break}else if(P[Ne]===null){P[Ne]=fe,Oe=Ne;break}if(Oe===-1)break}const Ie=F[Oe];Ie&&Ie.connect(fe)}}const ce=new Ve,ue=new Ve;function De($,se,fe){ce.setFromMatrixPosition(se.matrixWorld),ue.setFromMatrixPosition(fe.matrixWorld);const Oe=ce.distanceTo(ue),Ie=se.projectionMatrix.elements,Ne=fe.projectionMatrix.elements,nt=Ie[14]/(Ie[10]-1),Xe=Ie[14]/(Ie[10]+1),Ye=(Ie[9]+1)/Ie[5],qe=(Ie[9]-1)/Ie[5],Ge=(Ie[8]-1)/Ie[0],rt=(Ne[8]+1)/Ne[0],b=nt*Ge,ft=nt*rt,$e=Oe/(-Ge+rt),Ze=$e*-Ge;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ze),$.translateZ($e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ie[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Te=nt+$e,v=Xe+$e,s=b-Ze,w=ft+(Oe-Ze),Z=Ye*Xe/v*Te,J=qe*Xe/v*Te;$.projectionMatrix.makePerspective(s,w,Z,J,Te,v),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ue($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let se=$.near,fe=$.far;d.texture!==null&&(d.depthNear>0&&(se=d.depthNear),d.depthFar>0&&(fe=d.depthFar)),q.near=te.near=x.near=se,q.far=te.far=x.far=fe,(Y!==q.near||X!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),Y=q.near,X=q.far),q.layers.mask=$.layers.mask|6,x.layers.mask=q.layers.mask&-5,te.layers.mask=q.layers.mask&-3;const Oe=$.parent,Ie=q.cameras;Ue(q,Oe);for(let Ne=0;Ne<Ie.length;Ne++)Ue(Ie[Ne],Oe);Ie.length===2?De(q,x,te):q.projectionMatrix.copy(x.projectionMatrix),ge($,q,Oe)};function ge($,se,fe){fe===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(fe.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(p===null&&E===null))return f},this.setFoveation=function($){f=$,p!==null&&(p.fixedFoveation=$),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(q)},this.getCameraTexture=function($){return l[$]};let We=null;function ot($,se){if(m=se.getViewerPose(u||o),T=se,m!==null){const fe=m.views;E!==null&&(n.setRenderTargetFramebuffer(A,E.framebuffer),n.setRenderTarget(A));let Oe=!1;fe.length!==q.cameras.length&&(q.cameras.length=0,Oe=!0);for(let Xe=0;Xe<fe.length;Xe++){const Ye=fe[Xe];let qe=null;if(E!==null)qe=E.getViewport(Ye);else{const rt=g.getViewSubImage(p,Ye);qe=rt.viewport,Xe===0&&(n.setRenderTargetTextures(A,rt.colorTexture,rt.depthStencilTexture),n.setRenderTarget(A))}let Ge=D[Xe];Ge===void 0&&(Ge=new Ln,Ge.layers.enable(Xe),Ge.viewport=new Pt,D[Xe]=Ge),Ge.matrix.fromArray(Ye.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ye.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(qe.x,qe.y,qe.width,qe.height),Xe===0&&(q.matrix.copy(Ge.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Oe===!0&&q.cameras.push(Ge)}const Ie=a.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&N){g=i.getBinding();const Xe=g.getDepthInformation(fe[0]);Xe&&Xe.isValid&&Xe.texture&&d.init(Xe,a.renderState)}if(Ie&&Ie.includes("camera-access")&&N){n.state.unbindTexture(),g=i.getBinding();for(let Xe=0;Xe<fe.length;Xe++){const Ye=fe[Xe].camera;if(Ye){let qe=l[Ye];qe||(qe=new Ga,l[Ye]=qe);const Ge=g.getCameraImage(Ye);qe.sourceTexture=Ge}}}}for(let fe=0;fe<F.length;fe++){const Oe=P[fe],Ie=F[fe];Oe!==null&&Ie!==void 0&&Ie.update(Oe,se,u||o)}We&&We($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),T=null}const st=new ao;st.setAnimationLoop(ot),this.setAnimationLoop=function($){We=$},this.dispose=function(){}}}const dn=new nr,sp=new Xt;function cp(e,n){function t(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function i(d,l){l.color.getRGB(d.fogColor.value,ka(e)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function a(d,l,M,C,A){l.isMeshBasicMaterial?r(d,l):l.isMeshLambertMaterial?(r(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(d,l),g(d,l)):l.isMeshPhongMaterial?(r(d,l),m(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(d,l),p(d,l),l.isMeshPhysicalMaterial&&E(d,l,A)):l.isMeshMatcapMaterial?(r(d,l),T(d,l)):l.isMeshDepthMaterial?r(d,l):l.isMeshDistanceMaterial?(r(d,l),N(d,l)):l.isMeshNormalMaterial?r(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&c(d,l)):l.isPointsMaterial?f(d,l,M,C):l.isSpriteMaterial?u(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,t(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===Dt&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,t(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===Dt&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,t(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,t(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const M=n.get(l),C=M.envMap,A=M.envMapRotation;C&&(d.envMap.value=C,dn.copy(A),dn.x*=-1,dn.y*=-1,dn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),d.envMapRotation.value.setFromMatrix4(sp.makeRotationFromEuler(dn)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform))}function c(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function f(d,l,M,C){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*M,d.scale.value=C*.5,l.map&&(d.map.value=l.map,t(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function u(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function m(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function g(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function p(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function E(d,l,M){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Dt&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,d.specularIntensityMapTransform))}function T(d,l){l.matcap&&(d.matcap.value=l.matcap)}function N(d,l){const M=n.get(l).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function lp(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,C){const A=C.program;i.uniformBlockBinding(M,A)}function u(M,C){let A=a[M.id];A===void 0&&(T(M),A=m(M),a[M.id]=A,M.addEventListener("dispose",d));const F=C.program;i.updateUBOMapping(M,F);const P=n.render.frame;r[M.id]!==P&&(p(M),r[M.id]=P)}function m(M){const C=g();M.__bindingPointIndex=C;const A=e.createBuffer(),F=M.__size,P=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,F,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,A),A}function g(){for(let M=0;M<c;M++)if(o.indexOf(M)===-1)return o.push(M),M;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const C=a[M.id],A=M.uniforms,F=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,y=A.length;P<y;P++){const _=Array.isArray(A[P])?A[P]:[A[P]];for(let x=0,te=_.length;x<te;x++){const D=_[x];if(E(D,P,x,F)===!0){const q=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let j=0;j<Y.length;j++){const V=Y[j],H=N(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,q+X,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,X),X+=H.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,q,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(M,C,A,F){const P=M.value,y=C+"_"+A;if(F[y]===void 0)return typeof P=="number"||typeof P=="boolean"?F[y]=P:F[y]=P.clone(),!0;{const _=F[y];if(typeof P=="number"||typeof P=="boolean"){if(_!==P)return F[y]=P,!0}else if(_.equals(P)===!1)return _.copy(P),!0}return!1}function T(M){const C=M.uniforms;let A=0;const F=16;for(let y=0,_=C.length;y<_;y++){const x=Array.isArray(C[y])?C[y]:[C[y]];for(let te=0,D=x.length;te<D;te++){const q=x[te],Y=Array.isArray(q.value)?q.value:[q.value];for(let X=0,j=Y.length;X<j;X++){const V=Y[X],H=N(V),ce=A%F,ue=ce%H.boundary,De=ce+ue;A+=ue,De!==0&&F-De<H.storage&&(A+=F-De),q.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=A,A+=H.storage}}}const P=A%F;return P>0&&(A+=F-P),M.__size=A,M.__cache={},this}function N(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):at("WebGLRenderer: Unsupported uniform value type.",M),C}function d(M){const C=M.target;C.removeEventListener("dispose",d);const A=o.indexOf(C.__bindingPointIndex);o.splice(A,1),e.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function l(){for(const M in a)e.deleteBuffer(a[M]);o=[],a={},r={}}return{bind:f,update:u,dispose:l}}const fp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function dp(){return Gt===null&&(Gt=new Do(fp,16,16,Kn,ln),Gt.name="DFG_LUT",Gt.minFilter=At,Gt.magFilter=At,Gt.wrapS=hi,Gt.wrapT=hi,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class up{constructor(n={}){const{canvas:t=Ao(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:E=kt}=n;this.isWebGLRenderer=!0;let T;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=i.getContextAttributes().alpha}else T=o;const N=E,d=new Set([ya,Na,Fa]),l=new Set([kt,gn,_i,Xn,Oa,Ba]),M=new Uint32Array(4),C=new Int32Array(4);let A=null,F=null;const P=[],y=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ft,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let te=!1;this._outputColorSpace=_n;let D=0,q=0,Y=null,X=-1,j=null;const V=new Pt,H=new Pt;let ce=null;const ue=new Je(0);let De=0,Ue=t.width,ge=t.height,We=1,ot=null,st=null;const $=new Pt(0,0,Ue,ge),se=new Pt(0,0,Ue,ge);let fe=!1;const Oe=new wa;let Ie=!1,Ne=!1;const nt=new Xt,Xe=new Ve,Ye=new Pt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function rt(){return Y===null?We:1}let b=i;function ft(h,U){return t.getContext(h,U)}try{const h={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ro}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",it,!1),b===null){const U="webgl2";if(b=ft(U,h),b===null)throw ft(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw lt("WebGLRenderer: "+h.message),h}let $e,Ze,Te,v,s,w,Z,J,z,Ee,re,Pe,ye,ne,oe,xe,Ae,de,Se,L,le,ae,ve;function ie(){$e=new ud(b),$e.init(),le=new np(b,$e),Ze=new rd(b,$e,n,le),Te=new ep(b,$e),Ze.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),v=new md(b),s=new Hu,w=new tp(b,$e,Te,s,Ze,le,v),Z=new dd(x),J=new Ec(b),ae=new nd(b,J),z=new pd(b,J,v,ae),Ee=new gd(b,z,J,ae,v),de=new _d(b,Ze,w),oe=new ad(s),re=new Gu(x,Z,$e,Ze,ae,oe),Pe=new cp(x,s),ye=new ku,ne=new qu($e),Ae=new td(x,Z,Te,Ee,T,f),xe=new Ju(x,Ee,Ze),ve=new lp(b,v,Ze,Te),Se=new id(b,$e,v),L=new hd(b,$e,v),v.programs=re.programs,x.capabilities=Ze,x.extensions=$e,x.properties=s,x.renderLists=ye,x.shadowMap=xe,x.state=Te,x.info=v}ie(),N!==kt&&(_=new Ed(N,t.width,t.height,a,r));const K=new op(x,b);this.xr=K,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=$e.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=$e.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(h){h!==void 0&&(We=h,this.setSize(Ue,ge,!1))},this.getSize=function(h){return h.set(Ue,ge)},this.setSize=function(h,U,k=!0){if(K.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=h,ge=U,t.width=Math.floor(h*We),t.height=Math.floor(U*We),k===!0&&(t.style.width=h+"px",t.style.height=U+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,h,U)},this.getDrawingBufferSize=function(h){return h.set(Ue*We,ge*We).floor()},this.setDrawingBufferSize=function(h,U,k){Ue=h,ge=U,We=k,t.width=Math.floor(h*k),t.height=Math.floor(U*k),this.setViewport(0,0,h,U)},this.setEffects=function(h){if(N===kt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let U=0;U<h.length;U++)if(h[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(V)},this.getViewport=function(h){return h.copy($)},this.setViewport=function(h,U,k,G){h.isVector4?$.set(h.x,h.y,h.z,h.w):$.set(h,U,k,G),Te.viewport(V.copy($).multiplyScalar(We).round())},this.getScissor=function(h){return h.copy(se)},this.setScissor=function(h,U,k,G){h.isVector4?se.set(h.x,h.y,h.z,h.w):se.set(h,U,k,G),Te.scissor(H.copy(se).multiplyScalar(We).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(h){Te.setScissorTest(fe=h)},this.setOpaqueSort=function(h){ot=h},this.setTransparentSort=function(h){st=h},this.getClearColor=function(h){return h.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(h=!0,U=!0,k=!0){let G=0;if(h){let B=!1;if(Y!==null){const pe=Y.texture.format;B=d.has(pe)}if(B){const pe=Y.texture.type,_e=l.has(pe),he=Ae.getClearColor(),be=Ae.getClearAlpha(),Le=he.r,He=he.g,ke=he.b;_e?(M[0]=Le,M[1]=He,M[2]=ke,M[3]=be,b.clearBufferuiv(b.COLOR,0,M)):(C[0]=Le,C[1]=He,C[2]=ke,C[3]=be,b.clearBufferiv(b.COLOR,0,C))}else G|=b.COLOR_BUFFER_BIT}U&&(G|=b.DEPTH_BUFFER_BIT),k&&(G|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&b.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",it,!1),Ae.dispose(),ye.dispose(),ne.dispose(),s.dispose(),Z.dispose(),Ee.dispose(),ae.dispose(),ve.dispose(),re.dispose(),K.dispose(),K.removeEventListener("sessionstart",Zn),K.removeEventListener("sessionend",jn),Yt.stop()};function Re(h){h.preventDefault(),lr("WebGLRenderer: Context Lost."),te=!0}function Be(){lr("WebGLRenderer: Context Restored."),te=!1;const h=v.autoReset,U=xe.enabled,k=xe.autoUpdate,G=xe.needsUpdate,B=xe.type;ie(),v.autoReset=h,xe.enabled=U,xe.autoUpdate=k,xe.needsUpdate=G,xe.type=B}function it(h){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Qe(h){const U=h.target;U.removeEventListener("dispose",Qe),mt(U)}function mt(h){Ut(h),s.remove(h)}function Ut(h){const U=s.get(h).programs;U!==void 0&&(U.forEach(function(k){re.releaseProgram(k)}),h.isShaderMaterial&&re.releaseShaderCache(h))}this.renderBufferDirect=function(h,U,k,G,B,pe){U===null&&(U=qe);const _e=B.isMesh&&B.matrixWorld.determinant()<0,he=ti(h,U,k,G,B);Te.setMaterial(G,_e);let be=k.index,Le=1;if(G.wireframe===!0){if(be=z.getWireframeAttribute(k),be===void 0)return;Le=2}const He=k.drawRange,ke=k.attributes.position;let we=He.start*Le,et=(He.start+He.count)*Le;pe!==null&&(we=Math.max(we,pe.start*Le),et=Math.min(et,(pe.start+pe.count)*Le)),be!==null?(we=Math.max(we,0),et=Math.min(et,be.count)):ke!=null&&(we=Math.max(we,0),et=Math.min(et,ke.count));const dt=et-we;if(dt<0||dt===1/0)return;ae.setup(B,G,he,k,be);let ut,tt=Se;if(be!==null&&(ut=J.get(be),tt=L,tt.setIndex(ut)),B.isMesh)G.wireframe===!0?(Te.setLineWidth(G.wireframeLinewidth*rt()),tt.setMode(b.LINES)):tt.setMode(b.TRIANGLES);else if(B.isLine){let St=G.linewidth;St===void 0&&(St=1),Te.setLineWidth(St*rt()),B.isLineSegments?tt.setMode(b.LINES):B.isLineLoop?tt.setMode(b.LINE_LOOP):tt.setMode(b.LINE_STRIP)}else B.isPoints?tt.setMode(b.POINTS):B.isSprite&&tt.setMode(b.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Da("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))tt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const St=B._multiDrawStarts,Ce=B._multiDrawCounts,bt=B._multiDrawCount,S=be?J.get(be).bytesPerElement:1,O=s.get(G).currentProgram.getUniforms();for(let W=0;W<bt;W++)O.setValue(b,"_gl_DrawID",W),tt.render(St[W]/S,Ce[W])}else if(B.isInstancedMesh)tt.renderInstances(we,dt,B.count);else if(k.isInstancedBufferGeometry){const St=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ce=Math.min(k.instanceCount,St);tt.renderInstances(we,dt,Ce)}else tt.render(we,dt)};function $n(h,U,k){h.transparent===!0&&h.side===Wt&&h.forceSinglePass===!1?(h.side=Dt,h.needsUpdate=!0,En(h,U,k),h.side=Dn,h.needsUpdate=!0,En(h,U,k),h.side=Wt):En(h,U,k)}this.compile=function(h,U,k=null){k===null&&(k=h),F=ne.get(k),F.init(U),y.push(F),k.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(F.pushLight(B),B.castShadow&&F.pushShadow(B))}),h!==k&&h.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(F.pushLight(B),B.castShadow&&F.pushShadow(B))}),F.setupLights();const G=new Set;return h.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const pe=B.material;if(pe)if(Array.isArray(pe))for(let _e=0;_e<pe.length;_e++){const he=pe[_e];$n(he,k,B),G.add(he)}else $n(pe,k,B),G.add(pe)}),F=y.pop(),G},this.compileAsync=function(h,U,k=null){const G=this.compile(h,U,k);return new Promise(B=>{function pe(){if(G.forEach(function(_e){s.get(_e).currentProgram.isReady()&&G.delete(_e)}),G.size===0){B(h);return}setTimeout(pe,10)}$e.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Jt=null;function Si(h){Jt&&Jt(h)}function Zn(){Yt.stop()}function jn(){Yt.start()}const Yt=new ao;Yt.setAnimationLoop(Si),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(h){Jt=h,K.setAnimationLoop(h),h===null?Yt.stop():Yt.start()},K.addEventListener("sessionstart",Zn),K.addEventListener("sessionend",jn),this.render=function(h,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(te===!0)return;const k=K.enabled===!0&&K.isPresenting===!0,G=_!==null&&(Y===null||k)&&_.begin(x,Y);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),h.isScene===!0&&h.onBeforeRender(x,h,U,Y),F=ne.get(h,y.length),F.init(U),y.push(F),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Oe.setFromProjectionMatrix(nt,fr,U.reversedDepth),Ne=this.localClippingEnabled,Ie=oe.init(this.clippingPlanes,Ne),A=ye.get(h,P.length),A.init(),P.push(A),K.enabled===!0&&K.isPresenting===!0){const _e=x.xr.getDepthSensingMesh();_e!==null&&Nn(_e,U,-1/0,x.sortObjects)}Nn(h,U,0,x.sortObjects),A.finish(),x.sortObjects===!0&&A.sort(ot,st),Ge=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ge&&Ae.addToRenderList(A,h),this.info.render.frame++,Ie===!0&&oe.beginShadows();const B=F.state.shadowsArray;if(xe.render(B,h,U),Ie===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&_.hasRenderPass())===!1){const _e=A.opaque,he=A.transmissive;if(F.setupLights(),U.isArrayCamera){const be=U.cameras;if(he.length>0)for(let Le=0,He=be.length;Le<He;Le++){const ke=be[Le];Jn(_e,he,h,ke)}Ge&&Ae.render(h);for(let Le=0,He=be.length;Le<He;Le++){const ke=be[Le];Qn(A,h,ke,ke.viewport)}}else he.length>0&&Jn(_e,he,h,U),Ge&&Ae.render(h),Qn(A,h,U)}Y!==null&&q===0&&(w.updateMultisampleRenderTarget(Y),w.updateRenderTargetMipmap(Y)),G&&_.end(x),h.isScene===!0&&h.onAfterRender(x,h,U),ae.resetDefaultState(),X=-1,j=null,y.pop(),y.length>0?(F=y[y.length-1],Ie===!0&&oe.setGlobalState(x.clippingPlanes,F.state.camera)):F=null,P.pop(),P.length>0?A=P[P.length-1]:A=null};function Nn(h,U,k,G){if(h.visible===!1)return;if(h.layers.test(U.layers)){if(h.isGroup)k=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(U);else if(h.isLight)F.pushLight(h),h.castShadow&&F.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Oe.intersectsSprite(h)){G&&Ye.setFromMatrixPosition(h.matrixWorld).applyMatrix4(nt);const _e=Ee.update(h),he=h.material;he.visible&&A.push(h,_e,he,k,Ye.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Oe.intersectsObject(h))){const _e=Ee.update(h),he=h.material;if(G&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Ye.copy(h.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ye.copy(_e.boundingSphere.center)),Ye.applyMatrix4(h.matrixWorld).applyMatrix4(nt)),Array.isArray(he)){const be=_e.groups;for(let Le=0,He=be.length;Le<He;Le++){const ke=be[Le],we=he[ke.materialIndex];we&&we.visible&&A.push(h,_e,we,k,Ye.z,ke)}}else he.visible&&A.push(h,_e,he,k,Ye.z,null)}}const pe=h.children;for(let _e=0,he=pe.length;_e<he;_e++)Nn(pe[_e],U,k,G)}function Qn(h,U,k,G){const{opaque:B,transmissive:pe,transparent:_e}=h;F.setupLightsView(k),Ie===!0&&oe.setGlobalState(x.clippingPlanes,k),G&&Te.viewport(V.copy(G)),B.length>0&&vn(B,U,k),pe.length>0&&vn(pe,U,k),_e.length>0&&vn(_e,U,k),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Jn(h,U,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[G.id]===void 0){const we=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[G.id]=new zt(1,1,{generateMipmaps:!0,type:we?ln:kt,minFilter:on,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const pe=F.state.transmissionRenderTarget[G.id],_e=G.viewport||V;pe.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const he=x.getRenderTarget(),be=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(ue),De=x.getClearAlpha(),De<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&Ae.render(k);const He=x.toneMapping;x.toneMapping=Ft;const ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),F.setupLightsView(G),Ie===!0&&oe.setGlobalState(x.clippingPlanes,G),vn(h,k,G),w.updateMultisampleRenderTarget(pe),w.updateRenderTargetMipmap(pe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let et=0,dt=U.length;et<dt;et++){const ut=U[et],{object:tt,geometry:St,material:Ce,group:bt}=ut;if(Ce.side===Wt&&tt.layers.test(G.layers)){const S=Ce.side;Ce.side=Dt,Ce.needsUpdate=!0,ei(tt,k,G,St,Ce,bt),Ce.side=S,Ce.needsUpdate=!0,we=!0}}we===!0&&(w.updateMultisampleRenderTarget(pe),w.updateRenderTargetMipmap(pe))}x.setRenderTarget(he,be,Le),x.setClearColor(ue,De),ke!==void 0&&(G.viewport=ke),x.toneMapping=He}function vn(h,U,k){const G=U.isScene===!0?U.overrideMaterial:null;for(let B=0,pe=h.length;B<pe;B++){const _e=h[B],{object:he,geometry:be,group:Le}=_e;let He=_e.material;He.allowOverride===!0&&G!==null&&(He=G),he.layers.test(k.layers)&&ei(he,U,k,be,He,Le)}}function ei(h,U,k,G,B,pe){h.onBeforeRender(x,U,k,G,B,pe),h.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),B.onBeforeRender(x,U,k,G,h,pe),B.transparent===!0&&B.side===Wt&&B.forceSinglePass===!1?(B.side=Dt,B.needsUpdate=!0,x.renderBufferDirect(k,U,G,B,h,pe),B.side=Dn,B.needsUpdate=!0,x.renderBufferDirect(k,U,G,B,h,pe),B.side=Wt):x.renderBufferDirect(k,U,G,B,h,pe),h.onAfterRender(x,U,k,G,B,pe)}function En(h,U,k){U.isScene!==!0&&(U=qe);const G=s.get(h),B=F.state.lights,pe=F.state.shadowsArray,_e=B.state.version,he=re.getParameters(h,B.state,pe,U,k),be=re.getProgramCacheKey(he);let Le=G.programs;G.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const He=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;G.envMap=Z.get(h.envMap||G.environment,He),G.envMapRotation=G.environment!==null&&h.envMap===null?U.environmentRotation:h.envMapRotation,Le===void 0&&(h.addEventListener("dispose",Qe),Le=new Map,G.programs=Le);let ke=Le.get(be);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===_e)return Fn(h,he),ke}else he.uniforms=re.getUniforms(h),h.onBeforeCompile(he,x),ke=re.acquireProgram(he,be),Le.set(be,ke),G.uniforms=he.uniforms;const we=G.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(we.clippingPlanes=oe.uniform),Fn(h,he),G.needsLights=Mi(h),G.lightsStateVersion=_e,G.needsLights&&(we.ambientLightColor.value=B.state.ambient,we.lightProbe.value=B.state.probe,we.directionalLights.value=B.state.directional,we.directionalLightShadows.value=B.state.directionalShadow,we.spotLights.value=B.state.spot,we.spotLightShadows.value=B.state.spotShadow,we.rectAreaLights.value=B.state.rectArea,we.ltc_1.value=B.state.rectAreaLTC1,we.ltc_2.value=B.state.rectAreaLTC2,we.pointLights.value=B.state.point,we.pointLightShadows.value=B.state.pointShadow,we.hemisphereLights.value=B.state.hemi,we.directionalShadowMatrix.value=B.state.directionalShadowMatrix,we.spotLightMatrix.value=B.state.spotLightMatrix,we.spotLightMap.value=B.state.spotLightMap,we.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function en(h){if(h.uniformsList===null){const U=h.currentProgram.getUniforms();h.uniformsList=ui.seqWithValue(U.seq,h.uniforms)}return h.uniformsList}function Fn(h,U){const k=s.get(h);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function ti(h,U,k,G,B){U.isScene!==!0&&(U=qe),w.resetTextureUnits();const pe=U.fog,_e=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,he=Y===null?x.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:It,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=Z.get(G.envMap||_e,be),He=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ke=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!k.morphAttributes.position,et=!!k.morphAttributes.normal,dt=!!k.morphAttributes.color;let ut=Ft;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ut=x.toneMapping);const tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=tt!==void 0?tt.length:0,Ce=s.get(G),bt=F.state.lights;if(Ie===!0&&(Ne===!0||h!==j)){const Me=h===j&&G.id===X;oe.setState(G,h,Me)}let S=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==bt.state.version||Ce.outputColorSpace!==he||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Le||G.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==oe.numPlanes||Ce.numIntersection!==oe.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==ke||Ce.morphTargets!==we||Ce.morphNormals!==et||Ce.morphColors!==dt||Ce.toneMapping!==ut||Ce.morphTargetsCount!==St)&&(S=!0):(S=!0,Ce.__version=G.version);let O=Ce.currentProgram;S===!0&&(O=En(G,U,B));let W=!1,R=!1,I=!1;const Q=O.getUniforms(),ee=Ce.uniforms;if(Te.useProgram(O.program)&&(W=!0,R=!0,I=!0),G.id!==X&&(X=G.id,R=!0),W||j!==h){Te.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),Q.setValue(b,"projectionMatrix",h.projectionMatrix),Q.setValue(b,"viewMatrix",h.matrixWorldInverse);const gt=Q.map.cameraPosition;gt!==void 0&&gt.setValue(b,Xe.setFromMatrixPosition(h.matrixWorld)),Ze.logarithmicDepthBuffer&&Q.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Q.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),j!==h&&(j=h,R=!0,I=!0)}if(Ce.needsLights&&(bt.state.directionalShadowMap.length>0&&Q.setValue(b,"directionalShadowMap",bt.state.directionalShadowMap,w),bt.state.spotShadowMap.length>0&&Q.setValue(b,"spotShadowMap",bt.state.spotShadowMap,w),bt.state.pointShadowMap.length>0&&Q.setValue(b,"pointShadowMap",bt.state.pointShadowMap,w)),B.isSkinnedMesh){Q.setOptional(b,B,"bindMatrix"),Q.setOptional(b,B,"bindMatrixInverse");const Me=B.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),Q.setValue(b,"boneTexture",Me.boneTexture,w))}B.isBatchedMesh&&(Q.setOptional(b,B,"batchingTexture"),Q.setValue(b,"batchingTexture",B._matricesTexture,w),Q.setOptional(b,B,"batchingIdTexture"),Q.setValue(b,"batchingIdTexture",B._indirectTexture,w),Q.setOptional(b,B,"batchingColorTexture"),B._colorsTexture!==null&&Q.setValue(b,"batchingColorTexture",B._colorsTexture,w));const Fe=k.morphAttributes;if((Fe.position!==void 0||Fe.normal!==void 0||Fe.color!==void 0)&&de.update(B,k,O),(R||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,Q.setValue(b,"receiveShadow",B.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(ee.envMapIntensity.value=U.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=dp()),R&&(Q.setValue(b,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&xi(ee,I),pe&&G.fog===!0&&Pe.refreshFogUniforms(ee,pe),Pe.refreshMaterialUniforms(ee,G,We,ge,F.state.transmissionRenderTarget[h.id]),ui.upload(b,en(Ce),ee,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ui.upload(b,en(Ce),ee,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Q.setValue(b,"center",B.center),Q.setValue(b,"modelViewMatrix",B.modelViewMatrix),Q.setValue(b,"normalMatrix",B.normalMatrix),Q.setValue(b,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Me=G.uniformsGroups;for(let gt=0,Mt=Me.length;gt<Mt;gt++){const tn=Me[gt];ve.update(tn,O),ve.bind(tn,O)}}return O}function xi(h,U){h.ambientLightColor.needsUpdate=U,h.lightProbe.needsUpdate=U,h.directionalLights.needsUpdate=U,h.directionalLightShadows.needsUpdate=U,h.pointLights.needsUpdate=U,h.pointLightShadows.needsUpdate=U,h.spotLights.needsUpdate=U,h.spotLightShadows.needsUpdate=U,h.rectAreaLights.needsUpdate=U,h.hemisphereLights.needsUpdate=U}function Mi(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(h,U,k){const G=s.get(h);G.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=U,s.get(h.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,U){const k=s.get(h);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const Ti=b.createFramebuffer();this.setRenderTarget=function(h,U=0,k=0){Y=h,D=U,q=k;let G=null,B=!1,pe=!1;if(h){const he=s.get(h);if(he.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(b.FRAMEBUFFER,he.__webglFramebuffer),V.copy(h.viewport),H.copy(h.scissor),ce=h.scissorTest,Te.viewport(V),Te.scissor(H),Te.setScissorTest(ce),X=-1;return}else if(he.__webglFramebuffer===void 0)w.setupRenderTarget(h);else if(he.__hasExternalTextures)w.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const He=h.depthTexture;if(he.__boundDepthTexture!==He){if(He!==null&&s.has(He)&&(h.width!==He.image.width||h.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(h)}}const be=h.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);const Le=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?G=Le[U][k]:G=Le[U],B=!0):h.samples>0&&w.useMultisampledRTT(h)===!1?G=s.get(h).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[k]:G=Le,V.copy(h.viewport),H.copy(h.scissor),ce=h.scissorTest}else V.copy($).multiplyScalar(We).floor(),H.copy(se).multiplyScalar(We).floor(),ce=fe;if(k!==0&&(G=Ti),Te.bindFramebuffer(b.FRAMEBUFFER,G)&&Te.drawBuffers(h,G),Te.viewport(V),Te.scissor(H),Te.setScissorTest(ce),B){const he=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,k)}else if(pe){const he=U;for(let be=0;be<h.textures.length;be++){const Le=s.get(h.textures[be]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+be,Le.__webglTexture,k,he)}}else if(h!==null&&k!==0){const he=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,he.__webglTexture,k)}X=-1},this.readRenderTargetPixels=function(h,U,k,G,B,pe,_e,he=0){if(!(h&&h.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){Te.bindFramebuffer(b.FRAMEBUFFER,be);try{const Le=h.textures[he],He=Le.format,ke=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+he),!Ze.textureFormatReadable(He)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(ke)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=h.width-G&&k>=0&&k<=h.height-B&&b.readPixels(U,k,G,B,le.convert(He),le.convert(ke),pe)}finally{const Le=Y!==null?s.get(Y).__webglFramebuffer:null;Te.bindFramebuffer(b.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(h,U,k,G,B,pe,_e,he=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(U>=0&&U<=h.width-G&&k>=0&&k<=h.height-B){Te.bindFramebuffer(b.FRAMEBUFFER,be);const Le=h.textures[he],He=Le.format,ke=Le.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+he),!Ze.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.bufferData(b.PIXEL_PACK_BUFFER,pe.byteLength,b.STREAM_READ),b.readPixels(U,k,G,B,le.convert(He),le.convert(ke),0);const et=Y!==null?s.get(Y).__webglFramebuffer:null;Te.bindFramebuffer(b.FRAMEBUFFER,et);const dt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await bo(b,dt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,we),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,pe),b.deleteBuffer(we),b.deleteSync(dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,U=null,k=0){const G=Math.pow(2,-k),B=Math.floor(h.image.width*G),pe=Math.floor(h.image.height*G),_e=U!==null?U.x:0,he=U!==null?U.y:0;w.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,k,0,0,_e,he,B,pe),Te.unbindTexture()};const ni=b.createFramebuffer(),Ai=b.createFramebuffer();this.copyTextureToTexture=function(h,U,k=null,G=null,B=0,pe=0){let _e,he,be,Le,He,ke,we,et,dt;const ut=h.isCompressedTexture?h.mipmaps[pe]:h.image;if(k!==null)_e=k.max.x-k.min.x,he=k.max.y-k.min.y,be=k.isBox3?k.max.z-k.min.z:1,Le=k.min.x,He=k.min.y,ke=k.isBox3?k.min.z:0;else{const ee=Math.pow(2,-B);_e=Math.floor(ut.width*ee),he=Math.floor(ut.height*ee),h.isDataArrayTexture?be=ut.depth:h.isData3DTexture?be=Math.floor(ut.depth*ee):be=1,Le=0,He=0,ke=0}G!==null?(we=G.x,et=G.y,dt=G.z):(we=0,et=0,dt=0);const tt=le.convert(U.format),St=le.convert(U.type);let Ce;U.isData3DTexture?(w.setTexture3D(U,0),Ce=b.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Ce=b.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Ce=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,U.unpackAlignment);const bt=b.getParameter(b.UNPACK_ROW_LENGTH),S=b.getParameter(b.UNPACK_IMAGE_HEIGHT),O=b.getParameter(b.UNPACK_SKIP_PIXELS),W=b.getParameter(b.UNPACK_SKIP_ROWS),R=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ut.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ut.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Le),b.pixelStorei(b.UNPACK_SKIP_ROWS,He),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ke);const I=h.isDataArrayTexture||h.isData3DTexture,Q=U.isDataArrayTexture||U.isData3DTexture;if(h.isDepthTexture){const ee=s.get(h),Fe=s.get(U),Me=s.get(ee.__renderTarget),gt=s.get(Fe.__renderTarget);Te.bindFramebuffer(b.READ_FRAMEBUFFER,Me.__webglFramebuffer),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Mt=0;Mt<be;Mt++)I&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(h).__webglTexture,B,ke+Mt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(U).__webglTexture,pe,dt+Mt)),b.blitFramebuffer(Le,He,_e,he,we,et,_e,he,b.DEPTH_BUFFER_BIT,b.NEAREST);Te.bindFramebuffer(b.READ_FRAMEBUFFER,null),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(B!==0||h.isRenderTargetTexture||s.has(h)){const ee=s.get(h),Fe=s.get(U);Te.bindFramebuffer(b.READ_FRAMEBUFFER,ni),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ai);for(let Me=0;Me<be;Me++)I?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ee.__webglTexture,B,ke+Me):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ee.__webglTexture,B),Q?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Fe.__webglTexture,pe,dt+Me):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Fe.__webglTexture,pe),B!==0?b.blitFramebuffer(Le,He,_e,he,we,et,_e,he,b.COLOR_BUFFER_BIT,b.NEAREST):Q?b.copyTexSubImage3D(Ce,pe,we,et,dt+Me,Le,He,_e,he):b.copyTexSubImage2D(Ce,pe,we,et,Le,He,_e,he);Te.bindFramebuffer(b.READ_FRAMEBUFFER,null),Te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Q?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(Ce,pe,we,et,dt,_e,he,be,tt,St,ut.data):U.isCompressedArrayTexture?b.compressedTexSubImage3D(Ce,pe,we,et,dt,_e,he,be,tt,ut.data):b.texSubImage3D(Ce,pe,we,et,dt,_e,he,be,tt,St,ut):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,pe,we,et,_e,he,tt,St,ut.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,pe,we,et,ut.width,ut.height,tt,ut.data):b.texSubImage2D(b.TEXTURE_2D,pe,we,et,_e,he,tt,St,ut);b.pixelStorei(b.UNPACK_ROW_LENGTH,bt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,S),b.pixelStorei(b.UNPACK_SKIP_PIXELS,O),b.pixelStorei(b.UNPACK_SKIP_ROWS,W),b.pixelStorei(b.UNPACK_SKIP_IMAGES,R),pe===0&&U.generateMipmaps&&b.generateMipmap(Ce),Te.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&w.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?w.setTextureCube(h,0):h.isData3DTexture?w.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?w.setTexture2DArray(h,0):w.setTexture2D(h,0),Te.unbindTexture()},this.resetState=function(){D=0,q=0,Y=null,Te.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}}function Ta(e,n){if(n===Bs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Ki||n===Qa){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let f=0;f<c.count;f++)o.push(f);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===Ki)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function pp(e){const n=new Map,t=new Map,i=e.clone();return uo(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(f){return t.get(f)}),r.bind(r.skeleton,r.bindMatrix)}),i}function uo(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)uo(e.children[i],n.children[i],t)}class hp extends Gs{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ep(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Aa(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Aa(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ip(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=zn.extractUrlBase(n);o=zn.resolveURL(u,this.path)}else o=zn.extractUrlBase(n);this.manager.itemStart(n);const c=function(u){a?a(u):console.error(u),r.manager.itemError(n),r.manager.itemEnd(n)},f=new Ja(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(n,function(u){try{r.parse(u,o,function(m){t(m),r.manager.itemEnd(n)},c)}catch(m){c(m)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},c={},f=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(f.decode(new Uint8Array(n,0,4))===po){try{o[Ke.KHR_BINARY_GLTF]=new Up(n)}catch(g){a&&a(g);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(f.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new Kp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const g=this.pluginCallbacks[m](u);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,o[g.name]=!0}if(r.extensionsUsed)for(let m=0;m<r.extensionsUsed.length;++m){const g=r.extensionsUsed[m],p=r.extensionsRequired||[];switch(g){case Ke.KHR_MATERIALS_UNLIT:o[g]=new gp;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[g]=new yp(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[g]=new Np;break;case Ke.KHR_MESH_QUANTIZATION:o[g]=new Fp;break;default:p.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function mp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function ht(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _p{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,f=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let u;const m=new Je(16777215);f.color!==void 0&&m.setRGB(f.color[0],f.color[1],f.color[2],It);const g=f.range!==void 0?f.range:0;switch(f.type){case"directional":u=new di(m),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Vs(m),u.distance=g;break;case"spot":u=new Hs(m),u.distance=g,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,u.angle=f.spot.outerConeAngle,u.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return u.position.set(0,0,0),Ht(u,f),f.intensity!==void 0&&(u.intensity=f.intensity),u.name=t.createUniqueName(f.name||"light_"+n),a=Promise.resolve(u),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(f){return i._getNodeRef(t.cache,c,f)})}}class gp{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(n,t,i){const a=[];n.color=new Je(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],It),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,_n))}return Promise.all(a)}}class vp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Ep{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Rt(r,r)}return Promise.all(a)}}class Sp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class xp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Mp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],It)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,_n)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Tp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Ap{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(r[0],r[1],r[2],It),Promise.all(a)}}class Rp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class bp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(r[0],r[1],r[2],It),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,_n)),Promise.all(a)}}class Cp{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Lp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return ht(this.parser,n,this.name)!==null?Kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Pp{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class wp{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class Dp{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class Aa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){const f=a.byteOffset||0,u=a.byteLength||0,m=a.count,g=a.byteStride,p=new Uint8Array(c,f,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(m,g,p,a.mode,a.filter).then(function(E){return E.buffer}):o.ready.then(function(){const E=new ArrayBuffer(m*g);return o.decodeGltfBuffer(new Uint8Array(E),m,g,p,a.mode,a.filter),E})})}else return null}}class Ip{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const u of a.primitives)if(u.mode!==Nt.TRIANGLES&&u.mode!==Nt.TRIANGLE_STRIP&&u.mode!==Nt.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],f={};for(const u in o)c.push(this.parser.getDependency("accessor",o[u]).then(m=>(f[u]=m,f[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(u=>{const m=u.pop(),g=m.isGroup?m.children:[m],p=u[0].count,E=[];for(const T of g){const N=new Xt,d=new Ve,l=new wt,M=new Ve(1,1,1),C=new ks(T.geometry,T.material,p);for(let A=0;A<p;A++)f.TRANSLATION&&d.fromBufferAttribute(f.TRANSLATION,A),f.ROTATION&&l.fromBufferAttribute(f.ROTATION,A),f.SCALE&&M.fromBufferAttribute(f.SCALE,A),C.setMatrixAt(A,N.compose(d,l,M));for(const A in f)if(A==="_COLOR_0"){const F=f[A];C.instanceColor=new Ws(F.array,F.itemSize,F.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&T.geometry.setAttribute(A,f[A]);eo.prototype.copy.call(C,T),this.parser.assignFinalMaterial(C),E.push(C)}return m.isGroup?(m.clear(),m.add(...E),m):E[0]}))}}const po="glTF",Hn=12,Ra={JSON:1313821514,BIN:5130562};class Up{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Hn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==po)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Hn,r=new DataView(n,Hn);let o=0;for(;o<a;){const c=r.getUint32(o,!0);o+=4;const f=r.getUint32(o,!0);if(o+=4,f===Ra.JSON){const u=new Uint8Array(n,Hn+o,c);this.content=i.decode(u)}else if(f===Ra.BIN){const u=Hn+o;this.body=n.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},f={},u={};for(const m in o){const g=$i[m]||m.toLowerCase();c[g]=o[m]}for(const m in n.attributes){const g=$i[m]||m.toLowerCase();if(o[m]!==void 0){const p=i.accessors[n.attributes[m]],E=wn[p.componentType];u[g]=E.name,f[g]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(m){return new Promise(function(g,p){a.decodeDracoFile(m,function(E){for(const T in E.attributes){const N=E.attributes[T],d=f[T];d!==void 0&&(N.normalized=d)}g(E)},c,u,It,p)})})}}class Np{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Fp{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class ho extends oc{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=c*2,u=c*3,m=a-t,g=(i-t)/m,p=g*g,E=p*g,T=n*u,N=T-u,d=-2*E+3*p,l=E-p,M=1-d,C=l-p+g;for(let A=0;A!==c;A++){const F=o[N+A+c],P=o[N+A+f]*m,y=o[T+A+c],_=o[T+A]*m;r[A]=M*F+C*P+d*y+l*_}return r}}const Op=new wt;class Bp extends ho{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return Op.fromArray(r).normalize().toArray(r),r}}const Nt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},wn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ba={9728:Zt,9729:At,9984:Ua,9985:ci,9986:Vn,9987:on},Ca={33071:hi,33648:Ia,10497:mi},Gi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$i={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},an={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gp={CUBICSPLINE:void 0,LINEAR:io,STEP:rc},Hi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new to({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),e.DefaultMaterial}function un(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ht(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Vp(e,n,t){let i=!1,a=!1,r=!1;for(let u=0,m=n.length;u<m;u++){const g=n[u];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(a=!0),g.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],c=[],f=[];for(let u=0,m=n.length;u<m;u++){const g=n[u];if(i){const p=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):e.attributes.position;o.push(p)}if(a){const p=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):e.attributes.normal;c.push(p)}if(r){const p=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):e.attributes.color;f.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f)]).then(function(u){const m=u[0],g=u[1],p=u[2];return i&&(e.morphAttributes.position=m),a&&(e.morphAttributes.normal=g),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function kp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wp(e){let n;const t=e.extensions&&e.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Vi(t.attributes):n=e.indices+":"+Vi(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+Vi(e.targets[i]);return n}function Vi(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Zi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Xp=new Xt;class Kp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new mp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const f=c.match(/Version\/(\d+)/);a=i&&f?parseInt(f[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new zs(this.options.manager):this.textureLoader=new Xs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return un(r,c,a),Ht(c,a),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(c)})).then(function(){for(const f of c.scenes)f.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let c=0,f=o.length;c<f;c++)n[o[c]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,c)=>{const f=this.associations.get(o);f!=null&&this.associations.set(c,f);for(const[u,m]of o.children.entries())r(m,c.children[u])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(zn.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=Gi[a.type],c=wn[a.componentType],f=a.normalized===!0,u=new c(a.count*o);return Promise.resolve(new mn(u,o,f))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const c=o[0],f=Gi[a.type],u=wn[a.componentType],m=u.BYTES_PER_ELEMENT,g=m*f,p=a.byteOffset||0,E=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,T=a.normalized===!0;let N,d;if(E&&E!==g){const l=Math.floor(p/E),M="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+l+":"+a.count;let C=t.cache.get(M);C||(N=new u(c,l*E,a.count*E/m),C=new Ks(N,E/m),t.cache.add(M,C)),d=new ac(C,f,p%E/m,T)}else c===null?N=new u(a.count*f):N=new u(c,p,a.count*f),d=new mn(N,f,T);if(a.sparse!==void 0){const l=Gi.SCALAR,M=wn[a.sparse.indices.componentType],C=a.sparse.indices.byteOffset||0,A=a.sparse.values.byteOffset||0,F=new M(o[1],C,a.sparse.count*l),P=new u(o[2],A,a.sparse.count*f);c!==null&&(d=new mn(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let y=0,_=F.length;y<_;y++){const x=F[y];if(d.setX(x,P[y*f]),f>=2&&d.setY(x,P[y*f+1]),f>=3&&d.setZ(x,P[y*f+2]),f>=4&&d.setW(x,P[y*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=T}return d})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let c=this.textureLoader;if(o.uri){const f=i.manager.getHandler(o.uri);f!==null&&(c=f)}return this.loadTextureImage(n,r,c)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],c=r.images[t],f=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[f])return this.textureCache[f];const u=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=o.name||c.name||"",m.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(m.name=c.uri);const p=(r.samplers||{})[o.sampler]||{};return m.magFilter=ba[p.magFilter]||At,m.minFilter=ba[p.minFilter]||on,m.wrapS=Ca[p.wrapS]||mi,m.wrapT=Ca[p.wrapT]||mi,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==Zt&&m.minFilter!==At,a.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[f]=u,u}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(g=>g.clone());const o=a.images[n],c=self.URL||self.webkitURL;let f=o.uri||"",u=!1;if(o.bufferView!==void 0)f=i.getDependency("bufferView",o.bufferView).then(function(g){u=!0;const p=new Blob([g],{type:o.mimeType});return f=c.createObjectURL(p),f});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const m=Promise.resolve(f).then(function(g){return new Promise(function(p,E){let T=p;t.isImageBitmapLoader===!0&&(T=function(N){const d=new Xi(N);d.needsUpdate=!0,p(d)}),t.load(zn.resolveURL(g,r.path),T,void 0,E)})}).then(function(g){return u===!0&&c.revokeObjectURL(f),Ht(g,o),g.userData.mimeType=o.mimeType||zp(o.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),g});return this.sourceCache[n]=m,m}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const f=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,f)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new Ys,Ii.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(c,f)),i=f}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new qs,Ii.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(c,f)),i=f}if(a||r||o){let c="ClonedMaterial:"+i.uuid+":";a&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let f=this.cache.get(c);f||(f=i.clone(),r&&(f.vertexColors=!0),o&&(f.flatShading=!0),a&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(c,f),this.associations.set(f,this.associations.get(i))),i=f}n.material=i}getMaterialType(){return to}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const c={},f=r.extensions||{},u=[];if(f[Ke.KHR_MATERIALS_UNLIT]){const g=a[Ke.KHR_MATERIALS_UNLIT];o=g.getMaterialType(),u.push(g.extendParams(c,r,t))}else{const g=r.pbrMetallicRoughness||{};if(c.color=new Je(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const p=g.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],It),c.opacity=p[3]}g.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",g.baseColorTexture,_n)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}r.doubleSided===!0&&(c.side=Wt);const m=r.alphaMode||Hi.OPAQUE;if(m===Hi.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,m===Hi.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==hn&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Rt(1,1),r.normalTexture.scale!==void 0)){const g=r.normalTexture.scale;c.normalScale.set(g,g)}if(r.occlusionTexture!==void 0&&o!==hn&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==hn){const g=r.emissiveFactor;c.emissive=new Je().setRGB(g[0],g[1],g[2],It)}return r.emissiveTexture!==void 0&&o!==hn&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,_n)),Promise.all(u).then(function(){const g=new o(c);return r.name&&(g.name=r.name),Ht(g,r),t.associations.set(g,{materials:n}),r.extensions&&un(a,g,r),g})}createUniqueName(n){const t=$s.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(c){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(f){return La(f,c,t)})}const o=[];for(let c=0,f=n.length;c<f;c++){const u=n[c],m=Wp(u),g=a[m];if(g)o.push(g.promise);else{let p;u.extensions&&u.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?p=r(u):p=La(new qn,u,t),a[m]={primitive:u,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,c=[];for(let f=0,u=o.length;f<u;f++){const m=o[f].material===void 0?Hp(this.cache):this.getDependency("material",o[f].material);c.push(m)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(f){const u=f.slice(0,f.length-1),m=f[f.length-1],g=[];for(let E=0,T=m.length;E<T;E++){const N=m[E],d=o[E];let l;const M=u[E];if(d.mode===Nt.TRIANGLES||d.mode===Nt.TRIANGLE_STRIP||d.mode===Nt.TRIANGLE_FAN||d.mode===void 0)l=r.isSkinnedMesh===!0?new Zs(N,M):new Ot(N,M),l.isSkinnedMesh===!0&&l.normalizeSkinWeights(),d.mode===Nt.TRIANGLE_STRIP?l.geometry=Ta(l.geometry,Qa):d.mode===Nt.TRIANGLE_FAN&&(l.geometry=Ta(l.geometry,Ki));else if(d.mode===Nt.LINES)l=new js(N,M);else if(d.mode===Nt.LINE_STRIP)l=new Qs(N,M);else if(d.mode===Nt.LINE_LOOP)l=new Js(N,M);else if(d.mode===Nt.POINTS)l=new ec(N,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(l.geometry.morphAttributes).length>0&&kp(l,r),l.name=t.createUniqueName(r.name||"mesh_"+n),Ht(l,r),d.extensions&&un(a,l,d),t.assignFinalMaterial(l),g.push(l)}for(let E=0,T=g.length;E<T;E++)t.associations.set(g[E],{meshes:n,primitives:E});if(g.length===1)return r.extensions&&un(a,g[0],r),g[0];const p=new Pn;r.extensions&&un(a,p,r),t.associations.set(p,{meshes:n});for(let E=0,T=g.length;E<T;E++)p.add(g[E]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ln(no.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new ji(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ht(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,c=[],f=[];for(let u=0,m=o.length;u<m;u++){const g=o[u];if(g){c.push(g);const p=new Xt;r!==null&&p.fromArray(r.array,u*16),f.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new tc(c,f)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],c=[],f=[],u=[],m=[];for(let g=0,p=a.channels.length;g<p;g++){const E=a.channels[g],T=a.samplers[E.sampler],N=E.target,d=N.node,l=a.parameters!==void 0?a.parameters[T.input]:T.input,M=a.parameters!==void 0?a.parameters[T.output]:T.output;N.node!==void 0&&(o.push(this.getDependency("node",d)),c.push(this.getDependency("accessor",l)),f.push(this.getDependency("accessor",M)),u.push(T),m.push(N))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f),Promise.all(u),Promise.all(m)]).then(function(g){const p=g[0],E=g[1],T=g[2],N=g[3],d=g[4],l=[];for(let C=0,A=p.length;C<A;C++){const F=p[C],P=E[C],y=T[C],_=N[C],x=d[C];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();const te=i._createAnimationTracks(F,P,y,_,x);if(te)for(let D=0;D<te.length;D++)l.push(te[D])}const M=new nc(r,void 0,l);return Ht(M,a),M})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let f=0,u=a.weights.length;f<u;f++)c.morphTargetInfluences[f]=a.weights[f]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],c=a.children||[];for(let u=0,m=c.length;u<m;u++)o.push(i.getDependency("node",c[u]));const f=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),f]).then(function(u){const m=u[0],g=u[1],p=u[2];p!==null&&m.traverse(function(E){E.isSkinnedMesh&&E.bind(p,Xp)});for(let E=0,T=g.length;E<T;E++)m.add(g[E]);if(m.userData.pivot!==void 0&&g.length>0){const E=m.userData.pivot,T=g[0];m.pivot=new Ve().fromArray(E),m.position.x-=E[0],m.position.y-=E[1],m.position.z-=E[2],T.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",c=[],f=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return f&&c.push(f),r.camera!==void 0&&c.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){c.push(u)}),this.nodeCache[n]=Promise.all(c).then(function(u){let m;if(r.isBone===!0?m=new ic:u.length>1?m=new Pn:u.length===1?m=u[0]:m=new eo,m!==u[0])for(let g=0,p=u.length;g<p;g++)m.add(u[g]);if(r.name&&(m.userData.name=r.name,m.name=o),Ht(m,r),r.extensions&&un(i,m,r),r.matrix!==void 0){const g=new Xt;g.fromArray(r.matrix),m.applyMatrix4(g)}else r.translation!==void 0&&m.position.fromArray(r.translation),r.rotation!==void 0&&m.quaternion.fromArray(r.rotation),r.scale!==void 0&&m.scale.fromArray(r.scale);if(!a.associations.has(m))a.associations.set(m,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const g=a.associations.get(m);a.associations.set(m,{...g})}return a.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new Pn;i.name&&(r.name=a.createUniqueName(i.name)),Ht(r,i),i.extensions&&un(t,r,i);const o=i.nodes||[],c=[];for(let f=0,u=o.length;f<u;f++)c.push(a.getDependency("node",o[f]));return Promise.all(c).then(function(f){for(let m=0,g=f.length;m<g;m++){const p=f[m];p.parent!==null?r.add(pp(p)):r.add(p)}const u=m=>{const g=new Map;for(const[p,E]of a.associations)(p instanceof Ii||p instanceof Xi)&&g.set(p,E);return m.traverse(p=>{const E=a.associations.get(p);E!=null&&g.set(p,E)}),g};return a.associations=u(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],c=n.name?n.name:n.uuid,f=[];an[r.path]===an.weights?n.traverse(function(p){p.morphTargetInfluences&&f.push(p.name?p.name:p.uuid)}):f.push(c);let u;switch(an[r.path]){case an.weights:u=Qr;break;case an.rotation:u=Jr;break;case an.translation:case an.scale:u=jr;break;default:switch(i.itemSize){case 1:u=Qr;break;case 2:case 3:default:u=jr;break}break}const m=a.interpolation!==void 0?Gp[a.interpolation]:io,g=this._getArrayFromAccessor(i);for(let p=0,E=f.length;p<E;p++){const T=new u(f[p]+"."+an[r.path],t.array,g,m);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),o.push(T)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Zi(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof Jr?Bp:ho;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Yp(e,n,t){const i=n.attributes,a=new ro;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],f=c.min,u=c.max;if(f!==void 0&&u!==void 0){if(a.set(new Ve(f[0],f[1],f[2]),new Ve(u[0],u[1],u[2])),c.normalized){const m=Zi(wn[c.componentType]);a.min.multiplyScalar(m),a.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const c=new Ve,f=new Ve;for(let u=0,m=r.length;u<m;u++){const g=r[u];if(g.POSITION!==void 0){const p=t.json.accessors[g.POSITION],E=p.min,T=p.max;if(E!==void 0&&T!==void 0){if(f.setX(Math.max(Math.abs(E[0]),Math.abs(T[0]))),f.setY(Math.max(Math.abs(E[1]),Math.abs(T[1]))),f.setZ(Math.max(Math.abs(E[2]),Math.abs(T[2]))),p.normalized){const N=Zi(wn[p.componentType]);f.multiplyScalar(N)}c.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}e.boundingBox=a;const o=new sc;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function La(e,n,t){const i=n.attributes,a=[];function r(o,c){return t.getDependency("accessor",o).then(function(f){e.setAttribute(c,f)})}for(const o in i){const c=$i[o]||o.toLowerCase();c in e.attributes||a.push(r(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});a.push(o)}return pt.workingColorSpace!==It&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Ht(e,n),Yp(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?Vp(e,n.targets,t):e})}const qp=["aria-label","aria-expanded"],$p={key:0,class:"loading-state"},Zp={key:1,class:"error-state"},jp={class:"error-message"},Qp={key:0,class:"action-caption","aria-live":"polite"},Jp={key:2,class:"drag-hint","aria-hidden":"true"},eh=["aria-hidden"],th=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],nh={class:"sector-inner"},ih={class:"sector-label"},rh={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},ah=["d"],oh=["tabindex"],sh={class:"hub-label"},Pa=28,ch=.3,lh=268,An=124,Rn=46,fh=5.2,ki=.34,Wi=1.45,dh={__name:"VRoidViewer",setup(e){const n=nn(null),t=nn(null),i=nn(!0),a=nn(null),r=nn(!1),o=nn(-1),c=nn(""),f=nn(""),u=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,m=Math.PI/180,g=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5"],p=g.length,E=Object.fromEntries(g.map((S,O)=>[S,O])),T=new Ve(1,0,0),N=new Ve(0,1,0),d=new Ve(0,0,1),l=lh/2,M=[{id:"wave",label:"招手",caption:"挥挥手，你好呀～",icon:pc},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:hc},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:mc},{id:"jump",label:"蹦跳",caption:"蹦蹦跳跳！",icon:_c},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:gc}];function C(S,O){const W=O*m;return[l+S*Math.cos(W),l+S*Math.sin(W)]}function A(){M.forEach((O,W)=>{const R=-90+W*72,I=72-fh,Q=R-I/2,ee=R+I/2;O.mid=R;const Fe=[];for(let Tt=0;Tt<=12;Tt++)Fe.push(C(An,Q+I*Tt/12));for(let Tt=12;Tt>=0;Tt--)Fe.push(C(Rn,Q+I*Tt/12));O.clip=`polygon(${Fe.map(Tt=>`${Tt[0].toFixed(2)}px ${Tt[1].toFixed(2)}px`).join(", ")})`;const[Me,gt]=C(An,Q),[Mt,tn]=C(An,ee),[yt,_t]=C(Rn,ee),[Sn,xn]=C(Rn,Q);O.rim=`M${Me.toFixed(2)} ${gt.toFixed(2)} A${An} ${An} 0 0 1 ${Mt.toFixed(2)} ${tn.toFixed(2)} L${yt.toFixed(2)} ${_t.toFixed(2)} A${Rn} ${Rn} 0 0 0 ${Sn.toFixed(2)} ${xn.toFixed(2)} Z`;const xt=(An+Rn)/2-1,Bt=R*m;O.mx=l+Math.cos(Bt)*xt,O.my=l+Math.sin(Bt)*xt})}A();let F,P,y,_=null,x=null,te=null,D=null,q=null,Y=null,X=null,j=null,V=null,H=null,ce=!1,ue=!0,De=null,Ue=null,ge=!1;const We={},ot=[],st=[];let $=!1,se=0,fe=0,Oe={x:0,y:0},Ie=0,Ne=0,nt=0,Xe=0,Ye=0,qe=0,Ge=0,rt=0,b=0,ft=0,$e=0,Ze=0,Te=!1,v=0,s=1.6,w=0,Z=!1,J=3.6,z=-1,Ee=0;const re=[];let Pe=null,ye=0;function ne(){return{b:new Float32Array(p*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0},reset(){this.b.fill(0);const S=this.ex;S.rootY=0,S.yaw=0,S.smile=0,S.blink=0,S.autoBlink=0,S.suppress=0,S.stretch=0},add(S,O,W,R){const I=E[S];if(I===void 0)return;const Q=I*3;this.b[Q]+=O,this.b[Q+1]+=W,this.b[Q+2]+=R}}}const oe=ne(),xe={id:"idle",out:ne(),sampleFn:Be,weight:1,t:0,fading:!1};function Ae(S,O,W){const R=S.b,I=O.b;for(let Fe=0;Fe<R.length;Fe++)R[Fe]+=I[Fe]*W;const Q=S.ex,ee=O.ex;Q.rootY+=ee.rootY*W,Q.yaw+=ee.yaw*W,Q.smile+=ee.smile*W,Q.blink+=ee.blink*W,Q.autoBlink+=ee.autoBlink*W,Q.suppress+=ee.suppress*W,Q.stretch+=ee.stretch*W}function de(S,O,W){return S<O?O:S>W?W:S}function Se(S){return S=de(S,0,1),S*S*(3-2*S)}function L(S,O,W,R){return S<=0||S>=W+R?0:Se(S/O)*(1-Se((S-W)/R))}function le(S,O,W){const R=(S-O)/W;return R<=0||R>=1?0:R<.38?Se(R/.38):R<.52?1:1-Se((R-.52)/.48)}function ae(S,O,W){const R=(S-O)/W;return R>0&&R<1?4*R*(1-R):0}function ve(S){return S=de(S,0,1),S<.5?4*S*S*S:1-Math.pow(-2*S+2,3)/2}function ie(S){const O=Math.sin(S*1.5),W=Math.sin(S*3+1.2)*.22;return Math.pow(Math.abs((O+1)/2),.7)*2-1+W*.15}function K(S){if(!Te){if(s-=S,s>0){w=0;return}Te=!0,v=0}v+=S;const O=v/.17;if(O>=1){Te=!1,v=0,w=0,Z?(Z=!1,s=.24):(s=2.4+Math.random()*3.2,Z=Math.random()<.16);return}O<.38?w=Se(O/.38):O<.52?w=1:w=1-Se((O-.52)/.48)}function Re(S){if(z<0){J-=S,J<=0&&(z=0),Ee=0;return}z+=S;const O=z/.5;if(O>=1){z=-1,J=4+Math.random()*5,Ee=0;return}Ee=Math.sin(O*Math.PI*4)*(1-O)*(1-O)*.16}function Be(S,O,W){const R=W.out;R.reset();const I=u,Q=ie(S),ee=Math.sin(S*.62)*.65+Math.sin(S*.37+1.4)*.35,Fe=ft,Me=Q*I;R.add("spine",Me*.01,0,ee*.02*I+rt*.03),R.add("chest",-Me*.02,ee*.008*I,ee*.01*I),R.add("neck",Me*.006,0,-ee*.008*I),R.add("head",Me*.006,0,ee*.012*I);const gt=Math.sin(S*.29)*.05+Math.sin(S*.71+1.3)*.018,Mt=Math.sin(S*.37+.6)*.022+Math.sin(S*.83+2)*.008,tn=Math.sin(S*.23+1.7)*.03,yt=Math.sin(S*4.3+.6)*.004*I,_t=gt*I+rt*.24,Sn=Mt*I-b*.13,xn=tn*I+yt;R.add("neck",Sn*.32,_t*.34,xn*.3),R.add("head",Sn*.85+yt*.5,_t*.9,xn),Re(O);const xt=Ee;R.add("earL",-.05*Fe,.02*Math.sin(S*2.1)*I+.1*Fe,.025*Math.sin(S*1.7)*I-.1*Fe-xt),R.add("earR",-.05*Fe,-.02*Math.sin(S*2.3)*I-.1*Fe,-.025*Math.sin(S*1.9+.5)*I+.1*Fe+xt*.75),R.add("upperArmL",0,-.02*Me,-.012*Me-.01*ee*I+.03*Fe),R.add("upperArmR",0,.02*Me,.012*Me+.01*ee*I-.03*Fe),R.add("lowerArmL",-.012*Me,0,.02*Fe),R.add("lowerArmR",-.012*Me,0,-.02*Fe);const Bt=1+Fe*.35,Tt=I*(1+Fe*.9);for(let Mn=1;Mn<=5;Mn++){const rr=S*1.9*Bt-Mn*.55;R.add("tail"+Mn,0,Math.sin(rr)*(.045+Mn*.02)*Tt,Math.sin(rr*.7+1)*.012*Mn*I)}const ir=Math.sin(S*1.1-1)*I;R.add("hairL",0,ir*.028,.018*Math.sin(S*.9+.4)*I+.02*Me),R.add("hairR",0,ir*.028,-.018*Math.sin(S*.9+.7)*I-.02*Me),R.add("ribbon",-.05+Math.sin(S*1.6)*.04*I+.05*Fe,0,Math.sin(S*1.1+.5)*.035*I+.03*Fe),R.add("skirt",0,Math.sin(S*.62+.4)*.035*I,ee*.015*I),K(O),R.ex.autoBlink=w,R.ex.rootY=Me*.0035+Math.sin(S*1.1)*.0015*I+Fe*.004*Math.abs(Math.sin(S*3.4))}const it=new wt(.649479,-.616621,-.016137,-.44463).normalize(),Qe=new wt(.099706,-.097586,-.983749,-.113017).normalize(),mt=new wt,Ut=new wt,$n=new wt,Jt=new nr;function Si(S,O){return Ut.setFromAxisAngle(d,O),mt.copy(Ut).multiply(it).premultiply(Qe),mt.w<0&&mt.set(-mt.x,-mt.y,-mt.z,-mt.w),S<.999&&mt.slerpQuaternions($n,mt,S),Jt.setFromQuaternion(mt,"XYZ"),[Jt.x,Jt.y,Jt.z]}function Zn(S,O,W){const R=W.out;R.reset();const I=L(S,.45,3.5,.7);if(I<=0){R.ex.suppress=.5;return}const Q=Math.max(0,S-.42)*6.6,ee=Math.sin(Q)*I;R.add("upperArmL",-10*m*I,-.22*I,60*m*I),R.add("lowerArmL",0,0,132*m*I+.1*ee);const[Fe,Me,gt]=Si(I,.3*ee);R.add("handL",Fe,Me,gt),R.add("upperArmR",0,.05*I,-6*m*I),R.add("lowerArmR",-.1*I,0,-.06*I),R.add("spine",0,-5*m*I,.03*ee),R.add("chest",-.02*I,0,0),R.add("neck",0,0,.04*I),R.add("head",-.04*I,.03*I,7*m*I+.02*ee),R.add("earL",0,.05*ee,-8*m*I+.05*ee),R.add("earR",0,.05*ee,8*m*I+.05*ee);for(let Mt=1;Mt<=5;Mt++)R.add("tail"+Mt,0,.15*I*Math.sin(S*5.6-Mt*.5),0);R.ex.smile=.6*I,R.ex.suppress=.7*I,R.ex.rootY=.007*I*(.5-.5*Math.cos(Q))}function jn(S,O,W){const R=W.out;R.reset();const I=L(S,.45,2.7,.65);if(I<=0){R.ex.suppress=.5;return}const Q=Math.sin(S*2.1)*I;R.add("spine",0,.02*I,4*m*I+.03*Q),R.add("chest",-3*m*I,0,.02*Q),R.add("neck",.03*I,0,-.05*I),R.add("head",5*m*I,2*m*I,-10*m*I+.035*Q),R.add("earL",0,14*m*I+.07*Q,-4*m*I),R.add("earR",0,-14*m*I-.07*Q,4*m*I),R.add("upperArmL",0,-.1*I,12*m*I),R.add("upperArmR",0,.1*I,-12*m*I),R.add("lowerArmL",-25*m*I,-.25*I,.1*I),R.add("lowerArmR",-25*m*I,.25*I,-.1*I),R.add("handL",0,0,.2*I),R.add("handR",0,0,-.2*I);for(let ee=1;ee<=5;ee++)R.add("tail"+ee,0,.1*I*Math.sin(S*3.6-ee*.6),0);R.ex.smile=.9*I,R.ex.blink=.28*I,R.ex.suppress=.95*I,R.ex.rootY=-.004*I+.007*I*Math.pow(Math.abs(Math.sin(S*2)),2)}function Yt(S,O,W){const R=W.out;R.reset();const I=de((S-ki)/Wi,0,1);R.ex.yaw=Math.PI*2*ve(I);const Q=Math.sin(Math.PI*I),ee=Math.sin(Math.PI*de(I,0,1))*(I>0&&I<1?1:0),Fe=Se(I/.22)*(1-Se((I-.76)/.24)),Me=Se((S-.04)/.24)*(1-Se((S-.3)/.1)),gt=Se((S-(ki+Wi-.06))/.16)*(1-Se((S-(ki+Wi+.08))/.4));R.add("upperArmL",0,-.1*Fe,27*m*Fe+.08*Q),R.add("upperArmR",0,.1*Fe,-27*m*Fe-.08*Q),R.add("lowerArmL",0,0,-6*m*Fe),R.add("lowerArmR",0,0,6*m*Fe),R.add("handL",0,0,12*m*Fe),R.add("handR",0,0,-12*m*Fe),R.add("spine",-.05*Q,-.16*Me,.1*Me),R.add("chest",-.03*Q,-.06*Me,0),R.add("head",-.06*Q,.1*ee,.05*Q),R.add("earL",0,0,-.16*Q-.22*ee),R.add("earR",0,0,.16*Q+.22*ee),R.add("skirt",0,-.3*ee+.12*Me,0),R.add("hairL",0,-.36*ee+.1*Me,-.16*Q-.08*Me),R.add("hairR",0,-.36*ee+.1*Me,.16*Q+.08*Me),R.add("tail1",-.12*Q,-.55*ee+.18*Me,0),R.add("tail2",-.08*Q,-.36*ee+.1*Me,0),R.add("tail3",0,-.22*ee,0),R.add("tail4",0,-.12*ee,0),R.add("tail5",0,-.06*ee,0),R.add("ribbon",-.2*Q,-.3*ee,0),R.ex.rootY=.055*Q-.036*Me-.03*gt,R.ex.stretch=.035*Q-.04*(Me+gt),R.ex.smile=.55*Math.max(Q,Me*.5),R.ex.suppress=.8*Q}function Nn(S,O,W){const R=W.out;R.reset();const I=ae(S,.34,.62),Q=ae(S,1.22,.5),ee=Math.max(I,Q),Fe=.15*I+.095*Q,Me=Se((S-.05)/.16)*(1-Se((S-.28)/.1)),gt=Se((S-.93)/.08)*(1-Se((S-1.01)/.14)),Mt=Se((S-1.02)/.11)*(1-Se((S-1.17)/.09)),tn=Se((S-1.69)/.08)*(1-Se((S-1.77)/.14)),yt=Me+Mt,_t=gt+tn,Sn=Se((S-.28)/.26)*(1-Se((S-.84)/.22)),xn=Se((S-1.16)/.18)*(1-Se((S-1.6)/.22)),xt=Math.max(Sn,xn*.86),Bt=Math.sin(S*13)*ee;R.add("upperArmL",-.14*xt,-.3*xt,125*m*xt+.1*Bt),R.add("upperArmR",-.14*xt,.3*xt,-125*m*xt-.1*Bt),R.add("lowerArmL",0,0,20*m*xt-.25*yt),R.add("lowerArmR",0,0,-20*m*xt+.25*yt),R.add("handL",0,0,60*m*xt+.12*Bt),R.add("handR",0,0,-60*m*xt-.12*Bt),R.add("spine",.06*yt-.05*ee,0,.03*Math.sin(S*3.1)*ee),R.add("chest",.04*yt-.06*ee,0,0),R.add("head",-10*m*xt+.07*_t+.04*yt,0,.03*Math.sin(S*3.1)*ee),R.add("earL",-15*m*ee+.26*_t,0,-.1*ee-.14*_t),R.add("earR",-15*m*ee+.26*_t,0,.1*ee+.14*_t),R.add("tail1",-18*m*ee+.22*_t,0,0),R.add("tail2",-18*m*ee+.16*_t,0,0),R.add("tail3",-12*m*ee+.1*_t,0,0),R.add("tail4",-.1*ee,0,0);for(let Tt=1;Tt<=5;Tt++)R.add("tail"+Tt,0,.1*ee*Math.sin(S*9-Tt*.6),0);R.add("ribbon",-.25*ee+.14*_t,0,.05*Bt),R.add("hairL",.1*ee-.06*_t,0,-.1*ee+.06*_t),R.add("hairR",.1*ee-.06*_t,0,.1*ee-.06*_t),R.add("skirt",0,0,0),R.ex.rootY=Fe-.042*yt-.03*_t,R.ex.stretch=.055*ee-.055*(yt+_t),R.ex.smile=.75*Math.max(xt,.25*ee),R.ex.blink=.35*ee,R.ex.suppress=.85*ee}function Qn(S,O,W){const R=W.out;R.reset();const I=L(S,.42,2.7,.7);if(I<=0){R.ex.suppress=.5;return}const Q=Math.sin((S-.42)*6.4)*Math.exp(-Math.max(0,S-.42)*2.2)*I,ee=Math.sin(S*2.4)*I;R.add("spine",0,.05*I,-6*m*I+.03*ee),R.add("chest",0,0,-.08*I),R.add("neck",.02*I,-.05*I,-.1*I),R.add("head",5*m*I,-6*m*I,-16*m*I+.05*Q),R.add("earL",0,10*m*I+.08*Q,-18*m*I+.05*Q),R.add("earR",0,-8*m*I-.08*Q,4*m*I+.03*Q),R.add("upperArmL",0,-.3*I,-.1*I),R.add("upperArmR",0,.3*I,.1*I),R.add("lowerArmL",-.35*I,-.45*I,-.35*I),R.add("lowerArmR",-.35*I,.45*I,.35*I),R.add("handL",0,0,.25*I),R.add("handR",0,0,-.25*I),R.add("ribbon",-12*m*I+.05*Q,0,.04*Q),R.add("skirt",0,.1*Q,0),R.add("hairL",0,0,.05*Q),R.add("hairR",0,0,.05*Q);for(let Me=1;Me<=5;Me++)R.add("tail"+Me,0,.08*I*Math.sin(S*4.2-Me*.6),0);const Fe=le(S,.62,.2)+le(S,.94,.22);R.ex.blink=Math.min(1,Fe),R.ex.suppress=.95*I,R.ex.smile=.8*I,R.ex.rootY=.008*I*Math.abs(Math.sin(S*2.2))-.005*I}const Jn={wave:{duration:4.2,fadeIn:.25,fadeOut:.35,sample:Zn,spin:!1,caption:"挥挥手，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:jn,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:Yt,spin:!0,caption:"转个圈圈～"},jump:{duration:2.9,fadeIn:.18,fadeOut:.3,sample:Nn,spin:!1,caption:"蹦蹦跳跳！"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:Qn,spin:!1,caption:"歪头看着你～"}};function vn(S){const O=Jn[S];if(!O||!ge)return!1;for(const R of re)if(!R.fading){if(R.spin){const I=R.out.ex.yaw;Ie+=I,Ne+=I,R.spin=!1,R.out.ex.yaw=0}R.fading=!0}const W={id:S,out:ne(),sampleFn:O.sample,t:0,weight:0,fading:!1,spin:!!O.spin,fadeIn:O.fadeIn,fadeOut:O.fadeOut,duration:O.duration};return re.push(W),Pe=W,f.value=S,c.value=`${O.caption}`,clearTimeout(ye),ye=window.setTimeout(()=>{c.value===O.caption&&(c.value="")},Math.max(900,O.duration*1e3-650)),!0}function ei(S){for(let O=re.length-1;O>=0;O--){const W=re[O];if(W.t+=S,W.fading)W.weight=Math.max(0,W.weight-S/.24),W.weight<=0&&(W.out.reset(),re.splice(O,1));else{const R=Se(W.t/W.fadeIn),I=Se((W.duration-W.t)/W.fadeOut);W.weight=Math.min(R,I),W.t>=W.duration&&(re.splice(O,1),Pe===W&&(Pe=null,f.value=""))}}}function En(){r.value||!ge||(r.value=!0,o.value=-1)}function en(){if(!r.value)return;r.value=!1,o.value=-1;const S=t.value;S&&document.activeElement&&S.contains(document.activeElement)&&document.activeElement.blur()}function Fn(){r.value?en():(En(),To(()=>{const S=t.value&&t.value.querySelector(".sector");S&&document.activeElement===n.value&&S.focus()}))}function ti(S){o.value=S}function xi(S){o.value===S&&(o.value=-1)}function Mi(S){en(),vn(S)}function Ti(S){if(S.key==="Escape"){r.value&&(S.stopPropagation(),en());return}(S.key==="Enter"||S.key===" ")&&S.target===n.value&&(S.preventDefault(),Fn())}function ni(S){if(!r.value)return;const O=t.value;O&&O.contains(S.target)||en()}mo(()=>{Ai(),k(),_e(),h(),window.addEventListener("pointerdown",ni,!0),Ze=0,H=requestAnimationFrame(Ce)}),_o(()=>{ce=!0,H&&cancelAnimationFrame(H),H=null,clearTimeout(ye),window.removeEventListener("pointerdown",ni,!0),j&&j.disconnect(),j=null,V&&V.disconnect(),V=null,he(),bt(),_&&F&&(F.remove(_),_.traverse(S=>{S.isMesh&&(S.geometry&&S.geometry.dispose(),(Array.isArray(S.material)?S.material:[S.material]).forEach(W=>{W&&(W.map&&W.map.dispose(),W.dispose())}))}),_=null),D&&(D=null),Y&&F&&(F.remove(Y),Y.geometry.dispose(),X&&X.map&&X.map.dispose(),X&&X.dispose(),Y=null,X=null),y&&(y.dispose(),y.forceContextLoss(),y.domElement.remove(),y=null),F=null,P=null,ge=!1;for(const S of Object.keys(We))delete We[S];ot.length=0,st.length=0,re.length=0,Pe=null});function Ai(){F=new cc,P=new Ln(Pa,1,.2,20),P.position.set(0,.8,3.2),y=new up({alpha:!0,antialias:!0,powerPreference:"high-performance"}),y.setSize(200,200),y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.setClearColor(0,0),y.outputColorSpace=_n,y.toneMapping=Ft,y.shadowMap.enabled=!1,n.value&&n.value.appendChild(y.domElement),F.add(new lc(16774894,9411512,1.15));const S=new di(16775408,2.1);S.position.set(1.2,2.4,3.2),F.add(S);const O=new di(13623551,.75);O.position.set(-2,1,1.8),F.add(O);const W=new di(16777215,1.3);W.position.set(-.6,1.8,-2.6),F.add(W)}function h(){n.value&&(j=new ResizeObserver(()=>U()),j.observe(n.value),"IntersectionObserver"in window&&(V=new IntersectionObserver(S=>{S.forEach(O=>{ue=O.isIntersecting,Ze=0})},{rootMargin:"120px 0px"}),V.observe(n.value)))}function U(){if(!n.value||!y||!P)return;const S=n.value.getBoundingClientRect(),O=Math.max(1,Math.round(S.width)),W=Math.max(1,Math.round(S.height));y.setSize(O,W),P.aspect=O/W,q&&B(q),P.updateProjectionMatrix()}function k(){const S=new hp;uc().then(O=>{if(!ce)try{S.parse(O,"",W=>{if(!ce)try{G(W)}catch(R){pe(R)}},pe)}catch{pe()}}).catch(O=>{ce||pe()})}function G(S){D=S.scene,D.updateMatrixWorld(!0),_=new Pn,x=new Pn,te=new Pn,_.add(x),x.add(te),te.add(D),F.add(_),D.traverse(Q=>{if(Q.isBone&&g.includes(Q.name)){const ee=new wt;Q.getWorldQuaternion(ee),We[Q.name]={node:Q,rest:Q.quaternion.clone(),B:ee,conjB:ee.clone().invert()}}if(Q.isSkinnedMesh){Q.frustumCulled=!1;const ee=Q.morphTargetDictionary;ee&&(ee.blink!==void 0&&ot.push({mesh:Q,index:ee.blink}),ee.smile!==void 0&&st.push({mesh:Q,index:ee.smile})),(Array.isArray(Q.material)?Q.material:[Q.material]).forEach(Me=>{Me&&("roughness"in Me&&(Me.roughness=Math.max(Me.roughness,.82)),"metalness"in Me&&(Me.metalness=0))})}});const O=new ro;D.traverse(Q=>{Q.isMesh&&Q.geometry&&(Q.geometry.boundingBox||Q.geometry.computeBoundingBox(),Q.geometry.boundingBox&&O.union(Q.geometry.boundingBox))}),O.isEmpty()&&O.set(new Ve(-.34,0,-.34),new Ve(.34,1.46,.34)),q={top:O.max.y+.15,bottom:O.min.y-.03,centerX:(O.min.x+O.max.x)/2,halfWidth:Math.max(Math.abs(O.min.x),Math.abs(O.max.x))+.06};const W=document.createElement("canvas");W.width=W.height=128;const R=W.getContext("2d"),I=R.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"rgba(22, 26, 42, 0.62)"),I.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),I.addColorStop(1,"rgba(22, 26, 42, 0)"),R.fillStyle=I,R.fillRect(0,0,128,128),X=new hn({map:new fc(W),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),Y=new Ot(new er(.8,.8),X),Y.rotation.x=-Math.PI/2,Y.position.set(.01,O.min.y+.004,.03),F.add(Y),U(),Xe=0,Ye=0,qe=0,Ge=0,rt=0,b=0,nt=0,Ie=0,Ne=0,s=1.2+Math.random()*1.8,J=3+Math.random()*2.5,ge=!0,dt(0),y.render(F,P),i.value=!1}function B(S){const O=(S.top-S.bottom)/2,W=(S.top+S.bottom)/2,R=Math.tan(no.degToRad(Pa)/2),I=P.aspect||1,ee=Math.max(O/R,S.halfWidth/(R*I))*1.02;P.position.set(S.centerX,W,ee),P.lookAt(S.centerX,W,0),P.near=Math.max(.2,ee-1.6),P.far=ee+4}function pe(S){ce||(i.value=!1,a.value="角色模型加载失败，请刷新重试")}function _e(){const S=y.domElement;S.style.touchAction="none",De={pointerdown:O=>{if(!r.value&&!(O.pointerType==="mouse"&&O.button!==0)){$=!0,se=0,fe=performance.now(),nt=0,Oe={x:O.clientX,y:O.clientY};try{S.setPointerCapture(O.pointerId)}catch{}}},pointermove:O=>{if(ge){if($){const W=O.clientX-Oe.x,R=O.clientY-Oe.y;se+=Math.abs(W)+Math.abs(R),nt=W*.007,Ie+=nt,Oe={x:O.clientX,y:O.clientY}}else if(O.pointerType==="mouse"){const W=S.getBoundingClientRect();if(W.width<=0||W.height<=0)return;Xe=de((O.clientX-(W.left+W.width/2))/(W.width/2),-1,1),Ye=de(-(O.clientY-(W.top+W.height/2))/(W.height/2),-1,1)}}},pointerup:O=>{if($){$=!1;try{S.releasePointerCapture(O.pointerId)}catch{}se<7&&performance.now()-fe<500&&Fn()}},pointercancel:()=>{$=!1},pointerenter:O=>{O.pointerType},pointerleave:()=>{$=!1,Xe=0,Ye=0}},Object.entries(De).forEach(([O,W])=>S.addEventListener(O,W))}function he(){if(!De||!y){De=null;return}const S=y.domElement;Object.entries(De).forEach(([O,W])=>S.removeEventListener(O,W)),De=null}const be=new wt,Le=new wt,He=new wt,ke=new wt,we=new wt;function et(S){if(r.value){const W=o.value;if(W>=0){const R=M[W].mid*m;qe=de(Math.cos(R)*.95,-1,1),Ge=de(-Math.sin(R)*.85+.12,-1,1)}else qe=0,Ge=.12}else qe=Xe,Ge=Ye;const O=S>0?1-Math.exp(-9*S):0;rt+=(qe-rt)*O,b+=(Ge-b)*O,ft+=((r.value?1:0)-ft)*(S>0?1-Math.exp(-8*S):0)}function dt(S){et(S),ei(S),xe.sampleFn($e,S,xe);const O=oe;O.reset(),Ae(O,xe.out,1);let W=0;for(const I of re)I.sampleFn(I.t,S,I),Ae(O,I.out,I.weight),I.spin&&!I.fading&&(W+=I.out.ex.yaw);!$&&Math.abs(nt)>4e-4&&(Ie+=nt*(S*60)),nt*=Math.pow(.88,S*60),Math.abs(nt)<4e-4&&(nt=0);const R=S>0?1-Math.exp(-6*S):1;Ne+=(Ie-Ne)*R,ut(O),tt(O),St(O,W)}function ut(S){for(let O=0;O<p;O++){const W=We[g[O]];if(!W)continue;const R=S.b[O*3],I=S.b[O*3+1],Q=S.b[O*3+2];if(R===0&&I===0&&Q===0){W.node.quaternion.copy(W.rest);continue}be.setFromAxisAngle(T,R),Le.setFromAxisAngle(N,I),He.setFromAxisAngle(d,Q),ke.copy(be).multiply(Le).multiply(He),we.copy(W.conjB).multiply(ke).multiply(W.B),W.node.quaternion.copy(W.rest).multiply(we)}}function tt(S){const O=de(S.ex.smile,0,1),W=de(S.ex.suppress,0,1),R=de(ch+S.ex.autoBlink*(1-W)+S.ex.blink,0,1);for(const I of ot)I.mesh.morphTargetInfluences&&(I.mesh.morphTargetInfluences[I.index]=R);for(const I of st)I.mesh.morphTargetInfluences&&(I.mesh.morphTargetInfluences[I.index]=O)}function St(S,O){const W=1+de(S.ex.stretch,-.15,.15);if(_.position.y=S.ex.rootY,x.scale.set(1/Math.sqrt(W),W,1/Math.sqrt(W)),te.rotation.y=Ne+O,Y&&X){const R=de(S.ex.rootY/.16,0,1);Y.scale.setScalar(1-R*.3),X.opacity=.36*(1-R*.55)}}function Ce(S){H=requestAnimationFrame(Ce),Ze||(Ze=S);const O=Math.min(Math.max((S-Ze)/1e3,0),.05);Ze=S,!(!y||!F||!P)&&(!ue||typeof document<"u"&&document.hidden||($e+=O,ge&&dt(O),y.render(F,P)))}function bt(){Ue&&typeof window<"u"&&window.__VRoidViewer===Ue&&delete window.__VRoidViewer,Ue=null}return(S,O)=>(qt(),rn("div",{ref_key:"container",ref:n,class:ai(["vroid-viewer",{"is-ready":!i.value&&!a.value,"wheel-open":r.value,"has-caption":!!c.value}]),role:"button",tabindex:"0","aria-label":r.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":r.value,onKeydown:Ti},[i.value?(qt(),rn("div",$p,[...O[0]||(O[0]=[Ct("div",{class:"spinner"},null,-1),Ct("p",null,"加载模型中...",-1)])])):ii("",!0),a.value?(qt(),rn("div",Zp,[O[1]||(O[1]=Ct("p",null,"模型加载失败",-1)),Ct("p",jp,ri(a.value),1)])):ii("",!0),ar(vo,{name:"caption"},{default:go(()=>[c.value?(qt(),rn("div",Qp,ri(c.value),1)):ii("",!0)]),_:1}),!i.value&&!a.value?(qt(),rn("div",Jp,"点我互动 · 拖拽旋转")):ii("",!0),Ct("div",{class:ai(["wheel-layer",{open:r.value}]),"aria-hidden":!r.value},[Ct("div",{ref_key:"wheelEl",ref:t,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[O[3]||(O[3]=Ct("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(qt(),rn(or,null,sr(M,(W,R)=>Ct("button",{key:W.id,type:"button",class:ai(["sector",{hot:o.value===R}]),role:"menuitem","aria-label":W.label+"："+W.caption,tabindex:r.value?0:-1,style:Eo({clipPath:W.clip,"--mx":W.mx+"px","--my":W.my+"px","--d":R*42+"ms","--i":R}),onPointerenter:I=>ti(R),onFocus:I=>ti(R),onBlur:I=>xi(R),onClick:cr(I=>Mi(W.id),["stop"])},[O[2]||(O[2]=Ct("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),Ct("span",nh,[(qt(),So(xo(W.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),Ct("span",ih,ri(W.label),1)])],46,th)),64)),(qt(),rn("svg",rh,[(qt(),rn(or,null,sr(M,(W,R)=>Ct("path",{key:W.id,d:W.rim,class:ai(["rim-wedge",{hot:o.value===R}])},null,10,ah)),64))])),Ct("button",{type:"button",class:"hub","aria-label":"关闭动作转盘",tabindex:r.value?0:-1,onClick:cr(en,["stop"])},[ar(Mo(vc),{size:23,"stroke-width":1.75,class:"hub-paw","aria-hidden":"true"}),Ct("span",sh,ri(o.value>=0?M[o.value].label:"动作"),1)],8,oh)],512)],10,eh)],42,qp))}},gh=dc(dh,[["__scopeId","data-v-79968a1f"]]);export{gh as default};
