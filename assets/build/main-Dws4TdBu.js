(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();function Zn(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const J={},ue=[],zt=()=>{},ni=()=>!1,un=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),pn=t=>t.startsWith("onUpdate:"),it=Object.assign,Qn=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},ca=Object.prototype.hasOwnProperty,B=(t,e)=>ca.call(t,e),z=Array.isArray,pe=t=>je(t)==="[object Map]",hn=t=>je(t)==="[object Set]",ks=t=>je(t)==="[object Date]",D=t=>typeof t=="function",Q=t=>typeof t=="string",$t=t=>typeof t=="symbol",X=t=>t!==null&&typeof t=="object",si=t=>(X(t)||D(t))&&D(t.then)&&D(t.catch),ii=Object.prototype.toString,je=t=>ii.call(t),oa=t=>je(t).slice(8,-1),ai=t=>je(t)==="[object Object]",ts=t=>Q(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Ce=Zn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),gn=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},fa=/-\w/g,_t=gn(t=>t.replace(fa,e=>e.slice(1).toUpperCase())),ua=/\B([A-Z])/g,le=gn(t=>t.replace(ua,"-$1").toLowerCase()),ri=gn(t=>t.charAt(0).toUpperCase()+t.slice(1)),An=gn(t=>t?`on${ri(t)}`:""),Rt=(t,e)=>!Object.is(t,e),Ge=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},li=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},bn=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let _s;const vn=()=>_s||(_s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function es(t){if(z(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=Q(s)?ba(s):es(s);if(i)for(const a in i)e[a]=i[a]}return e}else if(Q(t)||X(t))return t}const pa=/;(?![^(]*\))/g,ha=/:([^]+)/,ga=/\/\*[^]*?\*\//g;function ba(t){const e={};return t.replace(ga,"").split(pa).forEach(n=>{if(n){const s=n.split(ha);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function ve(t){let e="";if(Q(t))e=t;else if(z(t))for(let n=0;n<t.length;n++){const s=ve(t[n]);s&&(e+=s+" ")}else if(X(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const va="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ma=Zn(va);function di(t){return!!t||t===""}function ya(t,e){if(t.length!==e.length)return!1;let n=!0;for(let s=0;n&&s<t.length;s++)n=qe(t[s],e[s]);return n}function qe(t,e){if(t===e)return!0;let n=ks(t),s=ks(e);if(n||s)return n&&s?t.getTime()===e.getTime():!1;if(n=$t(t),s=$t(e),n||s)return t===e;if(n=z(t),s=z(e),n||s)return n&&s?ya(t,e):!1;if(n=X(t),s=X(e),n||s){if(!n||!s)return!1;const i=Object.keys(t).length,a=Object.keys(e).length;if(i!==a)return!1;for(const r in t){const l=t.hasOwnProperty(r),d=e.hasOwnProperty(r);if(l&&!d||!l&&d||!qe(t[r],e[r]))return!1}}return String(t)===String(e)}function wa(t,e){return t.findIndex(n=>qe(n,e))}const ci=t=>!!(t&&t.__v_isRef===!0),oe=t=>Q(t)?t:t==null?"":z(t)||X(t)&&(t.toString===ii||!D(t.toString))?ci(t)?oe(t.value):JSON.stringify(t,oi,2):String(t),oi=(t,e)=>ci(e)?oi(t,e.value):pe(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],a)=>(n[Ln(s,a)+" =>"]=i,n),{})}:hn(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Ln(n))}:$t(e)?Ln(e):X(e)&&!z(e)&&!ai(e)?String(e):e,Ln=(t,e="")=>{var n;return $t(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};let st;class ka{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&st&&(st.active?(this.parent=st,this.index=(st.scopes||(st.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=st;try{return st=this,e()}finally{st=n}}}on(){++this._on===1&&(this.prevScope=st,st=this)}off(){if(this._on>0&&--this._on===0){if(st===this)st=this.prevScope;else{let e=st;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,s=this.scopes.length;n<s;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function _a(){return st}let Y;const Mn=new WeakSet;class fi{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,st&&(st.active?st.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Mn.has(this)&&(Mn.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||pi(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,xs(this),hi(this);const e=Y,n=xt;Y=this,xt=!0;try{return this.fn()}finally{gi(this),Y=e,xt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)is(e);this.deps=this.depsTail=void 0,xs(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Mn.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Dn(this)&&this.run()}get dirty(){return Dn(this)}}let ui=0,Ae,Le;function pi(t,e=!1){if(t.flags|=8,e){t.next=Le,Le=t;return}t.next=Ae,Ae=t}function ns(){ui++}function ss(){if(--ui>0)return;if(Le){let e=Le;for(Le=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Ae;){let e=Ae;for(Ae=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function hi(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function gi(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),is(s),xa(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function Dn(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(bi(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function bi(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Pe)||(t.globalVersion=Pe,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Dn(t))))return;t.flags|=2;const e=t.dep,n=Y,s=xt;Y=t,xt=!0;try{hi(t);const i=t.fn(t._value);(e.version===0||Rt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Y=n,xt=s,gi(t),t.flags&=-3}}function is(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)is(a,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function xa(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let xt=!0;const vi=[];function Dt(){vi.push(xt),xt=!1}function Nt(){const t=vi.pop();xt=t===void 0?!0:t}function xs(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Y;Y=void 0;try{e()}finally{Y=n}}}let Pe=0;class Sa{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class as{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Y||!xt||Y===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Y)n=this.activeLink=new Sa(Y,this),Y.deps?(n.prevDep=Y.depsTail,Y.depsTail.nextDep=n,Y.depsTail=n):Y.deps=Y.depsTail=n,mi(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Y.depsTail,n.nextDep=void 0,Y.depsTail.nextDep=n,Y.depsTail=n,Y.deps===n&&(Y.deps=s)}return n}trigger(e){this.version++,Pe++,this.notify(e)}notify(e){ns();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ss()}}}function mi(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)mi(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Nn=new WeakMap,ae=Symbol(""),jn=Symbol(""),Re=Symbol("");function at(t,e,n){if(xt&&Y){let s=Nn.get(t);s||Nn.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new as),i.map=s,i.key=n),i.track()}}function Kt(t,e,n,s,i,a){const r=Nn.get(t);if(!r){Pe++;return}const l=d=>{d&&d.trigger()};if(ns(),e==="clear")r.forEach(l);else{const d=z(t),o=d&&ts(n);if(d&&n==="length"){const f=Number(s);r.forEach((p,k)=>{(k==="length"||k===Re||!$t(k)&&k>=f)&&l(p)})}else switch((n!==void 0||r.has(void 0))&&l(r.get(n)),o&&l(r.get(Re)),e){case"add":d?o&&l(r.get("length")):(l(r.get(ae)),pe(t)&&l(r.get(jn)));break;case"delete":d||(l(r.get(ae)),pe(t)&&l(r.get(jn)));break;case"set":pe(t)&&l(r.get(ae));break}}ss()}function ce(t){const e=V(t);return e===t?e:(at(e,"iterate",Re),mt(t)?e:e.map(St))}function mn(t){return at(t=V(t),"iterate",Re),t}function It(t,e){return Xt(t)?me(re(t)?St(e):e):St(e)}const Ta={__proto__:null,[Symbol.iterator](){return On(this,Symbol.iterator,t=>It(this,t))},concat(...t){return ce(this).concat(...t.map(e=>z(e)?ce(e):e))},entries(){return On(this,"entries",t=>(t[1]=It(this,t[1]),t))},every(t,e){return qt(this,"every",t,e,void 0,arguments)},filter(t,e){return qt(this,"filter",t,e,n=>n.map(s=>It(this,s)),arguments)},find(t,e){return qt(this,"find",t,e,n=>It(this,n),arguments)},findIndex(t,e){return qt(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return qt(this,"findLast",t,e,n=>It(this,n),arguments)},findLastIndex(t,e){return qt(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return qt(this,"forEach",t,e,void 0,arguments)},includes(...t){return Fn(this,"includes",t)},indexOf(...t){return Fn(this,"indexOf",t)},join(t){return ce(this).join(t)},lastIndexOf(...t){return Fn(this,"lastIndexOf",t)},map(t,e){return qt(this,"map",t,e,void 0,arguments)},pop(){return xe(this,"pop")},push(...t){return xe(this,"push",t)},reduce(t,...e){return Ss(this,"reduce",t,e)},reduceRight(t,...e){return Ss(this,"reduceRight",t,e)},shift(){return xe(this,"shift")},some(t,e){return qt(this,"some",t,e,void 0,arguments)},splice(...t){return xe(this,"splice",t)},toReversed(){return ce(this).toReversed()},toSorted(t){return ce(this).toSorted(t)},toSpliced(...t){return ce(this).toSpliced(...t)},unshift(...t){return xe(this,"unshift",t)},values(){return On(this,"values",t=>It(this,t))}};function On(t,e,n){const s=mn(t),i=s[e]();return s!==t&&!mt(t)&&(i._next=i.next,i.next=()=>{const a=i._next();return a.done||(a.value=n(a.value)),a}),i}const Ea=Array.prototype;function qt(t,e,n,s,i,a){const r=mn(t),l=r!==t&&!mt(t),d=r[e];if(d!==Ea[e]){const p=d.apply(t,a);return l?St(p):p}let o=n;r!==t&&(l?o=function(p,k){return n.call(this,It(t,p),k,t)}:n.length>2&&(o=function(p,k){return n.call(this,p,k,t)}));const f=d.call(r,o,s);return l&&i?i(f):f}function Ss(t,e,n,s){const i=mn(t),a=i!==t&&!mt(t);let r=n,l=!1;i!==t&&(a?(l=s.length===0,r=function(o,f,p){return l&&(l=!1,o=It(t,o)),n.call(this,o,It(t,f),p,t)}):n.length>3&&(r=function(o,f,p){return n.call(this,o,f,p,t)}));const d=i[e](r,...s);return l?It(t,d):d}function Fn(t,e,n){const s=V(t);at(s,"iterate",Re);const i=s[e](...n);return(i===-1||i===!1)&&ds(n[0])?(n[0]=V(n[0]),s[e](...n)):i}function xe(t,e,n=[]){Dt(),ns();const s=V(t)[e].apply(t,n);return ss(),Nt(),s}const Ca=Zn("__proto__,__v_isRef,__isVue"),yi=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter($t));function Aa(t){$t(t)||(t=String(t));const e=V(this);return at(e,"has",t),e.hasOwnProperty(t)}class wi{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(i?a?Da:Si:a?xi:_i).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const r=z(e);if(!i){let d;if(r&&(d=Ta[n]))return d;if(n==="hasOwnProperty")return Aa}const l=Reflect.get(e,n,rt(e)?e:s);if(($t(n)?yi.has(n):Ca(n))||(i||at(e,"get",n),a))return l;if(rt(l)){const d=r&&ts(n)?l:l.value;return i&&X(d)?Hn(d):d}return X(l)?i?Hn(l):ze(l):l}}class ki extends wi{constructor(e=!1){super(!1,e)}set(e,n,s,i){let a=e[n];const r=z(e)&&ts(n);if(!this._isShallow){const o=Xt(a);if(!mt(s)&&!Xt(s)&&(a=V(a),s=V(s)),!r&&rt(a)&&!rt(s))return o||(a.value=s),!0}const l=r?Number(n)<e.length:B(e,n),d=Reflect.set(e,n,s,rt(e)?e:i);return e===V(i)&&d&&(l?Rt(s,a)&&Kt(e,"set",n,s):Kt(e,"add",n,s)),d}deleteProperty(e,n){const s=B(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&Kt(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!$t(n)||!yi.has(n))&&at(e,"has",n),s}ownKeys(e){return at(e,"iterate",z(e)?"length":ae),Reflect.ownKeys(e)}}class La extends wi{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Ma=new ki,Oa=new La,Fa=new ki(!0);const qn=t=>t,Ue=t=>Reflect.getPrototypeOf(t);function Ia(t,e,n){return function(...s){const i=this.__v_raw,a=V(i),r=pe(a),l=t==="entries"||t===Symbol.iterator&&r,d=t==="keys"&&r,o=i[t](...s),f=n?qn:e?me:St;return!e&&at(a,"iterate",d?jn:ae),it(Object.create(o),{next(){const{value:p,done:k}=o.next();return k?{value:p,done:k}:{value:l?[f(p[0]),f(p[1])]:f(p),done:k}}})}}function We(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Pa(t,e){const n={get(i){const a=this.__v_raw,r=V(a),l=V(i);t||(Rt(i,l)&&at(r,"get",i),at(r,"get",l));const{has:d}=Ue(r),o=e?qn:t?me:St;if(d.call(r,i))return o(a.get(i));if(d.call(r,l))return o(a.get(l));a!==r&&a.get(i)},get size(){const i=this.__v_raw;return!t&&at(V(i),"iterate",ae),i.size},has(i){const a=this.__v_raw,r=V(a),l=V(i);return t||(Rt(i,l)&&at(r,"has",i),at(r,"has",l)),i===l?a.has(i):a.has(i)||a.has(l)},forEach(i,a){const r=this,l=r.__v_raw,d=V(l),o=e?qn:t?me:St;return!t&&at(d,"iterate",ae),l.forEach((f,p)=>i.call(a,o(f),o(p),r))}};return it(n,t?{add:We("add"),set:We("set"),delete:We("delete"),clear:We("clear")}:{add(i){const a=V(this),r=Ue(a),l=V(i),d=!e&&!mt(i)&&!Xt(i)?l:i;return r.has.call(a,d)||Rt(i,d)&&r.has.call(a,i)||Rt(l,d)&&r.has.call(a,l)||(a.add(d),Kt(a,"add",d,d)),this},set(i,a){!e&&!mt(a)&&!Xt(a)&&(a=V(a));const r=V(this),{has:l,get:d}=Ue(r);let o=l.call(r,i);o||(i=V(i),o=l.call(r,i));const f=d.call(r,i);return r.set(i,a),o?Rt(a,f)&&Kt(r,"set",i,a):Kt(r,"add",i,a),this},delete(i){const a=V(this),{has:r,get:l}=Ue(a);let d=r.call(a,i);d||(i=V(i),d=r.call(a,i)),l&&l.call(a,i);const o=a.delete(i);return d&&Kt(a,"delete",i,void 0),o},clear(){const i=V(this),a=i.size!==0,r=i.clear();return a&&Kt(i,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=Ia(i,t,e)}),n}function rs(t,e){const n=Pa(t,e);return(s,i,a)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_raw"?s:Reflect.get(B(n,i)&&i in s?n:s,i,a)}const Ra={get:rs(!1,!1)},za={get:rs(!1,!0)},$a={get:rs(!0,!1)};const _i=new WeakMap,xi=new WeakMap,Si=new WeakMap,Da=new WeakMap;function Na(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ze(t){return Xt(t)?t:ls(t,!1,Ma,Ra,_i)}function ja(t){return ls(t,!1,Fa,za,xi)}function Hn(t){return ls(t,!0,Oa,$a,Si)}function ls(t,e,n,s,i){if(!X(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const a=i.get(t);if(a)return a;const r=Na(oa(t));if(r===0)return t;const l=new Proxy(t,r===2?s:n);return i.set(t,l),l}function re(t){return Xt(t)?re(t.__v_raw):!!(t&&t.__v_isReactive)}function Xt(t){return!!(t&&t.__v_isReadonly)}function mt(t){return!!(t&&t.__v_isShallow)}function ds(t){return t?!!t.__v_raw:!1}function V(t){const e=t&&t.__v_raw;return e?V(e):t}function qa(t){return!B(t,"__v_skip")&&Object.isExtensible(t)&&li(t,"__v_skip",!0),t}const St=t=>X(t)?ze(t):t,me=t=>X(t)?Hn(t):t;function rt(t){return t?t.__v_isRef===!0:!1}function ht(t){return Ha(t,!1)}function Ha(t,e){return rt(t)?t:new Va(t,e)}class Va{constructor(e,n){this.dep=new as,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:V(e),this._value=n?e:St(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||mt(e)||Xt(e);e=s?e:V(e),Rt(e,n)&&(this._rawValue=e,this._value=s?e:St(e),this.dep.trigger())}}function en(t){return rt(t)?t.value:t}const Ba={get:(t,e,n)=>e==="__v_raw"?t:en(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return rt(i)&&!rt(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function Ti(t){return re(t)?t:new Proxy(t,Ba)}class Ka{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new as(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Pe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Y!==this)return pi(this,!0),!0}get value(){const e=this.dep.track();return bi(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Ua(t,e,n=!1){let s,i;return D(t)?s=t:(s=t.get,i=t.set),new Ka(s,i,n)}const Xe={},nn=new WeakMap;let se;function Wa(t,e=!1,n=se){if(n){let s=nn.get(n);s||nn.set(n,s=[]),s.push(t)}}function Xa(t,e,n=J){const{immediate:s,deep:i,once:a,scheduler:r,augmentJob:l,call:d}=n,o=L=>i?L:mt(L)||i===!1||i===0?Ut(L,1):Ut(L);let f,p,k,C,E=!1,m=!1;if(rt(t)?(p=()=>t.value,E=mt(t)):re(t)?(p=()=>o(t),E=!0):z(t)?(m=!0,E=t.some(L=>re(L)||mt(L)),p=()=>t.map(L=>{if(rt(L))return L.value;if(re(L))return o(L);if(D(L))return d?d(L,2):L()})):D(t)?e?p=d?()=>d(t,2):t:p=()=>{if(k){Dt();try{k()}finally{Nt()}}const L=se;se=f;try{return d?d(t,3,[C]):t(C)}finally{se=L}}:p=zt,e&&i){const L=p,K=i===!0?1/0:i;p=()=>Ut(L(),K)}const O=_a(),$=()=>{f.stop(),O&&O.active&&Qn(O.effects,f)};if(a&&e){const L=e;e=(...K)=>{const et=L(...K);return $(),et}}let x=m?new Array(t.length).fill(Xe):Xe;const I=L=>{if(!(!(f.flags&1)||!f.dirty&&!L))if(e){const K=f.run();if(L||i||E||(m?K.some((et,pt)=>Rt(et,x[pt])):Rt(K,x))){k&&k();const et=se;se=f;try{const pt=[K,x===Xe?void 0:m&&x[0]===Xe?[]:x,C];x=K,d?d(e,3,pt):e(...pt)}finally{se=et}}}else f.run()};return l&&l(I),f=new fi(p),f.scheduler=r?()=>r(I,!1):I,C=L=>Wa(L,!1,f),k=f.onStop=()=>{const L=nn.get(f);if(L){if(d)d(L,4);else for(const K of L)K();nn.delete(f)}},e?s?I(!0):x=f.run():r?r(I.bind(null,!0),!0):f.run(),$.pause=f.pause.bind(f),$.resume=f.resume.bind(f),$.stop=$,$}function Ut(t,e=1/0,n){if(e<=0||!X(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,rt(t))Ut(t.value,e,n);else if(z(t))for(let s=0;s<t.length;s++)Ut(t[s],e,n);else if(hn(t)||pe(t))t.forEach(s=>{Ut(s,e,n)});else if(ai(t)){for(const s in t)Ut(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&Ut(t[s],e,n)}return t}function He(t,e,n,s){try{return s?t(...s):t()}catch(i){yn(i,e,n)}}function Tt(t,e,n,s){if(D(t)){const i=He(t,e,n,s);return i&&si(i)&&i.catch(a=>{yn(a,e,n)}),i}if(z(t)){const i=[];for(let a=0;a<t.length;a++)i.push(Tt(t[a],e,n,s));return i}}function yn(t,e,n,s=!0){const i=e?e.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:r}=e&&e.appContext.config||J;if(e){let l=e.parent;const d=e.proxy,o=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const f=l.ec;if(f){for(let p=0;p<f.length;p++)if(f[p](t,d,o)===!1)return}l=l.parent}if(a){Dt(),He(a,null,10,[t,d,o]),Nt();return}}Ga(t,n,i,s,r)}function Ga(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const dt=[];let Ft=-1;const he=[];let Jt=null,fe=0;const Ei=Promise.resolve();let sn=null;function cs(t){const e=sn||Ei;return t?e.then(this?t.bind(this):t):e}function Ja(t){let e=Ft+1,n=dt.length;for(;e<n;){const s=e+n>>>1,i=dt[s],a=$e(i);a<t||a===t&&i.flags&2?e=s+1:n=s}return e}function os(t){if(!(t.flags&1)){const e=$e(t),n=dt[dt.length-1];!n||!(t.flags&2)&&e>=$e(n)?dt.push(t):dt.splice(Ja(e),0,t),t.flags|=1,Ci()}}function Ci(){sn||(sn=Ei.then(Li))}function Ya(t){z(t)?he.push(...t):Jt&&t.id===-1?Jt.splice(fe+1,0,t):t.flags&1||(he.push(t),t.flags|=1),Ci()}function Ts(t,e,n=Ft+1){for(;n<dt.length;n++){const s=dt[n];if(s&&s.flags&2){if(t&&s.id!==t.uid)continue;dt.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Ai(t){if(he.length){const e=[...new Set(he)].sort((n,s)=>$e(n)-$e(s));if(he.length=0,Jt){Jt.push(...e);return}for(Jt=e,fe=0;fe<Jt.length;fe++){const n=Jt[fe];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Jt=null,fe=0}}const $e=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Li(t){try{for(Ft=0;Ft<dt.length;Ft++){const e=dt[Ft];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),He(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ft<dt.length;Ft++){const e=dt[Ft];e&&(e.flags&=-2)}Ft=-1,dt.length=0,Ai(),sn=null,(dt.length||he.length)&&Li()}}let vt=null,Mi=null;function an(t){const e=vt;return vt=t,Mi=t&&t.type.__scopeId||null,e}function Za(t,e=vt,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&zs(-1);const a=an(e);let r;try{r=t(...i)}finally{an(a),s._d&&zs(1)}return r};return s._n=!0,s._c=!0,s._d=!0,s}function kt(t,e){if(vt===null)return t;const n=En(vt),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){let[a,r,l,d=J]=e[i];a&&(D(a)&&(a={mounted:a,updated:a}),a.deep&&Ut(r),s.push({dir:a,instance:n,value:r,oldValue:void 0,arg:l,modifiers:d}))}return t}function ee(t,e,n,s){const i=t.dirs,a=e&&e.dirs;for(let r=0;r<i.length;r++){const l=i[r];a&&(l.oldValue=a[r].value);let d=l.dir[s];d&&(Dt(),Tt(d,n,8,[t.el,l,t,e]),Nt())}}function Qa(t,e){if(ct){let n=ct.provides;const s=ct.parent&&ct.parent.provides;s===n&&(n=ct.provides=Object.create(s)),n[t]=e}}function Je(t,e,n=!1){const s=Jr();if(s||ge){let i=ge?ge._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&D(e)?e.call(s&&s.proxy):e}}const tr=Symbol.for("v-scx"),er=()=>Je(tr);function Ye(t,e,n){return Oi(t,e,n)}function Oi(t,e,n=J){const{immediate:s,deep:i,flush:a,once:r}=n,l=it({},n),d=e&&s||!e&&a!=="post";let o;if(Ne){if(a==="sync"){const C=er();o=C.__watcherHandles||(C.__watcherHandles=[])}else if(!d){const C=()=>{};return C.stop=zt,C.resume=zt,C.pause=zt,C}}const f=ct;l.call=(C,E,m)=>Tt(C,f,E,m);let p=!1;a==="post"?l.scheduler=C=>{ot(C,f&&f.suspense)}:a!=="sync"&&(p=!0,l.scheduler=(C,E)=>{E?C():os(C)}),l.augmentJob=C=>{e&&(C.flags|=4),p&&(C.flags|=2,f&&(C.id=f.uid,C.i=f))};const k=Xa(t,e,l);return Ne&&(o?o.push(k):d&&k()),k}function nr(t,e,n){const s=this.proxy,i=Q(t)?t.includes(".")?Fi(s,t):()=>s[t]:t.bind(s,s);let a;D(e)?a=e:(a=e.handler,n=e);const r=Ve(this),l=Oi(i,a.bind(s),n);return r(),l}function Fi(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const sr=Symbol("_vte"),ir=t=>t.__isTeleport,In=Symbol("_leaveCb");function fs(t,e){t.shapeFlag&6&&t.component?(t.transition=e,fs(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function wn(t,e){return D(t)?it({name:t.name},e,{setup:t}):t}function Ii(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function Es(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const rn=new WeakMap;function Me(t,e,n,s,i=!1){if(z(t)){t.forEach((m,O)=>Me(m,e&&(z(e)?e[O]:e),n,s,i));return}if(Oe(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Me(t,e,n,s.component.subTree);return}const a=s.shapeFlag&4?En(s.component):s.el,r=i?null:a,{i:l,r:d}=t,o=e&&e.r,f=l.refs===J?l.refs={}:l.refs,p=l.setupState,k=V(p),C=p===J?ni:m=>Es(f,m)?!1:B(k,m),E=(m,O)=>!(O&&Es(f,O));if(o!=null&&o!==d){if(Cs(e),Q(o))f[o]=null,C(o)&&(p[o]=null);else if(rt(o)){const m=e;E(o,m.k)&&(o.value=null),m.k&&(f[m.k]=null)}}if(D(d)){Dt();try{He(d,l,12,[r,f])}finally{Nt()}}else{const m=Q(d),O=rt(d);if(m||O){const $=()=>{if(t.f){const x=m?C(d)?p[d]:f[d]:E()||!t.k?d.value:f[t.k];if(i)z(x)&&Qn(x,a);else if(z(x))x.includes(a)||x.push(a);else if(m)f[d]=[a],C(d)&&(p[d]=f[d]);else{const I=[a];E(d,t.k)&&(d.value=I),t.k&&(f[t.k]=I)}}else m?(f[d]=r,C(d)&&(p[d]=r)):O&&(E(d,t.k)&&(d.value=r),t.k&&(f[t.k]=r))};if(r){const x=()=>{$(),rn.delete(t)};x.id=-1,rn.set(t,x),ot(x,n)}else Cs(t),$()}}}function Cs(t){const e=rn.get(t);e&&(e.flags|=8,rn.delete(t))}vn().requestIdleCallback;vn().cancelIdleCallback;const Oe=t=>!!t.type.__asyncLoader,Pi=t=>t.type.__isKeepAlive;function ar(t,e){Ri(t,"a",e)}function rr(t,e){Ri(t,"da",e)}function Ri(t,e,n=ct){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(kn(e,s,n),n){let i=n.parent;for(;i&&i.parent;)Pi(i.parent.vnode)&&lr(s,e,n,i),i=i.parent}}function lr(t,e,n,s){const i=kn(e,t,s,!0);zi(()=>{Qn(s[e],i)},n)}function kn(t,e,n=ct,s=!1){if(n){const i=n[t]||(n[t]=[]),a=e.__weh||(e.__weh=(...r)=>{Dt();const l=Ve(n),d=Tt(e,n,t,r);return l(),Nt(),d});return s?i.unshift(a):i.push(a),a}}const Gt=t=>(e,n=ct)=>{(!Ne||t==="sp")&&kn(t,(...s)=>e(...s),n)},dr=Gt("bm"),_n=Gt("m"),cr=Gt("bu"),or=Gt("u"),us=Gt("bum"),zi=Gt("um"),fr=Gt("sp"),ur=Gt("rtg"),pr=Gt("rtc");function hr(t,e=ct){kn("ec",t,e)}const gr=Symbol.for("v-ndc");function br(t,e,n,s){let i;const a=n,r=z(t);if(r||Q(t)){const l=r&&re(t);let d=!1,o=!1;l&&(d=!mt(t),o=Xt(t),t=mn(t)),i=new Array(t.length);for(let f=0,p=t.length;f<p;f++)i[f]=e(d?o?me(St(t[f])):St(t[f]):t[f],f,void 0,a)}else if(typeof t=="number"){i=new Array(t);for(let l=0;l<t;l++)i[l]=e(l+1,l,void 0,a)}else if(X(t))if(t[Symbol.iterator])i=Array.from(t,(l,d)=>e(l,d,void 0,a));else{const l=Object.keys(t);i=new Array(l.length);for(let d=0,o=l.length;d<o;d++){const f=l[d];i[d]=e(t[f],f,d,a)}}else i=[];return i}const Vn=t=>t?sa(t)?En(t):Vn(t.parent):null,Fe=it(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Vn(t.parent),$root:t=>Vn(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Di(t),$forceUpdate:t=>t.f||(t.f=()=>{os(t.update)}),$nextTick:t=>t.n||(t.n=cs.bind(t.proxy)),$watch:t=>nr.bind(t)}),Pn=(t,e)=>t!==J&&!t.__isScriptSetup&&B(t,e),vr={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:a,accessCache:r,type:l,appContext:d}=t;if(e[0]!=="$"){const k=r[e];if(k!==void 0)switch(k){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return a[e]}else{if(Pn(s,e))return r[e]=1,s[e];if(i!==J&&B(i,e))return r[e]=2,i[e];if(B(a,e))return r[e]=3,a[e];if(n!==J&&B(n,e))return r[e]=4,n[e];Bn&&(r[e]=0)}}const o=Fe[e];let f,p;if(o)return e==="$attrs"&&at(t.attrs,"get",""),o(t);if((f=l.__cssModules)&&(f=f[e]))return f;if(n!==J&&B(n,e))return r[e]=4,n[e];if(p=d.config.globalProperties,B(p,e))return p[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:a}=t;return Pn(i,e)?(i[e]=n,!0):s!==J&&B(s,e)?(s[e]=n,!0):B(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(a[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:a,type:r}},l){let d;return!!(n[l]||t!==J&&l[0]!=="$"&&B(t,l)||Pn(e,l)||B(a,l)||B(s,l)||B(Fe,l)||B(i.config.globalProperties,l)||(d=r.__cssModules)&&d[l])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:B(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function As(t){return z(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Bn=!0;function mr(t){const e=Di(t),n=t.proxy,s=t.ctx;Bn=!1,e.beforeCreate&&Ls(e.beforeCreate,t,"bc");const{data:i,computed:a,methods:r,watch:l,provide:d,inject:o,created:f,beforeMount:p,mounted:k,beforeUpdate:C,updated:E,activated:m,deactivated:O,beforeDestroy:$,beforeUnmount:x,destroyed:I,unmounted:L,render:K,renderTracked:et,renderTriggered:pt,errorCaptured:wt,serverPrefetch:de,expose:jt,inheritAttrs:Zt,components:Qt,directives:j,filters:S}=e;if(o&&yr(o,s,null),r)for(const H in r){const U=r[H];D(U)&&(s[H]=U.bind(n))}if(i){const H=i.call(n,n);X(H)&&(t.data=ze(H))}if(Bn=!0,a)for(const H in a){const U=a[H],Et=D(U)?U.bind(n,n):D(U.get)?U.get.bind(n,n):zt,Be=!D(U)&&D(U.set)?U.set.bind(n):zt,te=gs({get:Et,set:Be});Object.defineProperty(s,H,{enumerable:!0,configurable:!0,get:()=>te.value,set:Ct=>te.value=Ct})}if(l)for(const H in l)$i(l[H],s,n,H);if(d){const H=D(d)?d.call(n):d;Reflect.ownKeys(H).forEach(U=>{Qa(U,H[U])})}f&&Ls(f,t,"c");function Z(H,U){z(U)?U.forEach(Et=>H(Et.bind(n))):U&&H(U.bind(n))}if(Z(dr,p),Z(_n,k),Z(cr,C),Z(or,E),Z(ar,m),Z(rr,O),Z(hr,wt),Z(pr,et),Z(ur,pt),Z(us,x),Z(zi,L),Z(fr,de),z(jt))if(jt.length){const H=t.exposed||(t.exposed={});jt.forEach(U=>{Object.defineProperty(H,U,{get:()=>n[U],set:Et=>n[U]=Et,enumerable:!0})})}else t.exposed||(t.exposed={});K&&t.render===zt&&(t.render=K),Zt!=null&&(t.inheritAttrs=Zt),Qt&&(t.components=Qt),j&&(t.directives=j),de&&Ii(t)}function yr(t,e,n=zt){z(t)&&(t=Kn(t));for(const s in t){const i=t[s];let a;X(i)?"default"in i?a=Je(i.from||s,i.default,!0):a=Je(i.from||s):a=Je(i),rt(a)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:r=>a.value=r}):e[s]=a}}function Ls(t,e,n){Tt(z(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function $i(t,e,n,s){let i=s.includes(".")?Fi(n,s):()=>n[s];if(Q(t)){const a=e[t];D(a)&&Ye(i,a)}else if(D(t))Ye(i,t.bind(n));else if(X(t))if(z(t))t.forEach(a=>$i(a,e,n,s));else{const a=D(t.handler)?t.handler.bind(n):e[t.handler];D(a)&&Ye(i,a,t)}}function Di(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:a,config:{optionMergeStrategies:r}}=t.appContext,l=a.get(e);let d;return l?d=l:!i.length&&!n&&!s?d=e:(d={},i.length&&i.forEach(o=>ln(d,o,r,!0)),ln(d,e,r)),X(e)&&a.set(e,d),d}function ln(t,e,n,s=!1){const{mixins:i,extends:a}=e;a&&ln(t,a,n,!0),i&&i.forEach(r=>ln(t,r,n,!0));for(const r in e)if(!(s&&r==="expose")){const l=wr[r]||n&&n[r];t[r]=l?l(t[r],e[r]):e[r]}return t}const wr={data:Ms,props:Os,emits:Os,methods:Te,computed:Te,beforeCreate:lt,created:lt,beforeMount:lt,mounted:lt,beforeUpdate:lt,updated:lt,beforeDestroy:lt,beforeUnmount:lt,destroyed:lt,unmounted:lt,activated:lt,deactivated:lt,errorCaptured:lt,serverPrefetch:lt,components:Te,directives:Te,watch:_r,provide:Ms,inject:kr};function Ms(t,e){return e?t?function(){return it(D(t)?t.call(this,this):t,D(e)?e.call(this,this):e)}:e:t}function kr(t,e){return Te(Kn(t),Kn(e))}function Kn(t){if(z(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function lt(t,e){return t?[...new Set([].concat(t,e))]:e}function Te(t,e){return t?it(Object.create(null),t,e):e}function Os(t,e){return t?z(t)&&z(e)?[...new Set([...t,...e])]:it(Object.create(null),As(t),As(e??{})):e}function _r(t,e){if(!t)return e;if(!e)return t;const n=it(Object.create(null),t);for(const s in e)n[s]=lt(t[s],e[s]);return n}function Ni(){return{app:null,config:{isNativeTag:ni,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let xr=0;function Sr(t,e){return function(s,i=null){D(s)||(s=it({},s)),i!=null&&!X(i)&&(i=null);const a=Ni(),r=new WeakSet,l=[];let d=!1;const o=a.app={_uid:xr++,_component:s,_props:i,_container:null,_context:a,_instance:null,version:nl,get config(){return a.config},set config(f){},use(f,...p){return r.has(f)||(f&&D(f.install)?(r.add(f),f.install(o,...p)):D(f)&&(r.add(f),f(o,...p))),o},mixin(f){return a.mixins.includes(f)||a.mixins.push(f),o},component(f,p){return p?(a.components[f]=p,o):a.components[f]},directive(f,p){return p?(a.directives[f]=p,o):a.directives[f]},mount(f,p,k){if(!d){const C=o._ceVNode||yt(s,i);return C.appContext=a,k===!0?k="svg":k===!1&&(k=void 0),t(C,f,k),d=!0,o._container=f,f.__vue_app__=o,En(C.component)}},onUnmount(f){l.push(f)},unmount(){d&&(Tt(l,o._instance,16),t(null,o._container),delete o._container.__vue_app__)},provide(f,p){return a.provides[f]=p,o},runWithContext(f){const p=ge;ge=o;try{return f()}finally{ge=p}}};return o}}let ge=null;const Tr=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${_t(e)}Modifiers`]||t[`${le(e)}Modifiers`];function Er(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||J;let i=n;const a=e.startsWith("update:"),r=a&&Tr(s,e.slice(7));r&&(r.trim&&(i=n.map(f=>Q(f)?f.trim():f)),r.number&&(i=n.map(bn)));let l,d=s[l=An(e)]||s[l=An(_t(e))];!d&&a&&(d=s[l=An(le(e))]),d&&Tt(d,t,6,i);const o=s[l+"Once"];if(o){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,Tt(o,t,6,i)}}const Cr=new WeakMap;function ji(t,e,n=!1){const s=n?Cr:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const a=t.emits;let r={},l=!1;if(!D(t)){const d=o=>{const f=ji(o,e,!0);f&&(l=!0,it(r,f))};!n&&e.mixins.length&&e.mixins.forEach(d),t.extends&&d(t.extends),t.mixins&&t.mixins.forEach(d)}return!a&&!l?(X(t)&&s.set(t,null),null):(z(a)?a.forEach(d=>r[d]=null):it(r,a),X(t)&&s.set(t,r),r)}function xn(t,e){return!t||!un(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),B(t,e[0].toLowerCase()+e.slice(1))||B(t,le(e))||B(t,e))}function Fs(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[a],slots:r,attrs:l,emit:d,render:o,renderCache:f,props:p,data:k,setupState:C,ctx:E,inheritAttrs:m}=t,O=an(t);let $,x;try{if(n.shapeFlag&4){const L=i||s,K=L;$=Pt(o.call(K,L,f,p,C,k,E)),x=l}else{const L=e;$=Pt(L.length>1?L(p,{attrs:l,slots:r,emit:d}):L(p,null)),x=e.props?l:Ar(l)}}catch(L){Ie.length=0,yn(L,t,1),$=yt(Yt)}let I=$;if(x&&m!==!1){const L=Object.keys(x),{shapeFlag:K}=I;L.length&&K&7&&(a&&L.some(pn)&&(x=Lr(x,a)),I=ye(I,x,!1,!0))}return n.dirs&&(I=ye(I,null,!1,!0),I.dirs=I.dirs?I.dirs.concat(n.dirs):n.dirs),n.transition&&fs(I,n.transition),$=I,an(O),$}const Ar=t=>{let e;for(const n in t)(n==="class"||n==="style"||un(n))&&((e||(e={}))[n]=t[n]);return e},Lr=(t,e)=>{const n={};for(const s in t)(!pn(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function Mr(t,e,n){const{props:s,children:i,component:a}=t,{props:r,children:l,patchFlag:d}=e,o=a.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return s?Is(s,r,o):!!r;if(d&8){const f=e.dynamicProps;for(let p=0;p<f.length;p++){const k=f[p];if(qi(r,s,k)&&!xn(o,k))return!0}}}else return(i||l)&&(!l||!l.$stable)?!0:s===r?!1:s?r?Is(s,r,o):!0:!!r;return!1}function Is(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const a=s[i];if(qi(e,t,a)&&!xn(n,a))return!0}return!1}function qi(t,e,n){const s=t[n],i=e[n];return n==="style"&&X(s)&&X(i)?!qe(s,i):s!==i}function Or({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Hi={},Vi=()=>Object.create(Hi),Bi=t=>Object.getPrototypeOf(t)===Hi;function Fr(t,e,n,s=!1){const i={},a=Vi();t.propsDefaults=Object.create(null),Ki(t,e,i,a);for(const r in t.propsOptions[0])r in i||(i[r]=void 0);n?t.props=s?i:ja(i):t.type.props?t.props=i:t.props=a,t.attrs=a}function Ir(t,e,n,s){const{props:i,attrs:a,vnode:{patchFlag:r}}=t,l=V(i),[d]=t.propsOptions;let o=!1;if((s||r>0)&&!(r&16)){if(r&8){const f=t.vnode.dynamicProps;for(let p=0;p<f.length;p++){let k=f[p];if(xn(t.emitsOptions,k))continue;const C=e[k];if(d)if(B(a,k))C!==a[k]&&(a[k]=C,o=!0);else{const E=_t(k);i[E]=Un(d,l,E,C,t,!1)}else C!==a[k]&&(a[k]=C,o=!0)}}}else{Ki(t,e,i,a)&&(o=!0);let f;for(const p in l)(!e||!B(e,p)&&((f=le(p))===p||!B(e,f)))&&(d?n&&(n[p]!==void 0||n[f]!==void 0)&&(i[p]=Un(d,l,p,void 0,t,!0)):delete i[p]);if(a!==l)for(const p in a)(!e||!B(e,p))&&(delete a[p],o=!0)}o&&Kt(t.attrs,"set","")}function Ki(t,e,n,s){const[i,a]=t.propsOptions;let r=!1,l;if(e)for(let d in e){if(Ce(d))continue;const o=e[d];let f;i&&B(i,f=_t(d))?!a||!a.includes(f)?n[f]=o:(l||(l={}))[f]=o:xn(t.emitsOptions,d)||(!(d in s)||o!==s[d])&&(s[d]=o,r=!0)}if(a){const d=V(n),o=l||J;for(let f=0;f<a.length;f++){const p=a[f];n[p]=Un(i,d,p,o[p],t,!B(o,p))}}return r}function Un(t,e,n,s,i,a){const r=t[n];if(r!=null){const l=B(r,"default");if(l&&s===void 0){const d=r.default;if(r.type!==Function&&!r.skipFactory&&D(d)){const{propsDefaults:o}=i;if(n in o)s=o[n];else{const f=Ve(i);s=o[n]=d.call(null,e),f()}}else s=d;i.ce&&i.ce._setProp(n,s)}r[0]&&(a&&!l?s=!1:r[1]&&(s===""||s===le(n))&&(s=!0))}return s}const Pr=new WeakMap;function Ui(t,e,n=!1){const s=n?Pr:e.propsCache,i=s.get(t);if(i)return i;const a=t.props,r={},l=[];let d=!1;if(!D(t)){const f=p=>{d=!0;const[k,C]=Ui(p,e,!0);it(r,k),C&&l.push(...C)};!n&&e.mixins.length&&e.mixins.forEach(f),t.extends&&f(t.extends),t.mixins&&t.mixins.forEach(f)}if(!a&&!d)return X(t)&&s.set(t,ue),ue;if(z(a))for(let f=0;f<a.length;f++){const p=_t(a[f]);Ps(p)&&(r[p]=J)}else if(a)for(const f in a){const p=_t(f);if(Ps(p)){const k=a[f],C=r[p]=z(k)||D(k)?{type:k}:it({},k),E=C.type;let m=!1,O=!0;if(z(E))for(let $=0;$<E.length;++$){const x=E[$],I=D(x)&&x.name;if(I==="Boolean"){m=!0;break}else I==="String"&&(O=!1)}else m=D(E)&&E.name==="Boolean";C[0]=m,C[1]=O,(m||B(C,"default"))&&l.push(p)}}const o=[r,l];return X(t)&&s.set(t,o),o}function Ps(t){return t[0]!=="$"&&!Ce(t)}const ps=t=>t==="_"||t==="_ctx"||t==="$stable",hs=t=>z(t)?t.map(Pt):[Pt(t)],Rr=(t,e,n)=>{if(e._n)return e;const s=Za((...i)=>hs(e(...i)),n);return s._c=!1,s},Wi=(t,e,n)=>{const s=t._ctx;for(const i in t){if(ps(i))continue;const a=t[i];if(D(a))e[i]=Rr(i,a,s);else if(a!=null){const r=hs(a);e[i]=()=>r}}},Xi=(t,e)=>{const n=hs(e);t.slots.default=()=>n},Gi=(t,e,n)=>{for(const s in e)(n||!ps(s))&&(t[s]=e[s])},zr=(t,e,n)=>{const s=t.slots=Vi();if(t.vnode.shapeFlag&32){const i=e._;i?(Gi(s,e,n),n&&li(s,"_",i,!0)):Wi(e,s)}else e&&Xi(t,e)},$r=(t,e,n)=>{const{vnode:s,slots:i}=t;let a=!0,r=J;if(s.shapeFlag&32){const l=e._;l?n&&l===1?a=!1:Gi(i,e,n):(a=!e.$stable,Wi(e,i)),r=e}else e&&(Xi(t,e),r={default:1});if(a)for(const l in i)!ps(l)&&r[l]==null&&delete i[l]},ot=Hr;function Dr(t){return Nr(t)}function Nr(t,e){const n=vn();n.__VUE__=!0;const{insert:s,remove:i,patchProp:a,createElement:r,createText:l,createComment:d,setText:o,setElementText:f,parentNode:p,nextSibling:k,setScopeId:C=zt,insertStaticContent:E}=t,m=(c,u,h,y=null,v=null,g=null,A=void 0,T=null,_=!!u.dynamicChildren)=>{if(c===u)return;c&&!Se(c,u)&&(y=Ke(c),Ct(c,v,g,!0),c=null),u.patchFlag===-2&&(_=!1,u.dynamicChildren=null);const{type:b,ref:P,shapeFlag:M}=u;switch(b){case Sn:O(c,u,h,y);break;case Yt:$(c,u,h,y);break;case Ze:c==null&&x(u,h,y,A);break;case gt:Qt(c,u,h,y,v,g,A,T,_);break;default:M&1?K(c,u,h,y,v,g,A,T,_):M&6?j(c,u,h,y,v,g,A,T,_):(M&64||M&128)&&b.process(c,u,h,y,v,g,A,T,_,ke)}P!=null&&v?Me(P,c&&c.ref,g,u||c,!u):P==null&&c&&c.ref!=null&&Me(c.ref,null,g,c,!0)},O=(c,u,h,y)=>{if(c==null)s(u.el=l(u.children),h,y);else{const v=u.el=c.el;u.children!==c.children&&o(v,u.children)}},$=(c,u,h,y)=>{c==null?s(u.el=d(u.children||""),h,y):u.el=c.el},x=(c,u,h,y)=>{[c.el,c.anchor]=E(c.children,u,h,y,c.el,c.anchor)},I=({el:c,anchor:u},h,y)=>{let v;for(;c&&c!==u;)v=k(c),s(c,h,y),c=v;s(u,h,y)},L=({el:c,anchor:u})=>{let h;for(;c&&c!==u;)h=k(c),i(c),c=h;i(u)},K=(c,u,h,y,v,g,A,T,_)=>{if(u.type==="svg"?A="svg":u.type==="math"&&(A="mathml"),c==null)et(u,h,y,v,g,A,T,_);else{const b=c.el&&c.el._isVueCE?c.el:null;try{b&&b._beginPatch(),de(c,u,v,g,A,T,_)}finally{b&&b._endPatch()}}},et=(c,u,h,y,v,g,A,T)=>{let _,b;const{props:P,shapeFlag:M,transition:F,dirs:R}=c;if(_=c.el=r(c.type,g,P&&P.is,P),M&8?f(_,c.children):M&16&&wt(c.children,_,null,y,v,Rn(c,g),A,T),R&&ee(c,null,y,"created"),pt(_,c,c.scopeId,A,y),P){for(const G in P)G!=="value"&&!Ce(G)&&a(_,G,null,P[G],g,y);"value"in P&&a(_,"value",null,P.value,g),(b=P.onVnodeBeforeMount)&&Ot(b,y,c)}R&&ee(c,null,y,"beforeMount");const q=jr(v,F);q&&F.beforeEnter(_),s(_,u,h),((b=P&&P.onVnodeMounted)||q||R)&&ot(()=>{b&&Ot(b,y,c),q&&F.enter(_),R&&ee(c,null,y,"mounted")},v)},pt=(c,u,h,y,v)=>{if(h&&C(c,h),y)for(let g=0;g<y.length;g++)C(c,y[g]);if(v){let g=v.subTree;if(u===g||Qi(g.type)&&(g.ssContent===u||g.ssFallback===u)){const A=v.vnode;pt(c,A,A.scopeId,A.slotScopeIds,v.parent)}}},wt=(c,u,h,y,v,g,A,T,_=0)=>{for(let b=_;b<c.length;b++){const P=c[b]=T?Bt(c[b]):Pt(c[b]);m(null,P,u,h,y,v,g,A,T)}},de=(c,u,h,y,v,g,A)=>{const T=u.el=c.el;let{patchFlag:_,dynamicChildren:b,dirs:P}=u;_|=c.patchFlag&16;const M=c.props||J,F=u.props||J;let R;if(h&&ne(h,!1),(R=F.onVnodeBeforeUpdate)&&Ot(R,h,u,c),P&&ee(u,c,h,"beforeUpdate"),h&&ne(h,!0),b&&(!c.dynamicChildren||c.dynamicChildren.length!==b.length)&&(_=0,A=!1,b=null),(M.innerHTML&&F.innerHTML==null||M.textContent&&F.textContent==null)&&f(T,""),b?jt(c.dynamicChildren,b,T,h,y,Rn(u,v),g):A||U(c,u,T,null,h,y,Rn(u,v),g,!1),_>0){if(_&16)Zt(T,M,F,h,v);else if(_&2&&M.class!==F.class&&a(T,"class",null,F.class,v),_&4&&a(T,"style",M.style,F.style,v),_&8){const q=u.dynamicProps;for(let G=0;G<q.length;G++){const W=q[G],tt=M[W],nt=F[W];(nt!==tt||W==="value")&&a(T,W,tt,nt,v,h)}}_&1&&c.children!==u.children&&f(T,u.children)}else!A&&b==null&&Zt(T,M,F,h,v);((R=F.onVnodeUpdated)||P)&&ot(()=>{R&&Ot(R,h,u,c),P&&ee(u,c,h,"updated")},y)},jt=(c,u,h,y,v,g,A)=>{for(let T=0;T<u.length;T++){const _=c[T],b=u[T],P=_.el&&(_.type===gt||!Se(_,b)||_.shapeFlag&198)?p(_.el):h;m(_,b,P,null,y,v,g,A,!0)}},Zt=(c,u,h,y,v)=>{if(u!==h){if(u!==J)for(const g in u)!Ce(g)&&!(g in h)&&a(c,g,u[g],null,v,y);for(const g in h){if(Ce(g))continue;const A=h[g],T=u[g];A!==T&&g!=="value"&&a(c,g,T,A,v,y)}"value"in h&&a(c,"value",u.value,h.value,v)}},Qt=(c,u,h,y,v,g,A,T,_)=>{const b=u.el=c?c.el:l(""),P=u.anchor=c?c.anchor:l("");let{patchFlag:M,dynamicChildren:F,slotScopeIds:R}=u;R&&(T=T?T.concat(R):R),c==null?(s(b,h,y),s(P,h,y),wt(u.children||[],h,P,v,g,A,T,_)):M>0&&M&64&&F&&c.dynamicChildren&&c.dynamicChildren.length===F.length?(jt(c.dynamicChildren,F,h,v,g,A,T),(u.key!=null||v&&u===v.subTree)&&Ji(c,u,!0)):U(c,u,h,P,v,g,A,T,_)},j=(c,u,h,y,v,g,A,T,_)=>{u.slotScopeIds=T,c==null?u.shapeFlag&512?v.ctx.activate(u,h,y,A,_):S(u,h,y,v,g,A,_):N(c,u,_)},S=(c,u,h,y,v,g,A)=>{const T=c.component=Gr(c,y,v);if(Pi(c)&&(T.ctx.renderer=ke),Yr(T,!1,A),T.asyncDep){if(v&&v.registerDep(T,Z,A),!c.el){const _=T.subTree=yt(Yt);$(null,_,u,h),c.placeholder=_.el}}else Z(T,c,u,h,v,g,A)},N=(c,u,h)=>{const y=u.component=c.component;if(Mr(c,u,h))if(y.asyncDep&&!y.asyncResolved){H(y,u,h);return}else y.next=u,y.update();else u.el=c.el,y.vnode=u},Z=(c,u,h,y,v,g,A)=>{const T=()=>{if(c.isMounted){let{next:M,bu:F,u:R,parent:q,vnode:G}=c;{const Lt=Yi(c);if(Lt){M&&(M.el=G.el,H(c,M,A)),Lt.asyncDep.then(()=>{ot(()=>{c.isUnmounted||b()},v)});return}}let W=M,tt;ne(c,!1),M?(M.el=G.el,H(c,M,A)):M=G,F&&Ge(F),(tt=M.props&&M.props.onVnodeBeforeUpdate)&&Ot(tt,q,M,G),ne(c,!0);const nt=Fs(c),At=c.subTree;c.subTree=nt,m(At,nt,p(At.el),Ke(At),c,v,g),M.el=nt.el,W===null&&Or(c,nt.el),R&&ot(R,v),(tt=M.props&&M.props.onVnodeUpdated)&&ot(()=>Ot(tt,q,M,G),v)}else{let M;const{el:F,props:R}=u,{bm:q,m:G,parent:W,root:tt,type:nt}=c,At=Oe(u);ne(c,!1),q&&Ge(q),!At&&(M=R&&R.onVnodeBeforeMount)&&Ot(M,W,u),ne(c,!0);{tt.ce&&tt.ce._hasShadowRoot()&&tt.ce._injectChildStyle(nt,c.parent?c.parent.type:void 0);const Lt=c.subTree=Fs(c);m(null,Lt,h,y,c,v,g),u.el=Lt.el}if(G&&ot(G,v),!At&&(M=R&&R.onVnodeMounted)){const Lt=u;ot(()=>Ot(M,W,Lt),v)}(u.shapeFlag&256||W&&Oe(W.vnode)&&W.vnode.shapeFlag&256)&&c.a&&ot(c.a,v),c.isMounted=!0,u=h=y=null}};c.scope.on();const _=c.effect=new fi(T);c.scope.off();const b=c.update=_.run.bind(_),P=c.job=_.runIfDirty.bind(_);P.i=c,P.id=c.uid,_.scheduler=()=>os(P),ne(c,!0),b()},H=(c,u,h)=>{u.component=c;const y=c.vnode.props;c.vnode=u,c.next=null,Ir(c,u.props,y,h),$r(c,u.children,h),Dt(),Ts(c),Nt()},U=(c,u,h,y,v,g,A,T,_=!1)=>{const b=c&&c.children,P=c?c.shapeFlag:0,M=u.children,{patchFlag:F,shapeFlag:R}=u;if(F>0){if(F&128){Be(b,M,h,y,v,g,A,T,_);return}else if(F&256){Et(b,M,h,y,v,g,A,T,_);return}}R&8?(P&16&&we(b,v,g),M!==b&&f(h,M)):P&16?R&16?Be(b,M,h,y,v,g,A,T,_):we(b,v,g,!0):(P&8&&f(h,""),R&16&&wt(M,h,y,v,g,A,T,_))},Et=(c,u,h,y,v,g,A,T,_)=>{c=c||ue,u=u||ue;const b=c.length,P=u.length,M=Math.min(b,P);let F;for(F=0;F<M;F++){const R=u[F]=_?Bt(u[F]):Pt(u[F]);m(c[F],R,h,null,v,g,A,T,_)}b>P?we(c,v,g,!0,!1,M):wt(u,h,y,v,g,A,T,_,M)},Be=(c,u,h,y,v,g,A,T,_)=>{let b=0;const P=u.length;let M=c.length-1,F=P-1;for(;b<=M&&b<=F;){const R=c[b],q=u[b]=_?Bt(u[b]):Pt(u[b]);if(Se(R,q))m(R,q,h,null,v,g,A,T,_);else break;b++}for(;b<=M&&b<=F;){const R=c[M],q=u[F]=_?Bt(u[F]):Pt(u[F]);if(Se(R,q))m(R,q,h,null,v,g,A,T,_);else break;M--,F--}if(b>M){if(b<=F){const R=F+1,q=R<P?u[R].el:y;for(;b<=F;)m(null,u[b]=_?Bt(u[b]):Pt(u[b]),h,q,v,g,A,T,_),b++}}else if(b>F)for(;b<=M;)Ct(c[b],v,g,!0),b++;else{const R=b,q=b,G=new Map;for(b=q;b<=F;b++){const ft=u[b]=_?Bt(u[b]):Pt(u[b]);ft.key!=null&&G.set(ft.key,b)}let W,tt=0;const nt=F-q+1;let At=!1,Lt=0;const _e=new Array(nt);for(b=0;b<nt;b++)_e[b]=0;for(b=R;b<=M;b++){const ft=c[b];if(tt>=nt){Ct(ft,v,g,!0);continue}let Mt;if(ft.key!=null)Mt=G.get(ft.key);else for(W=q;W<=F;W++)if(_e[W-q]===0&&Se(ft,u[W])){Mt=W;break}Mt===void 0?Ct(ft,v,g,!0):(_e[Mt-q]=b+1,Mt>=Lt?Lt=Mt:At=!0,m(ft,u[Mt],h,null,v,g,A,T,_),tt++)}const ms=At?qr(_e):ue;for(W=ms.length-1,b=nt-1;b>=0;b--){const ft=q+b,Mt=u[ft],ys=u[ft+1],ws=ft+1<P?ys.el||Zi(ys):y;_e[b]===0?m(null,Mt,h,ws,v,g,A,T,_):At&&(W<0||b!==ms[W]?te(Mt,h,ws,2):W--)}}},te=(c,u,h,y,v=null)=>{const{el:g,type:A,transition:T,children:_,shapeFlag:b}=c;if(b&6){te(c.component.subTree,u,h,y);return}if(b&128){c.suspense.move(u,h,y);return}if(b&64){A.move(c,u,h,ke);return}if(A===gt){s(g,u,h);for(let M=0;M<_.length;M++)te(_[M],u,h,y);s(c.anchor,u,h);return}if(A===Ze){I(c,u,h);return}if(y!==2&&b&1&&T)if(y===0)T.persisted&&!g[In]?s(g,u,h):(T.beforeEnter(g),s(g,u,h),ot(()=>T.enter(g),v));else{const{leave:M,delayLeave:F,afterLeave:R}=T,q=()=>{c.ctx.isUnmounted?i(g):s(g,u,h)},G=()=>{const W=g._isLeaving||!!g[In];g._isLeaving&&g[In](!0),T.persisted&&!W?q():M(g,()=>{q(),R&&R()})};F?F(g,q,G):G()}else s(g,u,h)},Ct=(c,u,h,y=!1,v=!1)=>{const{type:g,props:A,ref:T,children:_,dynamicChildren:b,shapeFlag:P,patchFlag:M,dirs:F,cacheIndex:R,memo:q}=c;if(M===-2&&(v=!1),T!=null&&(Dt(),Me(T,null,h,c,!0),Nt()),R!=null&&(u.renderCache[R]=void 0),P&256){u.ctx.deactivate(c);return}const G=P&1&&F,W=!Oe(c);let tt;if(W&&(tt=A&&A.onVnodeBeforeUnmount)&&Ot(tt,u,c),P&6)da(c.component,h,y);else{if(P&128){c.suspense.unmount(h,y);return}G&&ee(c,null,u,"beforeUnmount"),P&64?c.type.remove(c,u,h,ke,y):b&&!b.hasOnce&&(g!==gt||M>0&&M&64)?we(b,u,h,!1,!0):(g===gt&&M&384||!v&&P&16)&&we(_,u,h),y&&bs(c)}const nt=q!=null&&R==null;(W&&(tt=A&&A.onVnodeUnmounted)||G||nt)&&ot(()=>{tt&&Ot(tt,u,c),G&&ee(c,null,u,"unmounted"),nt&&(c.el=null)},h)},bs=c=>{const{type:u,el:h,anchor:y,transition:v}=c;if(u===gt){la(h,y);return}if(u===Ze){L(c);return}const g=()=>{i(h),v&&!v.persisted&&v.afterLeave&&v.afterLeave()};if(c.shapeFlag&1&&v&&!v.persisted){const{leave:A,delayLeave:T}=v,_=()=>A(h,g);T?T(c.el,g,_):_()}else g()},la=(c,u)=>{let h;for(;c!==u;)h=k(c),i(c),c=h;i(u)},da=(c,u,h)=>{const{bum:y,scope:v,job:g,subTree:A,um:T,m:_,a:b}=c;Rs(_),Rs(b),y&&Ge(y),v.stop(),g&&(g.flags|=8,Ct(A,c,u,h)),T&&ot(T,u),ot(()=>{c.isUnmounted=!0},u)},we=(c,u,h,y=!1,v=!1,g=0)=>{for(let A=g;A<c.length;A++)Ct(c[A],u,h,y,v)},Ke=c=>{if(c.shapeFlag&6)return Ke(c.component.subTree);if(c.shapeFlag&128)return c.suspense.next();const u=k(c.anchor||c.el),h=u&&u[sr];return h?k(h):u};let Cn=!1;const vs=(c,u,h)=>{let y;c==null?u._vnode&&(Ct(u._vnode,null,null,!0),y=u._vnode.component):m(u._vnode||null,c,u,null,null,null,h),u._vnode=c,Cn||(Cn=!0,Ts(y),Ai(),Cn=!1)},ke={p:m,um:Ct,m:te,r:bs,mt:S,mc:wt,pc:U,pbc:jt,n:Ke,o:t};return{render:vs,hydrate:void 0,createApp:Sr(vs)}}function Rn({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function ne({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function jr(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Ji(t,e,n=!1){const s=t.children,i=e.children;if(z(s)&&z(i))for(let a=0;a<s.length;a++){const r=s[a];let l=i[a];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=i[a]=Bt(i[a]),l.el=r.el),!n&&l.patchFlag!==-2&&Ji(r,l)),l.type===Sn&&(l.patchFlag===-1&&(l=i[a]=Bt(l)),l.el=r.el),l.type===Yt&&!l.el&&(l.el=r.el)}}function qr(t){const e=t.slice(),n=[0];let s,i,a,r,l;const d=t.length;for(s=0;s<d;s++){const o=t[s];if(o!==0){if(i=n[n.length-1],t[i]<o){e[s]=i,n.push(s);continue}for(a=0,r=n.length-1;a<r;)l=a+r>>1,t[n[l]]<o?a=l+1:r=l;o<t[n[a]]&&(a>0&&(e[s]=n[a-1]),n[a]=s)}}for(a=n.length,r=n[a-1];a-- >0;)n[a]=r,r=e[r];return n}function Yi(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Yi(e)}function Rs(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Zi(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?Zi(e.subTree):null}const Qi=t=>t.__isSuspense;function Hr(t,e){e&&e.pendingBranch?z(t)?e.effects.push(...t):e.effects.push(t):Ya(t)}const gt=Symbol.for("v-fgt"),Sn=Symbol.for("v-txt"),Yt=Symbol.for("v-cmt"),Ze=Symbol.for("v-stc"),Ie=[];let ut=null;function bt(t=!1){Ie.push(ut=t?null:[])}function Vr(){Ie.pop(),ut=Ie[Ie.length-1]||null}let De=1;function zs(t,e=!1){De+=t,t<0&&ut&&e&&(ut.hasOnce=!0)}function ta(t){return t.dynamicChildren=De>0?ut||ue:null,Vr(),De>0&&ut&&ut.push(t),t}function Wt(t,e,n,s,i,a){return ta(w(t,e,n,s,i,a,!0))}function Wn(t,e,n,s,i){return ta(yt(t,e,n,s,i,!0))}function ea(t){return t?t.__v_isVNode===!0:!1}function Se(t,e){return t.type===e.type&&t.key===e.key}const na=({key:t})=>t??null,Qe=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Q(t)||rt(t)||D(t)?{i:vt,r:t,k:e,f:!!n}:t:null);function w(t,e=null,n=null,s=0,i=null,a=t===gt?0:1,r=!1,l=!1){const d={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&na(e),ref:e&&Qe(e),scopeId:Mi,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:vt};return l?(dn(d,n),a&128&&t.normalize(d)):n&&(d.shapeFlag|=Q(n)?8:16),De>0&&!r&&ut&&(d.patchFlag>0||a&6)&&d.patchFlag!==32&&ut.push(d),d}const yt=Br;function Br(t,e=null,n=null,s=0,i=null,a=!1){if((!t||t===gr)&&(t=Yt),ea(t)){const l=ye(t,e,!0);return n&&dn(l,n),De>0&&!a&&ut&&(l.shapeFlag&6?ut[ut.indexOf(t)]=l:ut.push(l)),l.patchFlag=-2,l}if(el(t)&&(t=t.__vccOpts),e){e=Kr(e);let{class:l,style:d}=e;l&&!Q(l)&&(e.class=ve(l)),X(d)&&(ds(d)&&!z(d)&&(d=it({},d)),e.style=es(d))}const r=Q(t)?1:Qi(t)?128:ir(t)?64:X(t)?4:D(t)?2:0;return w(t,e,n,s,i,r,a,!0)}function Kr(t){return t?ds(t)||Bi(t)?it({},t):t:null}function ye(t,e,n=!1,s=!1){const{props:i,ref:a,patchFlag:r,children:l,transition:d}=t,o=e?Ur(i||{},e):i,f={__v_isVNode:!0,__v_skip:!0,type:t.type,props:o,key:o&&na(o),ref:e&&e.ref?n&&a?z(a)?a.concat(Qe(e)):[a,Qe(e)]:Qe(e):a,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==gt?r===-1?16:r|16:r,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:d,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&ye(t.ssContent),ssFallback:t.ssFallback&&ye(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return d&&s&&fs(f,d.clone(f)),f}function tn(t=" ",e=0){return yt(Sn,null,t,e)}function Tn(t,e){const n=yt(Ze,null,t);return n.staticCount=e,n}function $s(t="",e=!1){return e?(bt(),Wn(Yt,null,t)):yt(Yt,null,t)}function Pt(t){return t==null||typeof t=="boolean"?yt(Yt):z(t)?yt(gt,null,t.slice()):ea(t)?Bt(t):yt(Sn,null,String(t))}function Bt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:ye(t)}function dn(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(z(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),dn(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!Bi(e)?e._ctx=vt:i===3&&vt&&(vt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(D(e)){if(s&65){dn(t,{default:e});return}e={default:e,_ctx:vt},n=32}else e=String(e),s&64?(n=16,e=[tn(e)]):n=8;t.children=e,t.shapeFlag|=n}function Ur(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=ve([e.class,s.class]));else if(i==="style")e.style=es([e.style,s.style]);else if(un(i)){const a=e[i],r=s[i];r&&a!==r&&!(z(a)&&a.includes(r))?e[i]=a?[].concat(a,r):r:r==null&&a==null&&!pn(i)&&(e[i]=r)}else i!==""&&(e[i]=s[i])}return e}function Ot(t,e,n,s=null){Tt(t,e,7,[n,s])}const Wr=Ni();let Xr=0;function Gr(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||Wr,a={uid:Xr++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ka(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ui(s,i),emitsOptions:ji(s,i),emit:null,emitted:null,propsDefaults:J,inheritAttrs:s.inheritAttrs,ctx:J,data:J,props:J,attrs:J,slots:J,refs:J,setupState:J,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=e?e.root:a,a.emit=Er.bind(null,a),t.ce&&t.ce(a),a}let ct=null;const Jr=()=>ct||vt;let cn,Xn;{const t=vn(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),a=>{i.length>1?i.forEach(r=>r(a)):i[0](a)}};cn=e("__VUE_INSTANCE_SETTERS__",n=>ct=n),Xn=e("__VUE_SSR_SETTERS__",n=>Ne=n)}const Ve=t=>{const e=ct;return cn(t),t.scope.on(),()=>{t.scope.off(),cn(e)}},Ds=()=>{ct&&ct.scope.off(),cn(null)};function sa(t){return t.vnode.shapeFlag&4}let Ne=!1;function Yr(t,e=!1,n=!1){e&&Xn(e);const{props:s,children:i}=t.vnode,a=sa(t);Fr(t,s,a,e),zr(t,i,n||e);const r=a?Zr(t,e):void 0;return e&&Xn(!1),r}function Zr(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,vr);const{setup:s}=n;if(s){Dt();const i=t.setupContext=s.length>1?tl(t):null,a=Ve(t),r=He(s,t,0,[t.props,i]),l=si(r);if(Nt(),a(),(l||t.sp)&&!Oe(t)&&Ii(t),l){if(r.then(Ds,Ds),e)return r.then(d=>{Ns(t,d)}).catch(d=>{yn(d,t,0)});t.asyncDep=r}else Ns(t,r)}else ia(t)}function Ns(t,e,n){D(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:X(e)&&(t.setupState=Ti(e)),ia(t)}function ia(t,e,n){const s=t.type;t.render||(t.render=s.render||zt);{const i=Ve(t);Dt();try{mr(t)}finally{Nt(),i()}}}const Qr={get(t,e){return at(t,"get",""),t[e]}};function tl(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,Qr),slots:t.slots,emit:t.emit,expose:e}}function En(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Ti(qa(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Fe)return Fe[n](t)},has(e,n){return n in e||n in Fe}})):t.proxy}function el(t){return D(t)&&"__vccOpts"in t}const gs=(t,e)=>Ua(t,e,Ne),nl="3.5.39";let Gn;const js=typeof window<"u"&&window.trustedTypes;if(js)try{Gn=js.createPolicy("vue",{createHTML:t=>t})}catch{}const aa=Gn?t=>Gn.createHTML(t):t=>t,sl="http://www.w3.org/2000/svg",il="http://www.w3.org/1998/Math/MathML",Vt=typeof document<"u"?document:null,qs=Vt&&Vt.createElement("template"),al={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?Vt.createElementNS(sl,t):e==="mathml"?Vt.createElementNS(il,t):n?Vt.createElement(t,{is:n}):Vt.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>Vt.createTextNode(t),createComment:t=>Vt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Vt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,a){const r=n?n.previousSibling:e.lastChild;if(i&&(i===a||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{qs.innerHTML=aa(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const l=qs.content;if(s==="svg"||s==="mathml"){const d=l.firstChild;for(;d.firstChild;)l.appendChild(d.firstChild);l.removeChild(d)}e.insertBefore(l,n)}return[r?r.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},rl=Symbol("_vtc");function ll(t,e,n){const s=t[rl];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Hs=Symbol("_vod"),dl=Symbol("_vsh"),cl=Symbol(""),ol=/(?:^|;)\s*display\s*:/;function fl(t,e,n){const s=t.style,i=Q(n);let a=!1;if(n&&!i){if(e)if(Q(e))for(const r of e.split(";")){const l=r.slice(0,r.indexOf(":")).trim();n[l]==null&&Ee(s,l,"")}else for(const r in e)n[r]==null&&Ee(s,r,"");for(const r in n){r==="display"&&(a=!0);const l=n[r];l!=null?pl(t,r,!Q(e)&&e?e[r]:void 0,l)||Ee(s,r,l):Ee(s,r,"")}}else if(i){if(e!==n){const r=s[cl];r&&(n+=";"+r),s.cssText=n,a=ol.test(n)}}else e&&t.removeAttribute("style");Hs in t&&(t[Hs]=a?s.display:"",t[dl]&&(s.display="none"))}const Vs=/\s*!important$/;function Ee(t,e,n){if(z(n))n.forEach(s=>Ee(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const s=ul(t,e);Vs.test(n)?t.setProperty(le(s),n.replace(Vs,""),"important"):t[s]=n}}const Bs=["Webkit","Moz","ms"],zn={};function ul(t,e){const n=zn[e];if(n)return n;let s=_t(e);if(s!=="filter"&&s in t)return zn[e]=s;s=ri(s);for(let i=0;i<Bs.length;i++){const a=Bs[i]+s;if(a in t)return zn[e]=a}return e}function pl(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Q(s)&&n===s}const Ks="http://www.w3.org/1999/xlink";function Us(t,e,n,s,i,a=ma(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Ks,e.slice(6,e.length)):t.setAttributeNS(Ks,e,n):n==null||a&&!di(n)?t.removeAttribute(e):t.setAttribute(e,a?"":$t(n)?String(n):n)}function Ws(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?aa(n):n);return}const a=t.tagName;if(e==="value"&&a!=="PROGRESS"&&!a.includes("-")){const l=a==="OPTION"?t.getAttribute("value")||"":t.value,d=n==null?t.type==="checkbox"?"on":"":String(n);(l!==d||!("_value"in t))&&(t.value=d),n==null&&t.removeAttribute(e),t._value=n;return}let r=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=di(n):n==null&&l==="string"?(n="",r=!0):l==="number"&&(n=0,r=!0)}try{t[e]=n}catch{}r&&t.removeAttribute(i||e)}function ie(t,e,n,s){t.addEventListener(e,n,s)}function hl(t,e,n,s){t.removeEventListener(e,n,s)}const Xs=Symbol("_vei");function gl(t,e,n,s,i=null){const a=t[Xs]||(t[Xs]={}),r=a[e];if(s&&r)r.value=s;else{const[l,d]=ml(e);if(s){const o=a[e]=kl(s,i);ie(t,l,o,d)}else r&&(hl(t,l,r,d),a[e]=void 0)}}const bl=/(Once|Passive|Capture)$/,vl=/^on:?(?:Once|Passive|Capture)$/;function ml(t){let e,n;for(;(n=t.match(bl))&&!vl.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):le(t.slice(2)),e]}let $n=0;const yl=Promise.resolve(),wl=()=>$n||(yl.then(()=>$n=0),$n=Date.now());function kl(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(z(i)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const r=i.slice(),l=[s];for(let d=0;d<r.length&&!s._stopped;d++){const o=r[d];o&&Tt(o,e,5,l)}}else Tt(i,e,5,[s])};return n.value=t,n.attached=wl(),n}const Gs=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,_l=(t,e,n,s,i,a)=>{const r=i==="svg";e==="class"?ll(t,s,r):e==="style"?fl(t,n,s):un(e)?pn(e)||gl(t,e,n,s,a):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):xl(t,e,s,r))?(Ws(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Us(t,e,s,r,a,e!=="value")):t._isVueCE&&(Sl(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Q(s)))?Ws(t,_t(e),s,a,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Us(t,e,s,r))};function xl(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Gs(e)&&D(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Gs(e)&&Q(n)?!1:e in t}function Sl(t,e){const n=t._def.props;if(!n)return!1;const s=_t(e);return Array.isArray(n)?n.some(i=>_t(i)===s):Object.keys(n).some(i=>_t(i)===s)}const on=t=>{const e=t.props["onUpdate:modelValue"]||!1;return z(e)?n=>Ge(e,n):e};function Tl(t){t.target.composing=!0}function Js(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const be=Symbol("_assign");function Ys(t,e,n){return e&&(t=t.trim()),n&&(t=bn(t)),t}const Ht={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t[be]=on(i);const a=s||i.props&&i.props.type==="number";ie(t,e?"change":"input",r=>{r.target.composing||t[be](Ys(t.value,n,a))}),(n||a)&&ie(t,"change",()=>{t.value=Ys(t.value,n,a)}),e||(ie(t,"compositionstart",Tl),ie(t,"compositionend",Js),ie(t,"change",Js))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:a}},r){if(t[be]=on(r),t.composing)return;const l=(a||t.type==="number")&&!/^0\d/.test(t.value)?bn(t.value):t.value,d=e??"";if(l===d)return;const o=t.getRootNode();(o instanceof Document||o instanceof ShadowRoot)&&o.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===d)||(t.value=d)}},Zs={deep:!0,created(t,{value:e,modifiers:{number:n}},s){const i=hn(e);ie(t,"change",()=>{const a=Array.prototype.filter.call(t.options,r=>r.selected).map(r=>n?bn(fn(r)):fn(r));t[be](t.multiple?i?new Set(a):a:a[0]),t._assigning=!0,cs(()=>{t._assigning=!1})}),t[be]=on(s)},mounted(t,{value:e}){Qs(t,e)},beforeUpdate(t,e,n){t[be]=on(n)},updated(t,{value:e}){t._assigning||Qs(t,e)}};function Qs(t,e){const n=t.multiple,s=z(e);if(!(n&&!s&&!hn(e))){for(let i=0,a=t.options.length;i<a;i++){const r=t.options[i],l=fn(r);if(n)if(s){const d=typeof l;d==="string"||d==="number"?r.selected=e.some(o=>String(o)===String(l)):r.selected=wa(e,l)>-1}else r.selected=e.has(l);else if(qe(fn(r),e)){t.selectedIndex!==i&&(t.selectedIndex=i);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function fn(t){return"_value"in t?t._value:t.value}const El=["ctrl","shift","alt","meta"],Cl={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>El.some(n=>t[`${n}Key`]&&!e.includes(n))},Al=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),s=e.join(".");return n[s]||(n[s]=((i,...a)=>{for(let r=0;r<e.length;r++){const l=Cl[e[r]];if(l&&l(i,e))return}return t(i,...a)}))},Ll=it({patchProp:_l},al);let ti;function Ml(){return ti||(ti=Dr(Ll))}const Ol=((...t)=>{const e=Ml().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=Il(s);if(!i)return;const a=e._component;!D(a)&&!a.render&&!a.template&&(a.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const r=n(i,!1,Fl(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),r},e});function Fl(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Il(t){return Q(t)?document.querySelector(t):t}const Pl={class:"section contact",id:"contact"},Rl={class:"wrap contact-grid"},zl=["action"],$l=["hidden"],Dl={"data-form-selection-title":""},Nl={"data-form-selection-text":""},jl={class:"fld"},ql={class:"fld"},Hl={class:"fld"},Vl=["value"],Bl={class:"form-row"},Kl={class:"fld"},Ul={class:"fld"},Wl={class:"form-row"},Xl={class:"fld"},Gl={class:"fld"},Jl={class:"fld"},Yl=["disabled"],Zl={key:1,class:"form-fallback"},Ql=["value"],ei="https://t.me/vkspb",td="POST",ed=wn({__name:"ContactSection",props:{config:{}},setup(t){const e=t,n=ht(["Лонгсливы","Футболки","Бафы","Комплект формы","Подбор ткани / материала","Принт / логотипы на изделие","Размеры / посадка","Готовые идеи / принты и мерч","Готовые принты, медали или мерч","Другое / пока не знаю"]),s=ze({brief:"",page:"",source:"Trekki Store",name:"",contact:"",product:"",quantity:"",date:"",city:"",design:"Логотип / макет есть",msg:""}),i=ze({visible:!1,title:"",text:""}),a=ht(e.config.cta||"Отправить заявку"),r=ht(""),l=ht("success"),d=ht(!1),o=ht(""),f=ht(!1),p=gs(()=>(e.config.endpoint||window.TREKKI_FORM_ENDPOINT||"").trim()),k=["Выбранная ткань: ","Выбор из конструктора: ","Сценарий заказа: ","Выбранный способ нанесения: "],C=j=>{n.value.includes(j)||n.value.push(j)},E=j=>{const S=(j||"").trim();S&&(C(S),s.product=S)},m=()=>{s.msg=s.msg.split(`
`).filter(j=>!k.some(S=>j.startsWith(S))).join(`
`)},O=(j,S)=>{const N=(S||"").trim();if(!N)return;const Z=j?`${j}: `:"",H=`${Z}${N}`,U=s.msg.split(`
`).filter(Et=>Et.trim()&&(!Z||!Et.startsWith(Z)));U.unshift(H),s.msg=U.join(`
`)},$=j=>{const S=(j||"").trim();S&&(a.value=S)},x=(j,S,N={})=>{const Z=(j||"Выбор").trim(),H=(S||"").trim();i.visible=!0,i.title=Z||"Выбор добавлен",i.text=H,N.product&&E(N.product),N.submitLabel&&$(N.submitLabel),s.brief=H,H&&(m(),O(Z,H))},I=()=>{i.visible=!1,i.title="",i.text="",s.brief="",m()},L=(j,S)=>{r.value=j,l.value=S},K=()=>{const j=["Здравствуйте! Заявка с сайта Trekki Store.",`Имя: ${s.name.trim()}`,`Контакт: ${s.contact.trim()}`,`Что нужно: ${s.product||"не указано"}`,`Тираж: ${s.quantity.trim()||"не указан"}`,`К какой дате: ${s.date.trim()||"не указано"}`,`Город доставки: ${s.city.trim()||"не указан"}`,`Логотип / макет: ${s.design||"не указано"}`],S=s.brief.trim(),N=s.msg.trim();return S&&!N.includes(S)&&j.push(`Контекст заявки: ${S}`),j.push(`Комментарий: ${N||"нет"}`),j.join(`
`)},et=j=>({source:s.source,page:s.page||window.location.href,name:s.name.trim(),contact:s.contact.trim(),product:s.product,quantity:s.quantity.trim(),date:s.date.trim(),city:s.city.trim(),design:s.design,brief:s.brief.trim(),comment:s.msg.trim(),text:j}),pt=async j=>{const S=await fetch(p.value,{method:td,headers:{"Content-Type":"application/json"},body:JSON.stringify(et(j)),mode:"cors",credentials:"omit"});if(!S.ok)throw new Error(`form endpoint responded with ${S.status}`)},wt=async j=>{if(!navigator.clipboard||!window.isSecureContext)throw new Error("clipboard unavailable");await navigator.clipboard.writeText(j)},de=()=>{try{return window.open(ei,"_blank","noopener")}catch{return null}},jt=async()=>{try{await wt(o.value),L("Текст заявки скопирован ещё раз. Откройте Telegram и вставьте его в чат @vkspb.","success")}catch{L("Не получилось скопировать автоматически. Выделите текст заявки ниже и скопируйте вручную.","error")}},Zt=async()=>{const j=K();if(o.value=j,f.value=!0,d.value=!p.value,L(p.value?"Отправляем заявку...":"Копируем заявку и открываем Telegram...","success"),p.value){try{await pt(j),d.value=!1,L("Заявка отправлена. Мы получили все поля формы и скоро свяжемся с вами.","success"),s.name="",s.contact="",s.quantity="",s.date="",s.city="",s.design="Логотип / макет есть",s.msg="",s.brief=""}catch{d.value=!0,L("Не получилось отправить заявку автоматически. Скопируйте текст ниже или отправьте его в Telegram @vkspb.","error")}finally{f.value=!1}return}const S=de();try{await wt(j),L(S?"Заявка скопирована. Telegram открыт в новой вкладке — вставьте текст и отправьте его @vkspb.":"Заявка скопирована. Нажмите «Открыть Telegram», вставьте текст и отправьте его @vkspb.","success")}catch{L(S?"Telegram открыт, но скопировать текст автоматически не получилось. Скопируйте заявку ниже вручную.":"Не получилось открыть Telegram и скопировать текст автоматически. Скопируйте заявку ниже и откройте Telegram вручную.","error")}finally{f.value=!1}},Qt={setProduct:E,setCommentContext:O,setSubmitLabel:$,setSelectionContext:x,clearSelectionContext:I};return _n(()=>{s.page=window.location.href,E(e.config.product),O(e.config.contextLabel||"Контекст страницы",e.config.comment),$(e.config.cta),window.TrekkiForm=Qt}),us(()=>{window.TrekkiForm===Qt&&delete window.TrekkiForm}),(j,S)=>(bt(),Wt("section",Pl,[w("div",Rl,[S[25]||(S[25]=Tn('<div><span class="eyebrow on-dark">Связаться</span><h2 class="section-title display">Посчитаем<br>ваш заказ</h2><p class="lead">Напишите или позвоните — поможем выбрать ткань, способ для принта, размерную сетку и реалистичный формат тиража.</p><div class="contact-methods"><a href="https://t.me/vkspb" target="_blank" rel="noopener" class="cm"><span class="cm-ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 3.5 2.8 10.7c-1 .4-1 1.8.1 2.1l4.7 1.4 1.8 5.6c.3 1 1.6 1.2 2.2.4l2.7-3.4 4.9 3.6c.8.6 1.9.1 2.1-.9l2.7-14.7c.2-1-.8-1.7-1.7-1.3Z"></path><path d="m7.7 14.1 8.8-5.4-6.8 7.2"></path></svg></span><span><small>Telegram — быстрее всего</small><b>@vkspb</b></span></a><a href="tel:+79219526410" class="cm"><span class="cm-ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"></path></svg></span><span><small>Телефон</small><b>+7 921 952 64 10</b></span></a><a href="mailto:mail@vkspb.info" class="cm"><span class="cm-ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m2 7 10 6 10-6"></path></svg></span><span><small>Почта</small><b>mail@vkspb.info</b></span></a></div><div class="contact-tag">Доставка по России и СНГ · СДЭК по договорённости · Тираж от 5 штук</div></div>',1)),w("form",{id:"orderForm",method:"post",action:p.value||void 0,onSubmit:Al(Zt,["prevent"])},[kt(w("input",{type:"hidden",id:"f-brief-summary",name:"brief","onUpdate:modelValue":S[0]||(S[0]=N=>s.brief=N)},null,512),[[Ht,s.brief]]),kt(w("input",{type:"hidden",id:"f-page",name:"page","onUpdate:modelValue":S[1]||(S[1]=N=>s.page=N)},null,512),[[Ht,s.page]]),kt(w("input",{type:"hidden",id:"f-source",name:"source","onUpdate:modelValue":S[2]||(S[2]=N=>s.source=N)},null,512),[[Ht,s.source]]),w("div",{class:"form-selection","data-form-selection":"",hidden:!i.visible},[S[11]||(S[11]=w("span",{class:"form-selection-kicker"},"Добавлено в заявку",-1)),w("strong",Dl,oe(i.title),1),w("p",Nl,oe(i.text),1),w("button",{type:"button",class:"form-selection-clear","data-form-selection-clear":"",onClick:I},"Очистить выбор")],8,$l),w("div",jl,[S[12]||(S[12]=w("label",{for:"f-name"},"Как к вам обращаться",-1)),kt(w("input",{id:"f-name","onUpdate:modelValue":S[3]||(S[3]=N=>s.name=N),name:"name",type:"text",placeholder:"Имя",autocomplete:"name",required:""},null,512),[[Ht,s.name]])]),w("div",ql,[S[13]||(S[13]=w("label",{for:"f-contact"},"Телефон или email",-1)),kt(w("input",{id:"f-contact","onUpdate:modelValue":S[4]||(S[4]=N=>s.contact=N),name:"contact",type:"text",placeholder:"+7 ... или mail@...",autocomplete:"email",required:""},null,512),[[Ht,s.contact]])]),w("div",Hl,[S[15]||(S[15]=w("label",{for:"f-product"},"Что нужно",-1)),kt(w("select",{id:"f-product","onUpdate:modelValue":S[5]||(S[5]=N=>s.product=N),name:"product",required:""},[S[14]||(S[14]=w("option",{value:""},"Выберите вариант",-1)),(bt(!0),Wt(gt,null,br(n.value,N=>(bt(),Wt("option",{key:N,value:N},oe(N),9,Vl))),128))],512),[[Zs,s.product]])]),w("div",Bl,[w("div",Kl,[S[16]||(S[16]=w("label",{for:"f-quantity"},"Тираж",-1)),kt(w("input",{id:"f-quantity","onUpdate:modelValue":S[6]||(S[6]=N=>s.quantity=N),name:"quantity",type:"text",placeholder:"Например: 15 или 20-30"},null,512),[[Ht,s.quantity]])]),w("div",Ul,[S[17]||(S[17]=w("label",{for:"f-date"},"К какой дате",-1)),kt(w("input",{id:"f-date","onUpdate:modelValue":S[7]||(S[7]=N=>s.date=N),name:"date",type:"text",placeholder:"Например: к 15 мая"},null,512),[[Ht,s.date]])])]),w("div",Wl,[w("div",Xl,[S[18]||(S[18]=w("label",{for:"f-city"},"Город доставки",-1)),kt(w("input",{id:"f-city","onUpdate:modelValue":S[8]||(S[8]=N=>s.city=N),name:"city",type:"text",placeholder:"Санкт-Петербург",autocomplete:"address-level2"},null,512),[[Ht,s.city]])]),w("div",Gl,[S[20]||(S[20]=w("label",{for:"f-design"},"Логотип или макет",-1)),kt(w("select",{id:"f-design","onUpdate:modelValue":S[9]||(S[9]=N=>s.design=N),name:"design"},[...S[19]||(S[19]=[w("option",null,"Логотип / макет есть",-1),w("option",null,"Есть идея, макета нет",-1),w("option",null,"Нужна помощь с макетом",-1),w("option",null,"Пока не знаю",-1)])],512),[[Zs,s.design]])])]),w("div",Jl,[S[21]||(S[21]=w("label",{for:"f-msg"},"Комментарий",-1)),kt(w("textarea",{id:"f-msg","onUpdate:modelValue":S[10]||(S[10]=N=>s.msg=N),name:"msg",placeholder:"Например: для бегового клуба, нужна лёгкая ткань, хочется принт с маршрутом и логотипом команды"},null,512),[[Ht,s.msg]])]),w("button",{type:"submit",class:"btn btn-light","data-form-submit":"",disabled:f.value},[tn(oe(f.value?p.value?"Отправляем заявку...":"Копируем заявку...":a.value)+" ",1),S[22]||(S[22]=w("span",{class:"arr","aria-hidden":"true"},"→",-1))],8,Yl),S[24]||(S[24]=w("p",{class:"hint"},[tn("Кнопка отправит заявку. Если автоматическая отправка недоступна, покажем готовый текст для Telegram @vkspb, чтобы заявка не потерялась. Можно и позвонить: "),w("a",{class:"text-link",href:"tel:+79219526410"},"+7 921 952 64 10"),tn(".")],-1)),r.value?(bt(),Wt("p",{key:0,class:ve(["form-status",{"is-success":l.value==="success","is-error":l.value==="error"}]),role:"status","aria-live":"polite"},oe(r.value),3)):$s("",!0),d.value?(bt(),Wt("div",Zl,[S[23]||(S[23]=w("p",null,"Если текст не появился в Telegram автоматически, скопируйте заявку ещё раз и вставьте её в чат.",-1)),w("textarea",{readonly:"",rows:"7","aria-label":"Текст заявки для отправки в Telegram",value:o.value},null,8,Ql),w("div",{class:"fallback-actions"},[w("button",{type:"button",class:"copy-again",onClick:jt},"Скопировать ещё раз"),w("a",{class:"telegram-link",href:ei,target:"_blank",rel:"noopener"},"Открыть Telegram")])])):$s("",!0)],40,zl)])]))}}),Jn=t=>`/Trekki-store-old/${t.replace(/^\/+/,"")}`,nd={class:"wrap nav"},sd={href:"#top",class:"brand"},id={class:"mark","aria-hidden":"true"},ad=["src"],rd=["src"],ld=["aria-label","aria-expanded"],dd=["hidden","inert"],cd=wn({__name:"HomeHeader",setup(t){const e=ht(!1),n=ht(!1),s=ht(null),i=ht(null),a=(d,o=!1)=>{e.value=d,document.body.style.overflow=d?"hidden":"",d&&requestAnimationFrame(()=>s.value?.focus()),!d&&o&&requestAnimationFrame(()=>i.value?.focus())},r=()=>{n.value=window.scrollY>40},l=d=>{d.key==="Escape"&&e.value&&a(!1,!0)};return _n(()=>{r(),window.addEventListener("scroll",r,{passive:!0}),document.addEventListener("keydown",l)}),us(()=>{window.removeEventListener("scroll",r),document.removeEventListener("keydown",l),document.body.style.overflow=""}),Ye(e,d=>{d||(document.body.style.overflow="")}),(d,o)=>(bt(),Wt(gt,null,[w("header",{id:"header",class:ve({scrolled:n.value})},[w("div",nd,[w("a",sd,[w("span",id,[w("img",{class:"logo-light",src:en(Jn)("assets/icons/trekki-emblem-light-96.webp"),alt:"",width:"96",height:"96",decoding:"async"},null,8,ad),w("img",{class:"logo-dark",src:en(Jn)("assets/icons/trekki-emblem-dark-96.webp"),alt:"",width:"96",height:"96",decoding:"async"},null,8,rd)]),o[7]||(o[7]=w("span",{class:"wordmark"},[w("strong",null,"TREKKI"),w("span",null,"store")],-1))]),o[9]||(o[9]=Tn('<nav class="nav-links" aria-label="Основная навигация"><a href="longsleeves.html">Лонгсливы</a><a href="tshirts.html">Футболки</a><a href="buffs.html">Бафы</a><a href="fabrics.html">Ткани</a><a href="printing.html">Принты</a><a href="#smart-brief">Конструктор</a></nav><div class="nav-cta"><a href="#contact" class="btn btn-primary">Получить расчёт и сроки</a></div>',2)),w("button",{ref_key:"burger",ref:i,class:"burger",type:"button","aria-label":e.value?"Закрыть меню":"Открыть меню","aria-expanded":e.value?"true":"false",onClick:o[0]||(o[0]=f=>a(!e.value,!0))},[...o[8]||(o[8]=[w("span",null,null,-1),w("span",null,null,-1),w("span",null,null,-1)])],8,ld)])],2),w("div",{id:"mobileMenu",class:ve(["mobile-menu",{open:e.value}]),hidden:!e.value,inert:!e.value},[w("a",{ref_key:"firstMenuLink",ref:s,href:"longsleeves.html",onClick:o[1]||(o[1]=f=>a(!1))},"Лонгсливы",512),w("a",{href:"tshirts.html",onClick:o[2]||(o[2]=f=>a(!1))},"Футболки"),w("a",{href:"buffs.html",onClick:o[3]||(o[3]=f=>a(!1))},"Бафы"),w("a",{href:"fabrics.html",onClick:o[4]||(o[4]=f=>a(!1))},"Ткани"),w("a",{href:"printing.html",onClick:o[5]||(o[5]=f=>a(!1))},"Принты"),w("a",{href:"#smart-brief",onClick:o[6]||(o[6]=f=>a(!1))},"Конструктор"),o[10]||(o[10]=w("div",{class:"mm-foot"},[w("a",{href:"https://t.me/vkspb",target:"_blank",rel:"noopener"},"Telegram @vkspb"),w("br"),w("a",{href:"tel:+79219526410"},"+7 921 952 64 10"),w("br"),w("a",{href:"mailto:mail@vkspb.info"},"mail@vkspb.info")],-1))],10,dd)],64))}}),od={class:"page-header"},fd={class:"wrap nav"},ud={class:"brand",href:"index.html"},pd={class:"mark","aria-hidden":"true"},hd=["src"],gd=wn({__name:"PageHeader",setup(t){return(e,n)=>(bt(),Wt("header",od,[w("div",fd,[w("a",ud,[w("span",pd,[w("img",{src:en(Jn)("assets/icons/trekki-emblem-dark-96.webp"),alt:"",width:"96",height:"96",decoding:"async"},null,8,hd)]),n[0]||(n[0]=w("span",{class:"wordmark"},[w("strong",null,"TREKKI"),w("span",null,"store")],-1))]),n[1]||(n[1]=Tn('<nav class="top-links" aria-label="Навигация"><a href="longsleeves.html">Лонгсливы</a><a href="tshirts.html">Футболки</a><a href="buffs.html">Бафы</a><a href="fabrics.html">Ткани</a><a href="printing.html">Принты</a><a href="#contact">Контакты</a><a class="nav-cta" href="#contact">Расчёт и сроки</a></nav>',1))])]))}}),bd=(t,e)=>{const n=t.__vccOpts||t;for(const[s,i]of e)n[s]=i;return n},vd={};function md(t,e){return bt(),Wt("footer",null,[...e[0]||(e[0]=[Tn('<div class="wrap"><div class="foot-top"><div class="foot-brand"><div class="wordmark"><strong>TREKKI</strong><span>store</span></div><p>Кастомная спортивная форма и мерч под ваш бренд. Рождено в горах, протестировано на высоте.</p></div><div class="foot-nav"><div class="foot-col"><p class="foot-heading">Разделы</p><a href="longsleeves.html">Лонгсливы</a><a href="tshirts.html">Футболки</a><a href="buffs.html">Бафы</a><a href="fabrics.html">Ткани</a><a href="printing.html">Принты</a><a href="sizes.html">Размеры</a><a href="future-items.html">Готовые идеи</a><a href="index.html#smart-brief">Конструктор</a><a href="index.html#process">Как заказать</a></div><div class="foot-col"><p class="foot-heading">Контакты</p><a href="https://t.me/vkspb" target="_blank" rel="noopener">Telegram @vkspb</a><a href="tel:+79219526410">+7 921 952 64 10</a><a href="mailto:mail@vkspb.info">mail@vkspb.info</a><span>Логотипы и макеты можно прислать в Telegram</span><span>Доставка по России и СНГ</span><span>Тираж от 5 штук</span></div></div></div><div class="foot-bot"><span>© 2026 Trekki Store. «Trekki» — зарегистрированный товарный знак.</span><span>Спортивная форма · мерч · аксессуары</span></div></div>',1)])])}const yd=bd(vd,[["render",md]]),wd=`<section class="hero product-hero">
    <div class="wrap product-hero-grid">
      <div>
        <span class="eyebrow">Аксессуар к форме</span>
        <h1>Бафы для команды</h1>
        <p class="lead">Сшивной баф для шеи, лица и головы с аккуратной обработкой края. Защищает от ветра, солнца и холода, а ещё легко связывает футболку или лонгслив в единую историю команды.</p>
        <div class="hero-actions">
          <a class="btn" href="#contact">Посчитать бафы к событию</a>
          <a class="btn btn-outline" href="sizes.html#buffs">Посмотреть формат бафа</a>
        </div>
        <div class="hero-proof" aria-label="Ключевые преимущества">
          <span>сшивной формат</span>
          <span>сублимация</span>
          <span>комплект к форме</span>
        </div>
      </div>
      <figure class="hero-product-shot">
        <img src="assets/merch/hero-buff-transparent.webp" alt="Оранжевый кастомный баф Trekki с принтом Annapurna Nepal" width="1400" height="1400" decoding="async" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Маленькая вещь, которая работает весь маршрут</h2>
        <p>Баф удобно брать в поход, на старт, тренировку или командный выезд. Принт можно сделать ярким, маршрутным, клубным или совсем спокойным.</p>
      </div>
      <div class="product-showcase product-showcase--compact product-showcase--carousel" data-product-gallery aria-label="Примеры бафов Trekki">
        <figure class="product-photo">
          <img src="assets/merch/thumbs/hero-buff-560.webp" alt="Оранжевый баф Trekki с принтом Annapurna Nepal" width="560" height="560" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/thumbs/buff-blue-baikal-560.webp" alt="Синий баф Trekki Baikal" width="560" height="560" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/thumbs/buff-northern-lights-560.webp" alt="Баф Trekki с принтом Northern Lights" width="560" height="560" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/hero-buff-transparent.webp" alt="Оранжевый баф Trekki с горным принтом Annapurna" width="1400" height="1400" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/buff-blue-baikal-transparent.webp" alt="Синий баф Trekki с принтом Baikal" width="1400" height="1400" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/buff-northern-lights-transparent.webp" alt="Баф Trekki с принтом Northern Lights в развёрнутом виде" width="1280" height="1280" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo product-photo--scene">
          <img src="assets/trips/trip-two-girls-mountain.webp" alt="Бафы Trekki в поездке на фоне гор" width="2000" height="1333" decoding="async" loading="lazy">
        </figure>
      </div>
      <nav class="showcase-actions" aria-label="Полезные разделы для заказа бафов">
        <span class="showcase-actions__label">Перед расчётом:</span>
        <a href="sizes.html#buffs"><span>Размеры</span><small>формат бафа</small></a>
        <a href="fabrics.html#selector"><span>Ткани</span><small>подобрать материал</small></a>
        <a href="printing.html"><span>Принты</span><small>способы нанесения</small></a>
        <a href="future-items.html?filter=buffs#ideas"><span>Идеи</span><small>готовые варианты</small></a>
      </nav>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Когда выбирать баф</h2>
        <p>Баф хорош как самостоятельный мерч и как дополнение к форме: компактный, заметный, сшивной и полезный в реальной носке.</p>
      </div>
      <div class="grid">
        <article class="card">
          <span class="kicker">Походы</span>
          <h3>Защита в дороге</h3>
          <p>Шея, лицо, голова, ветер, солнце и прохладное утро: баф постоянно оказывается под рукой.</p>
        </article>
        <article class="card">
          <span class="kicker">Старты</span>
          <h3>Быстрый мерч</h3>
          <p>Подходит для забегов, клубных тренировок и событий, где нужна заметная вещь без сложной размерной сетки.</p>
        </article>
        <article class="card">
          <span class="kicker">В одном стиле</span>
          <h3>В пару к форме</h3>
          <p>Баф можно сделать в том же стиле, что футболку или лонгслив: маршрут, гора, цвета команды и логотип.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      <div class="section-head">
        <h2>Что согласуем перед расчётом</h2>
        <p>У бафа меньше размерных вопросов, но важно заранее понять ткань, сезон, принт и как он будет сочетаться с остальной формой.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Вопрос</th>
              <th>Зачем нужен</th>
              <th>Что прислать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Тираж</td>
              <td>Определяет расчёт, сроки и вариант изготовления.</td>
              <td>Количество бафов или примерную вилку по участникам.</td>
            </tr>
            <tr>
              <td>Сезон и носка</td>
              <td>Для жары, ветра и холода могут отличаться плотность и ощущение ткани.</td>
              <td>Опишите, где будут носить: горы, бег, старт, корпоратив или подарок участникам.</td>
            </tr>
            <tr>
              <td>Дизайн</td>
              <td>Для бафа особенно важен повторяющийся рисунок и читаемость элементов.</td>
              <td>Логотип, цвета, название маршрута, референсы или идею принта.</td>
            </tr>
            <tr>
              <td>В одном стиле</td>
              <td>Если баф идёт вместе с футболкой или лонгсливом, лучше сразу связать дизайн.</td>
              <td>Напишите, нужен ли баф отдельно или как часть формы команды.</td>
            </tr>
            <tr>
              <td>Формат</td>
              <td>У бафа меньше размерных вопросов, но взрослый, детский и комплектный формат лучше выбрать заранее.</td>
              <td>Можно свериться с <a class="text-link" href="sizes.html#buffs">форматами бафов</a> и написать, какой вариант нужен.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
`,kd=`<section class="hero product-hero">
    <div class="wrap product-hero-grid product-hero-grid--solo">
      <div>
        <span class="eyebrow">Ткани без гадания</span>
        <h1>Выберите ткань под задачу</h1>
        <p class="lead">Страница помогает быстро понять, что брать для трекинга, бега, активной формы, хлопкового мерча или тёплых бафов. Сначала — короткий маршрут выбора, ниже — карточки тканей, а подробности раскрываются прямо в каталоге.</p>
        <div class="hero-actions">
          <a class="btn" href="#selector">Подобрать ткань по сценарию</a>
          <a class="btn btn-outline" href="#short">Смотреть все ткани</a>
        </div>
        <div class="hero-proof" aria-label="Что есть на странице">
          <span>описания в каталоге</span>
          <span>фильтр по задаче</span>
          <span>состав и плотность</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section selector" id="selector">
    <div class="wrap">
      <div class="section-head split-head">
        <div>
          <span class="kicker">Быстрые сценарии</span>
          <h2>Выберите ситуацию, а не название ткани</h2>
        </div>
        <p>Если нет времени читать все описания, начните с готового сценария: жара, трекинг, хлопковый мерч или бафы. Карточка сразу покажет ткани, с которых стоит начать.</p>
      </div>

      <div class="scenario-grid">
        <article class="scenario-card">
          <span class="scenario-num">01</span>
          <h3>Для жары</h3>
          <p>Когда нужна лёгкая ткань, вентиляция и быстрое высыхание после нагрузки.</p>
          <div class="scenario-picks">
            <a href="#fabric-coolmax">Coolmax</a>
            <a href="#fabric-elbrus">Эльбрус</a>
            <a href="#fabric-false-mesh">Ложная сетка</a>
          </div>
          <a class="scenario-link" href="#short" data-filter-link="heat">Показать подборку</a>
        </article>

        <article class="scenario-card">
          <span class="scenario-num">02</span>
          <h3>Для трекинга и старта</h3>
          <p>Для забега, клубного выезда или маршрута, где форма должна работать и быть заметной на фото.</p>
          <div class="scenario-picks">
            <a href="#fabric-coolmax">Coolmax</a>
            <a href="#fabric-nika">Ника</a>
            <a href="#fabric-prima">Прима</a>
          </div>
          <a class="scenario-link" href="#short" data-filter-link="sport">Показать подборку</a>
        </article>

        <article class="scenario-card">
          <span class="scenario-num">03</span>
          <h3>Для хлопкового мерча</h3>
          <p>Когда вещь должны носить после события: мягкость, натуральная основа и чистый логотип важнее спортивной агрессии.</p>
          <div class="scenario-picks">
            <a href="#fabric-interlock">Интерлок</a>
            <a href="#fabric-kulirka">Кулирка</a>
          </div>
          <a class="scenario-link" href="#short" data-filter-link="cotton">Показать подборку</a>
        </article>

        <article class="scenario-card">
          <span class="scenario-num">04</span>
          <h3>Для бафов</h3>
          <p>Когда нужен аксессуар к форме: тонкий на старт или тёплый на прохладный маршрут.</p>
          <div class="scenario-picks">
            <a href="#fabric-fleece">Флис</a>
            <a href="#fabric-nika">Ника</a>
            <a href="#fabric-prima">Прима</a>
          </div>
          <a class="scenario-link" href="#short" data-filter-link="warm">Показать подборку</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section decision-section">
    <div class="wrap">
      <div class="decision-grid">
        <div>
          <span class="kicker">Быстрая матрица</span>
          <h2>Что выбрать в первую очередь</h2>
          <p>Это не заменяет финальный подбор под модель и тираж, но помогает быстро сузить выбор перед заявкой.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Задача</th>
                <th>Сначала смотреть</th>
                <th>Почему</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Задача">Трекинг и горы</td>
                <td data-label="Сначала смотреть">Coolmax, Эльбрус, Ника</td>
                <td data-label="Почему">Нужны лёгкость, влагоотведение, эластичность и комфорт под рюкзаком.</td>
              </tr>
              <tr>
                <td data-label="Задача">Жара и высокий пульс</td>
                <td data-label="Сначала смотреть">Coolmax, Эльбрус, Ложная сетка</td>
                <td data-label="Почему">Влага уходит быстрее, ткань легче переносит интенсивную нагрузку.</td>
              </tr>
              <tr>
                <td data-label="Задача">Старт или командное событие</td>
                <td data-label="Сначала смотреть">Coolmax, Ника, Прима</td>
                <td data-label="Почему">Легко собрать заметную форму для фото, события и регулярной носки.</td>
              </tr>
              <tr>
                <td data-label="Задача">Хлопковый мерч после поездки</td>
                <td data-label="Сначала смотреть">Интерлок, кулирка</td>
                <td data-label="Почему">Комфортнее к телу, проще носить часто, хорошо подходят под логотипы и небольшой принт.</td>
              </tr>
              <tr>
                <td data-label="Задача">Бафы</td>
                <td data-label="Сначала смотреть">Флис, Ника, Прима</td>
                <td data-label="Почему">Можно собрать тонкий аксессуар к форме или тёплый вариант для прохлады.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="short">
    <div class="wrap">
      <div class="section-head split-head">
        <div>
          <span class="kicker">Каталог тканей</span>
          <h2>Все варианты в коротких карточках</h2>
        </div>
        <p>Фильтр убирает лишнее, карточки остаются ровной сеткой, а состав, плотность, печать и назначение открываются в широкой плашке под выбранной строкой.</p>
      </div>
      <div class="chips" id="fabFilter" aria-label="Фильтр тканей">
        <button class="chip active" data-f="all" type="button" aria-pressed="true">Все</button>
        <button class="chip" data-f="sport" type="button" aria-pressed="false">Спортивные</button>
        <button class="chip" data-f="mesh" type="button" aria-pressed="false">Сетки</button>
        <button class="chip" data-f="stretch" type="button" aria-pressed="false">Тянущиеся</button>
        <button class="chip" data-f="cotton" type="button" aria-pressed="false">Хлопок / мерч</button>
        <button class="chip" data-f="warm" type="button" aria-pressed="false">Бафы</button>
      </div>

      <div class="fabric-grid" id="fabGrid">
        <a class="fabric" data-cat="sport trekking merch sublimation" href="#fabric-nika">
          <figure><img src="assets/fabrics/nika-premium.webp" alt="Белая ткань Ника премиум" width="800" height="600" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Трекинг · мерч</span>
            <h3>Ника премиум</h3>
            <p class="benefit">Мягкая база для трекинга, футболок и мерча, когда нужен яркий принт и комфортная носка.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>трекинга, футболок и промо</strong></div>
            <div class="fabric-tags"><span>135–140 г/м²</span><span>сублимация</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport heat mesh stretch sublimation" href="#fabric-false-mesh">
          <figure><img src="assets/fabrics/lozhnaya-setka.webp" alt="Фактура ткани ложная сетка" width="800" height="600" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Активная форма</span>
            <h3>Ложная сетка</h3>
            <p class="benefit">Ячеистая ткань для активной формы: быстро отдаёт влагу и хорошо пропускает воздух.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>активных тренировок и командных игр</strong></div>
            <div class="fabric-tags"><span>вентиляция</span><span>сублимация</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport merch sublimation" href="#fabric-prima">
          <figure><img src="assets/fabrics/prima-microfiber.webp" alt="Белая ткань Прима микрофибра" width="376" height="376" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Мягкая база</span>
            <h3>Прима микрофибра</h3>
            <p class="benefit">Гладкая, мягкая и износостойкая ткань из тонких микроволокон для чистой печати.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>фанатского мерча, промо и футболок</strong></div>
            <div class="fabric-tags"><span>135–140 г/м²</span><span>мягкость</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport trekking heat stretch sublimation" href="#fabric-coolmax">
          <figure><img src="assets/fabrics/coolmax.webp" alt="Белая ткань Coolmax" width="279" height="279" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Бег · жара</span>
            <h3>Coolmax</h3>
            <p class="benefit">Если форма должна быстро выводить влагу наружу, хорошо тянуться и оставаться комфортной в жару.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>трекинга, бега, трейла и жаркой погоды</strong></div>
            <div class="fabric-tags"><span>160 г/м²</span><span>лайкра</span><span>тянется</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport stretch" href="#fabric-biflex">
          <figure><img src="assets/fabrics/biflex.webp" alt="Эластичная белая ткань Бифлекс" width="361" height="361" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Свобода движения</span>
            <h3>Бифлекс</h3>
            <p class="benefit">Эластичное полотно для посадки по телу, танцев, фитнеса и активного движения.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>фитнеса, танцев и облегающих элементов</strong></div>
            <div class="fabric-tags"><span>очень тянется</span><span>держит форму</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport heat mesh stretch" href="#fabric-elbrus">
          <figure><img src="assets/fabrics/elbrus.jpg" alt="Ткань Эльбрус" width="720" height="1280" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Лёгкая сетка</span>
            <h3>Эльбрус</h3>
            <p class="benefit">Лёгкая и дышащая ткань со сквозными ячейками, быстро сохнет и хорошо тянется.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>бега, тренировок и вентиляции</strong></div>
            <div class="fabric-tags"><span>140 г/м²</span><span>сквозная сетка</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport mesh stretch" href="#fabric-jersey-mesh">
          <figure><img src="assets/fabrics/jersey-setka.webp" alt="Фактура ткани джерси сетка" width="720" height="612" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Сетка плотнее</span>
            <h3>Джерси сетка</h3>
            <p class="benefit">Похожа на Эльбрус по назначению, но отличается плотностью и размером ячейки.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>активной формы с более плотной фактурой</strong></div>
            <div class="fabric-tags"><span>140–150 г/м²</span><span>эластичность</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="cotton merch stretch" href="#fabric-interlock">
          <figure><img src="assets/fabrics/interlock-supreme.jpg" alt="Ткань Интерлок суприм" width="720" height="1280" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Хлопок · мерч</span>
            <h3>Интерлок суприм</h3>
            <p class="benefit">Плотный, мягкий и эластичный трикотаж с натуральной основой для носибельного мерча.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>мерча, футболок и базовых изделий</strong></div>
            <div class="fabric-tags"><span>хлопок + ПЭ</span><span>мягкость</span><span>мерч</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport mesh stretch sublimation texture" href="#fabric-jacquard">
          <figure><img src="assets/fabrics/jacquard-camo.jpg" alt="Ткань Жаккард Камо" width="720" height="1280" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Фактурная форма</span>
            <h3>Жаккард Камо</h3>
            <p class="benefit">Матовая жаккардовая сетка с камуфляжной фактурой для интенсивной спортивной формы.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>командной спортивной формы и экипировки с фактурой</strong></div>
            <div class="fabric-tags"><span>3D-рисунок</span><span>сублимация</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="sport mesh stretch sublimation texture" href="#fabric-baklava">
          <figure><img src="assets/fabrics/baklava.jpg" alt="Фактура ткани Баклава" width="720" height="1280" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Плотная форма</span>
            <h3>Баклава</h3>
            <p class="benefit">Плотное ячеистое полотно, которое отводит влагу и остаётся прочным в активной носке.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>баскетбола, футбола, хоккея и тренировок</strong></div>
            <div class="fabric-tags"><span>CoolPass</span><span>плотная сетка</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="warm sublimation" href="#fabric-fleece">
          <figure><img src="assets/fabrics/fleece.webp" alt="Белый флис" width="376" height="376" decoding="async" loading="lazy"></figure>
          <div class="fabric-body">
            <span class="pill">Бафы · тепло</span>
            <h3>Флис</h3>
            <p class="benefit">Мягкий, лёгкий и тёплый материал для бафов: быстро сохнет и сохраняет комфорт в прохладу.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>тёплых бафов и прохладной погоды</strong></div>
            <div class="fabric-tags"><span>тепло</span><span>быстро сохнет</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>

        <a class="fabric" data-cat="cotton merch" href="#fabric-kulirka">
          <figure class="fabric-placeholder" aria-hidden="true"><span>Кулирка</span></figure>
          <div class="fabric-body">
            <span class="pill">Хлопок · база</span>
            <h3>Кулирка</h3>
            <p class="benefit">Тонкий хлопковый трикотаж для лёгких футболок, повседневного мерча и вещей после поездки.</p>
            <div class="fabric-meta"><span>Лучше для</span><strong>футболок, летнего мерча и базовых изделий</strong></div>
            <div class="fabric-tags"><span>хлопок</span><span>DTF</span><span>мерч</span></div>
            <span class="fabric-go">Смотреть описание</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="section fabric-details" id="full">
    <div class="wrap">
      <div class="section-head">
        <h2>Полные описания</h2>
        <p>Ниже — подробности по каждой ткани: состав, плотность, где лучше применять и какие свойства важны для заказа.</p>
      </div>

      <article class="fabric-detail" id="fabric-nika">
        <figure class="detail-photo"><img src="assets/fabrics/nika-premium.webp" alt="Фото ткани Ника премиум" width="800" height="600" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Ника премиум</h3>
          <p>Полиэфирное трикотажное полотно с пористой несквозной структурой. Ткань средней растяжимости, мягкая, комфортная в носке и хорошо подходит для трекинга, футболок и командного мерча.</p>
          <p>Используется как основа для сублимационной печати: держит яркое изображение, не мнётся, быстро сохнет и помогает отводить влагу при активной нагрузке.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>135–140 г/м²</dd></div>
            <div><dt>Состав</dt><dd>100% полиэстер</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>трекинг, футболки, промо и мерч</dd></div>
          </dl>
          <ul class="feature-list">
            <li>мягкая и приятная к телу</li>
            <li>воздухопроницаемая</li>
            <li>устойчива к сминанию</li>
            <li>быстро сохнет и держит форму</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-false-mesh">
        <figure class="detail-photo"><img src="assets/fabrics/lozhnaya-setka.webp" alt="Фото ткани Ложная сетка" width="800" height="600" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Ложная сетка</h3>
          <p>Ячеистая полиэфирная ткань с хорошей растяжимостью. Структура помогает воздуху проходить через полотно, а влаге — быстро испаряться во время интенсивного движения.</p>
          <p>Материал используют для активной спортивной одежды, командной формы и тренировочных комплектов. Подходит для сублимационной печати.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>135–140 г/м²</dd></div>
            <div><dt>Состав</dt><dd>полиэстер</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>активная форма, бег, тренировки</dd></div>
          </dl>
          <ul class="feature-list">
            <li>выраженная ячеистая фактура</li>
            <li>хорошо отводит влагу</li>
            <li>мягкая и приятная в носке</li>
            <li>стойкая к активному использованию</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-prima">
        <figure class="detail-photo"><img src="assets/fabrics/prima-microfiber.webp" alt="Фото ткани Прима микрофибра" width="376" height="376" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Прима микрофибра</h3>
          <p>Полиэфирное трикотажное полотно интерлочного переплетения, сотканное из тонких микроволокон. Материал гладкий, мягкий, приятный на ощупь, хорошо тянется и не деформируется.</p>
          <p>Подходит для повседневной и спортивной одежды, промофутболок, фанатской атрибутики и изделий, где важны мягкость, износостойкость и чистая поверхность под печать.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>135–140 г/м²</dd></div>
            <div><dt>Состав</dt><dd>100% полиэстер</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>футболки, форма, промомерч</dd></div>
          </dl>
          <ul class="feature-list">
            <li>впитывает влагу лучше обычных материалов</li>
            <li>дышит даже при плотной структуре</li>
            <li>почти не мнётся</li>
            <li>быстро высыхает после стирки</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-coolmax">
        <figure class="detail-photo"><img src="assets/fabrics/coolmax.webp" alt="Фото ткани Coolmax" width="279" height="279" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Coolmax / Кулмакс стрейч</h3>
          <p>Трикотажное полотно со структурой волокон, которая быстро забирает влагу с тела и переносит её наружу для испарения. По ощущениям близко к мягкому хлопку, но лучше держит форму и быстрее сохнет.</p>
          <p>В составе есть лайкра, поэтому ткань хорошо тянется и комфортнее работает в движении. Это хороший вариант для футболок, беговой формы, трекинга и изделий для жаркой погоды, где важны влагоотведение, посадка и стабильность после стирок.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>160 г/м²</dd></div>
            <div><dt>Состав</dt><dd>95% Coolmax, 5% лайкра</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>трекинг, бег, трейл, жара, футболки</dd></div>
          </dl>
          <ul class="feature-list">
            <li>поддерживает температурный баланс кожи</li>
            <li>быстро впитывает и выводит влагу</li>
            <li>хорошо тянется за счёт лайкры</li>
            <li>сохнет быстрее хлопка</li>
            <li>мягкая, практичная и долговечная</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-biflex">
        <figure class="detail-photo"><img src="assets/fabrics/biflex.webp" alt="Фото ткани Бифлекс" width="361" height="361" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Бифлекс</h3>
          <p>Материал, который может растягиваться в несколько раз больше обычного размера. Его удобно рассматривать для изделий, где ткань должна работать вместе с телом и не сковывать движение.</p>
          <p>Подходит для танцев, фитнеса, облегающих элементов формы и задач, где важны высокая растяжимость, посадка и свобода движения.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>уточняем под партию</dd></div>
            <div><dt>Состав</dt><dd>эластичное трикотажное полотно</dd></div>
            <div><dt>Печать</dt><dd>по задаче</dd></div>
            <div><dt>Подходит для</dt><dd>танцы, фитнес, облегающая форма</dd></div>
          </dl>
          <ul class="feature-list">
            <li>очень хорошо тянется</li>
            <li>не сковывает движение</li>
            <li>подходит для активной посадки</li>
            <li>помогает держать форму изделия</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-elbrus">
        <figure class="detail-photo"><img src="assets/fabrics/elbrus.jpg" alt="Фото ткани Эльбрус" width="720" height="1280" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Эльбрус</h3>
          <p>Лёгкая дышащая ткань со сквозными ячейками. Быстро сохнет, хорошо проветривается и остаётся очень эластичной.</p>
          <p>Подходит для спортивной формы, бега, тренировок и изделий, где нужны вентиляция, небольшая плотность и свобода движения.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>140 г/м²</dd></div>
            <div><dt>Состав</dt><dd>85% полиэстер, 15% спандекс</dd></div>
            <div><dt>Печать</dt><dd>сублимация по задаче</dd></div>
            <div><dt>Подходит для</dt><dd>бег, жара, активная форма</dd></div>
          </dl>
          <ul class="feature-list">
            <li>лёгкая и дышащая</li>
            <li>быстро сохнет</li>
            <li>очень эластична</li>
            <li>комфортна в интенсивном движении</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-jersey-mesh">
        <figure class="detail-photo"><img src="assets/fabrics/jersey-setka.webp" alt="Фото ткани Джерси сетка" width="720" height="612" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Джерси сетка</h3>
          <p>Сетчатая ткань, близкая по назначению к Эльбрусу, но отличающаяся плотностью и размером ячейки. Хорошо подходит для спортивных изделий, где нужна вентиляция и эластичность.</p>
          <p>Её удобно выбирать, когда хочется сохранить дышащие свойства сетки, но получить другую фактуру и плотность полотна.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>140–150 г/м²</dd></div>
            <div><dt>Состав</dt><dd>88% полиэстер, 12% спандекс</dd></div>
            <div><dt>Печать</dt><dd>сублимация по задаче</dd></div>
            <div><dt>Подходит для</dt><dd>форма, тренировки, активная носка</dd></div>
          </dl>
          <ul class="feature-list">
            <li>дышит за счёт ячеистой структуры</li>
            <li>тянется благодаря спандексу</li>
            <li>подходит для спорта и движения</li>
            <li>даёт другую фактуру по сравнению с Эльбрусом</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-interlock">
        <figure class="detail-photo"><img src="assets/fabrics/interlock-supreme.jpg" alt="Фото ткани Интерлок суприм" width="720" height="1280" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Интерлок суприм</h3>
          <p>Плотный, мягкий и эластичный трикотаж премиального качества с гладкой поверхностью с обеих сторон. Мягче и эластичнее обычного полиэстера, при этом сохраняет свойства натуральной основы.</p>
          <p>Изнанка имеет сотовую текстуру, которая помогает поглощать влагу, поддерживать приятное ощущение в носке и делать ткань более «дышащей».</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>140–150 г/м²</dd></div>
            <div><dt>Состав</dt><dd>57% хлопок, 43% полиэфирное волокно</dd></div>
            <div><dt>Печать</dt><dd>сублимация по задаче</dd></div>
            <div><dt>Подходит для</dt><dd>мерч, футболки, базовые изделия</dd></div>
          </dl>
          <ul class="feature-list">
            <li>эластичность и формоустойчивость</li>
            <li>натуральная основа</li>
            <li>воздухопроницаемость</li>
            <li>приятные тактильные ощущения</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-jacquard">
        <figure class="detail-photo"><img src="assets/fabrics/jacquard-camo.jpg" alt="Фото ткани Жаккард Камо" width="720" height="1280" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Жаккард Камо</h3>
          <p>Трикотажное матовое полотно с двухсторонним жаккардовым плетением и камуфляжной фактурой. Ячеистая структура помогает вентиляции и отведению влаги.</p>
          <p>3D-рисунок при печати изображения даёт ткани более оригинальный внешний вид. Подходит для профессиональной спортивной экипировки, командной формы и интенсивных нагрузок.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>140–150 г/м²</dd></div>
            <div><dt>Состав</dt><dd>92% полиэстер, 8% спандекс</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>командная форма, экипировка, интенсивные нагрузки</dd></div>
          </dl>
          <ul class="feature-list">
            <li>двухстороннее жаккардовое плетение</li>
            <li>вентиляция и влагоотведение</li>
            <li>мягкость за счёт эластана</li>
            <li>не сковывает движения</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-baklava">
        <figure class="detail-photo"><img src="assets/fabrics/baklava.jpg" alt="Фото ткани Баклава" width="720" height="1280" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Баклава</h3>
          <p>Полиэфирное трикотажное полотно несквозной ячеистой структуры, произведённое по технологии CoolPass. Отводит влагу от тела и помогает сохранять сухость во время движения.</p>
          <p>Трикотаж плотный и прочный, хорошо растягивается в поперечном направлении. Применяется для баскетбольной, футбольной, хоккейной и другой спортивной формы, а также для повседневной одежды.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>140–150 г/м²</dd></div>
            <div><dt>Состав</dt><dd>90% ПЭ, 10% спандекс</dd></div>
            <div><dt>Печать</dt><dd>сублимация</dd></div>
            <div><dt>Подходит для</dt><dd>спортивная форма, тренировки, повседневная одежда</dd></div>
          </dl>
          <ul class="feature-list">
            <li>плотная и прочная структура</li>
            <li>отводит влагу от тела</li>
            <li>пропускает воздух</li>
            <li>хорошо растягивается поперёк</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-fleece">
        <figure class="detail-photo"><img src="assets/fabrics/fleece.webp" alt="Фото ткани Флис" width="376" height="376" decoding="async" loading="lazy"></figure>
        <div class="detail-copy">
          <h3>Флис</h3>
          <p>Мягкий на ощупь материал с хорошими теплоизоляционными свойствами. В ткани не накапливается влага, она быстро сохнет и остаётся сухой и тёплой даже при повышенной влажности.</p>
          <p>Подходит для тёплых бафов и аксессуаров на прохладную погоду. Может быть основой для сублимационной печати по задаче.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>уточняем под партию</dd></div>
            <div><dt>Состав</dt><dd>полиэстер</dd></div>
            <div><dt>Печать</dt><dd>сублимация по задаче</dd></div>
            <div><dt>Подходит для</dt><dd>тёплые бафы, аксессуары, прохладная погода</dd></div>
          </dl>
          <ul class="feature-list">
            <li>хорошо сохраняет тепло</li>
            <li>лёгкий и приятный к коже</li>
            <li>дышит и отводит влагу</li>
            <li>неприхотлив в уходе</li>
          </ul>
        </div>
      </article>

      <article class="fabric-detail" id="fabric-kulirka">
        <figure class="detail-photo fabric-placeholder" aria-hidden="true"><span>Кулирка</span></figure>
        <div class="detail-copy">
          <h3>Кулирка</h3>
          <p>Тонкий хлопковый трикотаж для лёгких футболок, повседневной одежды и мерча, который участники будут носить после поездки или события.</p>
          <p>Кулирку лучше рассматривать для спокойных базовых изделий, где важны мягкость и натуральное ощущение. Для спортивной формы с активной нагрузкой чаще выбираем полиэфирные ткани.</p>
          <dl class="detail-specs">
            <div><dt>Плотность</dt><dd>уточняем под партию</dd></div>
            <div><dt>Состав</dt><dd>хлопковый трикотаж</dd></div>
            <div><dt>Печать</dt><dd>DTF, вышивка или шеврон</dd></div>
            <div><dt>Подходит для</dt><dd>футболки, летний мерч, базовые изделия</dd></div>
          </dl>
          <ul class="feature-list">
            <li>мягкая и приятная к телу</li>
            <li>хороша для повседневного мерча</li>
            <li>подходит для простых футболок</li>
            <li>не заменяет спортивные ткани для нагрузки</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
`,_d=`<section class="hero fabric-hero">
    <div class="wrap fabric-hero-grid">
      <div>
        <span class="eyebrow">Готовые идеи</span>
        <h1>Готовые идеи для команды, маршрута или старта</h1>
        <p class="lead">Принты, бафы, футболки, лонгсливы, медали и комплекты, которые можно взять за основу и адаптировать под вашу историю.</p>
        <div class="hero-actions">
          <a class="btn" href="#items">Что можно выбрать</a>
          <a class="btn btn-outline" href="#contact">Получить подборку</a>
        </div>
        <div class="hero-proof">
          <span>можно адаптировать</span>
          <span>под событие</span>
          <span>тираж от 5 штук</span>
        </div>
      </div>
      <aside class="choice-panel" aria-label="Когда пригодятся готовые идеи">
        <span class="panel-label">Подходит, когда нужно</span>
        <a class="choice-row" href="#items">
          <strong>быстро показать варианты</strong>
          <span>Не начинать с пустого листа, а выбрать направление: маршрут, старт, клуб или поездка.</span>
        </a>
        <a class="choice-row" href="#items">
          <strong>дать участникам понятный выбор</strong>
          <span>Футболка, баф, лонгслив, медаль или комплект без длинного каталога.</span>
        </a>
        <a class="choice-row" href="#process">
          <strong>собрать малую партию</strong>
          <span>Сразу смотрим, что реально сделать по ткани, принту, тиражу и срокам.</span>
        </a>
      </aside>
    </div>
  </section>

  <section class="section" id="items">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Форматы</span>
        <h2>Что можно выбрать</h2>
        <p>Под конкретный принт, маршрут, старт или событие можно собрать короткую подборку, чтобы участникам было легко выбрать нужную вещь без большого каталога.</p>
      </div>
      <div class="grid">
        <article class="card">
          <span class="kicker">Принты</span>
          <h3>Дизайн под маршрут или старт</h3>
          <p>Футболка, лонгслив или баф с готовой графикой: гора, маршрут, дата события, название клуба или символ команды.</p>
        </article>
        <article class="card">
          <span class="kicker">Медали</span>
          <h3>Памятная вещь после события</h3>
          <p>Небольшой сувенир для участников похода, забега или клубного выезда: не вместо формы, а как вещь с историей.</p>
        </article>
        <article class="card">
          <span class="kicker">Добор</span>
          <h3>Мерч для тех, кто уже с нами</h3>
          <p>Когда у человека уже есть футболка, можно предложить баф, новый принт, медаль или комплект к прошлой поездке.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt customization-section">
    <div class="wrap">
      <div class="trip-context-head customization-head">
        <span class="eyebrow">Кастомизация</span>
        <h3>Жаккардовые этикетки и брендированные детали</h3>
        <p>Небольшая деталь для мерча: этикетка, нашивка или аккуратный акцент на рукаве помогает вещи выглядеть собранной, а не случайным сувениром.</p>
      </div>
      <div class="customization-grid customization-grid--pair" aria-label="Примеры жаккардовых этикеток Trekki">
        <figure class="customization-card customization-card--large">
          <img src="assets/customization/jacquard-labels-close.webp" alt="Крупный план жаккардовых этикеток Trekki в оранжевом, черном и сером цветах" loading="lazy" width="1600" height="1200" decoding="async">
        </figure>
        <figure class="customization-card">
          <img src="assets/customization/jacquard-labels-wide.webp" alt="Жаккардовые этикетки Trekki на светлом фоне" loading="lazy" width="1600" height="1200" decoding="async">
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="ideas">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Примеры</span>
        <h2>Как это может выглядеть</h2>
        <p>Это не готовая корзина. Карточки показывают направления, которые можно перенести на футболку, лонгслив, баф, медаль или комплект под конкретный маршрут.</p>
      </div>
      <div class="chips idea-filters" id="ideaFilter" aria-label="Фильтр готовых идей">
        <button class="chip active" data-idea-filter="all" type="button" aria-pressed="true">Все</button>
        <button class="chip" data-idea-filter="prints" type="button" aria-pressed="false">Принты</button>
        <button class="chip" data-idea-filter="buffs" type="button" aria-pressed="false">Бафы</button>
        <button class="chip" data-idea-filter="tshirts" type="button" aria-pressed="false">Футболки</button>
        <button class="chip" data-idea-filter="longsleeves" type="button" aria-pressed="false">Лонгсливы</button>
        <button class="chip" data-idea-filter="medals" type="button" aria-pressed="false">Медали</button>
        <button class="chip" data-idea-filter="sets" type="button" aria-pressed="false">Комплекты</button>
      </div>

      <div class="idea-grid" id="ideaGrid">
        <article class="idea-card" data-idea-card data-cat="prints tshirts longsleeves buffs route team" data-product="Готовая идея: принт с маршрутом">
          <figure class="idea-media">
            <img src="assets/merch/thumbs/hero-tshirt-480.webp" alt="Футболка Trekki с маршрутным принтом Tibet" loading="lazy" width="480" height="654" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Принт</span>
            <h3 class="idea-title">Принт с маршрутом</h3>
            <p>Гора, трек, дата события, номер вершины или название команды на форме.</p>
            <div class="idea-tags"><span>футболка</span><span>баф</span><span>лонгслив</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Берём за основу маршрут или событие и переносим его в графику: линия трека, высота, дата, название команды, логотип или короткая надпись.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>футболка, лонгслив, баф</dd></div>
              <div><dt>Что меняем</dt><dd>маршрут, цвет, дату, логотип</dd></div>
              <div><dt>Для расчёта</dt><dd>тираж, изделие, сроки, макет</dd></div>
            </dl>
          </div>
        </article>

        <article class="idea-card" data-idea-card data-cat="medals route team sets" data-product="Готовая идея: медаль для финиша">
          <figure class="idea-media">
            <img src="assets/trips/trip-team-flag.webp" alt="Группа Trekki с флагом на горном маршруте" loading="lazy" width="1600" height="1067" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Медали</span>
            <h3 class="idea-title">Медаль для финиша</h3>
            <p>Памятная вещь для похода, забега, клубного старта или закрытого события.</p>
            <div class="idea-tags"><span>после маршрута</span><span>для старта</span><span>команда</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Подходит, когда хочется оставить участникам не только форму, но и маленькую вещь с историей: финиш, вершина, дата, название маршрута или клубный знак.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>медаль, сувенир, комплект</dd></div>
              <div><dt>Что меняем</dt><dd>форма, надпись, событие, цвет</dd></div>
              <div><dt>Для расчёта</dt><dd>количество, срок, идея, размер</dd></div>
            </dl>
          </div>
        </article>

        <article class="idea-card" data-idea-card data-cat="buffs prints sets route" data-product="Готовая идея: баф с паттерном">
          <figure class="idea-media">
            <img src="assets/merch/thumbs/hero-buff-560.webp" alt="Баф Trekki с горным принтом Annapurna" loading="lazy" width="560" height="560" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Бафы</span>
            <h3 class="idea-title">Баф с паттерном</h3>
            <p>Повторяющийся рисунок с горами, координатами, треком или символами команды.</p>
            <div class="idea-tags"><span>сублимация</span><span>комплект</span><span>маршрут</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Баф хорошо работает как отдельный мерч и как пара к футболке или лонгсливу. Принт можно сделать ярким, спокойным или повторить элементы основной формы.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>баф отдельно или в комплекте</dd></div>
              <div><dt>Что меняем</dt><dd>паттерн, цвета, символы, логотип</dd></div>
              <div><dt>Для расчёта</dt><dd>тираж, сезон, ткань, сроки</dd></div>
            </dl>
          </div>
        </article>

        <article class="idea-card" data-idea-card data-cat="longsleeves prints team" data-product="Готовая идея: командный лонгслив">
          <figure class="idea-media">
            <img src="assets/merch/thumbs/longsleeve-8848-560.webp" alt="Лонгслив 8848 с горным принтом" loading="lazy" width="560" height="560" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Лонгсливы</span>
            <h3 class="idea-title">Командный лонгслив</h3>
            <p>Основа для формы: логотип, имена, маршрут, дата события и отметки на рукавах.</p>
            <div class="idea-tags"><span>форма</span><span>длинный рукав</span><span>команда</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Лонгслив удобно делать под команду, клуб или поход: он заметен на маршруте, защищает руки и даёт больше площади для графики.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>лонгслив для группы</dd></div>
              <div><dt>Что меняем</dt><dd>рукава, грудь, номер, логотип</dd></div>
              <div><dt>Для расчёта</dt><dd>размеры, ткань, тираж, макет</dd></div>
            </dl>
          </div>
        </article>

        <article class="idea-card" data-idea-card data-cat="tshirts prints team" data-product="Готовая идея: футболка для волонтёров или штаба">
          <figure class="idea-media">
            <img src="assets/trips/trip-team-merch.webp" alt="Участники Trekki в брендированной форме у указателя" loading="lazy" width="1600" height="1067" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Футболки</span>
            <h3 class="idea-title">Футболка для штаба</h3>
            <p>Отдельная вещь для тех, кто помогает на старте, встречает или сопровождает группу.</p>
            <div class="idea-tags"><span>команда</span><span>событие</span><span>мерч</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Такой вариант помогает отделить участников, организаторов, волонтёров или штаб события. Можно сделать проще основного мерча, но в той же визуальной системе.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>футболка, жилет, базовый мерч</dd></div>
              <div><dt>Что меняем</dt><dd>роль, надпись, цвет, логотип</dd></div>
              <div><dt>Для расчёта</dt><dd>тираж по ролям, размеры, сроки</dd></div>
            </dl>
          </div>
        </article>

        <article class="idea-card" data-idea-card data-cat="sets tshirts buffs prints route" data-product="Готовая идея: комплект футболка плюс баф">
          <figure class="idea-media">
            <img src="assets/trips/trip-two-girls-mountain.webp" alt="Две участницы Trekki в фирменных вещах на фоне гор" loading="lazy" width="2000" height="1333" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Комплекты</span>
            <h3 class="idea-title">Футболка плюс баф</h3>
            <p>Один маршрутный стиль на двух вещах: форма для старта и аксессуар для дороги.</p>
            <div class="idea-tags"><span>комплект</span><span>баф</span><span>футболка</span></div>
            <span class="idea-action">Открыть идею</span>
          </div>
          <div class="idea-detail" hidden>
            <p>Комплект хорош, когда нужно дать участникам выбор: кто-то берёт футболку, кто-то баф, кто-то обе вещи. Визуально всё остаётся одной историей.</p>
            <dl class="idea-specs">
              <div><dt>Можно сделать</dt><dd>футболка, баф, лонгслив</dd></div>
              <div><dt>Что меняем</dt><dd>композиция, цвета, изделие</dd></div>
              <div><dt>Для расчёта</dt><dd>состав комплекта, тираж, размеры</dd></div>
            </dl>
          </div>
        </article>
      </div>

      <div class="idea-modal" id="ideaModal" hidden role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="ideaModalTitle">
        <div class="idea-dialog">
          <div class="idea-modal-media"></div>
          <div class="idea-modal-copy">
            <div class="fabric-row-head">
              <div>
                <span class="kicker">Готовая идея</span>
                <h2 id="ideaModalTitle"></h2>
              </div>
              <button class="fabric-row-close" type="button" aria-label="Закрыть идею">×</button>
            </div>
            <div class="idea-modal-content"></div>
            <div class="fabric-row-actions">
              <a class="btn" href="#contact" data-idea-contact>Адаптировать под моё событие</a>
              <button class="btn ghost" type="button" data-idea-close>Свернуть</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      <div class="trip-context-head">
        <span class="eyebrow">В поездках</span>
        <h3>Чтобы вещь было легко представить на себе</h3>
        <p>Фотографии с маршрутов показывают, как принт, баф или футболка становятся частью поездки, старта и общей истории команды.</p>
      </div>
      <div class="trip-grid" aria-label="Фото из поездок и событий Trekki">
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-elbrus.webp" alt="Команда Trekki в горах на фоне Эльбруса" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-flag.webp" alt="Группа Trekki с флагом на горном маршруте" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-merch.webp" alt="Участники Trekki в брендированной форме у указателя" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-two-girls-mountain.webp" alt="Две участницы Trekki в фирменных вещах на фоне гор" loading="lazy" width="2000" height="1333" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-bhutan-tigers-nest.webp" alt="Горный монастырь на маршруте Trekki в Бутане" loading="lazy" width="1600" height="1066" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-bhutan-flags.webp" alt="Молитвенные флаги на лесном маршруте Trekki в Бутане" loading="lazy" width="1280" height="853" decoding="async">
          </div>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" id="process">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Процесс</span>
        <h2>Как адаптировать идею под событие</h2>
        <p>Нужно только выбрать направление и дать вводные. Дальше мы помогаем привести идею к реальному изделию, ткани, принту, тиражу и срокам.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Шаг</th>
              <th>Что решаем</th>
              <th>Что получает участник</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Шаг">Идея</td>
              <td data-label="Что решаем">Маршрут, событие, клуб, принт, медаль или комплект.</td>
              <td data-label="Что получает участник">Понятную историю вещи: зачем она и к какому событию относится.</td>
            </tr>
            <tr>
              <td data-label="Шаг">Изделия</td>
              <td data-label="Что решаем">Футболка, лонгслив, баф, медаль или несколько вариантов.</td>
              <td data-label="Что получает участник">Выбор без лишнего шума: только то, что реально можно сделать.</td>
            </tr>
            <tr>
              <td data-label="Шаг">Размеры и тираж</td>
              <td data-label="Что решаем">Размерная сетка, ориентировочное количество, сроки и город доставки.</td>
              <td data-label="Что получает участник">Понятную заявку без длинной переписки и уточнений вразнобой.</td>
            </tr>
            <tr>
              <td data-label="Шаг">Заказ</td>
              <td data-label="Что решаем">Финальный макет, ткань, способ принта и сроки изготовления.</td>
              <td data-label="Что получает участник">Вещь, которая выглядит как часть события, а не случайный сувенир.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
`,xd=`<!-- ============ HERO ============ -->
<section class="hero" id="hero">
  <div class="hero-bg">
    <picture>
      <source type="image/avif" srcset="assets/optimized/hero-elbrus-1280.avif 1280w, assets/optimized/hero-elbrus-1920.avif 1920w" sizes="100vw">
      <source type="image/webp" srcset="assets/optimized/hero-elbrus-1280.webp 1280w, assets/optimized/hero-elbrus-1920.webp 1920w" sizes="100vw">
      <img src="assets/hero-elbrus.jpg" width="2666" height="1500" alt="" role="presentation" fetchpriority="high" decoding="async">
    </picture>
  </div>
  <div class="wrap hero-inner">
    <div class="hero-copy">
      <span class="eyebrow on-dark">Trekki Store · кастомный пошив формы</span>
      <h1 class="display">Форма для тех,<br>кто двигается</h1>
      <p class="lede">Лонгсливы, футболки и бафы под ваш бренд. Собственный пошив, ткани под задачу и тираж от 5 штук — для трекинга, бега, команд и сообществ.</p>
      <div class="hero-actions">
        <a href="#smart-brief" class="btn btn-light">Собрать заказ <span class="arr">→</span></a>
        <a href="#products" class="btn btn-ghost on-dark">Смотреть форму и ткани</a>
      </div>
    </div>
    <div class="hero-products" aria-label="Быстрый переход к изделиям">
      <a class="hero-product" href="longsleeves.html">
        <span class="hero-product-thumb"><img src="assets/merch/thumbs/hero-longsleeve-160.webp" alt="" width="160" height="160" decoding="async"></span>
        <span><b>Лонгсливы</b><small>для гор, ветра и стартов</small></span>
      </a>
      <a class="hero-product" href="tshirts.html">
        <span class="hero-product-thumb"><img src="assets/merch/thumbs/hero-tshirt-128.webp" alt="" width="128" height="175" decoding="async"></span>
        <span><b>Футболки</b><small>для забегов и клубов</small></span>
      </a>
      <a class="hero-product" href="buffs.html">
        <span class="hero-product-thumb"><img src="assets/merch/thumbs/hero-buff-160.webp" alt="" width="160" height="160" decoding="async"></span>
        <span><b>Бафы</b><small>в комплект к форме</small></span>
      </a>
    </div>
    <div class="hero-tag">Рождено в горах. Протестировано на высоте</div>
  </div>
  <div class="scrollcue"><span>листайте</span><span class="line"></span></div>
</section>

<!-- ============ POSITIONING ============ -->
<section class="section stmt">
  <div class="wrap stmt-grid">
    <h2 class="big" data-reveal>Не футболки со штампиками — <b>спортивная форма</b> для реального использования</h2>
    <p data-reveal data-delay="1">Trekki Store — отдельное направление Trekki для кастомного пошива. Мы не продаём готовую полку товаров: подбираем изделие, ткань, принт и тираж под команду, клуб, старт, поход или мероприятие.</p>
  </div>
</section>

<!-- ============ ADVANTAGES ============ -->
<section class="section adv">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <span class="eyebrow on-dark">Почему мы</span>
      <h2 class="section-title display">Четыре причины<br>шить у нас</h2>
    </div>
    <div class="adv-grid">
      <div class="adv-item" data-reveal>
        <div class="adv-num">01</div>
        <div class="adv-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h12"/><circle cx="20" cy="18" r="2.2"/></svg></div>
        <h3>Не печать на готовом</h3>
        <p>Шьём форму под задачу: крой, ткань, посадка, принт и контроль качества собираются в один понятный процесс.</p>
      </div>
      <div class="adv-item" data-reveal data-delay="1">
        <div class="adv-num">02</div>
        <div class="adv-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7l8 4 8-4-8-4Z"/><path d="M4 12l8 4 8-4M4 17l8 4 8-4"/></svg></div>
        <h3>Качественные ткани</h3>
        <p>Берём спортивные материалы под реальную носку: влагу, жару, рюкзак, движение, частые стирки и комфорт на дистанции.</p>
      </div>
      <div class="adv-item" data-reveal data-delay="2">
        <div class="adv-num">03</div>
        <div class="adv-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="9" r="1.3" fill="currentColor"/><circle cx="15.5" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/></svg></div>
        <h3>Принты под ткань</h3>
        <p>Основной способ для спортивной формы — сублимация. DTF и вышивку используем там, где это уместно по ткани и изделию.</p>
      </div>
      <div class="adv-item" data-reveal data-delay="3">
        <div class="adv-num">04</div>
        <div class="adv-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v4H4zM4 13h16v4H4z"/><path d="M8 7V5h8v2"/></svg></div>
        <h3>Тираж от 5 штук</h3>
        <p>Малые партии для команд, клубов, стартов и событий. Не нужно заказывать сотню, чтобы одеть свою группу.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ PRODUCTS ============ -->
<section class="section" id="products">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <span class="eyebrow">Каталог возможностей</span>
      <h2 class="section-title display">Что можно сшить</h2>
      <p class="section-intro">Главный продукт — кастомная спортивная форма и мерч для команд, клубов, забегов, походов и мероприятий. Вы смотрите возможности, а расчёт собирается под конкретную задачу.</p>
    </div>
    <div class="prod-grid">
      <article class="card product-card" id="product-longsleeves" data-reveal>
        <a class="ph product-shot" href="longsleeves.html" aria-label="Подробнее про лонгсливы">
          <img src="assets/merch/thumbs/hero-longsleeve-560.webp" alt="Белый кастомный лонгслив Trekki с принтом Эльбрус" loading="lazy" width="560" height="560" decoding="async">
        </a>
        <div class="body">
          <h3>Лонгсливы</h3>
          <p class="desc">Длинный рукав для прохлады, защиты от солнца и активного движения в горах и на трейле.</p>
          <div class="tags"><span class="tag">Сублимация</span><span class="tag">Длинный рукав</span><span class="tag">Размеры под заказ</span></div>
          <div class="foot">
            <div class="card-meta"><span>тираж от 5</span><small>расчёт после заявки</small></div>
            <a href="longsleeves.html" class="go" aria-label="Открыть лонгсливы"><span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
      <article class="card product-card" id="product-tshirts" data-reveal data-delay="1">
        <a class="ph product-shot" href="tshirts.html" aria-label="Подробнее про футболки">
          <img src="assets/merch/thumbs/hero-tshirt-480.webp" alt="Оранжевая кастомная футболка Trekki с маршрутом TIBET" loading="lazy" width="480" height="654" decoding="async">
        </a>
        <div class="body">
          <h3>Футболки</h3>
          <p class="desc">Лёгкая база для забегов, тренировок и командного мерча. Дышит и держит цвет после стирок.</p>
          <div class="tags"><span class="tag">Сублимация</span><span class="tag">DTF по задаче</span><span class="tag">Командный мерч</span></div>
          <div class="foot">
            <div class="card-meta"><span>ткань + принт</span><small>подбираем вместе</small></div>
            <a href="tshirts.html" class="go" aria-label="Открыть футболки"><span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
      <article class="card product-card" id="product-buffs" data-reveal data-delay="2">
        <a class="ph product-shot" href="buffs.html" aria-label="Подробнее про бафы">
          <img src="assets/merch/thumbs/hero-buff-560.webp" alt="Оранжевый баф Trekki с горным принтом Annapurna Nepal" loading="lazy" width="560" height="560" decoding="async">
        </a>
        <div class="body">
          <h3>Бафы</h3>
          <p class="desc">Сшивной баф с аккуратной обработкой — защита для шеи, лица и головы в походе, на старте и в дороге.</p>
          <div class="tags"><span class="tag">Сублимация</span><span class="tag">Сшивной баф</span><span class="tag">В комплект к форме</span></div>
          <div class="foot">
            <div class="card-meta"><span>взрослый / детский</span><small>или в комплект</small></div>
            <a href="buffs.html" class="go" aria-label="Открыть бафы"><span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
      <article class="card cta" data-reveal data-delay="3">
        <div class="inner">
          <div>
            <span class="badge">Под заказ</span>
            <h3 style="margin-top:14px">Дождевики и другое</h3>
            <p>Можно обсудить ветровки, дождевики, шорты, тайтсы и аксессуары. Покажем только то, что реально можем сделать качественно под вашу задачу.</p>
          </div>
          <a href="#contact" class="btn btn-light">Посчитать <span class="arr">→</span></a>
        </div>
      </article>
    </div>
    <p class="prod-note" data-reveal>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
      Каждый заказ собирается через подбор: ткань, размерная сетка, принт и тираж зависят от задачи. Для готовых принтов, медалей и добора мерча можно собрать короткую подборку для участников и команд.
    </p>
    <div class="info-links" data-reveal>
      <a class="info-link" href="fabrics.html">
        <span class="kicker">Гид</span>
        <h3>Все ткани</h3>
        <p>Список тканей с фильтрами: бег, жара, тепло, защита, растяжимость и сценарии использования.</p>
      </a>
      <a class="info-link" href="printing.html">
        <span class="kicker">Гид</span>
        <h3>Принты и логотипы</h3>
        <p>Сублимация, DTF и вышивка: где какой способ подходит, а где лучше не рисковать.</p>
      </a>
      <a class="info-link" href="future-items.html">
        <span class="kicker">Для своих</span>
        <h3>Готовые идеи</h3>
        <p>Принты, медали, бафы, футболки и комплекты, которые можно взять за основу и адаптировать под событие.</p>
      </a>
    </div>
  </div>
</section>

<!-- ============ SMART BRIEF ============ -->
<section class="section smart-brief" id="smart-brief">
  <div class="wrap smart-grid">
    <div class="section-head" data-reveal>
      <span class="eyebrow on-dark">Конструктор заказа</span>
      <h2 class="section-title display">Соберите маршрут<br>заказа</h2>
      <p class="section-intro">Это не корзина и не финальный расчёт. Выберите основу заказа за минуту — изделие, ткань, принт и размеры. Мы сохраним выбор и добавим его в заявку.</p>
      <div class="brief-route" aria-label="Шаги конструктора">
        <span>изделие</span>
        <span>ткань</span>
        <span>принт</span>
        <span>размеры</span>
        <span>заявка</span>
      </div>
    </div>

    <div class="brief-builder" data-brief-builder data-reveal data-delay="1">
      <article class="brief-step" data-brief-step="product">
        <div class="brief-step-head">
          <h3>Изделие</h3>
          <span>01</span>
        </div>
        <div class="brief-options" role="group" aria-label="Выберите изделие">
          <button type="button" class="brief-option" data-brief-field="product" data-brief-value="Лонгсливы">Лонгсливы</button>
          <button type="button" class="brief-option" data-brief-field="product" data-brief-value="Футболки">Футболки</button>
          <button type="button" class="brief-option" data-brief-field="product" data-brief-value="Бафы">Бафы</button>
          <button type="button" class="brief-option" data-brief-field="product" data-brief-value="Комплект формы">Комплект формы</button>
        </div>
      </article>

      <article class="brief-step" data-brief-step="fabric">
        <div class="brief-step-head">
          <h3>Ткань</h3>
          <span>02</span>
        </div>
        <div class="brief-options" role="group" aria-label="Выберите сценарий ткани">
          <button type="button" class="brief-option" data-brief-field="fabric" data-brief-value="Жара и бег">Жара и бег</button>
          <button type="button" class="brief-option" data-brief-field="fabric" data-brief-value="Горы и рюкзак">Горы и рюкзак</button>
          <button type="button" class="brief-option" data-brief-field="fabric" data-brief-value="Забег / клуб">Забег / клуб</button>
          <button type="button" class="brief-option" data-brief-field="fabric" data-brief-value="Мерч на каждый день">Мерч на каждый день</button>
          <button type="button" class="brief-option" data-brief-field="fabric" data-brief-value="Подберите сами">Подберите сами</button>
        </div>
      </article>

      <article class="brief-step" data-brief-step="print">
        <div class="brief-step-head">
          <h3>Принт</h3>
          <span>03</span>
        </div>
        <div class="brief-options" role="group" aria-label="Выберите способ принта">
          <button type="button" class="brief-option" data-brief-field="print" data-brief-value="Полный принт по ткани">Полный принт по ткани</button>
          <button type="button" class="brief-option" data-brief-field="print" data-brief-value="Логотип / небольшой принт">Логотип / небольшой принт</button>
          <button type="button" class="brief-option" data-brief-field="print" data-brief-value="Вышивка или шеврон">Вышивка / шеврон</button>
          <button type="button" class="brief-option" data-brief-field="print" data-brief-value="Пока нужна рекомендация">Нужна рекомендация</button>
        </div>
      </article>

      <article class="brief-step" data-brief-step="sizes">
        <div class="brief-step-head">
          <h3>Размеры</h3>
          <span>04</span>
        </div>
        <div class="brief-options" role="group" aria-label="Выберите готовность по размерам">
          <button type="button" class="brief-option" data-brief-field="sizes" data-brief-value="Размерная сетка уже понятна">Размеры понятны</button>
          <button type="button" class="brief-option" data-brief-field="sizes" data-brief-value="Нужно помочь подобрать размеры">Нужна помощь</button>
        </div>
      </article>

      <aside class="brief-summary" aria-live="polite">
        <span class="stamp">Короткий бриф</span>
        <h3>Ваш заказ</h3>
        <p>Выбор сохранится в браузере и автоматически попадёт в форму ниже.</p>
        <dl class="summary-list">
          <div class="summary-row"><dt>Изделие</dt><dd data-summary="product" class="is-empty">не выбрано</dd></div>
          <div class="summary-row"><dt>Ткань</dt><dd data-summary="fabric" class="is-empty">не выбрано</dd></div>
          <div class="summary-row"><dt>Принт</dt><dd data-summary="print" class="is-empty">не выбрано</dd></div>
          <div class="summary-row"><dt>Размеры</dt><dd data-summary="sizes" class="is-empty">не выбрано</dd></div>
        </dl>
        <div class="summary-note" data-brief-note>Можно заполнить не всё. Даже два выбора уже помогут быстрее предложить ткань, принт и реалистичный тираж.</div>
        <a href="#contact" class="btn btn-light" data-brief-cta>Перейти к заявке с этим выбором <span class="arr">→</span></a>
        <button type="button" class="brief-reset" data-brief-reset>Сбросить выбор</button>
      </aside>
    </div>
  </div>
</section>

<!-- ============ GALLERY ============ -->
<section class="section gal" id="gallery">
  <div class="wrap">
    <div class="trip-showcase" data-reveal>
      <div class="section-head">
        <span class="eyebrow">В поездках</span>
        <h2 class="section-title display">Вещи, которые<br>становятся частью поездки</h2>
        <p class="section-intro">Показываем вещи там, где их будут носить: на маршрутах, стартах и командных выездах. Так проще представить, как футболка, лонгслив или баф станут частью общей истории.</p>
      </div>
      <div class="trip-strip" aria-label="Фото из поездок Trekki">
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-elbrus.webp" alt="Команда Trekki в горах на фоне Эльбруса" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-flag.webp" alt="Группа Trekki с флагом на горном маршруте" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-team-merch.webp" alt="Участники Trekki в брендированной форме у указателя" loading="lazy" width="1600" height="1067" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-two-girls-mountain.webp" alt="Две участницы Trekki в фирменных вещах на фоне гор" loading="lazy" width="2000" height="1333" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-bhutan-tigers-nest.webp" alt="Горный монастырь на маршруте Trekki в Бутане" loading="lazy" width="1600" height="1066" decoding="async">
          </div>
        </figure>
        <figure class="trip-card">
          <div class="trip-media">
            <img src="assets/trips/trip-bhutan-flags.webp" alt="Молитвенные флаги на лесном маршруте Trekki в Бутане" loading="lazy" width="1280" height="853" decoding="async">
          </div>
        </figure>
      </div>
    </div>
  </div>
</section>

<!-- ============ FABRICS ============ -->
<section class="section" id="fabrics">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <span class="eyebrow">Ткани</span>
      <h2 class="section-title display">Качественный материал<br>под задачу</h2>
      <p class="section-intro">Не нужно выбирать ткань по названию. Начинаем с того, где форму будут носить: трекинг, жара, бег, активная нагрузка, бафы, хлопковый мерч или свобода движения.</p>
    </div>
    <div class="fab-filter" id="fabFilter" data-reveal>
      <button class="chip active" data-f="all" aria-pressed="true">Все</button>
      <button class="chip" data-f="trekking" aria-pressed="false">Трекинг</button>
      <button class="chip" data-f="run" aria-pressed="false">Бег и жара</button>
      <button class="chip" data-f="active" aria-pressed="false">Активная форма</button>
      <button class="chip" data-f="buff" aria-pressed="false">Бафы</button>
      <button class="chip" data-f="cotton" aria-pressed="false">Хлопок / мерч</button>
      <button class="chip" data-f="stretch" aria-pressed="false">Тянется</button>
    </div>
    <div class="fab-grid" id="fabGrid">

      <article class="fab" data-cat="trekking run heat stretch sublimation" data-reveal>
        <span class="pill">Трекинг · бег · жара</span>
        <span class="en">CoolMax</span>
        <h3>Кулмакс</h3>
        <p class="benefit">Быстро выводит влагу наружу, хорошо тянется за счёт лайкры и помогает сохранять комфорт на жарком маршруте.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Трекинг, бег, жара · сублимация</b></div>
        </div>
      </article>

      <article class="fab" data-cat="trekking run merch sublimation" data-reveal data-delay="1">
        <span class="pill">Трекинг · футболки</span>
        <span class="en">Nika Premium</span>
        <h3>Ника премиум</h3>
        <p class="benefit">Мягкая полиэфирная база для трекинга, футболок и командного мерча, когда нужен яркий полноцветный принт.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Трекинг, футболки, промо · сублимация</b></div>
        </div>
      </article>

      <article class="fab" data-cat="run active mesh sublimation" data-reveal data-delay="2">
        <span class="pill">Вентиляция</span>
        <span class="en">False Mesh</span>
        <h3>Ложная сетка</h3>
        <p class="benefit">Ячеистая ткань для активной формы: пропускает воздух, быстро отдаёт влагу и выдерживает интенсивную носку.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Активная форма, тренировки · сублимация</b></div>
        </div>
      </article>

      <article class="fab" data-cat="active stretch" data-reveal>
        <span class="pill">Тянется</span>
        <span class="en">Bi-flex</span>
        <h3>Бифлекс</h3>
        <p class="benefit">Эластичное полотно для посадки по телу, фитнеса, танцев и элементов формы, где нужна свобода движения.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Фитнес, танцы, посадка по телу</b></div>
        </div>
      </article>

      <article class="fab" data-cat="cotton merch stretch" data-reveal data-delay="1">
        <span class="pill">Хлопок · мерч</span>
        <span class="en">Interlock Supreme</span>
        <h3>Интерлок</h3>
        <p class="benefit">Плотный и мягкий трикотаж с натуральной основой для носибельного мерча и базовых изделий.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Мерч, футболки · DTF или вышивка по задаче</b></div>
        </div>
      </article>

      <article class="fab" data-cat="buff warm sublimation" data-reveal data-delay="2">
        <span class="pill">Бафы · тепло</span>
        <span class="en">Fleece</span>
        <h3>Флис</h3>
        <p class="benefit">Мягкий и тёплый материал для бафов на прохладную погоду: быстро сохнет и остаётся комфортным при влажности.</p>
        <div class="specs">
          <div class="spec full"><span>Подходит</span><b>Тёплые бафы · сублимация по задаче</b></div>
        </div>
      </article>

    </div>
    <p class="prod-note" data-reveal>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
      <span class="prod-note-text">Полный список с фото, составом, плотностью и подробными описаниями — на отдельной странице.</span>
      <a class="page-cta-link" href="fabrics.html">Открыть ткани</a>
    </p>
  </div>
</section>

<!-- ============ PRINTING ============ -->
<section class="section print" id="print">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <span class="eyebrow">Принты</span>
      <h2 class="section-title display">Принты и логотипы<br>на форме</h2>
      <p class="section-intro">Подбираем способ под ткань: сублимация, DTF или вышивка. Для спортивной формы чаще выбираем сублимацию, а DTF и вышивку используем там, где они действительно будут носиться хорошо.</p>
    </div>
    <div class="method-grid">
      <article class="method-card" data-reveal>
        <span class="kicker">Основной способ</span>
        <h3>Сублимация</h3>
        <p>Краска становится частью полиэфирной ткани, поэтому принт не ощущается отдельной плёнкой и не трескается при растяжении.</p>
        <ul>
          <li>лучше всего для спортивных полиэфирных тканей</li>
          <li>подходит для яркого принта по всей площади</li>
          <li>не работает как вышивка или наклейка поверх ткани</li>
        </ul>
        <a class="method-link" href="printing.html#sublimation">Подробнее</a>
      </article>
      <article class="method-card" data-reveal data-delay="1">
        <span class="kicker">Для хлопка и мерча</span>
        <h3>DTF</h3>
        <p>Печать для логотипов, небольших элементов и мерча на хлопковой или смешанной основе.</p>
        <ul>
          <li>хорошо для кулирки, футера и базового мерча</li>
          <li>даёт чёткий край и хорошо читается на небольших элементах</li>
          <li>помогает быстро добавить логотип или знак события</li>
        </ul>
        <a class="method-link" href="printing.html#dtf">Подробнее</a>
      </article>
      <article class="method-card" data-reveal data-delay="2">
        <span class="kicker">Плотные материалы</span>
        <h3>Вышивка</h3>
        <p>Аккуратный премиальный способ для плотных материалов, но не универсальный вариант для тонких спортивных тканей.</p>
        <ul>
          <li>подходит для плотного хлопка и отдельных деталей</li>
          <li>на тонких тканях может утяжелять и стягивать материал</li>
          <li>на бафах у лица обычно не рекомендуем</li>
        </ul>
        <a class="method-link" href="printing.html#embroidery">Подробнее</a>
      </article>
    </div>
  </div>
</section>

<!-- ============ PROCESS ============ -->
<section class="section" id="process">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <span class="eyebrow">Как заказать</span>
      <h2 class="section-title display">Четыре шага<br>до своей формы</h2>
    </div>
    <div class="steps">
      <div class="step" data-reveal>
        <h3>Вводные</h3>
        <p>Расскажите, что нужно сшить, для кого, какой тираж, сроки и где форму будут носить.</p>
      </div>
      <div class="step" data-reveal data-delay="1">
        <h3>Макет под изделие</h3>
        <p>Размещаем логотипы, элементы и цвета на шаблоне изделия. Полная разработка дизайна — отдельная задача.</p>
      </div>
      <div class="step" data-reveal data-delay="2">
        <h3>Пошив и принт</h3>
        <p>Шьём из выбранной ткани и используем подходящий способ для принта или логотипа: сублимацию, DTF или вышивку.</p>
      </div>
      <div class="step" data-reveal data-delay="3">
        <h3>Доставка</h3>
        <p>Отправляем по России и СНГ: СДЭК или другая служба по договорённости.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ ORDER GUIDE ============ -->
<section class="section guide" id="brief">
  <div class="wrap guide-grid">
    <div class="section-head" data-reveal>
      <span class="eyebrow">Перед заявкой</span>
      <h2 class="section-title display">Что помогает<br>быстро посчитать</h2>
      <p class="section-intro">Не нужен готовый тендер или идеальное ТЗ. Достаточно нескольких вводных — дальше поможем собрать размерную сетку, выбрать ткань и понять реалистичный формат.</p>
    </div>
    <div>
      <div class="faq" data-reveal>
        <details>
          <summary>Можно ли заказать одну штуку?</summary>
          <p>Основной формат формы — тиражи от 5 штук. Для готовых принтов, медалей и добора мерча можно собрать короткую подборку с понятным выбором для участников.</p>
        </details>
        <details>
          <summary>Если нет готового макета?</summary>
          <p>Можно начать с логотипа, палитры, референса или описания идеи. Мы подготовим макет под изделие и способ для принта; полноценную разработку дизайна обсуждаем отдельно.</p>
        </details>
        <details>
          <summary>Как выбрать ткань?</summary>
          <p>Смотрим на активность, сезон, нужную плотность, растяжимость и способ печати. Для первого выбора уже есть отдельная страница с фильтрами по тканям.</p>
        </details>
        <details>
          <summary>Что будет после заявки?</summary>
          <p>Уточним задачу, предложим ткань и формат, посчитаем тираж, затем согласуем макет и запускаем пошив.</p>
        </details>
      </div>
    </div>
  </div>
</section>

<!-- ============ CONTACT ============ -->
`,Sd=`<section class="hero product-hero">
    <div class="wrap product-hero-grid">
      <div>
        <span class="eyebrow">Основное изделие</span>
        <h1>Лонгсливы для команды</h1>
        <p class="lead">Длинный рукав для прохлады, солнца, ветра и активного движения. Подходит для беговых клубов, походных групп, стартов, корпоративных команд и сообществ.</p>
        <div class="hero-actions">
          <a class="btn" href="#contact">Посчитать лонгсливы к дате</a>
          <a class="btn btn-outline" href="sizes.html#longsleeves">Выбрать размер лонгслива</a>
        </div>
        <div class="hero-proof" aria-label="Ключевые преимущества">
          <span>тираж от 5 штук</span>
          <span>сублимация</span>
          <span>длинный рукав</span>
        </div>
      </div>
      <figure class="hero-product-shot">
        <img src="assets/merch/hero-longsleeve-transparent.webp" alt="Белый кастомный лонгслив Trekki с принтом Эльбрус" width="1400" height="1400" decoding="async" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Сразу видно, что это ваша команда</h2>
        <p>Лонгслив можно сделать спокойным или ярким: логотип, название маршрута, номер вершины, графика события и дополнительные отметки на рукавах.</p>
      </div>
      <div class="product-showcase product-showcase--compact product-showcase--carousel" data-product-gallery aria-label="Примеры лонгсливов Trekki">
        <figure class="product-photo">
          <img src="assets/merch/thumbs/hero-longsleeve-560.webp" alt="Белый лонгслив Trekki с принтом Эльбрус" width="560" height="560" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/thumbs/longsleeve-8848-560.webp" alt="Лонгслив 8848 с горным принтом" width="560" height="560" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/hero-longsleeve-transparent.webp" alt="Белый лонгслив Trekki с логотипом и принтом Elbrus" width="1400" height="1400" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/longsleeve-8848-transparent.webp" alt="Лонгслив 8848 с принтом гор и тёмными рукавами" width="1280" height="1280" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo product-photo--scene">
          <img src="assets/trips/trip-two-girls-mountain.webp" alt="Лонгслив и баф Trekki в поездке на фоне гор" width="2000" height="1333" decoding="async" loading="lazy">
        </figure>
      </div>
      <nav class="showcase-actions" aria-label="Полезные разделы для заказа лонгсливов">
        <span class="showcase-actions__label">Перед расчётом:</span>
        <a href="sizes.html#longsleeves"><span>Размеры</span><small>сетка лонгсливов</small></a>
        <a href="fabrics.html#selector"><span>Ткани</span><small>подобрать материал</small></a>
        <a href="printing.html"><span>Принты</span><small>способы нанесения</small></a>
        <a href="future-items.html?filter=longsleeves#ideas"><span>Идеи</span><small>готовые варианты</small></a>
      </nav>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Когда выбирать лонгслив</h2>
        <p>Лонгслив хорош, когда обычной футболки мало: нужна защита рук, единый образ команды и ткань, которая не мешает двигаться.</p>
      </div>
      <div class="grid">
        <article class="card">
          <span class="kicker">Трейл и бег</span>
          <h3>Лёгкий слой</h3>
          <p>Для забегов, тренировок и стартов, где важны влагоотведение, посадка и узнаваемость команды.</p>
        </article>
        <article class="card">
          <span class="kicker">Походы</span>
          <h3>Защита рук</h3>
          <p>Длинный рукав закрывает руки от солнца, ветра и контакта с рюкзаком, не превращаясь в тяжёлую кофту.</p>
        </article>
        <article class="card">
          <span class="kicker">Клубы</span>
          <h3>Форма сообщества</h3>
          <p>Можно собрать единый принт, логотипы, номера, названия маршрута или события.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      <div class="section-head">
        <h2>Что согласуем перед расчётом</h2>
        <p>Чем понятнее вводные, тем быстрее можно предложить ткань, принт, цену и сроки.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Вопрос</th>
              <th>Зачем нужен</th>
              <th>Что прислать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Тираж</td>
              <td>От него зависят расчёт, сроки и вариант изготовления.</td>
              <td>Минимально работаем от 5 штук, можно указать вилку.</td>
            </tr>
            <tr>
              <td>Сценарий носки</td>
              <td>Под него выбираем ткань: бег, жара, поход, команда, мероприятие.</td>
              <td>Опишите, где и как будут носить лонгсливы.</td>
            </tr>
            <tr>
              <td>Дизайн</td>
              <td>Нужно понять, что уже есть и что надо подготовить.</td>
              <td>Логотип в векторе, референсы, старый мерч или описание идеи.</td>
            </tr>
            <tr>
              <td>Размеры</td>
              <td>Посадка зависит от ткани и желаемой свободы движения.</td>
              <td>Откройте <a class="text-link" href="sizes.html#longsleeves">сетку лонгсливов</a>, выберите размеры по A, B и рукаву или пришлите примерную сетку команды.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
`,Td=`<section class="hero product-hero">
    <div class="wrap product-hero-grid product-hero-grid--solo">
      <div>
        <span class="eyebrow">Принты</span>
        <h1>Принты и логотипы на форме</h1>
        <p class="lead">Способ выбираем не по вкусу, а по ткани, изделию и сценарию носки. Так форма выглядит хорошо и нормально живёт после тренировок, стирок и мероприятий.</p>
        <div class="hero-actions">
          <a class="btn" href="#contact">Подобрать ткань и принт</a>
          <a class="btn btn-outline" href="#sublimation">Сравнить способы</a>
        </div>
        <div class="hero-proof" aria-label="Способы нанесения">
          <span>сублимация</span>
          <span>DTF</span>
          <span>вышивка / шевроны</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Три рабочих способа</h2>
        <p>Не выбираем технологию “по названию”: сначала смотрим ткань, изделие, размер изображения и сценарий носки. Ниже — быстрый ориентир, когда какой способ действительно уместен.</p>
      </div>
      <div class="grid print-grid">
        <article class="card print-card" id="sublimation" data-print-method="Сублимация">
          <span class="kicker">Основной способ</span>
          <h3>Сублимация</h3>
          <p>Для спортивной формы из полиэфирных тканей, лонгсливов, футболок и бафов.</p>
          <dl class="print-points">
            <div>
              <dt>Подходит</dt>
              <dd>Coolmax, Ника, Прима, сетки, бафы и большинство спортивных полиэфирных тканей.</dd>
            </div>
            <div>
              <dt>Плюсы</dt>
              <dd>Краска становится частью ткани, не создаёт плёнку, не утяжеляет изделие и хорошо держит полноцветный принт.</dd>
            </div>
            <div>
              <dt>Ограничения</dt>
              <dd>Лучше работает на светлой синтетике. Для хлопка и тёмной базы чаще выбираем другой способ.</dd>
            </div>
          </dl>
        </article>
        <article class="card print-card" id="dtf" data-print-method="DTF">
          <span class="kicker">Для мерча</span>
          <h3>DTF</h3>
          <p>Для хлопка, плотного мерча, логотипов и полноцветных изображений на готовых изделиях.</p>
          <dl class="print-points">
            <div>
              <dt>Подходит</dt>
              <dd>Кулирка, интерлок, плотные футболки, худи, мерч, небольшие знаки и яркие полноцветные изображения.</dd>
            </div>
            <div>
              <dt>Плюсы</dt>
              <dd>Можно печатать на хлопке и смешанных тканях, хорошо передаёт цвет и подходит для небольших тиражей.</dd>
            </div>
            <div>
              <dt>Ограничения</dt>
              <dd>Это плёночный слой: мелкие элементы, большие заливки и активные стирки нужно учитывать заранее.</dd>
            </div>
          </dl>
        </article>
        <article class="card print-card" id="embroidery" data-print-method="Вышивка / шевроны">
          <span class="kicker">Плотные материалы</span>
          <h3>Вышивка / шевроны</h3>
          <p>Для акцентных логотипов на плотных вещах, где хочется более дорогой и объёмный знак.</p>
          <dl class="print-points">
            <div>
              <dt>Подходит</dt>
              <dd>Плотный мерч, худи, куртки, сумки, шевроны, небольшие логотипы и элементы клубной айдентики.</dd>
            </div>
            <div>
              <dt>Плюсы</dt>
              <dd>Выглядит дороже, объёмнее и хорошо работает как фирменная деталь на плотных изделиях.</dd>
            </div>
            <div>
              <dt>Ограничения</dt>
              <dd>Не подходит для тонкой формы и бафов у лица: может утяжелять ткань, натирать или мешать эластичности.</dd>
            </div>
          </dl>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      <div class="section-head split-head">
        <div>
          <span class="eyebrow">Готовые идеи</span>
          <h2>Если пока нет точного макета</h2>
        </div>
        <p>Можно начать не с пустого листа, а с готового направления: маршрутный принт, баф с паттерном, футболка для команды или комплект под событие.</p>
      </div>
      <div class="idea-grid idea-grid--teaser">
        <a class="idea-card" href="future-items.html?filter=prints#ideas">
          <figure class="idea-media">
            <img src="assets/merch/thumbs/hero-tshirt-480.webp" alt="Футболка Trekki с готовым принтом" loading="lazy" width="480" height="654" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Принты</span>
            <h3 class="idea-title">Маршрутная графика</h3>
            <p>Гора, дата, трек, логотип или название клуба на футболке, лонгсливе или бафе.</p>
            <span class="idea-action">Смотреть идеи</span>
          </div>
        </a>
        <a class="idea-card" href="future-items.html?filter=buffs#ideas">
          <figure class="idea-media">
            <img src="assets/merch/thumbs/hero-buff-560.webp" alt="Баф Trekki с готовым принтом" loading="lazy" width="560" height="560" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Бафы</span>
            <h3 class="idea-title">Паттерн для бафа</h3>
            <p>Повторяющийся рисунок, который легко связать с футболкой или формой команды.</p>
            <span class="idea-action">Смотреть бафы</span>
          </div>
        </a>
        <a class="idea-card" href="future-items.html?filter=sets#ideas">
          <figure class="idea-media">
            <img src="assets/trips/trip-two-girls-mountain.webp" alt="Участницы Trekki в фирменных вещах на фоне гор" loading="lazy" width="2000" height="1333" decoding="async">
          </figure>
          <div class="idea-body">
            <span class="kicker">Комплекты</span>
            <h3 class="idea-title">Форма плюс мерч</h3>
            <p>Один стиль для футболки, бафа, лонгслива или памятной вещи после события.</p>
            <span class="idea-action">Смотреть комплекты</span>
          </div>
        </a>
      </div>
    </div>
  </section>
`,Ed=`<section class="hero fabric-hero">
    <div class="wrap fabric-hero-grid">
      <div>
        <span class="eyebrow">Размеры и мерки</span>
        <h1>Размерная сетка</h1>
        <p class="lead">Подберите размер по вещи, которая уже сидит удобно. В таблице A — ширина, B — длина, “рукав” — длина рукава для футболки или лонгслива.</p>
        <div class="hero-actions">
          <a class="btn" href="#tshirts">Футболки</a>
          <a class="btn btn-outline" href="#longsleeves">Лонгсливы</a>
          <a class="btn btn-outline" href="#buffs">Бафы</a>
        </div>
      </div>
      <aside class="choice-panel" aria-label="Навигация по размерной сетке">
        <span class="panel-label">Главное правило</span>
        <a class="choice-row" href="#how-to-measure">
          <strong>сравнивайте с вещью, а не с телом</strong>
          <span>Положите футболку или лонгслив ровно: A — ширина, B — длина.</span>
        </a>
        <a class="choice-row" href="#production">
          <strong>эти мерки помогут точно собрать заказ</strong>
          <span>В заявке можно указать размер, рост и длину рукава — мы поможем проверить посадку.</span>
        </a>
      </aside>
    </div>
  </section>

  <section class="section" id="how-to-measure">
    <div class="wrap">
      <div class="section-head split-head">
        <div>
          <span class="eyebrow">Как снять мерки</span>
          <h2>Берём любимую посадку и сравниваем с таблицей</h2>
        </div>
        <p>Положите свою удобную футболку или лонгслив на ровную поверхность, расправьте ткань без натяжения и измерьте изделие. Так размер выбирается точнее, чем по абстрактному “S/M/L”.</p>
      </div>
      <div class="measure-grid">
        <figure class="measure-visual">
          <img src="assets/sizes/tshirt-measurements.webp" alt="Схема измерения футболки: A — ширина изделия, B — длина изделия" width="800" height="496" decoding="async" loading="lazy">
        </figure>
        <div class="measure-list">
          <article class="card">
            <span class="kicker">A</span>
            <h3>Ширина изделия</h3>
            <p>Измерьте футболку по груди от бокового шва до бокового шва. Если сравниваете с обхватом, умножьте A на 2.</p>
          </article>
          <article class="card">
            <span class="kicker">B</span>
            <h3>Длина изделия</h3>
            <p>Измерьте от верхней точки плеча до низа изделия. Так понятно, не будет ли вещь слишком короткой или слишком длинной.</p>
          </article>
          <article class="card">
            <span class="kicker">Рукав</span>
            <h3>Короткий или длинный</h3>
            <p>Для футболки смотрите короткий рукав, для лонгслива — длинный. Если любите свободную посадку, выбирайте размер с запасом.</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="section alt" id="tshirts">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Футболки</span>
        <h2>Короткий рукав</h2>
        <p>Таблица подходит для футболок с коротким рукавом. Если собираете форму для команды, добавьте к размерам рост участников: так проще понять, где нужен запас по длине.</p>
      </div>
      <div class="size-helper">
        <div>
          <span class="kicker">Как читать INT</span>
          <h3>Если участник говорит “мне XS”, смотрите колонку RU 42</h3>
        </div>
        <p>Международный размер — это быстрый ориентир. Если выбираете XS, смотрите всю колонку XS / RU 42: рост, ширину, длину и рукав.</p>
      </div>
      <div class="table-wrap size-table matrix-wrap">
        <table class="matrix-table">
          <caption>Размерная сетка футболок TREKKI store</caption>
          <tbody>
            <tr>
              <th scope="row"><span>RU</span><small>Российский размер</small></th>
              <td>30</td><td>32</td><td>34</td><td>36</td><td>38</td><td>40</td><td>42</td><td>44</td><td>46</td><td>48</td><td>50</td><td>52</td><td>54</td><td>56</td><td>58</td><td>60</td><td>62</td><td>64</td>
            </tr>
            <tr>
              <th scope="row"><span>INT</span><small>Международный ориентир</small></th>
              <td>дет. 122</td><td>дет. 128</td><td>дет. 134</td><td>дет. 140</td><td>дет. 146</td><td>XXS</td><td>XS</td><td>S</td><td>M</td><td>L</td><td>XL</td><td>2XL</td><td>3XL</td><td>4XL</td><td>5XL</td><td>6XL</td><td>7XL</td><td>8XL</td>
            </tr>
            <tr>
              <th scope="row"><span>Рост, см</span><small>Ориентир по ростовке</small></th>
              <td>122</td><td>128</td><td>134</td><td>140</td><td>146</td><td>152</td><td>158</td><td>164</td><td>170</td><td>176</td><td>182</td><td>188</td><td>188</td><td>188</td><td>188</td><td>—</td><td>—</td><td>—</td>
            </tr>
            <tr>
              <th scope="row"><span>A, см</span><small>Ширина изделия</small></th>
              <td>36</td><td>38</td><td>39,5</td><td>41</td><td>43</td><td>45,2</td><td>45,2</td><td>46,5</td><td>48,4</td><td>50,4</td><td>51,8</td><td>54,4</td><td>56,4</td><td>58,2</td><td>60</td><td>62</td><td>64,5</td><td>66,5</td>
            </tr>
            <tr>
              <th scope="row"><span>B, см</span><small>Длина изделия</small></th>
              <td>47</td><td>50</td><td>53</td><td>56</td><td>59</td><td>62,7</td><td>65,7</td><td>67,7</td><td>69,7</td><td>71,7</td><td>73,7</td><td>75,7</td><td>75,7</td><td>75,7</td><td>81,3</td><td>83,3</td><td>85,4</td><td>87,4</td>
            </tr>
            <tr>
              <th scope="row"><span>Рукав, см</span><small>Короткий рукав</small></th>
              <td>12,5</td><td>13</td><td>13,5</td><td>14</td><td>14,5</td><td>15,5</td><td>18,0</td><td>18,3</td><td>19,0</td><td>19,4</td><td>19,6</td><td>20,0</td><td>20,6</td><td>21,1</td><td>21,9</td><td>24</td><td>24,3</td><td>25,3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section" id="longsleeves">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Лонгсливы</span>
        <h2>Длинный рукав</h2>
        <p>Для лонгслива смотрите ту же ширину A и длину B, а в строке “рукав” выбирайте длину длинного рукава. Если размера нет в таблице, уточним отдельно перед заказом.</p>
      </div>
      <div class="table-wrap size-table matrix-wrap">
        <table class="matrix-table">
          <caption>Размерная сетка лонгсливов TREKKI store</caption>
          <tbody>
            <tr>
              <th scope="row"><span>RU</span><small>Российский размер</small></th>
              <td>40</td><td>42</td><td>44</td><td>46</td><td>48</td><td>50</td><td>52</td><td>54</td><td>56</td><td>58</td><td>60</td>
            </tr>
            <tr>
              <th scope="row"><span>INT</span><small>Международный ориентир</small></th>
              <td>XXS</td><td>XS</td><td>S</td><td>M</td><td>L</td><td>XL</td><td>2XL</td><td>3XL</td><td>4XL</td><td>5XL</td><td>6XL</td>
            </tr>
            <tr>
              <th scope="row"><span>Рост, см</span><small>Ориентир по ростовке</small></th>
              <td>152</td><td>158</td><td>164</td><td>170</td><td>176</td><td>182</td><td>188</td><td>188</td><td>188</td><td>188</td><td>—</td>
            </tr>
            <tr>
              <th scope="row"><span>A, см</span><small>Ширина изделия</small></th>
              <td>45,2</td><td>45,2</td><td>46,5</td><td>48,4</td><td>50,4</td><td>51,8</td><td>54,4</td><td>56,4</td><td>58,2</td><td>60</td><td>62</td>
            </tr>
            <tr>
              <th scope="row"><span>B, см</span><small>Длина изделия</small></th>
              <td>62,7</td><td>65,7</td><td>67,7</td><td>69,7</td><td>71,7</td><td>73,7</td><td>75,7</td><td>75,7</td><td>75,7</td><td>81,3</td><td>83,3</td>
            </tr>
            <tr>
              <th scope="row"><span>Рукав, см</span><small>Длинный рукав</small></th>
              <td>59,2</td><td>60,6</td><td>62,1</td><td>63,8</td><td>65,3</td><td>66,8</td><td>68,1</td><td>69,7</td><td>71,1</td><td>73</td><td>74,5</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section alt" id="buffs">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Бафы</span>
        <h2>Размер уточняем под задачу</h2>
        <p>Для бафов заранее выбираем формат: взрослый, детский или комплектный. Точные высоту и ширину согласуем под задачу, ткань и дизайн.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Формат</th>
              <th>Кому подходит</th>
              <th>Что уточнить перед заказом</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Формат">Взрослый формат</td>
              <td data-label="Кому подходит">Большинство взрослых участников, походные группы, клубы, забеги.</td>
              <td data-label="Уточнить">Ткань, высоту изделия и повтор принта. Размер уточняем под задачу.</td>
            </tr>
            <tr>
              <td data-label="Формат">Детский</td>
              <td data-label="Кому подходит">Детские группы, семейные походы, подростковые команды.</td>
              <td data-label="Уточнить">Возраст или рост участников. Размер уточняем под задачу.</td>
            </tr>
            <tr>
              <td data-label="Формат">В комплект к форме</td>
              <td data-label="Кому подходит">Когда баф идёт вместе с футболкой или лонгсливом.</td>
              <td data-label="Уточнить">Связь с дизайном формы: цвета, логотипы, масштаб графики. Размер уточняем под задачу.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section" id="production">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Что прислать</span>
        <h2>Чтобы мы помогли подобрать размер</h2>
        <p>Чтобы не уточнять размеры в переписке по кругу, можно сразу прислать одну таблицу по участникам и короткий комментарий по посадке.</p>
      </div>
      <div class="grid">
        <article class="card">
          <span class="kicker">01</span>
          <h3>Изделие</h3>
          <p>Футболка, лонгслив, баф или комплект. Для футболки и лонгслива используем разные столбцы длины рукава.</p>
        </article>
        <article class="card">
          <span class="kicker">02</span>
          <h3>Размеры участников</h3>
          <p>Имя или номер участника, размер по таблице, ростовка, желаемая посадка: обычная, свободная или ближе к телу.</p>
        </article>
        <article class="card">
          <span class="kicker">03</span>
          <h3>Контрольные мерки</h3>
          <p>Ширина, длина и рукав из выбранной колонки. Если кто-то между размерами, добавьте комментарий “лучше свободнее” или “лучше ближе к телу”.</p>
        </article>
      </div>
      <div class="table-wrap production-table">
        <table>
          <thead>
            <tr>
              <th>Что указать</th>
              <th>Пример</th>
              <th>Зачем это нужно</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Что указать">Размер и ростовка</td>
              <td data-label="Пример">48 / ростовка 176</td>
              <td data-label="Зачем">Чтобы выбрать правильную строку таблицы.</td>
            </tr>
            <tr>
              <td data-label="Что указать">Мерки изделия</td>
              <td data-label="Пример">ширина 50,4 · длина 71,7 · рукав 19,4 или 65,3</td>
              <td data-label="Зачем">Чтобы выбрать нужную посадку и не перепутать длину рукава.</td>
            </tr>
            <tr>
              <td data-label="Что указать">Посадка</td>
              <td data-label="Пример">Свободно под термобельё / ближе к телу</td>
              <td data-label="Зачем">Чтобы форма не получилась слишком тесной или слишком свободной.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="source-note">Размеры указаны по актуальной сетке Trekki. Если сомневаетесь, пришлите мерки удобной вещи — поможем выбрать размер.</p>
    </div>
  </section>
`,Cd=`<section class="hero product-hero">
    <div class="wrap product-hero-grid">
      <div>
        <span class="eyebrow">Базовое изделие</span>
        <h1>Футболки для стартов, клубов и событий</h1>
        <p class="lead">Лёгкая спортивная база для забегов, тренировок, корпоративных команд и мерча после поездки. Подбираем ткань, посадку и способ для принта под задачу.</p>
        <div class="hero-actions">
          <a class="btn" href="#contact">Посчитать футболки к событию</a>
          <a class="btn btn-outline" href="sizes.html#tshirts">Выбрать размер футболки</a>
        </div>
        <div class="hero-proof" aria-label="Ключевые преимущества">
          <span>спорт или мерч</span>
          <span>принт под задачу</span>
          <span>тираж от 5 штук</span>
        </div>
      </div>
      <figure class="hero-product-shot">
        <img src="assets/merch/hero-tshirt-transparent.webp" alt="Оранжевая кастомная футболка Trekki с принтом Tibet" width="1028" height="1400" decoding="async" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Форма, которую хочется носить после события</h2>
        <p>Футболка может быть не просто сувениром: она работает как спортивная форма, командный знак и память о маршруте, старте или клубе.</p>
      </div>
      <div class="product-showcase product-showcase--compact product-showcase--carousel" data-product-gallery aria-label="Примеры футболок Trekki">
        <figure class="product-photo">
          <img src="assets/merch/thumbs/hero-tshirt-480.webp" alt="Оранжевая кастомная футболка Trekki с принтом TIBET" width="480" height="654" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo">
          <img src="assets/merch/hero-tshirt-transparent.webp" alt="Оранжевая футболка Trekki с маршрутом Tibet" width="1028" height="1400" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo product-photo--scene">
          <img src="assets/trips/trip-team-elbrus.webp" alt="Команда в футболках Trekki на горном маршруте" width="1600" height="1067" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo product-photo--scene">
          <img src="assets/trips/trip-team-flag.webp" alt="Участники в футболках Trekki у маршрутного указателя" width="1600" height="1067" decoding="async" loading="lazy">
        </figure>
        <figure class="product-photo product-photo--scene">
          <img src="assets/trips/trip-team-merch.webp" alt="Группа в фирменных вещах Trekki после поездки" width="1600" height="1067" decoding="async" loading="lazy">
        </figure>
      </div>
      <nav class="showcase-actions" aria-label="Полезные разделы для заказа футболок">
        <span class="showcase-actions__label">Перед расчётом:</span>
        <a href="sizes.html#tshirts"><span>Размеры</span><small>сетка футболок</small></a>
        <a href="fabrics.html#selector"><span>Ткани</span><small>подобрать материал</small></a>
        <a href="printing.html"><span>Принты</span><small>способы нанесения</small></a>
        <a href="future-items.html?filter=tshirts#ideas"><span>Идеи</span><small>готовые варианты</small></a>
      </nav>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head">
        <h2>Когда выбирать футболку</h2>
        <p>Футболка лучше всего подходит, когда нужна лёгкая форма на тёплую погоду, старт, тренировку или повседневный мерч команды.</p>
      </div>
      <div class="grid">
        <article class="card">
          <span class="kicker">Бег и жара</span>
          <h3>Лёгкая посадка</h3>
          <p>Для забегов, тренировок и летних мероприятий, где важны воздух, влагоотведение и свобода движения.</p>
        </article>
        <article class="card">
          <span class="kicker">Команды</span>
          <h3>Единый вид</h3>
          <p>Футболка быстро собирает группу визуально: логотип, маршрут, название клуба, номер старта или корпоративный знак.</p>
        </article>
        <article class="card">
          <span class="kicker">Мерч</span>
          <h3>Носится после</h3>
          <p>Подходит как памятная вещь после похода, забега или выезда, особенно если принт связан с реальной историей события.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="wrap">
      <div class="section-head">
        <h2>Что согласуем перед расчётом</h2>
        <p>Футболки могут быть спортивными или ближе к мерчу. От этого зависят ткань, принт, посадка и итоговая стоимость.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Вопрос</th>
              <th>Зачем нужен</th>
              <th>Что прислать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Тираж</td>
              <td>Помогает оценить сроки, бюджет и вариант изготовления.</td>
              <td>Минимально работаем от 5 штук, можно указать примерную вилку.</td>
            </tr>
            <tr>
              <td>Сценарий носки</td>
              <td>Для спорта и мерча нужны разные ткани и способы для принта.</td>
              <td>Опишите, это забег, клубная форма, подарок участникам или повседневный мерч.</td>
            </tr>
            <tr>
              <td>Дизайн</td>
              <td>Нужно понять, будет ли полноцветный принт или небольшой логотип.</td>
              <td>Логотип, референс, цвета команды, старый мерч или описание идеи.</td>
            </tr>
            <tr>
              <td>Размеры</td>
              <td>Посадка влияет на комфорт и внешний вид команды.</td>
              <td>Откройте <a class="text-link" href="sizes.html#tshirts">сетку футболок</a>, выберите размеры по A, B и рукаву или пришлите количество по размерам.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
`,ra={home:{id:"home",layout:"home",content:xd,form:{cta:"Получить расчёт и сроки"}},longsleeves:{id:"longsleeves",layout:"page",content:Sd,form:{product:"Лонгсливы",contextLabel:"Страница",comment:"Интересуют лонгсливы: нужен предварительный расчёт по ткани, принту, тиражу и срокам.",cta:"Получить расчёт и сроки"}},tshirts:{id:"tshirts",layout:"page",content:Cd,form:{product:"Футболки",contextLabel:"Страница",comment:"Интересуют футболки: нужен предварительный расчёт по ткани, принту, тиражу и срокам.",cta:"Получить расчёт и сроки"}},buffs:{id:"buffs",layout:"page",content:wd,form:{product:"Бафы",contextLabel:"Страница",comment:"Интересуют бафы: нужен предварительный расчёт по ткани, принту, тиражу и срокам.",cta:"Получить расчёт и сроки"}},fabrics:{id:"fabrics",layout:"page",content:kd,form:{product:"Подбор ткани / материала",contextLabel:"Страница",comment:"Нужен подбор ткани под задачу. Хочу понять материал, способ печати, тираж и сроки.",cta:"Подобрать ткань и принт"}},printing:{id:"printing",layout:"page",content:Td,form:{product:"Принт / логотипы на изделие",contextLabel:"Страница",comment:"Нужно подобрать способ нанесения под ткань, изделие и сценарий носки.",cta:"Подобрать способ нанесения"}},sizes:{id:"sizes",layout:"page",content:Ed,form:{product:"Размеры / посадка",contextLabel:"Страница",comment:"Нужно помочь подобрать размеры и посадку под тираж.",cta:"Подобрать размер и рассчитать форму"}},"future-items":{id:"future-items",layout:"page",content:_d,form:{product:"Готовые идеи / принты и мерч",contextLabel:"Страница",comment:"Нужна подборка готовых идей: принты, мерч, медали или комплект под событие.",cta:"Адаптировать идею под событие"}}},Ad=t=>t&&t in ra?t:"home",Ld=()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches,Yn=()=>Ld()?"smooth":"auto",Md=t=>{const e=Array.from(t.querySelectorAll("[data-reveal]"));if(!e.length)return;if(!("IntersectionObserver"in window)){e.forEach(s=>s.classList.add("in"));return}const n=new IntersectionObserver(s=>{for(const i of s)i.isIntersecting&&(i.target.classList.add("in"),n.unobserve(i.target))},{threshold:.12,rootMargin:"0px 0px -8% 0px"});e.forEach(s=>n.observe(s))},Od=t=>{const e=Array.from(t.querySelectorAll("#fabFilter .chip")),n=Array.from(t.querySelectorAll("#fabGrid .fab"));if(!e.length||!n.length)return;const s=i=>{e.forEach(a=>{const r=a.dataset.f===i;a.classList.toggle("active",r),a.setAttribute("aria-pressed",r?"true":"false")}),n.forEach(a=>{const r=a.dataset.cat||"";a.style.display=i==="all"||r.includes(i)?"":"none"})};e.forEach(i=>{i.addEventListener("click",()=>s(i.dataset.f||"all"))})},Fd=t=>{const e=t.querySelector("[data-brief-builder]");if(!e)return;const n="trekki-store-brief",s=["product","fabric","print","sizes"],i={product:"Изделие",fabric:"Ткань",print:"Принт",sizes:"Размеры"};let a={};try{a=JSON.parse(localStorage.getItem(n)||"{}")||{}}catch{a={}}const r=t.querySelector("[data-brief-note]"),l=t.querySelector("[data-brief-reset]"),d=t.querySelector("[data-brief-cta]"),o=()=>s.filter(p=>a[p]).map(p=>`${i[p]}: ${a[p]}`).join("; "),f=()=>{for(const k of s){const C=a[k]||"";e.querySelectorAll(`[data-brief-field="${k}"]`).forEach(m=>{const O=m.dataset.briefValue===C;m.classList.toggle("active",O),m.setAttribute("aria-pressed",O?"true":"false")});const E=t.querySelector(`[data-summary="${k}"]`);E&&(E.textContent=C||"не выбрано",E.classList.toggle("is-empty",!C))}const p=s.filter(k=>a[k]).length;r&&(r.textContent=p?`Выбрано ${p} из 4. Этот маршрут заказа уже попадёт в форму ниже.`:"Можно заполнить не всё. Даже два выбора уже помогут быстрее предложить ткань, принт и реалистичный тираж.")};e.querySelectorAll("[data-brief-field]").forEach(p=>{p.setAttribute("aria-pressed","false"),p.addEventListener("click",()=>{const k=p.dataset.briefField,C=p.dataset.briefValue;if(!(!k||!C)){a[k]=C;try{localStorage.setItem(n,JSON.stringify(a))}catch{}f()}})}),l?.addEventListener("click",()=>{a={};try{localStorage.removeItem(n)}catch{}f()}),d?.addEventListener("click",()=>{const p=o();p&&window.TrekkiForm?.setSelectionContext("Выбор из конструктора",p,{product:a.product||"Другое / пока не знаю",submitLabel:"Отправить заявку с этим выбором"})}),f()},Id=t=>{t.querySelectorAll("[data-scenario]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.scenario;n&&window.TrekkiForm?.setSelectionContext("Сценарий заказа",n,{product:e.dataset.product,submitLabel:"Рассчитать такой заказ"})})})},Pd=t=>{const e=s=>{s&&window.TrekkiForm?.setCommentContext("Выбранный способ нанесения",s)},n=()=>{if(!location.hash)return;const s=t.querySelector(location.hash);e(s?.dataset.printMethod)};t.querySelectorAll("[data-print-method]").forEach(s=>{s.addEventListener("click",()=>e(s.dataset.printMethod))}),window.addEventListener("hashchange",n),n()},Rd=t=>{const e=Array.from(t.querySelectorAll("#ideaFilter [data-idea-filter]")),n=Array.from(t.querySelectorAll("[data-idea-card]")),s=t.querySelector("#ideaModal");if(!e.length||!n.length||!s)return;const i=s.querySelector("#ideaModalTitle"),a=s.querySelector(".idea-modal-media"),r=s.querySelector(".idea-modal-content"),l=s.querySelectorAll(".fabric-row-close,[data-idea-close]"),d=s.querySelector("[data-idea-contact]");let o=null,f=null;const p=(x,I)=>I==="all"?!0:(x.dataset.cat||"").split(/\s+/).includes(I),k=x=>{const I=x.querySelector(".idea-title")?.textContent?.trim()||"Готовая идея";window.TrekkiForm?.setSelectionContext("Готовая идея",I,{product:x.dataset.product||"Готовые идеи / принты и мерч",submitLabel:"Адаптировать идею под событие"})},C=x=>{if(s.hidden)return;s.classList.remove("is-open"),s.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("has-idea-modal-open"),o&&o.classList.remove("is-selected");const I=f;o=null,window.setTimeout(()=>{s.classList.contains("is-open")||(s.hidden=!0)},260),x&&I instanceof HTMLElement&&I.focus()},E=x=>{f=document.activeElement,o&&o!==x&&o.classList.remove("is-selected"),o=x,o.classList.add("is-selected"),k(x);const I=x.querySelector(".idea-title")?.textContent?.trim()||"Готовая идея",L=x.querySelector(".idea-media img"),K=x.querySelector(".idea-detail");i&&(i.textContent=I),a&&(a.replaceChildren(),L&&a.append(L.cloneNode(!0))),r&&(r.replaceChildren(),K?.childNodes.forEach(et=>r.append(et.cloneNode(!0)))),s.hidden=!1,s.setAttribute("aria-hidden","false"),document.documentElement.classList.add("has-idea-modal-open"),requestAnimationFrame(()=>{s.classList.add("is-open"),s.querySelector(".fabric-row-close")?.focus({preventScroll:!0})})},m=x=>{e.forEach(I=>{const L=I.dataset.ideaFilter===x;I.classList.toggle("active",L),I.setAttribute("aria-pressed",L?"true":"false")}),n.forEach(I=>{I.hidden=!p(I,x)}),o&&o.hidden&&C(!1)};n.forEach(x=>{const I=x.querySelector(".idea-title")?.textContent?.trim()||"готовую идею";x.setAttribute("role","button"),x.setAttribute("tabindex","0"),x.setAttribute("aria-haspopup","dialog"),x.setAttribute("aria-label",`Открыть идею: ${I}`),x.addEventListener("click",()=>E(x)),x.addEventListener("keydown",L=>{L.key!=="Enter"&&L.key!==" "||(L.preventDefault(),E(x))})}),e.forEach(x=>{x.addEventListener("click",()=>m(x.dataset.ideaFilter||"all"))}),s.addEventListener("click",x=>{x.target===s&&C(!0)}),l.forEach(x=>x.addEventListener("click",()=>C(!0))),d?.addEventListener("click",()=>{o&&k(o),C(!1)}),document.addEventListener("keydown",x=>{x.key==="Escape"&&!s.hidden&&C(!0)});const O=new URLSearchParams(location.search).get("filter")||"all",$=O==="all"||e.some(x=>x.dataset.ideaFilter===O);m($?O:"all")},zd=t=>{t.querySelectorAll("[data-product-gallery]").forEach((e,n)=>{const s=Array.from(e.querySelectorAll(".product-photo"));if(s.length<2||e.dataset.galleryReady==="true")return;e.dataset.galleryReady="true",e.setAttribute("tabindex","0"),e.setAttribute("role","region");const i=document.createElement("div");i.className="product-gallery-controls",i.setAttribute("aria-label","Управление фотогалереей");const a=document.createElement("div");a.className="product-gallery-arrows";const r=document.createElement("button");r.className="product-gallery-arrow",r.type="button",r.setAttribute("aria-label","Предыдущее фото"),r.textContent="‹";const l=document.createElement("button");l.className="product-gallery-arrow",l.type="button",l.setAttribute("aria-label","Следующее фото"),l.textContent="›",a.append(r,l),i.append(a),e.insertAdjacentElement("afterend",i);const d=()=>e.scrollWidth>e.clientWidth+4,o=()=>Math.max(e.scrollWidth-e.clientWidth,0),f=()=>{if(e.scrollLeft<=2)return 0;if(e.scrollLeft>=o()-2)return s.length-1;const m=e.scrollLeft+e.clientWidth/2;let O=0,$=Number.POSITIVE_INFINITY;return s.forEach((x,I)=>{const L=x.offsetLeft+x.offsetWidth/2,K=Math.abs(L-m);K<$&&($=K,O=I)}),O};function p(m){s[m]?.scrollIntoView({behavior:Yn(),block:"nearest",inline:"start"})}let k=0;const C=()=>{k=0;const m=d(),O=e.scrollLeft<=2,$=e.scrollLeft>=o()-2;i.hidden=!m,r.disabled=!m||O,l.disabled=!m||$},E=()=>{k||(k=requestAnimationFrame(C))};r.addEventListener("click",()=>p(Math.max(f()-1,0))),l.addEventListener("click",()=>p(Math.min(f()+1,s.length-1))),e.addEventListener("scroll",E,{passive:!0}),e.addEventListener("keydown",m=>{if(m.key!=="ArrowLeft"&&m.key!=="ArrowRight")return;m.preventDefault();const O=m.key==="ArrowRight"?1:-1,$=Math.min(Math.max(f()+O,0),s.length-1);p($)}),window.addEventListener("resize",E),s.forEach((m,O)=>{m.id||=`product-gallery-${n+1}-slide-${O+1}`}),requestAnimationFrame(C)})},$d=t=>{const e=Array.from(t.querySelectorAll("#fabFilter .chip")),n=Array.from(t.querySelectorAll("#fabGrid .fabric")),s=Array.from(t.querySelectorAll("[data-filter-link]"));let i=null,a=null,r=null;const l=E=>{const m=t.querySelector(`#${CSS.escape(E)}`);if(!m)return null;const O=m.querySelector(".detail-copy"),$=m.querySelector(".detail-photo"),x=O?.querySelector("h3")?.textContent?.trim();return!O||!x?null:{target:m,detail:O,photo:$,title:x}},d=E=>{window.TrekkiForm?.setSelectionContext("Выбранная ткань",E,{product:"Подбор ткани / материала",submitLabel:"Отправить заявку по выбранной ткани"})},o=E=>{if(!(!a||a.hidden)){if(a.classList.remove("is-open"),a.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("has-fabric-modal-open"),i){i.classList.remove("is-selected"),i.setAttribute("aria-expanded","false");const m=i.querySelector(".fabric-go");m&&(m.textContent="Смотреть описание")}i=null,window.setTimeout(()=>{a&&!a.classList.contains("is-open")&&(a.hidden=!0)},260),E&&r instanceof HTMLElement&&r.focus()}},f=()=>{a=document.createElement("div"),a.className="fabric-detail-modal",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-hidden","true"),a.setAttribute("aria-labelledby","fabricRowTitle"),a.innerHTML=['<div class="fabric-detail-dialog">','<div class="fabric-row-photo"></div>','<div class="fabric-row-copy">','<div class="fabric-row-head">',"<div>",'<span class="kicker">Описание ткани</span>','<h2 id="fabricRowTitle"></h2>',"</div>",'<button class="fabric-row-close" type="button" aria-label="Свернуть описание">×</button>',"</div>",'<div class="fabric-row-content"></div>','<div class="fabric-row-actions">','<a class="btn" href="#contact" data-fabric-contact>Подобрать эту ткань</a>','<button class="btn ghost fabric-row-collapse" type="button">Свернуть</button>',"</div>","</div>","</div>"].join(""),a.addEventListener("click",E=>{E.target===a&&o(!0)}),a.querySelector(".fabric-row-close")?.addEventListener("click",()=>o(!0)),a.querySelector(".fabric-row-collapse")?.addEventListener("click",()=>o(!0)),a.querySelector("[data-fabric-contact]")?.addEventListener("click",()=>{const E=i?.getAttribute("href")?.slice(1);if(!E)return;const m=l(E);m&&d(m.title),o(!1)}),document.addEventListener("keydown",E=>{E.key==="Escape"&&a&&!a.hidden&&o(!0)}),document.body.append(a)},p=(E,m={})=>{const O=l(E),$=t.querySelector(`#fabGrid .fabric[href="#${CSS.escape(E)}"]`);if(!O||!$||(a||f(),!a))return;if(i===$&&!a.hidden&&!m.forceOpen){o(!0);return}if(r=document.activeElement,i&&i!==$){i.classList.remove("is-selected"),i.setAttribute("aria-expanded","false");const et=i.querySelector(".fabric-go");et&&(et.textContent="Смотреть описание")}i=$,i.classList.add("is-selected"),i.setAttribute("aria-expanded","true");const x=i.querySelector(".fabric-go");x&&(x.textContent="Описание открыто"),d(O.title);const I=a.querySelector("#fabricRowTitle");I&&(I.textContent=O.title);const L=a.querySelector(".fabric-row-photo");L&&(L.replaceChildren(),O.photo&&L.append(O.photo.cloneNode(!0)));const K=a.querySelector(".fabric-row-content");K&&K.replaceChildren(O.detail.cloneNode(!0)),a.hidden=!1,a.setAttribute("aria-hidden","false"),document.documentElement.classList.add("has-fabric-modal-open"),requestAnimationFrame(()=>{a?.classList.add("is-open"),a?.querySelector(".fabric-row-close")?.focus({preventScroll:!0})}),m.scrollCard&&$.scrollIntoView({behavior:Yn(),block:"center"}),history.replaceState(null,"",`#${E}`)},k=E=>{e.forEach(m=>{const O=m.dataset.f===E;m.classList.toggle("active",O),m.setAttribute("aria-pressed",O?"true":"false")}),n.forEach(m=>{const O=m.dataset.cat||"";m.style.display=E==="all"||O.includes(E)?"":"none"}),i&&i.style.display==="none"&&o(!1)};e.forEach(E=>E.addEventListener("click",()=>k(E.dataset.f||"all"))),s.forEach(E=>{E.addEventListener("click",m=>{m.preventDefault(),k(E.dataset.filterLink||"all"),t.querySelector("#short")?.scrollIntoView({behavior:Yn(),block:"start"})})}),document.documentElement.classList.add("has-fabric-row"),n.forEach(E=>{E.setAttribute("aria-expanded","false"),E.addEventListener("click",m=>{m.preventDefault();const O=E.getAttribute("href")?.slice(1);O&&p(O)})}),t.querySelectorAll('a[href^="#fabric-"]').forEach(E=>{E.closest("#fabGrid")||E.addEventListener("click",m=>{const O=E.getAttribute("href")?.slice(1);!O||!l(O)||(m.preventDefault(),p(O,{forceOpen:!0}))})});const C=()=>{location.hash.startsWith("#fabric-")&&p(location.hash.slice(1),{forceOpen:!0})};window.addEventListener("hashchange",C),C()},Dd=(t,e)=>{Md(e),zd(e),t==="home"&&(Od(e),Fd(e),Id(e)),t==="fabrics"&&$d(e),t==="printing"&&Pd(e),t==="future-items"&&Rd(e),location.hash&&requestAnimationFrame(()=>{document.getElementById(location.hash.slice(1))?.scrollIntoView({block:"start"})})},Nd={id:"main"},jd=["innerHTML"],qd=wn({__name:"App",props:{pageId:{}},setup(t){const e=t,n=gs(()=>ra[Ad(e.pageId)]),s=ht(null);return _n(async()=>{await cs(),s.value&&Dd(n.value.id,s.value)}),(i,a)=>(bt(),Wt(gt,null,[a[0]||(a[0]=w("a",{class:"skip-link",href:"#main"},"Пропустить к содержимому",-1)),n.value.layout==="home"?(bt(),Wn(cd,{key:0})):(bt(),Wn(gd,{key:1})),w("main",Nd,[w("div",{ref_key:"contentRoot",ref:s,innerHTML:n.value.content},null,8,jd),yt(ed,{config:n.value.form},null,8,["config"])]),yt(yd)],64))}}),Vd=()=>{const t=document.getElementById("app");t&&Ol(qd,{pageId:t.dataset.page}).mount(t)};export{Vd as m};
