import{r as qt,o as so,e as co,f as $t,x as Wt,E as Zn,j as ji,g as Tt,v as jn,k as lo,T as fo,F as Qi,A as Ji,l as er,t as uo,m as Qn,C as po,M as ho,u as mo,n as _o}from"./vendor-1DyqL0BI.js";import{al as Bt,aC as go,N as Ut,d as fn,h as Rt,a as Je,j as Ma,i as Vt,a0 as He,aB as vo,f as lt,w as at,a4 as tr,c as Ta,W as nr,d0 as Ht,b as ut,aH as Qt,H as tn,D as Gt,B as Ct,k as An,a6 as Lt,d1 as Eo,cu as Vn,cv as ir,d2 as So,ab as Nt,ac as zi,G as ct,ag as xo,V as St,ai as xn,aj as Mo,av as vi,g as zt,ao as Sn,ap as Rn,am as Bn,an as dn,J as oi,cw as To,a8 as Ao,X as Gn,L as Et,a9 as si,Z as En,bg as rr,aU as Ro,aV as bo,ar as wn,d3 as Co,d4 as Lo,d5 as Po,d6 as wo,aW as Do,aX as Io,aY as Uo,aZ as No,a_ as yo,a$ as Fo,b0 as Oo,b1 as Bo,b2 as Go,b3 as Ho,as as Vo,aF as Aa,aG as ci,aI as ti,aJ as Nn,aK as Ra,U as Xt,aL as ko,aM as Wo,K as Xi,aN as zo,O as Ki,aO as Xo,aP as Ko,aQ as Yo,aA as qo,I as je,d7 as $o,d8 as Zo,d9 as Yt,ct as ln,P as ni,Q as jo,a2 as Kt,l as yn,aS as Jt,$ as Qo,bw as ba,bv as Ca,bu as La,bq as li,bk as Pa,bl as wa,da as Da,ak as Yi,bm as Jo,bn as es,bo as ts,bp as ns,aE as Ia,br as is,bs as rs,bt as as,bx as Ei,by as Si,bz as xi,bA as Mi,bB as ar,bC as or,bD as sr,bE as cr,bF as lr,bG as fr,bH as dr,bI as ur,bJ as pr,bK as hr,bL as mr,bM as _r,bN as gr,bO as vr,bP as Er,bQ as Sr,bR as xr,bS as Mr,bT as Tr,bU as Ar,bV as Rr,bW as br,bX as Cr,bY as Lr,bZ as Pr,b_ as wr,db as Dr,dc as Ir,b$ as Ur,c0 as Nr,c1 as yr,c2 as Fr,bc as os,bd as ss,be as cs,bf as ls,bh as fs,bi as ds,bj as us,b4 as ps,b5 as Or,b6 as hs,bb as ii,aq as ms,b8 as Br,b9 as Gr,ba as Hr,cV as Ua,dd as _s,de as At,ay as fi,cm as gs,cq as vs,df as Na,cU as qi,dg as Oi,a1 as ya,C as Fa,cX as Es,dh as Oa,E as Ba,z as Ga,y as Ha,x as Va,v as ka,u as Wa,aT as Vr,aR as za,aw as Ti,ax as Ai,cx as Ss,cy as xs,di as kr,dj as Ms,ch as Hn,ci as bn,M as cn,dk as Ts,dl as As,ad as Rs,ae as bs,af as Cs,T as Bi,cR as Ls,cQ as Ps,cP as ws,dm as Ds,dn as Gi,dp as Xa,dq as Is,dr as On,ds as Ka,c5 as kt,r as Us,o as Ns,p as ri,dt as ys,au as jt,a5 as Fs,cj as Ya,cY as Os,du as Bs,cW as Gs,cc as Hs,aa as Ri,ca as Vs,c4 as qa,dv as ks,dw as Ws,dx as zs,dy as Xs,dz as Ks,dA as Ys,dB as Mn,cf as $a,dC as qs,dD as $s,dE as Zs,dF as js,dG as Za,cr as Qs,dH as Wr,dI as zr,dJ as Xr,dK as Js,dL as ja,cl as ec,e as tc,s as nc,dM as ic}from"./three.core-DfasspJs.js";import{_ as rc,p as ac}from"./index-CVxgB-zz.js";import{A as oc,S as sc,R as cc,F as lc,H as fc,b as dc}from"./lucide-DwW-B9o2.js";import"./aos-B5LL9sPA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qa(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function uc(e){const n=new WeakMap;function t(c,f){const u=c.array,m=c.usage,g=u.byteLength,p=e.createBuffer();e.bindBuffer(f,p),e.bufferData(f,u,m),c.onUploadCallback();let E;if(u instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)E=e.HALF_FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)E=e.SHORT;else if(u instanceof Uint32Array)E=e.UNSIGNED_INT;else if(u instanceof Int32Array)E=e.INT;else if(u instanceof Int8Array)E=e.BYTE;else if(u instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:E,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,f,u){const m=f.array,g=f.updateRanges;if(e.bindBuffer(u,c),g.length===0)e.bufferSubData(u,0,m);else{g.sort((E,A)=>E.start-A.start);let p=0;for(let E=1;E<g.length;E++){const A=g[p],y=g[E];y.start<=A.start+A.count+1?A.count=Math.max(A.count,y.start+y.count-A.start):(++p,g[p]=y)}g.length=p+1;for(let E=0,A=g.length;E<A;E++){const y=g[E];e.bufferSubData(u,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f&&(e.deleteBuffer(f.buffer),n.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=n.get(c);(!m||m.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=n.get(c);if(u===void 0)n.set(c,t(c,f));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,f),u.version=c.version}}return{get:a,remove:r,update:o}}var pc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hc=`#ifdef USE_ALPHAHASH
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
#endif`,mc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_c=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ec=`#ifdef USE_AOMAP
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
#endif`,Sc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xc=`#ifdef USE_BATCHING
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
#endif`,Mc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ac=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bc=`#ifdef USE_IRIDESCENCE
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
#endif`,Cc=`#ifdef USE_BUMPMAP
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
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ic=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fc=`#define PI 3.141592653589793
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
} // validated`,Oc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bc=`vec3 transformedNormal = objectNormal;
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
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wc="gl_FragColor = linearToOutputTexel( gl_FragColor );",zc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xc=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yc=`#ifdef USE_ENVMAP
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
#endif`,qc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,Zc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,el=`#ifdef USE_GRADIENTMAP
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
}`,tl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rl=`uniform bool receiveShadow;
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
#endif`,al=`#ifdef USE_ENVMAP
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
#endif`,ol=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fl=`PhysicalMaterial material;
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
#endif`,dl=`uniform sampler2D dfgLUT;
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
}`,ul=`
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
#endif`,pl=`#if defined( RE_IndirectDiffuse )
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
#endif`,hl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,El=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ml=`#if defined( USE_POINTS_UV )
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
#endif`,Tl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Al=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ll=`#ifdef USE_MORPHTARGETS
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
#endif`,Pl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ul=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yl=`#ifdef USE_NORMALMAP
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
#endif`,Fl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ol=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ql=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jl=`float getShadowMask() {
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
}`,Ql=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jl=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Sf=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,Mf=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,bf=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Pf=`#define LAMBERT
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
}`,wf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,If=`#define MATCAP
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
}`,Uf=`#define NORMAL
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
}`,Nf=`#define NORMAL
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
}`,yf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Bf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Hf=`#define TOON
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
}`,Vf=`uniform float size;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,zf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:pc,alphahash_pars_fragment:hc,alphamap_fragment:mc,alphamap_pars_fragment:_c,alphatest_fragment:gc,alphatest_pars_fragment:vc,aomap_fragment:Ec,aomap_pars_fragment:Sc,batching_pars_vertex:xc,batching_vertex:Mc,begin_vertex:Tc,beginnormal_vertex:Ac,bsdfs:Rc,iridescence_fragment:bc,bumpmap_pars_fragment:Cc,clipping_planes_fragment:Lc,clipping_planes_pars_fragment:Pc,clipping_planes_pars_vertex:wc,clipping_planes_vertex:Dc,color_fragment:Ic,color_pars_fragment:Uc,color_pars_vertex:Nc,color_vertex:yc,common:Fc,cube_uv_reflection_fragment:Oc,defaultnormal_vertex:Bc,displacementmap_pars_vertex:Gc,displacementmap_vertex:Hc,emissivemap_fragment:Vc,emissivemap_pars_fragment:kc,colorspace_fragment:Wc,colorspace_pars_fragment:zc,envmap_fragment:Xc,envmap_common_pars_fragment:Kc,envmap_pars_fragment:Yc,envmap_pars_vertex:qc,envmap_physical_pars_fragment:al,envmap_vertex:$c,fog_vertex:Zc,fog_pars_vertex:jc,fog_fragment:Qc,fog_pars_fragment:Jc,gradientmap_pars_fragment:el,lightmap_pars_fragment:tl,lights_lambert_fragment:nl,lights_lambert_pars_fragment:il,lights_pars_begin:rl,lights_toon_fragment:ol,lights_toon_pars_fragment:sl,lights_phong_fragment:cl,lights_phong_pars_fragment:ll,lights_physical_fragment:fl,lights_physical_pars_fragment:dl,lights_fragment_begin:ul,lights_fragment_maps:pl,lights_fragment_end:hl,logdepthbuf_fragment:ml,logdepthbuf_pars_fragment:_l,logdepthbuf_pars_vertex:gl,logdepthbuf_vertex:vl,map_fragment:El,map_pars_fragment:Sl,map_particle_fragment:xl,map_particle_pars_fragment:Ml,metalnessmap_fragment:Tl,metalnessmap_pars_fragment:Al,morphinstance_vertex:Rl,morphcolor_vertex:bl,morphnormal_vertex:Cl,morphtarget_pars_vertex:Ll,morphtarget_vertex:Pl,normal_fragment_begin:wl,normal_fragment_maps:Dl,normal_pars_fragment:Il,normal_pars_vertex:Ul,normal_vertex:Nl,normalmap_pars_fragment:yl,clearcoat_normal_fragment_begin:Fl,clearcoat_normal_fragment_maps:Ol,clearcoat_pars_fragment:Bl,iridescence_pars_fragment:Gl,opaque_fragment:Hl,packing:Vl,premultiplied_alpha_fragment:kl,project_vertex:Wl,dithering_fragment:zl,dithering_pars_fragment:Xl,roughnessmap_fragment:Kl,roughnessmap_pars_fragment:Yl,shadowmap_pars_fragment:ql,shadowmap_pars_vertex:$l,shadowmap_vertex:Zl,shadowmask_pars_fragment:jl,skinbase_vertex:Ql,skinning_pars_vertex:Jl,skinning_vertex:ef,skinnormal_vertex:tf,specularmap_fragment:nf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:sf,transmission_pars_fragment:cf,uv_pars_fragment:lf,uv_pars_vertex:ff,uv_vertex:df,worldpos_vertex:uf,background_vert:pf,background_frag:hf,backgroundCube_vert:mf,backgroundCube_frag:_f,cube_vert:gf,cube_frag:vf,depth_vert:Ef,depth_frag:Sf,distance_vert:xf,distance_frag:Mf,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:bf,meshbasic_vert:Cf,meshbasic_frag:Lf,meshlambert_vert:Pf,meshlambert_frag:wf,meshmatcap_vert:Df,meshmatcap_frag:If,meshnormal_vert:Uf,meshnormal_frag:Nf,meshphong_vert:yf,meshphong_frag:Ff,meshphysical_vert:Of,meshphysical_frag:Bf,meshtoon_vert:Gf,meshtoon_frag:Hf,points_vert:Vf,points_frag:kf,shadow_vert:Wf,shadow_frag:zf,sprite_vert:Xf,sprite_frag:Kf},_e={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ot={basic:{uniforms:At([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:At([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:At([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:At([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:At([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Je(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:At([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:At([_e.points,_e.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:At([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:At([_e.common,_e.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:At([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:At([_e.sprite,_e.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:At([_e.common,_e.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:At([_e.lights,_e.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Ot.physical={uniforms:At([Ot.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Jn={r:0,b:0,g:0},rn=new ya,Yf=new Vt;function qf(e,n,t,i,a,r){const o=new Je(0);let c=a===!0?0:1,f,u,m=null,g=0,p=null;function E(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){const R=M.backgroundBlurriness>0;C=n.get(C,R)}return C}function A(M){let C=!1;const R=E(M);R===null?d(o,c):R&&R.isColor&&(d(R,1),C=!0);const F=e.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(M,C){const R=E(C);R&&(R.isCubeTexture||R.mapping===fi)?(u===void 0&&(u=new Nt(new qi(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Oi(Ot.backgroundCube.uniforms),vertexShader:Ot.backgroundCube.vertexShader,fragmentShader:Ot.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),rn.copy(C.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(rn)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==ct,(m!==R||g!==R.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,m=R,g=R.version,p=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(f===void 0&&(f=new Nt(new Yi(2,2),new Yt({name:"BackgroundMaterial",uniforms:Oi(Ot.background.uniforms),vertexShader:Ot.background.vertexShader,fragmentShader:Ot.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=R,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=ut.getTransfer(R.colorSpace)!==ct,R.matrixAutoUpdate===!0&&R.updateMatrix(),f.material.uniforms.uvTransform.value.copy(R.matrix),(m!==R||g!==R.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,m=R,g=R.version,p=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null))}function d(M,C){M.getRGB(Jn,Na(e)),t.buffers.color.setClear(Jn.r,Jn.g,Jn.b,C,r)}function l(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),c=C,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:A,addToRenderList:y,dispose:l}}function $f(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null);let r=a,o=!1;function c(I,$,q,K,Q){let z=!1;const k=g(I,K,q,$);r!==k&&(r=k,u(r.object)),z=E(I,K,q,Q),z&&A(I,K,q,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,R(I,$,q,K),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function f(){return e.createVertexArray()}function u(I){return e.bindVertexArray(I)}function m(I){return e.deleteVertexArray(I)}function g(I,$,q,K){const Q=K.wireframe===!0;let z=i[$.id];z===void 0&&(z={},i[$.id]=z);const k=I.isInstancedMesh===!0?I.id:0;let ce=z[k];ce===void 0&&(ce={},z[k]=ce);let de=ce[q.id];de===void 0&&(de={},ce[q.id]=de);let Le=de[Q];return Le===void 0&&(Le=p(f()),de[Q]=Le),Le}function p(I){const $=[],q=[],K=[];for(let Q=0;Q<t;Q++)$[Q]=0,q[Q]=0,K[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:q,attributeDivisors:K,object:I,attributes:{},index:null}}function E(I,$,q,K){const Q=r.attributes,z=$.attributes;let k=0;const ce=q.getAttributes();for(const de in ce)if(ce[de].location>=0){const Ue=Q[de];let ve=z[de];if(ve===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),Ue===void 0||Ue.attribute!==ve||ve&&Ue.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==K}function A(I,$,q,K){const Q={},z=$.attributes;let k=0;const ce=q.getAttributes();for(const de in ce)if(ce[de].location>=0){let Ue=z[de];Ue===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(Ue=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(Ue=I.instanceColor));const ve={};ve.attribute=Ue,Ue&&Ue.data&&(ve.data=Ue.data),Q[de]=ve,k++}r.attributes=Q,r.attributesNum=k,r.index=K}function y(){const I=r.newAttributes;for(let $=0,q=I.length;$<q;$++)I[$]=0}function d(I){l(I,0)}function l(I,$){const q=r.newAttributes,K=r.enabledAttributes,Q=r.attributeDivisors;q[I]=1,K[I]===0&&(e.enableVertexAttribArray(I),K[I]=1),Q[I]!==$&&(e.vertexAttribDivisor(I,$),Q[I]=$)}function M(){const I=r.newAttributes,$=r.enabledAttributes;for(let q=0,K=$.length;q<K;q++)$[q]!==I[q]&&(e.disableVertexAttribArray(q),$[q]=0)}function C(I,$,q,K,Q,z,k){k===!0?e.vertexAttribIPointer(I,$,q,Q,z):e.vertexAttribPointer(I,$,q,K,Q,z)}function R(I,$,q,K){y();const Q=K.attributes,z=q.getAttributes(),k=$.defaultAttributeValues;for(const ce in z){const de=z[ce];if(de.location>=0){let Le=Q[ce];if(Le===void 0&&(ce==="instanceMatrix"&&I.instanceMatrix&&(Le=I.instanceMatrix),ce==="instanceColor"&&I.instanceColor&&(Le=I.instanceColor)),Le!==void 0){const Ue=Le.normalized,ve=Le.itemSize,We=n.get(Le);if(We===void 0)continue;const ot=We.buffer,st=We.type,Z=We.bytesPerElement,oe=st===e.INT||st===e.UNSIGNED_INT||Le.gpuType===Ia;if(Le.isInterleavedBufferAttribute){const le=Le.data,Fe=le.stride,De=Le.offset;if(le.isInstancedInterleavedBuffer){for(let ye=0;ye<de.locationSize;ye++)l(de.location+ye,le.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ye=0;ye<de.locationSize;ye++)d(de.location+ye);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let ye=0;ye<de.locationSize;ye++)C(de.location+ye,ve/de.locationSize,st,Ue,Fe*Z,(De+ve/de.locationSize*ye)*Z,oe)}else{if(Le.isInstancedBufferAttribute){for(let le=0;le<de.locationSize;le++)l(de.location+le,Le.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let le=0;le<de.locationSize;le++)d(de.location+le);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let le=0;le<de.locationSize;le++)C(de.location+le,ve/de.locationSize,st,Ue,ve*Z,ve/de.locationSize*le*Z,oe)}}else if(k!==void 0){const Ue=k[ce];if(Ue!==void 0)switch(Ue.length){case 2:e.vertexAttrib2fv(de.location,Ue);break;case 3:e.vertexAttrib3fv(de.location,Ue);break;case 4:e.vertexAttrib4fv(de.location,Ue);break;default:e.vertexAttrib1fv(de.location,Ue)}}}}M()}function F(){S();for(const I in i){const $=i[I];for(const q in $){const K=$[q];for(const Q in K){const z=K[Q];for(const k in z)m(z[k].object),delete z[k];delete K[Q]}}delete i[I]}}function P(I){if(i[I.id]===void 0)return;const $=i[I.id];for(const q in $){const K=$[q];for(const Q in K){const z=K[Q];for(const k in z)m(z[k].object),delete z[k];delete K[Q]}}delete i[I.id]}function N(I){for(const $ in i){const q=i[$];for(const K in q){const Q=q[K];if(Q[I.id]===void 0)continue;const z=Q[I.id];for(const k in z)m(z[k].object),delete z[k];delete Q[I.id]}}}function _(I){for(const $ in i){const q=i[$],K=I.isInstancedMesh===!0?I.id:0,Q=q[K];if(Q!==void 0){for(const z in Q){const k=Q[z];for(const ce in k)m(k[ce].object),delete k[ce];delete Q[z]}delete q[K],Object.keys(q).length===0&&delete i[$]}}}function S(){ee(),o=!0,r!==a&&(r=a,u(r.object))}function ee(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:S,resetDefaultState:ee,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfObject:_,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:d,disableUnusedAttributes:M}}function Zf(e,n,t){let i;function a(u){i=u}function r(u,m){e.drawArrays(i,u,m),t.update(m,i,1)}function o(u,m,g){g!==0&&(e.drawArraysInstanced(i,u,m,g),t.update(m,i,g))}function c(u,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,m,0,g);let E=0;for(let A=0;A<g;A++)E+=m[A];t.update(E,i,1)}function f(u,m,g,p){if(g===0)return;const E=n.get("WEBGL_multi_draw");if(E===null)for(let A=0;A<u.length;A++)o(u[A],m[A],p[A]);else{E.multiDrawArraysInstancedWEBGL(i,u,0,m,0,p,0,g);let A=0;for(let y=0;y<g;y++)A+=m[y]*p[y];t.update(A,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function jf(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(N){return!(N!==zt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const _=N===tn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==Bt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Jt&&!_)}function f(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const m=f(u);m!==u&&(at("WebGLRenderer:",u,"not supported, using",m,"instead."),u=m);const g=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:E,maxVertexTextures:A,maxTextureSize:y,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:R,maxSamples:F,samples:P}}function Qf(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new qo,c=new je,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){const E=g.length!==0||p||i!==0||a;return a=p,i=g.length,E},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=m(g,p,0)},this.setState=function(g,p,E){const A=g.clippingPlanes,y=g.clipIntersection,d=g.clipShadows,l=e.get(g);if(!a||A===null||A.length===0||r&&!d)r?m(null):u();else{const M=r?0:i,C=M*4;let R=l.clippingState||null;f.value=R,R=m(A,p,C,E);for(let F=0;F!==C;++F)R[F]=t[F];l.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(g,p,E,A){const y=g!==null?g.length:0;let d=null;if(y!==0){if(d=f.value,A!==!0||d===null){const l=E+y*4,M=p.matrixWorldInverse;c.getNormalMatrix(M),(d===null||d.length<l)&&(d=new Float32Array(l));for(let C=0,R=E;C!==y;++C,R+=4)o.copy(g[C]).applyMatrix4(M,c),o.normal.toArray(d,R),d[R+3]=o.constant}f.value=d,f.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,d}}const en=4,Kr=[.125,.215,.35,.446,.526,.582],sn=20,Jf=256,Dn=new zi,Yr=new Je;let bi=null,Ci=0,Li=0,Pi=!1;const ed=new He;class qr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=ed}=r;bi=this._renderer.getRenderTarget(),Ci=this._renderer.getActiveCubeFace(),Li=this._renderer.getActiveMipmapLevel(),Pi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,i,a,f,c),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(bi,Ci,Li),this._renderer.xr.enabled=Pi,n.scissorTest=!1,_n(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Hn||n.mapping===bn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),bi=this._renderer.getRenderTarget(),Ci=this._renderer.getActiveCubeFace(),Li=this._renderer.getActiveMipmapLevel(),Pi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:tn,format:zt,colorSpace:Lt,depthBuffer:!1},a=$r(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$r(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=td(r)),this._blurMaterial=id(r,n,t),this._ggxMaterial=nd(r,n,t)}return a}_compileMaterial(n){const t=new Nt(new Vn,n);this._renderer.compile(t,Dn)}_sceneToCubeUV(n,t,i,a,r){const f=new xn(90,1,t,i),u=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,E=g.toneMapping;g.getClearColor(Yr),g.toneMapping=Ut,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Nt(new qi,new cn({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,d=y.material;let l=!1;const M=n.background;M?M.isColor&&(d.color.copy(M),n.background=null,l=!0):(d.color.copy(Yr),l=!0);for(let C=0;C<6;C++){const R=C%3;R===0?(f.up.set(0,u[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x+m[C],r.y,r.z)):R===1?(f.up.set(0,0,u[C]),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y+m[C],r.z)):(f.up.set(0,u[C],0),f.position.set(r.x,r.y,r.z),f.lookAt(r.x,r.y,r.z+m[C]));const F=this._cubeSize;_n(a,R*F,C>2?F:0,F,F),g.setRenderTarget(a),l&&g.render(y,f),g.render(n,f)}g.toneMapping=E,g.autoClear=p,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===Hn||n.mapping===bn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=jr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zr());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const f=this._cubeSize;_n(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,Dn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const f=o.uniforms,u=i/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),g=Math.sqrt(u*u-m*m),p=0+u*1.25,E=g*p,{_lodMax:A}=this,y=this._sizeLods[i],d=3*y*(i>A-en?i-A+en:0),l=4*(this._cubeSize-y);f.envMap.value=n.texture,f.roughness.value=E,f.mipInt.value=A-t,_n(r,d,l,3*y,2*y),a.setRenderTarget(r),a.render(c,Dn),f.envMap.value=r.texture,f.roughness.value=0,f.mipInt.value=A-i,_n(n,d,l,3*y,2*y),a.setRenderTarget(n),a.render(c,Dn)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&lt("blur direction must be either latitudinal or longitudinal!");const m=3,g=this._lodMeshes[a];g.material=u;const p=u.uniforms,E=this._sizeLods[i]-1,A=isFinite(r)?Math.PI/(2*E):2*Math.PI/(2*sn-1),y=r/A,d=isFinite(r)?1+Math.floor(m*y):sn;d>sn&&at(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${sn}`);const l=[];let M=0;for(let N=0;N<sn;++N){const _=N/y,S=Math.exp(-_*_/2);l.push(S),N===0?M+=S:N<d&&(M+=2*S)}for(let N=0;N<l.length;N++)l[N]=l[N]/M;p.envMap.value=n.texture,p.samples.value=d,p.weights.value=l,p.latitudinal.value=o==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:C}=this;p.dTheta.value=A,p.mipInt.value=C-i;const R=this._sizeLods[a],F=3*R*(a>C-en?a-C+en:0),P=4*(this._cubeSize-R);_n(t,F,P,3*R,2*R),f.setRenderTarget(t),f.render(g,Dn)}}function td(e){const n=[],t=[],i=[];let a=e;const r=e-en+1+Kr.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let f=1/c;o>e-en?f=Kr[o-e+en-1]:o===0&&(f=0),t.push(f);const u=1/(c-2),m=-u,g=1+u,p=[m,m,g,m,g,g,m,m,g,g,m,g],E=6,A=6,y=3,d=2,l=1,M=new Float32Array(y*A*E),C=new Float32Array(d*A*E),R=new Float32Array(l*A*E);for(let P=0;P<E;P++){const N=P%3*2/3-1,_=P>2?0:-1,S=[N,_,0,N+2/3,_,0,N+2/3,_+1,0,N,_,0,N+2/3,_+1,0,N,_+1,0];M.set(S,y*A*P),C.set(p,d*A*P);const ee=[P,P,P,P,P,P];R.set(ee,l*A*P)}const F=new Vn;F.setAttribute("position",new ln(M,y)),F.setAttribute("uv",new ln(C,d)),F.setAttribute("faceIndex",new ln(R,l)),i.push(new Nt(F,null)),a>en&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function $r(e,n,t){const i=new Ht(e,n,t);return i.texture.mapping=fi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _n(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function nd(e,n,t){return new Yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jf,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:di(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function id(e,n,t){const i=new Float32Array(sn),a=new He(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:sn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:di(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function Zr(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:di(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function jr(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function di(){return`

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
	`}class Ja extends Ht{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Fa(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new qi(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Oi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:Kt});r.uniforms.tEquirect.value=t;const o=new Nt(a,r),c=t.minFilter;return t.minFilter===Qt&&(t.minFilter=Et),new Es(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function rd(e){let n=new WeakMap,t=new WeakMap,i=null;function a(p,E=!1){return p==null?null:E?o(p):r(p)}function r(p){if(p&&p.isTexture){const E=p.mapping;if(E===Ti||E===Ai)if(n.has(p)){const A=n.get(p).texture;return c(A,p.mapping)}else{const A=p.image;if(A&&A.height>0){const y=new Ja(A.height);return y.fromEquirectangularTexture(e,p),n.set(p,y),p.addEventListener("dispose",u),c(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const E=p.mapping,A=E===Ti||E===Ai,y=E===Hn||E===bn;if(A||y){let d=t.get(p);const l=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==l)return i===null&&(i=new qr(e)),d=A?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const M=p.image;return A&&M&&M.height>0||y&&M&&f(M)?(i===null&&(i=new qr(e)),d=A?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",m),d.texture):null}}}return p}function c(p,E){return E===Ti?p.mapping=Hn:E===Ai&&(p.mapping=bn),p}function f(p){let E=0;const A=6;for(let y=0;y<A;y++)p[y]!==void 0&&E++;return E===A}function u(p){const E=p.target;E.removeEventListener("dispose",u);const A=n.get(E);A!==void 0&&(n.delete(E),A.dispose())}function m(p){const E=p.target;E.removeEventListener("dispose",m);const A=t.get(E);A!==void 0&&(t.delete(E),A.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function ad(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Ta("WebGLRenderer: "+i+" extension not supported."),a}}}function od(e,n,t,i){const a={},r=new WeakMap;function o(g){const p=g.target;p.index!==null&&n.remove(p.index);for(const A in p.attributes)n.remove(p.attributes[A]);p.removeEventListener("dispose",o),delete a[p.id];const E=r.get(p);E&&(n.remove(E),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(g,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function f(g){const p=g.attributes;for(const E in p)n.update(p[E],e.ARRAY_BUFFER)}function u(g){const p=[],E=g.index,A=g.attributes.position;let y=0;if(A===void 0)return;if(E!==null){const M=E.array;y=E.version;for(let C=0,R=M.length;C<R;C+=3){const F=M[C+0],P=M[C+1],N=M[C+2];p.push(F,P,P,N,N,F)}}else{const M=A.array;y=A.version;for(let C=0,R=M.length/3-1;C<R;C+=3){const F=C+0,P=C+1,N=C+2;p.push(F,P,P,N,N,F)}}const d=new(A.count>=65535?Ss:xs)(p,1);d.version=y;const l=r.get(g);l&&n.remove(l),r.set(g,d)}function m(g){const p=r.get(g);if(p){const E=g.index;E!==null&&p.version<E.version&&u(g)}else u(g);return r.get(g)}return{get:c,update:f,getWireframeAttribute:m}}function sd(e,n,t){let i;function a(p){i=p}let r,o;function c(p){r=p.type,o=p.bytesPerElement}function f(p,E){e.drawElements(i,E,r,p*o),t.update(E,i,1)}function u(p,E,A){A!==0&&(e.drawElementsInstanced(i,E,r,p*o,A),t.update(E,i,A))}function m(p,E,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,E,0,r,p,0,A);let d=0;for(let l=0;l<A;l++)d+=E[l];t.update(d,i,1)}function g(p,E,A,y){if(A===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<p.length;l++)u(p[l]/o,E[l],y[l]);else{d.multiDrawElementsInstancedWEBGL(i,E,0,r,p,0,y,0,A);let l=0;for(let M=0;M<A;M++)l+=E[M]*y[M];t.update(l,i,1)}}this.setMode=a,this.setIndex=c,this.render=f,this.renderInstances=u,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function cd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function ld(e,n,t){const i=new WeakMap,a=new Rt;function r(o,c,f){const u=o.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0;let p=i.get(c);if(p===void 0||p.count!==g){let S=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const E=c.morphAttributes.position!==void 0,A=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],l=c.morphAttributes.normal||[],M=c.morphAttributes.color||[];let C=0;E===!0&&(C=1),A===!0&&(C=2),y===!0&&(C=3);let R=c.attributes.position.count*C,F=1;R>n.maxTextureSize&&(F=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const P=new Float32Array(R*F*4*g),N=new Ua(P,R,F,g);N.type=Jt,N.needsUpdate=!0;const _=C*4;for(let ee=0;ee<g;ee++){const I=d[ee],$=l[ee],q=M[ee],K=R*F*4*ee;for(let Q=0;Q<I.count;Q++){const z=Q*_;E===!0&&(a.fromBufferAttribute(I,Q),P[K+z+0]=a.x,P[K+z+1]=a.y,P[K+z+2]=a.z,P[K+z+3]=0),A===!0&&(a.fromBufferAttribute($,Q),P[K+z+4]=a.x,P[K+z+5]=a.y,P[K+z+6]=a.z,P[K+z+7]=0),y===!0&&(a.fromBufferAttribute(q,Q),P[K+z+8]=a.x,P[K+z+9]=a.y,P[K+z+10]=a.z,P[K+z+11]=q.itemSize===4?a.w:1)}}p={count:g,texture:N,size:new St(R,F)},i.set(c,p),c.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let E=0;for(let y=0;y<u.length;y++)E+=u[y];const A=c.morphTargetsRelative?1:1-E;f.getUniforms().setValue(e,"morphTargetBaseInfluence",A),f.getUniforms().setValue(e,"morphTargetInfluences",u)}f.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function fd(e,n,t,i,a){let r=new WeakMap;function o(u){const m=a.render.frame,g=u.geometry,p=n.get(u,g);if(r.get(p)!==m&&(n.update(p),r.set(p,m)),u.isInstancedMesh&&(u.hasEventListener("dispose",f)===!1&&u.addEventListener("dispose",f),r.get(u)!==m&&(t.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,m))),u.isSkinnedMesh){const E=u.skeleton;r.get(E)!==m&&(E.update(),r.set(E,m))}return p}function c(){r=new WeakMap}function f(u){const m=u.target;m.removeEventListener("dispose",f),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:c}}const dd={[Wa]:"LINEAR_TONE_MAPPING",[ka]:"REINHARD_TONE_MAPPING",[Va]:"CINEON_TONE_MAPPING",[Ha]:"ACES_FILMIC_TONE_MAPPING",[Ga]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[Oa]:"CUSTOM_TONE_MAPPING"};function ud(e,n,t,i,a){const r=new Ht(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new Ht(n,t,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new Vn;c.setAttribute("position",new ir([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ir([0,2,0,0,2,0],2));const f=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(c,f),m=new zi(-1,1,1,-1,0,1);let g=null,p=null,E=!1,A,y=null,d=[],l=!1;this.setSize=function(M,C){r.setSize(M,C),o.setSize(M,C);for(let R=0;R<d.length;R++){const F=d[R];F.setSize&&F.setSize(M,C)}},this.setEffects=function(M){d=M,l=d.length>0&&d[0].isRenderPass===!0;const C=r.width,R=r.height;for(let F=0;F<d.length;F++){const P=d[F];P.setSize&&P.setSize(C,R)}},this.begin=function(M,C){if(E||M.toneMapping===Ut&&d.length===0)return!1;if(y=C,C!==null){const R=C.width,F=C.height;(r.width!==R||r.height!==F)&&this.setSize(R,F)}return l===!1&&M.setRenderTarget(r),A=M.toneMapping,M.toneMapping=Ut,!0},this.hasRenderPass=function(){return l},this.end=function(M,C){M.toneMapping=A,E=!0;let R=r,F=o;for(let P=0;P<d.length;P++){const N=d[P];if(N.enabled!==!1&&(N.render(M,F,R,C),N.needsSwap!==!1)){const _=R;R=F,F=_}}if(g!==M.outputColorSpace||p!==M.toneMapping){g=M.outputColorSpace,p=M.toneMapping,f.defines={},ut.getTransfer(g)===ct&&(f.defines.SRGB_TRANSFER="");const P=dd[p];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(u,m),y=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){r.dispose(),o.dispose(),c.dispose(),f.dispose()}}const eo=new Bi,Hi=new oi(1,1),to=new Ua,no=new Ts,io=new Fa,Qr=[],Jr=[],ea=new Float32Array(16),ta=new Float32Array(9),na=new Float32Array(4);function Cn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=Qr[a];if(r===void 0&&(r=new Float32Array(a),Qr[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function _t(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function gt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ui(e,n){let t=Jr[n];t===void 0&&(t=new Int32Array(n),Jr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function pd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2fv(this.addr,n),gt(t,n)}}function md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(_t(t,n))return;e.uniform3fv(this.addr,n),gt(t,n)}}function _d(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4fv(this.addr,n),gt(t,n)}}function gd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;na.set(i),e.uniformMatrix2fv(this.addr,!1,na),gt(t,i)}}function vd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;ta.set(i),e.uniformMatrix3fv(this.addr,!1,ta),gt(t,i)}}function Ed(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;ea.set(i),e.uniformMatrix4fv(this.addr,!1,ea),gt(t,i)}}function Sd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2iv(this.addr,n),gt(t,n)}}function Md(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(_t(t,n))return;e.uniform3iv(this.addr,n),gt(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4iv(this.addr,n),gt(t,n)}}function Ad(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Rd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2uiv(this.addr,n),gt(t,n)}}function bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(_t(t,n))return;e.uniform3uiv(this.addr,n),gt(t,n)}}function Cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4uiv(this.addr,n),gt(t,n)}}function Ld(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Hi.compareFunction=t.isReversedDepthBuffer()?Xi:Ki,r=Hi):r=eo,t.setTexture2D(n||r,a)}function Pd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||no,a)}function wd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||io,a)}function Dd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||to,a)}function Id(e){switch(e){case 5126:return pd;case 35664:return hd;case 35665:return md;case 35666:return _d;case 35674:return gd;case 35675:return vd;case 35676:return Ed;case 5124:case 35670:return Sd;case 35667:case 35671:return xd;case 35668:case 35672:return Md;case 35669:case 35673:return Td;case 5125:return Ad;case 36294:return Rd;case 36295:return bd;case 36296:return Cd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ld;case 35679:case 36299:case 36307:return Pd;case 35680:case 36300:case 36308:case 36293:return wd;case 36289:case 36303:case 36311:case 36292:return Dd}}function Ud(e,n){e.uniform1fv(this.addr,n)}function Nd(e,n){const t=Cn(n,this.size,2);e.uniform2fv(this.addr,t)}function yd(e,n){const t=Cn(n,this.size,3);e.uniform3fv(this.addr,t)}function Fd(e,n){const t=Cn(n,this.size,4);e.uniform4fv(this.addr,t)}function Od(e,n){const t=Cn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Bd(e,n){const t=Cn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Gd(e,n){const t=Cn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Hd(e,n){e.uniform1iv(this.addr,n)}function Vd(e,n){e.uniform2iv(this.addr,n)}function kd(e,n){e.uniform3iv(this.addr,n)}function Wd(e,n){e.uniform4iv(this.addr,n)}function zd(e,n){e.uniform1uiv(this.addr,n)}function Xd(e,n){e.uniform2uiv(this.addr,n)}function Kd(e,n){e.uniform3uiv(this.addr,n)}function Yd(e,n){e.uniform4uiv(this.addr,n)}function qd(e,n,t){const i=this.cache,a=n.length,r=ui(t,a);_t(i,r)||(e.uniform1iv(this.addr,r),gt(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Hi:o=eo;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function $d(e,n,t){const i=this.cache,a=n.length,r=ui(t,a);_t(i,r)||(e.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||no,r[o])}function Zd(e,n,t){const i=this.cache,a=n.length,r=ui(t,a);_t(i,r)||(e.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||io,r[o])}function jd(e,n,t){const i=this.cache,a=n.length,r=ui(t,a);_t(i,r)||(e.uniform1iv(this.addr,r),gt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||to,r[o])}function Qd(e){switch(e){case 5126:return Ud;case 35664:return Nd;case 35665:return yd;case 35666:return Fd;case 35674:return Od;case 35675:return Bd;case 35676:return Gd;case 5124:case 35670:return Hd;case 35667:case 35671:return Vd;case 35668:case 35672:return kd;case 35669:case 35673:return Wd;case 5125:return zd;case 36294:return Xd;case 36295:return Kd;case 36296:return Yd;case 35678:case 36198:case 36298:case 36306:case 35682:return qd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Zd;case 36289:case 36303:case 36311:case 36292:return jd}}class Jd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Id(t.type)}}class eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qd(t.type)}}class tu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const wi=/(\w+)(\])?(\[|\.)?/g;function ia(e,n){e.seq.push(n),e.map[n.id]=n}function nu(e,n,t){const i=e.name,a=i.length;for(wi.lastIndex=0;;){const r=wi.exec(i),o=wi.lastIndex;let c=r[1];const f=r[2]==="]",u=r[3];if(f&&(c=c|0),u===void 0||u==="["&&o+2===a){ia(t,u===void 0?new Jd(c,e,n):new eu(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new tu(c),ia(t,g)),t=g}}}class ai{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),f=n.getUniformLocation(t,c.name);nu(c,f,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],f=i[c.id];f.needsUpdate!==!1&&c.setValue(n,f.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function ra(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const iu=37297;let ru=0;function au(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const aa=new je;function ou(e){ut._getMatrix(aa,ut.workingColorSpace,e);const n=`mat3( ${aa.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(e)){case za:return[n,"LinearTransferOETF"];case ct:return[n,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function oa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+au(e.getShaderSource(n),c)}else return r}function su(e,n){const t=ou(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const cu={[Wa]:"Linear",[ka]:"Reinhard",[Va]:"Cineon",[Ha]:"ACESFilmic",[Ga]:"AgX",[Ba]:"Neutral",[Oa]:"Custom"};function lu(e,n){const t=cu[n];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ei=new He;function fu(){ut.getLuminanceCoefficients(ei);const e=ei.x.toFixed(4),n=ei.y.toFixed(4),t=ei.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function du(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fn).join(`
`)}function uu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function pu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function Fn(e){return e!==""}function sa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ca(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const hu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vi(e){return e.replace(hu,_u)}const mu=new Map;function _u(e,n){let t=ze[n];if(t===void 0){const i=mu.get(n);if(i!==void 0)t=ze[i],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Vi(t)}const gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function la(e){return e.replace(gu,vu)}function vu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function fa(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Eu={[ni]:"SHADOWMAP_TYPE_PCF",[yn]:"SHADOWMAP_TYPE_VSM"};function Su(e){return Eu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xu={[Hn]:"ENVMAP_TYPE_CUBE",[bn]:"ENVMAP_TYPE_CUBE",[fi]:"ENVMAP_TYPE_CUBE_UV"};function Mu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":xu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tu={[bn]:"ENVMAP_MODE_REFRACTION"};function Au(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Tu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ru={[Cs]:"ENVMAP_BLENDING_MULTIPLY",[bs]:"ENVMAP_BLENDING_MIX",[Rs]:"ENVMAP_BLENDING_ADD"};function bu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ru[e.combine]||"ENVMAP_BLENDING_NONE"}function Cu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Lu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const f=Su(t),u=Mu(t),m=Au(t),g=bu(t),p=Cu(t),E=du(t),A=uu(r),y=a.createProgram();let d,l,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Fn).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Fn).join(`
`),l.length>0&&(l+=`
`)):(d=[fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fn).join(`
`),l=[fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ut?"#define TONE_MAPPING":"",t.toneMapping!==Ut?ze.tonemapping_pars_fragment:"",t.toneMapping!==Ut?lu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,su("linearToOutputTexel",t.outputColorSpace),fu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fn).join(`
`)),o=Vi(o),o=sa(o,t),o=ca(o,t),c=Vi(c),c=sa(c,t),c=ca(c,t),o=la(o),c=la(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",t.glslVersion===kr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const C=M+d+o,R=M+l+c,F=ra(a,a.VERTEX_SHADER,C),P=ra(a,a.FRAGMENT_SHADER,R);a.attachShader(y,F),a.attachShader(y,P),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function N(I){if(e.debug.checkShaderErrors){const $=a.getProgramInfoLog(y)||"",q=a.getShaderInfoLog(F)||"",K=a.getShaderInfoLog(P)||"",Q=$.trim(),z=q.trim(),k=K.trim();let ce=!0,de=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(ce=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,F,P);else{const Le=oa(a,F,"vertex"),Ue=oa(a,P,"fragment");lt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Q+`
`+Le+`
`+Ue)}else Q!==""?at("WebGLProgram: Program Info Log:",Q):(z===""||k==="")&&(de=!1);de&&(I.diagnostics={runnable:ce,programLog:Q,vertexShader:{log:z,prefix:d},fragmentShader:{log:k,prefix:l}})}a.deleteShader(F),a.deleteShader(P),_=new ai(a,y),S=pu(a,y)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let ee=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=a.getProgramParameter(y,iu)),ee},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ru++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=P,this}let Pu=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Du(n),t.set(n,i)),i}}class Du{constructor(n){this.id=Pu++,this.code=n,this.usedTimes=0}}function Iu(e,n,t,i,a,r){const o=new Ms,c=new wu,f=new Set,u=[],m=new Map,g=i.logarithmicDepthBuffer;let p=i.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return f.add(_),_===0?"uv":`uv${_}`}function y(_,S,ee,I,$){const q=I.fog,K=$.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=n.get(_.envMap||Q,z),ce=k&&k.mapping===fi?k.image.height:null,de=E[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&at("WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const Le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ue=Le!==void 0?Le.length:0;let ve=0;K.morphAttributes.position!==void 0&&(ve=1),K.morphAttributes.normal!==void 0&&(ve=2),K.morphAttributes.color!==void 0&&(ve=3);let We,ot,st,Z;if(de){const Qe=Ot[de];We=Qe.vertexShader,ot=Qe.fragmentShader}else We=_.vertexShader,ot=_.fragmentShader,c.update(_),st=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);const oe=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Fe=$.isInstancedMesh===!0,De=$.isBatchedMesh===!0,ye=!!_.map,et=!!_.matcap,Xe=!!k,Ye=!!_.aoMap,qe=!!_.lightMap,Be=!!_.bumpMap,rt=!!_.normalMap,b=!!_.displacementMap,ft=!!_.emissiveMap,$e=!!_.metalnessMap,Ze=!!_.roughnessMap,Me=_.anisotropy>0,v=_.clearcoat>0,s=_.dispersion>0,w=_.iridescence>0,j=_.sheen>0,J=_.transmission>0,X=Me&&!!_.anisotropyMap,Se=v&&!!_.clearcoatMap,ie=v&&!!_.clearcoatNormalMap,be=v&&!!_.clearcoatRoughnessMap,Ne=w&&!!_.iridescenceMap,te=w&&!!_.iridescenceThicknessMap,re=j&&!!_.sheenColorMap,xe=j&&!!_.sheenRoughnessMap,Te=!!_.specularMap,fe=!!_.specularColorMap,we=!!_.specularIntensityMap,L=J&&!!_.transmissionMap,se=J&&!!_.thicknessMap,ae=!!_.gradientMap,Ee=!!_.alphaMap,ne=_.alphaTest>0,Y=!!_.alphaHash,Ae=!!_.extensions;let Oe=Ut;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Oe=e.toneMapping);const tt={shaderID:de,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:ot,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:De,batchingColor:De&&$._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&$.instanceColor!==null,instancingMorph:Fe&&$.morphTexture!==null,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Lt,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:et,envMap:Xe,envMapMode:Xe&&k.mapping,envMapCubeUVHeight:ce,aoMap:Ye,lightMap:qe,bumpMap:Be,normalMap:rt,displacementMap:b,emissiveMap:ft,normalMapObjectSpace:rt&&_.normalMapType===vs,normalMapTangentSpace:rt&&_.normalMapType===gs,metalnessMap:$e,roughnessMap:Ze,anisotropy:Me,anisotropyMap:X,clearcoat:v,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:be,dispersion:s,iridescence:w,iridescenceMap:Ne,iridescenceThicknessMap:te,sheen:j,sheenColorMap:re,sheenRoughnessMap:xe,specularMap:Te,specularColorMap:fe,specularIntensityMap:we,transmission:J,transmissionMap:L,thicknessMap:se,gradientMap:ae,opaque:_.transparent===!1&&_.blending===ii&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ne,alphaHash:Y,combine:_.combine,mapUv:ye&&A(_.map.channel),aoMapUv:Ye&&A(_.aoMap.channel),lightMapUv:qe&&A(_.lightMap.channel),bumpMapUv:Be&&A(_.bumpMap.channel),normalMapUv:rt&&A(_.normalMap.channel),displacementMapUv:b&&A(_.displacementMap.channel),emissiveMapUv:ft&&A(_.emissiveMap.channel),metalnessMapUv:$e&&A(_.metalnessMap.channel),roughnessMapUv:Ze&&A(_.roughnessMap.channel),anisotropyMapUv:X&&A(_.anisotropyMap.channel),clearcoatMapUv:Se&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:xe&&A(_.sheenRoughnessMap.channel),specularMapUv:Te&&A(_.specularMap.channel),specularColorMapUv:fe&&A(_.specularColorMap.channel),specularIntensityMapUv:we&&A(_.specularIntensityMap.channel),transmissionMapUv:L&&A(_.transmissionMap.channel),thicknessMapUv:se&&A(_.thicknessMap.channel),alphaMapUv:Ee&&A(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(rt||Me),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!K.attributes.uv&&(ye||Ee),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||K.attributes.normal===void 0&&rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:le,skinning:$.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&ee.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===Ct,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=f.has(1),tt.vertexUv2s=f.has(2),tt.vertexUv3s=f.has(3),f.clear(),tt}function d(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const ee in _.defines)S.push(ee),S.push(_.defines[ee]);return _.isRawShaderMaterial===!1&&(l(S,_),M(S,_),S.push(e.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function l(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function C(_){const S=E[_.type];let ee;if(S){const I=Ot[S];ee=_s.clone(I.uniforms)}else ee=_.uniforms;return ee}function R(_,S){let ee=m.get(S);return ee!==void 0?++ee.usedTimes:(ee=new Lu(e,S,_,a),u.push(ee),m.set(S,ee)),ee}function F(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),m.delete(_.cacheKey),_.destroy()}}function P(_){c.remove(_)}function N(){c.dispose()}return{getParameters:y,getProgramCacheKey:d,getUniforms:C,acquireProgram:R,releaseProgram:F,releaseShaderCache:P,programs:u,dispose:N}}function Uu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,f){e.get(o)[c]=f}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Nu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function da(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ua(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p){let E=0;return p.isInstancedMesh&&(E+=2),p.isSkinnedMesh&&(E+=1),E}function c(p,E,A,y,d,l){let M=e[n];return M===void 0?(M={id:p.id,object:p,geometry:E,material:A,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:d,group:l},e[n]=M):(M.id=p.id,M.object=p,M.geometry=E,M.material=A,M.materialVariant=o(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=d,M.group=l),n++,M}function f(p,E,A,y,d,l){const M=c(p,E,A,y,d,l);A.transmission>0?i.push(M):A.transparent===!0?a.push(M):t.push(M)}function u(p,E,A,y,d,l){const M=c(p,E,A,y,d,l);A.transmission>0?i.unshift(M):A.transparent===!0?a.unshift(M):t.unshift(M)}function m(p,E){t.length>1&&t.sort(p||Nu),i.length>1&&i.sort(E||da),a.length>1&&a.sort(E||da)}function g(){for(let p=n,E=e.length;p<E;p++){const A=e[p];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:f,unshift:u,finish:g,sort:m}}function yu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new ua,e.set(i,[o])):a>=r.length?(o=new ua,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Fu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new He,color:new Je};break;case"SpotLight":t={position:new He,direction:new He,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new He,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new He,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new He,halfWidth:new He,halfHeight:new He};break}return e[n.id]=t,t}}}function Ou(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Bu=0;function Gu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Hu(e){const n=new Fu,t=Ou(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new He);const a=new He,r=new Vt,o=new Vt;function c(u){let m=0,g=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let E=0,A=0,y=0,d=0,l=0,M=0,C=0,R=0,F=0,P=0,N=0;u.sort(Gu);for(let S=0,ee=u.length;S<ee;S++){const I=u[S],$=I.color,q=I.intensity,K=I.distance;let Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gn?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)m+=$.r*q,g+=$.g*q,p+=$.b*q;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],q);N++}else if(I.isDirectionalLight){const z=n.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,ce=t.get(I);ce.shadowIntensity=k.intensity,ce.shadowBias=k.bias,ce.shadowNormalBias=k.normalBias,ce.shadowRadius=k.radius,ce.shadowMapSize=k.mapSize,i.directionalShadow[E]=ce,i.directionalShadowMap[E]=Q,i.directionalShadowMatrix[E]=I.shadow.matrix,M++}i.directional[E]=z,E++}else if(I.isSpotLight){const z=n.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy($).multiplyScalar(q),z.distance=K,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[y]=z;const k=I.shadow;if(I.map&&(i.spotLightMap[F]=I.map,F++,k.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=k.matrix,I.castShadow){const ce=t.get(I);ce.shadowIntensity=k.intensity,ce.shadowBias=k.bias,ce.shadowNormalBias=k.normalBias,ce.shadowRadius=k.radius,ce.shadowMapSize=k.mapSize,i.spotShadow[y]=ce,i.spotShadowMap[y]=Q,R++}y++}else if(I.isRectAreaLight){const z=n.get(I);z.color.copy($).multiplyScalar(q),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[d]=z,d++}else if(I.isPointLight){const z=n.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const k=I.shadow,ce=t.get(I);ce.shadowIntensity=k.intensity,ce.shadowBias=k.bias,ce.shadowNormalBias=k.normalBias,ce.shadowRadius=k.radius,ce.shadowMapSize=k.mapSize,ce.shadowCameraNear=k.camera.near,ce.shadowCameraFar=k.camera.far,i.pointShadow[A]=ce,i.pointShadowMap[A]=Q,i.pointShadowMatrix[A]=I.shadow.matrix,C++}i.point[A]=z,A++}else if(I.isHemisphereLight){const z=n.get(I);z.skyColor.copy(I.color).multiplyScalar(q),z.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[l]=z,l++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=p;const _=i.hash;(_.directionalLength!==E||_.pointLength!==A||_.spotLength!==y||_.rectAreaLength!==d||_.hemiLength!==l||_.numDirectionalShadows!==M||_.numPointShadows!==C||_.numSpotShadows!==R||_.numSpotMaps!==F||_.numLightProbes!==N)&&(i.directional.length=E,i.spot.length=y,i.rectArea.length=d,i.point.length=A,i.hemi.length=l,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=R+F-P,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=N,_.directionalLength=E,_.pointLength=A,_.spotLength=y,_.rectAreaLength=d,_.hemiLength=l,_.numDirectionalShadows=M,_.numPointShadows=C,_.numSpotShadows=R,_.numSpotMaps=F,_.numLightProbes=N,i.version=Bu++)}function f(u,m){let g=0,p=0,E=0,A=0,y=0;const d=m.matrixWorldInverse;for(let l=0,M=u.length;l<M;l++){const C=u[l];if(C.isDirectionalLight){const R=i.directional[g];R.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(d),g++}else if(C.isSpotLight){const R=i.spot[E];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(d),E++}else if(C.isRectAreaLight){const R=i.rectArea[A];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),o.identity(),r.copy(C.matrixWorld),r.premultiply(d),o.extractRotation(r),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),A++}else if(C.isPointLight){const R=i.point[p];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),p++}else if(C.isHemisphereLight){const R=i.hemi[y];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(d),y++}}}return{setup:c,setupView:f,state:i}}function pa(e){const n=new Hu(e),t=[],i=[];function a(m){u.camera=m,t.length=0,i.length=0}function r(m){t.push(m)}function o(m){i.push(m)}function c(){n.setup(t)}function f(m){n.setupView(t,m)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o}}function Vu(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new pa(e),n.set(a,[c])):r>=o.length?(c=new pa(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const ku=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wu=`uniform sampler2D shadow_pass;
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
}`,zu=[new He(1,0,0),new He(-1,0,0),new He(0,1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1)],Xu=[new He(0,-1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1),new He(0,-1,0),new He(0,-1,0)],ha=new Vt,In=new He,Di=new He;function Ku(e,n,t){let i=new Ma;const a=new St,r=new St,o=new Rt,c=new $o,f=new Zo,u={},m=t.maxTextureSize,g={[An]:Ct,[Ct]:An,[Gt]:Gt},p=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:ku,fragmentShader:Wu}),E=p.clone();E.defines.HORIZONTAL_PASS=1;const A=new Vn;A.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Nt(A,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ni;let l=this.type;this.render=function(P,N,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;this.type===jo&&(at("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ni);const S=e.getRenderTarget(),ee=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),$=e.state;$.setBlending(Kt),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const q=l!==this.type;q&&N.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Q=>Q.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Q=P.length;K<Q;K++){const z=P[K],k=z.shadow;if(k===void 0){at("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);const ce=k.getFrameExtents();a.multiply(ce),r.copy(k.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/ce.x),a.x=r.x*ce.x,k.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/ce.y),a.y=r.y*ce.y,k.mapSize.y=r.y));const de=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=de,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===yn){if(z.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ht(a.x,a.y,{format:Gn,type:tn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new oi(a.x,a.y,Jt),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Rn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xt,k.map.depthTexture.magFilter=Xt}else z.isPointLight?(k.map=new Ja(a.x),k.map.depthTexture=new Qo(a.x,dn)):(k.map=new Ht(a.x,a.y),k.map.depthTexture=new oi(a.x,a.y,dn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Rn,this.type===ni?(k.map.depthTexture.compareFunction=de?Xi:Ki,k.map.depthTexture.minFilter=Et,k.map.depthTexture.magFilter=Et):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xt,k.map.depthTexture.magFilter=Xt);k.camera.updateProjectionMatrix()}const Le=k.map.isWebGLCubeRenderTarget?6:1;for(let Ue=0;Ue<Le;Ue++){if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,Ue),e.clear();else{Ue===0&&(e.setRenderTarget(k.map),e.clear());const ve=k.getViewport(Ue);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),$.viewport(o)}if(z.isPointLight){const ve=k.camera,We=k.matrix,ot=z.distance||ve.far;ot!==ve.far&&(ve.far=ot,ve.updateProjectionMatrix()),In.setFromMatrixPosition(z.matrixWorld),ve.position.copy(In),Di.copy(ve.position),Di.add(zu[Ue]),ve.up.copy(Xu[Ue]),ve.lookAt(Di),ve.updateMatrixWorld(),We.makeTranslation(-In.x,-In.y,-In.z),ha.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ha,ve.coordinateSystem,ve.reversedDepth)}else k.updateMatrices(z);i=k.getFrustum(),R(N,_,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===yn&&M(k,_),k.needsUpdate=!1}l=this.type,d.needsUpdate=!1,e.setRenderTarget(S,ee,I)};function M(P,N){const _=n.update(y);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ht(a.x,a.y,{format:Gn,type:tn})),p.uniforms.shadow_pass.value=P.map.depthTexture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(N,null,_,p,y,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value=P.mapSize,E.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(N,null,_,E,y,null)}function C(P,N,_,S){let ee=null;const I=_.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)ee=I;else if(ee=_.isPointLight===!0?f:c,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const $=ee.uuid,q=N.uuid;let K=u[$];K===void 0&&(K={},u[$]=K);let Q=K[q];Q===void 0&&(Q=ee.clone(),K[q]=Q,N.addEventListener("dispose",F)),ee=Q}if(ee.visible=N.visible,ee.wireframe=N.wireframe,S===yn?ee.side=N.shadowSide!==null?N.shadowSide:N.side:ee.side=N.shadowSide!==null?N.shadowSide:g[N.side],ee.alphaMap=N.alphaMap,ee.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,ee.map=N.map,ee.clipShadows=N.clipShadows,ee.clippingPlanes=N.clippingPlanes,ee.clipIntersection=N.clipIntersection,ee.displacementMap=N.displacementMap,ee.displacementScale=N.displacementScale,ee.displacementBias=N.displacementBias,ee.wireframeLinewidth=N.wireframeLinewidth,ee.linewidth=N.linewidth,_.isPointLight===!0&&ee.isMeshDistanceMaterial===!0){const $=e.properties.get(ee);$.light=_}return ee}function R(P,N,_,S,ee){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&ee===yn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,P.matrixWorld);const q=n.update(P),K=P.material;if(Array.isArray(K)){const Q=q.groups;for(let z=0,k=Q.length;z<k;z++){const ce=Q[z],de=K[ce.materialIndex];if(de&&de.visible){const Le=C(P,de,S,ee);P.onBeforeShadow(e,P,N,_,q,Le,ce),e.renderBufferDirect(_,null,q,Le,P,ce),P.onAfterShadow(e,P,N,_,q,Le,ce)}}}else if(K.visible){const Q=C(P,K,S,ee);P.onBeforeShadow(e,P,N,_,q,Q,null),e.renderBufferDirect(_,null,q,Q,P,null),P.onAfterShadow(e,P,N,_,q,Q,null)}}const $=P.children;for(let q=0,K=$.length;q<K;q++)R($[q],N,_,S,ee)}function F(P){P.target.removeEventListener("dispose",F);for(const _ in u){const S=u[_],ee=P.target.uuid;ee in S&&(S[ee].dispose(),delete S[ee])}}}function Yu(e,n){function t(){let L=!1;const se=new Rt;let ae=null;const Ee=new Rt(0,0,0,0);return{setMask:function(ne){ae!==ne&&!L&&(e.colorMask(ne,ne,ne,ne),ae=ne)},setLocked:function(ne){L=ne},setClear:function(ne,Y,Ae,Oe,tt){tt===!0&&(ne*=Oe,Y*=Oe,Ae*=Oe),se.set(ne,Y,Ae,Oe),Ee.equals(se)===!1&&(e.clearColor(ne,Y,Ae,Oe),Ee.copy(se))},reset:function(){L=!1,ae=null,Ee.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,ae=null,Ee=null,ne=null;return{setReversed:function(Y){if(se!==Y){const Ae=n.get("EXT_clip_control");Y?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=Y;const Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return se},setTest:function(Y){Y?oe(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(Y){ae!==Y&&!L&&(e.depthMask(Y),ae=Y)},setFunc:function(Y){if(se&&(Y=Ls[Y]),Ee!==Y){switch(Y){case us:e.depthFunc(e.NEVER);break;case ds:e.depthFunc(e.ALWAYS);break;case fs:e.depthFunc(e.LESS);break;case rr:e.depthFunc(e.LEQUAL);break;case ls:e.depthFunc(e.EQUAL);break;case cs:e.depthFunc(e.GEQUAL);break;case ss:e.depthFunc(e.GREATER);break;case os:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ee=Y}},setLocked:function(Y){L=Y},setClear:function(Y){ne!==Y&&(ne=Y,se&&(Y=1-Y),e.clearDepth(Y))},reset:function(){L=!1,ae=null,Ee=null,ne=null,se=!1}}}function a(){let L=!1,se=null,ae=null,Ee=null,ne=null,Y=null,Ae=null,Oe=null,tt=null;return{setTest:function(Qe){L||(Qe?oe(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(Qe){se!==Qe&&!L&&(e.stencilMask(Qe),se=Qe)},setFunc:function(Qe,Pt,Dt){(ae!==Qe||Ee!==Pt||ne!==Dt)&&(e.stencilFunc(Qe,Pt,Dt),ae=Qe,Ee=Pt,ne=Dt)},setOp:function(Qe,Pt,Dt){(Y!==Qe||Ae!==Pt||Oe!==Dt)&&(e.stencilOp(Qe,Pt,Dt),Y=Qe,Ae=Pt,Oe=Dt)},setLocked:function(Qe){L=Qe},setClear:function(Qe){tt!==Qe&&(e.clearStencil(Qe),tt=Qe)},reset:function(){L=!1,se=null,ae=null,Ee=null,ne=null,Y=null,Ae=null,Oe=null,tt=null}}}const r=new t,o=new i,c=new a,f=new WeakMap,u=new WeakMap;let m={},g={},p=new WeakMap,E=[],A=null,y=!1,d=null,l=null,M=null,C=null,R=null,F=null,P=null,N=new Je(0,0,0),_=0,S=!1,ee=null,I=null,$=null,q=null,K=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,k=0;const ce=e.getParameter(e.VERSION);ce.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(ce)[1]),z=k>=1):ce.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),z=k>=2);let de=null,Le={};const Ue=e.getParameter(e.SCISSOR_BOX),ve=e.getParameter(e.VIEWPORT),We=new Rt().fromArray(Ue),ot=new Rt().fromArray(ve);function st(L,se,ae,Ee){const ne=new Uint8Array(4),Y=e.createTexture();e.bindTexture(L,Y),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<ae;Ae++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,Ee,0,e.RGBA,e.UNSIGNED_BYTE,ne):e.texImage2D(se+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return Y}const Z={};Z[e.TEXTURE_2D]=st(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=st(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=st(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=st(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),oe(e.DEPTH_TEST),o.setFunc(rr),Be(!1),rt(Or),oe(e.CULL_FACE),Ye(Kt);function oe(L){m[L]!==!0&&(e.enable(L),m[L]=!0)}function le(L){m[L]!==!1&&(e.disable(L),m[L]=!1)}function Fe(L,se){return g[L]!==se?(e.bindFramebuffer(L,se),g[L]=se,L===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=se),L===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=se),!0):!1}function De(L,se){let ae=E,Ee=!1;if(L){ae=p.get(se),ae===void 0&&(ae=[],p.set(se,ae));const ne=L.textures;if(ae.length!==ne.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,Ae=ne.length;Y<Ae;Y++)ae[Y]=e.COLOR_ATTACHMENT0+Y;ae.length=ne.length,Ee=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,Ee=!0);Ee&&e.drawBuffers(ae)}function ye(L){return A!==L?(e.useProgram(L),A=L,!0):!1}const et={[wn]:e.FUNC_ADD,[bo]:e.FUNC_SUBTRACT,[Ro]:e.FUNC_REVERSE_SUBTRACT};et[Ps]=e.MIN,et[ws]=e.MAX;const Xe={[Vo]:e.ZERO,[Ho]:e.ONE,[Go]:e.SRC_COLOR,[Bo]:e.SRC_ALPHA,[Oo]:e.SRC_ALPHA_SATURATE,[Fo]:e.DST_COLOR,[yo]:e.DST_ALPHA,[No]:e.ONE_MINUS_SRC_COLOR,[Uo]:e.ONE_MINUS_SRC_ALPHA,[Io]:e.ONE_MINUS_DST_COLOR,[Do]:e.ONE_MINUS_DST_ALPHA,[wo]:e.CONSTANT_COLOR,[Po]:e.ONE_MINUS_CONSTANT_COLOR,[Lo]:e.CONSTANT_ALPHA,[Co]:e.ONE_MINUS_CONSTANT_ALPHA};function Ye(L,se,ae,Ee,ne,Y,Ae,Oe,tt,Qe){if(L===Kt){y===!0&&(le(e.BLEND),y=!1);return}if(y===!1&&(oe(e.BLEND),y=!0),L!==ms){if(L!==d||Qe!==S){if((l!==wn||R!==wn)&&(e.blendEquation(e.FUNC_ADD),l=wn,R=wn),Qe)switch(L){case ii:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hr:e.blendFunc(e.ONE,e.ONE);break;case Gr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Br:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case ii:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Gr:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Br:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}M=null,C=null,F=null,P=null,N.set(0,0,0),_=0,d=L,S=Qe}return}ne=ne||se,Y=Y||ae,Ae=Ae||Ee,(se!==l||ne!==R)&&(e.blendEquationSeparate(et[se],et[ne]),l=se,R=ne),(ae!==M||Ee!==C||Y!==F||Ae!==P)&&(e.blendFuncSeparate(Xe[ae],Xe[Ee],Xe[Y],Xe[Ae]),M=ae,C=Ee,F=Y,P=Ae),(Oe.equals(N)===!1||tt!==_)&&(e.blendColor(Oe.r,Oe.g,Oe.b,tt),N.copy(Oe),_=tt),d=L,S=!1}function qe(L,se){L.side===Gt?le(e.CULL_FACE):oe(e.CULL_FACE);let ae=L.side===Ct;se&&(ae=!ae),Be(ae),L.blending===ii&&L.transparent===!1?Ye(Kt):Ye(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const Ee=L.stencilWrite;c.setTest(Ee),Ee&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(L){ee!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),ee=L)}function rt(L){L!==ps?(oe(e.CULL_FACE),L!==I&&(L===Or?e.cullFace(e.BACK):L===hs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):le(e.CULL_FACE),I=L}function b(L){L!==$&&(z&&e.lineWidth(L),$=L)}function ft(L,se,ae){L?(oe(e.POLYGON_OFFSET_FILL),(q!==se||K!==ae)&&(q=se,K=ae,o.getReversed()&&(se=-se),e.polygonOffset(se,ae))):le(e.POLYGON_OFFSET_FILL)}function $e(L){L?oe(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Ze(L){L===void 0&&(L=e.TEXTURE0+Q-1),de!==L&&(e.activeTexture(L),de=L)}function Me(L,se,ae){ae===void 0&&(de===null?ae=e.TEXTURE0+Q-1:ae=de);let Ee=Le[ae];Ee===void 0&&(Ee={type:void 0,texture:void 0},Le[ae]=Ee),(Ee.type!==L||Ee.texture!==se)&&(de!==ae&&(e.activeTexture(ae),de=ae),e.bindTexture(L,se||Z[L]),Ee.type=L,Ee.texture=se)}function v(){const L=Le[de];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function w(){try{e.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function j(){try{e.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function J(){try{e.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function ie(){try{e.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function be(){try{e.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function Ne(){try{e.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function te(){try{e.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function re(L){We.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),We.copy(L))}function xe(L){ot.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function Te(L,se){let ae=u.get(se);ae===void 0&&(ae=new WeakMap,u.set(se,ae));let Ee=ae.get(L);Ee===void 0&&(Ee=e.getUniformBlockIndex(se,L.name),ae.set(L,Ee))}function fe(L,se){const Ee=u.get(se).get(L);f.get(se)!==Ee&&(e.uniformBlockBinding(se,Ee,L.__bindingPointIndex),f.set(se,Ee))}function we(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},de=null,Le={},g={},p=new WeakMap,E=[],A=null,y=!1,d=null,l=null,M=null,C=null,R=null,F=null,P=null,N=new Je(0,0,0),_=0,S=!1,ee=null,I=null,$=null,q=null,K=null,We.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:oe,disable:le,bindFramebuffer:Fe,drawBuffers:De,useProgram:ye,setBlending:Ye,setMaterial:qe,setFlipSided:Be,setCullFace:rt,setLineWidth:b,setPolygonOffset:ft,setScissorTest:$e,activeTexture:Ze,bindTexture:Me,unbindTexture:v,compressedTexImage2D:s,compressedTexImage3D:w,texImage2D:Ne,texImage3D:te,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:ie,texStorage3D:be,texSubImage2D:j,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Se,scissor:re,viewport:xe,reset:we}}function qu(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new St,m=new WeakMap;let g;const p=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(v,s){return E?new OffscreenCanvas(v,s):As("canvas")}function y(v,s,w){let j=1;const J=Me(v);if((J.width>w||J.height>w)&&(j=w/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const X=Math.floor(j*J.width),Se=Math.floor(j*J.height);g===void 0&&(g=A(X,Se));const ie=s?A(X,Se):g;return ie.width=X,ie.height=Se,ie.getContext("2d").drawImage(v,0,0,X,Se),at("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Se+")."),ie}else return"data"in v&&at("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),v;return v}function d(v){return v.generateMipmaps}function l(v){e.generateMipmap(v)}function M(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(v,s,w,j,J=!1){if(v!==null){if(e[v]!==void 0)return e[v];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let X=s;if(s===e.RED&&(w===e.FLOAT&&(X=e.R32F),w===e.HALF_FLOAT&&(X=e.R16F),w===e.UNSIGNED_BYTE&&(X=e.R8)),s===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(X=e.R8UI),w===e.UNSIGNED_SHORT&&(X=e.R16UI),w===e.UNSIGNED_INT&&(X=e.R32UI),w===e.BYTE&&(X=e.R8I),w===e.SHORT&&(X=e.R16I),w===e.INT&&(X=e.R32I)),s===e.RG&&(w===e.FLOAT&&(X=e.RG32F),w===e.HALF_FLOAT&&(X=e.RG16F),w===e.UNSIGNED_BYTE&&(X=e.RG8)),s===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(X=e.RG8UI),w===e.UNSIGNED_SHORT&&(X=e.RG16UI),w===e.UNSIGNED_INT&&(X=e.RG32UI),w===e.BYTE&&(X=e.RG8I),w===e.SHORT&&(X=e.RG16I),w===e.INT&&(X=e.RG32I)),s===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(X=e.RGB8UI),w===e.UNSIGNED_SHORT&&(X=e.RGB16UI),w===e.UNSIGNED_INT&&(X=e.RGB32UI),w===e.BYTE&&(X=e.RGB8I),w===e.SHORT&&(X=e.RGB16I),w===e.INT&&(X=e.RGB32I)),s===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),w===e.UNSIGNED_INT&&(X=e.RGBA32UI),w===e.BYTE&&(X=e.RGBA8I),w===e.SHORT&&(X=e.RGBA16I),w===e.INT&&(X=e.RGBA32I)),s===e.RGB&&(w===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),w===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),s===e.RGBA){const Se=J?za:ut.getTransfer(j);w===e.FLOAT&&(X=e.RGBA32F),w===e.HALF_FLOAT&&(X=e.RGBA16F),w===e.UNSIGNED_BYTE&&(X=Se===ct?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function R(v,s){let w;return v?s===null||s===dn||s===Bn?w=e.DEPTH24_STENCIL8:s===Jt?w=e.DEPTH32F_STENCIL8:s===li&&(w=e.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===dn||s===Bn?w=e.DEPTH_COMPONENT24:s===Jt?w=e.DEPTH_COMPONENT32F:s===li&&(w=e.DEPTH_COMPONENT16),w}function F(v,s){return d(v)===!0||v.isFramebufferTexture&&v.minFilter!==Xt&&v.minFilter!==Et?Math.log2(Math.max(s.width,s.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?s.mipmaps.length:1}function P(v){const s=v.target;s.removeEventListener("dispose",P),_(s),s.isVideoTexture&&m.delete(s)}function N(v){const s=v.target;s.removeEventListener("dispose",N),ee(s)}function _(v){const s=i.get(v);if(s.__webglInit===void 0)return;const w=v.source,j=p.get(w);if(j){const J=j[s.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(v),Object.keys(j).length===0&&p.delete(w)}i.remove(v)}function S(v){const s=i.get(v);e.deleteTexture(s.__webglTexture);const w=v.source,j=p.get(w);delete j[s.__cacheKey],o.memory.textures--}function ee(v){const s=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(s.__webglFramebuffer[j]))for(let J=0;J<s.__webglFramebuffer[j].length;J++)e.deleteFramebuffer(s.__webglFramebuffer[j][J]);else e.deleteFramebuffer(s.__webglFramebuffer[j]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[j])}else{if(Array.isArray(s.__webglFramebuffer))for(let j=0;j<s.__webglFramebuffer.length;j++)e.deleteFramebuffer(s.__webglFramebuffer[j]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let j=0;j<s.__webglColorRenderbuffer.length;j++)s.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[j]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const w=v.textures;for(let j=0,J=w.length;j<J;j++){const X=i.get(w[j]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(w[j])}i.remove(v)}let I=0;function $(){I=0}function q(){const v=I;return v>=a.maxTextures&&at("WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+a.maxTextures),I+=1,v}function K(v){const s=[];return s.push(v.wrapS),s.push(v.wrapT),s.push(v.wrapR||0),s.push(v.magFilter),s.push(v.minFilter),s.push(v.anisotropy),s.push(v.internalFormat),s.push(v.format),s.push(v.type),s.push(v.generateMipmaps),s.push(v.premultiplyAlpha),s.push(v.flipY),s.push(v.unpackAlignment),s.push(v.colorSpace),s.join()}function Q(v,s){const w=i.get(v);if(v.isVideoTexture&&$e(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&w.__version!==v.version){const j=v.image;if(j===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(w,v,s);return}}else v.isExternalTexture&&(w.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+s)}function z(v,s){const w=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){Z(w,v,s);return}else v.isExternalTexture&&(w.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+s)}function k(v,s){const w=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){Z(w,v,s);return}t.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+s)}function ce(v,s){const w=i.get(v);if(v.isCubeDepthTexture!==!0&&v.version>0&&w.__version!==v.version){oe(w,v,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+s)}const de={[ci]:e.REPEAT,[si]:e.CLAMP_TO_EDGE,[Aa]:e.MIRRORED_REPEAT},Le={[Xt]:e.NEAREST,[Ra]:e.NEAREST_MIPMAP_NEAREST,[Nn]:e.NEAREST_MIPMAP_LINEAR,[Et]:e.LINEAR,[ti]:e.LINEAR_MIPMAP_NEAREST,[Qt]:e.LINEAR_MIPMAP_LINEAR},Ue={[Yo]:e.NEVER,[Ko]:e.ALWAYS,[Xo]:e.LESS,[Ki]:e.LEQUAL,[zo]:e.EQUAL,[Xi]:e.GEQUAL,[Wo]:e.GREATER,[ko]:e.NOTEQUAL};function ve(v,s){if(s.type===Jt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Et||s.magFilter===ti||s.magFilter===Nn||s.magFilter===Qt||s.minFilter===Et||s.minFilter===ti||s.minFilter===Nn||s.minFilter===Qt)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(v,e.TEXTURE_WRAP_S,de[s.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,de[s.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,de[s.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,Le[s.magFilter]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,Le[s.minFilter]),s.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,Ue[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===Xt||s.minFilter!==Nn&&s.minFilter!==Qt||s.type===Jt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const w=n.get("EXT_texture_filter_anisotropic");e.texParameterf(v,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function We(v,s){let w=!1;v.__webglInit===void 0&&(v.__webglInit=!0,s.addEventListener("dispose",P));const j=s.source;let J=p.get(j);J===void 0&&(J={},p.set(j,J));const X=K(s);if(X!==v.__cacheKey){J[X]===void 0&&(J[X]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,w=!0),J[X].usedTimes++;const Se=J[v.__cacheKey];Se!==void 0&&(J[v.__cacheKey].usedTimes--,Se.usedTimes===0&&S(s)),v.__cacheKey=X,v.__webglTexture=J[X].texture}return w}function ot(v,s,w){return Math.floor(Math.floor(v/w)/s)}function st(v,s,w,j){const X=v.updateRanges;if(X.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,w,j,s.data);else{X.sort((te,re)=>te.start-re.start);let Se=0;for(let te=1;te<X.length;te++){const re=X[Se],xe=X[te],Te=re.start+re.count,fe=ot(xe.start,s.width,4),we=ot(re.start,s.width,4);xe.start<=Te+1&&fe===we&&ot(xe.start+xe.count-1,s.width,4)===fe?re.count=Math.max(re.count,xe.start+xe.count-re.start):(++Se,X[Se]=xe)}X.length=Se+1;const ie=e.getParameter(e.UNPACK_ROW_LENGTH),be=e.getParameter(e.UNPACK_SKIP_PIXELS),Ne=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let te=0,re=X.length;te<re;te++){const xe=X[te],Te=Math.floor(xe.start/4),fe=Math.ceil(xe.count/4),we=Te%s.width,L=Math.floor(Te/s.width),se=fe,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),t.texSubImage2D(e.TEXTURE_2D,0,we,L,se,ae,w,j,s.data)}v.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ne)}}function Z(v,s,w){let j=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(j=e.TEXTURE_3D);const J=We(v,s),X=s.source;t.bindTexture(j,v.__webglTexture,e.TEXTURE0+w);const Se=i.get(X);if(X.version!==Se.__version||J===!0){t.activeTexture(e.TEXTURE0+w);const ie=ut.getPrimaries(ut.workingColorSpace),be=s.colorSpace===En?null:ut.getPrimaries(s.colorSpace),Ne=s.colorSpace===En||ie===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let te=y(s.image,!1,a.maxTextureSize);te=Ze(s,te);const re=r.convert(s.format,s.colorSpace),xe=r.convert(s.type);let Te=C(s.internalFormat,re,xe,s.colorSpace,s.isVideoTexture);ve(j,s);let fe;const we=s.mipmaps,L=s.isVideoTexture!==!0,se=Se.__version===void 0||J===!0,ae=X.dataReady,Ee=F(s,te);if(s.isDepthTexture)Te=R(s.format===Sn,s.type),se&&(L?t.texStorage2D(e.TEXTURE_2D,1,Te,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,re,xe,null));else if(s.isDataTexture)if(we.length>0){L&&se&&t.texStorage2D(e.TEXTURE_2D,Ee,Te,we[0].width,we[0].height);for(let ne=0,Y=we.length;ne<Y;ne++)fe=we[ne],L?ae&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,re,xe,fe.data):t.texImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,re,xe,fe.data);s.generateMipmaps=!1}else L?(se&&t.texStorage2D(e.TEXTURE_2D,Ee,Te,te.width,te.height),ae&&st(s,te,re,xe)):t.texImage2D(e.TEXTURE_2D,0,Te,te.width,te.height,0,re,xe,te.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){L&&se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Te,we[0].width,we[0].height,te.depth);for(let ne=0,Y=we.length;ne<Y;ne++)if(fe=we[ne],s.format!==zt)if(re!==null)if(L){if(ae)if(s.layerUpdates.size>0){const Ae=Vr(fe.width,fe.height,s.format,s.type);for(const Oe of s.layerUpdates){const tt=fe.data.subarray(Oe*Ae/fe.data.BYTES_PER_ELEMENT,(Oe+1)*Ae/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Oe,fe.width,fe.height,1,re,tt)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,re,fe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,te.depth,0,fe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,re,xe,fe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,te.depth,0,re,xe,fe.data)}else{L&&se&&t.texStorage2D(e.TEXTURE_2D,Ee,Te,we[0].width,we[0].height);for(let ne=0,Y=we.length;ne<Y;ne++)fe=we[ne],s.format!==zt?re!==null?L?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,re,fe.data):t.compressedTexImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,fe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,re,xe,fe.data):t.texImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,re,xe,fe.data)}else if(s.isDataArrayTexture)if(L){if(se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Te,te.width,te.height,te.depth),ae)if(s.layerUpdates.size>0){const ne=Vr(te.width,te.height,s.format,s.type);for(const Y of s.layerUpdates){const Ae=te.data.subarray(Y*ne/te.data.BYTES_PER_ELEMENT,(Y+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,re,xe,Ae)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,re,xe,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,te.width,te.height,te.depth,0,re,xe,te.data);else if(s.isData3DTexture)L?(se&&t.texStorage3D(e.TEXTURE_3D,Ee,Te,te.width,te.height,te.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,re,xe,te.data)):t.texImage3D(e.TEXTURE_3D,0,Te,te.width,te.height,te.depth,0,re,xe,te.data);else if(s.isFramebufferTexture){if(se)if(L)t.texStorage2D(e.TEXTURE_2D,Ee,Te,te.width,te.height);else{let ne=te.width,Y=te.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(e.TEXTURE_2D,Ae,Te,ne,Y,0,re,xe,null),ne>>=1,Y>>=1}}else if(we.length>0){if(L&&se){const ne=Me(we[0]);t.texStorage2D(e.TEXTURE_2D,Ee,Te,ne.width,ne.height)}for(let ne=0,Y=we.length;ne<Y;ne++)fe=we[ne],L?ae&&t.texSubImage2D(e.TEXTURE_2D,ne,0,0,re,xe,fe):t.texImage2D(e.TEXTURE_2D,ne,Te,re,xe,fe);s.generateMipmaps=!1}else if(L){if(se){const ne=Me(te);t.texStorage2D(e.TEXTURE_2D,Ee,Te,ne.width,ne.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,xe,te)}else t.texImage2D(e.TEXTURE_2D,0,Te,re,xe,te);d(s)&&l(j),Se.__version=X.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function oe(v,s,w){if(s.image.length!==6)return;const j=We(v,s),J=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,v.__webglTexture,e.TEXTURE0+w);const X=i.get(J);if(J.version!==X.__version||j===!0){t.activeTexture(e.TEXTURE0+w);const Se=ut.getPrimaries(ut.workingColorSpace),ie=s.colorSpace===En?null:ut.getPrimaries(s.colorSpace),be=s.colorSpace===En||Se===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ne=s.isCompressedTexture||s.image[0].isCompressedTexture,te=s.image[0]&&s.image[0].isDataTexture,re=[];for(let Y=0;Y<6;Y++)!Ne&&!te?re[Y]=y(s.image[Y],!0,a.maxCubemapSize):re[Y]=te?s.image[Y].image:s.image[Y],re[Y]=Ze(s,re[Y]);const xe=re[0],Te=r.convert(s.format,s.colorSpace),fe=r.convert(s.type),we=C(s.internalFormat,Te,fe,s.colorSpace),L=s.isVideoTexture!==!0,se=X.__version===void 0||j===!0,ae=J.dataReady;let Ee=F(s,xe);ve(e.TEXTURE_CUBE_MAP,s);let ne;if(Ne){L&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,we,xe.width,xe.height);for(let Y=0;Y<6;Y++){ne=re[Y].mipmaps;for(let Ae=0;Ae<ne.length;Ae++){const Oe=ne[Ae];s.format!==zt?Te!==null?L?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,0,0,Oe.width,Oe.height,Te,Oe.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,we,Oe.width,Oe.height,0,Oe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,0,0,Oe.width,Oe.height,Te,fe,Oe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,we,Oe.width,Oe.height,0,Te,fe,Oe.data)}}}else{if(ne=s.mipmaps,L&&se){ne.length>0&&Ee++;const Y=Me(re[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,we,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,re[Y].width,re[Y].height,Te,fe,re[Y].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,we,re[Y].width,re[Y].height,0,Te,fe,re[Y].data);for(let Ae=0;Ae<ne.length;Ae++){const tt=ne[Ae].image[Y].image;L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,0,0,tt.width,tt.height,Te,fe,tt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,we,tt.width,tt.height,0,Te,fe,tt.data)}}else{L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Te,fe,re[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,we,Te,fe,re[Y]);for(let Ae=0;Ae<ne.length;Ae++){const Oe=ne[Ae];L?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,0,0,Te,fe,Oe.image[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,we,Te,fe,Oe.image[Y])}}}d(s)&&l(e.TEXTURE_CUBE_MAP),X.__version=J.version,s.onUpdate&&s.onUpdate(s)}v.__version=s.version}function le(v,s,w,j,J,X){const Se=r.convert(w.format,w.colorSpace),ie=r.convert(w.type),be=C(w.internalFormat,Se,ie,w.colorSpace),Ne=i.get(s),te=i.get(w);if(te.__renderTarget=s,!Ne.__hasExternalTextures){const re=Math.max(1,s.width>>X),xe=Math.max(1,s.height>>X);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?t.texImage3D(J,X,be,re,xe,s.depth,0,Se,ie,null):t.texImage2D(J,X,be,re,xe,0,Se,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,v),ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,J,te.__webglTexture,0,b(s)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,J,te.__webglTexture,X),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(v,s,w){if(e.bindRenderbuffer(e.RENDERBUFFER,v),s.depthBuffer){const j=s.depthTexture,J=j&&j.isDepthTexture?j.type:null,X=R(s.stencilBuffer,J),Se=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),X,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),X,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,X,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,v)}else{const j=s.textures;for(let J=0;J<j.length;J++){const X=j[J],Se=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),be=C(X.internalFormat,Se,ie,X.colorSpace);ft(s)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,b(s),be,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,b(s),be,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,be,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(v,s,w){const j=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,v),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(s.depthTexture);if(J.__renderTarget=s,(!J.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,s.depthTexture.addEventListener("dispose",P)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),ve(e.TEXTURE_CUBE_MAP,s.depthTexture);const Ne=r.convert(s.depthTexture.format),te=r.convert(s.depthTexture.type);let re;s.depthTexture.format===Rn?re=e.DEPTH_COMPONENT24:s.depthTexture.format===Sn&&(re=e.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,re,s.width,s.height,0,Ne,te,null)}}else Q(s.depthTexture,0);const X=J.__webglTexture,Se=b(s),ie=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+w:e.TEXTURE_2D,be=s.depthTexture.format===Sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Rn)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,ie,X,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,be,ie,X,0);else if(s.depthTexture.format===Sn)ft(s)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,ie,X,0,Se):e.framebufferTexture2D(e.FRAMEBUFFER,be,ie,X,0);else throw new Error("Unknown depthTexture format")}function ye(v){const s=i.get(v),w=v.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==v.depthTexture){const j=v.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),j){const J=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),s.__depthDisposeCallback=J}s.__boundDepthTexture=j}if(v.depthTexture&&!s.__autoAllocateDepthBuffer)if(w)for(let j=0;j<6;j++)De(s.__webglFramebuffer[j],v,j);else{const j=v.texture.mipmaps;j&&j.length>0?De(s.__webglFramebuffer[0],v,0):De(s.__webglFramebuffer,v,0)}else if(w){s.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[j]),s.__webglDepthbuffer[j]===void 0)s.__webglDepthbuffer[j]=e.createRenderbuffer(),Fe(s.__webglDepthbuffer[j],v,!1);else{const J=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=s.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,X)}}else{const j=v.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Fe(s.__webglDepthbuffer,v,!1);else{const J=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,X)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function et(v,s,w){const j=i.get(v);s!==void 0&&le(j.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&ye(v)}function Xe(v){const s=v.texture,w=i.get(v),j=i.get(s);v.addEventListener("dispose",N);const J=v.textures,X=v.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=s.version,o.memory.textures++),X){w.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer[ie]=[];for(let be=0;be<s.mipmaps.length;be++)w.__webglFramebuffer[ie][be]=e.createFramebuffer()}else w.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer=[];for(let ie=0;ie<s.mipmaps.length;ie++)w.__webglFramebuffer[ie]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(Se)for(let ie=0,be=J.length;ie<be;ie++){const Ne=i.get(J[ie]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=e.createTexture(),o.memory.textures++)}if(v.samples>0&&ft(v)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let ie=0;ie<J.length;ie++){const be=J[ie];w.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[ie]);const Ne=r.convert(be.format,be.colorSpace),te=r.convert(be.type),re=C(be.internalFormat,Ne,te,be.colorSpace,v.isXRRenderTarget===!0),xe=b(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,re,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,w.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(w.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),ve(e.TEXTURE_CUBE_MAP,s);for(let ie=0;ie<6;ie++)if(s.mipmaps&&s.mipmaps.length>0)for(let be=0;be<s.mipmaps.length;be++)le(w.__webglFramebuffer[ie][be],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be);else le(w.__webglFramebuffer[ie],v,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);d(s)&&l(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,be=J.length;ie<be;ie++){const Ne=J[ie],te=i.get(Ne);let re=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(re=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,te.__webglTexture),ve(re,Ne),le(w.__webglFramebuffer,v,Ne,e.COLOR_ATTACHMENT0+ie,re,0),d(Ne)&&l(re)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ie=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),ve(ie,s),s.mipmaps&&s.mipmaps.length>0)for(let be=0;be<s.mipmaps.length;be++)le(w.__webglFramebuffer[be],v,s,e.COLOR_ATTACHMENT0,ie,be);else le(w.__webglFramebuffer,v,s,e.COLOR_ATTACHMENT0,ie,0);d(s)&&l(ie),t.unbindTexture()}v.depthBuffer&&ye(v)}function Ye(v){const s=v.textures;for(let w=0,j=s.length;w<j;w++){const J=s[w];if(d(J)){const X=M(v),Se=i.get(J).__webglTexture;t.bindTexture(X,Se),l(X),t.unbindTexture()}}}const qe=[],Be=[];function rt(v){if(v.samples>0){if(ft(v)===!1){const s=v.textures,w=v.width,j=v.height;let J=e.COLOR_BUFFER_BIT;const X=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(v),ie=s.length>1;if(ie)for(let Ne=0;Ne<s.length;Ne++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const be=v.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ne=0;Ne<s.length;Ne++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Ne]);const te=i.get(s[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,w,j,0,0,w,j,J,e.NEAREST),f===!0&&(qe.length=0,Be.length=0,qe.push(e.COLOR_ATTACHMENT0+Ne),v.depthBuffer&&v.resolveDepthBuffer===!1&&(qe.push(X),Be.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let Ne=0;Ne<s.length;Ne++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Ne]);const te=i.get(s[Ne]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&f){const s=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function b(v){return Math.min(a.maxSamples,v.samples)}function ft(v){const s=i.get(v);return v.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function $e(v){const s=o.render.frame;m.get(v)!==s&&(m.set(v,s),v.update())}function Ze(v,s){const w=v.colorSpace,j=v.format,J=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||w!==Lt&&w!==En&&(ut.getTransfer(w)===ct?(j!==zt||J!==Bt)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",w)),s}function Me(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(u.width=v.naturalWidth||v.width,u.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(u.width=v.displayWidth,u.height=v.displayHeight):(u.width=v.width,u.height=v.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=$,this.setTexture2D=Q,this.setTexture2DArray=z,this.setTexture3D=k,this.setTextureCube=ce,this.rebindTextures=et,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $u(e,n){function t(i,a=En){let r;const o=ut.getTransfer(a);if(i===Bt)return e.UNSIGNED_BYTE;if(i===Pa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===wa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Jo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===es)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ts)return e.BYTE;if(i===ns)return e.SHORT;if(i===li)return e.UNSIGNED_SHORT;if(i===Ia)return e.INT;if(i===dn)return e.UNSIGNED_INT;if(i===Jt)return e.FLOAT;if(i===tn)return e.HALF_FLOAT;if(i===is)return e.ALPHA;if(i===rs)return e.RGB;if(i===zt)return e.RGBA;if(i===Rn)return e.DEPTH_COMPONENT;if(i===Sn)return e.DEPTH_STENCIL;if(i===as)return e.RED;if(i===La)return e.RED_INTEGER;if(i===Gn)return e.RG;if(i===Ca)return e.RG_INTEGER;if(i===ba)return e.RGBA_INTEGER;if(i===Ei||i===Si||i===xi||i===Mi)if(o===ct)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ei)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ei)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Si)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ar||i===or||i===sr||i===cr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ar)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===or)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lr||i===fr||i===dr||i===ur||i===pr||i===hr||i===mr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lr||i===fr)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ur)return r.COMPRESSED_R11_EAC;if(i===pr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hr)return r.COMPRESSED_RG11_EAC;if(i===mr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_r||i===gr||i===vr||i===Er||i===Sr||i===xr||i===Mr||i===Tr||i===Ar||i===Rr||i===br||i===Cr||i===Lr||i===Pr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_r)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Er)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ar)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===br)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pr)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wr||i===Dr||i===Ir)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===wr)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ir)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ur||i===Nr||i===yr||i===Fr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ur)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ju=`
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

}`;class Qu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Da(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Yt({vertexShader:Zu,fragmentShader:ju,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ju extends xo{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",f=1,u=null,m=null,g=null,p=null,E=null,A=null;const y=typeof XRWebGLBinding<"u",d=new Qu,l={},M=t.getContextAttributes();let C=null,R=null;const F=[],P=[],N=new St;let _=null;const S=new xn;S.viewport=new Rt;const ee=new xn;ee.viewport=new Rt;const I=[S,ee],$=new Mo;let q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=F[Z];return oe===void 0&&(oe=new vi,F[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=F[Z];return oe===void 0&&(oe=new vi,F[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=F[Z];return oe===void 0&&(oe=new vi,F[Z]=oe),oe.getHandSpace()};function Q(Z){const oe=P.indexOf(Z.inputSource);if(oe===-1)return;const le=F[oe];le!==void 0&&(le.update(Z.inputSource,Z.frame,u||o),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",k);for(let Z=0;Z<F.length;Z++){const oe=P[Z];oe!==null&&(P[Z]=null,F[Z].disconnect(oe))}q=null,K=null,d.reset();for(const Z in l)delete l[Z];n.setRenderTarget(C),E=null,p=null,g=null,a=null,R=null,st.stop(),i.isPresenting=!1,n.setPixelRatio(_),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return p!==null?p:E},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return A},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(C=n.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",z),a.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(N),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Fe=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?Sn:Rn,Fe=M.stencil?Bn:dn);const ye={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(ye),a.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),R=new Ht(p.textureWidth,p.textureHeight,{format:zt,type:Bt,depthTexture:new oi(p.textureWidth,p.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};E=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),R=new Ht(E.framebufferWidth,E.framebufferHeight,{format:zt,type:Bt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await a.requestReferenceSpace(c),st.setContext(a),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(Z){for(let oe=0;oe<Z.removed.length;oe++){const le=Z.removed[oe],Fe=P.indexOf(le);Fe>=0&&(P[Fe]=null,F[Fe].disconnect(le))}for(let oe=0;oe<Z.added.length;oe++){const le=Z.added[oe];let Fe=P.indexOf(le);if(Fe===-1){for(let ye=0;ye<F.length;ye++)if(ye>=P.length){P.push(le),Fe=ye;break}else if(P[ye]===null){P[ye]=le,Fe=ye;break}if(Fe===-1)break}const De=F[Fe];De&&De.connect(le)}}const ce=new He,de=new He;function Le(Z,oe,le){ce.setFromMatrixPosition(oe.matrixWorld),de.setFromMatrixPosition(le.matrixWorld);const Fe=ce.distanceTo(de),De=oe.projectionMatrix.elements,ye=le.projectionMatrix.elements,et=De[14]/(De[10]-1),Xe=De[14]/(De[10]+1),Ye=(De[9]+1)/De[5],qe=(De[9]-1)/De[5],Be=(De[8]-1)/De[0],rt=(ye[8]+1)/ye[0],b=et*Be,ft=et*rt,$e=Fe/(-Be+rt),Ze=$e*-Be;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ze),Z.translateZ($e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),De[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Me=et+$e,v=Xe+$e,s=b-Ze,w=ft+(Fe-Ze),j=Ye*Xe/v*Me,J=qe*Xe/v*Me;Z.projectionMatrix.makePerspective(s,w,j,J,Me,v),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ue(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let oe=Z.near,le=Z.far;d.texture!==null&&(d.depthNear>0&&(oe=d.depthNear),d.depthFar>0&&(le=d.depthFar)),$.near=ee.near=S.near=oe,$.far=ee.far=S.far=le,(q!==$.near||K!==$.far)&&(a.updateRenderState({depthNear:$.near,depthFar:$.far}),q=$.near,K=$.far),$.layers.mask=Z.layers.mask|6,S.layers.mask=$.layers.mask&-5,ee.layers.mask=$.layers.mask&-3;const Fe=Z.parent,De=$.cameras;Ue($,Fe);for(let ye=0;ye<De.length;ye++)Ue(De[ye],Fe);De.length===2?Le($,S,ee):$.projectionMatrix.copy(S.projectionMatrix),ve(Z,$,Fe)};function ve(Z,oe,le){le===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=To*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(p===null&&E===null))return f},this.setFoveation=function(Z){f=Z,p!==null&&(p.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh($)},this.getCameraTexture=function(Z){return l[Z]};let We=null;function ot(Z,oe){if(m=oe.getViewerPose(u||o),A=oe,m!==null){const le=m.views;E!==null&&(n.setRenderTargetFramebuffer(R,E.framebuffer),n.setRenderTarget(R));let Fe=!1;le.length!==$.cameras.length&&($.cameras.length=0,Fe=!0);for(let Xe=0;Xe<le.length;Xe++){const Ye=le[Xe];let qe=null;if(E!==null)qe=E.getViewport(Ye);else{const rt=g.getViewSubImage(p,Ye);qe=rt.viewport,Xe===0&&(n.setRenderTargetTextures(R,rt.colorTexture,rt.depthStencilTexture),n.setRenderTarget(R))}let Be=I[Xe];Be===void 0&&(Be=new xn,Be.layers.enable(Xe),Be.viewport=new Rt,I[Xe]=Be),Be.matrix.fromArray(Ye.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ye.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(qe.x,qe.y,qe.width,qe.height),Xe===0&&($.matrix.copy(Be.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Fe===!0&&$.cameras.push(Be)}const De=a.enabledFeatures;if(De&&De.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){g=i.getBinding();const Xe=g.getDepthInformation(le[0]);Xe&&Xe.isValid&&Xe.texture&&d.init(Xe,a.renderState)}if(De&&De.includes("camera-access")&&y){n.state.unbindTexture(),g=i.getBinding();for(let Xe=0;Xe<le.length;Xe++){const Ye=le[Xe].camera;if(Ye){let qe=l[Ye];qe||(qe=new Da,l[Ye]=qe);const Be=g.getCameraImage(Ye);qe.sourceTexture=Be}}}}for(let le=0;le<F.length;le++){const Fe=P[le],De=F[le];Fe!==null&&De!==void 0&&De.update(Fe,oe,u||o)}We&&We(Z,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),A=null}const st=new Qa;st.setAnimationLoop(ot),this.setAnimationLoop=function(Z){We=Z},this.dispose=function(){}}}const an=new ya,ep=new Vt;function tp(e,n){function t(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function i(d,l){l.color.getRGB(d.fogColor.value,Na(e)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function a(d,l,M,C,R){l.isMeshBasicMaterial?r(d,l):l.isMeshLambertMaterial?(r(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(d,l),g(d,l)):l.isMeshPhongMaterial?(r(d,l),m(d,l),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(d,l),p(d,l),l.isMeshPhysicalMaterial&&E(d,l,R)):l.isMeshMatcapMaterial?(r(d,l),A(d,l)):l.isMeshDepthMaterial?r(d,l):l.isMeshDistanceMaterial?(r(d,l),y(d,l)):l.isMeshNormalMaterial?r(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&c(d,l)):l.isPointsMaterial?f(d,l,M,C):l.isSpriteMaterial?u(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,t(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===Ct&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,t(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===Ct&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,t(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,t(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);const M=n.get(l),C=M.envMap,R=M.envMapRotation;C&&(d.envMap.value=C,an.copy(R),an.x*=-1,an.y*=-1,an.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),d.envMapRotation.value.setFromMatrix4(ep.makeRotationFromEuler(an)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform))}function c(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function f(d,l,M,C){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*M,d.scale.value=C*.5,l.map&&(d.map.value=l.map,t(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function u(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,t(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,t(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function m(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function g(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function p(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function E(d,l,M){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Ct&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,l){l.matcap&&(d.matcap.value=l.matcap)}function y(d,l){const M=n.get(l).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function np(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(M,C){const R=C.program;i.uniformBlockBinding(M,R)}function u(M,C){let R=a[M.id];R===void 0&&(A(M),R=m(M),a[M.id]=R,M.addEventListener("dispose",d));const F=C.program;i.updateUBOMapping(M,F);const P=n.render.frame;r[M.id]!==P&&(p(M),r[M.id]=P)}function m(M){const C=g();M.__bindingPointIndex=C;const R=e.createBuffer(),F=M.__size,P=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,F,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,R),R}function g(){for(let M=0;M<c;M++)if(o.indexOf(M)===-1)return o.push(M),M;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const C=a[M.id],R=M.uniforms,F=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,N=R.length;P<N;P++){const _=Array.isArray(R[P])?R[P]:[R[P]];for(let S=0,ee=_.length;S<ee;S++){const I=_[S];if(E(I,P,S,F)===!0){const $=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let K=0;for(let Q=0;Q<q.length;Q++){const z=q[Q],k=y(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,$+K,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,K),K+=k.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,$,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(M,C,R,F){const P=M.value,N=C+"_"+R;if(F[N]===void 0)return typeof P=="number"||typeof P=="boolean"?F[N]=P:F[N]=P.clone(),!0;{const _=F[N];if(typeof P=="number"||typeof P=="boolean"){if(_!==P)return F[N]=P,!0}else if(_.equals(P)===!1)return _.copy(P),!0}return!1}function A(M){const C=M.uniforms;let R=0;const F=16;for(let N=0,_=C.length;N<_;N++){const S=Array.isArray(C[N])?C[N]:[C[N]];for(let ee=0,I=S.length;ee<I;ee++){const $=S[ee],q=Array.isArray($.value)?$.value:[$.value];for(let K=0,Q=q.length;K<Q;K++){const z=q[K],k=y(z),ce=R%F,de=ce%k.boundary,Le=ce+de;R+=de,Le!==0&&F-Le<k.storage&&(R+=F-Le),$.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=R,R+=k.storage}}}const P=R%F;return P>0&&(R+=F-P),M.__size=R,M.__cache={},this}function y(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):at("WebGLRenderer: Unsupported uniform value type.",M),C}function d(M){const C=M.target;C.removeEventListener("dispose",d);const R=o.indexOf(C.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function l(){for(const M in a)e.deleteBuffer(a[M]);o=[],a={},r={}}return{bind:f,update:u,dispose:l}}const ip=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yt=null;function rp(){return yt===null&&(yt=new Ao(ip,16,16,Gn,tn),yt.name="DFG_LUT",yt.minFilter=Et,yt.magFilter=Et,yt.wrapS=si,yt.wrapT=si,yt.generateMipmaps=!1,yt.needsUpdate=!0),yt}class ap{constructor(n={}){const{canvas:t=go(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:E=Bt}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;const y=E,d=new Set([ba,Ca,La]),l=new Set([Bt,dn,li,Bn,Pa,wa]),M=new Uint32Array(4),C=new Int32Array(4);let R=null,F=null;const P=[],N=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ut,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let ee=!1;this._outputColorSpace=fn;let I=0,$=0,q=null,K=-1,Q=null;const z=new Rt,k=new Rt;let ce=null;const de=new Je(0);let Le=0,Ue=t.width,ve=t.height,We=1,ot=null,st=null;const Z=new Rt(0,0,Ue,ve),oe=new Rt(0,0,Ue,ve);let le=!1;const Fe=new Ma;let De=!1,ye=!1;const et=new Vt,Xe=new He,Ye=new Rt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function rt(){return q===null?We:1}let b=i;function ft(h,U){return t.getContext(h,U)}try{const h={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vo}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",tt,!1),b===null){const U="webgl2";if(b=ft(U,h),b===null)throw ft(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw lt("WebGLRenderer: "+h.message),h}let $e,Ze,Me,v,s,w,j,J,X,Se,ie,be,Ne,te,re,xe,Te,fe,we,L,se,ae,Ee;function ne(){$e=new ad(b),$e.init(),se=new $u(b,$e),Ze=new jf(b,$e,n,se),Me=new Yu(b,$e),Ze.reversedDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),v=new cd(b),s=new Uu,w=new qu(b,$e,Me,s,Ze,se,v),j=new rd(S),J=new uc(b),ae=new $f(b,J),X=new od(b,J,v,ae),Se=new fd(b,X,J,ae,v),fe=new ld(b,Ze,w),re=new Qf(s),ie=new Iu(S,j,$e,Ze,ae,re),be=new tp(S,s),Ne=new yu,te=new Vu($e),Te=new qf(S,j,Me,Se,A,f),xe=new Ku(S,Se,Ze),Ee=new np(b,v,Ze,Me),we=new Zf(b,$e,v),L=new sd(b,$e,v),v.programs=ie.programs,S.capabilities=Ze,S.extensions=$e,S.properties=s,S.renderLists=Ne,S.shadowMap=xe,S.state=Me,S.info=v}ne(),y!==Bt&&(_=new ud(y,t.width,t.height,a,r));const Y=new Ju(S,b);this.xr=Y,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const h=$e.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=$e.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(h){h!==void 0&&(We=h,this.setSize(Ue,ve,!1))},this.getSize=function(h){return h.set(Ue,ve)},this.setSize=function(h,U,W=!0){if(Y.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=h,ve=U,t.width=Math.floor(h*We),t.height=Math.floor(U*We),W===!0&&(t.style.width=h+"px",t.style.height=U+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,h,U)},this.getDrawingBufferSize=function(h){return h.set(Ue*We,ve*We).floor()},this.setDrawingBufferSize=function(h,U,W){Ue=h,ve=U,We=W,t.width=Math.floor(h*W),t.height=Math.floor(U*W),this.setViewport(0,0,h,U)},this.setEffects=function(h){if(y===Bt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let U=0;U<h.length;U++)if(h[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(z)},this.getViewport=function(h){return h.copy(Z)},this.setViewport=function(h,U,W,H){h.isVector4?Z.set(h.x,h.y,h.z,h.w):Z.set(h,U,W,H),Me.viewport(z.copy(Z).multiplyScalar(We).round())},this.getScissor=function(h){return h.copy(oe)},this.setScissor=function(h,U,W,H){h.isVector4?oe.set(h.x,h.y,h.z,h.w):oe.set(h,U,W,H),Me.scissor(k.copy(oe).multiplyScalar(We).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(h){Me.setScissorTest(le=h)},this.setOpaqueSort=function(h){ot=h},this.setTransparentSort=function(h){st=h},this.getClearColor=function(h){return h.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(h=!0,U=!0,W=!0){let H=0;if(h){let G=!1;if(q!==null){const he=q.texture.format;G=d.has(he)}if(G){const he=q.texture.type,ge=l.has(he),me=Te.getClearColor(),Re=Te.getClearAlpha(),Ce=me.r,Ge=me.g,Ve=me.b;ge?(M[0]=Ce,M[1]=Ge,M[2]=Ve,M[3]=Re,b.clearBufferuiv(b.COLOR,0,M)):(C[0]=Ce,C[1]=Ge,C[2]=Ve,C[3]=Re,b.clearBufferiv(b.COLOR,0,C))}else H|=b.COLOR_BUFFER_BIT}U&&(H|=b.DEPTH_BUFFER_BIT),W&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",tt,!1),Te.dispose(),Ne.dispose(),te.dispose(),s.dispose(),j.dispose(),Se.dispose(),ae.dispose(),Ee.dispose(),ie.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Wn),Y.removeEventListener("sessionend",zn),bt.stop()};function Ae(h){h.preventDefault(),tr("WebGLRenderer: Context Lost."),ee=!0}function Oe(){tr("WebGLRenderer: Context Restored."),ee=!1;const h=v.autoReset,U=xe.enabled,W=xe.autoUpdate,H=xe.needsUpdate,G=xe.type;ne(),v.autoReset=h,xe.enabled=U,xe.autoUpdate=W,xe.needsUpdate=H,xe.type=G}function tt(h){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Qe(h){const U=h.target;U.removeEventListener("dispose",Qe),Pt(U)}function Pt(h){Dt(h),s.remove(h)}function Dt(h){const U=s.get(h).programs;U!==void 0&&(U.forEach(function(W){ie.releaseProgram(W)}),h.isShaderMaterial&&ie.releaseShaderCache(h))}this.renderBufferDirect=function(h,U,W,H,G,he){U===null&&(U=qe);const ge=G.isMesh&&G.matrixWorld.determinant()<0,me=$n(h,U,W,H,G);Me.setMaterial(H,ge);let Re=W.index,Ce=1;if(H.wireframe===!0){if(Re=X.getWireframeAttribute(W),Re===void 0)return;Ce=2}const Ge=W.drawRange,Ve=W.attributes.position;let Pe=Ge.start*Ce,x=(Ge.start+Ge.count)*Ce;he!==null&&(Pe=Math.max(Pe,he.start*Ce),x=Math.min(x,(he.start+he.count)*Ce)),Re!==null?(Pe=Math.max(Pe,0),x=Math.min(x,Re.count)):Ve!=null&&(Pe=Math.max(Pe,0),x=Math.min(x,Ve.count));const O=x-Pe;if(O<0||O===1/0)return;ae.setup(G,H,me,W,Re);let V,T=we;if(Re!==null&&(V=J.get(Re),T=L,T.setIndex(V)),G.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*rt()),T.setMode(b.LINES)):T.setMode(b.TRIANGLES);else if(G.isLine){let D=H.linewidth;D===void 0&&(D=1),Me.setLineWidth(D*rt()),G.isLineSegments?T.setMode(b.LINES):G.isLineLoop?T.setMode(b.LINE_LOOP):T.setMode(b.LINE_STRIP)}else G.isPoints?T.setMode(b.POINTS):G.isSprite&&T.setMode(b.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ta("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),T.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))T.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const D=G._multiDrawStarts,B=G._multiDrawCounts,ue=G._multiDrawCount,pe=Re?J.get(Re).bytesPerElement:1,Ie=s.get(H).currentProgram.getUniforms();for(let pt=0;pt<ue;pt++)Ie.setValue(b,"_gl_DrawID",pt),T.render(D[pt]/pe,B[pt])}else if(G.isInstancedMesh)T.renderInstances(Pe,O,G.count);else if(W.isInstancedBufferGeometry){const D=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,B=Math.min(W.instanceCount,D);T.renderInstances(Pe,O,B)}else T.render(Pe,O)};function kn(h,U,W){h.transparent===!0&&h.side===Gt&&h.forceSinglePass===!1?(h.side=Ct,h.needsUpdate=!0,nn(h,U,W),h.side=An,h.needsUpdate=!0,nn(h,U,W),h.side=Gt):nn(h,U,W)}this.compile=function(h,U,W=null){W===null&&(W=h),F=te.get(W),F.init(U),N.push(F),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(F.pushLight(G),G.castShadow&&F.pushShadow(G))}),h!==W&&h.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(F.pushLight(G),G.castShadow&&F.pushShadow(G))}),F.setupLights();const H=new Set;return h.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const he=G.material;if(he)if(Array.isArray(he))for(let ge=0;ge<he.length;ge++){const me=he[ge];kn(me,W,G),H.add(me)}else kn(he,W,G),H.add(he)}),F=N.pop(),H},this.compileAsync=function(h,U,W=null){const H=this.compile(h,U,W);return new Promise(G=>{function he(){if(H.forEach(function(ge){s.get(ge).currentProgram.isReady()&&H.delete(ge)}),H.size===0){G(h);return}setTimeout(he,10)}$e.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ln=null;function pi(h){Ln&&Ln(h)}function Wn(){bt.stop()}function zn(){bt.start()}const bt=new Qa;bt.setAnimationLoop(pi),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(h){Ln=h,Y.setAnimationLoop(h),h===null?bt.stop():bt.start()},Y.addEventListener("sessionstart",Wn),Y.addEventListener("sessionend",zn),this.render=function(h,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;const W=Y.enabled===!0&&Y.isPresenting===!0,H=_!==null&&(q===null||W)&&_.begin(S,q);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),h.isScene===!0&&h.onBeforeRender(S,h,U,q),F=te.get(h,N.length),F.init(U),N.push(F),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Fe.setFromProjectionMatrix(et,nr,U.reversedDepth),ye=this.localClippingEnabled,De=re.init(this.clippingPlanes,ye),R=Ne.get(h,P.length),R.init(),P.push(R),Y.enabled===!0&&Y.isPresenting===!0){const ge=S.xr.getDepthSensingMesh();ge!==null&&un(ge,U,-1/0,S.sortObjects)}un(h,U,0,S.sortObjects),R.finish(),S.sortObjects===!0&&R.sort(ot,st),Be=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Be&&Te.addToRenderList(R,h),this.info.render.frame++,De===!0&&re.beginShadows();const G=F.state.shadowsArray;if(xe.render(G,h,U),De===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&_.hasRenderPass())===!1){const ge=R.opaque,me=R.transmissive;if(F.setupLights(),U.isArrayCamera){const Re=U.cameras;if(me.length>0)for(let Ce=0,Ge=Re.length;Ce<Ge;Ce++){const Ve=Re[Ce];Xn(ge,me,h,Ve)}Be&&Te.render(h);for(let Ce=0,Ge=Re.length;Ce<Ge;Ce++){const Ve=Re[Ce];Pn(R,h,Ve,Ve.viewport)}}else me.length>0&&Xn(ge,me,h,U),Be&&Te.render(h),Pn(R,h,U)}q!==null&&$===0&&(w.updateMultisampleRenderTarget(q),w.updateRenderTargetMipmap(q)),H&&_.end(S),h.isScene===!0&&h.onAfterRender(S,h,U),ae.resetDefaultState(),K=-1,Q=null,N.pop(),N.length>0?(F=N[N.length-1],De===!0&&re.setGlobalState(S.clippingPlanes,F.state.camera)):F=null,P.pop(),P.length>0?R=P[P.length-1]:R=null};function un(h,U,W,H){if(h.visible===!1)return;if(h.layers.test(U.layers)){if(h.isGroup)W=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(U);else if(h.isLight)F.pushLight(h),h.castShadow&&F.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Fe.intersectsSprite(h)){H&&Ye.setFromMatrixPosition(h.matrixWorld).applyMatrix4(et);const ge=Se.update(h),me=h.material;me.visible&&R.push(h,ge,me,W,Ye.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Fe.intersectsObject(h))){const ge=Se.update(h),me=h.material;if(H&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Ye.copy(h.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ye.copy(ge.boundingSphere.center)),Ye.applyMatrix4(h.matrixWorld).applyMatrix4(et)),Array.isArray(me)){const Re=ge.groups;for(let Ce=0,Ge=Re.length;Ce<Ge;Ce++){const Ve=Re[Ce],Pe=me[Ve.materialIndex];Pe&&Pe.visible&&R.push(h,ge,Pe,W,Ye.z,Ve)}}else me.visible&&R.push(h,ge,me,W,Ye.z,null)}}const he=h.children;for(let ge=0,me=he.length;ge<me;ge++)un(he[ge],U,W,H)}function Pn(h,U,W,H){const{opaque:G,transmissive:he,transparent:ge}=h;F.setupLightsView(W),De===!0&&re.setGlobalState(S.clippingPlanes,W),H&&Me.viewport(z.copy(H)),G.length>0&&pn(G,U,W),he.length>0&&pn(he,U,W),ge.length>0&&pn(ge,U,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Xn(h,U,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[H.id]===void 0){const Pe=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[H.id]=new Ht(1,1,{generateMipmaps:!0,type:Pe?tn:Bt,minFilter:Qt,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const he=F.state.transmissionRenderTarget[H.id],ge=H.viewport||z;he.setSize(ge.z*S.transmissionResolutionScale,ge.w*S.transmissionResolutionScale);const me=S.getRenderTarget(),Re=S.getActiveCubeFace(),Ce=S.getActiveMipmapLevel();S.setRenderTarget(he),S.getClearColor(de),Le=S.getClearAlpha(),Le<1&&S.setClearColor(16777215,.5),S.clear(),Be&&Te.render(W);const Ge=S.toneMapping;S.toneMapping=Ut;const Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),F.setupLightsView(H),De===!0&&re.setGlobalState(S.clippingPlanes,H),pn(h,W,H),w.updateMultisampleRenderTarget(he),w.updateRenderTargetMipmap(he),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let x=0,O=U.length;x<O;x++){const V=U[x],{object:T,geometry:D,material:B,group:ue}=V;if(B.side===Gt&&T.layers.test(H.layers)){const pe=B.side;B.side=Ct,B.needsUpdate=!0,Kn(T,W,H,D,B,ue),B.side=pe,B.needsUpdate=!0,Pe=!0}}Pe===!0&&(w.updateMultisampleRenderTarget(he),w.updateRenderTargetMipmap(he))}S.setRenderTarget(me,Re,Ce),S.setClearColor(de,Le),Ve!==void 0&&(H.viewport=Ve),S.toneMapping=Ge}function pn(h,U,W){const H=U.isScene===!0?U.overrideMaterial:null;for(let G=0,he=h.length;G<he;G++){const ge=h[G],{object:me,geometry:Re,group:Ce}=ge;let Ge=ge.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),me.layers.test(W.layers)&&Kn(me,U,W,Re,Ge,Ce)}}function Kn(h,U,W,H,G,he){h.onBeforeRender(S,U,W,H,G,he),h.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),G.onBeforeRender(S,U,W,H,h,he),G.transparent===!0&&G.side===Gt&&G.forceSinglePass===!1?(G.side=Ct,G.needsUpdate=!0,S.renderBufferDirect(W,U,H,G,h,he),G.side=An,G.needsUpdate=!0,S.renderBufferDirect(W,U,H,G,h,he),G.side=Gt):S.renderBufferDirect(W,U,H,G,h,he),h.onAfterRender(S,U,W,H,G,he)}function nn(h,U,W){U.isScene!==!0&&(U=qe);const H=s.get(h),G=F.state.lights,he=F.state.shadowsArray,ge=G.state.version,me=ie.getParameters(h,G.state,he,U,W),Re=ie.getProgramCacheKey(me);let Ce=H.programs;H.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ge=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;H.envMap=j.get(h.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&h.envMap===null?U.environmentRotation:h.envMapRotation,Ce===void 0&&(h.addEventListener("dispose",Qe),Ce=new Map,H.programs=Ce);let Ve=Ce.get(Re);if(Ve!==void 0){if(H.currentProgram===Ve&&H.lightsStateVersion===ge)return qn(h,me),Ve}else me.uniforms=ie.getUniforms(h),h.onBeforeCompile(me,S),Ve=ie.acquireProgram(me,Re),Ce.set(Re,Ve),H.uniforms=me.uniforms;const Pe=H.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Pe.clippingPlanes=re.uniform),qn(h,me),H.needsLights=mi(h),H.lightsStateVersion=ge,H.needsLights&&(Pe.ambientLightColor.value=G.state.ambient,Pe.lightProbe.value=G.state.probe,Pe.directionalLights.value=G.state.directional,Pe.directionalLightShadows.value=G.state.directionalShadow,Pe.spotLights.value=G.state.spot,Pe.spotLightShadows.value=G.state.spotShadow,Pe.rectAreaLights.value=G.state.rectArea,Pe.ltc_1.value=G.state.rectAreaLTC1,Pe.ltc_2.value=G.state.rectAreaLTC2,Pe.pointLights.value=G.state.point,Pe.pointLightShadows.value=G.state.pointShadow,Pe.hemisphereLights.value=G.state.hemi,Pe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pe.spotLightMatrix.value=G.state.spotLightMatrix,Pe.spotLightMap.value=G.state.spotLightMap,Pe.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=Ve,H.uniformsList=null,Ve}function Yn(h){if(h.uniformsList===null){const U=h.currentProgram.getUniforms();h.uniformsList=ai.seqWithValue(U.seq,h.uniforms)}return h.uniformsList}function qn(h,U){const W=s.get(h);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function $n(h,U,W,H,G){U.isScene!==!0&&(U=qe),w.resetTextureUnits();const he=U.fog,ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,me=q===null?S.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Lt,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ce=j.get(H.envMap||ge,Re),Ge=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!W.morphAttributes.position,x=!!W.morphAttributes.normal,O=!!W.morphAttributes.color;let V=Ut;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(V=S.toneMapping);const T=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,D=T!==void 0?T.length:0,B=s.get(H),ue=F.state.lights;if(De===!0&&(ye===!0||h!==Q)){const dt=h===Q&&H.id===K;re.setState(H,h,dt)}let pe=!1;H.version===B.__version?(B.needsLights&&B.lightsStateVersion!==ue.state.version||B.outputColorSpace!==me||G.isBatchedMesh&&B.batching===!1||!G.isBatchedMesh&&B.batching===!0||G.isBatchedMesh&&B.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&B.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&B.instancing===!1||!G.isInstancedMesh&&B.instancing===!0||G.isSkinnedMesh&&B.skinning===!1||!G.isSkinnedMesh&&B.skinning===!0||G.isInstancedMesh&&B.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&B.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&B.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&B.instancingMorph===!1&&G.morphTexture!==null||B.envMap!==Ce||H.fog===!0&&B.fog!==he||B.numClippingPlanes!==void 0&&(B.numClippingPlanes!==re.numPlanes||B.numIntersection!==re.numIntersection)||B.vertexAlphas!==Ge||B.vertexTangents!==Ve||B.morphTargets!==Pe||B.morphNormals!==x||B.morphColors!==O||B.toneMapping!==V||B.morphTargetsCount!==D)&&(pe=!0):(pe=!0,B.__version=H.version);let Ie=B.currentProgram;pe===!0&&(Ie=nn(H,U,G));let pt=!1,vt=!1,nt=!1;const ke=Ie.getUniforms(),it=B.uniforms;if(Me.useProgram(Ie.program)&&(pt=!0,vt=!0,nt=!0),H.id!==K&&(K=H.id,vt=!0),pt||Q!==h){Me.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),ke.setValue(b,"projectionMatrix",h.projectionMatrix),ke.setValue(b,"viewMatrix",h.matrixWorldInverse);const Mt=ke.map.cameraPosition;Mt!==void 0&&Mt.setValue(b,Xe.setFromMatrixPosition(h.matrixWorld)),Ze.logarithmicDepthBuffer&&ke.setValue(b,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ke.setValue(b,"isOrthographic",h.isOrthographicCamera===!0),Q!==h&&(Q=h,vt=!0,nt=!0)}if(B.needsLights&&(ue.state.directionalShadowMap.length>0&&ke.setValue(b,"directionalShadowMap",ue.state.directionalShadowMap,w),ue.state.spotShadowMap.length>0&&ke.setValue(b,"spotShadowMap",ue.state.spotShadowMap,w),ue.state.pointShadowMap.length>0&&ke.setValue(b,"pointShadowMap",ue.state.pointShadowMap,w)),G.isSkinnedMesh){ke.setOptional(b,G,"bindMatrix"),ke.setOptional(b,G,"bindMatrixInverse");const dt=G.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ke.setValue(b,"boneTexture",dt.boneTexture,w))}G.isBatchedMesh&&(ke.setOptional(b,G,"batchingTexture"),ke.setValue(b,"batchingTexture",G._matricesTexture,w),ke.setOptional(b,G,"batchingIdTexture"),ke.setValue(b,"batchingIdTexture",G._indirectTexture,w),ke.setOptional(b,G,"batchingColorTexture"),G._colorsTexture!==null&&ke.setValue(b,"batchingColorTexture",G._colorsTexture,w));const mt=W.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&fe.update(G,W,Ie),(vt||B.receiveShadow!==G.receiveShadow)&&(B.receiveShadow=G.receiveShadow,ke.setValue(b,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(it.envMapIntensity.value=U.environmentIntensity),it.dfgLUT!==void 0&&(it.dfgLUT.value=rp()),vt&&(ke.setValue(b,"toneMappingExposure",S.toneMappingExposure),B.needsLights&&hi(it,nt),he&&H.fog===!0&&be.refreshFogUniforms(it,he),be.refreshMaterialUniforms(it,H,We,ve,F.state.transmissionRenderTarget[h.id]),ai.upload(b,Yn(B),it,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ai.upload(b,Yn(B),it,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ke.setValue(b,"center",G.center),ke.setValue(b,"modelViewMatrix",G.modelViewMatrix),ke.setValue(b,"normalMatrix",G.normalMatrix),ke.setValue(b,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const dt=H.uniformsGroups;for(let Mt=0,It=dt.length;Mt<It;Mt++){const xt=dt[Mt];Ee.update(xt,Ie),Ee.bind(xt,Ie)}}return Ie}function hi(h,U){h.ambientLightColor.needsUpdate=U,h.lightProbe.needsUpdate=U,h.directionalLights.needsUpdate=U,h.directionalLightShadows.needsUpdate=U,h.pointLights.needsUpdate=U,h.pointLightShadows.needsUpdate=U,h.spotLights.needsUpdate=U,h.spotLightShadows.needsUpdate=U,h.rectAreaLights.needsUpdate=U,h.hemisphereLights.needsUpdate=U}function mi(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(h,U,W){const H=s.get(h);H.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),s.get(h.texture).__webglTexture=U,s.get(h.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,U){const W=s.get(h);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const _i=b.createFramebuffer();this.setRenderTarget=function(h,U=0,W=0){q=h,I=U,$=W;let H=null,G=!1,he=!1;if(h){const me=s.get(h);if(me.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(b.FRAMEBUFFER,me.__webglFramebuffer),z.copy(h.viewport),k.copy(h.scissor),ce=h.scissorTest,Me.viewport(z),Me.scissor(k),Me.setScissorTest(ce),K=-1;return}else if(me.__webglFramebuffer===void 0)w.setupRenderTarget(h);else if(me.__hasExternalTextures)w.rebindTextures(h,s.get(h.texture).__webglTexture,s.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ge=h.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&s.has(Ge)&&(h.width!==Ge.image.width||h.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(h)}}const Re=h.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(he=!0);const Ce=s.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?H=Ce[U][W]:H=Ce[U],G=!0):h.samples>0&&w.useMultisampledRTT(h)===!1?H=s.get(h).__webglMultisampledFramebuffer:Array.isArray(Ce)?H=Ce[W]:H=Ce,z.copy(h.viewport),k.copy(h.scissor),ce=h.scissorTest}else z.copy(Z).multiplyScalar(We).floor(),k.copy(oe).multiplyScalar(We).floor(),ce=le;if(W!==0&&(H=_i),Me.bindFramebuffer(b.FRAMEBUFFER,H)&&Me.drawBuffers(h,H),Me.viewport(z),Me.scissor(k),Me.setScissorTest(ce),G){const me=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,W)}else if(he){const me=U;for(let Re=0;Re<h.textures.length;Re++){const Ce=s.get(h.textures[Re]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Re,Ce.__webglTexture,W,me)}}else if(h!==null&&W!==0){const me=s.get(h.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,me.__webglTexture,W)}K=-1},this.readRenderTargetPixels=function(h,U,W,H,G,he,ge,me=0){if(!(h&&h.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ge!==void 0&&(Re=Re[ge]),Re){Me.bindFramebuffer(b.FRAMEBUFFER,Re);try{const Ce=h.textures[me],Ge=Ce.format,Ve=Ce.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+me),!Ze.textureFormatReadable(Ge)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ve)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=h.width-H&&W>=0&&W<=h.height-G&&b.readPixels(U,W,H,G,se.convert(Ge),se.convert(Ve),he)}finally{const Ce=q!==null?s.get(q).__webglFramebuffer:null;Me.bindFramebuffer(b.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(h,U,W,H,G,he,ge,me=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=s.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ge!==void 0&&(Re=Re[ge]),Re)if(U>=0&&U<=h.width-H&&W>=0&&W<=h.height-G){Me.bindFramebuffer(b.FRAMEBUFFER,Re);const Ce=h.textures[me],Ge=Ce.format,Ve=Ce.type;if(h.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+me),!Ze.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pe=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Pe),b.bufferData(b.PIXEL_PACK_BUFFER,he.byteLength,b.STREAM_READ),b.readPixels(U,W,H,G,se.convert(Ge),se.convert(Ve),0);const x=q!==null?s.get(q).__webglFramebuffer:null;Me.bindFramebuffer(b.FRAMEBUFFER,x);const O=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Eo(b,O,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Pe),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,he),b.deleteBuffer(Pe),b.deleteSync(O),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,U=null,W=0){const H=Math.pow(2,-W),G=Math.floor(h.image.width*H),he=Math.floor(h.image.height*H),ge=U!==null?U.x:0,me=U!==null?U.y:0;w.setTexture2D(h,0),b.copyTexSubImage2D(b.TEXTURE_2D,W,0,0,ge,me,G,he),Me.unbindTexture()};const hn=b.createFramebuffer(),gi=b.createFramebuffer();this.copyTextureToTexture=function(h,U,W=null,H=null,G=0,he=0){let ge,me,Re,Ce,Ge,Ve,Pe,x,O;const V=h.isCompressedTexture?h.mipmaps[he]:h.image;if(W!==null)ge=W.max.x-W.min.x,me=W.max.y-W.min.y,Re=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,Ge=W.min.y,Ve=W.isBox3?W.min.z:0;else{const it=Math.pow(2,-G);ge=Math.floor(V.width*it),me=Math.floor(V.height*it),h.isDataArrayTexture?Re=V.depth:h.isData3DTexture?Re=Math.floor(V.depth*it):Re=1,Ce=0,Ge=0,Ve=0}H!==null?(Pe=H.x,x=H.y,O=H.z):(Pe=0,x=0,O=0);const T=se.convert(U.format),D=se.convert(U.type);let B;U.isData3DTexture?(w.setTexture3D(U,0),B=b.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),B=b.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),B=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,U.unpackAlignment);const ue=b.getParameter(b.UNPACK_ROW_LENGTH),pe=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Ie=b.getParameter(b.UNPACK_SKIP_PIXELS),pt=b.getParameter(b.UNPACK_SKIP_ROWS),vt=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,V.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,V.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ce),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ge),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ve);const nt=h.isDataArrayTexture||h.isData3DTexture,ke=U.isDataArrayTexture||U.isData3DTexture;if(h.isDepthTexture){const it=s.get(h),mt=s.get(U),dt=s.get(it.__renderTarget),Mt=s.get(mt.__renderTarget);Me.bindFramebuffer(b.READ_FRAMEBUFFER,dt.__webglFramebuffer),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let It=0;It<Re;It++)nt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(h).__webglTexture,G,Ve+It),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,s.get(U).__webglTexture,he,O+It)),b.blitFramebuffer(Ce,Ge,ge,me,Pe,x,ge,me,b.DEPTH_BUFFER_BIT,b.NEAREST);Me.bindFramebuffer(b.READ_FRAMEBUFFER,null),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(G!==0||h.isRenderTargetTexture||s.has(h)){const it=s.get(h),mt=s.get(U);Me.bindFramebuffer(b.READ_FRAMEBUFFER,hn),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,gi);for(let dt=0;dt<Re;dt++)nt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,it.__webglTexture,G,Ve+dt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,it.__webglTexture,G),ke?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,mt.__webglTexture,he,O+dt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,mt.__webglTexture,he),G!==0?b.blitFramebuffer(Ce,Ge,ge,me,Pe,x,ge,me,b.COLOR_BUFFER_BIT,b.NEAREST):ke?b.copyTexSubImage3D(B,he,Pe,x,O+dt,Ce,Ge,ge,me):b.copyTexSubImage2D(B,he,Pe,x,Ce,Ge,ge,me);Me.bindFramebuffer(b.READ_FRAMEBUFFER,null),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else ke?h.isDataTexture||h.isData3DTexture?b.texSubImage3D(B,he,Pe,x,O,ge,me,Re,T,D,V.data):U.isCompressedArrayTexture?b.compressedTexSubImage3D(B,he,Pe,x,O,ge,me,Re,T,V.data):b.texSubImage3D(B,he,Pe,x,O,ge,me,Re,T,D,V):h.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,he,Pe,x,ge,me,T,D,V.data):h.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,he,Pe,x,V.width,V.height,T,V.data):b.texSubImage2D(b.TEXTURE_2D,he,Pe,x,ge,me,T,D,V);b.pixelStorei(b.UNPACK_ROW_LENGTH,ue),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,pe),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ie),b.pixelStorei(b.UNPACK_SKIP_ROWS,pt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,vt),he===0&&U.generateMipmaps&&b.generateMipmap(B),Me.unbindTexture()},this.initRenderTarget=function(h){s.get(h).__webglFramebuffer===void 0&&w.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?w.setTextureCube(h,0):h.isData3DTexture?w.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?w.setTexture2DArray(h,0):w.setTexture2D(h,0),Me.unbindTexture()},this.resetState=function(){I=0,$=0,q=null,Me.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(n),t.unpackColorSpace=ut._getUnpackColorSpace()}}function ma(e,n){if(n===Ds)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Gi||n===Xa){let t=e.getIndex();if(t===null){const o=[],c=e.getAttribute("position");if(c!==void 0){for(let f=0;f<c.count;f++)o.push(f);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===Gi)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function op(e){const n=new Map,t=new Map,i=e.clone();return ro(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(f){return t.get(f)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ro(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)ro(e.children[i],n.children[i],t)}class sp extends Is{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new up(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new _a(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _a(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rp(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=On.extractUrlBase(n);o=On.resolveURL(u,this.path)}else o=On.extractUrlBase(n);this.manager.itemStart(n);const c=function(u){a?a(u):console.error(u),r.manager.itemError(n),r.manager.itemEnd(n)},f=new Ka(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(n,function(u){try{r.parse(u,o,function(m){t(m),r.manager.itemEnd(n)},c)}catch(m){c(m)}},i,c)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},c={},f=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(f.decode(new Uint8Array(n,0,4))===ao){try{o[Ke.KHR_BINARY_GLTF]=new bp(n)}catch(g){a&&a(g);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(f.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new Gp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const g=this.pluginCallbacks[m](u);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,o[g.name]=!0}if(r.extensionsUsed)for(let m=0;m<r.extensionsUsed.length;++m){const g=r.extensionsUsed[m],p=r.extensionsRequired||[];switch(g){case Ke.KHR_MATERIALS_UNLIT:o[g]=new fp;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[g]=new Cp(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[g]=new Lp;break;case Ke.KHR_MESH_QUANTIZATION:o[g]=new Pp;break;default:p.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}u.setExtensions(o),u.setPlugins(c),u.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function cp(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function ht(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class lp{constructor(n){this.parser=n,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,f=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let u;const m=new Je(16777215);f.color!==void 0&&m.setRGB(f.color[0],f.color[1],f.color[2],Lt);const g=f.range!==void 0?f.range:0;switch(f.type){case"directional":u=new ri(m),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ns(m),u.distance=g;break;case"spot":u=new Us(m),u.distance=g,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,u.angle=f.spot.outerConeAngle,u.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return u.position.set(0,0,0),Ft(u,f),f.intensity!==void 0&&(u.intensity=f.intensity),u.name=t.createUniqueName(f.name||"light_"+n),a=Promise.resolve(u),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(f){return i._getNodeRef(t.cache,c,f)})}}class fp{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(n,t,i){const a=[];n.color=new Je(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Lt),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,fn))}return Promise.all(a)}}class dp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class up{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new St(r,r)}return Promise.all(a)}}class pp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class hp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class mp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Lt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,fn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class _p{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class gp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(r[0],r[1],r[2],Lt),Promise.all(a)}}class vp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}}class Ep{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(r[0],r[1],r[2],Lt),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,fn)),Promise.all(a)}}class Sp{constructor(n){this.parser=n,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class xp{constructor(n){this.parser=n,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return ht(this.parser,n,this.name)!==null?kt:null}extendMaterialParams(n,t){const i=ht(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Mp{constructor(n){this.parser=n,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class Tp{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class Ap{constructor(n){this.parser=n,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],c=a.images[o.source];let f=i.textureLoader;if(c.uri){const u=i.options.manager.getHandler(c.uri);u!==null&&(f=u)}return i.loadTextureImage(n,o.source,f)}}class _a{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){const f=a.byteOffset||0,u=a.byteLength||0,m=a.count,g=a.byteStride,p=new Uint8Array(c,f,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(m,g,p,a.mode,a.filter).then(function(E){return E.buffer}):o.ready.then(function(){const E=new ArrayBuffer(m*g);return o.decodeGltfBuffer(new Uint8Array(E),m,g,p,a.mode,a.filter),E})})}else return null}}class Rp{constructor(n){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const u of a.primitives)if(u.mode!==wt.TRIANGLES&&u.mode!==wt.TRIANGLE_STRIP&&u.mode!==wt.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,c=[],f={};for(const u in o)c.push(this.parser.getDependency("accessor",o[u]).then(m=>(f[u]=m,f[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(n)),Promise.all(c).then(u=>{const m=u.pop(),g=m.isGroup?m.children:[m],p=u[0].count,E=[];for(const A of g){const y=new Vt,d=new He,l=new jt,M=new He(1,1,1),C=new ys(A.geometry,A.material,p);for(let R=0;R<p;R++)f.TRANSLATION&&d.fromBufferAttribute(f.TRANSLATION,R),f.ROTATION&&l.fromBufferAttribute(f.ROTATION,R),f.SCALE&&M.fromBufferAttribute(f.SCALE,R),C.setMatrixAt(R,y.compose(d,l,M));for(const R in f)if(R==="_COLOR_0"){const F=f[R];C.instanceColor=new Fs(F.array,F.itemSize,F.normalized)}else R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"&&A.geometry.setAttribute(R,f[R]);Ya.prototype.copy.call(C,A),this.parser.assignFinalMaterial(C),E.push(C)}return m.isGroup?(m.clear(),m.add(...E),m):E[0]}))}}const ao="glTF",Un=12,ga={JSON:1313821514,BIN:5130562};class bp{constructor(n){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Un),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ao)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Un,r=new DataView(n,Un);let o=0;for(;o<a;){const c=r.getUint32(o,!0);o+=4;const f=r.getUint32(o,!0);if(o+=4,f===ga.JSON){const u=new Uint8Array(n,Un+o,c);this.content=i.decode(u)}else if(f===ga.BIN){const u=Un+o;this.body=n.slice(u,u+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Cp{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,c={},f={},u={};for(const m in o){const g=ki[m]||m.toLowerCase();c[g]=o[m]}for(const m in n.attributes){const g=ki[m]||m.toLowerCase();if(o[m]!==void 0){const p=i.accessors[n.attributes[m]],E=Tn[p.componentType];u[g]=E.name,f[g]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(m){return new Promise(function(g,p){a.decodeDracoFile(m,function(E){for(const A in E.attributes){const y=E.attributes[A],d=f[A];d!==void 0&&(y.normalized=d)}g(E)},c,u,Lt,p)})})}}class Lp{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Pp{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class oo extends Js{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=c*2,u=c*3,m=a-t,g=(i-t)/m,p=g*g,E=p*g,A=n*u,y=A-u,d=-2*E+3*p,l=E-p,M=1-d,C=l-p+g;for(let R=0;R!==c;R++){const F=o[y+R+c],P=o[y+R+f]*m,N=o[A+R+c],_=o[A+R]*m;r[R]=M*F+C*P+d*N+l*_}return r}}const wp=new jt;class Dp extends oo{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return wp.fromArray(r).normalize().toArray(r),r}}const wt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Tn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},va={9728:Xt,9729:Et,9984:Ra,9985:ti,9986:Nn,9987:Qt},Ea={33071:si,33648:Aa,10497:ci},Ii={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ki={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ip={CUBICSPLINE:void 0,LINEAR:Za,STEP:js},Ui={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Up(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new qa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),e.DefaultMaterial}function on(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ft(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Np(e,n,t){let i=!1,a=!1,r=!1;for(let u=0,m=n.length;u<m;u++){const g=n[u];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(a=!0),g.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],c=[],f=[];for(let u=0,m=n.length;u<m;u++){const g=n[u];if(i){const p=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):e.attributes.position;o.push(p)}if(a){const p=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):e.attributes.normal;c.push(p)}if(r){const p=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):e.attributes.color;f.push(p)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f)]).then(function(u){const m=u[0],g=u[1],p=u[2];return i&&(e.morphAttributes.position=m),a&&(e.morphAttributes.normal=g),r&&(e.morphAttributes.color=p),e.morphTargetsRelative=!0,e})}function yp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fp(e){let n;const t=e.extensions&&e.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+Ni(t.attributes):n=e.indices+":"+Ni(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+Ni(e.targets[i]);return n}function Ni(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Wi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Op(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Bp=new Vt;class Gp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new cp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;const f=c.match(/Version\/(\d+)/);a=i&&f?parseInt(f[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new Os(this.options.manager):this.textureLoader=new Bs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ka(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const c={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return on(r,c,a),Ft(c,a),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(c)})).then(function(){for(const f of c.scenes)f.updateMatrixWorld();n(c)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let c=0,f=o.length;c<f;c++)n[o[c]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,c)=>{const f=this.associations.get(o);f!=null&&this.associations.set(c,f);for(const[u,m]of o.children.entries())r(m,c.children[u])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(On.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=Ii[a.type],c=Tn[a.componentType],f=a.normalized===!0,u=new c(a.count*o);return Promise.resolve(new ln(u,o,f))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const c=o[0],f=Ii[a.type],u=Tn[a.componentType],m=u.BYTES_PER_ELEMENT,g=m*f,p=a.byteOffset||0,E=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,A=a.normalized===!0;let y,d;if(E&&E!==g){const l=Math.floor(p/E),M="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+l+":"+a.count;let C=t.cache.get(M);C||(y=new u(c,l*E,a.count*E/m),C=new Gs(y,E/m),t.cache.add(M,C)),d=new Qs(C,f,p%E/m,A)}else c===null?y=new u(a.count*f):y=new u(c,p,a.count*f),d=new ln(y,f,A);if(a.sparse!==void 0){const l=Ii.SCALAR,M=Tn[a.sparse.indices.componentType],C=a.sparse.indices.byteOffset||0,R=a.sparse.values.byteOffset||0,F=new M(o[1],C,a.sparse.count*l),P=new u(o[2],R,a.sparse.count*f);c!==null&&(d=new ln(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let N=0,_=F.length;N<_;N++){const S=F[N];if(d.setX(S,P[N*f]),f>=2&&d.setY(S,P[N*f+1]),f>=3&&d.setZ(S,P[N*f+2]),f>=4&&d.setW(S,P[N*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=A}return d})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let c=this.textureLoader;if(o.uri){const f=i.manager.getHandler(o.uri);f!==null&&(c=f)}return this.loadTextureImage(n,r,c)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],c=r.images[t],f=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[f])return this.textureCache[f];const u=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=o.name||c.name||"",m.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(m.name=c.uri);const p=(r.samplers||{})[o.sampler]||{};return m.magFilter=va[p.magFilter]||Et,m.minFilter=va[p.minFilter]||Qt,m.wrapS=Ea[p.wrapS]||ci,m.wrapT=Ea[p.wrapT]||ci,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==Xt&&m.minFilter!==Et,a.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[f]=u,u}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(g=>g.clone());const o=a.images[n],c=self.URL||self.webkitURL;let f=o.uri||"",u=!1;if(o.bufferView!==void 0)f=i.getDependency("bufferView",o.bufferView).then(function(g){u=!0;const p=new Blob([g],{type:o.mimeType});return f=c.createObjectURL(p),f});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const m=Promise.resolve(f).then(function(g){return new Promise(function(p,E){let A=p;t.isImageBitmapLoader===!0&&(A=function(y){const d=new Bi(y);d.needsUpdate=!0,p(d)}),t.load(On.resolveURL(g,r.path),A,void 0,E)})}).then(function(g){return u===!0&&c.revokeObjectURL(f),Ft(g,o),g.userData.mimeType=o.mimeType||Op(o.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),g});return this.sourceCache[n]=m,m}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const c=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const f=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,f)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const c="PointsMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new Hs,Ri.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(c,f)),i=f}else if(n.isLine){const c="LineBasicMaterial:"+i.uuid;let f=this.cache.get(c);f||(f=new Vs,Ri.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(c,f)),i=f}if(a||r||o){let c="ClonedMaterial:"+i.uuid+":";a&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let f=this.cache.get(c);f||(f=i.clone(),r&&(f.vertexColors=!0),o&&(f.flatShading=!0),a&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(c,f),this.associations.set(f,this.associations.get(i))),i=f}n.material=i}getMaterialType(){return qa}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const c={},f=r.extensions||{},u=[];if(f[Ke.KHR_MATERIALS_UNLIT]){const g=a[Ke.KHR_MATERIALS_UNLIT];o=g.getMaterialType(),u.push(g.extendParams(c,r,t))}else{const g=r.pbrMetallicRoughness||{};if(c.color=new Je(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const p=g.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Lt),c.opacity=p[3]}g.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",g.baseColorTexture,fn)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(n,c)})))}r.doubleSided===!0&&(c.side=Gt);const m=r.alphaMode||Ui.OPAQUE;if(m===Ui.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,m===Ui.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==cn&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new St(1,1),r.normalTexture.scale!==void 0)){const g=r.normalTexture.scale;c.normalScale.set(g,g)}if(r.occlusionTexture!==void 0&&o!==cn&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==cn){const g=r.emissiveFactor;c.emissive=new Je().setRGB(g[0],g[1],g[2],Lt)}return r.emissiveTexture!==void 0&&o!==cn&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,fn)),Promise.all(u).then(function(){const g=new o(c);return r.name&&(g.name=r.name),Ft(g,r),t.associations.set(g,{materials:n}),r.extensions&&on(a,g,r),g})}createUniqueName(n){const t=ks.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(c){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(f){return Sa(f,c,t)})}const o=[];for(let c=0,f=n.length;c<f;c++){const u=n[c],m=Fp(u),g=a[m];if(g)o.push(g.promise);else{let p;u.extensions&&u.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?p=r(u):p=Sa(new Vn,u,t),a[m]={primitive:u,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,c=[];for(let f=0,u=o.length;f<u;f++){const m=o[f].material===void 0?Up(this.cache):this.getDependency("material",o[f].material);c.push(m)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(f){const u=f.slice(0,f.length-1),m=f[f.length-1],g=[];for(let E=0,A=m.length;E<A;E++){const y=m[E],d=o[E];let l;const M=u[E];if(d.mode===wt.TRIANGLES||d.mode===wt.TRIANGLE_STRIP||d.mode===wt.TRIANGLE_FAN||d.mode===void 0)l=r.isSkinnedMesh===!0?new Ws(y,M):new Nt(y,M),l.isSkinnedMesh===!0&&l.normalizeSkinWeights(),d.mode===wt.TRIANGLE_STRIP?l.geometry=ma(l.geometry,Xa):d.mode===wt.TRIANGLE_FAN&&(l.geometry=ma(l.geometry,Gi));else if(d.mode===wt.LINES)l=new zs(y,M);else if(d.mode===wt.LINE_STRIP)l=new Xs(y,M);else if(d.mode===wt.LINE_LOOP)l=new Ks(y,M);else if(d.mode===wt.POINTS)l=new Ys(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(l.geometry.morphAttributes).length>0&&yp(l,r),l.name=t.createUniqueName(r.name||"mesh_"+n),Ft(l,r),d.extensions&&on(a,l,d),t.assignFinalMaterial(l),g.push(l)}for(let E=0,A=g.length;E<A;E++)t.associations.set(g[E],{meshes:n,primitives:E});if(g.length===1)return r.extensions&&on(a,g[0],r),g[0];const p=new Mn;r.extensions&&on(a,p,r),t.associations.set(p,{meshes:n});for(let E=0,A=g.length;E<A;E++)p.add(g[E]);return p})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new xn($a.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new zi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ft(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,c=[],f=[];for(let u=0,m=o.length;u<m;u++){const g=o[u];if(g){c.push(g);const p=new Vt;r!==null&&p.fromArray(r.array,u*16),f.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new qs(c,f)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],c=[],f=[],u=[],m=[];for(let g=0,p=a.channels.length;g<p;g++){const E=a.channels[g],A=a.samplers[E.sampler],y=E.target,d=y.node,l=a.parameters!==void 0?a.parameters[A.input]:A.input,M=a.parameters!==void 0?a.parameters[A.output]:A.output;y.node!==void 0&&(o.push(this.getDependency("node",d)),c.push(this.getDependency("accessor",l)),f.push(this.getDependency("accessor",M)),u.push(A),m.push(y))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(f),Promise.all(u),Promise.all(m)]).then(function(g){const p=g[0],E=g[1],A=g[2],y=g[3],d=g[4],l=[];for(let C=0,R=p.length;C<R;C++){const F=p[C],P=E[C],N=A[C],_=y[C],S=d[C];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();const ee=i._createAnimationTracks(F,P,N,_,S);if(ee)for(let I=0;I<ee.length;I++)l.push(ee[I])}const M=new $s(r,void 0,l);return Ft(M,a),M})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let f=0,u=a.weights.length;f<u;f++)c.morphTargetInfluences[f]=a.weights[f]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],c=a.children||[];for(let u=0,m=c.length;u<m;u++)o.push(i.getDependency("node",c[u]));const f=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),f]).then(function(u){const m=u[0],g=u[1],p=u[2];p!==null&&m.traverse(function(E){E.isSkinnedMesh&&E.bind(p,Bp)});for(let E=0,A=g.length;E<A;E++)m.add(g[E]);if(m.userData.pivot!==void 0&&g.length>0){const E=m.userData.pivot,A=g[0];m.pivot=new He().fromArray(E),m.position.x-=E[0],m.position.y-=E[1],m.position.z-=E[2],A.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",c=[],f=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return f&&c.push(f),r.camera!==void 0&&c.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){c.push(u)}),this.nodeCache[n]=Promise.all(c).then(function(u){let m;if(r.isBone===!0?m=new Zs:u.length>1?m=new Mn:u.length===1?m=u[0]:m=new Ya,m!==u[0])for(let g=0,p=u.length;g<p;g++)m.add(u[g]);if(r.name&&(m.userData.name=r.name,m.name=o),Ft(m,r),r.extensions&&on(i,m,r),r.matrix!==void 0){const g=new Vt;g.fromArray(r.matrix),m.applyMatrix4(g)}else r.translation!==void 0&&m.position.fromArray(r.translation),r.rotation!==void 0&&m.quaternion.fromArray(r.rotation),r.scale!==void 0&&m.scale.fromArray(r.scale);if(!a.associations.has(m))a.associations.set(m,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const g=a.associations.get(m);a.associations.set(m,{...g})}return a.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new Mn;i.name&&(r.name=a.createUniqueName(i.name)),Ft(r,i),i.extensions&&on(t,r,i);const o=i.nodes||[],c=[];for(let f=0,u=o.length;f<u;f++)c.push(a.getDependency("node",o[f]));return Promise.all(c).then(function(f){for(let m=0,g=f.length;m<g;m++){const p=f[m];p.parent!==null?r.add(op(p)):r.add(p)}const u=m=>{const g=new Map;for(const[p,E]of a.associations)(p instanceof Ri||p instanceof Bi)&&g.set(p,E);return m.traverse(p=>{const E=a.associations.get(p);E!=null&&g.set(p,E)}),g};return a.associations=u(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],c=n.name?n.name:n.uuid,f=[];Zt[r.path]===Zt.weights?n.traverse(function(p){p.morphTargetInfluences&&f.push(p.name?p.name:p.uuid)}):f.push(c);let u;switch(Zt[r.path]){case Zt.weights:u=zr;break;case Zt.rotation:u=Xr;break;case Zt.translation:case Zt.scale:u=Wr;break;default:switch(i.itemSize){case 1:u=zr;break;case 2:case 3:default:u=Wr;break}break}const m=a.interpolation!==void 0?Ip[a.interpolation]:Za,g=this._getArrayFromAccessor(i);for(let p=0,E=f.length;p<E;p++){const A=new u(f[p]+"."+Zt[r.path],t.array,g,m);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),o.push(A)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Wi(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof Xr?Dp:oo;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Hp(e,n,t){const i=n.attributes,a=new ja;if(i.POSITION!==void 0){const c=t.json.accessors[i.POSITION],f=c.min,u=c.max;if(f!==void 0&&u!==void 0){if(a.set(new He(f[0],f[1],f[2]),new He(u[0],u[1],u[2])),c.normalized){const m=Wi(Tn[c.componentType]);a.min.multiplyScalar(m),a.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const c=new He,f=new He;for(let u=0,m=r.length;u<m;u++){const g=r[u];if(g.POSITION!==void 0){const p=t.json.accessors[g.POSITION],E=p.min,A=p.max;if(E!==void 0&&A!==void 0){if(f.setX(Math.max(Math.abs(E[0]),Math.abs(A[0]))),f.setY(Math.max(Math.abs(E[1]),Math.abs(A[1]))),f.setZ(Math.max(Math.abs(E[2]),Math.abs(A[2]))),p.normalized){const y=Wi(Tn[p.componentType]);f.multiplyScalar(y)}c.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}e.boundingBox=a;const o=new ec;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function Sa(e,n,t){const i=n.attributes,a=[];function r(o,c){return t.getDependency("accessor",o).then(function(f){e.setAttribute(c,f)})}for(const o in i){const c=ki[o]||o.toLowerCase();c in e.attributes||a.push(r(i[o],c))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(c){e.setIndex(c)});a.push(o)}return ut.workingColorSpace!==Lt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Ft(e,n),Hp(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?Np(e,n.targets,t):e})}const Vp=["aria-label","aria-expanded"],kp={key:0,class:"loading-state"},Wp={key:1,class:"error-state"},zp={class:"error-message"},Xp={key:0,class:"action-caption","aria-live":"polite"},Kp={key:2,class:"drag-hint","aria-hidden":"true"},Yp=["aria-hidden"],qp=["aria-label","tabindex","onPointerenter","onFocus","onBlur","onClick"],$p={class:"sector-inner"},Zp={class:"sector-label"},jp={class:"wheel-rim",viewBox:"0 0 268 268","aria-hidden":"true"},Qp=["d"],Jp=["tabindex"],eh={class:"hub-label"},xa=28,th=0,nh=268,gn=124,vn=46,ih=5.2,yi=.34,Fi=1.45,rh={__name:"VRoidViewer",setup(e){const n=qt(null),t=qt(null),i=qt(!0),a=qt(null),r=qt(!1),o=qt(-1),c=qt(""),f=qt(""),u=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?.3:1,m=Math.PI/180,g=["root","hips","skirt","spine","chest","neck","head","earL","earR","hairL","hairR","ribbon","upperArmL","lowerArmL","handL","upperArmR","lowerArmR","handR","tail1","tail2","tail3","tail4","tail5","upperLegL","lowerLegL","upperLegR","lowerLegR"],p=g.length,E=Object.fromEntries(g.map((x,O)=>[x,O])),A=new He(1,0,0),y=new He(0,1,0),d=new He(0,0,1),l=nh/2,M=[{id:"bow",label:"点头",caption:"点点头，你好呀～",icon:oc},{id:"smile",label:"微笑",caption:"嘿嘿，心情不错～",icon:sc},{id:"spin",label:"转圈",caption:"转个圈圈～",icon:cc},{id:"kick",label:"踢腿",caption:"踢踢腿，活动一下～",icon:lc},{id:"tilt",label:"卖萌",caption:"歪头看着你～",icon:fc}];function C(x,O){const V=O*m;return[l+x*Math.cos(V),l+x*Math.sin(V)]}function R(){M.forEach((O,V)=>{const T=-90+V*72,D=72-ih,B=T-D/2,ue=T+D/2;O.mid=T;const pe=[];for(let xt=0;xt<=12;xt++)pe.push(C(gn,B+D*xt/12));for(let xt=12;xt>=0;xt--)pe.push(C(vn,B+D*xt/12));O.clip=`polygon(${pe.map(xt=>`${xt[0].toFixed(2)}px ${xt[1].toFixed(2)}px`).join(", ")})`;const[Ie,pt]=C(gn,B),[vt,nt]=C(gn,ue),[ke,it]=C(vn,ue),[mt,dt]=C(vn,B);O.rim=`M${Ie.toFixed(2)} ${pt.toFixed(2)} A${gn} ${gn} 0 0 1 ${vt.toFixed(2)} ${nt.toFixed(2)} L${ke.toFixed(2)} ${it.toFixed(2)} A${vn} ${vn} 0 0 0 ${mt.toFixed(2)} ${dt.toFixed(2)} Z`;const Mt=(gn+vn)/2-1,It=T*m;O.mx=l+Math.cos(It)*Mt,O.my=l+Math.sin(It)*Mt})}R();let F,P,N,_=null,S=null,ee=null,I=null,$=null,q=null,K=null,Q=null,z=null,k=null,ce=!1,de=!0,Le=null,Ue=null,ve=!1;const We={},ot=[],st=[];let Z=!1,oe=0,le=0,Fe={x:0,y:0},De=0,ye=0,et=0,Xe=0,Ye=0,qe=0,Be=0,rt=0,b=0,ft=0,$e=0,Ze=0,Me=!1,v=0,s=1.6,w=0,j=!1,J=3.6,X=-1,Se=0;const ie=[];let be=null,Ne=0;function te(){return{b:new Float32Array(p*3),ex:{rootY:0,yaw:0,smile:0,blink:0,autoBlink:0,suppress:0,stretch:0},reset(){this.b.fill(0);const x=this.ex;x.rootY=0,x.yaw=0,x.smile=0,x.blink=0,x.autoBlink=0,x.suppress=0,x.stretch=0},add(x,O,V,T){const D=E[x];if(D===void 0)return;const B=D*3;this.b[B]+=O,this.b[B+1]+=V,this.b[B+2]+=T}}}const re=te(),xe={id:"idle",out:te(),sampleFn:Ae,weight:1,t:0,fading:!1};function Te(x,O,V){const T=x.b,D=O.b;for(let pe=0;pe<T.length;pe++)T[pe]+=D[pe]*V;const B=x.ex,ue=O.ex;B.rootY+=ue.rootY*V,B.yaw+=ue.yaw*V,B.smile+=ue.smile*V,B.blink+=ue.blink*V,B.autoBlink+=ue.autoBlink*V,B.suppress+=ue.suppress*V,B.stretch+=ue.stretch*V}function fe(x,O,V){return x<O?O:x>V?V:x}function we(x){return x=fe(x,0,1),x*x*(3-2*x)}function L(x,O,V,T){return x<=0||x>=V+T?0:we(x/O)*(1-we((x-V)/T))}function se(x,O,V){const T=(x-O)/V;return T<=0||T>=1?0:T<.38?we(T/.38):T<.52?1:1-we((T-.52)/.48)}function ae(x){return x=fe(x,0,1),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}function Ee(x){const O=Math.sin(x*1.5),V=Math.sin(x*3+1.2)*.22;return Math.pow(Math.abs((O+1)/2),.7)*2-1+V*.15}function ne(x){if(!Me){if(s-=x,s>0){w=0;return}Me=!0,v=0}v+=x;const O=v/.17;if(O>=1){Me=!1,v=0,w=0,j?(j=!1,s=.24):(s=2.4+Math.random()*3.2,j=Math.random()<.16);return}O<.38?w=we(O/.38):O<.52?w=1:w=1-we((O-.52)/.48)}function Y(x){if(X<0){J-=x,J<=0&&(X=0),Se=0;return}X+=x;const O=X/.5;if(O>=1){X=-1,J=4+Math.random()*5,Se=0;return}Se=Math.sin(O*Math.PI*4)*(1-O)*(1-O)*.16}function Ae(x,O,V){const T=V.out;T.reset();const D=u,B=Ee(x),ue=Math.sin(x*.62)*.65+Math.sin(x*.37+1.4)*.35,pe=ft,Ie=B*D;T.add("spine",Ie*.01,0,ue*.02*D+rt*.03),T.add("chest",-Ie*.02,ue*.008*D,ue*.01*D),T.add("neck",Ie*.006,0,-ue*.008*D),T.add("head",Ie*.006,0,ue*.012*D);const pt=Math.sin(x*.29)*.05+Math.sin(x*.71+1.3)*.018,vt=Math.sin(x*.37+.6)*.022+Math.sin(x*.83+2)*.008,nt=Math.sin(x*.23+1.7)*.03,ke=Math.sin(x*4.3+.6)*.004*D,it=pt*D+rt*.24,mt=vt*D-b*.13,dt=nt*D+ke;T.add("neck",mt*.32,it*.34,dt*.3),T.add("head",mt*.85+ke*.5,it*.9,dt),Y(O);const Mt=Se;T.add("earL",-.05*pe,.02*Math.sin(x*2.1)*D+.1*pe,.025*Math.sin(x*1.7)*D-.1*pe-Mt),T.add("earR",-.05*pe,-.02*Math.sin(x*2.3)*D-.1*pe,-.025*Math.sin(x*1.9+.5)*D+.1*pe+Mt*.75),T.add("upperArmL",0,-.02*Ie,-.012*Ie-.01*ue*D+.03*pe),T.add("upperArmR",0,.02*Ie,.012*Ie+.01*ue*D-.03*pe),T.add("lowerArmL",-.012*Ie,0,.02*pe),T.add("lowerArmR",-.012*Ie,0,-.02*pe);const It=1+pe*.35,xt=D*(1+pe*.9);for(let mn=1;mn<=5;mn++){const Zi=x*1.9*It-mn*.55;T.add("tail"+mn,0,Math.sin(Zi)*(.045+mn*.02)*xt,Math.sin(Zi*.7+1)*.012*mn*D)}const $i=Math.sin(x*1.1-1)*D;T.add("hairL",0,$i*.028,.018*Math.sin(x*.9+.4)*D+.02*Ie),T.add("hairR",0,$i*.028,-.018*Math.sin(x*.9+.7)*D-.02*Ie),T.add("ribbon",-.05+Math.sin(x*1.6)*.04*D+.05*pe,0,Math.sin(x*1.1+.5)*.035*D+.03*pe),T.add("skirt",0,Math.sin(x*.62+.4)*.035*D,ue*.015*D),ne(O),T.ex.autoBlink=w,T.ex.rootY=Ie*.0035+Math.sin(x*1.1)*.0015*D+pe*.004*Math.abs(Math.sin(x*3.4))}function Oe(x,O,V){const T=V.out;T.reset();const D=L(x,.45,2.6,.75);if(D<=0){T.ex.suppress=.5;return}const B=(se(x,.55,1.15)+.65*se(x,1.85,.95))*D,ue=Math.sin(x*2.2)*D;T.add("spine",.16*B,0,.02*ue),T.add("chest",.14*B,0,0),T.add("neck",.14*B,0,-.03*B),T.add("head",.3*B,0,.05*B+.03*ue),T.add("earL",.1*B,.04*ue,-6*m*B),T.add("earR",.1*B,-.04*ue,6*m*B),T.add("hairL",.1*B,0,.05*B+.03*ue),T.add("hairR",.1*B,0,-.05*B-.03*ue),T.add("ribbon",.16*B,0,.03*ue),T.add("skirt",0,.04*ue,.02*B);for(let pe=1;pe<=5;pe++)T.add("tail"+pe,0,(.05+pe*.025)*D*Math.sin(x*3.2-pe*.55),0);T.ex.smile=.55*D,T.ex.suppress=.8*D,T.ex.rootY=.004*D*Math.sin(x*2.2)}function tt(x,O,V){const T=V.out;T.reset();const D=L(x,.45,2.7,.65);if(D<=0){T.ex.suppress=.5;return}const B=Math.sin(x*2.1)*D;T.add("spine",0,.02*D,4*m*D+.03*B),T.add("chest",-3*m*D,0,.02*B),T.add("neck",.03*D,0,-.05*D),T.add("head",5*m*D,2*m*D,-10*m*D+.035*B),T.add("earL",0,14*m*D+.07*B,-4*m*D),T.add("earR",0,-14*m*D-.07*B,4*m*D),T.add("upperArmL",0,-.1*D,12*m*D),T.add("upperArmR",0,.1*D,-12*m*D),T.add("lowerArmL",-25*m*D,-.25*D,.1*D),T.add("lowerArmR",-25*m*D,.25*D,-.1*D),T.add("handL",0,0,.2*D),T.add("handR",0,0,-.2*D);for(let ue=1;ue<=5;ue++)T.add("tail"+ue,0,.1*D*Math.sin(x*3.6-ue*.6),0);T.ex.smile=.9*D,T.ex.blink=.28*D,T.ex.suppress=.95*D,T.ex.rootY=-.004*D+.007*D*Math.pow(Math.abs(Math.sin(x*2)),2)}function Qe(x,O,V){const T=V.out;T.reset();const D=fe((x-yi)/Fi,0,1);T.ex.yaw=Math.PI*2*ae(D);const B=Math.sin(Math.PI*D),ue=Math.sin(Math.PI*fe(D,0,1))*(D>0&&D<1?1:0),pe=we(D/.22)*(1-we((D-.76)/.24)),Ie=we((x-.04)/.24)*(1-we((x-.3)/.1)),pt=we((x-(yi+Fi-.06))/.16)*(1-we((x-(yi+Fi+.08))/.4));T.add("upperArmL",0,-.1*pe,27*m*pe+.08*B),T.add("upperArmR",0,.1*pe,-27*m*pe-.08*B),T.add("lowerArmL",0,0,-6*m*pe),T.add("lowerArmR",0,0,6*m*pe),T.add("handL",0,0,12*m*pe),T.add("handR",0,0,-12*m*pe),T.add("spine",-.05*B,-.16*Ie,.1*Ie),T.add("chest",-.03*B,-.06*Ie,0),T.add("head",-.06*B,.1*ue,.05*B),T.add("earL",0,0,-.16*B-.22*ue),T.add("earR",0,0,.16*B+.22*ue),T.add("skirt",0,-.3*ue+.12*Ie,0),T.add("hairL",0,-.36*ue+.1*Ie,-.16*B-.08*Ie),T.add("hairR",0,-.36*ue+.1*Ie,.16*B+.08*Ie),T.add("tail1",-.12*B,-.55*ue+.18*Ie,0),T.add("tail2",-.08*B,-.36*ue+.1*Ie,0),T.add("tail3",0,-.22*ue,0),T.add("tail4",0,-.12*ue,0),T.add("tail5",0,-.06*ue,0),T.add("ribbon",-.2*B,-.3*ue,0),T.ex.rootY=.055*B-.036*Ie-.03*pt,T.ex.stretch=.035*B-.04*(Ie+pt),T.ex.smile=.55*Math.max(B,Ie*.5),T.ex.suppress=.8*B}function Pt(x,O,V){const T=(x-O)/V;return T<=0||T>=1?[0,0]:[Math.sin(Math.PI*T),we(T/.25)*(1-we((T-.3)/.22))]}function Dt(x,O,V){const T=V.out;T.reset();const D=L(x,.4,2.55,.65);if(D<=0){T.ex.suppress=.5;return}const[B,ue]=Pt(x,.42,.72),[pe,Ie]=Pt(x,1.48,.72),pt=B*D,vt=pe*D,nt=Math.max(pt,vt),ke=pt-vt,it=Math.sin(x*6.4)*D;T.add("upperLegL",-.58*pt,0,.22*pt),T.add("lowerLegL",(ue-.08*B)*D,0,0),T.add("upperLegR",-.58*vt,0,-.22*vt),T.add("lowerLegR",(Ie-.08*pe)*D,0,0),T.add("spine",.07*D+.06*nt,0,.05*ke),T.add("chest",.05*D+.05*nt,0,.04*ke),T.add("neck",.08*nt,0,-.04*ke),T.add("head",.1*D+.16*nt,.05*ke,.06*ke),T.add("earL",-8*m*nt,.05*it,-.06*nt),T.add("earR",-8*m*nt,.05*it,.06*nt),T.add("skirt",-.1*nt,.05*ke,0),T.add("hairL",.06*nt,.05*it,-.05*nt+.04*ke),T.add("hairR",.06*nt,.05*it,.05*nt+.04*ke),T.add("ribbon",-.1*nt,0,.06*it);for(let mt=1;mt<=5;mt++)T.add("tail"+mt,-.04*nt,(.1+mt*.045)*D*Math.sin(x*6.4-mt*.6),0);T.ex.smile=.7*D,T.ex.suppress=.85*D,T.ex.rootY=.008*nt-.002*D,T.ex.stretch=.02*nt}function kn(x,O,V){const T=V.out;T.reset();const D=L(x,.42,2.7,.7);if(D<=0){T.ex.suppress=.5;return}const B=Math.sin((x-.42)*6.4)*Math.exp(-Math.max(0,x-.42)*2.2)*D,ue=Math.sin(x*2.4)*D;T.add("spine",0,.05*D,-6*m*D+.03*ue),T.add("chest",0,0,-.08*D),T.add("neck",.02*D,-.05*D,-.1*D),T.add("head",5*m*D,-6*m*D,-16*m*D+.05*B),T.add("earL",0,10*m*D+.08*B,-18*m*D+.05*B),T.add("earR",0,-8*m*D-.08*B,4*m*D+.03*B),T.add("upperArmL",0,-.3*D,-.1*D),T.add("upperArmR",0,.3*D,.1*D),T.add("lowerArmL",-.35*D,-.45*D,-.35*D),T.add("lowerArmR",-.35*D,.45*D,.35*D),T.add("handL",0,0,.25*D),T.add("handR",0,0,-.25*D),T.add("ribbon",-12*m*D+.05*B,0,.04*B),T.add("skirt",0,.1*B,0),T.add("hairL",0,0,.05*B),T.add("hairR",0,0,.05*B);for(let Ie=1;Ie<=5;Ie++)T.add("tail"+Ie,0,.08*D*Math.sin(x*4.2-Ie*.6),0);const pe=se(x,.62,.2)+se(x,.94,.22);T.ex.blink=Math.min(1,pe),T.ex.suppress=.95*D,T.ex.smile=.8*D,T.ex.rootY=.008*D*Math.abs(Math.sin(x*2.2))-.005*D}const Ln={bow:{duration:3.5,fadeIn:.3,fadeOut:.35,sample:Oe,spin:!1,caption:"点点头，你好呀～"},smile:{duration:3.4,fadeIn:.3,fadeOut:.4,sample:tt,spin:!1,caption:"嘿嘿，心情不错～"},spin:{duration:2.75,fadeIn:.12,fadeOut:.2,sample:Qe,spin:!0,caption:"转个圈圈～"},kick:{duration:3.3,fadeIn:.18,fadeOut:.3,sample:Dt,spin:!1,caption:"踢踢腿，活动一下～"},tilt:{duration:3.4,fadeIn:.28,fadeOut:.4,sample:kn,spin:!1,caption:"歪头看着你～"}};function pi(x){const O=Ln[x];if(!O||!ve)return!1;for(const T of ie)if(!T.fading){if(T.spin){const D=T.out.ex.yaw;De+=D,ye+=D,T.spin=!1,T.out.ex.yaw=0}T.fading=!0}const V={id:x,out:te(),sampleFn:O.sample,t:0,weight:0,fading:!1,spin:!!O.spin,fadeIn:O.fadeIn,fadeOut:O.fadeOut,duration:O.duration};return ie.push(V),be=V,f.value=x,c.value=`${O.caption}`,clearTimeout(Ne),Ne=window.setTimeout(()=>{c.value===O.caption&&(c.value="")},Math.max(900,O.duration*1e3-650)),!0}function Wn(x){for(let O=ie.length-1;O>=0;O--){const V=ie[O];if(V.t+=x,V.fading)V.weight=Math.max(0,V.weight-x/.24),V.weight<=0&&(V.out.reset(),ie.splice(O,1));else{const T=we(V.t/V.fadeIn),D=we((V.duration-V.t)/V.fadeOut);V.weight=Math.min(T,D),V.t>=V.duration&&(ie.splice(O,1),be===V&&(be=null,f.value=""))}}}function zn(){r.value||!ve||(r.value=!0,o.value=-1)}function bt(){if(!r.value)return;r.value=!1,o.value=-1;const x=t.value;x&&document.activeElement&&x.contains(document.activeElement)&&document.activeElement.blur()}function un(){r.value?bt():(zn(),_o(()=>{const x=t.value&&t.value.querySelector(".sector");x&&document.activeElement===n.value&&x.focus()}))}function Pn(x){o.value=x}function Xn(x){o.value===x&&(o.value=-1)}function pn(x){bt(),pi(x)}function Kn(x){if(x.key==="Escape"){r.value&&(x.stopPropagation(),bt());return}(x.key==="Enter"||x.key===" ")&&x.target===n.value&&(x.preventDefault(),un())}function nn(x){if(!r.value)return;const O=t.value;O&&O.contains(x.target)||bt()}so(()=>{Yn(),hi(),gi(),qn(),window.addEventListener("pointerdown",nn,!0),Ze=0,k=requestAnimationFrame(Ve)}),co(()=>{ce=!0,k&&cancelAnimationFrame(k),k=null,clearTimeout(Ne),window.removeEventListener("pointerdown",nn,!0),Q&&Q.disconnect(),Q=null,z&&z.disconnect(),z=null,h(),Pe(),_&&F&&(F.remove(_),_.traverse(x=>{x.isMesh&&(x.geometry&&x.geometry.dispose(),(Array.isArray(x.material)?x.material:[x.material]).forEach(V=>{V&&(V.map&&V.map.dispose(),V.dispose())}))}),_=null),I&&(I=null),q&&F&&(F.remove(q),q.geometry.dispose(),K&&K.map&&K.map.dispose(),K&&K.dispose(),q=null,K=null),N&&(N.dispose(),N.forceContextLoss(),N.domElement.remove(),N=null),F=null,P=null,ve=!1;for(const x of Object.keys(We))delete We[x];ot.length=0,st.length=0,ie.length=0,be=null});function Yn(){F=new tc,P=new xn(xa,1,.2,20),P.position.set(0,.8,3.2),N=new ap({alpha:!0,antialias:!0,powerPreference:"high-performance"}),N.setSize(200,200),N.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),N.setClearColor(0,0),N.outputColorSpace=fn,N.toneMapping=Ut,N.shadowMap.enabled=!1,n.value&&n.value.appendChild(N.domElement),F.add(new nc(16774894,9411512,1.15));const x=new ri(16775408,2.1);x.position.set(1.2,2.4,3.2),F.add(x);const O=new ri(13623551,.75);O.position.set(-2,1,1.8),F.add(O);const V=new ri(16777215,1.3);V.position.set(-.6,1.8,-2.6),F.add(V)}function qn(){n.value&&(Q=new ResizeObserver(()=>$n()),Q.observe(n.value),"IntersectionObserver"in window&&(z=new IntersectionObserver(x=>{x.forEach(O=>{de=O.isIntersecting,Ze=0})},{rootMargin:"120px 0px"}),z.observe(n.value)))}function $n(){if(!n.value||!N||!P)return;const x=n.value.getBoundingClientRect(),O=Math.max(1,Math.round(x.width)),V=Math.max(1,Math.round(x.height));N.setSize(O,V),P.aspect=O/V,$&&_i($),P.updateProjectionMatrix()}function hi(){const x=new sp;ac().then(O=>{if(!ce)try{x.parse(O,"",V=>{if(!ce)try{mi(V)}catch(T){hn(T)}},hn)}catch{hn()}}).catch(O=>{ce||hn()})}function mi(x){I=x.scene,I.updateMatrixWorld(!0),_=new Mn,S=new Mn,ee=new Mn,_.add(S),S.add(ee),ee.add(I),F.add(_),I.traverse(B=>{if(B.isBone&&g.includes(B.name)){const ue=new jt;B.getWorldQuaternion(ue),We[B.name]={node:B,rest:B.quaternion.clone(),B:ue,conjB:ue.clone().invert()}}if(B.isSkinnedMesh){B.frustumCulled=!1;const ue=B.morphTargetDictionary;ue&&(ue.blink!==void 0&&ot.push({mesh:B,index:ue.blink}),ue.smile!==void 0&&st.push({mesh:B,index:ue.smile})),(Array.isArray(B.material)?B.material:[B.material]).forEach(Ie=>{Ie&&("roughness"in Ie&&(Ie.roughness=Math.max(Ie.roughness,.82)),"metalness"in Ie&&(Ie.metalness=0))})}});const O=new ja;I.traverse(B=>{B.isMesh&&B.geometry&&(B.geometry.boundingBox||B.geometry.computeBoundingBox(),B.geometry.boundingBox&&O.union(B.geometry.boundingBox))}),O.isEmpty()&&O.set(new He(-.34,0,-.34),new He(.34,1.46,.34)),$={top:O.max.y+.15,bottom:O.min.y-.03,centerX:(O.min.x+O.max.x)/2,halfWidth:Math.max(Math.abs(O.min.x),Math.abs(O.max.x))+.06};const V=document.createElement("canvas");V.width=V.height=128;const T=V.getContext("2d"),D=T.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(22, 26, 42, 0.62)"),D.addColorStop(.5,"rgba(22, 26, 42, 0.30)"),D.addColorStop(1,"rgba(22, 26, 42, 0)"),T.fillStyle=D,T.fillRect(0,0,128,128),K=new cn({map:new ic(V),transparent:!0,depthWrite:!1,opacity:.36,toneMapped:!1}),q=new Nt(new Yi(.8,.8),K),q.rotation.x=-Math.PI/2,q.position.set(.01,O.min.y+.004,.03),F.add(q),$n(),Xe=0,Ye=0,qe=0,Be=0,rt=0,b=0,et=0,De=0,ye=0,s=1.2+Math.random()*1.8,J=3+Math.random()*2.5,ve=!0,me(0),N.render(F,P),i.value=!1}function _i(x){const O=(x.top-x.bottom)/2,V=(x.top+x.bottom)/2,T=Math.tan($a.degToRad(xa)/2),D=P.aspect||1,ue=Math.max(O/T,x.halfWidth/(T*D))*1.02;P.position.set(x.centerX,V,ue),P.lookAt(x.centerX,V,0),P.near=Math.max(.2,ue-1.6),P.far=ue+4}function hn(x){ce||(i.value=!1,a.value="角色模型加载失败，请刷新重试")}function gi(){const x=N.domElement;x.style.touchAction="none",Le={pointerdown:O=>{if(!r.value&&!(O.pointerType==="mouse"&&O.button!==0)){Z=!0,oe=0,le=performance.now(),et=0,Fe={x:O.clientX,y:O.clientY};try{x.setPointerCapture(O.pointerId)}catch{}}},pointermove:O=>{if(ve){if(Z){const V=O.clientX-Fe.x,T=O.clientY-Fe.y;oe+=Math.abs(V)+Math.abs(T),et=V*.007,De+=et,Fe={x:O.clientX,y:O.clientY}}else if(O.pointerType==="mouse"){const V=x.getBoundingClientRect();if(V.width<=0||V.height<=0)return;Xe=fe((O.clientX-(V.left+V.width/2))/(V.width/2),-1,1),Ye=fe(-(O.clientY-(V.top+V.height/2))/(V.height/2),-1,1)}}},pointerup:O=>{if(Z){Z=!1;try{x.releasePointerCapture(O.pointerId)}catch{}oe<7&&performance.now()-le<500&&un()}},pointercancel:()=>{Z=!1},pointerenter:O=>{O.pointerType},pointerleave:()=>{Z=!1,Xe=0,Ye=0}},Object.entries(Le).forEach(([O,V])=>x.addEventListener(O,V))}function h(){if(!Le||!N){Le=null;return}const x=N.domElement;Object.entries(Le).forEach(([O,V])=>x.removeEventListener(O,V)),Le=null}const U=new jt,W=new jt,H=new jt,G=new jt,he=new jt;function ge(x){if(r.value){const V=o.value;if(V>=0){const T=M[V].mid*m;qe=fe(Math.cos(T)*.95,-1,1),Be=fe(-Math.sin(T)*.85+.12,-1,1)}else qe=0,Be=.12}else qe=Xe,Be=Ye;const O=x>0?1-Math.exp(-9*x):0;rt+=(qe-rt)*O,b+=(Be-b)*O,ft+=((r.value?1:0)-ft)*(x>0?1-Math.exp(-8*x):0)}function me(x){ge(x),Wn(x),xe.sampleFn($e,x,xe);const O=re;O.reset(),Te(O,xe.out,1);let V=0;for(const D of ie)D.sampleFn(D.t,x,D),Te(O,D.out,D.weight),D.spin&&!D.fading&&(V+=D.out.ex.yaw);!Z&&Math.abs(et)>4e-4&&(De+=et*(x*60)),et*=Math.pow(.88,x*60),Math.abs(et)<4e-4&&(et=0);const T=x>0?1-Math.exp(-6*x):1;ye+=(De-ye)*T,Re(O),Ce(O),Ge(O,V)}function Re(x){for(let O=0;O<p;O++){const V=We[g[O]];if(!V)continue;const T=x.b[O*3],D=x.b[O*3+1],B=x.b[O*3+2];if(T===0&&D===0&&B===0){V.node.quaternion.copy(V.rest);continue}U.setFromAxisAngle(A,T),W.setFromAxisAngle(y,D),H.setFromAxisAngle(d,B),G.copy(U).multiply(W).multiply(H),he.copy(V.conjB).multiply(G).multiply(V.B),V.node.quaternion.copy(V.rest).multiply(he)}}function Ce(x){const O=fe(x.ex.smile,0,1),V=fe(x.ex.suppress,0,1),T=fe(th+x.ex.autoBlink*(1-V)+x.ex.blink,0,1);for(const D of ot)D.mesh.morphTargetInfluences&&(D.mesh.morphTargetInfluences[D.index]=T);for(const D of st)D.mesh.morphTargetInfluences&&(D.mesh.morphTargetInfluences[D.index]=O)}function Ge(x,O){const V=1+fe(x.ex.stretch,-.15,.15);if(_.position.y=x.ex.rootY,S.scale.set(1/Math.sqrt(V),V,1/Math.sqrt(V)),ee.rotation.y=ye+O,q&&K){const T=fe(x.ex.rootY/.16,0,1);q.scale.setScalar(1-T*.3),K.opacity=.36*(1-T*.55)}}function Ve(x){k=requestAnimationFrame(Ve),Ze||(Ze=x);const O=Math.min(Math.max((x-Ze)/1e3,0),.05);Ze=x,!(!N||!F||!P)&&(!de||typeof document<"u"&&document.hidden||($e+=O,ve&&me(O),N.render(F,P)))}function Pe(){Ue&&typeof window<"u"&&window.__VRoidViewer===Ue&&delete window.__VRoidViewer,Ue=null}return(x,O)=>(Wt(),$t("div",{ref_key:"container",ref:n,class:Qn(["vroid-viewer",{"is-ready":!i.value&&!a.value,"wheel-open":r.value,"has-caption":!!c.value}]),role:"button",tabindex:"0","aria-label":r.value?"动作转盘已打开，按 Esc 关闭":"点击角色打开动作转盘，拖拽可旋转","aria-expanded":r.value,onKeydown:Kn},[i.value?(Wt(),$t("div",kp,[...O[0]||(O[0]=[Tt("div",{class:"spinner"},null,-1),Tt("p",null,"加载模型中...",-1)])])):Zn("",!0),a.value?(Wt(),$t("div",Wp,[O[1]||(O[1]=Tt("p",null,"模型加载失败",-1)),Tt("p",zp,jn(a.value),1)])):Zn("",!0),ji(fo,{name:"caption"},{default:lo(()=>[c.value?(Wt(),$t("div",Xp,jn(c.value),1)):Zn("",!0)]),_:1}),!i.value&&!a.value?(Wt(),$t("div",Kp,"点我互动 · 拖拽旋转")):Zn("",!0),Tt("div",{class:Qn(["wheel-layer",{open:r.value}]),"aria-hidden":!r.value},[Tt("div",{ref_key:"wheelEl",ref:t,class:"wheel",role:"menu","aria-label":"动作选择转盘"},[O[3]||(O[3]=Tt("div",{class:"wheel-halo","aria-hidden":"true"},null,-1)),(Wt(),$t(Qi,null,Ji(M,(V,T)=>Tt("button",{key:V.id,type:"button",class:Qn(["sector",{hot:o.value===T}]),role:"menuitem","aria-label":V.label+"："+V.caption,tabindex:r.value?0:-1,style:uo({clipPath:V.clip,"--mx":V.mx+"px","--my":V.my+"px","--d":T*42+"ms","--i":T}),onPointerenter:D=>Pn(T),onFocus:D=>Pn(T),onBlur:D=>Xn(T),onClick:er(D=>pn(V.id),["stop"])},[O[2]||(O[2]=Tt("span",{class:"sector-sheen","aria-hidden":"true"},null,-1)),Tt("span",$p,[(Wt(),po(ho(V.icon),{size:22,"stroke-width":1.9,class:"sector-icon","aria-hidden":"true"})),Tt("span",Zp,jn(V.label),1)])],46,qp)),64)),(Wt(),$t("svg",jp,[(Wt(),$t(Qi,null,Ji(M,(V,T)=>Tt("path",{key:V.id,d:V.rim,class:Qn(["rim-wedge",{hot:o.value===T}])},null,10,Qp)),64))])),Tt("button",{type:"button",class:"hub","aria-label":"关闭动作转盘",tabindex:r.value?0:-1,onClick:er(bt,["stop"])},[ji(mo(dc),{size:23,"stroke-width":1.75,class:"hub-paw","aria-hidden":"true"}),Tt("span",eh,jn(o.value>=0?M[o.value].label:"动作"),1)],8,Jp)],512)],10,Yp)],42,Vp))}},fh=rc(rh,[["__scopeId","data-v-22104a46"]]);export{fh as default};
