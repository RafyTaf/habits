(()=>{var xx=Object.create;var ap=Object.defineProperty;var vx=Object.getOwnPropertyDescriptor;var wx=Object.getOwnPropertyNames;var kx=Object.getPrototypeOf,Sx=Object.prototype.hasOwnProperty;var Ue=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(n){throw a=[n],n}};var pa=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var Nx=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of wx(e))!Sx.call(t,l)&&l!==a&&ap(t,l,{get:()=>e[l],enumerable:!(n=vx(e,l))||n.enumerable});return t};var xt=(t,e,a)=>(a=t!=null?xx(kx(t)):{},Nx(e||!t||!t.__esModule?ap(a,"default",{value:t,enumerable:!0}):a,t));var gp=pa(X=>{"use strict";var Pc=Symbol.for("react.transitional.element"),Cx=Symbol.for("react.portal"),Tx=Symbol.for("react.fragment"),Ex=Symbol.for("react.strict_mode"),zx=Symbol.for("react.profiler"),Dx=Symbol.for("react.consumer"),Ax=Symbol.for("react.context"),Mx=Symbol.for("react.forward_ref"),Ox=Symbol.for("react.suspense"),Bx=Symbol.for("react.memo"),rp=Symbol.for("react.lazy"),_x=Symbol.for("react.activity"),Rx=Symbol.for("react.view_transition"),np=Symbol.iterator;function Lx(t){return t===null||typeof t!="object"?null:(t=np&&t[np]||t["@@iterator"],typeof t=="function"?t:null)}var sp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},cp=Object.assign,up={};function Jl(t,e,a){this.props=t,this.context=e,this.refs=up,this.updater=a||sp}Jl.prototype.isReactComponent={};Jl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Jl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function dp(){}dp.prototype=Jl.prototype;function tu(t,e,a){this.props=t,this.context=e,this.refs=up,this.updater=a||sp}var eu=tu.prototype=new dp;eu.constructor=tu;cp(eu,Jl.prototype);eu.isPureReactComponent=!0;var lp=Array.isArray;function $c(){}var Et={H:null,A:null,T:null,S:null},fp=Object.prototype.hasOwnProperty;function au(t,e,a){var n=a.ref;return{$$typeof:Pc,type:t,key:e,ref:n!==void 0?n:null,props:a}}function Hx(t,e){return au(t.type,e,t.props)}function nu(t){return typeof t=="object"&&t!==null&&t.$$typeof===Pc}function Fx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var ip=/\/+/g;function Wc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Fx(""+t.key):e.toString(36)}function Ux(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then($c,$c):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Zl(t,e,a,n,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Pc:case Cx:o=!0;break;case rp:return o=t._init,Zl(o(t._payload),e,a,n,l)}}if(o)return l=l(t),o=n===""?"."+Wc(t,0):n,lp(l)?(a="",o!=null&&(a=o.replace(ip,"$&/")+"/"),Zl(l,e,a,"",function(c){return c})):l!=null&&(nu(l)&&(l=Hx(l,a+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(ip,"$&/")+"/")+o)),e.push(l)),1;o=0;var r=n===""?".":n+":";if(lp(t))for(var s=0;s<t.length;s++)n=t[s],i=r+Wc(n,s),o+=Zl(n,e,a,i,l);else if(s=Lx(t),typeof s=="function")for(t=s.call(t),s=0;!(n=t.next()).done;)n=n.value,i=r+Wc(n,s++),o+=Zl(n,e,a,i,l);else if(i==="object"){if(typeof t.then=="function")return Zl(Ux(t),e,a,n,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function Br(t,e,a){if(t==null)return t;var n=[],l=0;return Zl(t,n,"","",function(i){return e.call(a,i,l++)}),n}function Yx(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var op=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function pp(t){var e=Et.T,a={};a.types=e!==null?e.types:null,Et.T=a;try{var n=t(),l=Et.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then($c,op)}catch(i){op(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),Et.T=e}}function mp(t){var e=Et.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else pp(mp.bind(null,t))}var jx={map:Br,forEach:function(t,e,a){Br(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Br(t,function(){e++}),e},toArray:function(t){return Br(t,function(e){return e})||[]},only:function(t){if(!nu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};X.Activity=_x;X.Children=jx;X.Component=Jl;X.Fragment=Tx;X.Profiler=zx;X.PureComponent=tu;X.StrictMode=Ex;X.Suspense=Ox;X.ViewTransition=Rx;X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Et;X.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Et.H.useMemoCache(t)}};X.addTransitionType=mp;X.cache=function(t){return function(){return t.apply(null,arguments)}};X.cacheSignal=function(){return null};X.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=cp({},t.props),l=t.key;if(e!=null)for(i in e.key!==void 0&&(l=""+e.key),e)!fp.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var o=Array(i),r=0;r<i;r++)o[r]=arguments[r+2];n.children=o}return au(t.type,l,n)};X.createContext=function(t){return t={$$typeof:Ax,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Dx,_context:t},t};X.createElement=function(t,e,a){var n,l={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)fp.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=e[n]);var o=arguments.length-2;if(o===1)l.children=a;else if(1<o){for(var r=Array(o),s=0;s<o;s++)r[s]=arguments[s+2];l.children=r}if(t&&t.defaultProps)for(n in o=t.defaultProps,o)l[n]===void 0&&(l[n]=o[n]);return au(t,i,l)};X.createRef=function(){return{current:null}};X.forwardRef=function(t){return{$$typeof:Mx,render:t}};X.isValidElement=nu;X.lazy=function(t){return{$$typeof:rp,_payload:{_status:-1,_result:t},_init:Yx}};X.memo=function(t,e){return{$$typeof:Bx,type:t,compare:e===void 0?null:e}};X.startTransition=pp;X.unstable_useCacheRefresh=function(){return Et.H.useCacheRefresh()};X.use=function(t){return Et.H.use(t)};X.useActionState=function(t,e,a){return Et.H.useActionState(t,e,a)};X.useCallback=function(t,e){return Et.H.useCallback(t,e)};X.useContext=function(t){return Et.H.useContext(t)};X.useDebugValue=function(){};X.useDeferredValue=function(t,e){return Et.H.useDeferredValue(t,e)};X.useEffect=function(t,e){return Et.H.useEffect(t,e)};X.useEffectEvent=function(t){return Et.H.useEffectEvent(t)};X.useId=function(){return Et.H.useId()};X.useImperativeHandle=function(t,e,a){return Et.H.useImperativeHandle(t,e,a)};X.useInsertionEffect=function(t,e){return Et.H.useInsertionEffect(t,e)};X.useLayoutEffect=function(t,e){return Et.H.useLayoutEffect(t,e)};X.useMemo=function(t,e){return Et.H.useMemo(t,e)};X.useOptimistic=function(t,e){return Et.H.useOptimistic(t,e)};X.useReducer=function(t,e,a){return Et.H.useReducer(t,e,a)};X.useRef=function(t){return Et.H.useRef(t)};X.useState=function(t){return Et.H.useState(t)};X.useSyncExternalStore=function(t,e,a){return Et.H.useSyncExternalStore(t,e,a)};X.useTransition=function(){return Et.H.useTransition()};X.version="19.3.1"});var ta=pa((t4,hp)=>{"use strict";hp.exports=gp()});var Tp=pa(Ot=>{"use strict";function ru(t,e){var a=t.length;t.push(e);t:for(;0<a;){var n=a-1>>>1,l=t[n];if(0<_r(l,e))t[n]=e,t[a]=l,a=n;else break t}}function Sa(t){return t.length===0?null:t[0]}function Lr(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var n=0,l=t.length,i=l>>>1;n<i;){var o=2*(n+1)-1,r=t[o],s=o+1,c=t[s];if(0>_r(r,a))s<l&&0>_r(c,r)?(t[n]=c,t[s]=a,n=s):(t[n]=r,t[o]=a,n=o);else if(s<l&&0>_r(c,a))t[n]=c,t[s]=a,n=s;else break t}}return e}function _r(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Ot.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(bp=performance,Ot.unstable_now=function(){return bp.now()}):(lu=Date,yp=lu.now(),Ot.unstable_now=function(){return lu.now()-yp});var bp,lu,yp,Ka=[],vn=[],qx=1,ea=null,be=3,su=!1,oo=!1,ro=!1,cu=!1,wp=typeof setTimeout=="function"?setTimeout:null,kp=typeof clearTimeout=="function"?clearTimeout:null,xp=typeof setImmediate<"u"?setImmediate:null;function Rr(t){for(var e=Sa(vn);e!==null;){if(e.callback===null)Lr(vn);else if(e.startTime<=t)Lr(vn),e.sortIndex=e.expirationTime,ru(Ka,e);else break;e=Sa(vn)}}function uu(t){if(ro=!1,Rr(t),!oo)if(Sa(Ka)!==null)oo=!0,Wl||(Wl=!0,Il());else{var e=Sa(vn);e!==null&&du(uu,e.startTime-t)}}var Wl=!1,so=-1,Sp=5,Np=-1;function Cp(){return cu?!0:!(Ot.unstable_now()-Np<Sp)}function iu(){if(cu=!1,Wl){var t=Ot.unstable_now();Np=t;var e=!0;try{t:{oo=!1,ro&&(ro=!1,kp(so),so=-1),su=!0;var a=be;try{e:{for(Rr(t),ea=Sa(Ka);ea!==null&&!(ea.expirationTime>t&&Cp());){var n=ea.callback;if(typeof n=="function"){ea.callback=null,be=ea.priorityLevel;var l=n(ea.expirationTime<=t);if(t=Ot.unstable_now(),typeof l=="function"){ea.callback=l,Rr(t),e=!0;break e}ea===Sa(Ka)&&Lr(Ka),Rr(t)}else Lr(Ka);ea=Sa(Ka)}if(ea!==null)e=!0;else{var i=Sa(vn);i!==null&&du(uu,i.startTime-t),e=!1}}break t}finally{ea=null,be=a,su=!1}e=void 0}}finally{e?Il():Wl=!1}}}var Il;typeof xp=="function"?Il=function(){xp(iu)}:typeof MessageChannel<"u"?(ou=new MessageChannel,vp=ou.port2,ou.port1.onmessage=iu,Il=function(){vp.postMessage(null)}):Il=function(){wp(iu,0)};var ou,vp;function du(t,e){so=wp(function(){t(Ot.unstable_now())},e)}Ot.unstable_IdlePriority=5;Ot.unstable_ImmediatePriority=1;Ot.unstable_LowPriority=4;Ot.unstable_NormalPriority=3;Ot.unstable_Profiling=null;Ot.unstable_UserBlockingPriority=2;Ot.unstable_cancelCallback=function(t){t.callback=null};Ot.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Sp=0<t?Math.floor(1e3/t):5};Ot.unstable_getCurrentPriorityLevel=function(){return be};Ot.unstable_next=function(t){switch(be){case 1:case 2:case 3:var e=3;break;default:e=be}var a=be;be=e;try{return t()}finally{be=a}};Ot.unstable_requestPaint=function(){cu=!0};Ot.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=be;be=t;try{return e()}finally{be=a}};Ot.unstable_scheduleCallback=function(t,e,a){var n=Ot.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,t={id:qx++,callback:e,priorityLevel:t,startTime:a,expirationTime:l,sortIndex:-1},a>n?(t.sortIndex=a,ru(vn,t),Sa(Ka)===null&&t===Sa(vn)&&(ro?(kp(so),so=-1):ro=!0,du(uu,a-n))):(t.sortIndex=l,ru(Ka,t),oo||su||(oo=!0,Wl||(Wl=!0,Il()))),t};Ot.unstable_shouldYield=Cp;Ot.unstable_wrapCallback=function(t){var e=be;return function(){var a=be;be=e;try{return t.apply(this,arguments)}finally{be=a}}}});var zp=pa((a4,Ep)=>{"use strict";Ep.exports=Tp()});var Mp=pa(ye=>{"use strict";var Gx=ta();function Ap(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function wn(){}var we={d:{f:wn,r:function(){throw Error(Ap(522))},D:wn,C:wn,L:wn,m:wn,X:wn,S:wn,M:wn},p:0,findDOMNode:null},Vx=Symbol.for("react.portal"),Qx=Symbol.for("react.recoverable"),Dp=Symbol.for("react.optimistic_key");function Xx(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vx,key:n==null?null:n===Dp?Dp:""+n,children:t,containerInfo:e,implementation:a}}var co=Gx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hr(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=we;ye.browser=function(t){return{$$typeof:Qx,_reason:t}};ye.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Ap(299));return Xx(t,e,null,a)};ye.flushSync=function(t){var e=co.T,a=we.p;try{if(co.T=null,we.p=2,t)return t()}finally{co.T=e,we.p=a,we.d.f()}};ye.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,we.d.C(t,e))};ye.prefetchDNS=function(t){typeof t=="string"&&we.d.D(t)};ye.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Hr(a,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?we.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&we.d.X(t,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};ye.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Hr(e.as,e.crossOrigin);we.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&we.d.M(t)};ye.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Hr(a,e.crossOrigin);we.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};ye.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Hr(e.as,e.crossOrigin);we.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else we.d.m(t)};ye.requestFormReset=function(t){we.d.r(t)};ye.unstable_batchedUpdates=function(t,e){return t(e)};ye.useFormState=function(t,e,a){return co.H.useFormState(t,e,a)};ye.useFormStatus=function(){return co.H.useHostTransitionStatus()};ye.version="19.3.1"});var _p=pa((l4,Bp)=>{"use strict";function Op(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Op)}catch(t){console.error(t)}}Op(),Bp.exports=Mp()});var vb=pa(yc=>{"use strict";var Pt=zp(),xg=ta(),Kx=_p();function D(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function vg(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wo(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function wg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function kg(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Rp(t){if(Wo(t)!==t)throw Error(D(188))}function Zx(t){var e=t.alternate;if(!e){if(e=Wo(t),e===null)throw Error(D(188));return e!==t?null:t}for(var a=t,n=e;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return Rp(l),t;if(i===n)return Rp(l),e;i=i.sibling}throw Error(D(188))}if(a.return!==n.return)a=l,n=i;else{for(var o=!1,r=l.child;r;){if(r===a){o=!0,a=l,n=i;break}if(r===n){o=!0,n=l,a=i;break}r=r.sibling}if(!o){for(r=i.child;r;){if(r===a){o=!0,a=i,n=l;break}if(r===n){o=!0,n=i,a=l;break}r=r.sibling}if(!o)throw Error(D(189))}}if(a.alternate!==n)throw Error(D(190))}if(a.tag!==3)throw Error(D(188));return a.stateNode.current===a?t:e}function Sg(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Sg(t),e!==null)return e;t=t.sibling}return null}function _e(t,e,a,n,l,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,l,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&_e(t.child,e,a,n,l,i))return!0;t=t.sibling}return!1}function zl(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function Lp(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function Ng(t){var e=[null,null],a=zl(t);return a===null||Cg(e,t,a.child,{foundSelf:!1}),e}function Cg(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Cg(t,e,a.child,n))return!0;a=a.sibling}return!1}function $t(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(D(559))}}var li=null,Gu=null;function Jx(t,e,a){return t===a?!0:t===e?(li=t,!0):!1}function Ix(t,e,a){return t===a?(Gu=t,!1):t===e?(Gu!==null&&(li=t),!0):!1}function Hp(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Vu(t,e,a){for(var n=0,l=t;l;l=a(l))n++;l=0;for(var i=e;i;i=a(i))l++;for(;0<n-l;)t=a(t),n--;for(;0<l-n;)e=a(e),l--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var Ct=Object.assign,Wx=Symbol.for("react.element"),Fr=Symbol.for("react.transitional.element"),bo=Symbol.for("react.portal"),ii=Symbol.for("react.fragment"),Tg=Symbol.for("react.strict_mode"),Qu=Symbol.for("react.profiler"),Eg=Symbol.for("react.consumer"),Da=Symbol.for("react.context"),tf=Symbol.for("react.forward_ref"),Xu=Symbol.for("react.suspense"),Ku=Symbol.for("react.suspense_list"),ef=Symbol.for("react.memo"),Cn=Symbol.for("react.lazy"),Zu=Symbol.for("react.activity"),$x=Symbol.for("react.legacy_hidden"),Px=Symbol.for("react.memo_cache_sentinel"),Ju=Symbol.for("react.view_transition"),tv=Symbol.for("react.recoverable"),Fp=Symbol.iterator;function uo(t){return t===null||typeof t!="object"?null:(t=Fp&&t[Fp]||t["@@iterator"],typeof t=="function"?t:null)}var ev=Symbol.for("react.client.reference");function Iu(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ev?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ii:return"Fragment";case Qu:return"Profiler";case Tg:return"StrictMode";case Xu:return"Suspense";case Ku:return"SuspenseList";case Zu:return"Activity";case Ju:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case bo:return"Portal";case Da:return t.displayName||"Context";case Eg:return(t._context.displayName||"Context")+".Consumer";case tf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ef:return e=t.displayName||null,e!==null?e:Iu(t.type)||"Memo";case Cn:e=t._payload,t=t._init;try{return Iu(t(e))}catch{}}return null}var yo=Array.isArray,V=xg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pt=Kx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gl={pending:!1,data:null,method:null,action:null},Wu=[],oi=-1;function La(t){return{current:t}}function ue(t){0>oi||(t.current=Wu[oi],Wu[oi]=null,oi--)}function At(t,e){oi++,Wu[oi]=t.current,t.current=e}var Ba=La(null),Ro=La(null),_n=La(null),Ns=La(null);function Cs(t,e){switch(At(_n,e),At(Ro,t),At(Ba,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?$m(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=$m(e),t=Jh(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ue(Ba),At(Ba,t)}function Ti(){ue(Ba),ue(Ro),ue(_n)}function $u(t){var e=t.memoizedState;e!==null&&(Li._currentValue=e.memoizedState,At(Ns,t)),e=Ba.current;var a=Jh(e,t.type);e!==a&&(At(Ro,t),At(Ba,a))}function Ts(t){Ro.current===t&&(ue(Ba),ue(Ro)),Ns.current===t&&(ue(Ns),Li._currentValue=gl)}var fu,Up;function Sn(t){if(fu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);fu=e&&e[1]||"",Up=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fu+t+Up}var pu=!1;function mu(t,e){if(!t||pu)return"";pu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(S){var u=S}Reflect.construct(t,[],h)}else{try{h.call()}catch(S){u=S}h=!1;try{var b=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(b!==void 0?Object.defineProperty(t.prototype,"props",b):delete t.prototype.props)}}}else{try{throw Error()}catch(S){u=S}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(S){if(S&&u&&typeof S.stack=="string")return[S.stack,u.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),o=i[0],r=i[1];if(o&&r){var s=o.split(`
`),c=r.split(`
`);for(l=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(n===s.length||l===c.length)for(n=s.length-1,l=c.length-1;1<=n&&0<=l&&s[n]!==c[l];)l--;for(;1<=n&&0<=l;n--,l--)if(s[n]!==c[l]){if(n!==1||l!==1)do if(n--,l--,0>l||s[n]!==c[l]){var g=`
`+s[n].replace(" at new "," at ");return t.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",t.displayName)),g}while(1<=n&&0<=l);break}}}finally{pu=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Sn(a):""}function av(t,e){switch(t.tag){case 26:case 27:case 5:return Sn(t.type);case 16:return Sn("Lazy");case 13:return t.child!==e&&e!==null?Sn("Suspense Fallback"):Sn("Suspense");case 19:return Sn("SuspenseList");case 0:case 15:return mu(t.type,!1);case 11:return mu(t.type.render,!1);case 1:return mu(t.type,!0);case 31:return Sn("Activity");case 30:return Sn("ViewTransition");default:return""}}function Yp(t){try{var e="",a=null;do e+=av(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Pu=Object.prototype.hasOwnProperty,af=Pt.unstable_scheduleCallback,gu=Pt.unstable_cancelCallback,nv=Pt.unstable_shouldYield,lv=Pt.unstable_requestPaint,Qe=Pt.unstable_now,iv=Pt.unstable_getCurrentPriorityLevel,zg=Pt.unstable_ImmediatePriority,Dg=Pt.unstable_UserBlockingPriority,Es=Pt.unstable_NormalPriority,ov=Pt.unstable_LowPriority,Ag=Pt.unstable_IdlePriority,rv=Pt.log,sv=Pt.unstable_setDisableYieldValue,$o=null,Xe=null;function zn(t){if(typeof rv=="function"&&sv(t),Xe&&typeof Xe.setStrictMode=="function")try{Xe.setStrictMode($o,t)}catch{}}var Ke=Math.clz32?Math.clz32:dv,cv=Math.log,uv=Math.LN2;function dv(t){return t>>>=0,t===0?32:31-(cv(t)/uv|0)|0}var Ur=256,Yr=262144,jr=4194304;function ul(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ps(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var l=0,i=t.suspendedLanes,o=t.pingedLanes;t=t.warmLanes;var r=n&134217727;return r!==0?(n=r&~i,n!==0?l=ul(n):(o&=r,o!==0?l=ul(o):a||(a=r&~t,a!==0&&(l=ul(a))))):(r=n&~i,r!==0?l=ul(r):o!==0?l=ul(o):a||(a=n&~t,a!==0&&(l=ul(a)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:l}function Po(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Mg(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Ke(a),l=1<<n;e|=t[n],a&=~l}return e}function fv(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Og(){var t=jr;return jr<<=1,(jr&62914560)===0&&(jr=4194304),t}function hu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function tr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function pv(t,e,a,n,l,i){var o=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var r=t.entanglements,s=t.expirationTimes,c=t.hiddenUpdates;for(a=o&~a;0<a;){var g=31-Ke(a),h=1<<g;r[g]=0,s[g]=-1;var u=c[g];if(u!==null)for(c[g]=null,g=0;g<u.length;g++){var b=u[g];b!==null&&(b.lane&=-536870913)}a&=~h}n!==0&&Bg(t,n,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(o&~e))}function Bg(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Ke(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function _g(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Ke(a),l=1<<n;l&e|t[n]&e&&(t[n]|=e),a&=~l}}function Rg(t,e){var a=e&-e;return a=(a&42)!==0?1:nf(a),(a&(t.suspendedLanes|e))!==0?0:a}function nf(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lf(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Lg(){var t=pt.p;return t!==0?t:(t=window.event,t===void 0?32:bb(t.type))}function jp(t,e){var a=pt.p;try{return pt.p=t,e()}finally{pt.p=a}}var rn=Math.random().toString(36).slice(2),se="__reactFiber$"+rn,Re="__reactProps$"+rn,Ui="__reactContainer$"+rn,qp="__reactEvents$"+rn,mv="__reactListeners$"+rn,gv="__reactHandles$"+rn,Gp="__reactResources$"+rn,er="__reactMarker$"+rn,zs="__reactLoad$"+rn;function tc(t){delete t[se],delete t[Re],delete t[mv],delete t[gv]}function pl(t){var e;if(e=t[se])return e;for(var a=t.parentNode;a;){if(e=a[Ui]||a[se]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=og(t);t!==null;){if(a=t[se])return a;t=og(t)}return e}t=a,a=t.parentNode}return null}function Yi(t){if(t=t[se]||t[Ui]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function xo(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(D(33))}function hi(t){var e=t[Gp];return e||(e=t[Gp]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(t){t[er]=!0}function Hg(t){t[zs]=void 0}var Fg=new Set,Ug={};function Dl(t,e){Ei(t,e),Ei(t+"Capture",e)}function Ei(t,e){for(Ug[t]=e,t=0;t<e.length;t++)Fg.add(e[t])}var hv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vp={},Qp={};function bv(t){return Pu.call(Qp,t)?!0:Pu.call(Vp,t)?!1:hv.test(t)?Qp[t]=!0:(Vp[t]=!0,!1)}var st=!1;function Xp(){var t=st;return st=!1,t}function is(t,e,a){if(bv(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function qr(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function Za(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function je(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function yv(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function td(t){if(!t._valueTracker){var e=Yg(t)?"checked":"value";t._valueTracker=yv(t,e,""+t[e])}}function jg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=Yg(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var xv=/[\n"\\]/g;function oa(t){return t.replace(xv,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ed(t,e,a,n,l,i,o,r){t.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.type=o:t.removeAttribute("type"),e!=null?o==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+je(e)):t.value!==""+je(e)&&(t.value=""+je(e)):o!=="submit"&&o!=="reset"||t.removeAttribute("value"),e!=null?o==="number"&&t.value==e?bu(t,je(t.value)):bu(t,je(e)):a!=null?bu(t,je(a)):n!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.name=""+je(r):t.removeAttribute("name")}function qg(t,e,a,n,l,i,o,r){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){td(t);return}a=a!=null?""+je(a):"",e=e!=null?""+je(e):a,r||e===t.value||(t.value=e),t.defaultValue=e}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=r?t.checked:!!n,t.defaultChecked=!!n,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.name=o),td(t)}function bu(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function bi(t,e,a,n){if(t=t.options,e){e={};for(var l=0;l<a.length;l++)e["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=e.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&n&&(t[a].defaultSelected=!0)}else{for(a=""+je(a),e=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,n&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Gg(t,e,a){if(e!=null&&(e=""+je(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+je(a):""}function Vg(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(D(92));if(yo(n)){if(1<n.length)throw Error(D(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=je(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),td(t)}function zi(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var vv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kp(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||vv.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Qg(t,e,a){if(e!=null&&typeof e!="object")throw Error(D(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",st=!0);for(var l in e)n=e[l],e.hasOwnProperty(l)&&a[l]!==n&&(Kp(t,l,n),st=!0)}else for(var i in e)e.hasOwnProperty(i)&&Kp(t,i,e[i])}function of(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function os(t){return kv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Aa(){}var ad=null;function rf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ri=null,yi=null;function Zp(t){var e=Yi(t);if(e&&(t=e.stateNode)){var a=t[Re]||null;t:switch(t=e.stateNode,e.type){case"input":if(ed(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+oa(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var l=n[Re]||null;if(!l)throw Error(D(90));ed(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&jg(n)}break t;case"textarea":Gg(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&bi(t,!!a.multiple,e,!1)}}}var yu=!1;function Xg(t,e,a){if(yu)return t(e,a);yu=!0;try{var n=t(e);return n}finally{if(yu=!1,(ri!==null||yi!==null)&&(mc(),ri&&(e=ri,t=yi,yi=ri=null,Zp(e),t)))for(e=0;e<t.length;e++)Zp(t[e])}}function Lo(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Re]||null;if(n===null)return null;a=n[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(D(231,e,typeof a));return a}var tn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nd=!1;if(tn)try{$l={},Object.defineProperty($l,"passive",{get:function(){nd=!0}}),window.addEventListener("test",$l,$l),window.removeEventListener("test",$l,$l)}catch{nd=!1}var $l,Dn=null,sf=null,rs=null;function Kg(){if(rs)return rs;var t,e=sf,a=e.length,n,l="value"in Dn?Dn.value:Dn.textContent,i=l.length;for(t=0;t<a&&e[t]===l[t];t++);var o=a-t;for(n=1;n<=o&&e[a-n]===l[i-n];n++);return rs=l.slice(t,1<n?1-n:void 0)}function ss(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Gr(){return!0}function Jp(){return!1}function Ce(t){function e(a,n,l,i,o){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var r in t)t.hasOwnProperty(r)&&(a=t[r],this[r]=a?a(i):i[r]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Gr:Jp,this.isPropagationStopped=Jp,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gr)},persist:function(){},isPersistent:Gr}),e}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=Ce(Jn),ar=Ct({},Jn,{view:0,detail:0}),Sv=Ce(ar),xu,vu,fo,ac=Ct({},ar,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fo&&(fo&&t.type==="mousemove"?(xu=t.screenX-fo.screenX,vu=t.screenY-fo.screenY):vu=xu=0,fo=t),xu)},movementY:function(t){return"movementY"in t?t.movementY:vu}}),Ip=Ce(ac),Nv=Ct({},ac,{dataTransfer:0}),Cv=Ce(Nv),Tv=Ct({},ar,{relatedTarget:0}),wu=Ce(Tv),Ev=Ct({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0}),zv=Ce(Ev),Dv=Ct({},Jn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Av=Ce(Dv),Mv=Ct({},Jn,{data:0}),Wp=Ce(Mv),Ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_v={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_v[t])?!!e[t]:!1}function cf(){return Rv}var Lv=Ct({},ar,{key:function(t){if(t.key){var e=Ov[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ss(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Bv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cf,charCode:function(t){return t.type==="keypress"?ss(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ss(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hv=Ce(Lv),Fv=Ct({},ac,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$p=Ce(Fv),Uv=Ct({},Jn,{submitter:0}),Yv=Ce(Uv),jv=Ct({},ar,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cf}),qv=Ce(jv),Gv=Ct({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vv=Ce(Gv),Qv=Ct({},ac,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Xv=Ce(Qv),Kv=Ct({},Jn,{newState:0,oldState:0,source:0}),Zv=Ce(Kv),Jv=[9,13,27,32],uf=tn&&"CompositionEvent"in window,ko=null;tn&&"documentMode"in document&&(ko=document.documentMode);var Iv=tn&&"TextEvent"in window&&!ko,Zg=tn&&(!uf||ko&&8<ko&&11>=ko),Pp=" ",tm=!1;function Jg(t,e){switch(t){case"keyup":return Jv.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ig(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var si=!1;function Wv(t,e){switch(t){case"compositionend":return Ig(e);case"keypress":return e.which!==32?null:(tm=!0,Pp);case"textInput":return t=e.data,t===Pp&&tm?null:t;default:return null}}function $v(t,e){if(si)return t==="compositionend"||!uf&&Jg(t,e)?(t=Kg(),rs=sf=Dn=null,si=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zg&&e.locale!=="ko"?null:e.data;default:return null}}var Pv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Pv[t.type]:e==="textarea"}function Wg(t,e,a,n){ri?yi?yi.push(n):yi=[n]:ri=n,e=Is(e,"onChange"),0<e.length&&(a=new ec("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var So=null,Ho=null;function t5(t){Xh(t,0)}function nc(t){var e=xo(t);if(jg(e))return t}function am(t,e){if(t==="change")return e}var $g=!1;tn&&(tn?(Qr="oninput"in document,Qr||(ku=document.createElement("div"),ku.setAttribute("oninput","return;"),Qr=typeof ku.oninput=="function"),Vr=Qr):Vr=!1,$g=Vr&&(!document.documentMode||9<document.documentMode));var Vr,Qr,ku;function nm(){So&&(So.detachEvent("onpropertychange",Pg),Ho=So=null)}function Pg(t){if(t.propertyName==="value"&&nc(Ho)){var e=[];Wg(e,Ho,t,rf(t)),Xg(t5,e)}}function e5(t,e,a){t==="focusin"?(nm(),So=e,Ho=a,So.attachEvent("onpropertychange",Pg)):t==="focusout"&&nm()}function a5(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nc(Ho)}function n5(t,e){if(t==="click")return nc(e)}function l5(t,e){if(t==="input"||t==="change")return nc(e)}function i5(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Je=typeof Object.is=="function"?Object.is:i5;function Fo(t,e){if(Je(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Pu.call(e,l)||!Je(t[l],e[l]))return!1}return!0}function ld(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function im(t,e){var a=lm(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=lm(a)}}function t1(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?t1(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function e1(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=ld(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=ld(t.document)}return e}function df(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var o5=tn&&"documentMode"in document&&11>=document.documentMode,ci=null,id=null,No=null,od=!1;function om(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;od||ci==null||ci!==ld(n)||(n=ci,"selectionStart"in n&&df(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),No&&Fo(No,n)||(No=n,n=Is(id,"onSelect"),0<n.length&&(e=new ec("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=ci)))}function sl(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ui={animationend:sl("Animation","AnimationEnd"),animationiteration:sl("Animation","AnimationIteration"),animationstart:sl("Animation","AnimationStart"),transitionrun:sl("Transition","TransitionRun"),transitionstart:sl("Transition","TransitionStart"),transitioncancel:sl("Transition","TransitionCancel"),transitionend:sl("Transition","TransitionEnd")},Su={},a1={};tn&&(a1=document.createElement("div").style,"AnimationEvent"in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),"TransitionEvent"in window||delete ui.transitionend.transition);function Al(t){if(Su[t])return Su[t];if(!ui[t])return t;var e=ui[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in a1)return Su[t]=e[a];return t}var n1=Al("animationend"),l1=Al("animationiteration"),i1=Al("animationstart"),r5=Al("transitionrun"),s5=Al("transitionstart"),c5=Al("transitioncancel"),o1=Al("transitionend"),r1=new Map,rd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rd.push("scrollEnd");function xa(t,e){r1.set(t,e),Dl(e,[t])}var u5=0;function en(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=ya.identifierPrefix;var a=u5++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function rm(t){if(t==null||typeof t=="string")return t;var e=null,a=Ci;if(a!==null)for(var n=0;n<a.length;n++){var l=t[a[n]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function sn(t,e){return t=rm(t),e=rm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ds=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},na=[],di=0,ff=0;function lc(){for(var t=di,e=ff=di=0;e<t;){var a=na[e];na[e++]=null;var n=na[e];na[e++]=null;var l=na[e];na[e++]=null;var i=na[e];if(na[e++]=null,n!==null&&l!==null){var o=n.pending;o===null?l.next=l:(l.next=o.next,o.next=l),n.pending=l}i!==0&&s1(a,l,i)}}function ic(t,e,a,n){na[di++]=t,na[di++]=e,na[di++]=a,na[di++]=n,ff|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function pf(t,e,a,n){return ic(t,e,a,n),As(t)}function Ml(t,e){return ic(t,null,null,e),As(t)}function s1(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-Ke(a),t=i.hiddenUpdates,n=t[l],n===null?t[l]=[e]:n.push(e),e.lane=a|536870912),i):null}function As(t){if(50<_o)throw _o=0,ys=null,Error(D(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var fi={};function d5(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(t,e,a,n){return new d5(t,e,a,n)}function mf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function $a(t,e){var a=t.alternate;return a===null?(a=Oe(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function c1(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function cs(t,e,a,n,l,i){var o=0;if(n=t,typeof n=="function")mf(n)&&(o=1);else if(typeof n=="string")o=Hw(t,a,Ba.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(n){case Zu:return t=Oe(31,a,e,l),t.elementType=Zu,t.lanes=i,t;case ii:return hl(a.children,l,i,e);case Tg:o=8,l|=24;break;case Qu:return t=Oe(12,a,e,l|2),t.elementType=Qu,t.lanes=i,t;case Xu:return t=Oe(13,a,e,l),t.elementType=Xu,t.lanes=i,t;case Ku:return t=Oe(19,a,e,l),t.elementType=Ku,t.lanes=i,t;case $x:case Ju:return t=l|32,t=Oe(30,a,e,t),t.elementType=Ju,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Da:o=10;break t;case Eg:o=9;break t;case tf:o=11;break t;case ef:o=14;break t;case Cn:o=16,n=null;break t}o=29,a=Error(D(130,t===null?"null":typeof t,"")),n=null}return e=Oe(o,a,e,l),e.elementType=t,e.type=n,e.lanes=i,e}function hl(t,e,a,n){return t=Oe(7,t,n,e),t.lanes=a,t}function Nu(t,e,a){return t=Oe(6,t,null,e),t.lanes=a,t}function u1(t){var e=Oe(18,null,null,0);return e.stateNode=t,e}function Cu(t,e,a){return e=Oe(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var sm=new WeakMap;function ra(t,e){if(typeof t=="object"&&t!==null){var a=sm.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Yp(e)},sm.set(t,e),e)}return{value:t,source:e,stack:Yp(e)}}var pi=[],mi=0,Ms=null,Uo=0,la=[],ia=0,Vn=null,Ma=1,Oa="";function Ia(t,e){pi[mi++]=Uo,pi[mi++]=Ms,Ms=t,Uo=e}function d1(t,e,a){la[ia++]=Ma,la[ia++]=Oa,la[ia++]=Vn,Vn=t;var n=Ma;t=Oa;var l=32-Ke(n)-1;n&=~(1<<l),a+=1;var i=32-Ke(e)+l;if(30<i){var o=l-l%5;i=(n&(1<<o)-1).toString(32),n>>=o,l-=o,Ma=1<<32-Ke(e)+l|a<<l|n,Oa=i+t}else Ma=1<<i|a<<l|n,Oa=t}function oc(t){t.return!==null&&(Ia(t,1),d1(t,1,0))}function gf(t){for(;t===Ms;)Ms=pi[--mi],pi[mi]=null,Uo=pi[--mi],pi[mi]=null;for(;t===Vn;)Vn=la[--ia],la[ia]=null,Oa=la[--ia],la[ia]=null,Ma=la[--ia],la[ia]=null}function f1(t,e){la[ia++]=Ma,la[ia++]=Oa,la[ia++]=Vn,Ma=e.id,Oa=e.overflow,Vn=t}var ie=null,Dt=null,P=!1,Rn=null,sa=!1,sd=Error(D(519));function Qn(t){var e=Error(D(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(ra(e,t)),sd}function cm(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[se]=t,e[Re]=n,a){case"dialog":et("cancel",e),et("close",e);break;case"iframe":case"object":case"embed":et("load",e);break;case"video":case"audio":for(a=0;a<Vo.length;a++)et(Vo[a],e);break;case"source":et("error",e);break;case"img":case"image":case"link":et("error",e),et("load",e);break;case"details":et("toggle",e);break;case"input":et("invalid",e),qg(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":et("invalid",e);break;case"textarea":et("invalid",e),Vg(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||Zh(e.textContent,a)?(n.popover!=null&&(et("beforetoggle",e),et("toggle",e)),n.onScroll!=null&&et("scroll",e),n.onScrollEnd!=null&&et("scrollend",e),n.onClick!=null&&(e.onclick=Aa),e=!0):e=!1,e||Qn(t,!0)}function Os(t){for(ie=t.return;ie;)switch(ie.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:ie=ie.return}}function Pl(t){if(t!==ie)return!1;if(!P)return Os(t),P=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Xd(t.type,t.memoizedProps)),a=!a),a&&Dt&&Qn(t),Os(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(D(317));Dt=ig(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(D(317));Dt=ig(t)}else e===27?(e=Dt,In(t.type)?(t=Id,Id=null,Dt=t):Dt=e):Dt=ie?ca(t.stateNode.nextSibling):null;return!0}function vl(){Dt=ie=null,P=!1}function Tu(){var t=Rn;return t!==null&&(Ae===null?Ae=t:Ae.push.apply(Ae,t),Rn=null),t}function Yo(t){Rn===null?Rn=[t]:Rn.push(t)}var cd=La(null),Ol=null,Wa=null;function An(t,e,a){At(cd,e._currentValue),e._currentValue=a}function Pa(t){t._currentValue=cd.current,ue(cd)}function us(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function ud(t,e,a,n){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var o=l.child;i=i.firstContext;t:for(;i!==null;){var r=i;i=l;for(var s=0;s<e.length;s++)if(r.context===e[s]){i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),us(i.return,a,t),n||(o=null);break t}i=r.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(D(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),us(o,a,t),o=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,o=l.alternate,o!==null&&(o.lanes|=a),us(l.return,a,t),o=l.child,o=o!==null?o.sibling:null):o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function wl(t,e,a,n){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(D(387));if(o=o.memoizedProps,o!==null){var r=l.type;Je(l.pendingProps.value,o.value)||(t!==null?t.push(r):t=[r])}}else if(l===Ns.current){if(o=l.alternate,o===null)throw Error(D(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Li):t=[Li])}l=l.return}return t!==null&&ud(e,t,a,n),e.flags|=262144,t!==null}function Bs(t){for(t=t.firstContext;t!==null;){if(!Je(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function kl(t){Ol=t,Wa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ce(t){return p1(Ol,t)}function Xr(t,e){return Ol===null&&kl(t),p1(t,e)}function p1(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Wa===null){if(t===null)throw Error(D(308));Wa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Wa=Wa.next=e;return a}var f5=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},p5=Pt.unstable_scheduleCallback,m5=Pt.unstable_NormalPriority,Xt={$$typeof:Da,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hf(){return{controller:new f5,data:new Map,refCount:0}}function nr(t){t.refCount--,t.refCount===0&&p5(m5,function(){t.controller.abort()})}function um(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var vo=null;function g5(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Co=null,dd=0,Sl=0,xi=null;function h5(t,e){if(Co===null){var a=Co=[];dd=0,Sl=Vf(),xi={status:"pending",value:void 0,then:function(n){a.push(n)}}}return dd++,e.then(dm,dm),e}function dm(){if(--dd===0&&(vo=null,Co!==null)){xi!==null&&(xi.status="fulfilled");var t=Co;Co=null,Sl=0,xi=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function b5(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<a.length;l++)(0,a[l])(e)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var fm=V.S;V.S=function(t,e){if(Mh=Qe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&h5(t,e),vo!==null)for(var a=Bi;a!==null;)um(a,vo),a=a.next;if(a=t.types,a!==null){for(var n=Bi;n!==null;)um(n,a),n=n.next;if(Sl!==0){n=vo,n===null&&(n=vo=[]);for(var l=0;l<a.length;l++){var i=a[l];n.indexOf(i)===-1&&n.push(i)}}}fm!==null&&fm(t,e)};var bl=La(null);function bf(){var t=bl.current;return t!==null?t:Nt.pooledCache}function ds(t,e){e===null?At(bl,bl.current):At(bl,e.pool)}function m1(){var t=bf();return t===null?null:{parent:Xt._currentValue,pool:t}}var ji=Error(D(460)),yf=Error(D(474)),rc=Error(D(542)),_s={then:function(){}};function pm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function g1(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Aa,Aa),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,gm(t),t===void 0&&!("reason"in e)?Error(D(600)):t;default:if(typeof e.status=="string")e.then(Aa,Aa);else{if(t=Nt,t!==null&&100<t.shellSuspendCounter)throw Error(D(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,gm(t),t}throw yl=e,ji}}function dl(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(yl=a,ji):a}}var yl=null;function mm(){if(yl===null)throw Error(D(459));var t=yl;return yl=null,t}function gm(t){if(t===ji||t===rc)throw Error(D(483))}var vi=null,jo=0;function Kr(t){var e=jo;return jo+=1,vi===null&&(vi=[]),g1(vi,t,e)}function kn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Zr(t,e){throw e.$$typeof===Wx?Error(D(525)):(t=Object.prototype.toString.call(e),Error(D(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function h1(t){function e(p,f){if(t){var m=p.deletions;m===null?(p.deletions=[f],p.flags|=16):m.push(f)}}function a(p,f){if(!t)return null;for(;f!==null;)e(p,f),f=f.sibling;return null}function n(p){for(var f=new Map;p!==null;)p.key===null?f.set(p.index,p):f.set(p.key,p),p=p.sibling;return f}function l(p,f){return p=$a(p,f),p.index=0,p.sibling=null,p}function i(p,f,m){return p.index=m,t?(m=p.alternate,m!==null?(m=m.index,m<f?(p.flags|=2,f):m):(p.flags|=134217730,f)):(p.flags|=1048576,f)}function o(p){return t&&p.alternate===null&&(p.flags|=134217730),p}function r(p,f,m,v){return f===null||f.tag!==6?(f=Nu(m,p.mode,v),f.return=p,f):(f=l(f,m),f.return=p,f)}function s(p,f,m,v){var T=m.type;return T===ii?(p=g(p,f,m.props.children,v,m.key),kn(p,m),p):f!==null&&(f.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Cn&&dl(T)===f.type)?(f=l(f,m.props),kn(f,m),f.return=p,f):(f=cs(m.type,m.key,m.props,null,p.mode,v),kn(f,m),f.return=p,f)}function c(p,f,m,v){return f===null||f.tag!==4||f.stateNode.containerInfo!==m.containerInfo||f.stateNode.implementation!==m.implementation?(f=Cu(m,p.mode,v),f.return=p,f):(f=l(f,m.children||[]),f.return=p,f)}function g(p,f,m,v,T){return f===null||f.tag!==7?(f=hl(m,p.mode,v,T),f.return=p,f):(f=l(f,m),f.return=p,f)}function h(p,f,m){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Nu(""+f,p.mode,m),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Fr:return m=cs(f.type,f.key,f.props,null,p.mode,m),kn(m,f),m.return=p,m;case bo:return f=Cu(f,p.mode,m),f.return=p,f;case Cn:return f=dl(f),h(p,f,m)}if(yo(f)||uo(f))return f=hl(f,p.mode,m,null),f.return=p,f;if(typeof f.then=="function")return h(p,Kr(f),m);if(f.$$typeof===Da)return h(p,Xr(p,f),m);Zr(p,f)}return null}function u(p,f,m,v){var T=f!==null?f.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return T!==null?null:r(p,f,""+m,v);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Fr:return m.key===T?s(p,f,m,v):null;case bo:return m.key===T?c(p,f,m,v):null;case Cn:return m=dl(m),u(p,f,m,v)}if(yo(m)||uo(m))return T!==null?null:g(p,f,m,v,null);if(typeof m.then=="function")return u(p,f,Kr(m),v);if(m.$$typeof===Da)return u(p,f,Xr(p,m),v);Zr(p,m)}return null}function b(p,f,m,v,T){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return p=p.get(m)||null,r(f,p,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Fr:return p=p.get(v.key===null?m:v.key)||null,s(f,p,v,T);case bo:return p=p.get(v.key===null?m:v.key)||null,c(f,p,v,T);case Cn:return v=dl(v),b(p,f,m,v,T)}if(yo(v)||uo(v))return p=p.get(m)||null,g(f,p,v,T,null);if(typeof v.then=="function")return b(p,f,m,Kr(v),T);if(v.$$typeof===Da)return b(p,f,m,Xr(f,v),T);Zr(f,v)}return null}function S(p,f,m,v){for(var T=null,A=null,k=f,z=f=0,O=null;k!==null&&z<m.length;z++){k.index>z?(O=k,k=null):O=k.sibling;var F=u(p,k,m[z],v);if(F===null){k===null&&(k=O);break}t&&k&&F.alternate===null&&e(p,k),f=i(F,f,z),A===null?T=F:A.sibling=F,A=F,k=O}if(z===m.length)return a(p,k),P&&Ia(p,z),T;if(k===null){for(;z<m.length;z++)k=h(p,m[z],v),k!==null&&(f=i(k,f,z),A===null?T=k:A.sibling=k,A=k);return P&&Ia(p,z),T}for(k=n(k);z<m.length;z++)O=b(k,p,z,m[z],v),O!==null&&(t&&(F=O.alternate,F!==null&&k.delete(F.key===null?z:F.key)),f=i(O,f,z),A===null?T=O:A.sibling=O,A=O);return t&&k.forEach(function(G){return e(p,G)}),P&&Ia(p,z),T}function C(p,f,m,v){if(m==null)throw Error(D(151));for(var T=null,A=null,k=f,z=f=0,O=null,F=m.next();k!==null&&!F.done;z++,F=m.next()){k.index>z?(O=k,k=null):O=k.sibling;var G=u(p,k,F.value,v);if(G===null){k===null&&(k=O);break}t&&k&&G.alternate===null&&e(p,k),f=i(G,f,z),A===null?T=G:A.sibling=G,A=G,k=O}if(F.done)return a(p,k),P&&Ia(p,z),T;if(k===null){for(;!F.done;z++,F=m.next())F=h(p,F.value,v),F!==null&&(f=i(F,f,z),A===null?T=F:A.sibling=F,A=F);return P&&Ia(p,z),T}for(k=n(k);!F.done;z++,F=m.next())F=b(k,p,z,F.value,v),F!==null&&(t&&(O=F.alternate,O!==null&&k.delete(O.key===null?z:O.key)),f=i(F,f,z),A===null?T=F:A.sibling=F,A=F);return t&&k.forEach(function(Z){return e(p,Z)}),P&&Ia(p,z),T}function E(p,f,m,v){if(typeof m=="object"&&m!==null&&m.type===ii&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Fr:t:{for(var T=m.key;f!==null;){if(f.key===T){if(T=m.type,T===ii){if(f.tag===7){a(p,f.sibling),v=l(f,m.props.children),kn(v,m),v.return=p,p=v;break t}}else if(f.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Cn&&dl(T)===f.type){a(p,f.sibling),v=l(f,m.props),kn(v,m),v.return=p,p=v;break t}a(p,f);break}else e(p,f);f=f.sibling}m.type===ii?(v=hl(m.props.children,p.mode,v,m.key),kn(v,m),v.return=p,p=v):(v=cs(m.type,m.key,m.props,null,p.mode,v),kn(v,m),v.return=p,p=v)}return o(p);case bo:t:{for(T=m.key;f!==null;){if(f.key===T)if(f.tag===4&&f.stateNode.containerInfo===m.containerInfo&&f.stateNode.implementation===m.implementation){a(p,f.sibling),v=l(f,m.children||[]),v.return=p,p=v;break t}else{a(p,f);break}else e(p,f);f=f.sibling}v=Cu(m,p.mode,v),v.return=p,p=v}return o(p);case Cn:return m=dl(m),E(p,f,m,v)}if(yo(m))return S(p,f,m,v);if(uo(m)){if(T=uo(m),typeof T!="function")throw Error(D(150));return m=T.call(m),C(p,f,m,v)}if(typeof m.then=="function")return E(p,f,Kr(m),v);if(m.$$typeof===Da)return E(p,f,Xr(p,m),v);Zr(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,f!==null&&f.tag===6?(a(p,f.sibling),v=l(f,m),v.return=p,p=v):(a(p,f),v=Nu(m,p.mode,v),v.return=p,p=v),o(p)):a(p,f)}return function(p,f,m,v){try{jo=0;var T=E(p,f,m,v);return vi=null,T}catch(k){if(k===ji||k===rc)throw k;var A=Oe(29,k,null,p.mode);return A.lanes=v,A.return=p,A}}}var Nl=h1(!0),b1=h1(!1),Tn=!1;function xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fd(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ln(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Hn(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(ft&2)!==0){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=As(t),s1(t,null,a),e}return ic(t,n,e,a),As(t)}function To(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_g(t,a)}}function Eu(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,a=a.next}while(a!==null);i===null?l=i=e:i=i.next=e}else l=i=e;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var pd=!1;function Eo(){if(pd){var t=xi;if(t!==null)throw t}}function zo(t,e,a,n){pd=!1;var l=t.updateQueue;Tn=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,c=s.next;s.next=null,o===null?i=c:o.next=c,o=s;var g=t.alternate;g!==null&&(g=g.updateQueue,r=g.lastBaseUpdate,r!==o&&(r===null?g.firstBaseUpdate=c:r.next=c,g.lastBaseUpdate=s))}if(i!==null){var h=l.baseState;o=0,g=c=s=null,r=i;do{var u=r.lane&-536870913,b=u!==r.lane;if(b?(lt&u)===u:(n&u)===u){u!==0&&u===Sl&&(pd=!0),g!==null&&(g=g.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});t:{var S=t,C=r;u=e;var E=a;switch(C.tag){case 1:if(S=C.payload,typeof S=="function"){h=S.call(E,h,u);break t}h=S;break t;case 3:S.flags=S.flags&-65537|128;case 0:if(S=C.payload,u=typeof S=="function"?S.call(E,h,u):S,u==null)break t;h=Ct({},h,u);break t;case 2:Tn=!0}}u=r.callback,u!==null&&(t.flags|=64,b&&(t.flags|=8192),b=l.callbacks,b===null?l.callbacks=[u]:b.push(u))}else b={lane:u,tag:r.tag,payload:r.payload,callback:r.callback,next:null},g===null?(c=g=b,s=h):g=g.next=b,o|=u;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;b=r,r=b.next,b.next=null,l.lastBaseUpdate=b,l.shared.pending=null}}while(!0);g===null&&(s=h),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=g,i===null&&(l.shared.lanes=0),Zn|=o,t.lanes=o,t.memoizedState=h}}function y1(t,e){if(typeof t!="function")throw Error(D(191,t));t.call(e)}function x1(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)y1(a[t],e)}var Xn=La(null),Rs=La(0);function hm(t,e){t=on,At(Rs,t),At(Xn,e),on=t|e.baseLanes}function md(){At(Rs,on),At(Xn,Xn.current)}function vf(){on=Rs.current,ue(Xn),ue(Rs)}var pe=La(null),xe=null;function Fn(t){var e=t.alternate;At(de,de.current&1),At(pe,t),xe===null&&(e===null||Xn.current!==null||e.memoizedState!==null)&&(xe=t)}function gd(t){At(de,de.current),At(pe,t),xe===null&&(xe=t)}function v1(t){t.tag===22?(At(de,de.current),At(pe,t),xe===null&&(xe=t)):Un()}function Un(){At(de,de.current),At(pe,pe.current)}function qe(t){ue(pe),xe===t&&(xe=null),ue(de)}var de=La(0);function qo(t,e){At(pe,pe.current),At(de,e)}function wf(t){ue(de),ue(pe),xe===t&&(xe=null)}function Ls(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jd(a)||Zf(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var an=0,I=null,vt=null,Qt=null,Hs=!1,wi=!1,Cl=!1,Fs=0,Go=0,ki=null,y5=0;function Ut(){throw Error(D(321))}function kf(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Je(t[a],e[a]))return!1;return!0}function Sf(t,e,a,n,l,i){return an=i,I=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,V.H=t===null||t.memoizedState===null?W1:$1,Cl=!1,i=a(n,l),Cl=!1,wi&&(i=k1(e,a,n,l)),w1(t),i}function w1(t){V.H=Us;var e=vt!==null&&vt.next!==null;if(an=0,Qt=vt=I=null,Hs=!1,Go=0,ki=null,e)throw Error(D(300));t===null||Kt||(t=t.dependencies,t!==null&&Bs(t)&&(Kt=!0))}function k1(t,e,a,n){I=t;var l=0;do{if(wi&&(ki=null),Go=0,wi=!1,25<=l)throw Error(D(301));if(l+=1,Qt=vt=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}V.H=T5,i=e(a,n)}while(wi);return i}function x5(){var t=V.H,e=t.useState()[0];return e=typeof e.then=="function"?lr(e):e,t=t.useState()[0],(vt!==null?vt.memoizedState:null)!==t&&(I.flags|=1024),e}function Nf(){var t=Fs!==0;return Fs=0,t}function Cf(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Tf(t){if(Hs){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Hs=!1}an=0,Qt=vt=I=null,wi=!1,Go=Fs=0,ki=null}function Ne(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?I.memoizedState=Qt=t:Qt=Qt.next=t,Qt}function qt(){if(vt===null){var t=I.alternate;t=t!==null?t.memoizedState:null}else t=vt.next;var e=Qt===null?I.memoizedState:Qt.next;if(e!==null)Qt=e,vt=t;else{if(t===null)throw I.alternate===null?Error(D(467)):Error(D(310));vt=t,t={memoizedState:vt.memoizedState,baseState:vt.baseState,baseQueue:vt.baseQueue,queue:vt.queue,next:null},Qt===null?I.memoizedState=Qt=t:Qt=Qt.next=t}return Qt}function sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function lr(t){var e=Go;return Go+=1,ki===null&&(ki=[]),t=g1(ki,t,e),e=I,(Qt===null?e.memoizedState:Qt.next)===null&&(e=e.alternate,V.H=e===null||e.memoizedState===null?W1:$1),t}function cc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return lr(t);if(t.$$typeof===tv)return;if(t.$$typeof===Da)return ce(t)}throw Error(D(438,String(t)))}function Ef(t){var e=null,a=I.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=I.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=sc(),I.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=Px;return e.index++,a}function nn(t,e){return typeof e=="function"?e(t):e}function fs(t){var e=qt();return zf(e,vt,t)}function zf(t,e,a){var n=t.queue;if(n===null)throw Error(D(311));n.lastRenderedReducer=a;var l=t.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}e.baseQueue=l=i,n.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var r=o=null,s=null,c=e,g=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(lt&h)===h:(an&h)===h){var u=c.revertLane;if(u===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===Sl&&(g=!0);else if((an&u)===u){c=c.next,u===Sl&&(g=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=h,o=i):s=s.next=h,I.lanes|=u,Zn|=u;h=c.action,Cl&&a(i,h),i=c.hasEagerState?c.eagerState:a(i,h)}else u={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=u,o=i):s=s.next=u,I.lanes|=h,Zn|=h;c=c.next}while(c!==null&&c!==e);if(s===null?o=i:s.next=r,!Je(i,t.memoizedState)&&(Kt=!0,g&&(a=xi,a!==null)))throw a;t.memoizedState=i,t.baseState=o,t.baseQueue=s,n.lastRenderedState=i}return l===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function zu(t){var e=qt(),a=e.queue;if(a===null)throw Error(D(311));a.lastRenderedReducer=t;var n=a.dispatch,l=a.pending,i=e.memoizedState;if(l!==null){a.pending=null;var o=l=l.next;do i=t(i,o.action),o=o.next;while(o!==l);Je(i,e.memoizedState)||(Kt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function S1(t,e,a){var n=I,l=qt(),i=P;if(i){if(a===void 0)throw Error(D(407));a=a()}else a=e();var o=!Je((vt||l).memoizedState,a);if(o&&(l.memoizedState=a,Kt=!0),l=l.queue,Df(T1.bind(null,n,l,t),[t]),t=l.getSnapshot!==e||o||Qt!==null&&(Qt.memoizedState.tag&1)!==0,Di(t?9:8,{destroy:void 0},C1.bind(null,n,l,a,e),null),t){if(n.flags|=2048,Nt===null)throw Error(D(349));i||(an&127)!==0||N1(n,e,a)}return a}function N1(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=I.updateQueue,e===null?(e=sc(),I.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function C1(t,e,a,n){e.value=a,e.getSnapshot=n,E1(e)&&z1(t)}function T1(t,e,a){return a(function(){E1(e)&&z1(t)})}function E1(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Je(t,a)}catch{return!0}}function z1(t){var e=Ml(t,2);e!==null&&Be(e,t,2)}function hd(t){var e=Ne();if(typeof t=="function"){var a=t;if(t=a(),Cl){zn(!0);try{a()}finally{zn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nn,lastRenderedState:t},e}function D1(t,e,a,n){return t.baseState=a,zf(t,vt,typeof n=="function"?n:nn)}function v5(t,e,a,n,l){if(dc(t))throw Error(D(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};V.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,A1(e,i)):(i.next=a.next,e.pending=a.next=i)}}function A1(t,e){var a=e.action,n=e.payload,l=t.state;if(e.isTransition){var i=V.T,o={};o.types=i!==null?i.types:null,V.T=o;try{var r=a(l,n),s=V.S;s!==null&&s(o,r),bm(t,e,r)}catch(c){bd(t,e,c)}finally{i!==null&&o.types!==null&&(i.types=o.types),V.T=i}}else try{i=a(l,n),bm(t,e,i)}catch(c){bd(t,e,c)}}function bm(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){ym(t,e,n)},function(n){return bd(t,e,n)}):ym(t,e,a)}function ym(t,e,a){e.status="fulfilled",e.value=a,M1(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,A1(t,a)))}function bd(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,M1(e),e=e.next;while(e!==n)}t.action=null}function M1(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function O1(t,e){return e}function xm(t,e){if(P){var a=Nt.formState;if(a!==null){t:{var n=I;if(P){if(Dt){e:{for(var l=Dt,i=sa;l.nodeType!==8;){if(!i){l=null;break e}if(l=ca(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Dt=ca(l.nextSibling),n=l.data==="F!";break t}}Qn(n)}n=!1}n&&(e=a[0])}}return a=Ne(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:O1,lastRenderedState:e},a.queue=n,a=Z1.bind(null,I,n),n.dispatch=a,n=hd(!1),i=Bf.bind(null,I,!1,n.queue),n=Ne(),l={state:e,dispatch:null,action:t,pending:null},n.queue=l,a=v5.bind(null,I,l,i,a),l.dispatch=a,n.memoizedState=t,[e,a,!1]}function vm(t){var e=qt();return B1(e,vt,t)}function B1(t,e,a){if(e=zf(t,e,O1)[0],t=fs(nn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=lr(e)}catch(o){throw o===ji?rc:o}else n=e;e=qt();var l=e.queue,i=l.dispatch;return a!==e.memoizedState&&(I.flags|=2048,Di(9,{destroy:void 0},w5.bind(null,l,a),null)),[n,i,t]}function w5(t,e){t.action=e}function wm(t){var e=qt(),a=vt;if(a!==null)return B1(e,a,t);qt(),e=e.memoizedState,a=qt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function Di(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=I.updateQueue,e===null&&(e=sc(),I.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function _1(){return qt().memoizedState}function ps(t,e,a,n){var l=Ne();I.flags|=t,l.memoizedState=Di(1|e,{destroy:void 0},a,n===void 0?null:n)}function uc(t,e,a,n){var l=qt();n=n===void 0?null:n;var i=l.memoizedState.inst;vt!==null&&n!==null&&kf(n,vt.memoizedState.deps)?l.memoizedState=Di(e,i,a,n):(I.flags|=t,l.memoizedState=Di(1|e,i,a,n))}function km(t,e){ps(8390656,8,t,e)}function Df(t,e){uc(2048,8,t,e)}function k5(t){I.flags|=4;var e=I.updateQueue;if(e===null)e=sc(),I.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function R1(t){var e=qt().memoizedState;return k5({ref:e,nextImpl:t}),function(){if((ft&2)!==0)throw Error(D(440));return e.impl.apply(void 0,arguments)}}function L1(t,e){return uc(4,2,t,e)}function H1(t,e){return uc(4,4,t,e)}function F1(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function U1(t,e,a){a=a!=null?a.concat([t]):null,uc(4,4,F1.bind(null,e,t),a)}function Af(){}function Y1(t,e){var a=qt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&kf(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function j1(t,e){var a=qt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&kf(e,n[1]))return n[0];if(n=t(),Cl){zn(!0);try{t()}finally{zn(!1)}}return a.memoizedState=[n,e],n}function Mf(t,e,a){return a===void 0||(an&1073741824)!==0&&(lt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=Bh(),I.lanes|=t,Zn|=t,a)}function q1(t,e,a,n){return Je(a,e)?a:Xn.current!==null?(t=Mf(t,a,n),Je(t,e)||(Kt=!0),t):(an&106)===0||(an&1073741824)!==0&&(lt&261930)===0?(Kt=!0,t.memoizedState=a):(t=Bh(),I.lanes|=t,Zn|=t,e)}function G1(t,e,a,n,l){var i=pt.p;pt.p=i!==0&&8>i?i:8;var o=V.T,r={};r.types=o!==null?o.types:null,V.T=r,Bf(t,!1,e,a);try{var s=l(),c=V.S;if(c!==null&&c(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=b5(s,n);Do(t,e,g,Ze(t))}else Do(t,e,n,Ze(t))}catch(h){Do(t,e,{then:function(){},status:"rejected",reason:h},Ze())}finally{pt.p=i,o!==null&&r.types!==null&&(o.types=r.types),V.T=o}}function S5(){}function yd(t,e,a,n){if(t.tag!==5)throw Error(D(476));var l=V1(t).queue;G1(t,l,e,gl,a===null?S5:function(){return Q1(t),a(n)})}function V1(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:gl,baseState:gl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nn,lastRenderedState:gl},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nn,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Q1(t){var e=V1(t);e.next===null&&(e=t.alternate.memoizedState),Do(t,e.next.queue,{},Ze())}function Of(){return ce(Li)}function X1(){return qt().memoizedState}function K1(){return qt().memoizedState}function N5(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ze();t=Ln(a);var n=Hn(e,t,a);n!==null&&(Be(n,e,a),To(n,e,a)),e={cache:hf()},t.payload=e;return}e=e.return}}function C5(t,e,a){var n=Ze();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},dc(t)?J1(e,a):(a=pf(t,e,a,n),a!==null&&(Be(a,t,n),I1(a,e,n)))}function Z1(t,e,a){var n=Ze();Do(t,e,a,n)}function Do(t,e,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(dc(t))J1(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,r=i(o,a);if(l.hasEagerState=!0,l.eagerState=r,Je(r,o))return ic(t,e,l,0),Nt===null&&lc(),!1}catch{}if(a=pf(t,e,l,n),a!==null)return Be(a,t,n),I1(a,e,n),!0}return!1}function Bf(t,e,a,n){if(n={lane:2,revertLane:Vf(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dc(t)){if(e)throw Error(D(479))}else e=pf(t,a,n,2),e!==null&&Be(e,t,2)}function dc(t){var e=t.alternate;return t===I||e!==null&&e===I}function J1(t,e){wi=Hs=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function I1(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,_g(t,a)}}var Us={readContext:ce,use:cc,useCallback:Ut,useContext:Ut,useEffect:Ut,useImperativeHandle:Ut,useLayoutEffect:Ut,useInsertionEffect:Ut,useMemo:Ut,useReducer:Ut,useRef:Ut,useState:Ut,useDebugValue:Ut,useDeferredValue:Ut,useTransition:Ut,useSyncExternalStore:Ut,useId:Ut,useHostTransitionStatus:Ut,useFormState:Ut,useActionState:Ut,useOptimistic:Ut,useMemoCache:Ut,useCacheRefresh:Ut,useEffectEvent:Ut},W1={readContext:ce,use:cc,useCallback:function(t,e){return Ne().memoizedState=[t,e===void 0?null:e],t},useContext:ce,useEffect:km,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,ps(4194308,4,F1.bind(null,e,t),a)},useLayoutEffect:function(t,e){return ps(4194308,4,t,e)},useInsertionEffect:function(t,e){ps(4,2,t,e)},useMemo:function(t,e){var a=Ne();e=e===void 0?null:e;var n=t();if(Cl){zn(!0);try{t()}finally{zn(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Ne();if(a!==void 0){var l=a(e);if(Cl){zn(!0);try{a(e)}finally{zn(!1)}}}else l=e;return n.memoizedState=n.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},n.queue=t,t=t.dispatch=C5.bind(null,I,t),[n.memoizedState,t]},useRef:function(t){var e=Ne();return t={current:t},e.memoizedState=t},useState:function(t){t=hd(t);var e=t.queue,a=Z1.bind(null,I,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Af,useDeferredValue:function(t,e){var a=Ne();return Mf(a,t,e)},useTransition:function(){var t=hd(!1);return t=G1.bind(null,I,t.queue,!0,!1),Ne().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=I,l=Ne();if(P){if(a===void 0)throw Error(D(407));a=a()}else{if(a=e(),Nt===null)throw Error(D(349));(lt&127)!==0||N1(n,e,a)}l.memoizedState=a;var i={value:a,getSnapshot:e};return l.queue=i,km(T1.bind(null,n,i,t),[t]),n.flags|=2048,Di(9,{destroy:void 0},C1.bind(null,n,i,a,e),null),a},useId:function(){var t=Ne(),e=Nt.identifierPrefix;if(P){var a=Oa,n=Ma;a=(n&~(1<<32-Ke(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Fs++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=y5++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Of,useFormState:xm,useActionState:xm,useOptimistic:function(t){var e=Ne();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Bf.bind(null,I,!0,a),a.dispatch=e,[t,e]},useMemoCache:Ef,useCacheRefresh:function(){return Ne().memoizedState=N5.bind(null,I)},useEffectEvent:function(t){var e=Ne(),a={impl:t};return e.memoizedState=a,function(){if((ft&2)!==0)throw Error(D(440));return a.impl.apply(void 0,arguments)}}},$1={readContext:ce,use:cc,useCallback:Y1,useContext:ce,useEffect:Df,useImperativeHandle:U1,useInsertionEffect:L1,useLayoutEffect:H1,useMemo:j1,useReducer:fs,useRef:_1,useState:function(){return fs(nn)},useDebugValue:Af,useDeferredValue:function(t,e){var a=qt();return q1(a,vt.memoizedState,t,e)},useTransition:function(){var t=fs(nn)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:lr(t),e]},useSyncExternalStore:S1,useId:X1,useHostTransitionStatus:Of,useFormState:vm,useActionState:vm,useOptimistic:function(t,e){var a=qt();return D1(a,vt,t,e)},useMemoCache:Ef,useCacheRefresh:K1,useEffectEvent:R1},T5={readContext:ce,use:cc,useCallback:Y1,useContext:ce,useEffect:Df,useImperativeHandle:U1,useInsertionEffect:L1,useLayoutEffect:H1,useMemo:j1,useReducer:zu,useRef:_1,useState:function(){return zu(nn)},useDebugValue:Af,useDeferredValue:function(t,e){var a=qt();return vt===null?Mf(a,t,e):q1(a,vt.memoizedState,t,e)},useTransition:function(){var t=zu(nn)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:lr(t),e]},useSyncExternalStore:S1,useId:X1,useHostTransitionStatus:Of,useFormState:wm,useActionState:wm,useOptimistic:function(t,e){var a=qt();return vt!==null?D1(a,vt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ef,useCacheRefresh:K1,useEffectEvent:R1};function Du(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ct({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var xd={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ze(),l=Ln(n);l.payload=e,a!=null&&(l.callback=a),e=Hn(t,l,n),e!==null&&(Be(e,t,n),To(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ze(),l=Ln(n);l.tag=1,l.payload=e,a!=null&&(l.callback=a),e=Hn(t,l,n),e!==null&&(Be(e,t,n),To(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ze(),n=Ln(a);n.tag=2,e!=null&&(n.callback=e),e=Hn(t,n,a),e!==null&&(Be(e,t,a),To(e,t,a))}};function Sm(t,e,a,n,l,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,o):e.prototype&&e.prototype.isPureReactComponent?!Fo(a,n)||!Fo(l,i):!0}function Nm(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&xd.enqueueReplaceState(e,e.state,null)}function Tl(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ct({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function P1(t){Ds(t)}function th(t){console.error(t)}function eh(t){Ds(t)}function Ys(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Cm(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function vd(t,e,a){return a=Ln(a),a.tag=3,a.payload={element:null},a.callback=function(){Ys(t,e)},a}function ah(t){return t=Ln(t),t.tag=3,t}function nh(t,e,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;t.payload=function(){return l(i)},t.callback=function(){Cm(e,a,n)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Cm(e,a,n),typeof l!="function"&&(Yn===null?Yn=new Set([this]):Yn.add(this));var r=n.stack;this.componentDidCatch(n.value,{componentStack:r!==null?r:""})})}function E5(t,e,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&wl(e,a,l,!0),a=pe.current,a!==null){switch(a.tag){case 31:case 13:case 19:return xe===null?Zs():a.alternate===null&&Yt===0&&(Yt=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===_s?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Lu(t,n,l)),!1;case 22:return a.flags|=65536,n===_s?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Lu(t,n,l)),!1}throw Error(D(435,a.tag))}return Lu(t,n,l),Zs(),!1}if(P)return e=pe.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==sd&&(t=Error(D(422),{cause:n}),Yo(ra(t,a)))):(n!==sd&&(e=Error(D(423),{cause:n}),Yo(ra(e,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,n=ra(n,a),l=vd(t.stateNode,n,l),Eu(t,l),Yt!==4&&(Yt=2)),!1;var i=Error(D(520),{cause:n});if(i=ra(i,a),Bo===null?Bo=[i]:Bo.push(i),Yt!==4&&(Yt=2),e===null)return!0;n=ra(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=vd(a.stateNode,n,t),Eu(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Yn===null||!Yn.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=ah(l),nh(l,t,a,n),Eu(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _f=Error(D(461)),Kt=!1;function Wt(t,e,a,n){e.child=t===null?b1(e,null,a,n):Nl(e,t.child,a,n)}function Tm(t,e,a,n,l){a=a.render;var i=e.ref;if("ref"in n){var o={};for(var r in n)r!=="ref"&&(o[r]=n[r])}else o=n;return kl(e),n=Sf(t,e,a,o,i,l),r=Nf(),t!==null&&!Kt?(Cf(t,e,l),ln(t,e,l)):(P&&r&&oc(e),e.flags|=1,Wt(t,e,n,l),e.child)}function Em(t,e,a,n,l){if(t===null){var i=a.type;return typeof i=="function"&&!mf(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,lh(t,e,i,n,l)):(t=cs(a.type,null,n,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Lf(t,l)){var o=i.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(o,n)&&t.ref===e.ref)return ln(t,e,l)}return e.flags|=1,t=$a(i,n),t.ref=e.ref,t.return=e,e.child=t}function lh(t,e,a,n,l){if(t!==null){var i=t.memoizedProps;if(Fo(i,n)&&t.ref===e.ref)if(Kt=!1,e.pendingProps=n=i,Lf(t,l))(t.flags&131072)!==0&&(Kt=!0);else return e.lanes=t.lanes,ln(t,e,l)}return wd(t,e,a,n,l)}function ih(t,e,a,n){var l=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,e.child=null;return zm(t,e,i,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ds(e,i!==null?i.cachePool:null),i!==null?hm(e,i):md(),v1(e);else return n=e.lanes=536870912,zm(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(ds(e,i.cachePool),hm(e,i),Un(),e.memoizedState=null):(t!==null&&ds(e,null),md(),Un());return Wt(t,e,l,a),e.child}function Ao(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function zm(t,e,a,n,l){var i=bf();return i=i===null?null:{parent:Xt._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&ds(e,null),md(),v1(e),t!==null&&wl(t,e,n,!0),e.childLanes=l,null}function ms(t,e){return e=fc({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Dm(t,e,a){return Nl(e,t.child,null,a),t=ms(e,e.pendingProps),t.flags|=2,qe(e),e.memoizedState=null,t}function z5(t,e,a){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(P){if(n.mode==="hidden")return t=ms(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ao(null,t);if(gd(e),(t=Dt)?(t=ib(t,sa),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Vn!==null?{id:Ma,overflow:Oa}:null,retryLane:536870912,hydrationErrors:null},a=u1(t),a.return=e,e.child=a,ie=e,Dt=null)):t=null,t===null)throw Qn(e);return e.lanes=536870912,null}return ms(e,n)}var i=t.memoizedState;if(i!==null){var o=i.dehydrated;if(gd(e),l)if(e.flags&256)e.flags&=-257,e=Dm(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(D(558));else if(Kt||wl(t,e,a,!1),l=(a&t.childLanes)!==0,Kt||l){if(Xn.current===null){if(n=Nt,n!==null&&(o=Rg(n,a),o!==0&&o!==i.retryLane))throw i.retryLane=o,Ml(t,o),Be(n,t,o),_f;Zs()}e=Dm(t,e,a)}else t=i.treeContext,Dt=ca(o.nextSibling),ie=e,P=!0,Rn=null,sa=!1,t!==null&&f1(e,t),e=ms(e,n),e.flags|=134221824;return e}return t=$a(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ei(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(D(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function wd(t,e,a,n,l){return kl(e),a=Sf(t,e,a,n,void 0,l),n=Nf(),t!==null&&!Kt?(Cf(t,e,l),ln(t,e,l)):(P&&n&&oc(e),e.flags|=1,Wt(t,e,a,l),e.child)}function Am(t,e,a,n,l,i){return kl(e),e.updateQueue=null,a=k1(e,n,a,l),w1(t),n=Nf(),t!==null&&!Kt?(Cf(t,e,i),ln(t,e,i)):(P&&n&&oc(e),e.flags|=1,Wt(t,e,a,i),e.child)}function Mm(t,e,a,n,l){if(kl(e),e.stateNode===null){var i=fi,o=a.contextType;typeof o=="object"&&o!==null&&(i=ce(o)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=xd,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},xf(e),o=a.contextType,i.context=typeof o=="object"&&o!==null?ce(o):fi,i.state=e.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(Du(e,a,o,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&xd.enqueueReplaceState(i,i.state,null),zo(e,n,i,l),Eo(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var r=e.memoizedProps,s=Tl(a,r);i.props=s;var c=i.context,g=a.contextType;o=fi,typeof g=="object"&&g!==null&&(o=ce(g));var h=a.getDerivedStateFromProps;g=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",r=e.pendingProps!==r,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r||c!==o)&&Nm(e,i,n,o),Tn=!1;var u=e.memoizedState;i.state=u,zo(e,n,i,l),Eo(),c=e.memoizedState,r||u!==c||Tn?(typeof h=="function"&&(Du(e,a,h,n),c=e.memoizedState),(s=Tn||Sm(e,a,s,n,u,c,o))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),i.props=n,i.state=c,i.context=o,n=s):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,fd(t,e),o=e.memoizedProps,g=Tl(a,o),i.props=g,h=e.pendingProps,u=i.context,c=a.contextType,s=fi,typeof c=="object"&&c!==null&&(s=ce(c)),r=a.getDerivedStateFromProps,(c=typeof r=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==h||u!==s)&&Nm(e,i,n,s),Tn=!1,u=e.memoizedState,i.state=u,zo(e,n,i,l),Eo();var b=e.memoizedState;o!==h||u!==b||Tn||t!==null&&t.dependencies!==null&&Bs(t.dependencies)?(typeof r=="function"&&(Du(e,a,r,n),b=e.memoizedState),(g=Tn||Sm(e,a,g,n,u,b,s)||t!==null&&t.dependencies!==null&&Bs(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,b,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,b,s)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=b),i.props=n,i.state=b,i.context=s,n=g):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,ei(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=Nl(e,t.child,null,l),e.child=Nl(e,null,a,l)):Wt(t,e,a,l),e.memoizedState=i.state,t=e.child):t=ln(t,e,l),t}function Om(t,e,a,n){return vl(),e.flags|=256,Wt(t,e,a,n),e.child}var kd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sd(t){return{baseLanes:t,cachePool:m1()}}function Nd(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Ve),t}function oh(t,e,a){var n=e.pendingProps,l=!1,i=(e.flags&128)!==0,o;if((o=i)||(o=t!==null&&t.memoizedState===null?!1:(de.current&2)!==0),o&&(l=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,t===null){if(P){if(l?Fn(e):Un(),(t=Dt)?(t=ib(t,sa),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Vn!==null?{id:Ma,overflow:Oa}:null,retryLane:536870912,hydrationErrors:null},a=u1(t),a.return=e,e.child=a,ie=e,Dt=null)):t=null,t===null)throw Qn(e);return Zf(t)?e.lanes=32:e.lanes=536870912,null}return i=n.children,n=n.fallback,l?(Un(),l=e.mode,i=fc({mode:"hidden",children:i},l),n=hl(n,l,a,null),i.return=e,n.return=e,i.sibling=n,e.child=i,n=e.child,n.memoizedState=Sd(a),n.childLanes=Nd(t,o,a),e.memoizedState=kd,Ao(null,n)):(Fn(e),Rf(e,i))}var r=t.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return D5(t,e,i,o,n,s,r,a)}return l?(Un(),l=n.fallback,i=e.mode,r=t.child,s=r.sibling,n=$a(r,{mode:"hidden",children:n.children}),n.subtreeFlags=r.subtreeFlags&1206910976,s!==null?l=$a(s,l):(l=hl(l,i,a,null),l.flags|=2),l.return=e,n.return=e,n.sibling=l,e.child=n,Ao(null,n),n=e.child,l=t.child.memoizedState,l===null?l=Sd(a):(i=l.cachePool,i!==null?(r=Xt._currentValue,i=i.parent!==r?{parent:r,pool:r}:i):i=m1(),l={baseLanes:l.baseLanes|a,cachePool:i}),n.memoizedState=l,n.childLanes=Nd(t,o,a),e.memoizedState=kd,Ao(t.child,n)):(Fn(e),a=t.child,t=a.sibling,a=$a(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(o=e.deletions,o===null?(e.deletions=[t],e.flags|=16):o.push(t)),e.child=a,e.memoizedState=null,a)}function Rf(t,e){return e=fc({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function fc(t,e){return t=Oe(22,t,null,e),t.lanes=0,t}function Jr(t,e,a){return Nl(e,t.child,null,a),t=Rf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function D5(t,e,a,n,l,i,o,r){if(a)return e.flags&256?(Fn(e),e.flags&=-257,Jr(t,e,r)):e.memoizedState!==null?(Un(),e.child=t.child,e.flags|=128,null):(Un(),i=l.fallback,o=e.mode,l=fc({mode:"visible",children:l.children},o),i=hl(i,o,r,null),i.flags|=2,l.return=e,i.return=e,l.sibling=i,e.child=l,Nl(e,t.child,null,r),l=e.child,l.memoizedState=Sd(r),l.childLanes=Nd(t,n,r),e.memoizedState=kd,Ao(null,l));if(Fn(e),Zf(i)){if(n=i.nextSibling&&i.nextSibling.dataset,n)var s=n.dgst;return n=s,n!==""&&(l=Error(D(419)),l.stack="",l.digest=n,Yo({value:l,source:null,stack:null})),Jr(t,e,r)}if(Kt||wl(t,e,r,!1),n=(r&t.childLanes)!==0,Kt||n){if(Xn.current!==null)return Jr(t,e,r);if(n=Nt,n!==null&&(l=Rg(n,r),l!==0&&l!==o.retryLane))throw o.retryLane=l,Ml(t,l),Be(n,t,l),_f;return Jd(i)||Zs(),Jr(t,e,r)}return Jd(i)?(e.flags|=192,e.child=t.child,null):(t=o.treeContext,Dt=ca(i.nextSibling),ie=e,P=!0,Rn=null,sa=!1,t!==null&&f1(e,t),e=Rf(e,l.children),e.flags|=134221824,e)}function Bm(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),us(t.return,e,a)}function _m(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Ls(a)===null&&(e=t),t=t.sibling}return e}function Ir(t,e,a,n,l,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=n,o.tail=a,o.tailMode=l,o.treeForkCount=i)}function Au(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function Cd(t,e,a){var n=e.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var o=de.current;if(e.flags&128)return qo(e,o),null;var r=(o&2)!==0;if(r?(o=o&1|2,e.flags|=128):o&=1,qo(e,o),l==="backwards"&&t!==null?(Au(t),Wt(t,e,n,a),Au(t)):Wt(t,e,n,a),n=P?Uo:0,!r&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bm(t,a,e);else if(t.tag===19)Bm(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=_m(e.child),a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null,Au(e)),Ir(e,!0,l,null,i,n);break;case"unstable_legacy-backwards":for(a=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Ls(t)===null){e.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Ir(e,!0,a,null,i,n);break;case"together":Ir(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=_m(e.child),a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null),Ir(e,!1,l,a,i,n)}return e.child}function Rm(t,e,a){var n=e.pendingProps;return An(e,e.type,n.value),Wt(t,e,n.children,a),e.child}function ln(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Zn|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(wl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(D(153));if(e.child!==null){for(t=e.child,a=$a(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=$a(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Lf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Bs(t)))}function A5(t,e,a){switch(e.tag){case 3:Cs(e,e.stateNode.containerInfo),An(e,Xt,t.memoizedState.cache),vl();break;case 27:case 5:$u(e);break;case 4:Cs(e,e.stateNode.containerInfo);break;case 10:An(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,gd(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return Fn(e),e.flags|=128,null;n=wl(t,e,a,!1);var l=e.child.childLanes;return n||(a&l)!==0?oh(t,e,a):(Fn(e),t=ln(t,e,a),t!==null?t.sibling:null)}Fn(e);break;case 19:if(e.flags&128)return Cd(t,e,a);if(l=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(wl(t,e,a,!1),n=(a&e.childLanes)!==0),l){if(n)return Cd(t,e,a);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(e,de.current),n)break;return null;case 22:return e.lanes=0,ih(t,e,a,e.pendingProps);case 24:An(e,Xt,t.memoizedState.cache)}return ln(t,e,a)}function rh(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Kt=!0;else{if(!Lf(t,a)&&(e.flags&128)===0)return Kt=!1,A5(t,e,a);Kt=(t.flags&131072)!==0}else Kt=!1,P&&(e.flags&1048576)!==0&&d1(e,Uo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var n=e.pendingProps;if(t=dl(e.elementType),e.type=t,typeof t=="function")mf(t)?(n=Tl(t,n),e.tag=1,e=Mm(null,e,t,n,a)):(e.tag=0,e=wd(null,e,t,n,a));else{if(t!=null){var l=t.$$typeof;if(l===tf){e.tag=11,e=Tm(null,e,t,n,a);break t}else if(l===ef){e.tag=14,e=Em(null,e,t,n,a);break t}else if(l===Da){e.tag=10,e.type=t,e=Rm(null,e,a);break t}}throw e=Iu(t)||t,Error(D(306,e,""))}}return e;case 0:return wd(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,l=Tl(n,e.pendingProps),Mm(t,e,n,l,a);case 3:t:{if(Cs(e,e.stateNode.containerInfo),t===null)throw Error(D(387));n=e.pendingProps;var i=e.memoizedState;l=i.element,fd(t,e),zo(e,n,null,a);var o=e.memoizedState;if(n=o.cache,An(e,Xt,n),n!==i.cache&&ud(e,[Xt],a,!0),Eo(),n=o.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Om(t,e,n,a);break t}else if(n!==l){l=ra(Error(D(424)),e),Yo(l),e=Om(t,e,n,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Dt=ca(t.firstChild),ie=e,P=!0,Rn=null,sa=!0,a=b1(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(vl(),n===l){e=ln(t,e,a);break t}Wt(t,e,n,a)}e=e.child}return e;case 26:return ei(t,e),t===null?(a=sg(e.type,null,e.pendingProps,null))?e.memoizedState=a:P||(e.stateNode=Ih(e.type,e.pendingProps,_n.current,e)):e.memoizedState=sg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return $u(e),t===null&&P&&(n=e.stateNode=ob(e.type,e.pendingProps,_n.current),ie=e,sa=!0,l=Dt,In(e.type)?(Id=l,Dt=ca(n.firstChild)):Dt=l),Wt(t,e,e.pendingProps.children,a),ei(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&P&&((l=n=Dt)&&(n=kw(n,e.type,e.pendingProps,sa),n!==null?(e.stateNode=n,ie=e,Dt=ca(n.firstChild),sa=!1,l=!0):l=!1),l||Qn(e)),$u(e),l=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,n=i.children,Xd(l,i)?n=null:o!==null&&Xd(l,o)&&(e.flags|=32),e.memoizedState!==null&&(l=Sf(t,e,x5,null,null,a),Li._currentValue=l),ei(t,e),Wt(t,e,n,a),e.child;case 6:return t===null&&P&&((t=a=Dt)&&(a=Sw(a,e.pendingProps,sa),a!==null?(e.stateNode=a,ie=e,Dt=null,t=!0):t=!1),t||Qn(e)),null;case 13:return oh(t,e,a);case 4:return Cs(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Nl(e,null,n,a):Wt(t,e,n,a),e.child;case 11:return Tm(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,ei(t,e),Wt(t,e,n,a),e.child;case 8:return Wt(t,e,e.pendingProps.children,a),e.child;case 12:return Wt(t,e,e.pendingProps.children,a),e.child;case 10:return Rm(t,e,a);case 9:return l=e.type._context,n=e.pendingProps.children,kl(e),l=ce(l),n=n(l),e.flags|=1,Wt(t,e,n,a),e.child;case 14:return Em(t,e,e.type,e.pendingProps,a);case 15:return lh(t,e,e.type,e.pendingProps,a);case 19:return Cd(t,e,a);case 31:return z5(t,e,a);case 22:return ih(t,e,a,e.pendingProps);case 24:return kl(e),n=ce(Xt),t===null?(l=bf(),l===null&&(l=Nt,i=hf(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),e.memoizedState={parent:n,cache:l},xf(e),An(e,Xt,l)):((t.lanes&a)!==0&&(fd(t,e),zo(e,null,null,a),Eo()),l=t.memoizedState,i=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),An(e,Xt,n)):(n=i.cache,An(e,Xt,n),n!==l.cache&&ud(e,[Xt],a,!0))),Wt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:P&&oc(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:ei(t,e),Wt(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(D(156,e.tag))}function Ja(t){t.flags|=4}function Mu(t,e,a,n,l){var i;if((i=(t.mode&32)!==0)&&(i=a===null?dg(e,n):dg(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),i){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Lh())t.flags|=8192;else throw yl=_s,yf}else t.flags&=-16777217}function Lm(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!ub(e))if(Lh())t.flags|=8192;else throw yl=_s,yf}function Wr(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Og():536870912,t.lanes|=e,Ai|=e)}function po(t,e){if(!P)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function zt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&1206910976,n|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function M5(t,e,a){var n=e.pendingProps;switch(gf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zt(e),null;case 1:return zt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Pa(Xt),Ti(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Pl(e)?Ja(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Tu())),zt(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(Ja(e),i!==null?(zt(e),Lm(e,i)):(zt(e),Mu(e,l,null,n,a))):i?i!==t.memoizedState?(Ja(e),zt(e),Lm(e,i)):(zt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Ja(e),zt(e),Mu(e,l,t,n,a)),null;case 27:if(Ts(e),a=_n.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Ja(e);else{if(!n){if(e.stateNode===null)throw Error(D(166));return zt(e),e.subtreeFlags&=-33554433,null}t=Ba.current,Pl(e)?cm(e,t):(t=ob(l,n,a),e.stateNode=t,Ja(e))}return zt(e),e.subtreeFlags&=-33554433,null;case 5:if(Ts(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Ja(e);else{if(!n){if(e.stateNode===null)throw Error(D(166));return zt(e),e.subtreeFlags&=-33554433,null}if(i=Ba.current,Pl(e))cm(e,i);else{var o=Xo(_n.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?o.createElement("select",{is:n.is}):o.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?o.createElement(l,{is:n.is}):o.createElement(l)}}i[se]=e,i[Re]=n;t:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break t;for(;o.sibling===null;){if(o.return===null||o.return===e)break t;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=i;t:switch(fe(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break t;case"img":n=!0;break t;default:n=!1}n&&Ja(e)}}return zt(e),e.subtreeFlags&=-33554433,Mu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Ja(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(D(166));if(t=_n.current,Pl(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,l=ie,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}t[se]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Zh(t.nodeValue,a)),t||Qn(e,!0)}else t=Xo(t).createTextNode(n),t[se]=e,e.stateNode=t}return zt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Pl(e),a!==null){if(t===null){if(!n)throw Error(D(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(D(557));t[se]=e}else vl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;zt(e),t=!1}else a=Tu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qe(e),e):(qe(e),null);if((e.flags&128)!==0)throw Error(D(558))}return zt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Pl(e),n!==null&&n.dehydrated!==null){if(t===null){if(!l)throw Error(D(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(D(317));l[se]=e}else vl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;zt(e),l=!1}else l=Tu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(qe(e),e):(qe(e),null)}return qe(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Wr(e,e.updateQueue),zt(e),null);case 4:return Ti(),t===null&&Qf(e.stateNode.containerInfo),e.flags|=67108864,zt(e),null;case 10:return Pa(e.type),zt(e),null;case 19:if(wf(e),n=e.memoizedState,n===null)return zt(e),null;if(l=(e.flags&128)!==0,i=n.rendering,i===null)if(l)po(n,!1);else{if(Yt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Ls(t),i!==null){for(e.flags|=128,po(n,!1),t=i.updateQueue,e.updateQueue=t,Wr(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)c1(a,t),a=a.sibling;return qo(e,de.current&1|2),P&&Ia(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Qe()>Xs&&(e.flags|=128,l=!0,po(n,!1),e.lanes=4194304)}else{if(!l)if(t=Ls(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Wr(e,t),po(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!i.alternate&&!P)return zt(e),null}else 2*Qe()-n.renderingStartTime>Xs&&a!==536870912&&(e.flags|=128,l=!0,po(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}if(n.tail!==null){t=n.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Qe(),t.sibling=null,i=de.current,i=l?i&1|2:i&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||P?qo(e,i):(a=i,At(pe,e),At(de,a),xe===null&&(xe=e)),P&&Ia(e,n.treeForkCount),t}return zt(e),null;case 22:case 23:return qe(e),vf(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(zt(e),e.subtreeFlags&6&&(e.flags|=8192)):zt(e),a=e.updateQueue,a!==null&&Wr(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&ue(bl),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Pa(Xt),zt(e),null;case 25:return null;case 30:return e.flags|=33554432,zt(e),null}throw Error(D(156,e.tag))}function O5(t,e){switch(gf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Pa(Xt),Ti(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ts(e),null;case 31:if(e.memoizedState!==null){if(qe(e),e.alternate===null)throw Error(D(340));vl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(D(340));vl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ti(),null;case 10:return Pa(e.type),null;case 22:case 23:return qe(e),vf(),t!==null&&ue(bl),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Pa(Xt),null;case 25:return null;default:return null}}function sh(t,e){switch(gf(e),e.tag){case 3:Pa(Xt),Ti();break;case 26:case 27:case 5:Ts(e);break;case 4:Ti();break;case 31:e.memoizedState!==null&&qe(e);break;case 13:qe(e);break;case 19:wf(e);break;case 10:Pa(e.type);break;case 22:case 23:qe(e),vf(),t!==null&&ue(bl);break;case 24:Pa(Xt)}}function ir(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&t)===t){n=void 0;var i=a.create,o=a.inst;n=i(),o.destroy=n}a=a.next}while(a!==l)}}catch(r){bt(e,e.return,r)}}function Kn(t,e,a){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&t)===t){var o=n.inst,r=o.destroy;if(r!==void 0){o.destroy=void 0,l=e;var s=a,c=r;try{c()}catch(g){bt(l,s,g)}}}n=n.next}while(n!==i)}}catch(g){bt(e,e.return,g)}}function ch(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{x1(e,a)}catch(n){bt(t,t.return,n)}}}function uh(t,e,a){a.props=Tl(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){bt(t,e,n)}}function Ea(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var l=t.stateNode,i=en(t.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=tb(i)),n=l.ref;break;case 7:if(t.stateNode===null){var o=new Ie(t);_e(t.child,!1,vw,o,void 0,void 0),t.stateNode=o}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(r){bt(t,e,r)}}function re(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){bt(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){bt(t,e,l)}else a.current=null}function js(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)lb(t.stateNode,e[a])}function Hm(t){for(var e=t.return;e!==null&&(Ff(e)&&lb(t.stateNode,e.stateNode),!Hf(e));)e=e.return}function Mo(t){for(var e=t.return;e!==null&&(Ff(e)&&ww(t.stateNode,e.stateNode),!Hf(e));)e=e.return}function Hf(t){return t.tag===5||t.tag===3||t.tag===27}function Ff(t){return t&&t.tag===7&&t.stateNode!==null}function Td(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break t;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){bt(t,t.return,l)}}function Ou(t,e,a){try{var n=t.stateNode;aw(n,t.type,a,e),n[Re]=e}catch(l){bt(t,t.return,l)}}function dh(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&In(t.type)||t.tag===4}function Bu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||dh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&In(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ed(t,e,a,n){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(l),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Aa)),js(t,n),st=!0;else if(l!==4&&(l===27&&(js(t,n),n=null,In(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Ed(t,e,a,n),t=t.sibling;t!==null;)Ed(t,e,a,n),t=t.sibling}function qs(t,e,a,n){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?a.insertBefore(l,e):a.appendChild(l),js(t,n),st=!0;else if(l!==4&&(l===27&&(js(t,n),n=null,In(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(qs(t,e,a,n),t=t.sibling;t!==null;)qs(t,e,a,n),t=t.sibling}function fh(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);fe(e,n,a),e[se]=t,e[Re]=a}catch(i){bt(t,t.return,i)}}var Gs=!1,Ge=null;function Fm(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Gs=!0)}var za=null;function Um(){var t=za;return za=null,t}var Me=0;function qi(t,e,a,n,l){return Me=0,ph(t.child,e,a,n,l)}function ph(t,e,a,n,l){for(var i=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(n!==null){var r=Kd(o);n.push(r),r.view&&(i=!0)}else i||Kd(o).view&&(i=!0);Gs=!0,Wh(o,Me===0?e:e+"_"+Me,a),Me++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||ph(t.child,e,a,n,l)&&(i=!0));t=t.sibling}return i}function Ra(t,e){for(;t!==null;)t.tag===5?$h(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ra(t.child,e)),t=t.sibling}function gs(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(gs(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(D(544));var a=e.name;e=sn(e.default,e.share),e!=="none"&&(qi(t,a,e,null,!1)||Ra(t.child,!1))}t=t.sibling}}function zd(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,l=en(n,a),i=sn(n.default,a.paired?n.share:n.enter);i!=="none"?qi(t,l,i,null,!1)?(gs(t),a.paired||e||Mi(t,n.onEnter)):Ra(t.child,!1):gs(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zd(t,e),t=t.sibling;else gs(t)}function Dd(t){if(Ge!==null&&Ge.size!==0){var e=Ge;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var l=e.get(n);if(l!==void 0){var i=sn(a.default,a.share);if(i!=="none"&&(qi(t,n,i,null,!1)?(i=t.stateNode,l.paired=i,i.paired=l,Mi(t,a.onShare)):Ra(t.child,!1)),e.delete(n),e.size===0)break}}}Dd(t)}t=t.sibling}}}function Ad(t){if(t.tag===30){var e=t.memoizedProps,a=en(e,t.stateNode),n=Ge!==null?Ge.get(a):void 0,l=sn(e.default,n!==void 0?e.share:e.exit);l!=="none"&&(qi(t,a,l,null,!1)?n!==void 0?(l=t.stateNode,n.paired=l,l.paired=n,Ge.delete(a),Mi(t,e.onShare)):Mi(t,e.onExit):Ra(t.child,!1)),Ge!==null&&Dd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ad(t),t=t.sibling;else Ge!==null&&Dd(t)}function mh(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=en(e,t.stateNode);e=sn(e.default,e.update),t.flags&=-5,e!=="none"&&qi(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&mh(t);t=t.sibling}}function Md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ra(t.child,!1))}Md(t)}t=t.sibling}}function hs(t){if(t.tag===30)t.stateNode.paired=null,Ra(t.child,!1),Md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hs(t),t=t.sibling;else Md(t)}function gh(t){for(t=t.child;t!==null;)t.tag===30?Ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&gh(t),t=t.sibling}function Uf(t,e,a,n,l,i,o){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(i!==null&&Me<i.length){var c=i[Me],g=Kd(s);(c.view||g.view)&&(r=!0);var h;if(h=(t.flags&4)===0)if(g.clip)h=!0;else{h=c.rect;var u=g.rect;h=h.y!==u.y||h.x!==u.x||h.height!==u.height||h.width!==u.width}h&&(t.flags|=4),g.abs?g=!c.abs:(c=c.rect,g=g.rect,g=c.height!==g.height||c.width!==g.width),g&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Wh(s,Me===0?a:a+"_"+Me,l),r&&(t.flags&4)!==0||(za===null&&(za=[]),za.push(s,Me===0?n:n+"_"+Me,e.memoizedProps)),Me++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o?t.flags|=e.flags&32:Uf(t,e.child,a,n,l,i,o)&&(r=!0));e=e.sibling}return r}function hh(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,l=en(a,n),i=sn(a.default,a.update);if(e){n=n.clones;var o=n===null?null:n.map(sw)}else o=t.memoizedState,t.memoizedState=null;n=t;var r=t.child;Me=0,l=Uf(n,r,l,l,i,o,!1),(t.flags&4)!==0&&l&&(e||Mi(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&hh(t,e);t=t.sibling}}var ae=!1,mt=!1,Na=!1,_u=!1,Ym=typeof WeakSet=="function"?WeakSet:Set,ne=null,Ca=!1,wo=!1,Vs=!1,Od=!1;function B5(t,e,a){if(t=t.containerInfo,Vd=Hi,t=e1(t),df(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var i=l.anchorOffset,o=l.focusNode;l=l.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break t}var r=0,s=-1,c=-1,g=0,h=0,u=t,b=null;e:for(;;){for(var S;u!==n||i!==0&&u.nodeType!==3||(s=r+i),u!==o||l!==0&&u.nodeType!==3||(c=r+l),u.nodeType===3&&(r+=u.nodeValue.length),(S=u.firstChild)!==null;)b=u,u=S;for(;;){if(u===t)break e;if(b===n&&++g===i&&(s=r),b===o&&++h===l&&(c=r),(S=u.nextSibling)!==null)break;u=b,b=u.parentNode}u=S}n=s===-1||c===-1?null:{start:s,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Qd={focusedElem:t,selectionRange:n},Hi=!1,a=(a&335544064)===a,ne=e,e=a?9270:1024;ne!==null;){if(t=ne,a&&(n=t.deletions,n!==null))for(i=0;i<n.length;i++)a&&Ad(n[i]);if(t.alternate===null&&(t.flags&2)!==0)a&&Fm(t),$r(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Ad(n),$r(a);continue}else if(n!==null&&n.memoizedState!==null){a&&Fm(t),$r(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,ne=n):(a&&mh(t),$r(a))}}Ge=null}function $r(t){for(;ne!==null;){var e=ne,a=t,n=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){a=void 0,l=n.memoizedProps,n=n.memoizedState;var i=e.stateNode;try{var o=Tl(e.type,l);a=i.getSnapshotBeforeUpdate(o,n),i.__reactInternalSnapshotBeforeUpdate=a}catch(r){bt(e,e.return,r)}}break;case 3:if((l&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)Zd(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Zd(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=en(n.memoizedProps,n.stateNode),l=e.memoizedProps,l=sn(l.default,l.update),l!=="none"&&qi(n,a,l,n.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(D(163))}if(n=e.sibling,n!==null){n.return=e.return,ne=n;break}ne=e.return}}function bh(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ta(t,a),n&4&&ir(5,a);break;case 1:if(Ta(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(o){bt(a,a.return,o)}else{var l=Tl(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){bt(a,a.return,o)}}n&64&&ch(a),n&512&&Ea(a,a.return);break;case 3:if(Ta(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{x1(t,e)}catch(o){bt(a,a.return,o)}}break;case 27:e===null&&n&4&&fh(a);case 26:case 5:Ta(t,a),e===null&&n&4&&Td(a),n&512&&Ea(a,a.return);break;case 12:Ta(t,a);break;case 31:Ta(t,a),n&4&&wh(t,a);break;case 13:Ta(t,a),n&4&&kh(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Q5.bind(null,a),Nw(t,a))));break;case 22:if(n=a.memoizedState!==null||ae,!n){var i=e!==null&&e.memoizedState!==null||mt;e=ae,l=mt,ae=n,(mt=i)&&!l?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),ga(t,a,n)):Ta(t,a),ae=e,mt=l}break;case 30:Ta(t,a),n&512&&Ea(a,a.return);break;case 7:n&512&&Ea(a,a.return);default:Ta(t,a)}}function Bd(t,e){for(t=t.child;t!==null;)yh(t,e),t=t.sibling}function yh(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var l=t.stateNode,i=t.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){bt(t,t.return,s)}_d(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,st=!0}catch(s){bt(t,t.return,s)}break;case 18:try{var r=t.stateNode;e?ag(r,!0):ag(t.stateNode,!1)}catch(s){bt(t,t.return,s)}break;case 22:case 23:t.memoizedState===null&&Bd(t,e);break;default:Bd(t,e)}}function _d(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,n=e;switch(a.tag){case 4:yh(a,n);break t;case 22:a.memoizedState===null&&_d(a,n);break t;default:_d(a,n)}}t=t.sibling}}function xh(t){var e=t.alternate;e!==null&&(t.alternate=null,xh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&tc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Bt=null,De=!1;function ma(t,e,a){for(a=a.child;a!==null;)vh(t,e,a),a=a.sibling}function vh(t,e,a){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount($o,a)}catch{}switch(a.tag){case 26:mt||re(a,e),ma(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!mt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mt||re(a,e),Mo(a);var n=Bt,l=De;In(a.type)&&(Bt=a.stateNode,De=!1),ma(t,e,a),rb(a.stateNode,a.type,a.memoizedProps),Bt=n,De=l;break;case 5:mt||re(a,e),Mo(a);case 6:if(a.tag===6&&Mo(a),n=Bt,l=De,Bt=null,ma(t,e,a),Bt=n,De=l,Bt!==null)if(De)try{(Bt.nodeType===9?Bt.body:Bt.nodeName==="HTML"?Bt.ownerDocument.body:Bt).removeChild(a.stateNode),st=!0}catch(i){bt(a,e,i)}else try{Bt.removeChild(a.stateNode),st=!0}catch(i){bt(a,e,i)}break;case 18:Bt!==null&&(De?(t=Bt,eg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fi(t)):eg(Bt,a.stateNode));break;case 4:n=Bt,l=De,Bt=a.stateNode.containerInfo,De=!0,ma(t,e,a),Bt=n,De=l;break;case 0:case 11:case 14:case 15:Kn(2,a,e),mt||Kn(4,a,e),ma(t,e,a);break;case 1:mt||(re(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&uh(a,e,n)),ma(t,e,a);break;case 21:ma(t,e,a);break;case 22:mt=(n=mt)||a.memoizedState!==null,ma(t,e,a),mt=n;break;case 30:re(a,e),ma(t,e,a);break;case 7:mt||re(a,e),ma(t,e,a);break;default:ma(t,e,a)}}function wh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fi(t)}catch(a){bt(e,e.return,a)}}}function kh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fi(t)}catch(a){bt(e,e.return,a)}}function _5(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Ym),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Ym),e;default:throw Error(D(435,t.tag))}}function Pr(t,e){var a=_5(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var l=X5.bind(null,t,n);n.then(l,l)}})}function ke(t,e,a){var n=e.deletions;if(n!==null)for(var l=0;l<n.length;l++){var i=n[l],o=t,r=e,s=r;t:for(;s!==null;){switch(s.tag){case 27:if(In(s.type)){Bt=s.stateNode,De=!1;break t}break;case 5:Bt=s.stateNode,De=!1;break t;case 3:case 4:Bt=s.stateNode.containerInfo,De=!0;break t}s=s.return}if(Bt===null)throw Error(D(160));vh(o,r,i),Bt=null,De=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Sh(e,t,a),e=e.sibling}var ha=null;function Sh(t,e,a){var n=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var i=0;i<n.length;i++){var o=n[i];o.ref.impl=o.nextImpl}ke(e,t,a),Se(t),l&4&&(Kn(3,t,t.return),ir(3,t),Kn(5,t,t.return));break;case 1:ke(e,t,a),Se(t),l&512&&(mt||n===null||re(n,n.return)),l&64&&ae&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(i=ha,ke(e,t,a),Se(t),l&512&&(mt||n===null||re(n,n.return)),l&4)if(l=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(ae)t.stateNode=Ih(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,l=i.ownerDocument||i;e:switch(e){case"title":n=l.getElementsByTagName("title")[0],(!n||n[er]||n[se]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=l.createElement(e),l.head.insertBefore(n,l.querySelector("head > title"))),fe(n,e,a),n[se]=t,le(n),e=n;break t;case"link":if(i=ug("link","href",l).get(e+(a.href||""))){for(o=0;o<i.length;o++)if(n=i[o],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(o,1);break e}}n=l.createElement(e),fe(n,e,a),l.head.appendChild(n);break;case"meta":if(i=ug("meta","content",l).get(e+(a.content||""))){for(o=0;o<i.length;o++)if(n=i[o],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(o,1);break e}}n=l.createElement(e),fe(n,e,a),l.head.appendChild(n);break;default:throw Error(D(468,e))}n[se]=t,le(n),e=n}t.stateNode=e}else ae||Wd(i,t.type,t.stateNode);else t.stateNode=cg(i,a,t.memoizedProps);else l!==a?(l===null?(e=n.stateNode,e===null||mt||e.parentNode.removeChild(e)):l.count--,a===null?ae||Wd(i,t.type,t.stateNode):cg(i,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ou(t,t.memoizedProps,n.memoizedProps);break;case 27:ke(e,t,a),Se(t),l&512&&(mt||n===null||re(n,n.return)),n!==null&&l&4&&Ou(t,t.memoizedProps,n.memoizedProps);break;case 5:if(i=Na,Na=!1,ke(e,t,a),Na=i,Se(t),l&512&&(mt||n===null||re(n,n.return)),t.flags&32){e=t.stateNode;try{zi(e,""),st=!0}catch(g){bt(t,t.return,g)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Ou(t,e,n!==null?n.memoizedProps:e)),l&1024&&(_u=!0);break;case 6:if(ke(e,t,a),Se(t),l&4){if(t.stateNode===null)throw Error(D(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,st=!0}catch(g){bt(t,t.return,g)}}break;case 3:if(st=!1,vs=null,i=ha,ha=Ko(e.containerInfo),ke(e,t,a),ha=i,Se(t),l&4&&n!==null&&n.memoizedState.isDehydrated)try{Fi(e.containerInfo)}catch(g){bt(t,t.return,g)}_u&&(_u=!1,Nh(t)),st=!1;break;case 4:l=Na,Na=ae,n=Xp(),i=ha,ha=Ko(t.stateNode.containerInfo),ke(e,t,a),Se(t),ha=i,st&&wo&&(Vs=!0),st=n,Na=l;break;case 12:ke(e,t,a),Se(t);break;case 31:ke(e,t,a),Se(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pr(t,e)));break;case 13:ke(e,t,a),Se(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(pc=Qe()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pr(t,e)));break;case 22:i=t.memoizedState!==null,o=n!==null&&n.memoizedState!==null;var r=ae,s=mt,c=Na;ae=r||i,Na=c||i,mt=s||o,ke(e,t,a),mt=s,Na=c,ae=r,Se(t),l&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||n===null||o||ae||mt||(e=o||mt,a=ae,n=mt,ae=i||ae,mt=e,Nn(t,2),ae=a,mt=n),!i&&Na||Bd(t,i)),l&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Pr(t,a))));break;case 19:ke(e,t,a),Se(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pr(t,e)));break;case 30:l&512&&(mt||n===null||re(n,n.return)),l=Xp(),i=wo,o=(a&335544064)===a,r=t.memoizedProps,wo=o&&sn(r.default,r.update)!=="none",ke(e,t,a),Se(t),o&&n!==null&&st&&(t.flags|=4),wo=i,st=l;break;case 21:break;case 7:l&512&&(mt||n===null||re(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:ke(e,t,a),Se(t)}}function Se(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(dh(n)){a=n;break}n=n.return}n=null;for(var l=t.return;l!==null;){if(Ff(l)){var i=l.stateNode;n===null?n=[i]:n.push(i)}if(Hf(l))break;l=l.return}var o=n;if(a==null)throw Error(D(160));switch(a.tag){case 27:var r=a.stateNode,s=Bu(t);qs(t,s,r,o);break;case 5:var c=a.stateNode;a.flags&32&&(zi(c,""),a.flags&=-33);var g=Bu(t);qs(t,g,c,o);break;case 3:case 4:var h=a.stateNode.containerInfo,u=Bu(t);Ed(t,u,h,o);break;default:throw Error(D(161))}}catch(b){bt(t,t.return,b)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Nh(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Nh(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Hi=!0,e.reset(),Hi=!1),t=t.sibling}}function ti(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Ch(e,t),e=e.sibling;else hh(e,!1)}function Ch(t,e){var a=t.alternate;if(a===null)zd(t,!1);else switch(t.tag){case 3:if(Od=Ca=!1,Um(),ti(e,t),!Ca&&!Vs){if(t=za,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var l=t[n+1];$h(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Od=!0}za=null;break;case 5:ti(e,t);break;case 4:n=Ca,Ca=!1,ti(e,t),Ca&&(Vs=!0),Ca=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?zd(t,!1):ti(e,t));break;case 30:n=Ca,l=Um(),Ca=!1,ti(e,t),Ca&&(t.flags|=4);var i=t.memoizedProps,o=t.stateNode;e=en(i,o),o=en(a.memoizedProps,o);var r=sn(i.default,i.update);r==="none"?e=!1:(i=a.memoizedState,a.memoizedState=null,a=t.child,Me=0,e=Uf(t,a,e,o,r,i,!0),Me!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Mi(t,t.memoizedProps.onUpdate),za=l):l!==null&&(l.push.apply(l,za),za=l),Ca=(t.flags&32)!==0?!0:n;break;default:ti(e,t)}}function Ta(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)bh(t,e.alternate,e),e=e.sibling}function Nn(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:Kn(4,a,a.return),Nn(a,n);break;case 1:re(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&uh(a,a.return,l),Nn(a,n);break;case 27:(n&2)!==0&&rb(a.stateNode,a.type,a.memoizedProps);case 5:re(a,a.return),a.tag!==5&&a.tag!==27||Mo(a),Nn(a,n);break;case 6:Mo(a);break;case 26:re(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||mt||l.parentNode.removeChild(l),Nn(a,n);break;case 22:a.memoizedState===null&&Nn(a,n);break;case 30:re(a,a.return),Nn(a,n);break;case 7:re(a,a.return);default:Nn(a,n)}t=t.sibling}}function ga(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,l=t,i=e,o=i.flags,r=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ga(l,i,a),ir(4,i);break;case 1:if(ga(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(g){bt(n,n.return,g)}if(n=i,l=n.updateQueue,l!==null){var s=n.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)y1(c[l],s)}catch(g){bt(n,n.return,g)}}r&&o&64&&ch(i),Ea(i,i.return);break;case 27:(a&2)!==0&&fh(i);case 5:i.tag!==5&&i.tag!==27||Hm(i),ga(l,i,a),r&&n===null&&o&4&&Td(i),Ea(i,i.return);break;case 6:Hm(i);break;case 26:s=i.stateNode,i.memoizedState!==null||s===null||ae||Wd(Ko(s.ownerDocument),i.type,s),ga(l,i,a),r&&n===null&&o&4&&Td(i),Ea(i,i.return);break;case 12:ga(l,i,a);break;case 31:ga(l,i,a),r&&o&4&&wh(l,i);break;case 13:ga(l,i,a),r&&o&4&&kh(l,i);break;case 22:i.memoizedState===null&&ga(l,i,a),Ea(i,i.return);break;case 30:ga(l,i,a),Ea(i,i.return);break;case 7:Ea(i,i.return);default:ga(l,i,a)}e=e.sibling}}function Yf(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&nr(a))}function jf(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&nr(t))}function aa(t,e,a,n){var l=(a&335544064)===a;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)Th(t,e,a,n),e=e.sibling;else l&&gh(e)}function Th(t,e,a,n){var l=(a&335544064)===a;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&hs(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:aa(t,e,a,n),i&2048&&ir(9,e);break;case 1:aa(t,e,a,n);break;case 3:aa(t,e,a,n),l&&Od&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&nr(i)));break;case 12:if(i&2048){aa(t,e,a,n),i=e.stateNode;try{var o=e.memoizedProps,r=o.id,s=o.onPostCommit;typeof s=="function"&&s(r,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(c){bt(e,e.return,c)}}else aa(t,e,a,n);break;case 31:aa(t,e,a,n);break;case 13:aa(t,e,a,n);break;case 23:break;case 22:o=e.stateNode,r=e.alternate,e.memoizedState!==null?(l&&r!==null&&r.memoizedState===null&&hs(r),o._visibility&2?aa(t,e,a,n):Oo(t,e)):(l&&r!==null&&r.memoizedState!==null&&hs(e),o._visibility&2?aa(t,e,a,n):(o._visibility|=2,ai(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),i&2048&&Yf(r,e);break;case 24:aa(t,e,a,n),i&2048&&jf(e.alternate,e);break;case 30:l&&(i=e.alternate,i!==null&&(Ra(i.child,!0),Ra(e.child,!0))),aa(t,e,a,n);break;default:aa(t,e,a,n)}}function ai(t,e,a,n,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,o=e,r=a,s=n,c=o.flags;switch(o.tag){case 0:case 11:case 15:ai(i,o,r,s,l),ir(8,o);break;case 23:break;case 22:var g=o.stateNode;o.memoizedState!==null?g._visibility&2?ai(i,o,r,s,l):Oo(i,o):(g._visibility|=2,ai(i,o,r,s,l)),l&&c&2048&&Yf(o.alternate,o);break;case 24:ai(i,o,r,s,l),l&&c&2048&&jf(o.alternate,o);break;default:ai(i,o,r,s,l)}e=e.sibling}}function Oo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,l=n.flags;switch(n.tag){case 22:Oo(a,n),l&2048&&Yf(n.alternate,n);break;case 24:Oo(a,n),l&2048&&jf(n.alternate,n);break;default:Oo(a,n)}e=e.sibling}}var fl=8192;function cl(t,e,a){if(t.subtreeFlags&fl)for(t=t.child;t!==null;)Eh(t,e,a),t=t.sibling}function Eh(t,e,a){switch(t.tag){case 26:cl(t,e,a),t.flags&fl&&(t.memoizedState!==null?Fw(a,ha,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&fg(a,t)));break;case 5:cl(t,e,a),t.flags&fl&&(t=t.stateNode,(e&335544128)===e&&fg(a,t));break;case 3:case 4:var n=ha;ha=Ko(t.stateNode.containerInfo),cl(t,e,a),ha=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=fl,fl=16777216,cl(t,e,a),fl=n):cl(t,e,a));break;case 30:if((t.flags&fl)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var l=t.stateNode;l.paired=null,Ge===null&&(Ge=new Map),Ge.set(n,l)}cl(t,e,a);break;default:cl(t,e,a)}}function zh(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function mo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ne=n,Ah(n,t)}zh(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dh(t),t=t.sibling}function Dh(t){switch(t.tag){case 0:case 11:case 15:mo(t),t.flags&2048&&Kn(9,t,t.return);break;case 3:mo(t);break;case 12:mo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,bs(t)):mo(t);break;default:mo(t)}}function bs(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];ne=n,Ah(n,t)}zh(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Kn(8,e,e.return),bs(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,bs(e));break;default:bs(e)}t=t.sibling}}function Ah(t,e){for(;ne!==null;){var a=ne;switch(a.tag){case 0:case 11:case 15:Kn(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:nr(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,ne=n;else t:for(a=t;ne!==null;){n=ne;var l=n.sibling,i=n.return;if(xh(n),n===a){ne=null;break t}if(l!==null){l.return=i,ne=l;break t}ne=i}}}var R5={getCacheForType:function(t){var e=ce(Xt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ce(Xt).controller.signal}},L5=typeof WeakMap=="function"?WeakMap:Map,ft=0,Nt=null,at=null,lt=0,gt=0,Ye=null,Mn=!1,Gi=!1,qf=!1,on=0,Yt=0,Zn=0,xl=0,Qs=0,Ve=0,Ai=0,Bo=null,Ae=null,Rd=!1,pc=0,Mh=0,Xs=1/0,Ks=null,Yn=null,Ht=0,ya=null,El=null,_a=0,Ld=0,Hd=null,Oh=null,Si=null,Ni=null,Ci=null,_o=0,ys=null;function Ze(){return(ft&2)!==0&&lt!==0?lt&-lt:V.T!==null?Vf():Lg()}function Bh(){if(Ve===0)if((lt&536870912)===0||P){var t=Yr;Yr<<=1,(Yr&3932160)===0&&(Yr=262144),Ve=t}else Ve=536870912;return t=pe.current,t!==null&&(t.flags|=32),Ve}function Mi(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=tb(en(t.memoizedProps,a))),Ni===null&&(Ni=[]),Ni.push(e.bind(null,n))}}function Be(t,e,a){(t===Nt&&(gt===2||gt===9)||t.cancelPendingCommit!==null)&&(Oi(t,0),On(t,lt,Ve,!1)),tr(t,a),((ft&2)===0||t!==Nt)&&(t===Nt&&((ft&2)===0&&(xl|=a),Yt===4&&On(t,lt,Ve,!1)),Ha(t))}function _h(t,e,a){if((ft&6)!==0)throw Error(D(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Po(t,e),l=n?U5(t,e):Ru(t,e,!0),i=n;do{if(l===0){Gi&&!n&&On(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!H5(a)){l=Ru(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var o=0;else o=t.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;t:{var r=t;l=Bo;var s=r.current.memoizedState.isDehydrated;if(s&&(Oi(r,o).flags|=256),o=Ru(r,o,!1),o!==2&&o!==6){if(qf&&!s){r.errorRecoveryDisabledLanes|=i,xl|=i,l=4;break t}i=Ae,Ae=l,i!==null&&(Ae===null?Ae=i:Ae.push.apply(Ae,i))}l=o}if(i=!1,l!==2)continue}}if(l===1){Oi(t,0),On(t,e,0,!0);break}t:{switch(n=t,i=l,i){case 0:case 1:throw Error(D(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:On(n,e,Ve,!Mn);break t;case 2:Ae=null;break;case 3:case 5:break;default:throw Error(D(329))}if((e&62914560)===e&&(l=pc+300-Qe(),10<l)){if(On(n,e,Ve,!Mn),Ps(n,0,!0)!==0)break t;_a=e,n.timeoutHandle=Xf(jm.bind(null,n,a,Ae,Ks,Rd,e,Ve,xl,Ai,Mn,i,"Throttled",-0,0),l);break t}jm(n,a,Ae,Ks,Rd,e,Ve,xl,Ai,Mn,i,null,-0,0)}}break}while(!0);Ha(t)}function jm(t,e,a,n,l,i,o,r,s,c,g,h,u,b){t.timeoutHandle=-1;var S=e.subtreeFlags,C=(i&335544064)===i;if(h=null,(C||S&8192||(S&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Aa},Ge=null,Eh(e,i,h),C&&(S=h,C=t.containerInfo,C=(C.nodeType===9?C:C.ownerDocument).__reactViewTransition,C!=null&&(S.count++,S.waitingForViewTransition=!0,S=Zo.bind(S),C.finished.then(S,S))),S=(i&62914560)===i?pc-Qe():(i&4194048)===i?Mh-Qe():0,S=Uw(h,S),S!==null)){_a=i,t.cancelPendingCommit=S(Gm.bind(null,t,e,i,a,n,l,o,r,s,c,g,h,null,u,b)),On(t,i,o,!c);return}Gm(t,e,i,a,n,l,o,r,s,c,g,h)}function H5(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Je(i(),l))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function On(t,e,a,n){e=Mg(t,e),e&=~Qs,e&=~xl,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var l=e;0<l;){var i=31-Ke(l),o=1<<i;n[i]=-1,l&=~o}a!==0&&Bg(t,a,e)}function mc(){return(ft&6)===0?(or(0,!1),!1):!0}function Gf(){if(at!==null){if(gt===0)var t=at.return;else t=at,Wa=Ol=null,Tf(t),vi=null,jo=0,t=at;for(;t!==null;)sh(t.alternate,t),t=t.return;at=null}}function Oi(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,iw(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),_a=0,Gf(),Nt=t,at=a=$a(t.current,null),lt=e,gt=0,Ye=null,Mn=!1,Gi=Po(t,e),qf=!1,Ai=Ve=Qs=xl=Zn=Yt=0,Ae=Bo=null,Rd=!1,on=Mg(t,e),lc(),a}function Rh(t,e){I=null,V.H=Us,e===ji||e===rc?(e=mm(),gt=3):e===yf?(e=mm(),gt=4):gt=e===_f?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ye=e,at===null&&(Yt=1,Ys(t,ra(e,t.current)))}function Lh(){var t=pe.current;return t===null?!0:(lt&4194048)===lt?xe===null:(lt&62914560)===lt||(lt&536870912)!==0?t===xe:!1}function Hh(){var t=V.H;return V.H=Us,t===null?Us:t}function Fh(){var t=V.A;return V.A=R5,t}function Zs(){Yt=4,Mn||(lt&4194048)!==lt&&pe.current!==null||(Gi=!0),(Zn&134217727)===0&&(xl&134217727)===0||Nt===null||On(Nt,lt,Ve,!1)}function Ru(t,e,a){var n=ft;ft|=2;var l=Hh(),i=Fh();(Nt!==t||lt!==e)&&(Ks=null,Oi(t,e)),e=!1;var o=Yt;t:do try{if(gt!==0&&at!==null){var r=at,s=Ye;switch(gt){case 8:Gf(),o=6;break t;case 3:case 2:case 9:case 6:pe.current===null&&(e=!0);var c=gt;if(gt=0,Ye=null,gi(t,r,s,c),a&&Gi){o=0;break t}break;default:c=gt,gt=0,Ye=null,gi(t,r,s,c)}}F5(),o=Yt;break}catch(g){Rh(t,g)}while(!0);return e&&t.shellSuspendCounter++,Wa=Ol=null,ft=n,V.H=l,V.A=i,at===null&&(Nt=null,lt=0,lc()),o}function F5(){for(;at!==null;)Uh(at)}function U5(t,e){var a=ft;ft|=2;var n=Hh(),l=Fh();Nt!==t||lt!==e?(Ks=null,Xs=Qe()+500,Oi(t,e)):Gi=Po(t,e);t:do try{if(gt!==0&&at!==null){e=at;var i=Ye;e:switch(gt){case 1:gt=0,Ye=null,gi(t,e,i,1);break;case 2:case 9:if(pm(i)){gt=0,Ye=null,qm(e);break}e=function(){gt!==2&&gt!==9||Nt!==t||(gt=7),Ha(t)},i.then(e,e);break t;case 3:gt=7;break t;case 4:gt=5;break t;case 7:pm(i)?(gt=0,Ye=null,qm(e)):(gt=0,Ye=null,gi(t,e,i,7));break;case 5:var o=null;switch(at.tag){case 26:o=at.memoizedState;case 5:case 27:var r=at;if(o?ub(o):r.stateNode.complete){gt=0,Ye=null;var s=r.sibling;if(s!==null)at=s;else{var c=r.return;c!==null?(at=c,gc(c)):at=null}break e}}gt=0,Ye=null,gi(t,e,i,5);break;case 6:gt=0,Ye=null,gi(t,e,i,6);break;case 8:Gf(),Yt=6;break t;default:throw Error(D(462))}}Y5();break}catch(g){Rh(t,g)}while(!0);return Wa=Ol=null,V.H=n,V.A=l,ft=a,at!==null?0:(Nt=null,lt=0,lc(),Yt)}function Y5(){for(;at!==null&&!nv();)Uh(at)}function Uh(t){var e=rh(t.alternate,t,on);t.memoizedProps=t.pendingProps,e===null?gc(t):at=e}function qm(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Am(a,e,e.pendingProps,e.type,void 0,lt);break;case 11:e=Am(a,e,e.pendingProps,e.type.render,e.ref,lt);break;case 5:Tf(e);var n=e;n===ie&&(P?(Os(n),n.tag===5&&n.stateNode!=null&&(Dt=n.stateNode)):(Os(n),P=!0));default:sh(a,e),e=at=c1(e,on),e=rh(a,e,on)}t.memoizedProps=t.pendingProps,e===null?gc(t):at=e}function gi(t,e,a,n){Wa=Ol=null,Tf(e),vi=null,jo=0;var l=e.return;try{if(E5(t,l,e,a,lt)){Yt=1,Ys(t,ra(a,t.current)),at=null;return}}catch(i){if(l!==null)throw at=l,i;Yt=1,Ys(t,ra(a,t.current)),at=null;return}e.flags&32768?(P||n===1?t=!0:Gi||(lt&536870912)!==0?t=!1:(Mn=t=!0,(n===2||n===9||n===3||n===6)&&(n=pe.current,n!==null&&n.tag===13&&(n.flags|=16384))),Yh(e,t)):gc(e)}function gc(t){var e=t;do{if((e.flags&32768)!==0){Yh(e,Mn);return}t=e.return;var a=M5(e.alternate,e,on);if(a!==null){at=a;return}if(e=e.sibling,e!==null){at=e;return}at=e=t}while(e!==null);Yt===0&&(Yt=5)}function Yh(t,e){do{var a=O5(t.alternate,t);if(a!==null){a.flags&=32767,at=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){at=t;return}at=t=a}while(t!==null);Yt=6,at=null}function Gm(t,e,a,n,l,i,o,r,s,c,g,h){t.cancelPendingCommit=null;do hc();while(Ht!==0);if((ft&6)!==0)throw Error(D(327));if(e!==null){if(e===t.current)throw Error(D(177));t===Nt&&(at=Nt=null,lt=0),El=e,ya=t,_a=a,Hd=l,Oh=n,j5(t,e,a,o,r,s,h)}}function j5(t,e,a,n,l,i,o){var r=e.lanes|e.childLanes;if(Ld=r,r|=ff,pv(t,a,r,n,l,i),Ni=null,(a&335544064)===a?(Ci=g5(t),n=10262):(Ci=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,K5(Es,function(){return jd(),null})):(t.callbackNode=null,t.callbackPriority=0),Gs=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=V.T,V.T=null,l=pt.p,pt.p=2,i=ft,ft|=4;try{B5(t,e,a)}finally{ft=i,pt.p=l,V.T=n}}Ht=1,Gs?Si=dw(o,t.containerInfo,Ci,Fd,Ud,G5,Yd,jd,q5,null,null):(Fd(),Ud(),Yd())}function q5(t){if(Ht!==0){var e=ya.onRecoverableError;e(t,{componentStack:null})}}function G5(){Ht===3&&(Ht=0,Ch(El,ya),Ht=4)}function Fd(){if(Ht===1){Ht=0;var t=ya,e=El,a=_a,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=V.T,V.T=null;var l=pt.p;pt.p=2;var i=ft;ft|=4;try{wo=Vs=!1,Sh(e,t,a),a=Qd;var o=e1(t.containerInfo),r=a.focusedElem,s=a.selectionRange;if(o!==r&&r&&r.ownerDocument&&t1(r.ownerDocument.documentElement,r)){if(s!==null&&df(r)){var c=s.start,g=s.end;if(g===void 0&&(g=c),"selectionStart"in r)r.selectionStart=c,r.selectionEnd=Math.min(g,r.value.length);else{var h=r.ownerDocument||document,u=h&&h.defaultView||window;if(u.getSelection){var b=u.getSelection(),S=r.textContent.length,C=Math.min(s.start,S),E=s.end===void 0?C:Math.min(s.end,S);!b.extend&&C>E&&(o=E,E=C,C=o);var p=im(r,C),f=im(r,E);if(p&&f&&(b.rangeCount!==1||b.anchorNode!==p.node||b.anchorOffset!==p.offset||b.focusNode!==f.node||b.focusOffset!==f.offset)){var m=h.createRange();m.setStart(p.node,p.offset),b.removeAllRanges(),C>E?(b.addRange(m),b.extend(f.node,f.offset)):(m.setEnd(f.node,f.offset),b.addRange(m))}}}}for(h=[],b=r;b=b.parentNode;)b.nodeType===1&&h.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<h.length;r++){var v=h[r];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Hi=!!Vd,Qd=Vd=null}finally{ft=i,pt.p=l,V.T=n}}t.current=e,Ht=2}}function Ud(){if(Ht===2){Ht=0;var t=ya,e=El,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=V.T,V.T=null;var n=pt.p;pt.p=2;var l=ft;ft|=4;try{bh(t,e.alternate,e)}finally{ft=l,pt.p=n,V.T=a}}Ht=3}}function Yd(){if(Ht===4||Ht===3){Ht=0;var t=Si;Si=null,lv();var e=ya,a=El,n=_a,l=Oh,i=(n&335544064)===n?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?Ht=5:(Ht=0,El=ya=null,jh(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(Yn=null),lf(n),a=a.stateNode,Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot($o,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=V.T,i=pt.p,pt.p=2,V.T=null;try{for(var o=e.onRecoverableError,r=0;r<l.length;r++){var s=l[r];o(s.value,{componentStack:s.stack})}}finally{V.T=a,pt.p=i}}if(l=Ni,o=Ci,Ci=null,l!==null&&(Ni=null,o===null&&(o=[]),t!==null))for(s=0;s<l.length;s++)a=(0,l[s])(o),a!==void 0&&t.finished.finally(a);(_a&3)!==0&&hc(),Ha(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===ys?_o++:(_o=0,ys=e):(_o=0,ys=null),or(0,!1)}}function jh(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,nr(e)))}function hc(){return Si!==null&&(Si.skipTransition(),Si=null),Fd(),Ud(),Yd(),jd()}function jd(){if(Ht!==5)return!1;var t=ya,e=Ld;Ld=0;var a=lf(_a),n=V.T,l=pt.p;try{pt.p=32>a?32:a,V.T=null,a=Hd,Hd=null;var i=ya,o=_a;if(Ht=0,El=ya=null,_a=0,(ft&6)!==0)throw Error(D(331));var r=ft;if(ft|=4,Dh(i.current),Th(i,i.current,o,a),ft=r,or(0,!1),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot($o,i)}catch{}return!0}finally{pt.p=l,V.T=n,jh(t,e)}}function Vm(t,e,a){e=ra(a,e),e=vd(t.stateNode,e,2),t=Hn(t,e,2),t!==null&&(tr(t,2),Ha(t))}function bt(t,e,a){if(t.tag===3)Vm(t,t,a);else for(;e!==null;){if(e.tag===3){Vm(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Yn===null||!Yn.has(n))){t=ra(a,t),a=ah(2),n=Hn(e,a,2),n!==null&&(nh(a,n,e,t),tr(n,2),Ha(n));break}}e=e.return}}function Lu(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new L5;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(a)||(qf=!0,l.add(a),t=V5.bind(null,t,e,a),e.then(t,t))}function V5(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Nt===t&&(lt&a)===a&&((Yt===4||Yt===3&&(lt&62914560)===lt&&300>Qe()-pc)&&(ft&2)===0?Oi(t,0):Qs|=a,Ai===lt&&(Ai=0)),Ha(t)}function qh(t,e){e===0&&(e=Og()),t=Ml(t,e),t!==null&&(tr(t,e),Ha(t))}function Q5(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),qh(t,a)}function X5(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(D(314))}n!==null&&n.delete(e),qh(t,a)}function K5(t,e){return af(t,e)}var Bi=null,ni=null,qd=!1,Js=!1,Hu=!1,Bn=0;function Ha(t){t!==ni&&t.next===null&&(ni===null?Bi=ni=t:ni=ni.next=t),Js=!0,qd||(qd=!0,J5())}function or(t,e){if(!Hu&&Js){Hu=!0;do for(var a=!1,n=Bi;n!==null;){if(!e)if(t!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var o=n.suspendedLanes,r=n.pingedLanes;i=(1<<31-Ke(42|t)+1)-1,i&=l&~(o&~r),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Qm(n,i))}else i=lt,i=Ps(n,n===Nt?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Po(n,i)||(a=!0,Qm(n,i));n=n.next}while(a);Hu=!1}}function Z5(){Gh()}function Gh(){Js=qd=!1;var t=0;Bn!==0&&lw()&&(t=Bn);for(var e=Qe(),a=null,n=Bi;n!==null;){var l=n.next,i=Vh(n,e);i===0?(n.next=null,a===null?Bi=l:a.next=l,l===null&&(ni=a)):(a=n,(t!==0||(i&3)!==0)&&(Js=!0)),n=l}Ht!==0&&Ht!==5||or(t,!1),Bn!==0&&(Bn=0)}function Vh(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var o=31-Ke(i),r=1<<o,s=l[o];s===-1?((r&a)===0||(r&n)!==0)&&(l[o]=fv(r,e)):s<=e&&(t.expiredLanes|=r),i&=~r}if(e=Nt,a=lt,a=Ps(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(gt===2||gt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&gu(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Po(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&gu(n),lf(a)){case 2:case 8:a=Dg;break;case 32:a=Es;break;case 268435456:a=Ag;break;default:a=Es}return n=Qh.bind(null,t),a=af(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&gu(n),t.callbackPriority=2,t.callbackNode=null,2}function Qh(t,e){if(Ht!==0&&Ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(hc()&&t.callbackNode!==a)return null;var n=lt;return n=Ps(t,t===Nt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(_h(t,n,e),Vh(t,Qe()),t.callbackNode!=null&&t.callbackNode===a?Qh.bind(null,t):null)}function Qm(t,e){if(hc())return null;_h(t,e,!0)}function J5(){ow(function(){(ft&6)!==0?af(zg,Z5):Gh()})}function Vf(){if(Bn===0){var t=Sl;t===0&&(t=Ur,Ur<<=1,(Ur&261888)===0&&(Ur=256)),Bn=t}return Bn}function Xm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:os(t)}function I5(t,e,a,n,l){if(e==="submit"&&a&&a.stateNode===l){var i=Xm((l[Re]||null).action),o=n.submitter;o&&(e=(e=o[Re]||null)?Xm(e.formAction):o.getAttribute("formAction"),e!==null&&(i=e,o=null));var r=new ec("action","action",null,n,l);t.push({event:r,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Bn!==0){var s=new FormData(l,o);yd(a,{pending:!0,data:s,method:l.method,action:i},null,s)}}else typeof i=="function"&&(r.preventDefault(),s=new FormData(l,o),yd(a,{pending:!0,data:s,method:l.method,action:i},i,s))},currentTarget:l}]})}}for(ts=0;ts<rd.length;ts++)es=rd[ts],Km=es.toLowerCase(),Zm=es[0].toUpperCase()+es.slice(1),xa(Km,"on"+Zm);var es,Km,Zm,ts;xa(n1,"onAnimationEnd");xa(l1,"onAnimationIteration");xa(i1,"onAnimationStart");xa("dblclick","onDoubleClick");xa("focusin","onFocus");xa("focusout","onBlur");xa(r5,"onTransitionRun");xa(s5,"onTransitionStart");xa(c5,"onTransitionCancel");xa(o1,"onTransitionEnd");Ei("onMouseEnter",["mouseout","mouseover"]);Ei("onMouseLeave",["mouseout","mouseover"]);Ei("onPointerEnter",["pointerout","pointerover"]);Ei("onPointerLeave",["pointerout","pointerover"]);Dl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Dl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Dl("onBeforeInput",["compositionend","keypress","textInput","paste"]);Dl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Dl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Dl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W5=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vo));function Xh(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],l=n.event;n=n.listeners;t:{var i=void 0;if(e)for(var o=n.length-1;0<=o;o--){var r=n[o],s=r.instance,c=r.currentTarget;if(r=r.listener,s!==i&&l.isPropagationStopped())break t;i=r,l.currentTarget=c;try{i(l)}catch(g){Ds(g)}l.currentTarget=null,i=s}else for(o=0;o<n.length;o++){if(r=n[o],s=r.instance,c=r.currentTarget,r=r.listener,s!==i&&l.isPropagationStopped())break t;i=r,l.currentTarget=c;try{i(l)}catch(g){Ds(g)}l.currentTarget=null,i=s}}}}function et(t,e){var a=e[qp];a===void 0&&(a=e[qp]=new Set);var n=t+"__bubble";a.has(n)||(Kh(e,t,2,!1),a.add(n))}function Fu(t,e,a){var n=0;e&&(n|=4),Kh(a,t,n,e)}var as="_reactListening"+Math.random().toString(36).slice(2);function Qf(t){if(!t[as]){t[as]=!0,Fg.forEach(function(a){a!=="selectionchange"&&(W5.has(a)||Fu(a,!1,t),Fu(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[as]||(e[as]=!0,Fu("selectionchange",!1,e))}}function Kh(t,e,a,n){switch(bb(e)){case 2:var l=Gw;break;case 8:l=Vw;break;default:l=$f}a=l.bind(null,e,a,t),l=void 0,!nd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?t.addEventListener(e,a,{capture:!0,passive:l}):t.addEventListener(e,a,!0):l!==void 0?t.addEventListener(e,a,{passive:l}):t.addEventListener(e,a,!1)}function Uu(t,e,a,n,l){var i=n;if((e&1)===0&&(e&2)===0&&n!==null)t:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var r=n.stateNode.containerInfo;if(r===l)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;r!==null;){if(o=pl(r),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){n=i=o;continue t}r=r.parentNode}}n=n.return}Xg(function(){var c=i,g=rf(a),h=[];t:{var u=r1.get(t);if(u!==void 0){var b=ec,S=t;switch(t){case"keypress":if(ss(a)===0)break t;case"keydown":case"keyup":b=Hv;break;case"focusin":S="focus",b=wu;break;case"focusout":S="blur",b=wu;break;case"beforeblur":case"afterblur":b=wu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=Ip;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Cv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=qv;break;case n1:case l1:case i1:b=zv;break;case o1:b=Vv;break;case"scroll":case"scrollend":b=Sv;break;case"wheel":b=Xv;break;case"copy":case"cut":case"paste":b=Av;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=$p;break;case"submit":b=Yv;break;case"toggle":case"beforetoggle":b=Zv}var C=(e&4)!==0,E=!C&&(t==="scroll"||t==="scrollend"),p=C?u!==null?u+"Capture":null:u;C=[];for(var f=c,m;f!==null;){var v=f;if(m=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||m===null||p===null||(v=Lo(f,p),v!=null&&C.push(Qo(f,v,m))),E)break;f=f.return}0<C.length&&(u=new b(u,S,null,a,g),h.push({event:u,listeners:C}))}}if((e&7)===0){t:{if(b=t==="mouseover"||t==="pointerover",u=t==="mouseout"||t==="pointerout",b&&a!==ad&&(S=a.relatedTarget||a.fromElement)&&(pl(S)||S[Ui]))break t;(u||b)&&(S=g.window===g?g:(b=g.ownerDocument)?b.defaultView||b.parentWindow:window,u?(b=a.relatedTarget||a.toElement,u=c,b=b?pl(b):null,b!==null&&(E=Wo(b),C=b.tag,b!==E||C!==5&&C!==27&&C!==6)&&(b=null)):(u=null,b=c),u!==b&&(C=Ip,v="onMouseLeave",p="onMouseEnter",f="mouse",(t==="pointerout"||t==="pointerover")&&(C=$p,v="onPointerLeave",p="onPointerEnter",f="pointer"),E=u==null?S:xo(u),m=b==null?S:xo(b),S=new C(v,f+"leave",u,a,g),S.target=E,S.relatedTarget=m,v=null,pl(g)===c&&(C=new C(p,f+"enter",b,a,g),C.target=m,C.relatedTarget=E,v=C),E=v,C=u&&b?Vu(u,b,$5):null,u!==null&&Jm(h,S,u,C,!1),b!==null&&E!==null&&Jm(h,E,b,C,!0)))}t:{if(u=c?xo(c):window,b=u.nodeName&&u.nodeName.toLowerCase(),b==="select"||b==="input"&&u.type==="file")var T=am;else if(em(u))if($g)T=l5;else{T=a5;var A=e5}else b=u.nodeName,!b||b.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&of(c.elementType)&&(T=am):T=n5;if(T&&(T=T(t,c))){Wg(h,T,a,g);break t}A&&A(t,u,c)}switch(A=c?xo(c):window,t){case"focusin":(em(A)||A.contentEditable==="true")&&(ci=A,id=c,No=null);break;case"focusout":No=id=ci=null;break;case"mousedown":od=!0;break;case"contextmenu":case"mouseup":case"dragend":od=!1,om(h,a,g);break;case"selectionchange":if(o5)break;case"keydown":case"keyup":om(h,a,g)}var k;if(uf)t:{switch(t){case"compositionstart":var z="onCompositionStart";break t;case"compositionend":z="onCompositionEnd";break t;case"compositionupdate":z="onCompositionUpdate";break t}z=void 0}else si?Jg(t,a)&&(z="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(z="onCompositionStart");z&&(Zg&&a.locale!=="ko"&&(si||z!=="onCompositionStart"?z==="onCompositionEnd"&&si&&(k=Kg()):(Dn=g,sf="value"in Dn?Dn.value:Dn.textContent,si=!0)),A=Is(c,z),0<A.length&&(z=new Wp(z,t,null,a,g),h.push({event:z,listeners:A}),k?z.data=k:(k=Ig(a),k!==null&&(z.data=k)))),(k=Iv?Wv(t,a):$v(t,a))&&(z=Is(c,"onBeforeInput"),0<z.length&&(A=new Wp("onBeforeInput","beforeinput",null,a,g),h.push({event:A,listeners:z}),A.data=k)),I5(h,t,c,a,g)}Xh(h,e)})}function Qo(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Is(t,e){for(var a=e+"Capture",n=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Lo(t,a),l!=null&&n.unshift(Qo(t,l,i)),l=Lo(t,e),l!=null&&n.push(Qo(t,l,i))),t.tag===3)return n;t=t.return}return[]}function $5(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Jm(t,e,a,n,l){for(var i=e._reactName,o=[];a!==null&&a!==n;){var r=a,s=r.alternate,c=r.stateNode;if(r=r.tag,s!==null&&s===n)break;r!==5&&r!==26&&r!==27||c===null||(s=c,l?(c=Lo(a,i),c!=null&&o.unshift(Qo(a,c,s))):l||(c=Lo(a,i),c!=null&&o.push(Qo(a,c,s)))),a=a.return}o.length!==0&&t.push({event:e,listeners:o})}var P5=/\r\n?/g,tw=/\u0000|\uFFFD/g;function Im(t){return(typeof t=="string"?t:""+t).replace(P5,`
`).replace(tw,"")}function Zh(t,e){return e=Im(e),Im(t)===e}function ht(t,e,a,n,l,i){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||zi(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&zi(t,""+n);else return;break;case"className":qr(t,"class",n);break;case"tabIndex":qr(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":qr(t,a,n);break;case"style":Qg(t,n,i);return;case"data":if(e!=="object"){qr(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=os(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&ht(t,e,"name",l.name,l,null),ht(t,e,"formEncType",l.formEncType,l,null),ht(t,e,"formMethod",l.formMethod,l,null),ht(t,e,"formTarget",l.formTarget,l,null)):(ht(t,e,"encType",l.encType,l,null),ht(t,e,"method",l.method,l,null),ht(t,e,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=os(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=Aa);return;case"onScroll":n!=null&&et("scroll",t);return;case"onScrollEnd":n!=null&&et("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(D(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(D(60));i?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=os(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":et("beforetoggle",t),et("toggle",t),is(t,"popover",n);break;case"xlinkActuate":Za(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Za(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Za(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Za(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Za(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Za(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Za(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Za(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Za(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":is(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wv.get(a)||a,is(t,a,n);else return}st=!0}function Gd(t,e,a,n,l,i){switch(a){case"style":Qg(t,n,i);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(D(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(D(60));i?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")zi(t,n);else if(typeof n=="number"||typeof n=="bigint")zi(t,""+n);else return;break;case"onScroll":n!=null&&et("scroll",t);return;case"onScrollEnd":n!=null&&et("scrollend",t);return;case"onClick":n!=null&&(t.onclick=Aa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ug.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),i=a.slice(2,l?a.length-7:void 0),e=t[Re]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(i,e,l),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(i,n,l);break t}st=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):is(t,a,n)}return}st=!0}function fe(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":et("error",t),et("load",t);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var o=a[i];if(o!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(D(137,e));default:ht(t,e,i,o,a,null)}}l&&ht(t,e,"srcSet",a.srcSet,a,null),n&&ht(t,e,"src",a.src,a,null);return;case"input":et("invalid",t);var r=i=o=l=null,s=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var g=a[n];if(g!=null)switch(n){case"name":l=g;break;case"type":o=g;break;case"checked":s=g;break;case"defaultChecked":c=g;break;case"value":i=g;break;case"defaultValue":r=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(D(137,e));break;default:ht(t,e,n,g,a,null)}}qg(t,i,r,s,c,o,l,!1);return;case"select":et("invalid",t),n=o=i=null;for(l in a)if(a.hasOwnProperty(l)&&(r=a[l],r!=null))switch(l){case"value":i=r;break;case"defaultValue":o=r;break;case"multiple":n=r;default:ht(t,e,l,r,a,null)}e=i,a=o,t.multiple=!!n,e!=null?bi(t,!!n,e,!1):a!=null&&bi(t,!!n,a,!0);return;case"textarea":et("invalid",t),i=l=n=null;for(o in a)if(a.hasOwnProperty(o)&&(r=a[o],r!=null))switch(o){case"value":n=r;break;case"defaultValue":l=r;break;case"children":i=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(D(91));break;default:ht(t,e,o,r,a,null)}Vg(t,n,l,i);return;case"option":for(s in a)a.hasOwnProperty(s)&&(n=a[s],n!=null)&&(s==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":ht(t,e,s,n,a,null));return;case"dialog":et("beforetoggle",t),et("toggle",t),et("cancel",t),et("close",t);break;case"iframe":case"object":et("load",t);break;case"video":case"audio":for(n=0;n<Vo.length;n++)et(Vo[n],t);break;case"image":et("error",t),et("load",t);break;case"details":et("toggle",t);break;case"embed":case"source":case"link":et("error",t),et("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(D(137,e));default:ht(t,e,c,n,a,null)}return;default:if(of(e)){for(g in a)a.hasOwnProperty(g)&&(n=a[g],n!==void 0&&Gd(t,e,g,n,a,void 0));return}}for(r in a)a.hasOwnProperty(r)&&(n=a[r],n!=null&&ht(t,e,r,n,a,null))}var ew={};function aw(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,r=null,s=null,c=null,g=null;for(b in a){var h=a[b];if(a.hasOwnProperty(b)&&h!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":s=h;default:n.hasOwnProperty(b)||ht(t,e,b,null,n,h)}}for(var u in n){var b=n[u];if(h=a[u],n.hasOwnProperty(u)&&(b!=null||h!=null))switch(u){case"type":b!==h&&(st=!0),i=b;break;case"name":b!==h&&(st=!0),l=b;break;case"checked":b!==h&&(st=!0),c=b;break;case"defaultChecked":b!==h&&(st=!0),g=b;break;case"value":b!==h&&(st=!0),o=b;break;case"defaultValue":b!==h&&(st=!0),r=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(D(137,e));break;default:b!==h&&ht(t,e,u,b,n,h)}}ed(t,o,r,s,c,g,i,l);return;case"select":b=o=r=u=null;for(i in a)if(s=a[i],a.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":b=s;default:n.hasOwnProperty(i)||ht(t,e,i,null,n,s)}for(l in n)if(i=n[l],s=a[l],n.hasOwnProperty(l)&&(i!=null||s!=null))switch(l){case"value":i!==s&&(st=!0),u=i;break;case"defaultValue":i!==s&&(st=!0),r=i;break;case"multiple":i!==s&&(st=!0),o=i;default:i!==s&&ht(t,e,l,i,n,s)}e=r,a=o,n=b,u!=null?bi(t,!!a,u,!1):!!n!=!!a&&(e!=null?bi(t,!!a,e,!0):bi(t,!!a,a?[]:"",!1));return;case"textarea":b=u=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null&&!n.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:ht(t,e,r,null,n,l)}for(o in n)if(l=n[o],i=a[o],n.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":l!==i&&(st=!0),u=l;break;case"defaultValue":l!==i&&(st=!0),b=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(D(91));break;default:l!==i&&ht(t,e,o,l,n,i)}Gg(t,u,b);return;case"option":for(var S in a)u=a[S],a.hasOwnProperty(S)&&u!=null&&!n.hasOwnProperty(S)&&(S==="selected"?t.selected=!1:ht(t,e,S,null,n,u));for(s in n)u=n[s],b=a[s],n.hasOwnProperty(s)&&u!==b&&(u!=null||b!=null)&&(s==="selected"?(u!==b&&(st=!0),t.selected=u&&typeof u!="function"&&typeof u!="symbol"):ht(t,e,s,u,n,b));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var C in a)u=a[C],a.hasOwnProperty(C)&&u!=null&&!n.hasOwnProperty(C)&&ht(t,e,C,null,n,u);for(c in n)if(u=n[c],b=a[c],n.hasOwnProperty(c)&&u!==b&&(u!=null||b!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(D(137,e));break;default:ht(t,e,c,u,n,b)}return;default:if(of(e)){for(var E in a)u=a[E],a.hasOwnProperty(E)&&u!==void 0&&!n.hasOwnProperty(E)&&Gd(t,e,E,void 0,n,u);for(g in n)u=n[g],b=a[g],!n.hasOwnProperty(g)||u===b||u===void 0&&b===void 0||Gd(t,e,g,u,n,b);return}}for(var p in a)u=a[p],a.hasOwnProperty(p)&&u!=null&&!n.hasOwnProperty(p)&&ht(t,e,p,null,n,u);for(h in n)u=n[h],b=a[h],!n.hasOwnProperty(h)||u===b||u==null&&b==null||ht(t,e,h,u,n,b)}function Wm(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nw(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,o=l.initiatorType,r=l.duration;if(i&&r&&Wm(o)){for(o=0,r=l.responseEnd,n+=1;n<a.length;n++){var s=a[n],c=s.startTime;if(c>r)break;var g=s.transferSize,h=s.initiatorType;g&&Wm(h)&&(s=s.responseEnd,o+=g*(s<r?1:(r-c)/(s-c)))}if(--n,e+=8*(i+o)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Vd=null,Qd=null;function Xo(t){return t.nodeType===9?t:t.ownerDocument}function $m(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jh(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Ih(t,e,a,n){return a=Xo(a).createElement(t),a[se]=n,a[Re]=e,fe(a,t,e),le(a),a}function Xd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yu=null;function lw(){var t=window.event;return t&&t.type==="popstate"?t===Yu?!1:(Yu=t,!0):(Yu=null,!1)}var Xf=typeof setTimeout=="function"?setTimeout:void 0,iw=typeof clearTimeout=="function"?clearTimeout:void 0,Pm=typeof Promise=="function"?Promise:void 0,tg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xf,ow=typeof queueMicrotask=="function"?queueMicrotask:typeof Pm<"u"?function(t){return Pm.resolve(null).then(t).catch(rw)}:Xf;function rw(t){setTimeout(function(){throw t})}function In(t){return t==="head"}function eg(t,e){var a=e,n=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(l),Fi(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")qu(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,qu(a);for(var i=a.firstChild;i;){var o=i.nextSibling,r=i.nodeName;i[er]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=o}}else a==="body"&&qu(t.ownerDocument.body);a=l}while(a);Fi(e)}function ag(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function Wh(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var l=n=0;l<e.length;l++){var i=e[l];0<i.width&&0<i.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function $h(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ph(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kd(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return Ph(e,a,t)}function sw(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return Ph(e,a,t)}function cw(t){return t.documentElement.clientHeight}function uw(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dw(t,e,a,n,l,i,o,r,s){var c=e.nodeType===9?e:e.ownerDocument;try{var g=c.startViewTransition({update:function(){var u=c.defaultView,b=u.navigation&&u.navigation.transition,S=c.fonts.status;n();var C=[];if(S==="loaded"&&(cw(c),c.fonts.status==="loading"&&C.push(c.fonts.ready)),S=C.length,t!==null)for(var E=t.suspenseyImages,p=0,f=0;f<E.length;f++){var m=E[f];if(!m.complete){var v=m.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<u.innerHeight&&v.left<u.innerWidth){if(p+=db(m),p>ws){C.length=S;break}m=new Promise(uw.bind(m)),C.push(m)}}}if(0<C.length)return u=Promise.race([Promise.all(C),new Promise(function(T){return setTimeout(T,500)})]).then(l,l),(b?Promise.allSettled([b.finished,u]):u).then(i,i);if(l(),b)return b.finished.then(i,i);i()},types:a});c.__reactViewTransition=g;var h=[];return g.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),b=0;b<u.length;b++){var S=u[b],C=S.effect,E=C.pseudoElement;if(E!=null&&E.startsWith("::view-transition")){h.push(S),S=C.getKeyframes();for(var p=E=void 0,f=!0,m=0;m<S.length;m++){var v=S[m],T=v.width;if(E===void 0)E=T;else if(E!==T){f=!1;break}if(T=v.height,p===void 0)p=T;else if(p!==T){f=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}f&&E!==void 0&&p!==void 0&&(C.setKeyframes(S),f=getComputedStyle(C.target,C.pseudoElement),f.width!==E||f.height!==p)&&(f=S[0],f.width=E,f.height=p,f=S[S.length-1],f.width=E,f.height=p,C.setKeyframes(S))}}o()},function(u){c.__reactViewTransition===g&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&s(u)}finally{n(),l(),o()}}),g.finished.finally(function(){for(var u=0;u<h.length;u++)h[u].cancel();c.__reactViewTransition===g&&(c.__reactViewTransition=null),r()}),g}catch{return n(),l(),o(),null}}function ml(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}ml.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Ct({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};ml.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],l=0;l<a.length;l++){var i=a[l].effect;i!==null&&i.target===t&&i.pseudoElement===e&&n.push(a[l])}return n};ml.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tb(t){return{name:t,group:new ml("group",t),imagePair:new ml("image-pair",t),old:new ml("old",t),new:new ml("new",t)}}function Ie(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ie.prototype.addEventListener=function(t,e,a){var n=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(eb(i,t,e,a)===-1){var o=this,r=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(r=function(s){o.removeEventListener(t,e,a),typeof e=="function"?e.call(this,s):e.handleEvent(s)}),n!==null&&(l=o.removeEventListener.bind(o,t,e,a),n.addEventListener("abort",l,{once:!0}),l=n.removeEventListener.bind(n,"abort",l)),n=_i(a),i.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:r,cleanup:l}),_e(this._fragmentFiber.child,!1,fw,t,r,n)}this._eventListeners=i}};function fw(t,e,a,n){return $t(t).addEventListener(e,a,n),!1}Ie.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=eb(n,t,e,a),e!==-1)){var l=n[e];a=l.attachedListener;var i=l.cleanup;l=_i(l.optionsOrUseCapture),_e(this._fragmentFiber.child,!1,pw,t,a,l),n.splice(e,1),i!==null&&i()}};function pw(t,e,a,n){return $t(t).removeEventListener(e,a,n),!1}function _i(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ng(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function eb(t,e,a,n){if(t.length===0)return-1;n=ng(n);for(var l=0;l<t.length;l++){var i=t[l];if(i.type===e&&i.listener===a&&ng(i.optionsOrUseCapture)===n)return l}return-1}Ie.prototype.dispatchEvent=function(t){var e=zl(this._fragmentFiber);if(e===null)return!0;e=$t(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var i=a[l];n.addEventListener(i.type,i.attachedListener,_i(i.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(l=0;l<a.length;l++)i=a[l],n.removeEventListener(i.type,i.attachedListener,_i(i.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};Ie.prototype.focus=function(t){_e(this._fragmentFiber.child,!0,ab,t,void 0,void 0)};function ab(t,e){return t.tag===6?!1:(t=$t(t),Cw(t,e))}Ie.prototype.focusLast=function(t){var e=[];_e(this._fragmentFiber.child,!0,Kf,e,void 0,void 0);for(var a=e.length-1;0<=a&&!ab(e[a],t);a--);};function Kf(t,e){return e.push(t),!1}Ie.prototype.blur=function(){var t=zl(this._fragmentFiber);t!==null&&(t=$t(t),t=Xo(t).activeElement,t!==null&&_e(this._fragmentFiber.child,!1,mw,t,void 0,void 0))};function mw(t,e){return t.tag===6?!1:(t=$t(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Ie.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_e(this._fragmentFiber.child,!1,gw,t,void 0,void 0)};function gw(t,e){return t.tag===6||(t=$t(t),e.observe(t)),!1}Ie.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),_e(this._fragmentFiber.child,!1,hw,t,void 0,void 0);for(var a=e=0;a<ba.length;a++){var n=ba[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):ba[e++]=n}ba.length=e}};function hw(t,e){return t.tag===6||(t=$t(t),e.unobserve(t)),!1}var ba=[],ju=!1;function bw(t,e,a){ba.push({fragmentInstance:t,observer:e,instance:a}),ju||(ju=!0,Tw(function(){ju=!1;var n=ba;ba=[];for(var l=0;l<n.length;l++){var i=n[l];i.observer.unobserve(i.instance)}}))}Ie.prototype.getClientRects=function(){var t=[];return _e(this._fragmentFiber.child,!1,yw,t,void 0,void 0),t};function yw(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=$t(t),e.push.apply(e,t.getClientRects());return!1}Ie.prototype.getRootNode=function(t){var e=zl(this._fragmentFiber);return e===null?this:$t(e).getRootNode(t)};Ie.prototype.compareDocumentPosition=function(t){var e=zl(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_e(this._fragmentFiber.child,!1,Kf,a,void 0,void 0);var n=$t(e);if(a.length===0){if(a=n,Lp(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var l=n=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=Ng(e)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=$t(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=$t(a[0]),l=$t(a[a.length-1]);var i=Lp(this._fragmentFiber)?e.parentElement:n;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=e.compareDocumentPosition(t),r=l.compareDocumentPosition(t),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=n&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||i&&l===t||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!i&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||xw(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function xw(t,e,a,n,l){var i=pl(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){a=!0;break t}i=i.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;t:{for(i=e,e=zl(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===a)&&(e=Vu(a,i,Hp),e===null?e=!1:(_e(e,!0,Jx,i,a),i=li,li=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===n)&&(e=Vu(n,i,Hp),e===null?e=!1:(_e(e,!0,Ix,i,n),i=li,Gu=li=null,e=i!==null)),e):!1}function lg(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ie.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(D(566));var e=[];_e(this._fragmentFiber.child,!1,Kf,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=Ng(this._fragmentFiber);if(n=a?n[1]||n[0]||zl(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=$t(n),lg(t,a);return}if(n=$t(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var l=e[n];l.tag===6?(l=$t(l),lg(l,a)):$t(l).scrollIntoView(t),n+=a?-1:1}};function vw(t,e){return t=$t(t),nb(t,e),!1}function nb(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function lb(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];t.addEventListener(l.type,l.attachedListener,_i(l.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(i){for(var o=0,r=0;r<ba.length;r++){var s=ba[r];(s.fragmentInstance!==e||s.observer!==i||s.instance!==t)&&(ba[o++]=s)}ba.length=o,i.observe(t)}),nb(t,e))}function ww(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];t.removeEventListener(l.type,l.attachedListener,_i(l.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?bw(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Zd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zd(a),tc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function kw(t,e,a,n){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[er])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=ca(t.nextSibling),t===null)break}return null}function Sw(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ca(t.nextSibling),t===null))return null;return t}function ib(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ca(t.nextSibling),t===null))return null;return t}function Jd(t){return t.data==="$?"||t.data==="$~"}function Zf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Nw(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function ca(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Id=null;function ig(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return ca(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function og(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Cw(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function Tw(t){tg(function(){tg(function(e){return t(e)})})}function ob(t,e,a){switch(e=Xo(a),t){case"html":if(t=e.documentElement,!t)throw Error(D(452));return t;case"head":if(t=e.head,!t)throw Error(D(453));return t;case"body":if(t=e.body,!t)throw Error(D(454));return t;default:throw Error(D(451))}}function rb(t,e,a){for(var n in a){var l=a[n];a.hasOwnProperty(n)&&l!=null&&ht(t,e,n,null,ew,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Aa&&(t.onclick=null),tc(t)}function qu(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);tc(t)}var ua=new Map,rg=new Set;function Ko(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var cn=pt.d;pt.d={f:Ew,r:zw,D:Dw,C:Aw,L:Mw,m:Ow,X:_w,S:Bw,M:Rw};function Ew(){var t=cn.f(),e=mc();return t||e}function zw(t){var e=Yi(t);e!==null&&e.tag===5&&e.type==="form"?Q1(e):cn.r(t)}var Vi=typeof document>"u"?null:document;function sb(t,e,a){var n=Vi;if(n&&typeof e=="string"&&e){var l=oa(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),rg.has(l)||(rg.add(l),t={rel:t,crossOrigin:a,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),fe(e,"link",t),le(e),n.head.appendChild(e)))}}function Dw(t){cn.D(t),sb("dns-prefetch",t,null)}function Aw(t,e){cn.C(t,e),sb("preconnect",t,e)}function Mw(t,e,a){cn.L(t,e,a);var n=Vi;if(n&&t&&e){var l='link[rel="preload"][as="'+oa(e)+'"]';e==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+oa(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+oa(a.imageSizes)+'"]')):l+='[href="'+oa(t)+'"]';var i=l;switch(e){case"style":i=Ri(t);break;case"script":i=Qi(t)}if(!(ua.has(i)||(t=Ct({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ua.set(i,t),n.querySelector(l)!==null||e==="style"&&n.querySelector(rr(i))||e==="script"&&n.querySelector(sr(i))))){var o=n.createElement("link");fe(o,"link",t),e==="style"&&(o[zs]=!0,o.onload=o.onerror=function(){Hg(o)}),le(o),n.head.appendChild(o)}}}function Ow(t,e){cn.m(t,e);var a=Vi;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+oa(n)+'"][href="'+oa(t)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Qi(t)}if(!ua.has(i)&&(t=Ct({rel:"modulepreload",href:t},e),ua.set(i,t),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sr(i)))return}n=a.createElement("link"),fe(n,"link",t),le(n),a.head.appendChild(n)}}}function Bw(t,e,a){cn.S(t,e,a);var n=Vi;if(n&&t){var l=hi(n).hoistableStyles,i=Ri(t);e=e||"default";var o=l.get(i);if(!o){var r={loading:0,preload:null};if(o=n.querySelector(rr(i)))r.loading=5;else{t=Ct({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ua.get(i))&&Jf(t,a);var s=o=n.createElement("link");le(s),fe(s,"link",t),s._p=new Promise(function(c,g){s.onload=c,s.onerror=g}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,xs(o,e,n)}o={type:"stylesheet",instance:o,count:1,state:r},l.set(i,o)}}}function _w(t,e){cn.X(t,e);var a=Vi;if(a&&t){var n=hi(a).hoistableScripts,l=Qi(t),i=n.get(l);i||(i=a.querySelector(sr(l)),i||(t=Ct({src:t,async:!0},e),(e=ua.get(l))&&If(t,e),i=a.createElement("script"),le(i),fe(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Rw(t,e){cn.M(t,e);var a=Vi;if(a&&t){var n=hi(a).hoistableScripts,l=Qi(t),i=n.get(l);i||(i=a.querySelector(sr(l)),i||(t=Ct({src:t,async:!0,type:"module"},e),(e=ua.get(l))&&If(t,e),i=a.createElement("script"),le(i),fe(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function sg(t,e,a,n){var l=(l=_n.current)?Ko(l):null;if(!l)throw Error(D(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ri(a.href),e=hi(l).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ri(a.href);var i=hi(l).hoistableStyles,o=i.get(t);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,o),(i=l.querySelector(rr(t)))?i._p||(o.instance=i,o.state.loading=5):(i=ua.get(t),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ua.set(t,i)),Lw(l,t,i,o.state))),e&&n===null)throw Error(D(528,""));return o}if(e&&n!==null)throw Error(D(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Qi(a),e=hi(l).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(D(444,t))}}function Ri(t){return'href="'+oa(t)+'"'}function rr(t){return'link[rel="stylesheet"]['+t+"]"}function cb(t){return Ct({},t,{"data-precedence":t.precedence,precedence:null})}function Lw(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[zs]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[zs]=!0,e.onload=e.onerror=Hg.bind(null,e),fe(e,"link",a),le(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Qi(t){return'[src="'+oa(t)+'"]'}function sr(t){return"script[async]"+t}function cg(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+oa(a.href)+'"]');if(n)return e.instance=n,le(n),n;var l=Ct({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),le(n),fe(n,"style",l),xs(n,a.precedence,t),e.instance=n;case"stylesheet":l=Ri(a.href);var i=t.querySelector(rr(l));if(i)return e.state.loading|=4,e.instance=i,le(i),i;n=cb(a),(l=ua.get(l))&&Jf(n,l),i=(t.ownerDocument||t).createElement("link"),le(i);var o=i;return o._p=new Promise(function(r,s){o.onload=r,o.onerror=s}),fe(i,"link",n),e.state.loading|=4,xs(i,a.precedence,t),e.instance=i;case"script":return i=Qi(a.src),(l=t.querySelector(sr(i)))?(e.instance=l,le(l),l):(n=a,(l=ua.get(i))&&(n=Ct({},a),If(n,l)),t=t.ownerDocument||t,l=t.createElement("script"),le(l),fe(l,"link",n),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(D(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,xs(n,a.precedence,t));return e.instance}function xs(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,o=0;o<n.length;o++){var r=n[o];if(r.dataset.precedence===e)i=r;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Jf(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function If(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var vs=null;function ug(t,e,a){if(vs===null){var n=new Map,l=vs=new Map;l.set(a,n)}else l=vs,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var i=a[l];if(!(i[er]||i[se]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(e)||"";o=t+o;var r=n.get(o);r?r.push(i):n.set(o,[i])}}return n}function Wd(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Hw(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function dg(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function ub(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function db(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function fg(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=db(e),t.suspenseyImages.push(e)),t=Yw.bind(t),e.decode().then(t,t))}function Fw(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ri(n.href),i=e.querySelector(rr(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Zo.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,le(i);return}i=e.ownerDocument||e,n=cb(n),(l=ua.get(l))&&Jf(n,l),i=i.createElement("link"),le(i);var o=i;o._p=new Promise(function(r,s){o.onload=r,o.onerror=s}),fe(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Zo.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var ws=0;function Uw(t,e){return t.stylesheets&&t.count===0&&ks(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&ks(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&ws===0&&(ws=62500*nw());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ks(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>ws?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function fb(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ks(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Zo(){this.count--,fb(this)}function Yw(){this.imgCount--,fb(this)}var Ws=null;function ks(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ws=new Map,e.forEach(jw,t),Ws=null,Zo.call(t))}function jw(t,e){if(!(e.state.loading&4)){var a=Ws.get(t);if(a)var n=a.get(null);else{a=new Map,Ws.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),n=o)}n&&a.set(null,n)}l=e.instance,o=l.getAttribute("data-precedence"),i=a.get(o)||n,i===n&&a.set(null,l),a.set(o,l),this.count++,n=Zo.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Li={$$typeof:Da,Provider:null,Consumer:null,_currentValue:gl,_currentValue2:gl,_threadCount:0};function qw(t,e,a,n,l,i,o,r,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hu(0),this.hiddenUpdates=hu(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function pb(t,e,a,n,l,i,o,r,s,c,g,h){return t=new qw(t,e,a,o,s,c,g,h,r),e=1,i===!0&&(e|=24),i=Oe(3,null,null,e),t.current=i,i.stateNode=t,e=hf(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},xf(i),t}function mb(t){return t?(t=fi,t):fi}function gb(t,e,a,n,l,i){l=mb(l),n.context===null?n.context=l:n.pendingContext=l,n=Ln(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=Hn(t,n,e),a!==null&&(Be(a,t,e),To(a,t,e))}function pg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Wf(t,e){pg(t,e),(t=t.alternate)&&pg(t,e)}function hb(t){if(t.tag===13||t.tag===31){var e=Ml(t,67108864);e!==null&&Be(e,t,67108864),Wf(t,67108864)}}function mg(t){if(t.tag===13||t.tag===31){var e=Ze();e=nf(e);var a=Ml(t,e);a!==null&&Be(a,t,e),Wf(t,e)}}var Hi=!0;function Gw(t,e,a,n){var l=V.T;V.T=null;var i=pt.p;try{pt.p=2,$f(t,e,a,n)}finally{pt.p=i,V.T=l}}function Vw(t,e,a,n){var l=V.T;V.T=null;var i=pt.p;try{pt.p=8,$f(t,e,a,n)}finally{pt.p=i,V.T=l}}function $f(t,e,a,n){if(Hi){var l=$d(n);if(l===null)Uu(t,e,n,$s,a),gg(t,n);else if(Xw(l,t,e,a,n))n.stopPropagation();else if(gg(t,n),e&4&&-1<Qw.indexOf(t)){for(;l!==null;){var i=Yi(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=ul(i.pendingLanes);if(o!==0){var r=i;for(r.pendingLanes|=2,r.entangledLanes|=2;o;){var s=1<<31-Ke(o);r.entanglements[1]|=s,o&=~s}Ha(i),(ft&6)===0&&(Xs=Qe()+500,or(0,!1))}}break;case 31:case 13:r=Ml(i,2),r!==null&&Be(r,i,2),mc(),Wf(i,2)}if(i=$d(n),i===null&&Uu(t,e,n,$s,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else Uu(t,e,n,null,a)}}function $d(t){return t=rf(t),Pf(t)}var $s=null;function Pf(t){if($s=null,t=pl(t),t!==null){var e=Wo(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=wg(e),t!==null)return t;t=null}else if(a===31){if(t=kg(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return $s=t,null}function bb(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(iv()){case zg:return 2;case Dg:return 8;case Es:case ov:return 32;case Ag:return 268435456;default:return 32}default:return 32}}var Pd=!1,jn=null,qn=null,Gn=null,Jo=new Map,Io=new Map,En=[],Qw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gg(t,e){switch(t){case"focusin":case"focusout":jn=null;break;case"dragenter":case"dragleave":qn=null;break;case"mouseover":case"mouseout":Gn=null;break;case"pointerover":case"pointerout":Jo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(e.pointerId)}}function go(t,e,a,n,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},e!==null&&(e=Yi(e),e!==null&&hb(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function Xw(t,e,a,n,l){switch(e){case"focusin":return jn=go(jn,t,e,a,n,l),!0;case"dragenter":return qn=go(qn,t,e,a,n,l),!0;case"mouseover":return Gn=go(Gn,t,e,a,n,l),!0;case"pointerover":var i=l.pointerId;return Jo.set(i,go(Jo.get(i)||null,t,e,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,Io.set(i,go(Io.get(i)||null,t,e,a,n,l)),!0}return!1}function yb(t){var e=pl(t.target);if(e!==null){var a=Wo(e);if(a!==null){if(e=a.tag,e===13){if(e=wg(a),e!==null){t.blockedOn=e,jp(t.priority,function(){mg(a)});return}}else if(e===31){if(e=kg(a),e!==null){t.blockedOn=e,jp(t.priority,function(){mg(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ss(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=$d(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);ad=n,a.target.dispatchEvent(n),ad=null}else return e=Yi(a),e!==null&&hb(e),t.blockedOn=a,!1;e.shift()}return!0}function hg(t,e,a){Ss(t)&&a.delete(e)}function Kw(){Pd=!1,jn!==null&&Ss(jn)&&(jn=null),qn!==null&&Ss(qn)&&(qn=null),Gn!==null&&Ss(Gn)&&(Gn=null),Jo.forEach(hg),Io.forEach(hg)}function ns(t,e){t.blockedOn===e&&(t.blockedOn=null,Pd||(Pd=!0,Pt.unstable_scheduleCallback(Pt.unstable_NormalPriority,Kw)))}var ls=null;function bg(t){ls!==t&&(ls=t,Pt.unstable_scheduleCallback(Pt.unstable_NormalPriority,function(){ls===t&&(ls=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],l=t[e+2];if(typeof n!="function"){if(Pf(n||a)===null)continue;break}var i=Yi(a);i!==null&&(t.splice(e,3),e-=3,yd(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function Fi(t){function e(s){return ns(s,t)}jn!==null&&ns(jn,t),qn!==null&&ns(qn,t),Gn!==null&&ns(Gn,t),Jo.forEach(e),Io.forEach(e);for(var a=0;a<En.length;a++){var n=En[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<En.length&&(a=En[0],a.blockedOn===null);)yb(a),a.blockedOn===null&&En.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],o=l[Re]||null;if(typeof i=="function")o||bg(a);else if(o){var r=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=i[Re]||null)r=o.formAction;else if(Pf(l)!==null)continue}else r=o.action;typeof r=="function"?a[n+1]=r:(a.splice(n,3),n-=3),bg(a)}}}function xb(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return l=o})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function t0(t){this._internalRoot=t}bc.prototype.render=t0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(D(409));var a=e.current,n=Ze();gb(a,n,t,e,null,null)};bc.prototype.unmount=t0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;gb(t.current,2,null,t,null,null),mc(),e[Ui]=null}};function bc(t){this._internalRoot=t}bc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Lg();t={blockedOn:null,target:t,priority:e};for(var a=0;a<En.length&&e!==0&&e<En[a].priority;a++);En.splice(a,0,t),a===0&&yb(t)}};var yg=xg.version;if(yg!=="19.3.1")throw Error(D(527,yg,"19.3.1"));pt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(D(188)):(t=Object.keys(t).join(","),Error(D(268,t)));return t=Zx(e),t=t!==null?Sg(t):null,t=t===null?null:t.stateNode,t};var Zw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ho=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ho.isDisabled&&ho.supportsFiber))try{$o=ho.inject(Zw),Xe=ho}catch{}var ho;yc.createRoot=function(t,e){if(!vg(t))throw Error(D(299));var a=!1,n="",l=P1,i=th,o=eh;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=pb(t,1,!1,null,null,a,n,null,l,i,o,xb),t[Ui]=e.current,Qf(t),new t0(e)};yc.hydrateRoot=function(t,e,a){if(!vg(t))throw Error(D(299));var n=!1,l="",i=P1,o=th,r=eh,s=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),e=pb(t,1,!0,e,a??null,n,l,s,i,o,r,xb),e.context=mb(null),a=e.current,n=Ze(),n=nf(n),l=Ln(n),l.callback=null,Hn(a,l,n),a=n,e.current.lanes=a,tr(e,a),Ha(e),t[Ui]=e.current,Qf(t),new bc(e)};yc.version="19.3.1"});var Sb=pa((o4,kb)=>{"use strict";function wb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wb)}catch(t){console.error(t)}}wb(),kb.exports=vb()});function e0(t){return Bl.find(e=>e.id===t)}function Xi(t){return Bl.find(e=>e.wd===t)}function Cb(t){return t.blocks.reduce((e,a)=>e+a.items.length,0)}var We,me,Nb,Bl,xc=Ue(()=>{We="~2 min rest",me="60-90 s rest",Nb="1 min rest",Bl=[{id:"mon-push",wd:1,short:"Mon",title:"Push",focus:"Chest focus",blocks:[{items:[{id:"flat-bench",name:"DB or Smith flat bench",sets:3,lo:5,hi:8,rest:We}]},{items:[{id:"smith-incline",name:"Smith incline press",sets:3,lo:8,hi:12,rest:We}]},{items:[{id:"db-fly",name:"DB fly",sets:2,lo:12,hi:15,rest:me}]},{items:[{id:"db-ohp",name:"DB overhead press",sets:2,lo:5,hi:8,rest:We}]},{superset:!0,items:[{id:"db-lateral-raise",name:"DB lateral raise",sets:3,lo:15,hi:20,rest:me},{id:"db-oh-triceps",name:"Seated DB overhead triceps extension",sets:3,lo:12,hi:15,rest:me}]},{items:[{id:"db-kickback",name:"DB kickback",sets:2,lo:12,hi:15,rest:me}]}]},{id:"tue-legs-a",wd:2,short:"Tue",title:"Legs A",focus:"Quad focus",blocks:[{items:[{id:"smith-squat",name:"Smith squat",sets:4,lo:5,hi:8,rest:We}]},{items:[{id:"leg-extension",name:"Leg extension",sets:3,lo:12,hi:15,rest:me}]},{items:[{id:"db-rdl",name:"DB Romanian deadlift",sets:3,lo:8,hi:12,rest:We}]},{items:[{id:"leg-curl",name:"Leg curl",sets:2,lo:12,hi:15,rest:me}]},{superset:!0,items:[{id:"calf-raise",name:"Calf raise",sets:3,lo:18,hi:20,rest:Nb,note:"Pause at the top and bottom"},{id:"wrist-curl",name:"Wrist curl",sets:3,lo:10,hi:20,rest:me,note:"Light weight, full range"}]}]},{id:"wed-pull",wd:3,short:"Wed",title:"Pull",focus:"Back + biceps",blocks:[{items:[{id:"cs-db-row",name:"Chest-supported DB row",sets:3,lo:8,hi:12,rest:We}]},{items:[{id:"lat-pulldown",name:"Lat pulldown",sets:3,lo:8,hi:12,rest:We}]},{items:[{id:"db-rear-delt-fly",name:"DB rear delt fly",sets:3,lo:15,hi:20,rest:me}]},{items:[{id:"db-curl",name:"DB curl",sets:3,lo:6,hi:8,rest:We}]},{items:[{id:"hammer-curl",name:"Hammer curl",sets:2,lo:12,hi:15,rest:me}]},{items:[{id:"smith-shrug",name:"Smith shrug",sets:2,lo:10,hi:15,rest:me}]}]},{id:"thu-legs-b",wd:4,short:"Thu",title:"Legs B",focus:"Hamstring focus",blocks:[{items:[{id:"smith-rdl",name:"Smith RDL",sets:3,lo:8,hi:12,rest:We}]},{items:[{id:"bulgarian",name:"Bulgarian split squat",sets:3,lo:8,hi:12,rest:We,unit:"per leg"}]},{items:[{id:"leg-curl",name:"Leg curl",sets:3,lo:12,hi:15,rest:me}]},{items:[{id:"leg-extension",name:"Leg extension",sets:3,lo:12,hi:15,rest:me}]},{superset:!0,items:[{id:"calf-raise",name:"Calf raise",sets:3,lo:18,hi:20,rest:Nb,note:"Pause at the top and bottom"},{id:"wrist-curl",name:"Wrist curl",sets:3,lo:10,hi:20,rest:me,note:"Light weight, full range"}]}]},{id:"fri-upper",wd:5,short:"Fri",title:"Upper",focus:"Chest + arms",blocks:[{items:[{id:"incline-db-press",name:"Incline DB press",sets:3,lo:6,hi:10,rest:We}]},{items:[{id:"db-fly",name:"DB fly",sets:2,lo:12,hi:15,rest:me}]},{superset:!0,items:[{id:"lat-pulldown",name:"Lat pulldown",sets:2,lo:8,hi:12,rest:We},{id:"one-arm-row",name:"One-arm DB row",sets:2,lo:8,hi:12,rest:We,unit:"per arm"}]},{items:[{id:"db-lateral-raise",name:"DB lateral raise",sets:2,lo:15,hi:20,rest:me}]},{superset:!0,items:[{id:"incline-curl",name:"Incline or preacher curl",sets:3,lo:12,hi:15,rest:me},{id:"db-skull-crusher",name:"DB skull crusher",sets:3,lo:12,hi:15,rest:me}]}]}]});function Jw(){try{let t=localStorage.getItem(Tb);if(!t)return{..._l};let e=JSON.parse(t)||{},a=o=>typeof e[o]=="boolean"?e[o]:_l[o],n=typeof e.volume=="number"&&isFinite(e.volume)?Math.min(1,Math.max(0,e.volume)):_l.volume,l=typeof e.bgVolume=="number"&&isFinite(e.bgVolume)?Math.min(1,Math.max(0,e.bgVolume)):_l.bgVolume,i=typeof e.introHour=="number"&&e.introHour>=0&&e.introHour<=23?Math.round(e.introHour):_l.introHour;return{v:1,sound:a("sound"),volume:n,silentMode:a("silentMode"),music:a("music"),voice:a("voice"),bgMusic:a("bgMusic"),bgVolume:l,haptics:a("haptics"),bursts:a("bursts"),reduceMotion:a("reduceMotion"),intro:a("intro"),introHour:i}}catch{return{..._l}}}function Eb(t){typeof document>"u"||document.documentElement.classList.toggle("rm",t.reduceMotion)}function Te(){return un}function Le(t){un={...un,...t,v:1};try{localStorage.setItem(Tb,JSON.stringify(un))}catch{}Eb(un),a0.forEach(e=>e(un))}function n0(t){return a0.add(t),()=>{a0.delete(t)}}function zb(){let[t,e]=(0,vc.useState)(un);return(0,vc.useEffect)(()=>n0(e),[]),t}function va(){if(un.reduceMotion)return!0;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}var vc,Tb,_l,un,a0,dn=Ue(()=>{vc=xt(ta()),Tb="habits-v2-settings",_l={v:1,sound:!0,volume:.75,silentMode:!0,music:!0,voice:!0,bgMusic:!0,bgVolume:.45,haptics:!0,bursts:!0,reduceMotion:!1,intro:!0,introHour:6};un=typeof localStorage<"u"?Jw():{..._l},a0=new Set;Eb(un)});function cr(){let t=navigator;try{t.audioSession&&t.audioSession.type!=="ambient"&&(t.audioSession.type="ambient")}catch{}}function Fa(){let t=Te();if(!t.sound&&!t.bgMusic)return null;try{if(!wt){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;wt=new e,Wn=wt.createDynamicsCompressor(),Wn.threshold.value=-14,Wn.ratio.value=4,wa=wt.createGain(),wa.gain.value=t.sound?t.volume:0,wa.connect(Wn).connect(wt.destination),wt.addEventListener("statechange",()=>{wt&&wt.state==="running"&&(ur=!0,fn())})}if(wt.state!=="running"){let e=wt.resume();e&&typeof e.then=="function"&&e.then(()=>{wt&&wt.state==="running"&&(ur=!0,fn())},()=>{})}else ur=!0;return wt}catch{return null}}function Rb(){if(typeof window>"u")return;cr(),Fa(),fn();let t=()=>{c0=!0,cr(),Fa(),fn()};["pointerdown","touchstart","touchend","mousedown","keydown"].forEach(e=>window.addEventListener(e,t,{capture:!0,passive:!0})),document.addEventListener("visibilitychange",()=>{document.visibilityState!=="hidden"&&(cr(),Fa()),fn()}),window.addEventListener("pagehide",()=>{o0=!0,fn()}),window.addEventListener("pageshow",()=>{o0=!1,cr(),Fa(),fn()}),n0(e=>{wa&&wt&&wa.gain.setTargetAtTime(e.sound?e.volume:0,wt.currentTime,.02),cr(),fn()}),window.addEventListener("click",e=>{let a=e.target,n=a&&a.closest?a.closest("button, [role=button], [role=tab], [role=menuitem]"):null;!n||n.disabled||n.hasAttribute("data-nosfx")||n.closest(".cs-root")||window.setTimeout(()=>{performance.now()<_b||j("tap")},0)},{capture:!0})}function u0(){return c0||ur||!!wt&&wt.state==="running"}function Zt(t){let e=wt.createGain();return e.gain.value=t,e.connect(wa),e}function Lb(t){let e=wt,a=e.createBuffer(1,Math.max(1,Math.floor(e.sampleRate*t)),e.sampleRate),n=a.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=Math.random()*2-1;return a}function Sc(t){let e=String(t);l0[e]||(l0[e]=Lb(t));let a=wt.createBufferSource();return a.buffer=l0[e],a}function jt(t,e,a,n,l,i,o,r=.005){let s=wt,c=s.createOscillator();c.type=t,c.frequency.setValueAtTime(e,n),a!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),n+l);let g=s.createGain();return g.gain.setValueAtTime(1e-4,n),g.gain.exponentialRampToValueAtTime(i,n+r),g.gain.exponentialRampToValueAtTime(1e-4,n+l),c.connect(g).connect(o),c.start(n),c.stop(n+l+.05),c}function ge(t,e,a,n,l,i,o=1,r){let s=wt,c=Sc(Math.max(.05,e+.05)),g=s.createBiquadFilter();g.type=n,g.frequency.setValueAtTime(l,t),r&&g.frequency.exponentialRampToValueAtTime(r,t+e),g.Q.value=o;let h=s.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(a,t+.004),h.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(g).connect(h).connect(i),c.start(t),c.stop(t+e+.05)}function Db(t,e,a,n=.32,l=.55){let i=wt,o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(e*.7,t),o.frequency.exponentialRampToValueAtTime(e*1.6,t+l*.55),o.frequency.exponentialRampToValueAtTime(e*1.25,t+l);let r=i.createOscillator();r.frequency.setValueAtTime(18,t),r.frequency.exponentialRampToValueAtTime(7,t+l);let s=i.createGain();s.gain.setValueAtTime(e*.35,t),s.gain.exponentialRampToValueAtTime(1,t+l),r.connect(s).connect(o.frequency);let c=i.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(n,t+.01),c.gain.exponentialRampToValueAtTime(1e-4,t+l),o.connect(c).connect(a),o.start(t),r.start(t),o.stop(t+l+.05),r.stop(t+l+.05)}function j(t){if(!Te().sound)return;let e=Fa();if(!e||!wa)return;t!=="tap"&&(_b=performance.now()+250);let a=e.currentTime+.005;switch(t){case"tap":{let n=Zt(.22);jt("triangle",1500,900,a,.05,.35,n),ge(a,.02,.15,"highpass",4e3,n);break}case"tick":{let n=Zt(.08);jt("square",2400,2e3,a,.02,.2,n);break}case"toggle":{let n=Zt(.4);jt("triangle",660,990,a,.09,.4,n),jt("sine",1320,1320,a+.06,.12,.2,n);break}case"sheet":{let n=Zt(.25);ge(a,.22,.5,"bandpass",500,n,1.4,2200);break}case"whoosh":{let n=Zt(.45);ge(a,.38,.6,"bandpass",300,n,1.1,3200),jt("sine",220,520,a,.3,.18,n,.08);break}case"whooshBack":{let n=Zt(.35);ge(a,.3,.55,"bandpass",2600,n,1.1,350);break}case"pow":{let n=Zt(.6);jt("sine",170,42,a,.32,.9,n),ge(a,.16,.7,"lowpass",2600,n,.8),ge(a,.06,.4,"highpass",3500,n),Db(a+.07,330,n,.3,.5);break}case"boing":{Db(a,300,Zt(.55),.45,.6);break}case"undo":{let n=Zt(.35);jt("sine",520,190,a,.22,.5,n);break}case"lock":{let n=Zt(.7);ge(a,.035,.9,"bandpass",2800,n,6),ge(a+.05,.05,.9,"bandpass",1800,n,8),jt("sine",2650,2600,a+.05,.5,.12,n),jt("sine",3920,3900,a+.05,.35,.06,n),jt("sine",120,50,a+.05,.22,.6,n);let l=(i,o,r,s)=>{let c=e.createOscillator();c.type="sawtooth",c.frequency.value=i;let g=e.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(600,o),g.frequency.exponentialRampToValueAtTime(3200,o+.08),g.frequency.exponentialRampToValueAtTime(1200,o+r);let h=e.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(s,o+.03),h.gain.setValueAtTime(s,o+r*.6),h.gain.exponentialRampToValueAtTime(1e-4,o+r),c.connect(g).connect(h).connect(n),c.start(o),c.stop(o+r+.05)};[392,493.88,587.33].forEach(i=>l(i,a+.16,.16,.09)),[523.25,659.25,783.99].forEach(i=>l(i,a+.33,.55,.11));break}case"unlockBad":{let n=Zt(.4);jt("sawtooth",220,110,a,.3,.25,n);break}case"coin":{let n=Zt(.38);jt("square",987.77,987.77,a,.08,.25,n),jt("square",1318.5,1318.5,a+.07,.35,.25,n),ge(a+.07,.25,.12,"highpass",6e3,n);break}case"clank":{let n=Zt(.5);ge(a,.08,.8,"bandpass",900,n,3),[523,787,1210].forEach((l,i)=>jt("sine",l,l*.99,a,.45-i*.1,.18,n)),jt("sine",140,70,a,.15,.5,n);break}case"chime":{let n=Zt(.4);[659.25,987.77,1318.5].forEach((l,i)=>jt("triangle",l,l,a+i*.08,.7,.3,n,.01));break}case"treasure":{let n=Zt(.4);[784,988,1175,1568,1976].forEach((l,i)=>jt("square",l,l,a+i*.06,.25,.15,n)),ge(a,.6,.08,"highpass",7e3,n);break}case"fanfare":{let n=Zt(.5);[[392,0,.12],[523.25,.12,.12],[659.25,.24,.12],[783.99,.36,.6]].forEach(([i,o,r])=>{let s=e.createOscillator();s.type="sawtooth",s.frequency.value=i;let c=e.createOscillator();c.type="square",c.frequency.value=i*1.005;let g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=2600;let h=e.createGain();h.gain.setValueAtTime(1e-4,a+o),h.gain.exponentialRampToValueAtTime(.16,a+o+.02),h.gain.exponentialRampToValueAtTime(1e-4,a+o+r),s.connect(g),c.connect(g),g.connect(h).connect(n),s.start(a+o),c.start(a+o),s.stop(a+o+r+.05),c.stop(a+o+r+.05)}),jt("sine",150,45,a+.36,.4,.6,n),ge(a+.36,.5,.18,"highpass",5e3,n);break}case"slam":{let n=Zt(.75);jt("sine",140,34,a,.5,1,n),ge(a,.3,.8,"lowpass",1800,n,.7),ge(a,.08,.5,"highpass",3e3,n);break}case"thwack":{let n=Zt(.45);ge(a,.07,.8,"bandpass",1400,n,2),jt("sine",260,120,a,.12,.5,n);break}case"riser":{let n=Zt(.35);ge(a,1.1,.5,"bandpass",300,n,2,6e3);break}case"set":{let n=Zt(.42);ge(a,.06,.7,"bandpass",1400,n,2.8),[659.25,987.77].forEach((l,i)=>jt("sine",l,l*.99,a,.28-i*.06,.16,n)),jt("sine",180,70,a,.12,.4,n);break}}}function Hb(){if(!Te().music)return null;let e=Fa();if(!e||!wa)return null;let a=e.createGain();a.gain.value=1e-4,a.connect(wa),a.gain.exponentialRampToValueAtTime(.55,e.currentTime+1.2);let n=e.createGain();n.gain.value=1;let l=n;n.connect(a);let i=0,r=60/116/4,s=e.currentTime+.1,c=0,g=!1,h=()=>{if(!g)for(;s<e.currentTime+.35;){let b=Math.floor(c/16)%4,S=c%16,C=Iw[b],E=s;if(S===0&&C.forEach(p=>{[1,1.006].forEach(f=>{let m=e.createOscillator();m.type="sawtooth",m.frequency.value=p*f;let v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=i>=2?2200:i>=1?1500:900;let T=e.createGain(),A=r*16;T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(.035,E+.35),T.gain.setValueAtTime(.035,E+A-.3),T.gain.exponentialRampToValueAtTime(1e-4,E+A+.2),m.connect(v).connect(T).connect(l),m.start(E),m.stop(E+A+.25)})}),S%2===0){let p=C[S/2%3]*(S%8===6?4:2),f=e.createOscillator();f.type="triangle",f.frequency.value=p;let m=e.createGain();m.gain.setValueAtTime(1e-4,E),m.gain.exponentialRampToValueAtTime(i>=1?.05:.07,E+.005),m.gain.exponentialRampToValueAtTime(1e-4,E+r*1.8),f.connect(m).connect(l),f.start(E),f.stop(E+r*2)}if(i>=1){if(S%4===0){let p=e.createOscillator();p.type="sine",p.frequency.setValueAtTime(150,E),p.frequency.exponentialRampToValueAtTime(45,E+.12);let f=e.createGain();f.gain.setValueAtTime(.5,E),f.gain.exponentialRampToValueAtTime(1e-4,E+.28),p.connect(f).connect(l),p.start(E),p.stop(E+.3)}if(S%4===2){let p=Sc(.06),f=e.createBiquadFilter();f.type="highpass",f.frequency.value=7500;let m=e.createGain();m.gain.setValueAtTime(.09,E),m.gain.exponentialRampToValueAtTime(1e-4,E+.05),p.connect(f).connect(m).connect(l),p.start(E),p.stop(E+.06)}if(S%2===0){let p=e.createOscillator();p.type="sawtooth",p.frequency.value=C[0]/2;let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=520;let m=e.createGain();m.gain.setValueAtTime(1e-4,E),m.gain.exponentialRampToValueAtTime(.12,E+.01),m.gain.exponentialRampToValueAtTime(1e-4,E+r*1.7),p.connect(f).connect(m).connect(l),p.start(E),p.stop(E+r*2)}}if(i>=2){if(S===4||S===12){let T=Sc(.2),A=e.createBiquadFilter();A.type="bandpass",A.frequency.value=1900;let k=e.createGain();k.gain.setValueAtTime(.26,E),k.gain.exponentialRampToValueAtTime(1e-4,E+.16),T.connect(A).connect(k).connect(l),T.start(E),T.stop(E+.2)}let p=C[S%3]*4,f=e.createOscillator();f.type="square",f.frequency.value=p;let m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=3200;let v=e.createGain();v.gain.setValueAtTime(1e-4,E),v.gain.exponentialRampToValueAtTime(.025,E+.005),v.gain.exponentialRampToValueAtTime(1e-4,E+r*.9),f.connect(m).connect(v).connect(l),f.start(E),f.stop(E+r)}s+=r,c++}};h();let u=window.setInterval(h,90);return{phase:b=>{i=b},duck:b=>{n.gain.setTargetAtTime(b?.38:1,e.currentTime,.12)},stop:()=>{g||(g=!0,window.clearInterval(u),a.gain.cancelScheduledValues(e.currentTime),a.gain.setValueAtTime(Math.max(1e-4,a.gain.value),e.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.9),window.setTimeout(()=>a.disconnect(),1100))}}}function Ob(t){return .48*Math.max(0,Math.min(1,t))}function d0(t){Fb=t,fn()}function Ww(){if(!Te().bgMusic||Fb||o0||!c0&&!ur)return!1;try{if(document.visibilityState==="hidden")return!1}catch{}return!0}function s0(t,e){if(!pn||!wt)return;let a=wt.currentTime,n=Math.max(1e-4,pn.gain.value);pn.gain.cancelScheduledValues(a),pn.gain.setValueAtTime(n,a),pn.gain.exponentialRampToValueAtTime(Math.max(1e-4,t),a+Math.max(.05,e))}function $w(){let t=Te(),e=Fa();if(!e||!Wn)return;if(dr){s0(Ob(t.bgVolume),.35);return}let a=e.createGain();a.gain.value=1e-4,a.connect(Wn),pn=a,dr=!0,i0=0,wc=e.currentTime+.08;try{let o=e.createBufferSource();o.buffer=Lb(4),o.loop=!0;let r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=.7;let s=e.createGain();s.gain.value=.035,o.connect(r).connect(s).connect(a),o.start(),r0=o,Ub=s}catch{}s0(Ob(t.bgVolume),1.4);let l=60/80/2,i=()=>{if(!dr||!wt)return;let o=wt;for(;wc<o.currentTime+.4;){let r=wc,s=i0,c=Math.floor(s/8)%16,g=s%8,h=Ab[Math.floor(c/2)%Ab.length],u=h[0];if(g===0){let S=l*8;h.forEach((C,E)=>{[1,1.004].forEach(p=>{let f=o.createOscillator();f.type=E%2===0?"sine":"triangle",f.frequency.value=C*p;let m=o.createBiquadFilter();m.type="lowpass",m.frequency.value=1100;let v=o.createGain();v.gain.setValueAtTime(1e-4,r),v.gain.exponentialRampToValueAtTime(.045,r+.45),v.gain.setValueAtTime(.04,r+S-.35),v.gain.exponentialRampToValueAtTime(1e-4,r+S+.25),f.connect(m).connect(v).connect(a),f.start(r),f.stop(r+S+.3)})}),h.forEach((C,E)=>{let p=o.createOscillator();p.type="triangle",p.frequency.value=C*(E>=2?2:1);let f=o.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(1800,r),f.frequency.exponentialRampToValueAtTime(700,r+.6);let m=o.createGain();m.gain.setValueAtTime(1e-4,r),m.gain.exponentialRampToValueAtTime(.06,r+.012),m.gain.exponentialRampToValueAtTime(1e-4,r+.85),p.connect(f).connect(m).connect(a),p.start(r),p.stop(r+.9)})}if(g===0||g===4){let S=o.createOscillator();S.type="sine",S.frequency.setValueAtTime(u/2,r);let C=o.createGain();C.gain.setValueAtTime(1e-4,r),C.gain.exponentialRampToValueAtTime(.22,r+.03),C.gain.exponentialRampToValueAtTime(1e-4,r+l*3.4),S.connect(C).connect(a),S.start(r),S.stop(r+l*4)}if(g===0){let S=o.createOscillator();S.type="sine",S.frequency.setValueAtTime(90,r),S.frequency.exponentialRampToValueAtTime(42,r+.18);let C=o.createGain();C.gain.setValueAtTime(.22,r),C.gain.exponentialRampToValueAtTime(1e-4,r+.22),S.connect(C).connect(a),S.start(r),S.stop(r+.25)}if(g%2===1){let S=Sc(.07),C=o.createBiquadFilter();C.type="highpass",C.frequency.value=7e3;let E=o.createGain(),p=g===3||g===7?.04:.022;E.gain.setValueAtTime(p,r),E.gain.exponentialRampToValueAtTime(1e-4,r+.06),S.connect(C).connect(E).connect(a),S.start(r),S.stop(r+.07)}let b=Mb[s%Mb.length];if(b){let S=o.createOscillator();S.type="sine",S.frequency.value=b;let C=o.createOscillator();C.type="triangle",C.frequency.value=b*2;let E=o.createBiquadFilter();E.type="lowpass",E.frequency.value=2200;let p=o.createGain();p.gain.setValueAtTime(1e-4,r),p.gain.exponentialRampToValueAtTime(.055,r+.02),p.gain.exponentialRampToValueAtTime(1e-4,r+l*1.8);let f=o.createGain();f.gain.value=.25,S.connect(E),C.connect(f).connect(E),E.connect(p).connect(a),S.start(r),C.start(r),S.stop(r+l*2),C.stop(r+l*2)}wc+=l,i0++}};i(),kc=window.setInterval(i,100)}function Pw(t=!1){if(!dr)return;let e=wt;s0(1e-4,t?.15:.55),dr=!1,kc&&(window.clearInterval(kc),kc=0);let a=pn,n=r0;window.setTimeout(()=>{try{n&&n.stop()}catch{}if(r0=null,Ub=null,a)try{a.disconnect()}catch{}pn===a&&(pn=null)},t?220:700)}function fn(){Ww()?$w():Pw()}function Yb(t){let e=Fa();if(!e)return Promise.resolve(null);let a=Bb.get(t);return a||(a=fetch(t).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(String(n.status)))).then(n=>new Promise((l,i)=>{e.decodeAudioData(n,l,i)})).catch(()=>null),Bb.set(t,a)),a}function jb(t,e=1){let a=Fa();if(!a||!wa||!t)return null;let n=a.createBufferSource();n.buffer=t;let l=a.createGain();return l.gain.value=e,n.connect(l).connect(wa),n.start(a.currentTime+.01),{stop:()=>{try{l.gain.setTargetAtTime(1e-4,a.currentTime,.05),n.stop(a.currentTime+.3)}catch{}}}}var wt,wa,Wn,ur,c0,_b,l0,Iw,Ab,Mb,pn,kc,wc,i0,dr,Fb,o0,r0,Ub,Bb,$n=Ue(()=>{dn();wt=null,wa=null,Wn=null,ur=!1,c0=!1,_b=0;l0={};Iw=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];Ab=[[196,246.94,293.66,369.99],[164.81,196,246.94,293.66],[130.81,164.81,196,261.63],[146.83,185,220,293.66],[196,246.94,293.66,392],[123.47,146.83,185,246.94],[130.81,164.81,196,246.94],[146.83,185,220,329.63]],Mb=[392,0,0,440,0,0,493.88,0,0,0,392,0,587.33,0,0,0,493.88,0,0,0,440,0,392,0,0,329.63,0,0,392,0,0,0,523.25,0,0,493.88,0,0,392,0,0,0,440,0,392,0,0,0,329.63,0,0,392,0,440,0,0,493.88,0,0,0,392,0,0,0,392,0,0,0,587.33,0,0,493.88,0,0,440,0,392,0,0,0,493.88,0,0,369.99,0,0,329.63,0,0,0,392,0,440,0,0,0,523.25,0,0,0,493.88,0,440,0,0,392,0,0,329.63,0,0,0,293.66,0,0,329.63,0,392,0,0,440,0,0,0,392,0,0,0],pn=null,kc=0,wc=0,i0=0,dr=!1,Fb=!1,o0=!1,r0=null,Ub=null;window.__habitsAudioCapture={start(){let t=Fa();if(!t||!Wn)return!1;let e=t.createMediaStreamDestination();Wn.connect(e);let a=new MediaRecorder(e.stream,{mimeType:"audio/webm;codecs=opus"}),n=[];return a.ondataavailable=l=>n.push(l.data),a.start(200),window.__habitsAudioCapture._rec=a,window.__habitsAudioCapture._chunks=n,window.__habitsAudioCapture._t0=performance.now(),!0},stop(){let t=window.__habitsAudioCapture;return new Promise(e=>{t._rec.onstop=async()=>{let a=new Blob(t._chunks,{type:"audio/webm"}),n=new Uint8Array(await a.arrayBuffer()),l="";for(let i=0;i<n.length;i+=32768)l+=String.fromCharCode.apply(null,Array.from(n.subarray(i,i+32768)));e(btoa(l))},t._rec.stop()})}};Bb=new Map});var Gb=pa(Nc=>{"use strict";var tk=Symbol.for("react.transitional.element"),ek=Symbol.for("react.fragment");function qb(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var l in e)l!=="key"&&(a[l]=e[l])}else a=e;return e=a.ref,{$$typeof:tk,type:t,key:n,ref:e!==void 0?e:null,props:a}}Nc.Fragment=ek;Nc.jsx=qb;Nc.jsxs=qb});var te=pa((f4,Vb)=>{"use strict";Vb.exports=Gb()});function Cc(t){return typeof t=="number"&&isFinite(t)?t:null}function Jb(){try{let t=localStorage.getItem(f0);if(!t)return[];let e=JSON.parse(t),a=Array.isArray(e)?e:e&&Array.isArray(e.sessions)?e.sessions:[],n=[];return a.forEach(l=>{if(!l||typeof l.date!="string"||!Array.isArray(l.exercises))return;let i=[];l.exercises.forEach(o=>{if(!o||typeof o.id!="string"||!Array.isArray(o.sets))return;let r=[];o.sets.forEach(s=>{let c=Cc(s&&s.r);c!==null&&c>0&&r.push({w:Cc(s.w),r:c})}),r.length&&i.push({id:o.id,name:String(o.name||o.id),sets:r})}),n.push({id:String(l.id||"w"+n.length),date:l.date,dayId:String(l.dayId||""),title:String(l.title||"Workout"),startedAt:Cc(l.startedAt)||0,finishedAt:Cc(l.finishedAt)||0,exercises:i})}),n}catch{return[]}}function Ib(t){try{if(t.length===0&&localStorage.getItem(f0)===null)return;localStorage.setItem(f0,JSON.stringify({v:1,sessions:t}))}catch{}}function Wb(){try{let t=localStorage.getItem(p0);if(!t)return null;let e=JSON.parse(t);return!e||typeof e.date!="string"||!Array.isArray(e.exercises)?null:e}catch{return null}}function $b(t){try{t?localStorage.setItem(p0,JSON.stringify(t)):localStorage.removeItem(p0)}catch{}}function Pb(t){let e=t.split("-").map(a=>parseInt(a,10));return new Date(e[0],e[1]-1,e[2])}function Pn(t){return Pb(t).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function nk(t){return t===null||t===0?"BW":(Number.isInteger(t)?String(t):t.toFixed(1))+" lb"}function Ec(t){return nk(t.w)+" \xD7 "+t.r}function Qb(t){return"Last: "+Ec(t)}function tl(t){return t.date+"|"+String(t.finishedAt).padStart(15,"0")}function m0(t,e,a){let n=[];return t.slice().sort((l,i)=>tl(l)<tl(i)?1:-1).forEach(l=>{if(a&&l.date>a)return;let i=l.exercises.find(o=>o.id===e);i&&i.sets.length&&n.push({session:l,ex:i})}),n}function t2(t,e){let a=t.w||0,n=e.w||0;return a>n||a===n&&t.r>e.r}function e2(t){let e=null;return t.forEach(a=>{a.ex.sets.forEach(n=>{(!e||t2(n,e.set))&&(e={set:n,date:a.session.date})})}),e}function fr(t){let e=parseFloat(t.w),a=parseInt(t.r,10);return{w:isFinite(e)&&e>0?e:null,r:isFinite(a)&&a>0?a:0}}function a2(t){return t.exercises.reduce((e,a)=>e+a.rows.filter(n=>fr(n).r>0).length,0)}function n2(t,e){let a=e0(t);if(!a)return null;let n=[];return a.blocks.forEach((l,i)=>{l.items.forEach(o=>{n.push({id:o.id,name:o.name,group:i,ss:!!l.superset,sets:o.sets,lo:o.lo,hi:o.hi,rest:o.rest,unit:o.unit,note:o.note,rows:Array.from({length:o.sets},()=>({w:"",r:""}))})})}),{date:e,dayId:t,title:a.short+" "+a.title,startedAt:Date.now(),exercises:n}}function Xb(t){let e=[];return t.exercises.forEach(a=>{let n=[];a.rows.forEach(l=>{let i=fr(l);i.r>0&&n.push({w:i.w,r:i.r})}),n.length&&e.push({id:a.id,name:a.name,sets:n})}),{id:"w"+Date.now().toString(36),date:t.date,dayId:t.dayId,title:t.title,startedAt:t.startedAt,finishedAt:Date.now(),exercises:e}}function lk(t,e){let a=[e0(t)].concat(Bl).filter(Boolean);for(let n of a)for(let l=0;l<n.blocks.length;l++){let i=n.blocks[l],o=i.items.find(r=>r.id===e);if(o)return{ex:o,group:l,ss:!!i.superset}}return null}function ik(t){let e=t.exercises.map((a,n)=>{let l=lk(t.dayId,a.id),i=a.sets.map(o=>({w:o.w?String(o.w):"",r:String(o.r)}));return i.length||i.push({w:"",r:""}),{id:a.id,name:a.name,group:l?l.group:1e3+n,ss:l?l.ss:!1,sets:l?l.ex.sets:Math.max(1,a.sets.length),lo:l?l.ex.lo:0,hi:l?l.ex.hi:0,rest:l?l.ex.rest:"",unit:l?l.ex.unit:void 0,note:l?l.ex.note:void 0,rows:i}});return{date:t.date,dayId:t.dayId,title:t.title,startedAt:t.startedAt,exercises:e}}function Ki({children:t,size:e=22}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:t})}function Kb({size:t=22}){return(0,N.jsx)(Ki,{size:t,children:(0,N.jsx)("path",{d:"M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round"})})}function ok({size:t=22}){return(0,N.jsxs)(Ki,{size:t,children:[(0,N.jsx)("circle",{cx:"12",cy:"12",r:"8.4",stroke:"currentColor",strokeWidth:"1.9"}),(0,N.jsx)("path",{d:"M8.4 12.4l2.6 2.6 4.8-5.2",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}function rk({size:t=22}){return(0,N.jsx)(Ki,{size:t,children:(0,N.jsx)("path",{d:"M5 19V11M12 19V5M19 19v-6",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function sk({size:t=18}){return(0,N.jsxs)(Ki,{size:t,children:[(0,N.jsx)("circle",{cx:"12",cy:"12",r:"8.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,N.jsx)("path",{d:"M12 7.6V12l3 1.9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Tc(){return(0,N.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,N.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function ck({size:t=14}){return(0,N.jsx)(Ki,{size:t,children:(0,N.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function Zb({size:t=12}){return(0,N.jsx)(Ki,{size:t,children:(0,N.jsx)("path",{d:"M12 19V6M6.5 11.5L12 6l5.5 5.5",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function l2(t){let e=t.sessions.slice().sort((n,l)=>tl(n)<tl(l)?1:-1)[0],a=t.draft?a2(t.draft):0;return(0,N.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Gym",children:[(0,N.jsx)("div",{className:"handle"}),(0,N.jsxs)("div",{className:"sheet-head",children:[(0,N.jsxs)("div",{children:[(0,N.jsx)("h2",{className:"sheet-title",children:"Gym"}),(0,N.jsxs)("p",{className:"wk-sub",children:[t.dateLabel," \xB7 ",t.done?"Checked off":"Not done yet"]})]}),(0,N.jsx)("button",{className:"sheet-close",onClick:t.onClose,children:"Done"})]}),(0,N.jsxs)("div",{className:"rows",children:[t.draft?(0,N.jsxs)("button",{className:"row wk-row-main",onClick:t.onResume,children:[(0,N.jsx)("span",{className:"wk-ico",children:(0,N.jsx)(Kb,{})}),(0,N.jsxs)("span",{className:"row-label",children:["Resume ",t.draft.title,(0,N.jsxs)("span",{className:"row-note",children:[a," ",a===1?"set":"sets"," logged so far"]})]}),(0,N.jsx)(Tc,{})]}):null,(0,N.jsxs)("button",{className:"row"+(t.draft?"":" wk-row-main"),onClick:t.onLog,children:[(0,N.jsx)("span",{className:"wk-ico",children:(0,N.jsx)(Kb,{})}),(0,N.jsxs)("span",{className:"row-label",children:["Log workout",(0,N.jsx)("span",{className:"row-note",children:e?"Last: "+e.title+", "+Pn(e.date):"Pick the day, then track sets and reps"})]}),(0,N.jsx)(Tc,{})]}),(0,N.jsxs)("button",{className:"row",onClick:t.onToggle,children:[(0,N.jsx)("span",{className:"wk-ico plain",children:(0,N.jsx)(ok,{})}),(0,N.jsxs)("span",{className:"row-label",children:[t.done?"Mark Gym not done":"Check off without logging",(0,N.jsx)("span",{className:"row-note",children:t.done?"Undo the check-off for this day":"Just tick Gym, no sets or reps"})]})]}),(0,N.jsxs)("button",{className:"row",onClick:t.onHistory,children:[(0,N.jsx)("span",{className:"wk-ico plain",children:(0,N.jsx)(rk,{})}),(0,N.jsxs)("span",{className:"row-label",children:["Progress and history",(0,N.jsx)("span",{className:"row-note",children:"Best sets and past sessions"})]}),(0,N.jsx)(Tc,{})]})]})]})}function i2(t){let e=Pb(t.date).getDay(),a=Xi(e),n=!a,l=a?a.id:Bl[0].id,[i,o]=(0,He.useState)(l),r=s=>{let c=t.sessions.filter(g=>g.dayId===s.id).sort((g,h)=>tl(g)<tl(h)?1:-1)[0];return c?" \xB7 Last "+Pn(c.date):""};return(0,N.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Pick the day",children:[(0,N.jsx)("div",{className:"handle"}),(0,N.jsxs)("div",{className:"sheet-head",children:[(0,N.jsxs)("div",{children:[(0,N.jsx)("h2",{className:"sheet-title",children:"Which day is it?"}),(0,N.jsx)("p",{className:"wk-sub",children:n?"It's the weekend, so Monday is up next":"Today's workout is picked for you"})]}),(0,N.jsx)("button",{className:"sheet-close",onClick:t.onBack,children:"Back"})]}),(0,N.jsx)("div",{className:"rows",role:"radiogroup","aria-label":"Workout day",children:Bl.map(s=>{let c=i===s.id,g=!!a&&a.id===s.id;return(0,N.jsxs)("button",{className:"row wk-day"+(c?" on":""),role:"radio","aria-checked":c,onClick:()=>o(s.id),children:[(0,N.jsx)("span",{className:"wk-badge",children:s.short}),(0,N.jsxs)("span",{className:"row-label",children:[s.title,g?(0,N.jsx)("span",{className:"wk-today",children:"Today"}):null,(0,N.jsxs)("span",{className:"row-note",children:[s.focus," \xB7 ",Cb(s)," exercises",r(s)]})]}),(0,N.jsx)("span",{className:"wk-radio"+(c?" on":""),"aria-hidden":"true"})]},s.id)})}),(0,N.jsx)("button",{className:"wk-go",onClick:()=>t.onStart(i),children:t.draft&&t.draft.dayId!==i?"Start fresh workout":"Start workout"}),t.draft?(0,N.jsxs)("p",{className:"wk-fine",children:["Starting a new one replaces your saved in-progress ",t.draft.title,"."]}):null]})}function o2(t){let e=(0,He.useMemo)(()=>m0(t.sessions,t.exId),[t.sessions,t.exId]),a=e2(e),n=e.slice(0,10).reverse(),l=n.map(c=>{let g=Math.max(...c.ex.sets.map(u=>u.w||0)),h=Math.max(...c.ex.sets.map(u=>u.r));return{v:g>0?g:h,date:c.session.date}}),i=Math.max(1,...l.map(c=>c.v)),o=Math.min(...l.map(c=>c.v)),r=c=>i===o?40:16+(c-o)/(i-o)*38,s=n.some(c=>c.ex.sets.some(g=>(g.w||0)>0));return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("div",{className:"backdrop",onClick:t.onClose}),(0,N.jsxs)("div",{className:"sheet",role:"dialog","aria-label":t.name+" history",children:[(0,N.jsx)("div",{className:"handle"}),(0,N.jsxs)("div",{className:"sheet-head",children:[(0,N.jsx)("h2",{className:"sheet-title",style:{fontSize:20},children:t.name}),(0,N.jsx)("button",{className:"sheet-close",onClick:t.onClose,children:"Done"})]}),e.length===0?(0,N.jsx)("div",{className:"empty",children:"Nothing logged for this one yet. Your numbers show up here after your first session."}):(0,N.jsxs)("div",{className:"wk-hist-body",children:[(0,N.jsxs)("div",{className:"wk-stats",children:[(0,N.jsxs)("div",{className:"wk-stat best",children:[(0,N.jsx)("b",{children:a?Ec(a.set):"-"}),(0,N.jsx)("span",{children:"Best set"})]}),(0,N.jsxs)("div",{className:"wk-stat",children:[(0,N.jsx)("b",{children:e.length}),(0,N.jsx)("span",{children:e.length===1?"Session":"Sessions"})]}),(0,N.jsxs)("div",{className:"wk-stat",children:[(0,N.jsx)("b",{children:Pn(e[0].session.date).replace(/^\w+, /,"")}),(0,N.jsx)("span",{children:"Last done"})]})]}),l.length>1?(0,N.jsx)("div",{className:"wk-spark","aria-label":s?"Top weight per session":"Top reps per session",children:l.map((c,g)=>(0,N.jsx)("div",{className:"wk-bar-col",children:(0,N.jsx)("div",{className:"wk-sbar"+(g===l.length-1?" now":""),style:{height:r(c.v)}})},g))}):null,l.length>1?(0,N.jsx)("p",{className:"wk-spark-note",children:s?"Top weight per session":"Top reps per session"}):null,(0,N.jsx)("div",{className:"wk-hist-list",children:e.map(c=>(0,N.jsxs)("div",{className:"wk-hist-item",children:[(0,N.jsxs)("div",{className:"wk-hist-top",children:[(0,N.jsx)("span",{children:Pn(c.session.date)}),(0,N.jsx)("span",{className:"wk-hist-title",children:c.session.title})]}),(0,N.jsx)("div",{className:"wk-chips",children:c.ex.sets.map((g,h)=>(0,N.jsx)("span",{className:"wk-chip"+(a&&g===a.set?" best":""),children:Ec(g)},h))})]},c.session.id))})]})]})]})}function r2(t){let{draft:e,setDraft:a,sessions:n}=t,l=t.editing||null,[i,o]=(0,He.useState)(null),[r,s]=(0,He.useState)(!1),[c,g]=(0,He.useState)([]),h=k=>{let z=e.exercises[k];z&&(g(O=>O.concat([{ex:z,idx:k}])),a(O=>O&&{...O,exercises:O.exercises.filter((F,G)=>G!==k)}),j("undo"))},u=()=>{let k=c[c.length-1];k&&(g(z=>z.slice(0,-1)),a(z=>{if(!z)return z;let O=z.exercises.slice();return O.splice(Math.min(k.idx,O.length),0,k.ex),{...z,exercises:O}}),j("toggle"))},b=()=>{if(!l||!t.onSaveEdit)return;let k=Xb(e);t.onSaveEdit({...k,id:l.id,startedAt:l.startedAt,finishedAt:l.finishedAt,date:l.date})},S=a2(e),C=e.exercises.reduce((k,z)=>k+z.sets,0),E=C>0?Math.min(100,S/C*100):0,p=(k,z)=>{a(O=>O&&{...O,exercises:O.exercises.map((F,G)=>G===k?z(F):F)})},f=(k,z,O)=>{let F=e.exercises[k]&&e.exercises[k].rows[z],G=F?fr(F).r>0:!1;p(k,M=>({...M,rows:M.rows.map((Q,ct)=>ct===z?{...Q,...O}:Q)}));let Z=fr({...F||{w:"",r:""},...O}).r>0;!G&&Z&&j("set")},m=k=>{p(k,z=>{let O=z.rows[z.rows.length-1];return{...z,rows:z.rows.concat([{w:O?O.w:"",r:""}])}})},v=(k,z)=>{p(k,O=>O.rows.length<=1?O:{...O,rows:O.rows.filter((F,G)=>G!==z)})},T=[];e.exercises.forEach((k,z)=>{let O=T[T.length-1];O&&O.items[0].ex.group===k.group?O.items.push({ex:k,idx:z}):T.push({ss:k.ss,items:[{ex:k,idx:z}]})});let A=(k,z,O)=>{let F=m0(n,k.id,e.date),G=F.length?F[0].ex:null,Z=!!G&&G.sets.length>0&&G.sets.every(q=>q.r>=k.hi),M=G?Math.max(...G.sets.map(q=>q.w||0)):0,Q=0,ct=k.rows.map((q,W)=>{let rt=G?G.sets[W]||G.sets[G.sets.length-1]:null,It=fr(q),Mt=It.r>0,Ee=!!rt&&Mt&&t2({w:It.w,r:It.r},rt);return Ee&&(Q+=1),{row:q,ri:W,ls:rt,filled:Mt,beat:Ee}});return(0,N.jsxs)("div",{className:"wk-card",children:[(0,N.jsxs)("div",{className:"wk-card-head",children:[(0,N.jsxs)("div",{className:"wk-card-title",children:[O?(0,N.jsx)("span",{className:"wk-tag",children:O}):null,(0,N.jsx)("h3",{children:k.name})]}),(0,N.jsxs)("span",{className:"wk-card-tools",children:[(0,N.jsx)("button",{className:"wk-hist-btn","aria-label":"History for "+k.name,onClick:()=>o({id:k.id,name:k.name}),children:(0,N.jsx)(sk,{})}),(0,N.jsx)("button",{className:"wk-lift-x","aria-label":"Remove "+k.name+" from this session",title:"Remove from this session",onClick:()=>h(z),children:"\xD7"})]})]}),(0,N.jsxs)("div",{className:"wk-meta",children:[(0,N.jsxs)("span",{className:"wk-pill goal",children:[k.sets," \xD7 ",k.lo===k.hi?k.lo:k.lo+"-"+k.hi,k.unit?" "+k.unit:""]}),(0,N.jsx)("span",{className:"wk-pill",children:k.rest}),Q>0?(0,N.jsxs)("span",{className:"wk-pill beat",children:[(0,N.jsx)(Zb,{})," ",Q," beat last time"]}):null]}),k.note?(0,N.jsx)("p",{className:"wk-note",children:k.note}):null,Z?(0,N.jsxs)("p",{className:"wk-hint",children:["You hit ",k.hi," reps on every set last time. Add weight today",M>0?", try "+(M+ak)+" lb":"","."]}):null,(0,N.jsxs)("div",{className:"wk-grid wk-grid-head","aria-hidden":"true",children:[(0,N.jsx)("span",{children:"Set"}),(0,N.jsx)("span",{children:"Last time"}),(0,N.jsx)("span",{children:"Lb"}),(0,N.jsx)("span",{children:"Reps"}),(0,N.jsx)("span",{})]}),ct.map(({row:q,ri:W,ls:rt,filled:It,beat:Mt})=>(0,N.jsxs)("div",{className:"wk-grid wk-set"+(Mt?" beat":"")+(It?" filled":""),children:[(0,N.jsx)("span",{className:"wk-n",children:Mt?(0,N.jsx)(Zb,{size:13}):W+1}),rt?(0,N.jsx)("button",{className:"wk-last","aria-label":Qb(rt)+", set "+(W+1)+", tap to copy",onClick:()=>f(z,W,{w:rt.w?String(rt.w):"",r:String(rt.r)}),children:Qb(rt)}):(0,N.jsx)("span",{className:"wk-last none",children:"First time"}),(0,N.jsx)("input",{className:"wk-in",inputMode:"decimal","aria-label":k.name+" set "+(W+1)+" weight in pounds",placeholder:rt&&rt.w?String(rt.w):"0",value:q.w,onChange:Ee=>f(z,W,{w:Ee.target.value.replace(/[^0-9.]/g,"").slice(0,6)})}),(0,N.jsx)("input",{className:"wk-in",inputMode:"numeric","aria-label":k.name+" set "+(W+1)+" reps",placeholder:String(rt?rt.r:k.hi),value:q.r,onChange:Ee=>f(z,W,{r:Ee.target.value.replace(/[^0-9]/g,"").slice(0,3)})}),(0,N.jsx)("button",{className:"wk-x","aria-label":"Remove set "+(W+1)+" of "+k.name,onClick:()=>v(z,W),disabled:k.rows.length<=1,children:"\xD7"})]},W)),(0,N.jsxs)("button",{className:"wk-add",onClick:()=>m(z),children:[(0,N.jsx)(ck,{})," Add set"]})]},k.id+z)};return(0,N.jsxs)("div",{className:"wk-screen",role:"dialog","aria-label":"Log "+e.title,children:[(0,N.jsxs)("div",{className:"wk-top",children:[(0,N.jsx)("button",{className:"wk-back",onClick:t.onClose,children:l?"Cancel":"Close"}),(0,N.jsxs)("div",{className:"wk-top-mid",children:[(0,N.jsxs)("h2",{children:[l?"Edit ":"",e.title]}),(0,N.jsxs)("p",{children:[Pn(e.date)," \xB7 ",S," of ",C," sets"]})]}),(0,N.jsx)("span",{style:{width:62}})]}),(0,N.jsx)("div",{className:"wk-progress",children:(0,N.jsx)("span",{style:{width:E+"%"}})}),(0,N.jsxs)("div",{className:"wk-scroll",children:[T.map((k,z)=>k.ss?(0,N.jsxs)("div",{className:"wk-ss",children:[(0,N.jsx)("p",{className:"wk-ss-label",children:"Superset \xB7 one set of A, then one of B"}),k.items.map((O,F)=>A(O.ex,O.idx,F===0?"A":"B"))]},z):k.items.map(O=>A(O.ex,O.idx))),(0,N.jsx)("p",{className:"wk-fine",style:{marginTop:6},children:l?"Save changes updates this saved workout. Cancel leaves it as it was.":"Close saves where you are. Finish adds it to your history and checks off Gym."}),l?null:(0,N.jsx)("button",{className:"ghost-btn",onClick:()=>{r?t.onDiscard():s(!0)},children:r?"Tap again to discard this workout":"Discard workout"}),(0,N.jsx)("div",{style:{height:92}})]}),c.length?(0,N.jsxs)("div",{className:"wk-undo",role:"status",children:[(0,N.jsxs)("span",{children:["Removed ",c[c.length-1].ex.name," from this session"]}),(0,N.jsx)("button",{onClick:u,children:"Undo"})]}):null,(0,N.jsx)("div",{className:"wk-bar",children:l?(0,N.jsx)("button",{className:"wk-go",onClick:b,children:"Save changes"}):(0,N.jsx)("button",{className:"wk-go",disabled:S===0,onClick:()=>t.onFinish(Xb(e)),children:S===0?"Log a set to finish":"Finish workout \xB7 "+S+(S===1?" set":" sets")})}),i?(0,N.jsx)(o2,{exId:i.id,name:i.name,sessions:n,onClose:()=>o(null)}):null]})}function uk(t){let[e,a]=(0,He.useState)("ex"),[n,l]=(0,He.useState)(null),[i,o]=(0,He.useState)(null),[r,s]=(0,He.useState)(null),[c,g]=(0,He.useState)(null),[h,u]=(0,He.useState)(""),b=i&&t.sessions.find(m=>m.id===i)||null,S=m=>{u(m),window.setTimeout(()=>u(v=>v===m?"":v),1800)},C=m=>{g(null),s(ik(m)),o(m.id)},E=m=>{if(c!==m.id){g(m.id);return}g(null),t.onDeleteSession&&t.onDeleteSession(m.id),j("undo"),S("Workout deleted")},p=(0,He.useMemo)(()=>{let m=new Map;Bl.forEach(T=>T.blocks.forEach(A=>A.items.forEach(k=>m.set(k.id,k.name)))),t.sessions.forEach(T=>T.exercises.forEach(A=>m.set(A.id,m.get(A.id)||A.name)));let v=Array.from(m.entries()).map(([T,A])=>{let k=m0(t.sessions,T);return{id:T,name:A,count:k.length,best:e2(k),last:k.length?k[0].session.date:""}});return v.sort((T,A)=>T.count>0&&A.count===0?-1:T.count===0&&A.count>0||T.last<A.last?1:T.last>A.last?-1:T.name.localeCompare(A.name)),v},[t.sessions]),f=t.sessions.slice().sort((m,v)=>tl(m)<tl(v)?1:-1);return(0,N.jsxs)("div",{className:"wk-screen",role:"dialog","aria-label":"Progress and history",children:[(0,N.jsxs)("div",{className:"wk-top",children:[(0,N.jsx)("button",{className:"wk-back",onClick:t.onClose,children:"Close"}),(0,N.jsxs)("div",{className:"wk-top-mid",children:[(0,N.jsx)("h2",{children:"Progress"}),(0,N.jsxs)("p",{children:[f.length," ",f.length===1?"session":"sessions"," logged"]})]}),(0,N.jsx)("span",{style:{width:62}})]}),(0,N.jsxs)("div",{className:"wk-seg",role:"tablist",children:[(0,N.jsx)("button",{className:e==="ex"?"on":"",role:"tab","aria-selected":e==="ex",onClick:()=>a("ex"),children:"Exercises"}),(0,N.jsx)("button",{className:e==="sess"?"on":"",role:"tab","aria-selected":e==="sess",onClick:()=>a("sess"),children:"Sessions"})]}),(0,N.jsxs)("div",{className:"wk-scroll",children:[e==="ex"?(0,N.jsx)("div",{className:"rows",style:{overflow:"visible"},children:p.map(m=>(0,N.jsxs)("button",{className:"row",onClick:()=>l({id:m.id,name:m.name}),children:[(0,N.jsxs)("span",{className:"row-label",children:[m.name,(0,N.jsx)("span",{className:"row-note",children:m.count>0?"Best "+(m.best?Ec(m.best.set):"")+" \xB7 "+m.count+(m.count===1?" session":" sessions"):"Not logged yet"})]}),(0,N.jsx)(Tc,{})]},m.id))}):f.length===0?(0,N.jsx)("div",{className:"empty",children:"No sessions yet. Log your first workout and it shows up here."}):f.map(m=>(0,N.jsxs)("div",{className:"wk-card",children:[(0,N.jsxs)("div",{className:"wk-hist-top",style:{marginBottom:8},children:[(0,N.jsx)("b",{style:{fontSize:17},children:m.title}),(0,N.jsx)("span",{children:Pn(m.date)})]}),m.exercises.length===0?(0,N.jsx)("p",{className:"wk-sess-line",children:(0,N.jsx)("span",{children:"No sets saved"})}):null,m.exercises.map(v=>(0,N.jsxs)("p",{className:"wk-sess-line",children:[(0,N.jsx)("span",{children:v.name}),(0,N.jsx)("span",{children:v.sets.map(T=>(T.w?T.w:"BW")+"\xD7"+T.r).join("  ")})]},v.id)),(0,N.jsxs)("div",{className:"wk-sess-actions",children:[(0,N.jsx)("button",{className:"wk-sess-btn",onClick:()=>C(m),"aria-label":"Edit "+m.title+" on "+Pn(m.date),children:"Edit"}),(0,N.jsx)("button",{className:"wk-sess-btn del"+(c===m.id?" sure":""),onClick:()=>E(m),"aria-label":(c===m.id?"Confirm delete ":"Delete ")+m.title+" on "+Pn(m.date),children:c===m.id?"Tap again to delete":"Delete"})]})]},m.id)),(0,N.jsx)("div",{style:{height:30}})]}),h?(0,N.jsx)("div",{className:"wk-note-toast",role:"status",children:h}):null,n?(0,N.jsx)(o2,{exId:n.id,name:n.name,sessions:t.sessions,onClose:()=>l(null)}):null,b&&r?(0,N.jsx)(r2,{draft:r,setDraft:s,sessions:t.sessions.filter(m=>m.id!==b.id),onFinish:()=>{},onClose:()=>{o(null),s(null)},onDiscard:()=>{},editing:b,onSaveEdit:m=>{t.onUpdateSession&&t.onUpdateSession(m),o(null),s(null),j("chime"),S("Changes saved")}}):null]})}function s2(t){return t.mode==="history"?(0,N.jsx)(uk,{sessions:t.sessions,onClose:t.onClose,onUpdateSession:t.onUpdateSession,onDeleteSession:t.onDeleteSession}):t.draft?(0,N.jsx)(r2,{draft:t.draft,setDraft:t.setDraft,sessions:t.sessions,onFinish:t.onFinish,onClose:t.onClose,onDiscard:t.onDiscard}):null}var He,N,f0,p0,ak,c2,u2=Ue(()=>{He=xt(ta());xc();$n();N=xt(te()),f0="habits-v2-workouts",p0="habits-v2-workout-draft",ak=5;c2=`
.wk-sub { margin: 3px 0 0; font-size: 14px; font-weight: 500; color: var(--text-2); }
.wk-ico {
  width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,200,61,.18); color: #FFC83D;
}
.wk-ico.plain { background: var(--card-2); color: var(--text-2); }
.row.wk-row-main { border-color: rgba(255,200,61,.4); background: linear-gradient(180deg, rgba(255,200,61,.12) 0%, var(--card) 100%); }
.wk-badge {
  width: 48px; height: 48px; border-radius: 15px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--card-2); color: var(--text-2);
  font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
.wk-day.on { border-color: rgba(255,200,61,.6); background: linear-gradient(180deg, rgba(255,200,61,.12) 0%, var(--card) 100%); }
.wk-day.on .wk-badge { background: rgba(255,200,61,.2); color: #FFC83D; }
.wk-today {
  margin-left: 8px; padding: 2px 8px; border-radius: 99px;
  font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  background: rgba(255,200,61,.18); color: #FFC83D; vertical-align: 2px;
}
.wk-radio {
  width: 24px; height: 24px; border-radius: 99px; flex-shrink: 0;
  border: 2px solid rgba(255,255,255,.22);
}
.wk-radio.on { border: 7px solid #FFC83D; }
.wk-go {
  width: 100%; height: 52px; margin-top: 14px; flex-shrink: 0;
  border-radius: 16px; background: #FFC83D; color: #0B0C0E;
  font-size: 17px; font-weight: 800;
  box-shadow: 0 0 18px rgba(255,200,61,.25);
}
.wk-go:active { transform: scale(.97); }
.wk-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.wk-fine { margin: 10px 4px 0; font-size: 13px; font-weight: 500; color: var(--text-3); text-align: center; line-height: 1.4; }

.wk-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: wk-in 320ms var(--ease);
}
@keyframes wk-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.wk-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 10px; flex-shrink: 0; }
.wk-back {
  width: 62px; height: 36px; border-radius: 12px; background: var(--card-2);
  color: var(--text-2); font-size: 15px; font-weight: 600;
}
.wk-top-mid { text-align: center; min-width: 0; }
.wk-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.wk-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.wk-progress { height: 4px; margin: 0 16px 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; flex-shrink: 0; }
.wk-progress span { display: block; height: 100%; border-radius: 99px; background: #FFC83D; transition: width 360ms var(--ease); }
.wk-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 0; -webkit-overflow-scrolling: touch; }
.wk-bar {
  position: absolute; left: 0; right: 0; bottom: 0;
  padding: 12px 16px calc(env(safe-area-inset-bottom, 0px) + 14px);
  background: linear-gradient(180deg, rgba(11,12,14,0) 0%, rgba(11,12,14,.94) 34%, #0B0C0E 100%);
  z-index: 5;
}
.wk-bar .wk-go { margin-top: 0; }

.wk-card {
  background: var(--card); border: 1px solid var(--line); border-radius: 22px;
  padding: 14px 14px 10px; margin-bottom: 12px;
}
.wk-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.wk-card-title { display: flex; align-items: center; gap: 8px; min-width: 0; }
.wk-card-title h3 { margin: 0; font-size: 18px; font-weight: 650; letter-spacing: -.02em; line-height: 1.2; }
.wk-tag {
  width: 22px; height: 22px; border-radius: 8px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  background: rgba(212,177,90,.2); color: #D4B15A; font-size: 12px; font-weight: 800;
}
.wk-hist-btn {
  width: 36px; height: 36px; border-radius: 12px; flex-shrink: 0; margin: -4px -4px 0 0;
  background: var(--card-2); color: var(--text-2);
  display: flex; align-items: center; justify-content: center;
}
.wk-hist-btn:active { transform: scale(.92); }
.wk-meta { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 4px; }
.wk-pill {
  padding: 4px 9px; border-radius: 99px; background: rgba(255,255,255,.06);
  font-size: 12px; font-weight: 600; color: var(--text-2);
  display: inline-flex; align-items: center; gap: 4px;
}
.wk-pill.goal { background: rgba(255,200,61,.14); color: #FFC83D; }
.wk-pill.beat { background: rgba(255,200,61,.2); color: #FFC83D; }
.wk-note { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-3); }
.wk-hint {
  margin: 8px 0 2px; padding: 8px 11px; border-radius: 12px;
  background: rgba(212,177,90,.12); border: 1px solid rgba(212,177,90,.28);
  font-size: 13px; font-weight: 600; color: #E8C87A; line-height: 1.35;
}
.wk-grid { display: grid; grid-template-columns: 24px minmax(0, 1fr) 70px 58px 26px; gap: 6px; align-items: center; }
.wk-grid-head { margin: 10px 0 4px; font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-3); }
.wk-grid-head span:nth-child(3), .wk-grid-head span:nth-child(4) { text-align: center; }
.wk-set { margin-bottom: 6px; }
.wk-n {
  width: 24px; height: 24px; border-radius: 99px; background: rgba(255,255,255,.07);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: var(--text-2); font-variant-numeric: tabular-nums;
}
.wk-set.filled .wk-n { background: rgba(255,200,61,.18); color: #FFC83D; }
.wk-set.beat .wk-n { background: #FFC83D; color: #0B0C0E; }
.wk-last {
  min-width: 0; text-align: left; font-size: 12px; font-weight: 600; color: var(--text-2);
  padding: 7px 8px; border-radius: 10px; background: rgba(255,255,255,.04);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums;
}
.wk-last:active { background: rgba(255,255,255,.1); }
.wk-last.none { color: var(--text-3); background: none; padding-left: 0; }
.wk-in {
  width: 100%; height: 42px; min-width: 0; padding: 0 6px; text-align: center;
  border-radius: 12px; border: 1px solid var(--line); background: var(--bg-elev);
  color: var(--text); font-size: 17px; font-weight: 650; outline: none; font-variant-numeric: tabular-nums;
}
.wk-in::placeholder { color: rgba(255,255,255,.3); font-weight: 500; }
.wk-in:focus { border-color: var(--line-strong); }
.wk-set.beat .wk-in { border-color: rgba(255,200,61,.55); background: rgba(255,200,61,.08); }
.wk-x { width: 26px; height: 34px; color: var(--text-3); font-size: 20px; line-height: 1; }
.wk-x:disabled { opacity: .25; }
.wk-add {
  width: 100%; height: 40px; margin-top: 2px; border-radius: 12px;
  color: var(--text-2); font-size: 14px; font-weight: 600;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.wk-add:active { background: var(--card-2); }
.wk-ss {
  border-left: 3px solid rgba(212,177,90,.55); padding-left: 10px; margin: 0 0 12px -2px;
}
.wk-ss .wk-card { margin-bottom: 10px; }
.wk-ss-label { margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #D4B15A; }

.wk-seg { display: flex; gap: 4px; margin: 4px 16px 8px; padding: 4px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); flex-shrink: 0; }
.wk-seg button { flex: 1; height: 34px; border-radius: 10px; font-size: 14px; font-weight: 650; color: var(--text-2); }
.wk-seg button.on { background: var(--card-2); color: var(--text); }
.wk-sess-line { display: flex; justify-content: space-between; gap: 12px; margin: 4px 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.wk-sess-line span:last-child { color: var(--text); font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }

.wk-hist-body { overflow-y: auto; }
.wk-stats { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 8px; margin-bottom: 12px; }
.wk-stat { background: rgba(255,255,255,.04); border: 1px solid var(--line); border-radius: 14px; padding: 9px 8px; text-align: center; }
.wk-stat b { display: block; font-size: 16px; font-weight: 700; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.wk-stat.best b { color: #D4B15A; }
.wk-stat span { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.wk-spark { display: flex; align-items: flex-end; justify-content: center; gap: 6px; height: 60px; padding: 0 4px; }
.wk-bar-col { flex: 0 1 30px; min-width: 0; display: flex; align-items: flex-end; height: 100%; }
.wk-sbar { width: 100%; border-radius: 6px 6px 3px 3px; background: rgba(255,200,61,.35); }
.wk-sbar.now { background: #FFC83D; }
.wk-spark-note { margin: 6px 0 12px; font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); text-align: center; }
.wk-hist-list { display: flex; flex-direction: column; gap: 8px; }
.wk-hist-item { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 10px 12px; }
.wk-hist-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 14px; font-weight: 650; }
.wk-hist-top span:last-child { font-size: 13px; font-weight: 500; color: var(--text-3); }
.wk-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.wk-chip { padding: 5px 9px; border-radius: 10px; background: rgba(255,255,255,.06); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
.wk-chip.best { background: rgba(212,177,90,.2); color: #E8C87A; }

@media (prefers-reduced-motion: reduce) {
  .wk-screen { animation: none !important; }
  .wk-progress span, .wk-go, .wk-hist-btn { transition: none !important; }
}

/* v20: subtle remove-lift, undo bar, session edit/delete */
.wk-card-tools { display: flex; align-items: center; gap: 2px; flex-shrink: 0; margin: -4px -6px 0 0; }
.wk-card-tools .wk-hist-btn { margin: 0; }
.wk-lift-x {
  width: 30px; height: 36px; border-radius: 10px; flex-shrink: 0;
  color: var(--text-3); font-size: 22px; line-height: 1; opacity: .7;
  display: flex; align-items: center; justify-content: center;
}
.wk-lift-x:active { opacity: 1; background: rgba(255,255,255,.08); }
.wk-undo {
  position: absolute; left: 16px; right: 16px; bottom: calc(env(safe-area-inset-bottom, 0px) + 96px);
  z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 12px 10px 16px; border-radius: 14px;
  background: #0a0103; color: #fff; border: 2.5px solid var(--gold, #FFC83D);
  box-shadow: 3px 4px 0 rgba(179,6,27,.8);
  font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px;
  animation: toast 300ms var(--spring);
}
.wk-undo span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wk-undo button {
  flex-shrink: 0; padding: 6px 14px; border-radius: 10px;
  background: var(--gold, #FFC83D); color: #0a0103; border: 2px solid #0a0103;
  font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 13px;
}
.wk-sess-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }
.wk-sess-btn {
  min-height: 34px; padding: 0 16px; border-radius: 10px;
  background: var(--ink, #0a0103); color: #fff; border: 2px solid var(--gold, #FFC83D);
  box-shadow: 2px 3px 0 rgba(179,6,27,.7);
  font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase;
}
.wk-sess-btn.del { border-color: rgba(255,255,255,.35); color: #ffd9d4; }
.wk-sess-btn.del.sure { background: #E10600; border-color: #0a0103; color: #fff; }
.wk-sess-btn:active { transform: scale(.95); }
.wk-note-toast {
  position: fixed; left: 20px; right: 20px; bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
  max-width: 390px; margin: 0 auto; z-index: 60; text-align: center;
  padding: 12px 16px; border-radius: 14px;
  background: var(--gold, #FFC83D); color: #0a0103; border: 3px solid #0a0103; box-shadow: 3px 4px 0 #B3061B;
  font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
`});function Fe(t){let e=typeof t=="number"?t:parseFloat(t);return isFinite(e)&&e>=0?e:0}function b2(t){return t==="breakfast"||t==="lunch"||t==="dinner"||t==="snack"}function y2(){try{let t=localStorage.getItem(h0);if(!t)return{};let e=JSON.parse(t),a=e&&e.log&&typeof e.log=="object"?e.log:{},n={};return Object.keys(a).forEach(l=>{let i=Array.isArray(a[l])?a[l]:[],o=[];i.forEach(r=>{!r||!b2(r.slot)||o.push({id:String(r.id||"f"+o.length),slot:r.slot,name:String(r.name||"Food"),qty:Fe(r.qty)||1,presetId:r.presetId?String(r.presetId):void 0,est:!!r.est,custom:!!r.custom,cal:Fe(r.cal),p:Fe(r.p),c:Fe(r.c),f:Fe(r.f),at:Fe(r.at)})}),o.length&&(n[l]=o)}),n}catch{return{}}}function x2(t){try{if(Object.keys(t).length===0&&localStorage.getItem(h0)===null)return;localStorage.setItem(h0,JSON.stringify({v:1,log:t}))}catch{}}function v2(){try{let t=localStorage.getItem(g2);if(t===null)return d2.map(l=>({...l,slots:l.slots.slice()}));let e=JSON.parse(t),a=Array.isArray(e)?e:e&&Array.isArray(e.presets)?e.presets:[],n=[];return a.forEach(l=>{if(!l||typeof l.name!="string")return;let i=Array.isArray(l.slots)?l.slots.filter(b2):[];n.push({id:String(l.id||"p"+n.length),name:l.name,slots:i.length?i:["snack"],cal:Fe(l.cal),p:Fe(l.p),c:Fe(l.c),f:Fe(l.f),est:!!l.est})}),n}catch{return d2.map(t=>({...t,slots:t.slots.slice()}))}}function w2(t){try{localStorage.setItem(g2,JSON.stringify({v:1,presets:t}))}catch{}}function k2(){try{let t=localStorage.getItem(h2);if(!t)return{...Ua};let e=JSON.parse(t);return{cal:Fe(e.cal)||Ua.cal,p:Fe(e.p)||Ua.p,c:Fe(e.c)||Ua.c,f:Fe(e.f)||Ua.f}}catch{return{...Ua}}}function S2(t){try{localStorage.setItem(h2,JSON.stringify({v:1,...t}))}catch{}}function zc(){return"f"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}function dk(t){let e=t.split("-").map(a=>parseInt(a,10));return new Date(e[0],e[1]-1,e[2])}function b0(t){return dk(t).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function Dc(t){let e={cal:0,p:0,c:0,f:0};return t.forEach(a=>{e.cal+=a.cal*a.qty,e.p+=a.p*a.qty,e.c+=a.c*a.qty,e.f+=a.f*a.qty}),e}function f2(t,e=1){return Rt(t.cal*e)+" cal \xB7 "+Rt(t.p*e)+" P \xB7 "+Rt(t.c*e)+" C \xB7 "+Rt(t.f*e)+" F"}function _t(t){let e=parseFloat(t);return isFinite(e)&&e>=0?e:0}function fk(t){let[e,a]=(0,nt.useState)(0),n=(0,nt.useRef)(0);return(0,nt.useEffect)(()=>{if(va()){a(t),n.current=t;return}let i=n.current,o=performance.now(),r=0,s=c=>{let g=Math.min(1,(c-o)/700),h=i+(t-i)*(1-Math.pow(1-g,3));a(h),n.current=h,g<1&&(r=requestAnimationFrame(s))};return r=requestAnimationFrame(s),()=>cancelAnimationFrame(r)},[t]),e}function mn({children:t,size:e=22}){return(0,y.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:t})}function pk({slot:t}){return t==="breakfast"?(0,y.jsxs)(mn,{children:[(0,y.jsx)("circle",{cx:"12",cy:"13",r:"3.6",stroke:"currentColor",strokeWidth:"2"}),(0,y.jsx)("path",{d:"M12 5.2v2M5.4 8.4l1.4 1.4M18.6 8.4l-1.4 1.4M3.6 14.6h2M18.4 14.6h2M4 19h16",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):t==="lunch"?(0,y.jsxs)(mn,{children:[(0,y.jsx)("path",{d:"M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),(0,y.jsx)("path",{d:"M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):t==="dinner"?(0,y.jsx)(mn,{children:(0,y.jsx)("path",{d:"M19 14.6A7.4 7.4 0 0 1 9.4 5a7.4 7.4 0 1 0 9.6 9.6z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"})}):(0,y.jsx)(mn,{children:(0,y.jsx)("path",{d:"M13 3.6L6.4 13h4.8l-.8 7.4L17.6 11h-4.8l.2-7.4z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"})})}function N2(){return(0,y.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,y.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function g0({size:t=14}){return(0,y.jsx)(mn,{size:t,children:(0,y.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round"})})}function C2({size:t=14}){return(0,y.jsx)(mn,{size:t,children:(0,y.jsx)("path",{d:"M5.5 12.8l4.2 4.2L18.8 7.6",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function mk(){return(0,y.jsxs)(mn,{size:19,children:[(0,y.jsx)("circle",{cx:"12",cy:"12",r:"8.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,y.jsx)("path",{d:"M12 7.6V12l3 1.9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})]})}function gk(){return(0,y.jsxs)(mn,{size:19,children:[(0,y.jsx)("path",{d:"M5 8h9M18 8h1M5 16h1M10 16h9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),(0,y.jsx)("circle",{cx:"16",cy:"8",r:"2.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,y.jsx)("circle",{cx:"8",cy:"16",r:"2.2",stroke:"currentColor",strokeWidth:"1.9"})]})}function hk(){return(0,y.jsx)(mn,{size:16,children:(0,y.jsx)("path",{d:"M14.2 5.2l4.6 4.6M5 19l1.7-6.4L16.6 3.7a2.2 2.2 0 0 1 3.1 0l.6.6a2.2 2.2 0 0 1 0 3.1L10.4 17.3 5 19z",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"})})}function p2(t){let l=2*Math.PI*60,i=t.target>0?t.value/t.target:0,[o,r]=(0,nt.useState)(!1);(0,nt.useEffect)(()=>{let u=window.setTimeout(()=>r(!0),60);return()=>window.clearTimeout(u)},[]);let s=i>1&&t.label==="Calories",c=l*Math.min(1,Math.max(0,o?i:0)),g=fk(t.value),h=i>=1&&t.label==="Protein";return(0,y.jsxs)("div",{className:"fd-ring-col",children:[(0,y.jsxs)("div",{className:"fd-ring"+(h?" hit":""),role:"img","aria-label":t.label+" "+Rt(t.value)+" of "+Rt(t.target)+" "+t.unit,children:[(0,y.jsxs)("svg",{width:132,height:132,viewBox:"0 0 132 132","aria-hidden":"true",children:[(0,y.jsx)("circle",{cx:132/2,cy:132/2,r:60,fill:"none",stroke:"rgba(255,255,255,.08)",strokeWidth:12}),(0,y.jsx)("circle",{cx:132/2,cy:132/2,r:60,fill:"none",stroke:s?"#FF7A73":t.color,strokeWidth:12,strokeLinecap:"round",strokeDasharray:c+" "+(l-c),style:{transition:"stroke-dasharray 900ms cubic-bezier(.22,.9,.28,1)"},transform:"rotate(-90 "+132/2+" "+132/2+")"})]}),(0,y.jsxs)("div",{className:"fd-ring-mid",children:[(0,y.jsx)("b",{style:{color:s?"#FF7A73":t.color},children:Rt(g)}),(0,y.jsxs)("span",{children:["of ",Rt(t.target)]})]})]}),(0,y.jsxs)("p",{className:"fd-ring-label",children:[t.label," ",(0,y.jsx)("em",{children:t.unit})]})]})}function m2(t){let e=t.target>0?Math.min(100,t.value/t.target*100):0;return(0,y.jsxs)("div",{className:"fd-mini",children:[(0,y.jsxs)("div",{className:"fd-mini-top",children:[(0,y.jsx)("span",{children:t.label}),(0,y.jsxs)("b",{children:[Rt(t.value)," ",(0,y.jsxs)("i",{children:["/ ",Rt(t.target)," g"]})]})]}),(0,y.jsx)("div",{className:"fd-mini-bar",children:(0,y.jsx)("span",{style:{width:e+"%",background:t.color}})})]})}function bk(t){let e=pr.find(u=>u.id===t.slot).label,[a,n]=(0,nt.useState)({}),[l,i]=(0,nt.useState)(null),[o,r]=(0,nt.useState)(!1),s=t.presets.filter(u=>u.slots.includes(t.slot)),c=t.presets.filter(u=>!u.slots.includes(t.slot)),g=Dc(t.entries);(0,nt.useEffect)(()=>{if(!l)return;let u=window.setTimeout(()=>i(null),1100);return()=>window.clearTimeout(u)},[l]);let h=u=>{let b=a[u.id]||1;return(0,y.jsxs)("div",{className:"fd-preset"+(l===u.id?" flash":""),children:[(0,y.jsxs)("div",{className:"fd-preset-main",children:[(0,y.jsxs)("div",{className:"fd-preset-name",children:[(0,y.jsx)("b",{children:u.name}),u.est?(0,y.jsx)("span",{className:"fd-est",children:"estimate \xB7 edit"}):null]}),(0,y.jsx)("p",{children:f2(u)})]}),(0,y.jsxs)("div",{className:"fd-preset-act",children:[(0,y.jsxs)("div",{className:"fd-step",role:"group","aria-label":"Servings of "+u.name,children:[(0,y.jsx)("button",{"aria-label":"Fewer servings of "+u.name,disabled:b<=1,onClick:()=>n(S=>({...S,[u.id]:Math.max(1,b-1)})),children:"\u2212"}),(0,y.jsx)("span",{"aria-live":"polite",children:b}),(0,y.jsx)("button",{"aria-label":"More servings of "+u.name,disabled:b>=20,onClick:()=>n(S=>({...S,[u.id]:Math.min(20,b+1)})),children:"+"})]}),(0,y.jsx)("button",{className:"fd-log","aria-label":"Log "+(b>1?b+" \xD7 ":"")+u.name,onClick:()=>{t.onLog(u,t.slot,b),i(u.id),n(S=>({...S,[u.id]:1}))},children:l===u.id?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(C2,{})," Logged"]}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g0,{})," Log",b>1?" "+Rt(u.cal*b):""]})}),(0,y.jsx)("button",{className:"fd-edit","aria-label":"Edit "+u.name,onClick:()=>t.onEdit(u),children:(0,y.jsx)(hk,{})})]})]},u.id)};return(0,y.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":e,children:[(0,y.jsx)("div",{className:"handle"}),(0,y.jsxs)("div",{className:"sheet-head",children:[(0,y.jsxs)("div",{children:[(0,y.jsx)("h2",{className:"sheet-title",children:e}),(0,y.jsx)("p",{className:"fd-sub",children:t.entries.length?Rt(g.cal)+" cal \xB7 "+Rt(g.p)+" g protein":"Nothing logged yet"})]}),(0,y.jsx)("button",{className:"sheet-close",onClick:t.onClose,children:"Done"})]}),(0,y.jsxs)("div",{className:"fd-body",children:[(0,y.jsxs)("div",{className:"fd-strip","aria-label":"Day so far",children:[(0,y.jsxs)("span",{children:[(0,y.jsx)("b",{children:Rt(t.dayTotal.cal)})," / ",Rt(t.targets.cal)," cal"]}),(0,y.jsxs)("span",{children:[(0,y.jsx)("b",{children:Rt(t.dayTotal.p)})," / ",Rt(t.targets.p)," g protein"]})]}),t.entries.length?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{className:"fd-label",children:"Logged"}),(0,y.jsx)("div",{className:"fd-logged",children:t.entries.map(u=>(0,y.jsxs)("div",{className:"fd-item",children:[(0,y.jsxs)("div",{className:"fd-item-main",children:[(0,y.jsxs)("b",{children:[u.name,u.qty!==1?(0,y.jsxs)("em",{children:[" \xD7 ",u.qty]}):null]}),(0,y.jsxs)("p",{children:[f2(u,u.qty),u.est?" \xB7 est.":""]})]}),(0,y.jsx)("button",{className:"fd-x","aria-label":"Remove "+u.name,onClick:()=>t.onRemove(u.id),children:"\xD7"})]},u.id))})]}):null,(0,y.jsx)("p",{className:"fd-label",children:"Quick add"}),s.length?s.map(h):(0,y.jsxs)("div",{className:"fd-empty",children:[(0,y.jsxs)("p",{children:["No ",e.toLowerCase()," meals saved yet."]}),(0,y.jsx)("span",{children:"Save one and it's a single tap from now on."}),(0,y.jsxs)("button",{className:"fd-soft",onClick:t.onCreate,children:[(0,y.jsx)(g0,{})," Create a ",e.toLowerCase()," meal"]})]}),c.length?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("button",{className:"fd-link",onClick:()=>r(u=>!u),"aria-expanded":o,children:o?"Hide other meals":"Other meals ("+c.length+")"}),o?c.map(h):null]}):null,(0,y.jsxs)("div",{className:"fd-foot",children:[(0,y.jsxs)("button",{onClick:t.onCreate,children:[(0,y.jsx)(g0,{})," Create meal"]}),(0,y.jsx)("button",{onClick:t.onCustom,children:"Log custom food"})]}),t.slot!=="snack"&&t.entries.length===0?(0,y.jsx)("button",{className:"ghost-btn",onClick:t.onToggleEaten,children:t.eaten?"Unmark as eaten":"Ate this, skip logging"}):null]})]})}function yk(t){let e=t.initial,[a,n]=(0,nt.useState)(e?e.name:""),[l,i]=(0,nt.useState)(e?e.slots:[t.defaultSlot]),[o,r]=(0,nt.useState)(e?String(e.cal):""),[s,c]=(0,nt.useState)(e?String(e.p):""),[g,h]=(0,nt.useState)(e?String(e.c):""),[u,b]=(0,nt.useState)(e?String(e.f):""),[S,C]=(0,nt.useState)(e?!!e.est:!1),[E,p]=(0,nt.useState)(!1),f=Math.round(_t(s)*4+_t(g)*4+_t(u)*9),m=o.trim()!==""?_t(o):f,v=a.trim()!==""&&l.length>0&&(m>0||_t(s)>0),T=A=>i(k=>k.includes(A)?k.filter(z=>z!==A):k.concat([A]));return(0,y.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":e?"Edit meal":"Create meal",children:[(0,y.jsx)("div",{className:"handle"}),(0,y.jsxs)("div",{className:"sheet-head",children:[(0,y.jsx)("h2",{className:"sheet-title",children:e?"Edit meal":"Create meal"}),(0,y.jsx)("button",{className:"sheet-close",onClick:t.onBack,children:"Cancel"})]}),(0,y.jsxs)("div",{className:"fd-body",children:[e&&e.est?(0,y.jsx)("p",{className:"fd-note",children:"These numbers are a placeholder estimate. Put in the real ones when you have them."}):null,(0,y.jsx)("label",{className:"fd-label",htmlFor:"fd-name",children:"Name"}),(0,y.jsx)("input",{id:"fd-name",className:"field",placeholder:"Chicken burrito bowl",value:a,onChange:A=>n(A.target.value)}),(0,y.jsx)("p",{className:"fd-label",children:"Shows up under"}),(0,y.jsx)("div",{className:"fd-chips",role:"group","aria-label":"Meal slots",children:pr.map(A=>(0,y.jsx)("button",{className:l.includes(A.id)?"on":"","aria-pressed":l.includes(A.id),onClick:()=>T(A.id),children:A.label},A.id))}),(0,y.jsx)("p",{className:"fd-label",children:"Per serving"}),(0,y.jsxs)("div",{className:"fd-grid",children:[(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Calories"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Calories",placeholder:f>0?"~"+f:"0",value:o,onChange:A=>r(A.target.value.replace(/[^0-9.]/g,"").slice(0,6))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Protein g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Protein grams",placeholder:"0",value:s,onChange:A=>c(A.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Carbs g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Carbs grams",placeholder:"0",value:g,onChange:A=>h(A.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Fat g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Fat grams",placeholder:"0",value:u,onChange:A=>b(A.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]})]}),(0,y.jsxs)("button",{className:"fd-toggle",role:"switch","aria-checked":S,onClick:()=>C(A=>!A),children:[(0,y.jsxs)("span",{children:["Numbers are an estimate",(0,y.jsx)("i",{children:'Keeps an "estimate" tag on it until you edit'})]}),(0,y.jsx)("span",{className:"fd-sw"+(S?" on":""),"aria-hidden":"true"})]}),(0,y.jsx)("button",{className:"fd-go",disabled:!v,onClick:()=>t.onSave({id:e?e.id:"p"+zc(),name:a.trim(),slots:l,cal:Math.round(m),p:_t(s),c:_t(g),f:_t(u),est:S}),children:e?"Save changes":"Save meal"}),e?(0,y.jsx)("button",{className:"ghost-btn",onClick:()=>{E?t.onDelete(e.id):p(!0)},children:E?"Tap again to delete this meal":"Delete meal"}):null]})]})}function xk(t){let[e,a]=(0,nt.useState)(""),[n,l]=(0,nt.useState)(t.defaultSlot),[i,o]=(0,nt.useState)(""),[r,s]=(0,nt.useState)(""),[c,g]=(0,nt.useState)(""),[h,u]=(0,nt.useState)(""),[b,S]=(0,nt.useState)(!1),C=Math.round(_t(r)*4+_t(c)*4+_t(h)*9),E=i.trim()!==""?_t(i):C,p=E>0||_t(r)>0;return(0,y.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Log custom food",children:[(0,y.jsx)("div",{className:"handle"}),(0,y.jsxs)("div",{className:"sheet-head",children:[(0,y.jsx)("h2",{className:"sheet-title",children:"Custom food"}),(0,y.jsx)("button",{className:"sheet-close",onClick:t.onBack,children:"Cancel"})]}),(0,y.jsxs)("div",{className:"fd-body",children:[(0,y.jsxs)("label",{className:"fd-label",htmlFor:"fd-cname",children:["What was it? ",(0,y.jsx)("i",{children:"(optional)"})]}),(0,y.jsx)("input",{id:"fd-cname",className:"field",placeholder:"Chipotle bowl",value:e,onChange:f=>a(f.target.value)}),(0,y.jsx)("p",{className:"fd-label",children:"Meal"}),(0,y.jsx)("div",{className:"fd-chips",role:"group","aria-label":"Meal",children:pr.map(f=>(0,y.jsx)("button",{className:n===f.id?"on":"","aria-pressed":n===f.id,onClick:()=>l(f.id),children:f.label},f.id))}),(0,y.jsx)("p",{className:"fd-label",children:"Macros"}),(0,y.jsxs)("div",{className:"fd-grid",children:[(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Calories"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Calories",placeholder:C>0?"~"+C:"0",value:i,onChange:f=>o(f.target.value.replace(/[^0-9.]/g,"").slice(0,6))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Protein g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Protein grams",placeholder:"0",value:r,onChange:f=>s(f.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Carbs g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Carbs grams",placeholder:"0",value:c,onChange:f=>g(f.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Fat g"}),(0,y.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Fat grams",placeholder:"0",value:h,onChange:f=>u(f.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]})]}),(0,y.jsxs)("button",{className:"fd-toggle",role:"switch","aria-checked":b,onClick:()=>S(f=>!f),children:[(0,y.jsxs)("span",{children:["Also save as a meal",(0,y.jsx)("i",{children:"One tap next time"})]}),(0,y.jsx)("span",{className:"fd-sw"+(b?" on":""),"aria-hidden":"true"})]}),(0,y.jsxs)("button",{className:"fd-go",disabled:!p,onClick:()=>t.onAdd({slot:n,name:e.trim()||"Custom food",qty:1,cal:Math.round(E),p:_t(r),c:_t(c),f:_t(h),custom:!0},b),children:["Add to ",pr.find(f=>f.id===n).label.toLowerCase()]})]})]})}function vk(t){let[e,a]=(0,nt.useState)(String(t.targets.cal)),[n,l]=(0,nt.useState)(String(t.targets.p)),[i,o]=(0,nt.useState)(String(t.targets.c)),[r,s]=(0,nt.useState)(String(t.targets.f)),c=_t(e)>0&&_t(n)>0&&_t(i)>0&&_t(r)>0;return(0,y.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Daily targets",children:[(0,y.jsx)("div",{className:"handle"}),(0,y.jsxs)("div",{className:"sheet-head",children:[(0,y.jsx)("h2",{className:"sheet-title",children:"Daily targets"}),(0,y.jsx)("button",{className:"sheet-close",onClick:t.onBack,children:"Cancel"})]}),(0,y.jsxs)("div",{className:"fd-body",children:[(0,y.jsx)("p",{className:"fd-note",style:{marginTop:0},children:"Calories and protein are the goals. Carbs and fat are just soft guides."}),(0,y.jsxs)("div",{className:"fd-grid",children:[(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Calories"}),(0,y.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Calories target",value:e,onChange:g=>a(g.target.value.replace(/[^0-9]/g,"").slice(0,5))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Protein g"}),(0,y.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Protein target",value:n,onChange:g=>l(g.target.value.replace(/[^0-9]/g,"").slice(0,4))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Carbs g (guide)"}),(0,y.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Carbs target",value:i,onChange:g=>o(g.target.value.replace(/[^0-9]/g,"").slice(0,4))})]}),(0,y.jsxs)("label",{children:[(0,y.jsx)("span",{children:"Fat g (guide)"}),(0,y.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Fat target",value:r,onChange:g=>s(g.target.value.replace(/[^0-9]/g,"").slice(0,4))})]})]}),(0,y.jsx)("button",{className:"fd-go",disabled:!c,onClick:()=>t.onSave({cal:_t(e),p:_t(n),c:_t(i),f:_t(r)}),children:"Save targets"}),(0,y.jsx)("button",{className:"ghost-btn",onClick:()=>{a(String(Ua.cal)),l(String(Ua.p)),o(String(Ua.c)),s(String(Ua.f))},children:"Reset to defaults"})]})]})}function wk(t){let e=Object.keys(t.log).filter(a=>t.log[a].length).sort().reverse();return(0,y.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Food history",children:[(0,y.jsx)("div",{className:"handle"}),(0,y.jsxs)("div",{className:"sheet-head",children:[(0,y.jsx)("h2",{className:"sheet-title",children:"Food history"}),(0,y.jsx)("button",{className:"sheet-close",onClick:t.onBack,children:"Done"})]}),(0,y.jsx)("div",{className:"fd-body",children:e.length===0?(0,y.jsx)("div",{className:"empty",children:"Nothing logged yet. Each day you log shows up here with its totals."}):(0,y.jsx)("div",{className:"rows",style:{overflow:"visible"},children:e.map(a=>{let n=Dc(t.log[a]),l=n.p>=t.targets.p;return(0,y.jsxs)("button",{className:"row",onClick:()=>t.onPick(a),children:[(0,y.jsxs)("span",{className:"row-label",children:[a===t.todayKey?"Today":b0(a),(0,y.jsxs)("span",{className:"row-note",children:[Rt(n.cal)," cal \xB7 ",Rt(n.p)," g protein \xB7 ",t.log[a].length," ",t.log[a].length===1?"item":"items"]})]}),l?(0,y.jsx)("span",{className:"fd-hit",children:"Protein goal"}):null,(0,y.jsx)(N2,{})]},a)})})})]})}function T2(t){let[e,a]=(0,nt.useState)(t.date),[n,l]=(0,nt.useState)(null),[i,o]=(0,nt.useState)("");(0,nt.useEffect)(()=>{if(!i)return;let p=window.setTimeout(()=>o(""),1600);return()=>window.clearTimeout(p)},[i]);let r=t.log[e]||[],s=(0,nt.useMemo)(()=>Dc(r),[r]),c=t.days[e]&&t.days[e].cook||{breakfast:!1,lunch:!1,dinner:!1},g=c.breakfast&&c.lunch&&c.dinner,h=t.targets,u=Math.round(h.cal-s.cal),b=Math.round(h.p-s.p),S=e!==t.todayKey,C=(p,f,m)=>{t.onLog(e,{id:"e"+zc(),slot:f,name:p.name,qty:m,presetId:p.id,est:!!p.est,cal:p.cal,p:p.p,c:p.c,f:p.f,at:Date.now()})},E=(p,f)=>{t.setPresets(m=>m.some(v=>v.id===p.id)?m.map(v=>v.id===p.id?p:v):m.concat([p])),o("Meal saved"),l(f?{k:"slot",slot:f}:null)};return(0,y.jsxs)("div",{className:"fd-screen",role:"dialog","aria-label":"Food",children:[(0,y.jsxs)("div",{className:"fd-top",children:[(0,y.jsx)("button",{className:"fd-back",onClick:t.onClose,children:"Close"}),(0,y.jsxs)("div",{className:"fd-top-mid",children:[(0,y.jsx)("h2",{children:"Food"}),(0,y.jsx)("p",{children:S?b0(e):"Today"})]}),(0,y.jsxs)("div",{className:"fd-top-r",children:[(0,y.jsx)("button",{className:"fd-icon","aria-label":"Food history",onClick:()=>l({k:"history"}),children:(0,y.jsx)(mk,{})}),(0,y.jsx)("button",{className:"fd-icon","aria-label":"Daily targets",onClick:()=>l({k:"targets"}),children:(0,y.jsx)(gk,{})})]})]}),(0,y.jsxs)("div",{className:"fd-scroll",children:[S?(0,y.jsxs)("button",{className:"fd-pastbar",onClick:()=>a(t.todayKey),children:["Viewing ",b0(e),(0,y.jsx)("span",{children:"Back to today"})]}):null,(0,y.jsxs)("div",{className:"fd-hero",children:[(0,y.jsxs)("div",{className:"fd-rings",children:[(0,y.jsx)(p2,{value:s.cal,target:h.cal,color:"#FFB020",label:"Calories",unit:"cal"}),(0,y.jsx)(p2,{value:s.p,target:h.p,color:"#FF4D5E",label:"Protein",unit:"g"})]}),(0,y.jsxs)("p",{className:"fd-status",children:[u>=0?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("b",{children:Rt(u)})," cal left"]}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("b",{className:"over",children:Rt(-u)})," cal over"]}),(0,y.jsx)("span",{children:" \xB7 "}),b>0?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("b",{children:[Rt(b)," g"]})," protein to go"]}):(0,y.jsx)("b",{className:"good",children:"Protein goal hit"})]}),(0,y.jsxs)("div",{className:"fd-minis",children:[(0,y.jsx)(m2,{label:"Carbs",value:s.c,target:h.c,color:"#8B84F0"}),(0,y.jsx)(m2,{label:"Fat",value:s.f,target:h.f,color:"#D4B15A"})]})]}),(0,y.jsx)("div",{className:"fd-slots",children:pr.map(p=>{let f=r.filter(A=>A.slot===p.id),m=Dc(f),v=p.id!=="snack"&&c[p.id],T=f.map(A=>A.qty!==1?A.name+" \xD7 "+A.qty:A.name).join(", ");return(0,y.jsxs)("button",{className:"row fd-slot"+(f.length||v?" has":""),onClick:()=>l({k:"slot",slot:p.id}),children:[(0,y.jsx)("span",{className:"fd-slot-ico",children:(0,y.jsx)(pk,{slot:p.id})}),(0,y.jsxs)("span",{className:"row-label",children:[p.label,(0,y.jsx)("span",{className:"row-note fd-clip",children:f.length?T:v?"Marked as eaten":"Tap to add"})]}),f.length?(0,y.jsxs)("span",{className:"fd-slot-num",children:[(0,y.jsx)("b",{children:Rt(m.cal)})," cal",(0,y.jsxs)("i",{children:[Rt(m.p)," g P"]})]}):v?(0,y.jsx)("span",{className:"fd-eaten",children:(0,y.jsx)(C2,{size:13})}):null,(0,y.jsx)(N2,{})]},p.id)})}),(0,y.jsx)("button",{className:"ghost-btn",onClick:()=>t.onAllMeals(e,!g),children:g?"Uncheck meals":"Check off meals without logging"}),(0,y.jsx)("p",{className:"fd-fine",children:"Logging breakfast, lunch and dinner checks them off for the Food habit."}),(0,y.jsx)("div",{style:{height:30}})]}),n?(0,y.jsx)("div",{className:"backdrop",onClick:()=>l(null)}):null,n&&n.k==="slot"?(0,y.jsx)(bk,{slot:n.slot,entries:r.filter(p=>p.slot===n.slot),dayTotal:s,targets:h,presets:t.presets,eaten:n.slot!=="snack"&&c[n.slot],onLog:C,onRemove:p=>t.onRemove(e,p),onToggleEaten:()=>t.onToggleSlot(e,n.slot,!c[n.slot]),onCreate:()=>l({k:"meal",edit:null,slot:n.slot,back:n.slot}),onCustom:()=>l({k:"custom",slot:n.slot}),onEdit:p=>l({k:"meal",edit:p,slot:n.slot,back:n.slot}),onClose:()=>l(null)}):null,n&&n.k==="meal"?(0,y.jsx)(yk,{initial:n.edit,defaultSlot:n.slot,onSave:p=>E(p,n.back),onDelete:p=>{t.setPresets(f=>f.filter(m=>m.id!==p)),o("Meal deleted"),l(n.back?{k:"slot",slot:n.back}:null)},onBack:()=>l(n.back?{k:"slot",slot:n.back}:null)}):null,n&&n.k==="custom"?(0,y.jsx)(xk,{defaultSlot:n.slot,onBack:()=>l({k:"slot",slot:n.slot}),onAdd:(p,f)=>{t.onLog(e,{...p,id:"e"+zc(),at:Date.now()}),f&&t.setPresets(m=>m.concat([{id:"p"+zc(),name:p.name,slots:[p.slot],cal:p.cal,p:p.p,c:p.c,f:p.f,est:!1}])),o(f?"Logged and saved as a meal":"Logged"),l({k:"slot",slot:p.slot})}}):null,n&&n.k==="targets"?(0,y.jsx)(vk,{targets:h,onBack:()=>l(null),onSave:p=>{t.setTargets(p),o("Targets saved"),l(null)}}):null,n&&n.k==="history"?(0,y.jsx)(wk,{log:t.log,targets:h,todayKey:t.todayKey,onBack:()=>l(null),onPick:p=>{a(p),l(null)}}):null,i?(0,y.jsx)("div",{className:"fd-toast",children:i}):null]})}var nt,y,h0,g2,h2,pr,Ua,d2,Rt,E2,z2=Ue(()=>{nt=xt(ta());dn();y=xt(te()),h0="habits-v2-food",g2="habits-v2-food-presets",h2="habits-v2-food-targets",pr=[{id:"breakfast",label:"Breakfast"},{id:"lunch",label:"Lunch"},{id:"dinner",label:"Dinner"},{id:"snack",label:"Snack"}],Ua={cal:2550,p:185,c:300,f:70},d2=[{id:"seed-protein-bar",name:"Protein bar",slots:["breakfast"],cal:200,p:20,c:22,f:8,est:!0},{id:"seed-costco-chicken",name:"Costco frozen chicken",slots:["lunch"],cal:140,p:26,c:0,f:3,est:!0},{id:"seed-protein-shake",name:"Protein shake",slots:["snack"],cal:160,p:30,c:5,f:3,est:!0}];Rt=t=>Math.round(t).toLocaleString("en-US");E2=`
.fd-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: fd-in 320ms var(--ease);
}
@keyframes fd-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.fd-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.fd-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.fd-top-mid { text-align: center; }
.fd-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.fd-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.fd-top-r { display: flex; gap: 6px; min-width: 62px; justify-content: flex-end; }
.fd-icon { width: 36px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); display: flex; align-items: center; justify-content: center; }
.fd-icon:active, .fd-back:active { transform: scale(.93); }
.fd-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 0; -webkit-overflow-scrolling: touch; }
.fd-pastbar { width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding: 10px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); font-size: 14px; font-weight: 600; }
.fd-pastbar span { color: #D4B15A; }
.fd-hero {
  border-radius: 26px; padding: 18px 14px 16px;
  background: radial-gradient(120% 90% at 50% 0%, rgba(232,160,61,.10), var(--card) 62%);
  border: 1px solid var(--line);
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
}
.fd-rings { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; justify-items: center; }
.fd-ring-col { text-align: center; }
.fd-ring { position: relative; width: 132px; height: 132px; margin: 0 auto; }
.fd-ring.hit { filter: drop-shadow(0 0 12px rgba(255,200,61,.45)); }
.fd-ring-mid { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.fd-ring-mid b { font-size: 28px; font-weight: 700; letter-spacing: -.04em; font-variant-numeric: tabular-nums; line-height: 1; }
.fd-ring-mid span { margin-top: 4px; font-size: 12px; font-weight: 500; color: var(--text-2); }
.fd-ring-label { margin: 8px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-2); }
.fd-ring-label em { font-style: normal; color: var(--text-3); letter-spacing: .04em; }
.fd-status { margin: 14px 0 0; text-align: center; font-size: 14px; font-weight: 500; color: var(--text-2); }
.fd-status b { color: var(--text); font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-status b.over { color: #FF7A73; }
.fd-status b.good { color: #FFC83D; }
.fd-minis { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; padding: 0 4px; }
.fd-mini-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; font-weight: 600; color: var(--text-2); margin-bottom: 6px; }
.fd-mini-top b { color: var(--text); font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-mini-top i { font-style: normal; color: var(--text-3); font-weight: 500; }
.fd-mini-bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
.fd-mini-bar span { display: block; height: 100%; border-radius: 99px; transition: width 600ms var(--ease); }
.fd-slots { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.fd-slot-ico { width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: var(--card-2); color: var(--text-2); }
.fd-slot.has .fd-slot-ico { background: rgba(232,160,61,.18); color: #E8A03D; }
.fd-clip { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px; }
.fd-slot-num { text-align: right; font-size: 12px; font-weight: 500; color: var(--text-3); font-variant-numeric: tabular-nums; flex-shrink: 0; }
.fd-slot-num b { display: block; font-size: 15px; color: var(--text); font-weight: 700; }
.fd-slot-num i { display: block; font-style: normal; font-size: 12px; color: #FFC83D; font-weight: 600; margin-top: 1px; }
.fd-slot-num b + * { }
.fd-eaten { width: 24px; height: 24px; border-radius: 99px; background: #E8A03D; color: #0B0C0E; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.fd-fine { margin: 6px 8px 0; font-size: 12px; font-weight: 500; color: var(--text-3); text-align: center; line-height: 1.4; }
.fd-toast { position: absolute; left: 20px; right: 20px; bottom: calc(env(safe-area-inset-bottom, 0px) + 28px); max-width: 300px; margin: 0 auto; background: #F4F4F5; color: #111; border-radius: 14px; padding: 11px 16px; font-size: 14px; font-weight: 650; text-align: center; z-index: 60; animation: toast 360ms var(--spring); }

.fd-sheet .fd-body { overflow-y: auto; min-height: 0; -webkit-overflow-scrolling: touch; padding-bottom: 4px; }
.fd-sub { margin: 3px 0 0; font-size: 14px; font-weight: 500; color: var(--text-2); }
.fd-strip { display: flex; justify-content: space-between; gap: 10px; padding: 9px 12px; border-radius: 12px; background: rgba(255,255,255,.04); font-size: 12px; font-weight: 500; color: var(--text-3); }
.fd-strip b { color: var(--text); font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-label { margin: 16px 0 8px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-3); display: block; }
.fd-label i { text-transform: none; letter-spacing: 0; font-style: normal; font-weight: 500; }
.fd-note { margin: 10px 0 0; padding: 9px 12px; border-radius: 12px; background: rgba(232,160,61,.12); border: 1px solid rgba(232,160,61,.28); font-size: 13px; font-weight: 600; color: #F0B866; line-height: 1.4; }
.fd-logged { display: flex; flex-direction: column; gap: 8px; }
.fd-item { display: flex; align-items: center; gap: 8px; padding: 10px 6px 10px 14px; border-radius: 16px; background: rgba(255,200,61,.08); border: 1px solid rgba(255,200,61,.25); }
.fd-item-main { flex: 1; min-width: 0; }
.fd-item-main b { font-size: 16px; font-weight: 650; }
.fd-item-main b em { font-style: normal; color: #FFC83D; }
.fd-item-main p { margin: 2px 0 0; font-size: 12px; font-weight: 500; color: var(--text-2); font-variant-numeric: tabular-nums; }
.fd-x { width: 38px; height: 38px; border-radius: 12px; color: var(--text-2); font-size: 22px; line-height: 1; flex-shrink: 0; }
.fd-x:active { background: var(--card-2); }
.fd-preset { display: flex; flex-direction: column; gap: 10px; padding: 12px 12px 10px 14px; margin-bottom: 8px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); transition: background 240ms var(--ease), border-color 240ms var(--ease); }
.fd-preset.flash { background: rgba(255,200,61,.14); border-color: rgba(255,200,61,.5); }
.fd-preset-name { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.fd-preset-name b { font-size: 17px; font-weight: 650; letter-spacing: -.01em; }
.fd-preset-main p { margin: 3px 0 0; font-size: 12px; font-weight: 500; color: var(--text-2); font-variant-numeric: tabular-nums; }
.fd-est { padding: 2px 8px; border-radius: 99px; background: rgba(232,160,61,.16); color: #F0B866; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.fd-preset-act { display: flex; align-items: center; gap: 8px; }
.fd-step { display: flex; align-items: center; background: var(--bg-elev); border: 1px solid var(--line); border-radius: 12px; height: 40px; }
.fd-step button { width: 36px; height: 38px; font-size: 20px; font-weight: 600; color: var(--text); }
.fd-step button:disabled { color: var(--text-3); opacity: .5; }
.fd-step button:active:not(:disabled) { background: var(--card-2); border-radius: 10px; }
.fd-step span { min-width: 24px; text-align: center; font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-log { flex: 1; height: 40px; border-radius: 12px; background: #FFC83D; color: #0B0C0E; font-size: 15px; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 0 14px rgba(255,200,61,.2); }
.fd-log:active { transform: scale(.96); }
.fd-edit { width: 40px; height: 40px; border-radius: 12px; color: var(--text-3); display: flex; align-items: center; justify-content: center; }
.fd-edit:active { background: var(--card-2); }
.fd-empty { text-align: center; padding: 18px 14px; border-radius: 18px; border: 1px dashed rgba(255,255,255,.16); }
.fd-empty p { margin: 0; font-size: 16px; font-weight: 650; }
.fd-empty span { display: block; margin-top: 4px; font-size: 13px; font-weight: 500; color: var(--text-3); }
.fd-soft { margin-top: 12px; height: 40px; padding: 0 16px; border-radius: 12px; background: var(--card-2); font-size: 14px; font-weight: 650; display: inline-flex; align-items: center; gap: 6px; }
.fd-link { width: 100%; height: 40px; font-size: 13px; font-weight: 650; color: var(--text-2); }
.fd-foot { display: flex; justify-content: center; gap: 8px; margin-top: 8px; padding-top: 12px; border-top: 1px solid var(--line); }
.fd-foot button { height: 38px; padding: 0 14px; border-radius: 12px; font-size: 14px; font-weight: 600; color: var(--text-2); display: inline-flex; align-items: center; gap: 6px; }
.fd-foot button:active { background: var(--card-2); }
.fd-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.fd-chips button { height: 38px; padding: 0 14px; border-radius: 99px; background: var(--card-2); border: 1px solid transparent; font-size: 14px; font-weight: 650; color: var(--text-2); }
.fd-chips button.on { background: rgba(232,160,61,.18); border-color: rgba(232,160,61,.5); color: #F0B866; }
.fd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.fd-grid label span { display: block; margin-bottom: 5px; font-size: 12px; font-weight: 600; color: var(--text-2); }
.fd-grid .field { height: 46px; text-align: left; }
.fd-toggle { width: 100%; margin-top: 14px; padding: 10px 14px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; font-size: 15px; font-weight: 600; }
.fd-toggle i { display: block; margin-top: 2px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.fd-sw { width: 46px; height: 28px; border-radius: 99px; background: rgba(255,255,255,.14); position: relative; flex-shrink: 0; transition: background 200ms var(--ease); }
.fd-sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: transform 240ms var(--spring); }
.fd-sw.on { background: #FFC83D; }
.fd-sw.on::after { transform: translateX(18px); }
.fd-go { width: 100%; height: 52px; margin-top: 16px; border-radius: 16px; background: #FFC83D; color: #0B0C0E; font-size: 17px; font-weight: 800; box-shadow: 0 0 18px rgba(255,200,61,.25); flex-shrink: 0; }
.fd-go:active { transform: scale(.97); }
.fd-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.fd-hit { padding: 3px 9px; border-radius: 99px; background: rgba(255,200,61,.16); color: #FFC83D; font-size: 11px; font-weight: 700; letter-spacing: .04em; white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .fd-screen, .fd-toast { animation: none !important; }
  .fd-mini-bar span, .fd-sw, .fd-sw::after, .fd-preset { transition: none !important; }
}
`});function y0(t){return t<10?"0"+t:String(t)}function mr(t){return{...t}}function A2(t){return{weekday:t.weekday.map(mr),weekend:t.weekend.map(mr)}}function x0(t){return typeof t=="string"&&/^\d{2}:\d{2}$/.test(t)}function kk(t){return t==="morning"||t==="evening"||t==="night"}function Sk(t){return t==="gym"||t==="breakfast"||t==="lunch"||t==="dinner"||t==="steps"||t==="food"}function M2(t,e){if(!t||typeof t.label!="string"||!t.label.trim())return null;let a=x0(t.time)?t.time:null,n={id:String(t.id||"b"+e),time:a,label:String(t.label).trim()};return t.approx&&a&&(n.approx=!0),typeof t.note=="string"&&t.note.trim()&&(n.note=t.note.trim()),Sk(t.habit)&&(n.habit=t.habit),kk(t.period)&&(n.period=t.period),x0(t.anchor)&&(n.anchor=t.anchor),n}function O2(t){return t.id==="wd-cart"&&t.time==="18:00"&&t.label==="Cart unlocks"?{...t,time:"18:30"}:t.id==="we-cart"&&t.note==="Decided the night before \xB7 6 PM if no plans"?{...t,note:"Decided the night before \xB7 6:30 PM if no plans"}:t}function S0(){try{let t=localStorage.getItem(L2);if(!t)return A2(D2);let e=JSON.parse(t),a=Array.isArray(e&&e.weekday)?e.weekday.map(M2).filter(Boolean):[],n=Array.isArray(e&&e.weekend)?e.weekend.map(M2).filter(Boolean):[];return{weekday:a.length?a.map(O2):w0.map(mr),weekend:n.length?n.map(O2):k0.map(mr)}}catch{return A2(D2)}}function Nk(t){try{localStorage.setItem(L2,JSON.stringify({v:1,weekday:t.weekday,weekend:t.weekend}))}catch{}}function B2(t){let[e,a]=t.split(":").map(Number);return e*60+a}function Rl(t){return t.time?B2(t.time):t.anchor?B2(t.anchor):t.period==="morning"?480:t.period==="evening"?1170:t.period==="night"?1260:1439}function _2(t){return t.map((e,a)=>({b:e,i:a})).sort((e,a)=>Rl(e.b)-Rl(a.b)||e.i-a.i).map(e=>e.b)}function F2(t,e){let[a,n]=t.split(":").map(Number),l=a>=12?"PM":"AM",o=(a%12||12)+":"+y0(n)+" "+l;return(e?"~":"")+o}function R2(t){return F2(y0(t.getHours())+":"+y0(t.getMinutes()))}function Ck(t){return t.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"})}function Tk(t){let e=t.getDay();return e===0||e===6}function Ek(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function zk(){let[t,e]=(0,Gt.useState)(()=>new Date);return(0,Gt.useEffect)(()=>{let a=()=>e(new Date),n=window.setInterval(a,15e3),l=()=>{document.visibilityState==="visible"&&a()};return document.addEventListener("visibilitychange",l),()=>{window.clearInterval(n),document.removeEventListener("visibilitychange",l)}},[]),t}function Dk(t,e){return!t||!e?!1:e==="gym"?!!t.gym:e==="steps"?!!t.steps:e==="breakfast"||e==="lunch"||e==="dinner"?!!(t.cook&&t.cook[e]):e==="food"?!!(t.cook&&(t.cook.breakfast||t.cook.lunch||t.cook.dinner)):!1}function N0({children:t,size:e=22}){return(0,_.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t})}function Ak(){return(0,_.jsx)(N0,{children:(0,_.jsx)("path",{d:"M12 5v14M5 12h14"})})}function Mk({size:t=13}){return(0,_.jsx)(N0,{size:t,children:(0,_.jsx)("path",{d:"M5 12.5l4.2 4.2L19 7.2"})})}function v0(){return(0,_.jsx)(N0,{size:16,children:(0,_.jsx)("path",{d:"M9 6l6 6-6 6"})})}function Ok(t){let e=!t.initial,a=t.initial,[n,l]=(0,Gt.useState)(a?a.label:""),[i,o]=(0,Gt.useState)(a&&a.note?a.note:""),[r,s]=(0,Gt.useState)(a?!!a.time:!0),[c,g]=(0,Gt.useState)(a&&a.time?a.time:"12:00"),[h,u]=(0,Gt.useState)(!!(a&&a.approx)),[b,S]=(0,Gt.useState)(a&&a.period?a.period:""),[C,E]=(0,Gt.useState)(!1),p=a&&a.habit,f=n.trim().length>0&&(!r||x0(c)),m=()=>{if(!f)return;let v={id:a?a.id:"b-"+Ek(),time:r?c:null,label:n.trim()};r&&h&&(v.approx=!0),i.trim()&&(v.note=i.trim()),p&&(v.habit=p),!r&&b&&(v.period=b),r||(v.anchor=a&&a.anchor?a.anchor:void 0),!r&&!v.anchor&&(b==="morning"?v.anchor="08:00":b==="evening"?v.anchor="19:30":b==="night"&&(v.anchor="21:00")),t.onSave(v)};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("div",{className:"backdrop nested",onClick:t.onClose}),(0,_.jsxs)("div",{className:"sheet cal-sheet",role:"dialog","aria-label":e?"Add block":"Edit block",children:[(0,_.jsx)("div",{className:"handle"}),(0,_.jsxs)("div",{className:"sheet-head",children:[(0,_.jsx)("h2",{className:"sheet-title",children:e?"Add block":"Edit block"}),(0,_.jsx)("button",{className:"sheet-close",onClick:t.onClose,children:"Cancel"})]}),(0,_.jsxs)("div",{className:"cal-form",children:[(0,_.jsxs)("label",{className:"cal-field",children:[(0,_.jsx)("span",{children:"Label"}),(0,_.jsx)("input",{className:"field","aria-label":"Label",value:n,onChange:v=>l(v.target.value.slice(0,80)),placeholder:"What\u2019s happening"})]}),(0,_.jsxs)("label",{className:"cal-field",children:[(0,_.jsx)("span",{children:"Note"}),(0,_.jsx)("input",{className:"field","aria-label":"Note",value:i,onChange:v=>o(v.target.value.slice(0,140)),placeholder:"Optional"})]}),(0,_.jsxs)("button",{className:"cal-switch",role:"switch","aria-checked":r,onClick:()=>s(v=>!v),children:[(0,_.jsxs)("span",{children:[(0,_.jsx)("b",{children:"Specific time"}),(0,_.jsx)("em",{children:"Turn off for Morning, Evening, or anytime"})]}),(0,_.jsx)("i",{className:"cal-sw"+(r?" on":"")})]}),r?(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("label",{className:"cal-field",children:[(0,_.jsx)("span",{children:"Time"}),(0,_.jsx)("input",{className:"field cal-time-in",type:"time","aria-label":"Time",value:c,onChange:v=>g(v.target.value)})]}),(0,_.jsxs)("button",{className:"cal-switch",role:"switch","aria-checked":h,onClick:()=>u(v=>!v),children:[(0,_.jsxs)("span",{children:[(0,_.jsx)("b",{children:"Approximate"}),(0,_.jsx)("em",{children:"Shows a ~ before the time, like ~4:15 PM"})]}),(0,_.jsx)("i",{className:"cal-sw"+(h?" on":"")})]})]}):(0,_.jsxs)("div",{className:"cal-field",children:[(0,_.jsx)("span",{children:"Period"}),(0,_.jsx)("div",{className:"cal-chips",role:"group","aria-label":"Period",children:H2.map(v=>(0,_.jsx)("button",{type:"button","aria-pressed":b===v.id,onClick:()=>S(T=>T===v.id?"":v.id),children:v.label},v.id))})]}),p==="gym"&&t.onOpenGym?(0,_.jsxs)("button",{className:"cal-linkbtn",onClick:t.onOpenGym,children:["Open gym logger",t.planLabel?" \xB7 "+t.planLabel:"",(0,_.jsx)(v0,{})]}):null,(p==="breakfast"||p==="lunch"||p==="dinner"||p==="food")&&t.onOpenFood?(0,_.jsxs)("button",{className:"cal-linkbtn",onClick:t.onOpenFood,children:["Open Food",(0,_.jsx)(v0,{})]}):null,(0,_.jsx)("button",{className:"cal-go",disabled:!f,onClick:m,children:e?"Add to "+(t.kind==="weekday"?"weekday":"weekend"):"Save changes"}),!e&&t.onDelete?(0,_.jsx)("button",{className:"cal-del"+(C?" sure":""),onClick:()=>{C?t.onDelete(a.id):E(!0)},children:C?"Tap again to delete":"Remove block"}):null]})]})]})}function U2(t){let e=zk(),a=Tk(e),[n,l]=(0,Gt.useState)(a?"weekend":"weekday"),[i,o]=(0,Gt.useState)(()=>S0()),[r,s]=(0,Gt.useState)(null),[c,g]=(0,Gt.useState)(!1),[h,u]=(0,Gt.useState)("");(0,Gt.useEffect)(()=>{Nk(i)},[i]),(0,Gt.useEffect)(()=>{if(!h)return;let M=window.setTimeout(()=>u(""),1600);return()=>window.clearTimeout(M)},[h]);let b=n==="weekend"===a,S=(0,Gt.useMemo)(()=>_2(i[n]),[i,n]),C=e.getHours()*60+e.getMinutes(),E=Xi(e.getDay()),p=E?E.short+" "+E.title:null,f=b?t.days[t.todayKey]:void 0,m=(0,Gt.useMemo)(()=>{if(!b||!S.length)return null;let M=null;for(let Q of S)if(Rl(Q)<=C)M=Q.id;else break;return M},[S,C,b]),v=b&&S.length>0&&C>=Rl(S[S.length-1]),T=b&&S.length>0&&C<Rl(S[0]),A=M=>{o(Q=>{let ct=Q[n].slice(),q=ct.findIndex(W=>W.id===M.id);return q>=0?ct[q]=M:ct.push(M),{...Q,[n]:_2(ct)}}),s(null),u(i[n].some(Q=>Q.id===M.id)?"Saved":"Added")},k=M=>{o(Q=>({...Q,[n]:Q[n].filter(ct=>ct.id!==M)})),s(null),u("Removed")},z=()=>{if(!c){g(!0);return}o(M=>({...M,[n]:(n==="weekday"?w0:k0).map(mr)})),g(!1),u("Reset to default")},O=M=>M.habit==="gym"?b&&E?{title:"Gym \xB7 "+E.title,note:E.short+" \xB7 "+E.focus}:b?{title:M.label,note:M.note}:{title:"Gym",note:"Mon Push \xB7 Tue Legs A \xB7 Wed Pull \xB7 Thu Legs B \xB7 Fri Upper"}:{title:M.label,note:M.note},F=M=>M.time?F2(M.time,M.approx):M.period?H2.find(Q=>Q.id===M.period).label:"",G=(M,Q,ct)=>{let q=O(M);return[F(M),q.title,q.note,Q?"done":"",ct?"current":""].filter(Boolean).join(", ")},Z=M=>(0,_.jsxs)("li",{className:"cal-now cal-now-"+M,"aria-label":"Now, "+R2(e),children:[(0,_.jsx)("div",{className:"cal-time cal-now-t",children:R2(e)}),(0,_.jsx)("div",{className:"cal-track",children:(0,_.jsx)("span",{className:"cal-now-dot"})}),(0,_.jsx)("div",{className:"cal-now-line",children:(0,_.jsx)("span",{children:"Now"})})]},"now-"+M);return(0,_.jsxs)("div",{className:"cal-screen",role:"dialog","aria-label":"Calendar",children:[(0,_.jsxs)("div",{className:"cal-top",children:[(0,_.jsx)("button",{className:"cal-back",onClick:t.onClose,children:"Close"}),(0,_.jsxs)("div",{className:"cal-top-mid",children:[(0,_.jsx)("h2",{children:"Calendar"}),(0,_.jsx)("p",{children:Ck(e)})]}),(0,_.jsx)("div",{className:"cal-top-r",children:(0,_.jsxs)("button",{className:"cal-addpill","aria-label":"Add block",onClick:()=>s({block:null}),children:[(0,_.jsx)(Ak,{}),"Add"]})})]}),(0,_.jsxs)("div",{className:"cal-bar",children:[(0,_.jsx)("div",{className:"cal-seg",role:"tablist","aria-label":"Template",children:["weekday","weekend"].map(M=>(0,_.jsxs)("button",{role:"tab","aria-selected":n===M,className:n===M?"on":"","data-nosfx":"",onClick:()=>{n!==M&&j("thwack"),l(M),g(!1)},children:[M==="weekday"?"Weekday":"Weekend",M==="weekend"===a?(0,_.jsx)("i",{className:"cal-today-dot","aria-label":"today"}):null]},M))}),t.yartStreak!==void 0&&t.onOpenYart?(0,_.jsxs)("button",{className:"cal-yart",onClick:t.onOpenYart,"aria-label":"Lock the Yart, "+t.yartStreak+" day streak"+(t.yartBest?", best "+t.yartBest:""),children:[(0,_.jsxs)("svg",{viewBox:"0 0 24 26",width:"14",height:"15","aria-hidden":"true",children:[(0,_.jsx)("path",{d:"M7 12V8.2a5 5 0 0 1 10 0V12",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round"}),(0,_.jsx)("rect",{x:"3.5",y:"11.5",width:"17",height:"13",rx:"3",fill:"currentColor"})]}),(0,_.jsx)("b",{children:t.yartStreak})]}):null]}),(0,_.jsxs)("div",{className:"cal-scroll",children:[b?null:(0,_.jsx)("p",{className:"cal-hint",children:n==="weekday"?"Weekday template":"Weekend template"}),S.length===0?(0,_.jsx)("div",{className:"empty",children:"Nothing on this template yet. Add a block to start the day."}):(0,_.jsxs)("ol",{className:"cal-tl",children:[T?Z("top"):null,S.map((M,Q)=>{let ct=S[Q+1],q=b&&m===M.id&&!v&&(!ct||Rl(ct)>C),W=m===M.id,rt=b&&Rl(M)<=C&&!W,It=Dk(f,M.habit),Mt=O(M),Ee=M.habit==="gym"||M.habit==="breakfast"||M.habit==="lunch"||M.habit==="dinner"||M.habit==="food",Va=[(0,_.jsxs)("li",{className:"cal-row"+(W?" cur":"")+(rt?" past":"")+(It?" done":""),children:[(0,_.jsx)("div",{className:"cal-time",children:F(M)}),(0,_.jsx)("div",{className:"cal-track",children:(0,_.jsx)("span",{className:"cal-dot"})}),(0,_.jsxs)("div",{className:"cal-card",role:"button",tabIndex:0,"aria-label":G(M,It,W),onClick:()=>s({block:M}),onKeyDown:ze=>{(ze.key==="Enter"||ze.key===" ")&&(ze.preventDefault(),s({block:M}))},children:[(0,_.jsxs)("span",{className:"cal-card-h",children:[(0,_.jsx)("span",{className:"cal-title",children:Mt.title}),It?(0,_.jsx)("span",{className:"cal-check","aria-hidden":"true",children:(0,_.jsx)(Mk,{})}):null]}),Mt.note?(0,_.jsx)("span",{className:"cal-note",children:Mt.note}):null,W?(0,_.jsx)("span",{className:"cal-nowpill",children:"Now"}):null,Ee?(0,_.jsxs)("button",{className:"cal-jump","aria-label":M.habit==="gym"?"Open gym logger":"Open Food",onClick:ze=>{ze.stopPropagation(),M.habit==="gym"?t.onOpenGym():t.onOpenFood()},children:[M.habit==="gym"?"Gym":"Food",(0,_.jsx)(v0,{})]}):null]})]},M.id)];return q&&Va.push(Z("mid")),Va}),v?Z("bottom"):null]}),(0,_.jsx)("button",{className:"cal-reset"+(c?" sure":""),onClick:z,children:c?"Tap again to reset this template":"Reset "+(n==="weekday"?"weekday":"weekend")+" to default"})]}),r?(0,_.jsx)(Ok,{kind:n,initial:r.block,planLabel:p,onSave:A,onDelete:r.block?k:void 0,onOpenGym:t.onOpenGym,onOpenFood:t.onOpenFood,onClose:()=>s(null)}):null,h?(0,_.jsx)("div",{className:"cal-toast",role:"status",children:h}):null]})}var Gt,_,L2,H2,w0,k0,D2,Y2,C0=Ue(()=>{Gt=xt(ta());xc();$n();_=xt(te()),L2="habits-v2-calendar",H2=[{id:"morning",label:"Morning"},{id:"evening",label:"Evening"},{id:"night",label:"Night"}],w0=[{id:"wd-clockin-prompt",time:"08:13",label:"Clock-in prompt"},{id:"wd-clockin",time:"08:20",label:"Clock in"},{id:"wd-breakfast",time:"08:30",label:"Breakfast: protein bar",note:"Log in Food",habit:"breakfast"},{id:"wd-lunch",time:"12:30",label:"Lunch: Costco chicken",note:"Log in Food",habit:"lunch"},{id:"wd-clockout",time:"16:15",approx:!0,label:"Clock out"},{id:"wd-gym",time:"17:00",label:"Gym",note:"Today's workout",habit:"gym"},{id:"wd-cart",time:"18:30",label:"Cart unlocks",note:"Locked until then, no exceptions"},{id:"wd-dinner",time:"18:30",label:"Dinner",note:"Log in Food \xB7 protein shake if short on protein",habit:"dinner"},{id:"wd-evening",time:null,period:"evening",anchor:"19:30",label:"Hit 8\u201310k steps",note:"No night snacks",habit:"steps"},{id:"wd-lockbox",time:null,anchor:"22:00",label:"Lock the cart box before bed"}],k0=[{id:"we-morning",time:null,period:"morning",anchor:"08:00",label:"Sober morning",note:"Eat, get outside / golf"},{id:"we-cart",time:"12:00",label:"Earliest cart unlock",note:"Decided the night before \xB7 6:30 PM if no plans"},{id:"we-active",time:null,anchor:"15:00",label:"Stay active",note:"Log food",habit:"food"},{id:"we-night",time:null,period:"night",anchor:"21:00",label:"Set tomorrow\u2019s unlock time",note:"Lock the box"}],D2={weekday:w0,weekend:k0};Y2=`
.cal-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: cal-in 320ms var(--ease);
}
@keyframes cal-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.cal-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.cal-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.cal-top-mid { text-align: center; }
.cal-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.cal-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.cal-top-r { display: flex; gap: 6px; min-width: 62px; justify-content: flex-end; }
.cal-icon { width: 36px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); display: flex; align-items: center; justify-content: center; }
.cal-icon:active, .cal-back:active { transform: scale(.93); }

.cal-seg {
  display: grid; grid-template-columns: 1fr 1fr;
  margin: 6px 16px 4px; padding: 3px;
  border-radius: 14px; background: var(--card); border: 1px solid var(--line);
  flex-shrink: 0;
}
.cal-seg button {
  height: 36px; border-radius: 11px;
  font-size: 14px; font-weight: 650; color: var(--text-3);
}
.cal-seg button.on {
  background: #1E2228; color: var(--text);
  box-shadow: 0 1px 0 rgba(255,255,255,.05), 0 6px 16px rgba(0,0,0,.25);
}

.cal-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 6px 12px 0; -webkit-overflow-scrolling: touch; }
.cal-hint { margin: 2px 8px 10px; text-align: center; font-size: 12px; font-weight: 600; color: var(--text-3); letter-spacing: .04em; text-transform: uppercase; }

.cal-tl { list-style: none; margin: 0; padding: 6px 0 8px; position: relative; }
.cal-row, .cal-now {
  display: grid;
  grid-template-columns: 78px 22px 1fr;
  align-items: stretch;
  position: relative;
}
.cal-row { min-height: 64px; }
.cal-time {
  text-align: right; padding: 16px 10px 0 2px;
  font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums;
  letter-spacing: .01em; color: var(--text-3); line-height: 1.2;
  white-space: nowrap;
}
.cal-row.cur .cal-time, .cal-now-t { color: #D4B15A; }
.cal-row.past .cal-time { color: var(--text-3); }

.cal-track { position: relative; }
.cal-track::before {
  content: "";
  position: absolute; left: 50%; top: 0; bottom: 0;
  width: 2px; transform: translateX(-50%);
  background: rgba(255,255,255,.09);
}
.cal-tl > .cal-now:first-child .cal-track::before,
.cal-tl > .cal-wrap:first-child .cal-row .cal-track::before { top: 20px; }
.cal-tl > .cal-now:last-child .cal-track::before,
.cal-tl > .cal-wrap:last-child .cal-row .cal-track::before { bottom: calc(100% - 22px); }

.cal-dot {
  position: absolute; z-index: 1; left: 50%; top: 18px;
  width: 11px; height: 11px; margin-left: -5.5px;
  border-radius: 50%;
  background: var(--bg);
  border: 2px solid rgba(255,255,255,.28);
  box-sizing: border-box;
}
.cal-row.cur .cal-dot {
  background: #D4B15A; border-color: #D4B15A;
  box-shadow: 0 0 0 4px rgba(212,177,90,.16), 0 0 14px rgba(212,177,90,.55);
}
.cal-row.past .cal-dot { border-color: rgba(255,255,255,.16); background: #1A1D22; }
.cal-row.done .cal-dot { border-color: #3DCF7A; background: #3DCF7A; }
.cal-row.cur.done .cal-dot {
  background: #D4B15A; border-color: #D4B15A;
  box-shadow: 0 0 0 4px rgba(212,177,90,.16), 0 0 14px rgba(212,177,90,.55);
}

.cal-card {
  display: flex; flex-direction: column; align-items: flex-start; gap: 3px;
  margin: 6px 0 8px; padding: 12px 14px;
  border-radius: 16px; text-align: left;
  background: var(--card); border: 1px solid var(--line);
  min-height: 56px; min-width: 0;
}
.cal-row.cur .cal-card {
  background: linear-gradient(180deg, rgba(212,177,90,.12), var(--card) 72%);
  border-color: rgba(212,177,90,.42);
  box-shadow: 0 0 22px rgba(212,177,90,.10), 0 8px 20px rgba(0,0,0,.22);
}
.cal-row.past .cal-card { opacity: .72; }
.cal-card:active { transform: scale(.985); }
.cal-card-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; width: 100%; }
.cal-title { font-size: 15.5px; font-weight: 700; letter-spacing: -.015em; line-height: 1.25; }
.cal-note { font-size: 12.5px; font-weight: 500; color: var(--text-2); line-height: 1.35; }
.cal-nowpill {
  margin-top: 4px; padding: 1px 8px; border-radius: 99px;
  background: rgba(212,177,90,.16); color: #E8C87A;
  font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}
.cal-check {
  width: 22px; height: 22px; border-radius: 99px; flex-shrink: 0;
  background: rgba(61,207,122,.16); color: #3DCF7A;
  display: inline-flex; align-items: center; justify-content: center;
}
.cal-jump {
  display: inline-flex; align-items: center; gap: 2px;
  margin-top: 8px; height: 28px; padding: 0 8px 0 10px; border-radius: 99px;
  background: rgba(255,255,255,.05); border: 1px solid var(--line);
  color: var(--text-2); font-size: 12px; font-weight: 700;
}
.cal-jump:active { background: var(--card-2); color: var(--text); }
.cal-row.cur .cal-jump { border-color: rgba(212,177,90,.28); color: #E8C87A; }

.cal-now { height: 36px; align-items: center; margin: 6px 0; }
.cal-now-t { padding-top: 0; font-size: 11px; }
.cal-now-dot {
  position: absolute; z-index: 2; left: 50%; top: 50%;
  width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px;
  border-radius: 50%; background: #D4B15A;
  box-shadow: 0 0 0 3px rgba(212,177,90,.18), 0 0 12px rgba(212,177,90,.7);
}
.cal-now-line {
  height: 2px; border-radius: 2px;
  background: linear-gradient(90deg, #D4B15A 0%, rgba(212,177,90,.15) 100%);
  display: flex; align-items: center; margin-right: 4px;
}
.cal-now-line span {
  margin-left: 8px; padding: 0 6px;
  background: var(--bg); color: #D4B15A;
  font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
  transform: translateY(0);
}

.cal-reset {
  display: block; width: 100%; margin: 8px 0 28px; padding: 12px;
  font-size: 13px; font-weight: 600; color: var(--text-3); text-align: center;
}
.cal-reset.sure { color: #E86A5A; }

.cal-sheet { z-index: 46; }
.cal-form { display: flex; flex-direction: column; gap: 12px; overflow-y: auto; min-height: 0; padding-bottom: 4px; }
.cal-field { display: flex; flex-direction: column; gap: 6px; }
.cal-field > span { font-size: 11px; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.cal-time-in { color-scheme: dark; }
.cal-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.cal-chips button {
  height: 34px; padding: 0 14px; border-radius: 99px;
  background: var(--card-2); border: 1px solid var(--line);
  font-size: 13px; font-weight: 650; color: var(--text-2);
}
.cal-chips button[aria-pressed="true"] {
  background: rgba(212,177,90,.14);
  border-color: rgba(212,177,90,.45);
  color: #E8C87A;
}
.cal-switch {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 10px 12px; border-radius: 14px; background: var(--card); border: 1px solid var(--line);
  text-align: left;
}
.cal-switch b { display: block; font-size: 14px; font-weight: 700; }
.cal-switch em { display: block; margin-top: 2px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.cal-sw {
  width: 42px; height: 26px; border-radius: 99px; flex-shrink: 0;
  background: var(--card-2); border: 1px solid var(--line); position: relative;
}
.cal-sw::after {
  content: ""; position: absolute; top: 3px; left: 3px;
  width: 18px; height: 18px; border-radius: 50%; background: #F4F4F5;
  transition: transform 180ms var(--ease);
}
.cal-sw.on { background: #D4B15A; border-color: #D4B15A; }
.cal-sw.on::after { transform: translateX(16px); }
.cal-linkbtn {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; min-height: 44px; padding: 0 14px; border-radius: 14px;
  background: var(--card); border: 1px solid var(--line);
  font-size: 15px; font-weight: 650; color: var(--text);
}
.cal-linkbtn:active { background: var(--card-2); }
.cal-go {
  width: 100%; height: 52px; margin-top: 4px; border-radius: 16px;
  background: #3DCF7A; color: #0B0C0E; font-size: 17px; font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.25);
}
.cal-go:active { transform: scale(.97); }
.cal-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.cal-del { width: 100%; height: 40px; font-size: 14px; font-weight: 650; color: var(--text-3); }
.cal-del.sure { color: #E86A5A; }

.cal-toast {
  position: fixed; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 24px);
  transform: translateX(-50%);
  padding: 10px 16px; border-radius: 99px;
  background: #1E2228; border: 1px solid var(--line); color: var(--text);
  font-size: 13px; font-weight: 650; z-index: 50;
  animation: cal-in 240ms var(--ease);
}

@media (prefers-reduced-motion: reduce) {
  .cal-screen, .cal-toast { animation: none !important; }
  .cal-sw::after, .cal-card, .cal-back, .cal-icon { transition: none !important; }
}
`});function V2(){return va()}function Q2(){if(typeof window>"u")return;window.addEventListener("pointerdown",n=>{q2=n.clientX,G2=n.clientY},{capture:!0,passive:!0});let t=0,e=document.documentElement,a=()=>{t||(t=window.requestAnimationFrame(()=>{t=0,e.style.setProperty("--sy",String(Math.min(240,window.scrollY||0)))}))};window.addEventListener("scroll",()=>V2()?void 0:a(),{passive:!0})}function gr(t,e){if(typeof document>"u"||!Te().bursts)return;let a=t||j2[Bk++%j2.length],n=!!(e&&e.big),l=window.innerWidth,i=window.innerHeight,o=e&&e.center?l/2:q2,r=e&&e.center?i*.42:G2,s=n?120:84;o=Math.max(s,Math.min(l-s,o)),r=Math.max(s+30,Math.min(i-s,r));let c=document.createElement("div");c.className="fx-burst"+(n?" big":"")+(e&&e.hue==="red"?" red":"")+(V2()?" calm":""),c.style.left=o+"px",c.style.top=r+"px",c.style.setProperty("--tilt",(Math.random()*14-7).toFixed(1)+"deg"),c.setAttribute("aria-hidden","true"),c.innerHTML='<svg viewBox="0 0 102 102" class="fx-star"><polygon points="'+_k+'" /></svg><span class="fx-word">'+a.replace(/[<>&]/g,"")+"</span>",document.body.appendChild(c),window.setTimeout(()=>c.remove(),n?1500:1e3)}var q2,G2,Bk,j2,_k,X2,T0=Ue(()=>{dn();q2=typeof window<"u"?window.innerWidth/2:195,G2=typeof window<"u"?window.innerHeight/2:400,Bk=0,j2=["POW!","BAM!","WHAM!","ZAP!","KAPOW!","BOOM!"];_k="50,2 58,22 78,8 74,31 98,30 82,48 100,62 76,66 84,90 62,78 52,99 42,78 20,92 26,68 2,60 20,46 4,28 28,30 24,8 44,22";X2=`
.fx-burst {
  position: fixed; z-index: 120; pointer-events: none;
  width: 168px; height: 168px; margin: -84px 0 0 -84px;
  display: flex; align-items: center; justify-content: center;
  animation: fx-pop 980ms cubic-bezier(.2,1.5,.4,1) forwards;
  will-change: transform, opacity;
}
.fx-burst.big { width: 240px; height: 240px; margin: -120px 0 0 -120px; animation-duration: 1450ms; }
.fx-star { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(5px 6px 0 rgba(0,0,0,.75)); }
.fx-star polygon { fill: #FFD23F; stroke: #0a0103; stroke-width: 3.4; stroke-linejoin: round; }
.fx-burst.red .fx-star polygon { fill: #FF3B3B; }
.fx-word {
  position: relative;
  font-family: "Bangers", "Oswald", Impact, sans-serif;
  font-size: 34px; letter-spacing: .05em; line-height: 1;
  color: #E10600; -webkit-text-stroke: 1.2px #0a0103;
  text-shadow: 2px 2px 0 #fff4c2;
  transform: rotate(var(--tilt, -4deg));
  text-align: center; padding: 0 14px; white-space: nowrap;
}
.fx-burst.red .fx-word { color: #fff; text-shadow: 2px 2px 0 #7a0a1c; }
.fx-burst.big .fx-word { font-size: 46px; }
@keyframes fx-pop {
  0% { opacity: 0; transform: scale(.15) rotate(-14deg); }
  22% { opacity: 1; transform: scale(1.22) rotate(5deg); }
  38% { transform: scale(.94) rotate(-2deg); }
  52% { transform: scale(1.04) rotate(1deg); }
  78% { opacity: 1; transform: scale(1) translateY(-6px); }
  100% { opacity: 0; transform: scale(1.08) translateY(-26px); }
}
.fx-burst.calm { animation: fx-calm 900ms linear forwards; }
@keyframes fx-calm { 0% { opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; } }
`});function K2(){return{v:1,marks:{},unlocked:{},uses:{}}}function al(t){return t.getFullYear()+"-"+Z2(t.getMonth()+1)+"-"+Z2(t.getDate())}function hr(t){let e=t.split("-").map(a=>parseInt(a,10));return new Date(e[0],e[1]-1,e[2])}function br(t,e){let a=hr(t);return a.setDate(a.getDate()+e),al(a)}function Rk(t,e){let a=[],n=hr(t),l=hr(e);if(n.getTime()>l.getTime())return a;for(;n.getTime()<=l.getTime();)a.push(al(n)),n.setDate(n.getDate()+1);return a}function Lk(t){let e=hr(t),a=e.getDay();return e.setDate(e.getDate()-(a===0?6:a-1)),al(e)}function z0(t){return hr(t).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function Ll(t,e){let a=e;if(!t[a])a=br(e,-1);else if(t[a]==="not")return 0;let n=0;for(;t[a]==="locked";)n+=1,a=br(a,-1);return n}function yr(t){let e=Object.keys(t).filter(i=>t[i]==="locked").sort();if(!e.length)return 0;let a=0,n=0,l=null;return e.forEach(i=>{l&&i===br(l,1)?n+=1:n=1,n>a&&(a=n),l=i}),a}function W2(t,e){let a=Ll(t.marks,e),n=yr(t.marks),l=Math.max(a,n),i=!1,o={...t.unlocked};return E0.forEach(r=>{!o[r.id]&&l>=r.unlockStreak&&(o[r.id]=e,i=!0)}),i?{...t,unlocked:o}:t}function $2(t,e,a){let n=Lk(a),l=br(n,6);return(t.uses[e]||[]).filter(i=>i>=n&&i<=l).sort()}function P2(t,e,a){return Math.max(0,e.usesPerWeek-$2(t,e.id,a).length)}function Hk(t){return t==="locked"||t==="not"?t:null}function ty(){try{let t=localStorage.getItem(I2);if(!t)return K2();let e=JSON.parse(t),a={},n=e&&e.marks&&typeof e.marks=="object"?e.marks:{};Object.keys(n).forEach(s=>{let c=Hk(n[s]);c&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&(a[s]=c)});let l={},i=e&&e.unlocked&&typeof e.unlocked=="object"?e.unlocked:{};Object.keys(i).forEach(s=>{typeof i[s]=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(i[s])&&(l[s]=i[s])});let o={},r=e&&e.uses&&typeof e.uses=="object"?e.uses:{};return Object.keys(r).forEach(s=>{Array.isArray(r[s])&&(o[s]=r[s].filter(c=>typeof c=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(c)))}),W2({v:1,marks:a,unlocked:l,uses:o},al(new Date))}catch{return K2()}}function ey(t){try{localStorage.setItem(I2,JSON.stringify({v:1,marks:t.marks,unlocked:t.unlocked,uses:t.uses}))}catch{}}function Ac(t,e,a,n){let l={...t.marks};return a?l[e]=a:delete l[e],W2({...t,marks:l},n)}function Fk(t,e,a){if(!t.unlocked[e.id]||P2(t,e,a)<=0)return null;let n=(t.uses[e.id]||[]).concat([a]);return{...t,uses:{...t.uses,[e.id]:n}}}function Uk(t){return t>=30?5:t>=14?4:t>=7?3:t>=3?2:t>=1?1:0}function A0({streak:t,size:e=52,label:a=!0}){let n=Uk(t),[l,i,o]=Yk[n],r="fl"+n+"-"+e;return(0,R.jsxs)("span",{className:"yt-flame t"+n,style:{width:e,height:Math.round(e*1.18),"--fa":o,"--fs":String(.5+n*.22),"--sz":e+"px"},"aria-hidden":"true",children:[(0,R.jsxs)("svg",{viewBox:"0 0 60 72",width:"100%",height:"100%",overflow:"visible",children:[(0,R.jsx)("defs",{children:(0,R.jsxs)("linearGradient",{id:r,x1:"0",y1:"1",x2:"0",y2:"0",children:[(0,R.jsx)("stop",{offset:"0",stopColor:i}),(0,R.jsx)("stop",{offset:"1",stopColor:l})]})}),(0,R.jsx)("path",{className:"yt-flame-body",d:"M30 3 C34 15 50 22 50 42 C50 58 41 69 30 69 C19 69 10 58 10 42 C10 34 14 28 18 24 C18 31 22 34 25 34 C23 22 26 11 30 3 Z",fill:"url(#"+r+")",stroke:"#0a0103",strokeWidth:"3.2",strokeLinejoin:"round"}),(0,R.jsx)("path",{className:"yt-flame-core",d:"M30 30 C33 38 40 41 40 52 C40 60 35 65 30 65 C25 65 20 60 20 52 C20 44 27 40 30 30 Z",fill:n>=3?"#FFF6CC":l,opacity:n===0?.35:.9})]}),a?(0,R.jsx)("b",{className:"yt-flame-n",children:t}):null,n>=2?(0,R.jsx)("i",{className:"yt-spark s1"}):null,n>=3?(0,R.jsx)("i",{className:"yt-spark s2"}):null,n>=4?(0,R.jsx)("i",{className:"yt-spark s3"}):null]})}function J2(t=10){try{Te().haptics&&"vibrate"in navigator&&navigator.vibrate(t)}catch{}}function jk(t){let{def:e,state:a,todayKey:n}=t,l=!!a.unlocked[e.id],i=Ll(a.marks,n),o=yr(a.marks),r=Math.min(e.unlockStreak,l?e.unlockStreak:Math.max(i,0)),s=P2(a,e,n),c=$2(a,e.id,n),[g,h]=(0,el.useState)(!1);(0,el.useEffect)(()=>h(!1),[s]);let u=D0(e.unlockStreak),b=e.unlockStreak<=14?e.unlockStreak:0;return(0,R.jsxs)("article",{className:"yt-ach"+(l?" open":""),"aria-label":e.title,children:[(0,R.jsx)("span",{className:"yt-nail l"}),(0,R.jsx)("span",{className:"yt-nail r"}),(0,R.jsx)("div",{className:"yt-ach-top",children:(0,R.jsx)("span",{className:"yt-wanted",children:l?"CLAIMED":"REWARD"})}),(0,R.jsxs)("header",{className:"yt-ach-h",children:[(0,R.jsx)("div",{className:"yt-emblem","aria-hidden":"true",children:(0,R.jsxs)("svg",{viewBox:"0 0 64 64",width:"100%",height:"100%",children:[(0,R.jsx)("circle",{cx:"32",cy:"32",r:"28",fill:"#f4e2b0",stroke:"#3a1f10",strokeWidth:"3"}),(0,R.jsx)("circle",{cx:"32",cy:"32",r:"22",fill:"none",stroke:"#b8862b",strokeWidth:"2",strokeDasharray:"3 3"}),(0,R.jsx)("path",{d:"M32 11l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z",fill:"#C41E3A",stroke:"#3a1f10",strokeWidth:"2",strokeLinejoin:"round"}),(0,R.jsx)("rect",{x:"24",y:"36",width:"16",height:"13",rx:"2",fill:"#E8B84A",stroke:"#3a1f10",strokeWidth:"2.4"}),(0,R.jsx)("path",{d:"M27 36v-4a5 5 0 0110 0v4",fill:"none",stroke:"#3a1f10",strokeWidth:"2.6"})]})}),(0,R.jsxs)("div",{className:"yt-ach-txt",children:[(0,R.jsx)("h3",{children:e.title}),(0,R.jsx)("p",{children:e.blurb})]})]}),(0,R.jsxs)("div",{className:"yt-bounty-row",children:[(0,R.jsx)("span",{children:"Bounty"}),(0,R.jsx)("b",{children:u}),l?(0,R.jsx)("span",{className:"yt-badge ok",children:"Unlocked"}):(0,R.jsx)("span",{className:"yt-badge",children:"Locked"})]}),l?(0,R.jsxs)("div",{className:"yt-use",children:[(0,R.jsxs)("div",{className:"yt-prog-top",children:[(0,R.jsx)("span",{children:"Uses left this week"}),(0,R.jsxs)("b",{children:[s,"/",e.usesPerWeek]})]}),(0,R.jsx)("p",{className:"yt-prog-note",children:"Resets every Monday. This is the only sanctioned morning exception."}),c.length?(0,R.jsxs)("p",{className:"yt-prog-note",children:["Last used ",z0(c[c.length-1]),"."]}):null,(0,R.jsx)("button",{className:"yt-go"+(g?" sure":""),disabled:s<=0&&!g,onClick:()=>{if(!(s<=0)){if(!g){h(!0);return}t.onUse(),h(!1),gr("BOUNTY!",{big:!0,center:!0})}},children:s<=0?"Used this week":g?"Tap again to use it":"Use it"})]}):(0,R.jsxs)("div",{className:"yt-prog",children:[(0,R.jsxs)("div",{className:"yt-prog-top",children:[(0,R.jsx)("span",{children:"Lock streak to unlock"}),(0,R.jsxs)("b",{children:[r,"/",e.unlockStreak," days"]})]}),(0,R.jsxs)("div",{className:"yt-prog-bar"+(b?" trail":""),role:"progressbar","aria-valuemin":0,"aria-valuemax":e.unlockStreak,"aria-valuenow":r,"aria-label":"Progress, "+r+" of "+e.unlockStreak+" days",children:[(0,R.jsx)("span",{style:{width:r/e.unlockStreak*100+"%"}}),b?Array.from({length:b}).map((S,C)=>(0,R.jsx)("i",{className:"yt-stop"+(C<r?" on":"")+(C===b-1?" end":""),style:{left:(C+1)/b*100+"%"},children:C===b-1?"X":""},C)):null]}),o>0&&o!==i?(0,R.jsxs)("p",{className:"yt-prog-note",children:["Best streak so far: ",o," days"]}):null]})]})}function ay(t){let[e,a]=(0,el.useState)("");(0,el.useEffect)(()=>{if(!e)return;let s=window.setTimeout(()=>a(""),1600);return()=>window.clearTimeout(s)},[e]);let n=Ll(t.state.marks,t.todayKey),l=yr(t.state.marks),i=(0,el.useMemo)(()=>{let s=new Set(Object.keys(t.state.marks));return Rk(br(t.todayKey,-20),t.todayKey).forEach(c=>s.add(c)),Array.from(s).filter(c=>c<=t.todayKey).sort().reverse()},[t.state.marks,t.todayKey]),o=(s,c)=>{t.setState(g=>Ac(g,s,c,t.todayKey)),J2(),j(c==="locked"?"lock":c==="not"?"unlockBad":"undo"),c==="locked"&&gr("CLICK!")},r=s=>{t.setState(c=>Fk(c,s,t.todayKey)||c),a("Logged for this week"),j("treasure"),J2(16)};return(0,R.jsxs)("div",{className:"yt-screen",role:"dialog","aria-label":"Achievements",children:[(0,R.jsxs)("div",{className:"yt-top",children:[(0,R.jsx)("button",{className:"yt-back",onClick:t.onClose,children:"Close"}),(0,R.jsxs)("div",{className:"yt-top-mid",children:[(0,R.jsx)("h2",{children:"Achievements"}),(0,R.jsx)("p",{children:"Lock the Yart"})]}),(0,R.jsx)("div",{className:"yt-top-r"})]}),(0,R.jsxs)("div",{className:"yt-scroll",children:[(0,R.jsxs)("div",{className:"yt-hero",children:[(0,R.jsx)("div",{className:"yt-poster-wrap",children:(0,R.jsxs)("div",{className:"yt-poster",children:[(0,R.jsx)("span",{className:"yt-nail l"}),(0,R.jsx)("span",{className:"yt-nail r"}),(0,R.jsx)("p",{className:"yt-poster-k",children:"WANTED"}),(0,R.jsx)("p",{className:"yt-poster-s",children:"for locking the yart"}),(0,R.jsxs)("div",{className:"yt-poster-mid",children:[(0,R.jsx)(A0,{streak:n,size:74,label:!1}),(0,R.jsxs)("div",{className:"yt-poster-nums",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("b",{children:n}),(0,R.jsx)("span",{children:"Current streak"})]}),(0,R.jsxs)("div",{children:[(0,R.jsx)("b",{children:l}),(0,R.jsx)("span",{children:"Best streak"})]})]})]}),(0,R.jsxs)("p",{className:"yt-poster-bounty",children:[(0,R.jsx)("small",{children:"Bounty"}),D0(n)]}),(0,R.jsxs)("p",{className:"yt-poster-rec",children:["Record bounty ",D0(l)]})]})}),(0,R.jsx)("p",{className:"yt-hero-sub",children:"Locked days come from the daily check-in. Past days can still be edited below."})]}),E0.length?(0,R.jsx)("p",{className:"yt-sec",children:"Rewards"}):null,E0.map(s=>(0,R.jsx)(jk,{def:s,state:t.state,todayKey:t.todayKey,onUse:()=>r(s)},s.id)),(0,R.jsx)("p",{className:"yt-sec",children:"History"}),(0,R.jsx)("p",{className:"yt-sec-note",children:"Fix a past day here if you forgot to mark it."}),(0,R.jsx)("div",{className:"yt-hist",children:i.map(s=>{let c=t.state.marks[s]||null,g=s===t.todayKey;return(0,R.jsxs)("div",{className:"yt-hrow"+(c==="locked"?" on":"")+(c==="not"?" off":""),children:[(0,R.jsxs)("button",{className:"yt-hday",onClick:()=>t.onJumpDay&&t.onJumpDay(s),disabled:!t.onJumpDay,children:[(0,R.jsx)("b",{children:g?"Today":z0(s)}),(0,R.jsx)("em",{children:c==="locked"?"Locked":c==="not"?"Not locked":"Unmarked"})]}),(0,R.jsxs)("div",{className:"yt-toggles slim",role:"group","aria-label":"Lock the Yart for "+(g?"today":z0(s)),children:[(0,R.jsx)("button",{className:c==="locked"?"on":"","aria-pressed":c==="locked",onClick:()=>o(s,c==="locked"?null:"locked"),children:"Locked"}),(0,R.jsx)("button",{className:c==="not"?"off":"","aria-pressed":c==="not",onClick:()=>o(s,c==="not"?null:"not"),children:"Not"})]})]},s)})})]}),e?(0,R.jsx)("div",{className:"yt-toast",role:"status",children:e}):null]})}var el,R,I2,E0,Z2,D0,Yk,ny,xr=Ue(()=>{el=xt(ta());T0();dn();$n();R=xt(te()),I2="habits-v2-yartlock",E0=[];Z2=t=>t<10?"0"+t:String(t);D0=t=>"$"+(t*1e4).toLocaleString("en-US");Yk=[["#6b6b73","#3a3a40","#6b6b73"],["#FF9A3C","#E8420F","#FF6B2B"],["#FFB02E","#F0230F","#FF4A1F"],["#FFD23F","#E10600","#FF3B1F"],["#FFF2B0","#FF4A1F","#FFB02E"],["#FFFFFF","#FFC83D","#FFE27A"]];ny=`
.yt-bar {
  display: flex; flex-direction: column; gap: 8px;
  margin: 0 0 16px; padding: 8px 8px 8px 4px;
  border-radius: 18px; background: var(--card); border: 1px solid var(--line);
}
.yt-bar.on {
  border-color: rgba(212,177,90,.42);
  background: linear-gradient(180deg, rgba(212,177,90,.12), var(--card) 74%);
}
.yt-bar.off { border-color: rgba(255,69,58,.28); }
.yt-left {
  display: flex; align-items: center; gap: 8px;
  width: 100%; padding: 4px 6px 2px 8px; text-align: left; color: inherit;
}
.yt-ico {
  width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(212,177,90,.12); color: #E8C87A;
}
.yt-bar.off .yt-ico { background: rgba(255,69,58,.12); color: #FF7A73; }
.yt-copy { flex: 1; min-width: 0; }
.yt-copy b { display: block; font-size: 14.5px; font-weight: 750; letter-spacing: -.01em; }
.yt-copy em { display: block; margin-top: 1px; font-style: normal; font-size: 12px; font-weight: 550; color: var(--text-2); }
.yt-left .yt-copy + svg { color: var(--text-3); flex-shrink: 0; }
.yt-toggles { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 0 4px 2px; }
.yt-toggles button {
  height: 36px; border-radius: 12px;
  background: var(--card-2); border: 1px solid var(--line);
  font-size: 13px; font-weight: 700; color: var(--text-2);
}
.yt-toggles button.on {
  background: rgba(212,177,90,.16); border-color: rgba(212,177,90,.5);
  color: #E8C87A;
}
.yt-toggles button.off {
  background: rgba(255,69,58,.12); border-color: rgba(255,69,58,.4);
  color: #FF7A73;
}
.yt-toggles button:active { transform: scale(.97); }
.yt-toggles.slim button { height: 32px; font-size: 12px; padding: 0 8px; }

.yt-screen {
  position: fixed; inset: 0; z-index: 44;
  background: var(--bg);
  display: flex; flex-direction: column;
  max-width: 430px; margin: 0 auto;
  padding-top: env(safe-area-inset-top, 0px);
  animation: yt-in 320ms var(--ease);
}
@keyframes yt-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.yt-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px 8px; flex-shrink: 0; }
.yt-back { min-width: 62px; height: 36px; border-radius: 12px; background: var(--card-2); color: var(--text-2); font-size: 15px; font-weight: 600; }
.yt-back:active { transform: scale(.93); }
.yt-top-mid { text-align: center; }
.yt-top-mid h2 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
.yt-top-mid p { margin: 2px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.yt-top-r { min-width: 62px; }
.yt-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px 28px; -webkit-overflow-scrolling: touch; }

.yt-hero {
  border-radius: 22px; padding: 18px 16px 16px;
  background: radial-gradient(120% 90% at 50% 0%, rgba(212,177,90,.14), var(--card) 64%);
  border: 1px solid rgba(212,177,90,.22);
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
}
.yt-hero-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; text-align: center; }
.yt-hero-nums b { display: block; font-size: 36px; font-weight: 800; letter-spacing: -.04em; font-variant-numeric: tabular-nums; color: #E8C87A; text-shadow: 0 0 18px rgba(212,177,90,.35); }
.yt-hero-nums span { display: block; margin-top: 2px; font-size: 11px; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.yt-hero-sub { margin: 12px 2px 0; font-size: 13px; font-weight: 500; color: var(--text-2); line-height: 1.4; text-align: center; }

.yt-sec { margin: 22px 4px 8px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--text-3); }
.yt-sec-note { margin: -4px 4px 10px; font-size: 13px; font-weight: 500; color: var(--text-3); }

.yt-ach {
  border-radius: 20px; padding: 16px 14px 14px;
  background: var(--card); border: 1px solid var(--line);
  margin-bottom: 10px;
}
.yt-ach.open { border-color: rgba(255,200,61,.28); }
.yt-ach-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.yt-ach-h h3 { margin: 0; font-size: 17px; font-weight: 750; letter-spacing: -.02em; }
.yt-ach-h p { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); line-height: 1.4; }
.yt-badge {
  flex-shrink: 0; padding: 4px 8px; border-radius: 99px;
  background: rgba(255,255,255,.06); color: var(--text-3);
  font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}
.yt-badge.ok { background: rgba(255,200,61,.16); color: #FFC83D; }
.yt-prog, .yt-use { margin-top: 14px; }
.yt-prog-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 8px; }
.yt-prog-top span { font-size: 12px; font-weight: 600; color: var(--text-3); }
.yt-prog-top b { font-size: 14px; font-weight: 750; font-variant-numeric: tabular-nums; }
.yt-prog-bar { height: 8px; border-radius: 99px; background: var(--card-2); overflow: hidden; }
.yt-prog-bar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #C4A056, #E8C87A); }
.yt-prog-note { margin: 8px 0 0; font-size: 12px; font-weight: 500; color: var(--text-3); line-height: 1.4; }
.yt-go {
  width: 100%; height: 48px; margin-top: 12px; border-radius: 16px;
  background: #FFC83D; color: #0B0C0E; font-size: 16px; font-weight: 800;
  box-shadow: 0 0 18px rgba(255,200,61,.25);
}
.yt-go:active { transform: scale(.97); }
.yt-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.yt-go.sure { background: #E8C87A; box-shadow: 0 0 18px rgba(212,177,90,.25); }

.yt-hist { display: flex; flex-direction: column; gap: 8px; }
.yt-hrow {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 8px 8px 12px; border-radius: 16px;
  background: var(--card); border: 1px solid var(--line);
}
.yt-hrow.on { border-color: rgba(212,177,90,.3); }
.yt-hrow.off { border-color: rgba(255,69,58,.22); }
.yt-hday { flex: 1; min-width: 0; text-align: left; }
.yt-hday b { display: block; font-size: 14px; font-weight: 700; }
.yt-hday em { display: block; margin-top: 1px; font-style: normal; font-size: 12px; font-weight: 500; color: var(--text-3); }
.yt-hrow .yt-toggles { flex: 0 0 auto; width: 148px; padding: 0; }

.yt-toast {
  position: fixed; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 24px);
  transform: translateX(-50%);
  padding: 10px 16px; border-radius: 99px;
  background: #1E2228; border: 1px solid var(--line); color: var(--text);
  font-size: 13px; font-weight: 650; z-index: 50;
  animation: yt-in 240ms var(--ease);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .yt-screen, .yt-toast, .yt-go, .yt-toggles button, .yt-back { animation: none !important; transition: none !important; }
}
`});var ly,iy=Ue(()=>{ly=`
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 400; font-display: swap; src: url("./fonts/oswald-400.woff2") format("woff2"); }
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 600; font-display: swap; src: url("./fonts/oswald-600.woff2") format("woff2"); }
@font-face { font-family: "Oswald"; font-style: normal; font-weight: 700; font-display: swap; src: url("./fonts/oswald-700.woff2") format("woff2"); }
@font-face { font-family: "Bangers"; font-style: normal; font-weight: 400; font-display: swap; src: url("./fonts/bangers-400.woff2") format("woff2"); }

:root {
  --bg: #12040a;
  --bg-elev: #1d0810;
  --card: #1f0910;
  --card-2: #34111b;
  --line: rgba(255, 255, 255, .1);
  --line-strong: rgba(255, 120, 110, .32);
  --text: #FFF7F3;
  --text-2: #E2C6C3;
  --text-3: #A98583;
  --red: #FF3B3B;
  --crimson: #C41E3A;
  --accent: #E10600;
  --gold: #FFC83D;
  --ink: #0a0103;
  --deep: #B3061B;
  --green: #3DCF7A;
  --shadow: 0 18px 44px rgba(40, 0, 8, .5);
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-impact: "Bangers", "Oswald", Impact, sans-serif;
  --dots: radial-gradient(rgba(255, 90, 80, .17) 1.1px, transparent 1.6px);
  --web: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 300%22%3E%3Cg fill=%22none%22 stroke=%22%23fff%22 stroke-width=%221.8%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M300 0L300.0 480.0%22/%3E%3Cpath d=%22M300 0L175.8 463.6%22/%3E%3Cpath d=%22M300 0L60.0 415.7%22/%3E%3Cpath d=%22M300 0L-39.4 339.4%22/%3E%3Cpath d=%22M300 0L-115.7 240.0%22/%3E%3Cpath d=%22M300 0L-163.6 124.2%22/%3E%3Cpath d=%22M300 0L-180.0 0.0%22/%3E%3Cpath d=%22M300.0 40.0Q295.8 31.7 289.6 38.6Q287.8 29.6 280.0 34.6Q280.5 25.4 271.7 28.3Q274.6 19.5 265.4 20.0Q270.4 12.2 261.4 10.4Q268.3 4.2 260.0 0.0%22/%3E%3Cpath d=%22M300.0 80.0Q291.6 63.5 279.3 77.3Q275.5 59.1 260.0 69.3Q261.0 50.8 243.4 56.6Q249.2 39.0 230.7 40.0Q240.9 24.5 222.7 20.7Q236.5 8.4 220.0 0.0%22/%3E%3Cpath d=%22M300.0 125.0Q286.9 99.1 267.6 120.7Q261.7 92.4 237.5 108.3Q239.1 79.3 211.6 88.4Q220.7 60.9 191.7 62.5Q207.6 38.3 179.3 32.4Q200.9 13.1 175.0 0.0%22/%3E%3Cpath d=%22M300.0 175.0Q281.7 138.8 254.7 169.0Q246.4 129.3 212.5 151.6Q214.8 111.1 176.3 123.7Q188.9 85.2 148.4 87.5Q170.7 53.6 131.0 45.3Q161.2 18.3 125.0 0.0%22/%3E%3Cpath d=%22M300.0 230.0Q276.0 182.4 240.5 222.2Q229.6 170.0 185.0 199.2Q188.0 146.0 137.4 162.6Q154.0 112.0 100.8 115.0Q130.0 70.4 77.8 59.5Q117.6 24.0 70.0 0.0%22/%3E%3C/g%3E%3C/svg%3E");
  --paper: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.8%22 numOctaves=%222%22 seed=%224%22/%3E%3CfeColorMatrix values=%220 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .32 0%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url%28%23n%29%22/%3E%3C/svg%3E");
}

html, body, #root { background: var(--bg); color: var(--text); }
body {
  background-image:
    radial-gradient(130% 62% at 50% -8%, rgba(225, 6, 0, .5), transparent 66%),
    radial-gradient(90% 50% at 105% 105%, rgba(225, 6, 0, .22), transparent 55%),
    var(--dots);
  background-size: auto, auto, 11px 11px;
  background-repeat: no-repeat, no-repeat, repeat;
}

/* ---------- global feel: punchy press (squash + stretch) ---------- */
button:not(:disabled):active { scale: .955 .9; }
button { transition: scale 260ms var(--spring); }
.pressable { transition: scale 260ms var(--spring), transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease); }
.pressable:active { transform: none; }
.hero:active, .tile:active { scale: .965 .94; }

/* entrance: hero-landing, staggered */
@keyframes land {
  0% { opacity: 0; transform: translateY(-64px) scale(1.14, .9); }
  55% { opacity: 1; transform: translateY(5px) scale(1.03, .95); }
  78% { transform: translateY(-3px) scale(.995, 1.02); }
  100% { opacity: 1; transform: none; }
}
@keyframes hdr-in { from { opacity: 0; transform: translateY(-26px); } to { opacity: 1; transform: none; } }
@keyframes slam { 0% { opacity: 0; transform: scale(2.2) rotate(-6deg); } 55% { opacity: 1; transform: scale(.92) rotate(-1deg); } 100% { opacity: 1; transform: none; } }
@keyframes scr-in { from { opacity: 0; transform: translateY(46px) scale(.97); } to { opacity: 1; transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(26px) scale(.97); } to { opacity: 1; transform: none; } }
.header { animation: hdr-in 520ms var(--ease) backwards; }
.title { animation: slam 560ms cubic-bezier(.2,1.3,.4,1) 140ms backwards; }
.yt-bar { animation: land 640ms var(--spring) 120ms backwards; }
.hero { animation: land 680ms var(--spring) 200ms backwards; }
.tile { animation: land 640ms var(--spring) backwards; }
.tile:nth-child(1) { animation-delay: 300ms; }
.tile:nth-child(2) { animation-delay: 370ms; }
.tile:nth-child(3) { animation-delay: 440ms; }
.tile:nth-child(4) { animation-delay: 510ms; }
.fd-screen, .wk-screen, .cal-screen, .yt-screen { animation: scr-in 460ms var(--spring) !important; }
.yt-scroll > *, .fd-scroll > *, .wk-scroll > * { animation: rise 520ms var(--spring) backwards; }
.yt-scroll > *:nth-child(2), .fd-scroll > *:nth-child(2), .wk-scroll > *:nth-child(2) { animation-delay: 90ms; }
.yt-scroll > *:nth-child(3), .fd-scroll > *:nth-child(3), .wk-scroll > *:nth-child(3) { animation-delay: 160ms; }
.yt-scroll > *:nth-child(4), .fd-scroll > *:nth-child(4), .wk-scroll > *:nth-child(4) { animation-delay: 230ms; }
.yt-scroll > *:nth-child(n+5), .fd-scroll > *:nth-child(n+5), .wk-scroll > *:nth-child(n+5) { animation-delay: 300ms; }

/* ---------- hero banner header ---------- */
.header {
  position: relative; isolation: isolate;
  margin: calc(-18px - env(safe-area-inset-top, 0px)) -20px 26px;
  padding: calc(env(safe-area-inset-top, 0px) + 22px) 22px 40px;
  background:
    linear-gradient(176.8deg, transparent calc(100% - 29px), var(--gold) calc(100% - 29px), var(--gold) calc(100% - 22px), transparent calc(100% - 22px)),
    repeating-conic-gradient(from 168deg at 100% -6%, rgba(255,255,255,.1) 0 2.4deg, transparent 2.4deg 9deg),
    linear-gradient(125deg, #ff4631 0%, #db0b22 40%, #7d0a1d 100%);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 22px), 0 100%);
}
.header::before {
  content: ""; position: absolute; z-index: -1; top: 0; right: 0; width: 290px; height: 290px;
  background: var(--web) right top / 100% 100% no-repeat;
  opacity: .5; pointer-events: none;
  transform: translateY(calc(var(--sy, 0) * .2px));
}
.header::after {
  content: ""; position: absolute; z-index: -1; inset: 0; pointer-events: none;
  background: radial-gradient(rgba(60, 0, 12, .42) 1.4px, transparent 1.9px) 0 0 / 8px 8px;
  -webkit-mask-image: linear-gradient(35deg, #000 0%, rgba(0,0,0,.2) 46%, transparent 62%);
  mask-image: linear-gradient(35deg, #000 0%, rgba(0,0,0,.2) 46%, transparent 62%);
}
.kicker {
  font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .26em;
  color: rgba(255, 255, 255, .9); text-shadow: 1px 1px 0 rgba(0,0,0,.35);
}
.title {
  font-family: var(--font-impact); font-weight: 400; font-size: 64px; line-height: .92;
  letter-spacing: .035em; text-transform: uppercase; color: #fff;
  text-shadow: 3px 3px 0 var(--ink), 5px 6px 0 rgba(0,0,0,.3);
  -webkit-text-stroke: 1.5px var(--ink); paint-order: stroke fill;
  rotate: -2deg; transform-origin: left bottom;
}
.date {
  grid-column: 1 / -1; white-space: nowrap;
  display: inline-block; justify-self: start; margin: 12px 0 0 4px; padding: 3px 14px 3px 12px;
  background: var(--ink); color: var(--gold);
  font-family: var(--font-display); font-weight: 600; font-size: 13px; letter-spacing: .14em; text-transform: uppercase;
  transform: skew(-10deg); box-shadow: 3px 3px 0 rgba(0,0,0,.35);
}
.icon-btn {
  background: var(--ink); border: 2px solid var(--ink); color: var(--gold);
  box-shadow: 3px 4px 0 rgba(0,0,0,.4); border-radius: 14px;
}
.icon-btn:active { background: #1d0810; }
.earn-chip {
  background: var(--ink); border: 2px solid var(--ink);
  box-shadow: 3px 4px 0 rgba(0,0,0,.4);
}
.earn-k { font-family: var(--font-display); letter-spacing: .12em; color: #d9c0bd; }
.earn-amt { font-family: var(--font-impact); letter-spacing: .05em; }
.back-day { border: 3px solid var(--ink); box-shadow: 4px 5px 0 var(--deep); background: var(--card-2); }

/* ---------- comic-panel cards ---------- */
.hero, .tile {
  border: 3px solid var(--ink);
  background: linear-gradient(155deg, #3b101a 0%, #240a12 55%, #190710 100%);
  box-shadow: 5px 6px 0 var(--deep), inset 0 0 0 1.5px rgba(255,255,255,.1);
  --acc: #FF3B3B; --acc-soft: rgba(255,59,59,.2);
}
.hero.done, .tile.done { border-color: var(--ink); }
.hero > *, .tile > * { position: relative; z-index: 2; }
.hero::before, .tile::before {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: repeating-conic-gradient(from 188deg at 108% 108%, var(--acc-soft) 0 2.4deg, transparent 2.4deg 8.5deg);
  -webkit-mask-image: radial-gradient(circle at 108% 108%, #000 0%, rgba(0,0,0,.5) 45%, transparent 82%);
  mask-image: radial-gradient(circle at 108% 108%, #000 0%, rgba(0,0,0,.5) 45%, transparent 82%);
}
.hero::after, .tile::after {
  content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(rgba(255,255,255,.1) 1px, transparent 1.4px) 0 0 / 8px 8px;
  -webkit-mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
  mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
}
.tile:nth-child(odd) { rotate: -.7deg; }
.tile:nth-child(even) { rotate: .7deg; }
.hero { min-height: 214px; rotate: -.3deg; }
.hero-glow { display: none; }
.hero-name {
  font-family: var(--font-impact); font-weight: 400; font-size: 46px; line-height: .95; letter-spacing: .04em;
  text-transform: uppercase; color: #fff; text-shadow: 3px 3px 0 var(--ink);
}
.focus {
  display: inline-block; margin: 0 0 8px; padding: 2px 10px; background: var(--gold); color: var(--ink);
  font-family: var(--font-display); font-weight: 700; font-size: 11px; letter-spacing: .16em; transform: skew(-9deg);
}
.hero-sub { font-family: var(--font-display); font-weight: 600; letter-spacing: .06em; text-transform: uppercase; font-size: 13px; color: var(--text-2); }
.tile-name {
  font-family: var(--font-display); font-weight: 700; font-size: 20px; letter-spacing: .05em; text-transform: uppercase;
  text-shadow: 2px 2px 0 var(--ink);
}
.prog { font-family: var(--font-display); font-weight: 600; letter-spacing: .06em; color: var(--text-2); }
.tile-well, .hero-well { border: 2.5px solid var(--ink); box-shadow: 2px 3px 0 var(--ink); }
.bar { height: 10px; background: rgba(0,0,0,.45); border: 2px solid var(--ink); }

/* ---------- floating controls: reserved space, never over a card ---------- */
.app { padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 132px); }
.app::after {
  content: ""; position: fixed; left: 0; right: 0; bottom: 0; z-index: 29; pointer-events: none;
  height: calc(env(safe-area-inset-bottom, 0px) + 92px); max-width: 430px; margin: 0 auto;
  background: linear-gradient(180deg, rgba(18,4,10,0) 0, rgba(18,4,10,.93) 30px, #12040a 46px);
  border-bottom: 0;
}
.fab {
  background: linear-gradient(160deg, #FFE07A, #FFB800); color: var(--ink);
  border: 3px solid var(--ink); box-shadow: 3px 4px 0 var(--deep);
}
.extras-fab {
  background: linear-gradient(160deg, #ff5445, #c5081c); color: #fff;
  border: 3px solid var(--ink); box-shadow: 3px 4px 0 #5e0614;
  overflow: visible;
}
.extras-fab.open, .extras-fab:active { background: linear-gradient(160deg, #ff7a5c, #e10600); box-shadow: 1px 2px 0 #5e0614; }
.extras-menu { background: #1d0810; border: 3px solid var(--ink); box-shadow: 5px 6px 0 var(--deep); }
.extras-head { color: var(--gold); font-family: var(--font-display); letter-spacing: .16em; }
.badge { background: var(--gold); color: var(--ink); border-color: var(--ink); }

/* ---------- sheets ---------- */
.sheet { background: #1d0810; border: 3px solid var(--ink); border-bottom: none; box-shadow: 0 -5px 0 var(--deep), 0 -16px 50px rgba(40, 0, 8, .55); }
.sheet::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 7px; border-radius: 25px 25px 0 0; pointer-events: none;
  background: repeating-linear-gradient(135deg, #E10600 0 11px, #7d0a1d 11px 22px);
}
.sheet .handle { margin-top: 8px; background: rgba(255,255,255,.3); }
.sheet-title { font-family: var(--font-impact); font-weight: 400; font-size: 28px; letter-spacing: .05em; text-transform: uppercase; text-shadow: 2px 2px 0 var(--ink); }
.sheet-close { background: var(--ink); color: #fff; border: 2px solid var(--ink); box-shadow: 2px 3px 0 var(--deep); font-family: var(--font-display); text-transform: uppercase; letter-spacing: .08em; font-size: 13px; }
.row { border: 2.5px solid var(--ink); box-shadow: 3px 4px 0 rgba(179,6,27,.6); background: #2a0d15; }
.row.done { background: #3a1019; }
.row-label { font-family: var(--font-display); font-weight: 600; letter-spacing: .04em; }

/* ---------- punchy primary buttons ---------- */
.primary-btn, .spend-btn, .cal-go, .fd-go, .wk-go, .yt-go, .confirm-yes {
  background: linear-gradient(180deg, #ff5a49 0%, #d90a20 100%); color: #fff;
  border: 3px solid var(--ink); box-shadow: 0 5px 0 var(--ink), 0 0 22px rgba(225, 6, 0, .35);
  font-family: var(--font-display); font-weight: 700; text-transform: uppercase; letter-spacing: .1em;
  text-shadow: 1px 2px 0 rgba(0,0,0,.4);
}
.primary-btn:active, .spend-btn:active, .cal-go:active, .fd-go:active, .wk-go:active, .yt-go:active, .confirm-yes:active, .add-btn:active { translate: 0 4px; box-shadow: 0 1px 0 var(--ink); transform: none; }
.add-btn { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border: 3px solid var(--ink); box-shadow: 0 4px 0 var(--ink); font-family: var(--font-display); text-transform: uppercase; letter-spacing: .08em; }
.wk-go:disabled, .yt-go:disabled, .fd-go:disabled, .cal-go:disabled, .primary-btn:disabled { background: #2a1219; color: var(--text-3); box-shadow: 0 3px 0 var(--ink); text-shadow: none; translate: none; }
.yt-go.sure { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); text-shadow: none; }
.field, .cal-field, .composer input { background: #170509; border: 2.5px solid var(--ink); box-shadow: inset 0 2px 0 rgba(255,255,255,.05); }
.field:focus, .cal-field:focus, .composer input:focus { border-color: var(--gold); }

/* ---------- full-screen tops: red banners ---------- */
.fd-screen, .wk-screen, .cal-screen, .yt-screen {
  padding-top: 0;
  background-color: var(--bg);
  background-image: radial-gradient(130% 40% at 50% -6%, rgba(225, 6, 0, .3), transparent 60%), var(--dots);
  background-size: auto, 11px 11px;
}
.fd-top, .wk-top, .cal-top, .yt-top {
  position: relative; isolation: isolate; overflow: hidden; margin-bottom: 12px;
  padding-top: calc(env(safe-area-inset-top, 0px) + 14px); padding-bottom: 20px;
  background:
    linear-gradient(177.4deg, transparent calc(100% - 15px), var(--gold) calc(100% - 15px), var(--gold) calc(100% - 11px), transparent calc(100% - 11px)),
    repeating-conic-gradient(from 168deg at 100% -10%, rgba(255,255,255,.1) 0 2.4deg, transparent 2.4deg 9deg),
    linear-gradient(125deg, #ff4631 0%, #db0b22 45%, #7d0a1d 100%);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 11px), 0 100%);
}
.fd-top::before, .wk-top::before, .cal-top::before, .yt-top::before {
  content: ""; position: absolute; z-index: -1; top: 0; right: 0; width: 200px; height: 200px;
  background: var(--web) right top / 100% 100% no-repeat; opacity: .45; pointer-events: none;
}
.fd-top-mid h2, .wk-top-mid h2, .cal-top-mid h2, .yt-top-mid h2, .cal-title {
  font-family: var(--font-impact); font-weight: 400; font-size: 32px; letter-spacing: .05em; text-transform: uppercase; line-height: 1;
  color: #fff; text-shadow: 2px 3px 0 var(--ink); -webkit-text-stroke: 1px var(--ink); paint-order: stroke fill;
}
.fd-top-mid p, .wk-top-mid p, .cal-top-mid p, .yt-top-mid p { color: rgba(255,255,255,.88); font-family: var(--font-display); font-weight: 600; letter-spacing: .14em; text-transform: uppercase; font-size: 11px; }
.fd-back, .wk-back, .yt-back, .cal-back, .cal-reset {
  background: var(--ink); color: #fff; border: 2px solid var(--ink); box-shadow: 2px 3px 0 rgba(0,0,0,.4);
  font-family: var(--font-display); font-weight: 600; text-transform: uppercase; letter-spacing: .08em; font-size: 13px;
}
.wk-progress { background: rgba(0,0,0,.5); border: 2px solid var(--ink); height: 10px; }
.wk-progress span { background: linear-gradient(90deg, #FFC83D, #FF6A3D); }

/* panels on feature screens */
.wk-card, .fd-hero, .fd-slot, .cal-card, .stat, .led, .fd-item, .fd-preset, .wk-hist-item, .wk-stat {
  border: 2.5px solid var(--ink);
  background: linear-gradient(155deg, #34101a 0%, #220a12 100%);
  box-shadow: 4px 5px 0 rgba(179, 6, 27, .75);
}
.fd-hero { background: linear-gradient(155deg, #4a1220 0%, #260a13 100%); }
.fd-slot, .fd-item, .fd-preset, .wk-hist-item { box-shadow: 3px 4px 0 rgba(179, 6, 27, .6); }
.cal-row.cur .cal-card { box-shadow: 4px 5px 0 var(--gold); }
.wk-card-title, .fd-slot-num, .fd-label, .cal-time, .wk-ss-label { font-family: var(--font-display); letter-spacing: .05em; }
.cal-seg, .wk-seg { border: 2.5px solid var(--ink); background: #170509; box-shadow: 2px 3px 0 var(--deep); }
.cal-seg button.on, .wk-seg button.on { background: linear-gradient(180deg, #ff5a49, #d90a20); color: #fff; }

/* ---------- Lock the Yart + flame power-up ---------- */
.yt-bar {
  position: relative; overflow: visible; border: 3px solid var(--ink); border-radius: 20px; padding: 10px 10px 10px 6px;
  background: linear-gradient(155deg, #3b101a 0%, #1f0810 100%);
  box-shadow: 5px 6px 0 var(--deep);
}
.yt-bar.on { background: linear-gradient(155deg, #6a1420 0%, #22091a 100%); box-shadow: 5px 6px 0 var(--gold); }
.yt-bar.off { border-color: var(--ink); box-shadow: 5px 6px 0 #5e0614; }
.yt-ico { width: 56px; height: 62px; background: none; border-radius: 0; color: inherit; }
.yt-bar.off .yt-ico { background: none; }
.yt-copy b { font-family: var(--font-display); font-weight: 700; font-size: 17px; letter-spacing: .08em; text-transform: uppercase; text-shadow: 2px 2px 0 var(--ink); }
.yt-copy em { font-family: var(--font-display); font-weight: 600; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #f0cbc8; }
.yt-toggles button {
  height: 42px; border: 2.5px solid var(--ink); border-radius: 12px; background: #2f1019; color: #f1d7d4; box-shadow: 0 4px 0 var(--ink);
  font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase;
}
.yt-toggles button.on { background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border-color: var(--ink); }
.yt-toggles button.off { background: linear-gradient(180deg, #ff5a49, #c5081c); color: #fff; border-color: var(--ink); }
.yt-toggles button:active { translate: 0 3px; box-shadow: 0 1px 0 var(--ink); transform: none; }
.yt-toggles.slim button { height: 34px; font-size: 12px; box-shadow: 0 3px 0 var(--ink); }

.yt-flame { position: relative; display: inline-flex; align-items: center; justify-content: center; transform-origin: 50% 92%;
  filter: drop-shadow(0 0 calc(var(--fs, .5) * 11px) var(--fa, #f60)) drop-shadow(0 3px 0 rgba(0,0,0,.45));
  animation: flame-flick 1.25s ease-in-out infinite alternate; }
.yt-flame.t0 { animation: none; filter: drop-shadow(0 3px 0 rgba(0,0,0,.45)); }
.yt-flame.t4, .yt-flame.t5 { animation-duration: .8s; }
.yt-flame-core { transform-origin: 50% 90%; animation: core-flick .7s ease-in-out infinite alternate; }
@keyframes flame-flick { 0% { transform: scale(1, 1) rotate(-1.5deg); } 50% { transform: scale(1.05, .97) rotate(1.2deg); } 100% { transform: scale(.97, 1.06) rotate(-.6deg); } }
@keyframes core-flick { from { transform: scale(1); } to { transform: scale(.92, 1.06); } }
.yt-flame-n {
  position: absolute; left: 0; right: 0; bottom: 15%; text-align: center; line-height: 1;
  font-family: var(--font-impact); font-weight: 400; font-size: calc(var(--sz, 44px) * .46); color: #fff; letter-spacing: .02em;
  -webkit-text-stroke: calc(var(--sz, 44px) * .07) var(--ink); paint-order: stroke fill; text-shadow: 0 2px 0 var(--ink);
}
.yt-spark { position: absolute; width: 6px; height: 6px; background: var(--fa); border: 1.5px solid var(--ink); transform: rotate(45deg); opacity: 0; animation: spark-up 1.7s ease-out infinite; }
.yt-spark.s1 { left: 6%; bottom: 40%; }
.yt-spark.s2 { right: 4%; bottom: 52%; animation-delay: .6s; }
.yt-spark.s3 { left: 40%; bottom: 80%; animation-delay: 1.1s; width: 7px; height: 7px; }
@keyframes spark-up { 0% { opacity: 0; transform: translateY(6px) rotate(45deg) scale(.6); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(-34px) rotate(45deg) scale(1); } }

/* achievements: manga captions + bounty posters */
.yt-sec {
  display: inline-block; margin: 24px 4px 12px; padding: 2px 14px 3px 12px; background: var(--gold); color: var(--ink);
  font-family: var(--font-impact); font-size: 22px; letter-spacing: .08em; text-transform: uppercase;
  border: 2.5px solid var(--ink); box-shadow: 3px 3px 0 var(--deep); transform: skew(-8deg);
}
.yt-sec-note { color: var(--text-2); }
.yt-hero { background: none; border: 0; box-shadow: none; padding: 6px 0 0; }
.yt-poster-wrap { filter: drop-shadow(5px 7px 0 var(--ink)); animation: land 700ms var(--spring) 140ms backwards; }
.yt-poster, .yt-ach {
  position: relative; color: #3a1f10;
  background:
    var(--paper),
    radial-gradient(130% 110% at 50% 40%, #f7e8bd 0%, #edd49b 58%, #cf9f58 100%);
  box-shadow: inset 0 0 34px rgba(120, 66, 16, .55);
}
.yt-poster {
  padding: 22px 16px 28px; text-align: center; border: 3px solid #5b3418;
  clip-path: polygon(0 0, 100% 0, 100% 96.5%, 94% 99%, 88% 96.5%, 82% 99%, 76% 96.5%, 70% 99%, 64% 96.5%, 58% 99%, 52% 96.5%, 46% 99%, 40% 96.5%, 34% 99%, 28% 96.5%, 22% 99%, 16% 96.5%, 10% 99%, 4% 96.5%, 0 99%);
  rotate: -1deg;
}
.yt-nail { position: absolute; top: 9px; width: 11px; height: 11px; border-radius: 50%; z-index: 2; background: radial-gradient(circle at 35% 30%, #f1f1f1, #5b5b5b); box-shadow: 1px 2px 0 rgba(0,0,0,.45); }
.yt-nail.l { left: 12px; } .yt-nail.r { right: 12px; }
.yt-poster-k { margin: 0; font-family: var(--font-impact); font-size: 68px; line-height: .9; letter-spacing: .14em; color: #3a1f10; text-indent: .14em; }
.yt-poster-s { margin: 4px 0 10px; font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: #6b4524; }
.yt-poster-mid { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 4px 0 6px; padding: 10px 8px; border: 2.5px solid #5b3418; background: rgba(255, 240, 200, .45); }
.yt-poster-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; text-align: center; }
.yt-poster-nums b { display: block; font-family: var(--font-impact); font-weight: 400; font-size: 52px; line-height: 1; letter-spacing: .04em; color: #a30f22; text-shadow: 2px 2px 0 rgba(58,31,16,.25); }
.yt-poster-nums span { display: block; font-family: var(--font-display); font-weight: 700; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: #6b4524; }
.yt-poster-bounty { margin: 10px 0 0; font-family: var(--font-impact); font-size: 52px; line-height: 1; letter-spacing: .06em; color: #3a1f10; }
.yt-poster-bounty small { display: block; font-family: var(--font-display); font-weight: 700; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: #8b1020; margin-bottom: 2px; }
.yt-poster-rec { margin: 6px 0 0; font-family: var(--font-display); font-weight: 600; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: #6b4524; }
.yt-hero-sub { color: var(--text-2); margin-top: 16px; }

.yt-ach { border: 3px solid #5b3418; border-radius: 6px; padding: 26px 14px 16px; margin-bottom: 16px; box-shadow: inset 0 0 34px rgba(120,66,16,.55), 5px 7px 0 var(--ink); rotate: .6deg; animation: rise 560ms var(--spring) backwards; }
.yt-ach.open { border-color: #b8862b; box-shadow: inset 0 0 34px rgba(120,66,16,.45), 0 0 0 3px var(--gold), 5px 7px 0 var(--ink), 0 0 30px rgba(255,200,61,.4); }
.yt-ach-top { position: absolute; top: -14px; left: 50%; transform: translateX(-50%) skew(-8deg); }
.yt-wanted { display: inline-block; padding: 2px 16px; background: var(--deep); color: #fff; border: 2.5px solid var(--ink); box-shadow: 3px 3px 0 var(--ink); font-family: var(--font-impact); font-size: 20px; letter-spacing: .14em; }
.yt-ach.open .yt-wanted { background: var(--gold); color: var(--ink); }
.yt-ach .yt-nail { top: 8px; }
.yt-ach-h { align-items: center; gap: 12px; justify-content: flex-start; }
.yt-emblem { width: 66px; height: 66px; flex-shrink: 0; filter: drop-shadow(2px 3px 0 rgba(58,31,16,.5)); }
.yt-ach-h h3 { font-family: var(--font-display); font-weight: 700; font-size: 18px; text-transform: uppercase; letter-spacing: .04em; color: #3a1f10; }
.yt-ach-h p { color: #5a3a1e; font-weight: 500; }
.yt-bounty-row { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 6px 10px; border-top: 2px dashed #8b5e2b; border-bottom: 2px dashed #8b5e2b; }
.yt-bounty-row > span:first-child { font-family: var(--font-display); font-weight: 700; font-size: 11px; letter-spacing: .24em; text-transform: uppercase; color: #8b1020; }
.yt-bounty-row b { flex: 1; font-family: var(--font-impact); font-weight: 400; font-size: 32px; letter-spacing: .06em; color: #3a1f10; line-height: 1.05; }
.yt-ach .yt-badge { background: var(--ink); color: #f2d58a; border: 0; font-family: var(--font-display); }
.yt-ach .yt-badge.ok { background: var(--deep); color: #fff; }
.yt-ach .yt-prog-top span { color: #6b4524; font-weight: 700; }
.yt-ach .yt-prog-top b { color: #3a1f10; font-family: var(--font-display); }
.yt-ach .yt-prog-note { color: #6b4524; font-weight: 600; }
.yt-prog-bar { border: 2.5px solid var(--ink); height: 14px; background: rgba(58,31,16,.2); }
.yt-prog-bar span { background: repeating-linear-gradient(135deg, #E10600 0 8px, #b3061b 8px 16px); }
.yt-prog-bar.trail { position: relative; height: 26px; margin: 4px 7px 0; overflow: visible; border: 0; background: none; }
.yt-prog-bar.trail::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 0; border-top: 3px dashed #8b5e2b; transform: translateY(-50%); }
.yt-prog-bar.trail > span { display: none; }
.yt-stop { position: absolute; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: #efdcaa; border: 2.5px solid #5b3418; font-style: normal; }
.yt-stop.on { background: #E10600; border-color: var(--ink); box-shadow: 0 0 0 2px rgba(225,6,0,.25); }
.yt-stop.end { width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 6px; background: var(--gold); border-color: var(--ink); color: #a30f22; font-family: var(--font-impact); font-size: 18px; line-height: 21px; text-align: center; transform: rotate(8deg); }
.yt-hrow { border: 2.5px solid var(--ink); background: linear-gradient(155deg, #34101a, #220a12); box-shadow: 3px 4px 0 rgba(179, 6, 27, .6); }
.yt-hrow.on { box-shadow: 3px 4px 0 var(--gold); }
.yt-hday b { font-family: var(--font-display); letter-spacing: .05em; text-transform: uppercase; }
.yt-top-r { min-width: 62px; }

/* ---------- calendar chrome ---------- */
.cal-row.cur .cal-card, .cal-now-t, .cal-now-line span, .cal-row.cur .cal-time { color: var(--gold); }

/* calendar toolbar (list only) */
.cal-bar { display: flex; align-items: center; gap: 10px; margin: 6px 16px 8px; flex-shrink: 0; }
.cal-bar .cal-seg { flex: 1; margin: 0; }
.cal-seg button { position: relative; font-family: var(--font-display); font-weight: 700; text-transform: uppercase; letter-spacing: .1em; font-size: 13px; color: #d9c0bd; }
.cal-today-dot { position: absolute; top: 5px; right: 9px; width: 7px; height: 7px; border-radius: 50%; background: var(--gold); border: 1.5px solid var(--ink); }
.cal-yart { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; height: 42px; padding: 0 12px; border-radius: 12px; background: var(--ink); border: 2.5px solid var(--gold); color: var(--gold); box-shadow: 2px 3px 0 var(--deep); }
.cal-yart b { color: #fff; font-family: var(--font-impact); font-weight: 400; font-size: 20px; letter-spacing: .04em; line-height: 1; }
.cal-yart:active { transform: scale(.94); }
.cal-addpill { display: inline-flex; align-items: center; gap: 5px; height: 36px; padding: 0 12px 0 9px; border-radius: 12px; background: linear-gradient(180deg, #FFE07A, #FFB800); color: var(--ink); border: 2.5px solid var(--ink); box-shadow: 0 3px 0 var(--ink); font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; }
.cal-addpill svg { width: 15px; height: 15px; }
.cal-addpill:active { translate: 0 2px; box-shadow: 0 1px 0 var(--ink); }

/* ---------- celebration ---------- */
.cele-overlay {
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 70, 40, .42), transparent 46%),
    repeating-conic-gradient(from 0deg at 50% 44%, rgba(255,255,255,.1) 0 3deg, transparent 3deg 10deg),
    rgba(18, 2, 6, .86);
}
.cele-title {
  font-family: var(--font-impact); font-weight: 400; font-size: 72px; letter-spacing: .05em; line-height: .95; text-transform: uppercase; color: #FFD23F;
  text-shadow: 4px 4px 0 var(--ink), 7px 8px 0 #B3061B; -webkit-text-stroke: 2px var(--ink); paint-order: stroke fill; rotate: -3deg;
}
.cele-sub { font-family: var(--font-display); font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #fff; }
.cele-streak { font-family: var(--font-impact); font-size: 22px; letter-spacing: .1em; color: var(--gold); text-shadow: 2px 2px 0 var(--ink); }

/* ---------- toast ---------- */
.toast, .cal-toast, .fd-toast, .yt-toast {
  background: var(--gold); color: var(--ink); border: 3px solid var(--ink); box-shadow: 3px 4px 0 var(--deep);
  font-family: var(--font-display); font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .header::before { transform: none; }
  .yt-flame, .yt-flame-core, .yt-spark { animation: none !important; }
  .yt-spark { display: none; }
  button:not(:disabled):active { scale: .98; }
}

/* ---------- in-app "Reduce motion" setting (mirrors the OS preference) ---------- */
html.rm *, html.rm *::before, html.rm *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
html.rm .header::before { transform: none; }
html.rm .yt-flame, html.rm .yt-flame-core, html.rm .yt-spark { animation: none !important; }
html.rm .yt-spark { display: none; }

/* ---------- Lock the Yart: padlock button ---------- */
.yt-toggles button.yt-lockbtn { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; gap: 8px; isolation: isolate; }
.yt-lk { position: relative; display: inline-flex; width: 22px; height: 24px; flex-shrink: 0; }
.yt-lk svg { overflow: visible; display: block; }
.yt-lk-sh { stroke: #c9a9a6; transform-box: fill-box; transform-origin: 100% 100%; transform: translateY(-3.5px) rotate(24deg); transition: transform 260ms cubic-bezier(.3,1.6,.5,1), stroke 200ms; }
.yt-lk-body { fill: #4a1822; stroke: #c9a9a6; transition: fill 200ms, stroke 200ms; }
.yt-lk-hole { stroke: #c9a9a6; }
.yt-lk-ring { position: absolute; left: 50%; top: 62%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; border: 3px solid #fff3b0; opacity: 0; pointer-events: none; }
.yt-lk-t { position: relative; }
.yt-lk-shine { position: absolute; inset: -2px; z-index: -1; pointer-events: none; opacity: 0;
  background: linear-gradient(105deg, transparent 30%, rgba(255,255,255,.85) 46%, rgba(255,255,255,.1) 56%, transparent 70%); transform: translateX(-120%); }
.yt-lk-sp { position: absolute; left: 30%; top: 50%; width: 6px; height: 6px; margin: -3px; background: #FFF3B0; border: 1.5px solid #0a0103; rotate: 45deg; opacity: 0; pointer-events: none; }

/* locked: closed padlock, gold body, steady glow */
.yt-toggles button.yt-lockbtn.on { box-shadow: 0 4px 0 var(--ink), 0 0 18px rgba(255, 200, 61, .55), inset 0 0 0 2px rgba(255,255,255,.35); }
.yt-lockbtn.on .yt-lk-sh { stroke: #0a0103; transform: none; }
.yt-lockbtn.on .yt-lk-body { fill: #E10600; stroke: #0a0103; }
.yt-lockbtn.on .yt-lk-hole { stroke: #FFE27A; }
.yt-lockbtn.on .yt-lk-t { letter-spacing: .16em; }
.yt-bar.on .yt-toggles button.yt-lockbtn.on { animation: yt-lk-glow 2.6s ease-in-out infinite alternate; }
@keyframes yt-lk-glow { from { box-shadow: 0 4px 0 var(--ink), 0 0 10px rgba(255, 200, 61, .35), inset 0 0 0 2px rgba(255,255,255,.3); } to { box-shadow: 0 4px 0 var(--ink), 0 0 22px rgba(255, 200, 61, .75), inset 0 0 0 2px rgba(255,255,255,.45); } }

/* the snap: shackle slams shut, body thunks, ring + sparks + shine */
.yt-lockbtn.snap { animation: yt-lk-btn 520ms cubic-bezier(.2,1.4,.4,1) both, yt-lk-glow 2.6s ease-in-out 520ms infinite alternate !important; }
@keyframes yt-lk-btn { 0% { scale: 1; } 18% { scale: .9; } 45% { scale: 1.07; } 70% { scale: .98; } 100% { scale: 1; } }
.yt-lockbtn.snap .yt-lk-sh { animation: yt-lk-shut 420ms cubic-bezier(.5,0,.4,1.6) both; }
@keyframes yt-lk-shut { 0% { transform: translateY(-5px) rotate(24deg); } 45% { transform: translateY(-6px) rotate(0deg); } 70% { transform: translateY(1.6px); } 100% { transform: none; } }
.yt-lockbtn.snap .yt-lk { animation: yt-lk-thunk 520ms cubic-bezier(.2,1.6,.4,1) 180ms both; }
@keyframes yt-lk-thunk { 0% { transform: none; } 35% { transform: scale(1.35) rotate(-8deg); } 70% { transform: scale(.95) rotate(3deg); } 100% { transform: none; } }
.yt-lockbtn.snap .yt-lk-ring { animation: yt-lk-ring 620ms ease-out 230ms both; }
@keyframes yt-lk-ring { 0% { opacity: 1; transform: scale(.4); } 100% { opacity: 0; transform: scale(5.5); } }
.yt-lockbtn.snap .yt-lk-shine { animation: yt-lk-shine 700ms ease-out 260ms both; }
@keyframes yt-lk-shine { 0% { opacity: 1; transform: translateX(-120%); } 100% { opacity: 1; transform: translateX(120%); } }
.yt-lockbtn.snap .yt-lk-sp { animation: yt-lk-sp 640ms cubic-bezier(.2,.8,.3,1) 240ms both; }
.yt-lk-sp.a { --dx: -26px; --dy: -22px; } .yt-lk-sp.b { --dx: 30px; --dy: -20px; } .yt-lk-sp.c { --dx: -22px; --dy: 18px; } .yt-lk-sp.d { --dx: 34px; --dy: 16px; }
@keyframes yt-lk-sp { 0% { opacity: 1; transform: translate(0,0) scale(.4); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.1); } }
.yt-lockbtn.snap .yt-lk-t { animation: yt-lk-word 520ms cubic-bezier(.2,1.5,.4,1) 200ms both; }
@keyframes yt-lk-word { 0% { opacity: .2; transform: translateX(-6px) scale(.8); } 100% { opacity: 1; transform: none; } }
html.rm .yt-lockbtn.snap, html.rm .yt-lockbtn.snap * { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .yt-lockbtn.snap, .yt-lockbtn.snap * { animation: none !important; } }

/* === v30 Celestial Obsidian & Starlight Gold Re-Theme === */
:root {
  --bg: #070914 !important;
  --bg-elev: #0E1326 !important;
  --card: #11172D !important;
  --card-2: #18203D !important;
  --line: rgba(255, 255, 255, .1) !important;
  --line-strong: rgba(255, 214, 120, .32) !important;
  --text: #F7F5EE !important;
  --text-2: #B8C2DC !important;
  --text-3: #7A86A8 !important;
  --red: #F06464 !important;
  --crimson: #1E2848 !important;
  --accent: #FFD166 !important;
  --gold: #FFD166 !important;
  --ink: #070914 !important;
  --deep: #C98A1A !important;
  --green: #4ADE80 !important;
  --shadow: 0 18px 44px rgba(0, 0, 0, .55) !important;
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  --font-impact: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  --dots: none !important;
  --web: none !important;
}
html, body, #root {
  background: #070914 !important;
  background-image: none !important;
  color: #F7F5EE !important;
}
.app { padding: 0 !important; max-width: none !important; }
.app::after { display: none !important; content: none !important; }
button:not(:disabled):active { scale: .97 !important; }
.st-node:not(:disabled):active { scale: 1 !important; }
.sheet, .fd-screen, .wk-screen, .cal-screen, .yt-screen {
  background: #0B1022 !important;
  border-color: rgba(255, 214, 120, .2) !important;
  color: #F7F5EE !important;
}
.sheet-title, .fd-title, .wk-title, .cal-title, .yt-title {
  font-family: var(--font-display) !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
  color: #FFFDF7 !important;
}
.row, .fd-card, .wk-card, .cal-card, .yt-card {
  background: rgba(20, 28, 56, .78) !important;
  border-color: rgba(255, 255, 255, .1) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .35) !important;
}
`});function gn(t){return(0,K.jsxs)("button",{className:"row st-row"+(t.disabled?" st-off":""),role:"switch","aria-checked":t.on,disabled:t.disabled,"data-nosfx":"",onClick:()=>{t.onChange(!t.on),window.setTimeout(()=>j(t.on?"undo":"toggle"),30)},children:[(0,K.jsxs)("span",{className:"row-label",children:[t.label,t.note?(0,K.jsx)("span",{className:"row-note",children:t.note}):null]}),(0,K.jsx)("span",{className:"st-sw"+(t.on?" on":""),"aria-hidden":"true",children:(0,K.jsx)("i",{})})]})}function oy(t){let e=zb();return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{className:"st-sec",children:"Sound"}),(0,K.jsx)(gn,{on:e.sound,label:"Sound effects",note:"Comic hits, boings and clicks",onChange:a=>Le({sound:a})}),(0,K.jsxs)("div",{className:"row st-row st-vol"+(e.sound?"":" st-off"),children:[(0,K.jsxs)("span",{className:"row-label",children:["Volume ",(0,K.jsxs)("span",{className:"st-pct",children:[Math.round(e.volume*100),"%"]})]}),(0,K.jsx)("input",{type:"range",min:0,max:100,step:5,value:Math.round(e.volume*100),disabled:!e.sound,"aria-label":"Volume",onChange:a=>Le({volume:Number(a.target.value)/100}),onPointerUp:()=>j("boing"),onKeyUp:()=>j("tick")})]}),(0,K.jsx)(gn,{on:e.silentMode,disabled:!e.sound&&!e.bgMusic,label:"Play on silent",note:"Paused for now: on iPhone that mode stops Apple Music. Sounds mix with your music instead, and the ringer switch can mute them",onChange:a=>Le({silentMode:a})}),(0,K.jsxs)("button",{className:"row st-row"+(e.sound?"":" st-off"),disabled:!e.sound,"data-nosfx":"",onClick:()=>j("pow"),children:[(0,K.jsxs)("span",{className:"row-label",children:["Test sound",(0,K.jsx)("span",{className:"row-note",children:"Tap for a POW"})]}),(0,K.jsx)("span",{className:"st-pill",children:"Play"})]}),(0,K.jsx)(gn,{on:e.bgMusic,label:"Background music",note:"Chill music while the app is open",onChange:a=>Le({bgMusic:a})}),(0,K.jsxs)("div",{className:"row st-row st-vol"+(e.bgMusic?"":" st-off"),children:[(0,K.jsxs)("span",{className:"row-label",children:["Background volume ",(0,K.jsxs)("span",{className:"st-pct",children:[Math.round(e.bgVolume*100),"%"]})]}),(0,K.jsx)("input",{type:"range",min:0,max:100,step:5,value:Math.round(e.bgVolume*100),disabled:!e.bgMusic,"aria-label":"Background volume",onChange:a=>Le({bgVolume:Number(a.target.value)/100})})]}),(0,K.jsx)("p",{className:"st-sec",children:"Feel"}),(0,K.jsx)(gn,{on:e.haptics,label:"Haptics",note:"Small vibrations on taps (where supported)",onChange:a=>Le({haptics:a})}),(0,K.jsx)(gn,{on:e.bursts,label:"Comic bursts",note:"POW! BAM! pop-ups when you check things off",onChange:a=>Le({bursts:a})}),(0,K.jsx)(gn,{on:e.reduceMotion,label:"Reduce motion",note:"Calmer animations and no screen shake",onChange:a=>Le({reduceMotion:a})}),(0,K.jsx)("p",{className:"st-sec",children:"Morning intro"}),(0,K.jsx)(gn,{on:e.intro,label:"Play morning intro",note:"Once a day, on first open",onChange:a=>Le({intro:a})}),(0,K.jsxs)("div",{className:"row st-row"+(e.intro?"":" st-off"),children:[(0,K.jsxs)("span",{className:"row-label",children:["Starts at",(0,K.jsx)("span",{className:"row-note",children:"Earliest time it can play"})]}),(0,K.jsxs)("span",{className:"st-step",children:[(0,K.jsx)("button",{"aria-label":"Earlier",disabled:!e.intro||e.introHour<=3,onClick:()=>Le({introHour:Math.max(3,e.introHour-1)}),children:"\u2212"}),(0,K.jsx)("b",{children:qk(e.introHour)}),(0,K.jsx)("button",{"aria-label":"Later",disabled:!e.intro||e.introHour>=12,onClick:()=>Le({introHour:Math.min(12,e.introHour+1)}),children:"+"})]})]}),(0,K.jsx)(gn,{on:e.music,disabled:!e.sound,label:"Intro music",note:"Original hype track",onChange:a=>Le({music:a})}),(0,K.jsx)(gn,{on:e.voice,disabled:!e.sound,label:"Intro voice",note:"Narrator reads each screen",onChange:a=>Le({voice:a})}),(0,K.jsxs)("button",{className:"row st-row",onClick:t.onReplayIntro,children:[(0,K.jsxs)("span",{className:"row-label",children:["Replay intro now",(0,K.jsx)("span",{className:"row-note",children:"Watch today's intro again"})]}),(0,K.jsx)("span",{className:"st-pill",children:"\u25B6"})]})]})}var K,qk,ry,sy=Ue(()=>{dn();$n();K=xt(te());qk=t=>(t%12||12)+":00 "+(t>=12?"PM":"AM");ry=`
.st-sec { margin: 10px 2px -2px; font-family: var(--font-impact, "Bangers"); font-size: 19px; letter-spacing: .12em; text-transform: uppercase; color: var(--gold, #FFC83D); text-shadow: 2px 2px 0 #0a0103; }
.st-row, .st-sec { flex-shrink: 0; }
.st-row { min-height: 58px; }
.st-row.st-off { opacity: .45; }
.st-sw { flex-shrink: 0; position: relative; width: 52px; height: 30px; border-radius: 99px; background: #0a0103; border: 2.5px solid #0a0103; box-shadow: inset 0 0 0 2px rgba(255,255,255,.12); transition: background 180ms; }
.st-sw i { position: absolute; top: 2px; left: 2px; width: 22px; height: 22px; border-radius: 50%; background: #9a8b8e; transition: transform 220ms cubic-bezier(.3,1.6,.5,1), background 180ms; }
.st-sw.on { background: linear-gradient(180deg, #ff5a49, #d90a20); }
.st-sw.on i { transform: translateX(22px); background: #FFE27A; box-shadow: 0 0 10px rgba(255,210,63,.8); }
.st-vol { flex-direction: column; align-items: stretch; gap: 4px; height: auto; }
.st-vol .row-label { flex: none; }
.st-pct { color: var(--gold, #FFC83D); margin-left: 6px; font-family: var(--font-impact, "Bangers"); letter-spacing: .06em; }
.st-vol input[type=range] { flex: 1; width: 100%; height: 32px; accent-color: #E10600; }
.st-pill { flex-shrink: 0; padding: 6px 14px; border: 2.5px solid #0a0103; border-radius: 10px; background: var(--gold, #FFC83D); color: #0a0103; font-family: var(--font-display, "Oswald"); font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 13px; box-shadow: 2px 3px 0 #0a0103; }
.st-step { flex-shrink: 0; display: flex; align-items: center; gap: 8px; }
.st-step b { min-width: 74px; text-align: center; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 20px; letter-spacing: .05em; color: #fff; }
.st-step button { width: 36px; height: 36px; border-radius: 10px; background: #0a0103; color: #fff; border: 2px solid #0a0103; box-shadow: 2px 3px 0 #B3061B; font-size: 20px; font-weight: 700; line-height: 1; }
.st-step button:disabled { opacity: .4; }
.st-step button:active { transform: scale(.92); }
`});function Qk(t=new Date){try{localStorage.setItem(Gk,JSON.stringify({v:1,last:al(t)}))}catch{}}function dy(t){let e=t.split("-").map(a=>parseInt(a,10));return new Date(e[0],e[1]-1,e[2])}function Xk(t=new Date){let e=dy(uy).getTime(),a=new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();return Math.max(1,Math.round((a-e)/864e5)+1)}function Kk(){let t=dy(uy);return t.setDate(t.getDate()+Zi-1),t.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}function cy(t){let[e,a]=t.split(":").map(Number);return(e%12||12)+":"+Vk(a)+" "+(e>=12?"PM":"AM")}function Zk(t=new Date){let e;try{let o=S0(),r=t.getDay();e=r===0||r===6?o.weekend:o.weekday}catch{return[]}let a=o=>{let r=o.time||o.anchor;if(r){let[s,c]=String(r).split(":").map(Number);return s*60+c}return o.period==="morning"?480:o.period==="evening"?1170:o.period==="night"?1260:1439},n=o=>{let r=(o.label||"").toLowerCase();return/prompt/.test(r)?99:o.habit==="gym"?0:/cart unlock|unlock/.test(r)?1:/clock in/.test(r)?2:o.habit==="steps"||/steps/.test(r)?3:/lock the cart|lock the box|set tomorrow/.test(r)?4:/sober|active/.test(r)?5:9},l=e.filter(o=>n(o)<9).sort((o,r)=>n(o)-n(r)).slice(0,4).sort((o,r)=>a(o)-a(r)),i=Xi(t.getDay());return l.map(o=>({time:o.time?cy(o.time):o.period==="morning"?"Morning":o.period==="evening"?"Evening":o.period==="night"?"Night":o.anchor?cy(o.anchor):"",title:o.habit==="gym"&&i?"Gym \xB7 "+i.title:o.label}))}function Jk(t,e=new Date){let a=new Date(e.getFullYear(),e.getMonth(),e.getDate()),n=i=>al(i);t[n(a)]&&t[n(a)].gym||a.setDate(a.getDate()-1);let l=0;for(;t[n(a)]&&t[n(a)].gym&&l<1e3;)l++,a.setDate(a.getDate()-1);return l}function t3({text:t,n:e,cursor:a}){let n=t.slice(0,e),l=Wk.map(s=>{let c=t.indexOf(s);return[c,c+s.length]}).filter(s=>s[0]>=0),i=[],o=0;return l.sort((s,c)=>s[0]-c[0]).forEach(([s,c],g)=>{s>n.length||(s>o&&i.push((0,U.jsx)("span",{children:n.slice(o,s)},"p"+g)),i.push((0,U.jsx)("mark",{className:"cs-mark",children:n.slice(s,Math.min(c,n.length))},"m"+g)),o=Math.min(c,n.length))}),o<n.length&&i.push((0,U.jsx)("span",{children:n.slice(o)},"tail")),(0,U.jsxs)("p",{className:"cs-typed","aria-label":t,children:[i,a?(0,U.jsx)("i",{className:"cs-cursor"}):null]})}function py(t){let e=(0,Lt.useMemo)(()=>new Date,[]),a=(0,Lt.useMemo)(()=>va(),[]),n=(0,Lt.useMemo)(()=>Xk(e),[e]),l=al(e),i=(0,Lt.useMemo)(()=>Ll(t.yart.marks,l),[t.yart,l]),o=(0,Lt.useMemo)(()=>Jk(t.days,e),[t.days,e]),r=(0,Lt.useMemo)(()=>Zk(e),[e]),s=e.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}),[c,g]=(0,Lt.useState)(()=>!Te().sound||u0());(0,Lt.useEffect)(()=>{if(c)return;let M=window.setInterval(()=>{u0()&&g(!0)},200);return()=>window.clearInterval(M)},[c]);let[h,u]=(0,Lt.useState)(1),[b,S]=(0,Lt.useState)(0),[C,E]=(0,Lt.useState)(!1),[p,f]=(0,Lt.useState)(0),m=(0,Lt.useRef)(!1),v=(0,Lt.useRef)([]),T=(0,Lt.useRef)(0),A=(0,Lt.useRef)(null),k=(0,Lt.useRef)([]),z=()=>{A.current&&A.current.stop(),A.current=null,k.current.forEach(M=>M.stop()),k.current=[]},O=()=>{m.current||(m.current=!0,v.current.forEach(M=>window.clearTimeout(M)),v.current=[],z(),u(7),window.setTimeout(()=>t.onDone(),520))};(0,Lt.useEffect)(()=>(t.replay||Qk(e),d0(!0),()=>{v.current.forEach(M=>window.clearTimeout(M)),v.current=[],z(),d0(!1)}),[]),(0,Lt.useEffect)(()=>{if(!c)return;let M=(W,rt)=>{v.current.push(window.setTimeout(rt,W))},Q=()=>{a||f(W=>W+1)},ct=Te(),q=Hb();A.current=q,ct.sound&&ct.voice&&Pk.forEach(W=>{if(W.when==="streak"&&i<=0)return;let rt=Yb($k+W.file);M(W.at,()=>{rt.then(It=>{if(m.current||!It)return;let Mt=jb(It,1);Mt&&(k.current.push(Mt),q&&(q.duck(!0),window.setTimeout(()=>q.duck(!1),It.duration*1e3+150)))})})}),j("whoosh"),M(320,()=>j("slam")),M(Jt.b2,()=>{u(2),j("whooshBack")}),M(Jt.b3-900,()=>j("riser")),M(Jt.b3,()=>{u(3),Q(),j("slam"),q&&q.phase(1)}),M(Jt.b3+720,()=>j("thwack")),M(Jt.b4,()=>{u(4),j("whoosh")}),M(Jt.b4+500,()=>j("riser")),M(Jt.b4+1600,()=>j("coin")),M(Jt.b5,()=>{u(5),Q(),j("boing")}),M(Jt.b5+320,()=>j("chime")),M(Jt.b6-1100,()=>j("riser")),M(Jt.b6,()=>{u(6),Q(),j("pow"),q&&q.phase(2)}),M(Jt.b6+360,()=>j("slam")),r.forEach((W,rt)=>M(Jt.b6+650+rt*260,()=>j("thwack"))),M(Jt.end-700,()=>j("fanfare")),M(2e3,()=>E(!0)),M(Jt.end,O)},[c]),(0,Lt.useEffect)(()=>{if(!c)return;if(a){S(Mc.length);return}let M=0,Q=window.setTimeout(()=>{M=window.setInterval(()=>{S(ct=>ct>=Mc.length?(window.clearInterval(M),ct):(ct%4===0&&j("tick"),ct+1))},Ik)},fy);return()=>{window.clearTimeout(Q),window.clearInterval(M)}},[a,c]);let F=Math.min(n,Zi),G=Math.max(2.5,F/Zi*100),Z=String(n).length>=3?" long":"";return c?(0,U.jsx)("div",{className:"cs-root"+(a?" calm":"")+(h===7?" out":""),"data-beat":h,role:"dialog","aria-label":"Morning intro",onClick:()=>{C&&O()},onPointerDown:()=>{C&&(T.current=window.setTimeout(O,450))},onPointerUp:()=>window.clearTimeout(T.current),onPointerCancel:()=>window.clearTimeout(T.current),children:(0,U.jsxs)("div",{className:"cs-shaker"+(p?" shake":""),children:[(0,U.jsx)("div",{className:"cs-bg"}),(0,U.jsx)("div",{className:"cs-lines"}),(0,U.jsx)("div",{className:"cs-web"}),(0,U.jsx)("div",{className:"cs-dots"}),(0,U.jsxs)("section",{className:"cs-beat b1"+(h===1?" on":""),"aria-hidden":h!==1,children:[(0,U.jsx)("p",{className:"cs-dayk",children:"Day"}),(0,U.jsx)("p",{className:"cs-daynum"+Z,children:n}),(0,U.jsx)("p",{className:"cs-date",children:s})]}),(0,U.jsxs)("section",{className:"cs-beat b2"+(h===2?" on":""),"aria-hidden":h!==2,children:[(0,U.jsx)("p",{className:"cs-cap",children:"Who I am"}),(0,U.jsx)(t3,{text:Mc,n:b,cursor:b<Mc.length})]}),(0,U.jsxs)("section",{className:"cs-beat b3"+(h===3?" on":""),"aria-hidden":h!==3,children:[(0,U.jsx)("p",{className:"cs-cap red",children:"My vow"}),(0,U.jsxs)("p",{className:"cs-vow",children:[(0,U.jsx)("span",{className:"v1",children:"I don't go back on my word"})," ",(0,U.jsx)("span",{className:"v2",children:"against the plans I make for my goals."})]})]}),(0,U.jsxs)("section",{className:"cs-beat b4"+(h===4?" on":""),"aria-hidden":h!==4,children:[(0,U.jsx)("p",{className:"cs-cap",children:"1-year mission"}),(0,U.jsxs)("p",{className:"cs-mission",children:["Keep my word ",(0,U.jsxs)("span",{children:["for ",Zi," days"]})]}),(0,U.jsxs)("div",{className:"cs-meter",children:[(0,U.jsx)("div",{className:"cs-meter-bar",children:(0,U.jsx)("span",{style:{"--w":G+"%"}})}),(0,U.jsx)("p",{className:"cs-meter-t",children:n>Zi?"Mission complete":"Day "+F+" of "+Zi}),(0,U.jsxs)("p",{className:"cs-meter-s",children:["Ends ",Kk()]})]})]}),(0,U.jsxs)("section",{className:"cs-beat b5"+(h===5?" on":""),"aria-hidden":h!==5,children:[(0,U.jsx)("p",{className:"cs-cap",children:"Lock the Yart"}),(0,U.jsx)("div",{className:"cs-flame",children:(0,U.jsx)(A0,{streak:i,size:156})}),(0,U.jsx)("p",{className:"cs-streak",children:i>0?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("b",{children:i})," day streak"]}):(0,U.jsx)(U.Fragment,{children:"Day one. Start it today."})}),o>0?(0,U.jsxs)("p",{className:"cs-gym",children:["Gym streak ",(0,U.jsx)("b",{children:o})]}):null]}),(0,U.jsx)("div",{className:"cs-flash"+(h===6?" on":"")}),(0,U.jsxs)("section",{className:"cs-beat b6"+(h===6?" on":""),"aria-hidden":h!==6,children:[(0,U.jsxs)("p",{className:"cs-obj-title",children:[(0,U.jsx)("span",{children:"Today's"})," Objectives"]}),(0,U.jsx)("ul",{className:"cs-obj",children:r.map((M,Q)=>(0,U.jsxs)("li",{style:{"--i":Q},children:[(0,U.jsx)("b",{children:M.time}),(0,U.jsx)("span",{children:M.title})]},Q))})]}),(0,U.jsx)("div",{className:"cs-prog",children:(0,U.jsx)("span",{style:{animationDuration:Jt.end+"ms"}})}),(0,U.jsx)("p",{className:"cs-skip"+(C&&h<7?" on":""),children:"Tap to skip"})]},"sh"+p)}):(0,U.jsx)("div",{className:"cs-root cs-gate",role:"dialog","aria-label":"Morning intro",children:(0,U.jsxs)("div",{className:"cs-shaker",children:[(0,U.jsx)("div",{className:"cs-bg"}),(0,U.jsx)("div",{className:"cs-web"}),(0,U.jsx)("div",{className:"cs-dots"}),(0,U.jsxs)("button",{className:"cs-begin",onClick:()=>g(!0),children:[(0,U.jsxs)("span",{className:"cs-begin-k",children:["Day ",n]}),(0,U.jsx)("span",{className:"cs-begin-play","aria-hidden":"true",children:(0,U.jsx)("svg",{viewBox:"0 0 24 24",width:"34",height:"34",children:(0,U.jsx)("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})})}),(0,U.jsx)("span",{className:"cs-begin-t",children:"Tap to begin"}),(0,U.jsx)("span",{className:"cs-begin-s",children:"Sound on"})]}),(0,U.jsx)("button",{className:"cs-gate-skip",onClick:O,children:"Skip intro"})]})})}var Lt,U,Gk,uy,Zi,Mc,Vk,Jt,fy,Ik,Wk,$k,Pk,my,gy=Ue(()=>{Lt=xt(ta());xr();xr();C0();xc();dn();$n();U=xt(te()),Gk="habits-v2-cutscene",uy="2026-12-07",Zi=365,Mc="I am the type of person who sets goals, makes plans, and follows through with them to the end, whether it works or not, because either way it's a win or a learning experience.",Vk=t=>t<10?"0"+t:String(t);Jt={b2:2900,b3:12e3,b4:17500,b5:23200,b6:28e3,end:33300},fy=3150,Ik=40,Wk=["sets goals","makes plans","follows through","to the end"],$k="./audio/",Pk=[{id:"day",at:350,file:"vo-day.mp3"},{id:"identity",at:fy,file:"vo-identity.mp3"},{id:"vow",at:Jt.b3+250,file:"vo-vow.mp3"},{id:"mission",at:Jt.b4+250,file:"vo-mission.mp3"},{id:"streak",at:Jt.b5+250,file:"vo-streak.mp3",when:"streak"},{id:"objectives",at:Jt.b6+300,file:"vo-objectives.mp3"}];my=`
.cs-root { position: fixed; inset: 0; z-index: 200; background: #060103; overflow: hidden; color: #fff; touch-action: manipulation; }
.cs-root.out { animation: cs-out 520ms cubic-bezier(.6,0,.9,.4) forwards; }
@keyframes cs-out { from { clip-path: circle(110% at 50% 50%); } to { clip-path: circle(0% at 50% 50%); } }
.cs-shaker { position: absolute; inset: 0; max-width: 430px; margin: 0 auto; }
.cs-shaker.shake { animation: cs-shake 420ms linear; }
@keyframes cs-shake {
  0% { transform: translate(0,0); } 10% { transform: translate(-9px, 5px); } 20% { transform: translate(8px, -6px); }
  35% { transform: translate(-6px, -4px); } 50% { transform: translate(5px, 4px); } 70% { transform: translate(-3px, 2px); } 100% { transform: translate(0,0); }
}
.cs-bg { position: absolute; inset: 0; background: radial-gradient(90% 60% at 50% 45%, #5a0a17 0%, #1e050c 55%, #060103 100%); transition: background 700ms ease; animation: cs-breathe 4s ease-in-out infinite alternate; }
@keyframes cs-breathe { from { filter: brightness(.85); } to { filter: brightness(1.2); } }
.cs-root[data-beat="3"] .cs-bg, .cs-root[data-beat="4"] .cs-bg, .cs-root[data-beat="5"] .cs-bg { background: radial-gradient(90% 60% at 50% 45%, #ff3b2a 0%, #c20a1f 45%, #4a0610 100%); }
.cs-root[data-beat="6"] .cs-bg { background: radial-gradient(90% 60% at 50% 40%, #e10600 0%, #7d0a1d 60%, #1e050c 100%); }
.cs-lines { position: absolute; left: 50%; top: 45%; width: 220vmax; height: 220vmax; margin: -110vmax 0 0 -110vmax; opacity: 0; transition: opacity 500ms;
  background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.2) 0 1.6deg, transparent 1.6deg 6deg);
  -webkit-mask-image: radial-gradient(circle, transparent 7%, #000 22%); mask-image: radial-gradient(circle, transparent 7%, #000 22%);
  animation: cs-spin 14s linear infinite; }
@keyframes cs-spin { to { transform: rotate(360deg); } }
.cs-root[data-beat="3"] .cs-lines, .cs-root[data-beat="4"] .cs-lines, .cs-root[data-beat="5"] .cs-lines, .cs-root[data-beat="6"] .cs-lines { opacity: 1; }
.cs-web { position: absolute; top: 0; right: 0; width: 300px; height: 300px; background: var(--web) right top / 100% 100% no-repeat; opacity: .35; }
.cs-dots { position: absolute; inset: 0; background: radial-gradient(rgba(255, 90, 80, .2) 1.2px, transparent 1.7px) 0 0 / 10px 10px; -webkit-mask-image: radial-gradient(120% 90% at 50% 50%, transparent 40%, #000 100%); mask-image: radial-gradient(120% 90% at 50% 50%, transparent 40%, #000 100%); pointer-events: none; }

.cs-beat { position: absolute; inset: 0; padding: 0 28px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; opacity: 0; pointer-events: none; transition: opacity 320ms ease; }
.cs-beat.on { opacity: 1; }
.cs-cap { margin: 0 0 18px; padding: 3px 16px 4px; background: var(--gold, #FFC83D); color: #0a0103; border: 2.5px solid #0a0103; box-shadow: 3px 3px 0 #B3061B; transform: skew(-8deg); font-family: var(--font-impact, "Bangers"); font-size: 22px; letter-spacing: .14em; text-transform: uppercase; }
.cs-cap.red { background: #fff; box-shadow: 3px 3px 0 #0a0103; color: #c20a1f; }

/* beat 1: DAY N */
.cs-dayk { margin: 0; font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 26px; letter-spacing: .9em; text-indent: .9em; color: #FFC83D; }
.cs-beat.b1.on .cs-dayk { animation: cs-fade-up 1100ms ease-out both; }
.cs-daynum { margin: -6px 0 0; font-family: var(--font-impact, "Bangers"); font-size: 300px; line-height: .9; letter-spacing: .02em; color: #fff;
  text-shadow: 8px 9px 0 #0a0103, 14px 16px 0 #B3061B; -webkit-text-stroke: 5px #0a0103; paint-order: stroke fill; }
.cs-daynum.long { font-size: 190px; }
.cs-beat.b1.on .cs-daynum { animation: cs-slam 900ms cubic-bezier(.2,1.4,.4,1) 250ms both, cs-drift 2600ms ease-in-out 1100ms both; }
.cs-date { margin: 18px 0 0; padding: 4px 16px; background: #0a0103; color: #FFC83D; transform: skew(-9deg); font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px; letter-spacing: .14em; text-transform: uppercase; box-shadow: 3px 3px 0 #B3061B; }
.cs-beat.b1.on .cs-date { animation: cs-fade-up 800ms ease-out 900ms both; }
@keyframes cs-slam { 0% { opacity: 0; transform: scale(3.2) rotate(-10deg); } 55% { opacity: 1; transform: scale(.94) rotate(1deg); } 75% { transform: scale(1.04); } 100% { opacity: 1; transform: scale(1); } }
@keyframes cs-drift { from { transform: scale(1); } to { transform: scale(1.06); } }
@keyframes cs-fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* beat 2: identity */
.cs-typed { margin: 0; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 27px; line-height: 1.34; letter-spacing: .01em; color: #fff; text-align: left; text-shadow: 2px 2px 0 rgba(0,0,0,.55); min-height: 12.5em; }
.cs-mark { background: none; color: #FFC83D; }
.cs-cursor { display: inline-block; width: 3px; height: 1em; margin-left: 3px; vertical-align: -2px; background: #FFC83D; animation: cs-blink .7s steps(1) infinite; }
@keyframes cs-blink { 50% { opacity: 0; } }
.cs-beat.b2.on .cs-cap { animation: cs-fade-up 600ms ease-out both; }

/* beat 3: vow */
.cs-vow { margin: 0; font-family: var(--font-impact, "Bangers"); color: #fff; text-transform: uppercase; }
.cs-vow .v1 { display: block; font-size: 66px; line-height: .98; letter-spacing: .03em; text-shadow: 4px 5px 0 #0a0103; -webkit-text-stroke: 2.5px #0a0103; paint-order: stroke fill; }
.cs-vow .v2 { display: block; margin-top: 18px; font-size: 30px; letter-spacing: .06em; color: #FFE27A; text-shadow: 3px 3px 0 #0a0103; }
.cs-beat.b3.on .v1 { animation: cs-slam 700ms cubic-bezier(.2,1.4,.4,1) 100ms both; }
.cs-beat.b3.on .v2 { animation: cs-slam 600ms cubic-bezier(.2,1.4,.4,1) 700ms both; }
.cs-beat.b3.on .cs-cap { animation: cs-fade-up 400ms ease-out both; }

/* beat 4: mission */
.cs-mission { margin: 0; font-family: var(--font-impact, "Bangers"); font-size: 58px; line-height: 1; letter-spacing: .04em; text-transform: uppercase; text-shadow: 4px 5px 0 #0a0103; -webkit-text-stroke: 2px #0a0103; paint-order: stroke fill; }
.cs-mission span { display: block; color: #FFE27A; font-size: 70px; }
.cs-beat.b4.on .cs-mission { animation: cs-slam 650ms cubic-bezier(.2,1.4,.4,1) 80ms both; }
.cs-meter { width: 100%; margin-top: 34px; }
.cs-meter-bar { height: 28px; border: 3.5px solid #0a0103; border-radius: 10px; background: rgba(0,0,0,.55); box-shadow: 4px 5px 0 #0a0103; overflow: hidden; transform: skew(-8deg); }
.cs-meter-bar span { display: block; height: 100%; width: 0; background: repeating-linear-gradient(135deg, #FFD23F 0 10px, #FFAA00 10px 20px); border-right: 3px solid #0a0103; }
.cs-beat.b4.on .cs-meter-bar span { animation: cs-fill 1100ms cubic-bezier(.2,.8,.2,1) 500ms forwards; }
@keyframes cs-fill { to { width: var(--w); } }
.cs-meter-t { margin: 16px 0 0; font-family: var(--font-impact, "Bangers"); font-size: 40px; letter-spacing: .08em; text-transform: uppercase; text-shadow: 3px 3px 0 #0a0103; }
.cs-meter-s { margin: 4px 0 0; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 14px; letter-spacing: .16em; text-transform: uppercase; color: #ffd9d4; }
.cs-beat.b4.on .cs-meter { animation: cs-fade-up 600ms ease-out 400ms both; }

/* beat 5: streak */
.cs-flame { transform: scale(1.5); margin: 26px 0 40px; }
.cs-beat.b5.on .cs-flame { animation: cs-flame-in 800ms cubic-bezier(.2,1.5,.4,1) both; }
@keyframes cs-flame-in { 0% { opacity: 0; transform: scale(.2) rotate(-12deg); } 100% { opacity: 1; transform: scale(1.5); } }
.cs-streak { margin: 0; font-family: var(--font-impact, "Bangers"); font-size: 44px; letter-spacing: .06em; text-transform: uppercase; text-shadow: 3px 4px 0 #0a0103; }
.cs-streak b { font-weight: 400; font-size: 76px; color: #FFE27A; margin-right: 6px; }
.cs-beat.b5.on .cs-streak { animation: cs-slam 600ms cubic-bezier(.2,1.4,.4,1) 300ms both; }
.cs-gym { margin: 14px 0 0; padding: 4px 18px; background: #0a0103; border: 2.5px solid #FFC83D; transform: skew(-8deg); font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 16px; letter-spacing: .16em; text-transform: uppercase; box-shadow: 3px 3px 0 #B3061B; }
.cs-gym b { color: #FFC83D; font-family: var(--font-impact, "Bangers"); font-size: 24px; margin-left: 6px; font-weight: 400; }
.cs-beat.b5.on .cs-gym { animation: cs-fade-up 500ms ease-out 700ms both; }
.cs-beat.b5.on .cs-cap { animation: cs-fade-up 400ms ease-out both; }

/* beat 6: impact frame + objectives */
.cs-flash { position: absolute; inset: 0; opacity: 0; pointer-events: none; background: #fff;
  background-image: repeating-conic-gradient(from 0deg at 50% 42%, #0a0103 0 2.2deg, transparent 2.2deg 7deg); }
.cs-flash.on { animation: cs-flash 360ms steps(1) forwards; }
@keyframes cs-flash { 0% { opacity: 1; } 30% { opacity: 1; filter: invert(1); } 55% { opacity: 1; filter: none; } 80% { opacity: .8; } 100% { opacity: 0; } }
.cs-obj-title { margin: 0 0 26px; padding: 8px 22px 12px; background: #0a0103; color: #fff; transform: rotate(-3deg) skew(-6deg); font-family: var(--font-impact, "Bangers"); font-size: 54px; line-height: .95; letter-spacing: .05em; text-transform: uppercase; box-shadow: 6px 7px 0 #FFC83D; }
.cs-obj-title span { display: block; font-size: 30px; color: #FFC83D; letter-spacing: .14em; }
.cs-beat.b6.on .cs-obj-title { animation: cs-slam 520ms cubic-bezier(.2,1.4,.4,1) 330ms both; }
.cs-obj { list-style: none; margin: 0; padding: 0; width: 100%; display: flex; flex-direction: column; gap: 12px; }
.cs-obj li { display: flex; align-items: center; gap: 12px; padding: 10px 14px; background: #fff6dc; color: #0a0103; border: 3px solid #0a0103; border-radius: 12px; box-shadow: 5px 6px 0 #0a0103; text-align: left; opacity: 0; }
.cs-obj li:nth-child(odd) { rotate: -1.2deg; } .cs-obj li:nth-child(even) { rotate: 1deg; }
.cs-obj b { flex-shrink: 0; min-width: 84px; padding: 3px 8px; background: #E10600; color: #fff; border: 2px solid #0a0103; transform: skew(-8deg); text-align: center; font-family: var(--font-impact, "Bangers"); font-weight: 400; font-size: 20px; letter-spacing: .06em; }
.cs-obj span { font-family: var(--font-display, "Oswald"); font-weight: 700; font-size: 20px; letter-spacing: .03em; text-transform: uppercase; line-height: 1.1; }
.cs-beat.b6.on .cs-obj li { animation: cs-obj-in 460ms cubic-bezier(.2,1.3,.4,1) calc(650ms + var(--i) * 260ms) both; }
@keyframes cs-obj-in { from { opacity: 0; transform: translateX(-90px) scale(1.1); } to { opacity: 1; transform: none; } }
.cs-obj li:nth-child(even) { --dir: 1; }

.cs-prog { position: absolute; left: 0; right: 0; top: calc(env(safe-area-inset-top, 0px) + 6px); height: 4px; background: rgba(255,255,255,.12); }
.cs-prog span { display: block; height: 100%; width: 100%; background: #FFC83D; transform-origin: left; transform: scaleX(0); animation: cs-prog linear forwards; }
@keyframes cs-prog { to { transform: scaleX(1); } }
.cs-skip { position: absolute; left: 0; right: 0; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); margin: 0; text-align: center; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: rgba(255,255,255,.7); opacity: 0; transition: opacity 400ms; }
.cs-skip.on { opacity: 1; }

/* one-tap gate (needed so iPhone allows the intro's sound) */
.cs-gate .cs-shaker { display: flex; flex-direction: column; align-items: center; justify-content: center; }
.cs-begin { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; background: none; border: 0; color: #fff; padding: 30px; }
.cs-begin-k { font-family: var(--font-impact, "Bangers"); font-size: 64px; letter-spacing: .06em; line-height: 1; text-shadow: 4px 5px 0 #0a0103, 8px 9px 0 #B3061B; -webkit-text-stroke: 2px #0a0103; paint-order: stroke fill; animation: cs-fade-up 600ms ease-out both; }
.cs-begin-play { display: flex; align-items: center; justify-content: center; width: 96px; height: 96px; border-radius: 50%; color: #0a0103; padding-left: 6px;
  background: radial-gradient(circle at 35% 30%, #FFF3B0, #FFC83D 55%, #E08A00); border: 4px solid #0a0103; box-shadow: 5px 6px 0 #0a0103, 0 0 0 0 rgba(255,200,61,.6); animation: cs-begin-pulse 1.4s ease-out infinite; }
@keyframes cs-begin-pulse { 0% { box-shadow: 5px 6px 0 #0a0103, 0 0 0 0 rgba(255,200,61,.65); } 100% { box-shadow: 5px 6px 0 #0a0103, 0 0 0 26px rgba(255,200,61,0); } }
.cs-begin:active .cs-begin-play { transform: scale(.93); }
.cs-begin-t { font-family: var(--font-impact, "Bangers"); font-size: 30px; letter-spacing: .16em; text-transform: uppercase; color: #FFE27A; text-shadow: 3px 3px 0 #0a0103; }
.cs-begin-s { margin-top: -10px; font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; color: rgba(255,255,255,.65); }
.cs-gate-skip { position: absolute; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); transform: translateX(-50%); background: none; border: 0; color: rgba(255,255,255,.6); font-family: var(--font-display, "Oswald"); font-weight: 600; font-size: 12px; letter-spacing: .3em; text-transform: uppercase; padding: 10px 16px; }
html.rm .cs-lines, html.rm .cs-bg, html.rm .cs-shaker.shake { animation: none !important; }

/* hold the Today screen back until the cutscene releases it */
.app[data-intro] .header, .app[data-intro] .yt-bar, .app[data-intro] .hero, .app[data-intro] .tile { animation: none; opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .cs-root.out { animation: cs-fade-out 360ms linear forwards; }
  @keyframes cs-fade-out { to { opacity: 0; } }
  .cs-lines, .cs-bg, .cs-shaker.shake { animation: none !important; }
  .cs-beat.on *, .cs-beat.on { animation-duration: .01ms !important; }
  .cs-beat.on .cs-meter-bar span { animation-duration: .01ms !important; animation-delay: 0ms !important; }
  .cs-flash.on { animation: none; opacity: 0; }
  .cs-obj li { opacity: 1; }
  .cs-daynum, .cs-vow .v1, .cs-vow .v2, .cs-mission { animation: none !important; }
}
`});function wr(t=new Date){let e={};return a3.formatToParts(t).forEach(a=>{e[a.type]=a.value}),{key:e.year+"-"+e.month+"-"+e.day,minutes:parseInt(e.hour,10)*60+parseInt(e.minute,10)}}function Bc(t){let e=t.split("-").map(a=>parseInt(a,10));return Date.UTC(e[0],e[1]-1,e[2])}function Ul(t,e){return new Date(Bc(t)+e*864e5).toISOString().slice(0,10)}function M0(t){return Math.round((Bc(t)-Bc(Pe))/864e5)+1}function O0(t=new Date){return t.getTime()<Sy?"before":wr(t).key<=Fl?"during":"after"}function Hl(t,e=!1){return new Date(Bc(t)+12*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:e?"long":"short",month:e?"long":"short",day:"numeric"})}function by(){return{v:1,days:{},doneSeen:!1}}function vr(t,e){let a=t?.points?.[e];return a==="yes"?"yes":a==="no"?"no":null}function L0(t){if(!t)return 0;let e=0;for(let a of $e)t.points[a.id]==="yes"&&e++;return e}function Ya(t){return L0(t)===$e.length}function Ny(t){if(!t)return!1;for(let e of $e){let a=t.points[e.id];if(a!=="yes"&&a!=="no")return!1}return!0}function H0(t){return t>Fl?Fl:t}function n3(t,e){if(e<=Pe)return[];let a=[],n=H0(e);for(let l=Pe;l<e&&l<=n;l=Ul(l,1))Ny(t.days[l])||a.push(l);return a}function l3(t){let e=0;for(let a=0;a<hn;a++)Ya(t.days[Ul(Pe,a)])&&e++;return e}function i3(t,e){if(e<Pe)return 0;let n=e>Fl?Fl:e;Ya(t.days[n])||(n=Ul(n,-1));let l=0;for(;n>=Pe&&Ya(t.days[n]);)l++,n=Ul(n,-1);return l}function yy(t,e,a,n,l=Date.now()){let i=t.days[e]||{points:{}},o={...i.points,[a]:n},r={...i.at||{},[a]:l},s={points:o,at:r};return Ya(s)&&(s.completedAt=i.completedAt||l),{...t,days:{...t.days,[e]:s}}}function xy(){try{let t=localStorage.getItem(ky);if(!t)return by();let e=JSON.parse(t),a={},n=e&&e.days&&typeof e.days=="object"?e.days:{};return Object.keys(n).forEach(l=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(l)||!n[l])return;let i={},o=n[l].points&&typeof n[l].points=="object"?n[l].points:{};for(let s of $e)(o[s.id]==="yes"||o[s.id]==="no")&&(i[s.id]=o[s.id]);let r={points:i};n[l].at&&typeof n[l].at=="object"&&(r.at=n[l].at),typeof n[l].completedAt=="number"&&(r.completedAt=n[l].completedAt),a[l]=r}),{v:1,days:a,doneSeen:!!(e&&e.doneSeen)}}catch{return by()}}function B0(t){try{localStorage.setItem(ky,JSON.stringify(t))}catch{}}function nl(t=12){try{"vibrate"in navigator&&navigator.vibrate(t)}catch{}}function Ey(t,e){let a=e*Math.PI/180;return{x:+(Ii+t*Math.cos(a)).toFixed(2),y:+(Wi+t*Math.sin(a)).toFixed(2)}}function Ji({id:t,size:e=22}){switch(t){case"gym":return(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,w.jsx)("path",{d:"M6.5 12h11"}),(0,w.jsx)("path",{d:"M5 8.5v7M3 10v4M19 8.5v7M21 10v4"})]});case"pray":return(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,w.jsx)("path",{d:"M12 3v3"}),(0,w.jsx)("path",{d:"M12 21c-2.5-3-5-6.5-5-10.2a2.2 2.2 0 0 1 4.2-.9L12 12l.8-2.1a2.2 2.2 0 0 1 4.2.9C17 14.5 14.5 18 12 21z"}),(0,w.jsx)("path",{d:"M7.5 6.5l1.5 1.2M16.5 6.5L15 7.7"})]});case"brush":return(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,w.jsx)("path",{d:"M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"}),(0,w.jsx)("path",{d:"M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"}),(0,w.jsx)("path",{d:"M5.5 16l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z"})]});case"cook":return(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,w.jsx)("path",{d:"M12 3c2 3 4.5 5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-1.9.8-3.5 1.8-4.8.4 1.3 1.4 2 2.2 2-.4-2.1-.2-4.1.5-5.7z"}),(0,w.jsx)("path",{d:"M6 19.5h12"})]});case"yart":return(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:e,height:e,fill:"none",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,w.jsx)("rect",{x:"4.5",y:"11",width:"15",height:"10",rx:"2.5"}),(0,w.jsx)("path",{d:"M8 11V7.8a4 4 0 0 1 8 0V11"}),(0,w.jsx)("circle",{cx:"12",cy:"16",r:"1.2",fill:"currentColor",stroke:"none"})]})}}function r3({size:t=20}){return(0,w.jsx)("svg",{viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M5 12.5l4.6 4.6L19 7.8"})})}function _0({state:t,today:e,view:a,onPick:n}){let l=[],i=H0(e);for(let o=0;o<hn;o++){let r=Ul(Pe,o),s=t.days[r],c=Ya(s),g=L0(s),h=Ny(s),u="st-dot";r===e?u+=" now":r>e?u+=" fut":c?u+=" ok":g>0?u+=" part":h?u+=" answered":u+=" miss",r===e&&c&&(u+=" ok"),a&&r===a&&(u+=" view"),!!n&&e>=Pe&&r>=Pe&&r<=i?l.push((0,w.jsx)("button",{type:"button",className:u+" pick","aria-label":"Day "+(o+1)+(c?", complete":""),"data-nosfx":"",onClick:()=>n(r)},r)):l.push((0,w.jsx)("i",{className:u},r))}return(0,w.jsx)("div",{className:"st-dots",children:l})}function vy(){return document.documentElement.hasAttribute("data-pp-pending")||!!document.querySelector(".pp-root")}function wy(){let t=document.getElementById("intro-lock");return!!t&&!t.hidden}function zy(t){let e=(0,kt.useMemo)(()=>va(),[]),[a,n]=(0,kt.useState)(()=>new Date),[l,i]=(0,kt.useState)(()=>xy()),[o,r]=(0,kt.useState)(()=>{let H=O0();return H==="before"?"countdown":H==="after"?xy().doneSeen?"main":"done":"splash"}),[s,c]=(0,kt.useState)(null),g=(0,kt.useRef)(!1),[h,u]=(0,kt.useState)(null),b=(0,kt.useRef)(null),[S,C]=(0,kt.useState)(null),[E,p]=(0,kt.useState)(null),[f,m]=(0,kt.useState)(!1);(0,kt.useEffect)(()=>{let H=window.setInterval(()=>n(new Date),1e3);return()=>window.clearInterval(H)},[]);let T=wr(a).key,A=O0(a),k=A==="before",[z,O]=(0,kt.useState)(()=>wy()||vy());(0,kt.useEffect)(()=>{let H=document.getElementById("intro-lock"),it=document.getElementById("root"),ut=()=>{let St=wy(),oe=vy();O(St||oe)},J=[];if(H){let St=new MutationObserver(ut);St.observe(H,{attributes:!0,attributeFilter:["hidden"]}),J.push(St)}if(it){let St=new MutationObserver(ut);St.observe(it,{childList:!0,subtree:!0}),J.push(St)}let yt=new MutationObserver(ut);return yt.observe(document.documentElement,{attributes:!0,attributeFilter:["data-pp-pending"]}),J.push(yt),ut(),()=>J.forEach(St=>St.disconnect())},[]),(0,kt.useEffect)(()=>{o==="countdown"&&A==="during"&&r("splash")},[o,A]),(0,kt.useEffect)(()=>{if(o!=="splash"||z)return;j("riser");let H=window.setTimeout(()=>r("main"),e?700:1900);return()=>window.clearTimeout(H)},[o,z,e]);let F=(0,kt.useRef)(T);(0,kt.useEffect)(()=>{T!==F.current&&(F.current=T,c(null),m(!1),g.current=!1,O0(a)==="during"&&r("splash"))},[T,a]);let G=(0,kt.useMemo)(()=>n3(l,T),[l,T]);(0,kt.useEffect)(()=>{o!=="main"||g.current||k||(g.current=!0,G.length>0&&c(G[0]))},[o,G,k]);let Z=(0,kt.useMemo)(()=>k?T:s&&s>=Pe&&s<=H0(T)?s:A==="after"?Fl:T,[k,s,T,A]),M=!k&&Z<T,Q=l.days[Z]||{points:{}},ct=L0(Q),q=Ya(Q),W=(0,kt.useMemo)(()=>l3(l),[l]),rt=(0,kt.useMemo)(()=>i3(l,T),[l,T]),It=H=>{i(it=>{let ut=H(it);return B0(ut),ut})},Mt=()=>{b.current&&(cancelAnimationFrame(b.current.raf),b.current=null),u(null)};(0,kt.useEffect)(()=>Mt,[Z]);let Ee=(H,it)=>{if(it.preventDefault(),S||E)return;if(M){let St=vr(Q,H);j("tap"),p({id:H,answer:St==="yes"?"no":"yes"});return}if(vr(Q,H)==="yes"){nl(8);return}Mt();try{it.currentTarget.setPointerCapture(it.pointerId)}catch{}nl(10),j("tap");let ut=performance.now(),J={id:H,start:ut,raf:0,ticks:0,pointerId:it.pointerId};b.current=J,u({id:H,progress:0});let yt=St=>{if(!b.current||b.current!==J)return;let oe=St-J.start,fa=Math.min(1,oe/hy);u({id:H,progress:fa});let Xa=Math.floor(oe/1e3);if(Xa>J.ticks&&Xa<3&&(J.ticks=Xa,nl(14),j("tick")),fa>=1){b.current=null,u(null),nl([24,30,40]),j("chime"),C(H);return}J.raf=requestAnimationFrame(yt)};J.raf=requestAnimationFrame(yt)},Va=H=>{b.current&&b.current.pointerId===H.pointerId&&Mt()},ze=H=>{let it=Ya(l.days[Z]),ut=yy(l,Z,H,"yes",Date.now()),J=Ya(ut.days[Z]);i(ut),B0(ut),H==="yart"&&Z>=Pe&&t.setYart(yt=>Ac(yt,Z,"locked",T)),C(null),!it&&J?(m(!0),j("fanfare"),nl([30,45,70]),window.setTimeout(()=>m(!1),3200)):(j("lock"),nl(22))},ol=(H,it)=>{let ut=Ya(l.days[Z]),J=yy(l,Z,H,it,Date.now()),yt=Ya(J.days[Z]);i(J),B0(J),H==="yart"&&Z>=Pe&&t.setYart(St=>Ac(St,Z,it==="yes"?"locked":"not",T)),p(null),!ut&&yt?(m(!0),j("fanfare"),nl([25,35,55]),window.setTimeout(()=>m(!1),2600)):(j(it==="yes"?"chime":"tap"),nl(14))},da=H=>{Mt(),C(null),p(null),m(!1),c(H===T?null:H),j("tap")};if(o==="countdown"){let H=Math.max(0,Sy-a.getTime()),it=Math.floor(H/1e3),ut=[[Oc(Math.floor(it/86400)),"days"],[Oc(Math.floor(it%86400/3600)),"hrs"],[Oc(Math.floor(it%3600/60)),"min"],[Oc(it%60),"sec"]];return(0,w.jsxs)("div",{className:"st-root st-overlay",role:"dialog","aria-label":"New period starts Jan 2",children:[(0,w.jsx)("div",{className:"st-sky"}),(0,w.jsx)("div",{className:"st-stars-bg"}),(0,w.jsxs)("div",{className:"st-ov-col",children:[(0,w.jsx)("div",{className:"st-emblem","aria-hidden":"true",children:(0,w.jsxs)("svg",{viewBox:"0 0 120 120",width:"96",height:"96",children:[(0,w.jsx)("defs",{children:(0,w.jsxs)("linearGradient",{id:"stEmblemG",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,w.jsx)("stop",{offset:"0%",stopColor:"#FFF3C4"}),(0,w.jsx)("stop",{offset:"55%",stopColor:"#FFD166"}),(0,w.jsx)("stop",{offset:"100%",stopColor:"#D98B1C"})]})}),(0,w.jsx)("circle",{cx:"60",cy:"60",r:"52",fill:"none",stroke:"rgba(255,209,102,0.2)",strokeDasharray:"3 5"}),(0,w.jsx)("polygon",{points:"60,12 72,44 106,44 79,64 89,97 60,77 31,97 41,64 14,44 48,44",fill:"url(#stEmblemG)",fillOpacity:"0.18",stroke:"url(#stEmblemG)",strokeWidth:"2.2",strokeLinejoin:"round"})]})}),(0,w.jsx)("span",{className:"st-badge",children:"Fresh Start \xB7 30 Days"}),(0,w.jsx)("h1",{className:"st-ov-title",children:"Starts Jan 2"}),(0,w.jsx)("p",{className:"st-ov-sub",children:"Five daily points. Light the star every day."}),(0,w.jsx)("div",{className:"st-count",role:"timer","aria-label":"Time until Jan 2",children:ut.map(([J,yt])=>(0,w.jsxs)("div",{className:"st-tile",children:[(0,w.jsx)("b",{children:J}),(0,w.jsx)("span",{children:yt})]},yt))}),(0,w.jsx)("div",{className:"st-pill-list","aria-label":"Five daily habits",children:$e.map(J=>(0,w.jsx)("span",{className:"st-mini-pill",children:J.label},J.id))}),(0,w.jsx)("button",{className:"st-primary-btn","data-nosfx":"",onClick:()=>{j("chime"),r("main")},children:"Preview Star Screen"})]})]})}if(o==="splash"){let H=Math.min(hn,Math.max(1,M0(T)));return(0,w.jsxs)("div",{className:"st-root st-overlay st-splash",role:"dialog","aria-label":"Day "+H+" of "+hn,onClick:()=>r("main"),children:[(0,w.jsx)("div",{className:"st-sky hot"}),(0,w.jsx)("div",{className:"st-stars-bg"}),(0,w.jsxs)("div",{className:"st-ov-col",children:[(0,w.jsx)("span",{className:"st-badge",children:"30-Day Period"}),(0,w.jsx)("b",{className:"st-daynum"+(e?" still":""),children:H}),(0,w.jsxs)("span",{className:"st-of",children:["of ",hn]}),(0,w.jsx)("span",{className:"st-ov-date",children:Hl(T,!0)}),(0,w.jsx)(_0,{state:l,today:T})]})]})}if(o==="done")return(0,w.jsxs)("div",{className:"st-root st-overlay",role:"dialog","aria-label":"30 days complete",children:[(0,w.jsx)("div",{className:"st-sky hot"}),(0,w.jsx)("div",{className:"st-stars-bg"}),(0,w.jsxs)("div",{className:"st-ov-col",children:[(0,w.jsx)("span",{className:"st-badge",children:"30 Days Complete"}),(0,w.jsxs)("h1",{className:"st-ov-title gold",children:[W," / ",hn]}),(0,w.jsx)("p",{className:"st-ov-sub",children:W===hn?"Every single star lit. Legendary.":"Full stars lit across 30 days."}),(0,w.jsx)(_0,{state:l,today:"9999-99-99"}),(0,w.jsx)("button",{className:"st-primary-btn",onClick:()=>{It(H=>({...H,doneSeen:!0})),r("main")},children:"Continue"})]})]});let Er=M0(Z),Vl=!k&&Z>Pe,zr=!k&&Z<T&&Z<Fl,ka=G.length?G[0]:null,eo=G.find(H=>H!==Z)||null,ao=h?$e.find(H=>H.id===h.id):null,yn=S?$e.find(H=>H.id===S):null,Qa=E?$e.find(H=>H.id===E.id):null,Ql=30,no=2*Math.PI*Ql;return(0,w.jsxs)("div",{className:"st-root st-main"+(q?" is-lit":"")+(f?" is-igniting":"")+(M?" is-past":""),children:[(0,w.jsx)("div",{className:"st-sky"}),(0,w.jsx)("div",{className:"st-stars-bg"}),(0,w.jsxs)("div",{className:"st-shell",children:[(0,w.jsxs)("header",{className:"st-topbar",children:[(0,w.jsxs)("div",{className:"st-brand",children:[(0,w.jsx)("span",{className:"st-brand-star","aria-hidden":"true",children:"\u2726"}),(0,w.jsxs)("div",{children:[(0,w.jsx)("p",{className:"st-kicker",children:k?"Preview \xB7 Resets Jan 2":M?"Past Day \xB7 Backfill":`Day ${Math.min(hn,Math.max(1,Er))} of ${hn}`}),(0,w.jsx)("h1",{className:"st-date-title",children:Hl(Z,!0)})]})]}),(0,w.jsxs)("div",{className:"st-top-actions",children:[!k&&(0,w.jsxs)("button",{type:"button",className:"st-stat-pill",onClick:t.onOpenAchievements,"aria-label":`${W} full stars lit, ${rt} day streak`,children:[(0,w.jsx)("span",{className:"st-stat-star",children:"\u2605"}),(0,w.jsx)("b",{children:W}),rt>0?(0,w.jsxs)("span",{className:"st-stat-sep",children:["\xB7 ",rt,"d"]}):null]}),(0,w.jsx)("button",{type:"button",className:"st-icon-btn","aria-label":"Settings",onClick:t.onOpenSettings,children:(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,w.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,w.jsx)("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})})]})]}),ka?(0,w.jsxs)("div",{className:"st-missed",role:"status","data-missed":G.length,children:[(0,w.jsx)("span",{className:"st-missed-t",children:G.length===1?"You missed "+Hl(ka)+" (Day "+M0(ka)+")":"You missed "+G.length+" days \xB7 Oldest: "+Hl(ka)}),Z===ka?(0,w.jsx)("span",{className:"st-missed-sub",children:"Fill it in below"}):(0,w.jsx)("button",{type:"button",className:"st-missed-btn","data-nosfx":"",onClick:()=>da(ka),children:"Fill it in"})]}):null,k?null:(0,w.jsx)("div",{className:"st-nav-wrap",children:(0,w.jsxs)("div",{className:"st-nav-row",children:[(0,w.jsx)("button",{type:"button",className:"st-navbtn","aria-label":"Previous day",disabled:!Vl,"data-nosfx":"",onClick:()=>Vl&&da(Ul(Z,-1)),children:"\u2039"}),(0,w.jsx)(_0,{state:l,today:T,view:Z,onPick:da}),(0,w.jsx)("button",{type:"button",className:"st-navbtn","aria-label":"Next day",disabled:!zr,"data-nosfx":"",onClick:()=>zr&&da(Ul(Z,1)),children:"\u203A"})]})}),(0,w.jsx)("section",{className:"st-stage-wrap","aria-label":"Daily 5-point star",children:(0,w.jsxs)("div",{className:"st-stage"+(q?" lit":"")+(f?" ignite":""),children:[(0,w.jsx)("div",{className:"st-aura","aria-hidden":"true"}),(0,w.jsx)("div",{className:"st-rays","aria-hidden":"true"}),f?(0,w.jsx)("div",{className:"st-shockwave","aria-hidden":"true"}):null,q?(0,w.jsxs)("div",{className:"st-motes","aria-hidden":"true",children:[(0,w.jsx)("i",{className:"m1"}),(0,w.jsx)("i",{className:"m2"}),(0,w.jsx)("i",{className:"m3"}),(0,w.jsx)("i",{className:"m4"}),(0,w.jsx)("i",{className:"m5"}),(0,w.jsx)("i",{className:"m6"})]}):null,(0,w.jsxs)("svg",{className:"st-svg",viewBox:"0 0 360 360","aria-hidden":"true",children:[(0,w.jsxs)("defs",{children:[(0,w.jsxs)("radialGradient",{id:"stCoreGlow",cx:"50%",cy:"50%",r:"50%",children:[(0,w.jsx)("stop",{offset:"0%",stopColor:"#FFF7D6",stopOpacity:"0.98"}),(0,w.jsx)("stop",{offset:"40%",stopColor:"#FFD166",stopOpacity:"0.92"}),(0,w.jsx)("stop",{offset:"78%",stopColor:"#F5A623",stopOpacity:"0.88"}),(0,w.jsx)("stop",{offset:"100%",stopColor:"#C9760C",stopOpacity:"0.95"})]}),(0,w.jsxs)("linearGradient",{id:"stFacetLight",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,w.jsx)("stop",{offset:"0%",stopColor:"#FFF9E2"}),(0,w.jsx)("stop",{offset:"55%",stopColor:"#FFD166"}),(0,w.jsx)("stop",{offset:"100%",stopColor:"#E6951A"})]}),(0,w.jsxs)("linearGradient",{id:"stFacetDeep",x1:"100%",y1:"0%",x2:"0%",y2:"100%",children:[(0,w.jsx)("stop",{offset:"0%",stopColor:"#F8BC48"}),(0,w.jsx)("stop",{offset:"100%",stopColor:"#B86B0A"})]}),(0,w.jsxs)("filter",{id:"stGlowFilter",x:"-35%",y:"-35%",width:"170%",height:"170%",children:[(0,w.jsx)("feGaussianBlur",{stdDeviation:"7",result:"blur"}),(0,w.jsxs)("feMerge",{children:[(0,w.jsx)("feMergeNode",{in:"blur"}),(0,w.jsx)("feMergeNode",{in:"SourceGraphic"})]})]})]}),(0,w.jsx)("circle",{cx:Ii,cy:Wi,r:Cy,fill:"none",stroke:q?"rgba(255, 214, 112, 0.34)":"rgba(180, 198, 238, 0.12)",strokeWidth:"1",strokeDasharray:"2 6"}),(0,w.jsx)("circle",{cx:Ii,cy:Wi,r:Ty,fill:"none",stroke:q?"rgba(255, 224, 145, 0.38)":"rgba(180, 198, 238, 0.1)",strokeWidth:"1"}),(0,w.jsx)("polygon",{points:o3,fill:q?"url(#stCoreGlow)":"rgba(18, 25, 52, 0.55)",stroke:q?"#FFE699":"rgba(195, 210, 245, 0.18)",strokeWidth:q?"2.4":"1.4",strokeLinejoin:"round",filter:q?"url(#stGlowFilter)":void 0,className:"st-poly-base"}),$e.map((H,it)=>{let ut=vr(Q,H.id)==="yes",J=h?.id===H.id,yt=R0[it],St=_c[it],oe=_c[(it+4)%5],fa=q?1:ut?.52:J?.18+(h?.progress||0)*.4:.04;return(0,w.jsxs)("g",{className:"st-arm"+(ut?" on":"")+(J?" charging":""),children:[(0,w.jsx)("polygon",{points:`${Ii},${Wi} ${yt.x},${yt.y} ${oe.x},${oe.y}`,fill:"url(#stFacetLight)",fillOpacity:fa,stroke:ut||q?"rgba(255, 242, 198, 0.55)":"rgba(185, 202, 240, 0.09)",strokeWidth:ut||q?"1":"0.7"}),(0,w.jsx)("polygon",{points:`${Ii},${Wi} ${yt.x},${yt.y} ${St.x},${St.y}`,fill:"url(#stFacetDeep)",fillOpacity:fa*.88,stroke:ut||q?"rgba(255, 216, 120, 0.45)":"rgba(185, 202, 240, 0.09)",strokeWidth:ut||q?"1":"0.7"}),ut||J||q?(0,w.jsx)("polyline",{points:`${oe.x},${oe.y} ${yt.x},${yt.y} ${St.x},${St.y}`,fill:"none",stroke:q?"#FFF4CE":"#FFD166",strokeWidth:q?"2.4":J?"2.2":"1.8",strokeLinecap:"round",strokeLinejoin:"round",opacity:J?.5+(h?.progress||0)*.5:.92}):null]},H.id)}),(0,w.jsx)("circle",{cx:Ii,cy:Wi,r:q?22:16+ct*1.5,fill:q?"#FFF7D6":"rgba(255, 209, 102, "+(.06+ct*.06)+")",opacity:q?.28:1})]}),(0,w.jsx)("div",{className:"st-center"+(q?" lit":""),"aria-live":"polite",children:q?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("span",{className:"st-center-star",children:"\u2726"}),(0,w.jsx)("span",{className:"st-center-lbl",children:"Lit"})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsxs)("b",{className:"st-center-num",children:[ct,(0,w.jsx)("span",{children:"/5"})]})})}),$e.map((H,it)=>{let ut=R0[it],J=vr(Q,H.id),yt=J==="yes",St=J==="no",oe=h?.id===H.id,fa=oe?h.progress:0,Xa=ut.x/360*100,Dr=ut.y/360*100;return(0,w.jsxs)("div",{className:"st-node-wrap pos-"+H.labelPos+(yt?" yes":"")+(St?" no":"")+(oe?" holding":""),style:{left:Xa+"%",top:Dr+"%"},children:[(0,w.jsxs)("button",{type:"button",className:"st-node","data-habit":H.id,"data-state":yt?"yes":St?"no":"open","data-nosfx":"","aria-label":H.label+(yt?", completed":St?", marked no":M?", tap to answer":", press and hold 3 seconds to complete"),onPointerDown:lo=>Ee(H.id,lo),onPointerUp:Va,onPointerCancel:Va,onContextMenu:lo=>lo.preventDefault(),children:[(0,w.jsxs)("svg",{className:"st-ring",viewBox:"0 0 68 68","aria-hidden":"true",children:[(0,w.jsx)("circle",{className:"st-ring-track",cx:"34",cy:"34",r:Ql}),(0,w.jsx)("circle",{className:"st-ring-fill",cx:"34",cy:"34",r:Ql,strokeDasharray:no,strokeDashoffset:yt?0:no*(1-fa)})]}),(0,w.jsx)("span",{className:"st-node-core",children:yt?(0,w.jsx)(r3,{size:22}):(0,w.jsx)(Ji,{id:H.id,size:22})})]}),(0,w.jsx)("span",{className:"st-node-lbl",children:H.label})]},H.id)})]})}),(0,w.jsx)("div",{className:"st-status-area",children:ao&&h?(0,w.jsxs)("div",{className:"st-hold-pill",role:"status","aria-live":"polite",children:[(0,w.jsxs)("span",{children:["Holding ",(0,w.jsx)("b",{children:ao.label})," \xB7 ",Math.max(.1,hy*(1-h.progress)/1e3).toFixed(1),"s"]}),(0,w.jsx)("div",{className:"st-hold-bar",children:(0,w.jsx)("i",{style:{width:Math.round(h.progress*100)+"%"}})})]}):q?(0,w.jsxs)("div",{className:"st-complete-banner","data-day-complete":"true",children:[(0,w.jsx)("span",{className:"st-cb-ico",children:"\u2726"}),(0,w.jsxs)("div",{children:[(0,w.jsx)("b",{children:"Day Complete"}),(0,w.jsx)("span",{children:"All 5 points lit \xB7 Stays glowing all day"})]})]}):(0,w.jsx)("p",{className:"st-hint",children:M?"Tap any habit below or on the star to mark Yes or No.":"Press & hold any circle for 3 seconds to fill it."})}),M?(0,w.jsxs)("div",{className:"st-backfill-panel","aria-label":"Backfill habits for past day",children:[(0,w.jsx)("div",{className:"st-bf-grid",children:$e.map(H=>{let it=vr(Q,H.id);return(0,w.jsxs)("div",{className:"st-bf-row"+(it?" "+it:""),children:[(0,w.jsxs)("span",{className:"st-bf-name",children:[(0,w.jsx)(Ji,{id:H.id,size:16}),H.label]}),(0,w.jsxs)("div",{className:"st-bf-btns",children:[(0,w.jsx)("button",{type:"button",className:"st-bf-btn yes"+(it==="yes"?" on":""),"data-bf-yes":H.id,"data-nosfx":"",onClick:()=>ol(H.id,"yes"),children:"Yes"}),(0,w.jsx)("button",{type:"button",className:"st-bf-btn no"+(it==="no"?" on":""),"data-bf-no":H.id,"data-nosfx":"",onClick:()=>ol(H.id,"no"),children:"No"})]})]},H.id)})}),(0,w.jsxs)("div",{className:"st-bf-actions",children:[eo?(0,w.jsxs)("button",{type:"button",className:"st-secondary-btn","data-nosfx":"",onClick:()=>da(eo),children:["Next blank day: ",Hl(eo)]}):null,(0,w.jsx)("button",{type:"button",className:"st-primary-btn sm","data-nosfx":"",onClick:()=>da(T),children:"Back to Today"})]})]}):null,(0,w.jsxs)("nav",{className:"st-dock","aria-label":"Tools",children:[(0,w.jsxs)("button",{type:"button",className:"st-dock-btn",onClick:t.onOpenWorkouts,children:[(0,w.jsx)(Ji,{id:"gym",size:18}),(0,w.jsx)("span",{children:"Workouts"})]}),(0,w.jsxs)("button",{type:"button",className:"st-dock-btn",onClick:t.onOpenFood,children:[(0,w.jsx)(Ji,{id:"cook",size:18}),(0,w.jsx)("span",{children:"Food"})]}),(0,w.jsxs)("button",{type:"button",className:"st-dock-btn",onClick:t.onOpenCalendar,children:[(0,w.jsxs)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,w.jsx)("rect",{x:"3",y:"5",width:"18",height:"16",rx:"2.5"}),(0,w.jsx)("path",{d:"M16 3v4M8 3v4M3 10h18"})]}),(0,w.jsx)("span",{children:"Calendar"})]}),(0,w.jsxs)("button",{type:"button",className:"st-dock-btn",onClick:t.onOpenTasks,children:[(0,w.jsx)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,w.jsx)("path",{d:"M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"})}),(0,w.jsx)("span",{children:"Tasks"}),t.openTasks>0?(0,w.jsx)("em",{className:"st-dock-badge",children:t.openTasks>9?"9+":t.openTasks}):null]})]})]}),yn?(0,w.jsx)("div",{className:"st-modal-backdrop",role:"presentation",onClick:()=>C(null),children:(0,w.jsxs)("div",{className:"st-modal",role:"alertdialog","aria-modal":"true","aria-labelledby":"st-confirm-title",onClick:H=>H.stopPropagation(),children:[(0,w.jsx)("div",{className:"st-modal-ico",children:(0,w.jsx)(Ji,{id:yn.id,size:28})}),(0,w.jsx)("h2",{id:"st-confirm-title",children:"Are you sure you completed it?"}),(0,w.jsxs)("p",{className:"st-modal-sub",children:[(0,w.jsx)("b",{children:yn.label})," \xB7 ",k?"Preview mode":Hl(Z)]}),(0,w.jsxs)("div",{className:"st-modal-btns",children:[(0,w.jsx)("button",{type:"button",className:"st-modal-no",onClick:()=>C(null),children:"Cancel"}),(0,w.jsx)("button",{type:"button",className:"st-modal-yes","data-confirm-yes":"","data-nosfx":"",onClick:()=>ze(yn.id),children:"Yes, Completed"})]})]})}):null,Qa&&E?(0,w.jsx)("div",{className:"st-modal-backdrop",role:"presentation",onClick:()=>p(null),children:(0,w.jsxs)("div",{className:"st-modal",role:"alertdialog","aria-modal":"true","aria-labelledby":"st-past-title",onClick:H=>H.stopPropagation(),children:[(0,w.jsx)("div",{className:"st-modal-ico",children:(0,w.jsx)(Ji,{id:Qa.id,size:28})}),(0,w.jsx)("h2",{id:"st-past-title",children:Qa.label}),(0,w.jsxs)("p",{className:"st-modal-sub",children:["Did you complete this on ",Hl(Z),"?"]}),(0,w.jsxs)("div",{className:"st-modal-btns",children:[(0,w.jsx)("button",{type:"button",className:"st-modal-no","data-nosfx":"",onClick:()=>ol(Qa.id,"no"),children:"No"}),(0,w.jsx)("button",{type:"button",className:"st-modal-yes","data-nosfx":"",onClick:()=>ol(Qa.id,"yes"),children:"Yes"})]})]})}):null]})}var kt,w,ky,e3,Pe,Fl,hn,Sy,hy,$e,a3,Oc,Ii,Wi,Cy,Ty,R0,_c,o3,Dy,Ay=Ue(()=>{kt=xt(ta());dn();$n();xr();w=xt(te()),ky="habits-v3-star30",e3="America/New_York",Pe="2027-01-02",Fl="2027-01-31",hn=30,Sy=Date.UTC(2027,0,2,5,0,0),hy=3e3,$e=[{id:"gym",label:"Gym",short:"Gym",angleDeg:-90,labelPos:"top"},{id:"pray",label:"Pray",short:"Pray",angleDeg:-18,labelPos:"right"},{id:"brush",label:"Brush Teeth",short:"Brush",angleDeg:54,labelPos:"bottom-right"},{id:"cook",label:"Cook",short:"Cook",angleDeg:126,labelPos:"bottom-left"},{id:"yart",label:"Yart Locked",short:"Yart",angleDeg:198,labelPos:"left"}],a3=new Intl.DateTimeFormat("en-CA",{timeZone:e3,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});Oc=t=>t<10?"0"+t:String(t),Ii=180,Wi=180,Cy=128,Ty=52;R0=$e.map(t=>Ey(Cy,t.angleDeg)),_c=$e.map(t=>Ey(Ty,t.angleDeg+36)),o3=R0.map((t,e)=>`${t.x},${t.y} ${_c[e].x},${_c[e].y}`).join(" ");Dy=`
.st-root {
  position: relative;
  min-height: 100dvh;
  width: 100%;
  background: #070914;
  color: #F7F5EE;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.st-overlay {
  position: fixed;
  inset: 0;
  z-index: 320;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: st-fade-in 360ms ease-out;
}
@keyframes st-fade-in { from { opacity: 0; } to { opacity: 1; } }

.st-sky {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(80% 52% at 50% 36%, rgba(35, 48, 102, 0.52) 0%, rgba(12, 17, 38, 0.85) 55%, #060812 100%);
  transition: background 900ms ease;
}
.st-root.is-lit .st-sky, .st-sky.hot {
  background:
    radial-gradient(76% 52% at 50% 40%, rgba(255, 198, 76, 0.24) 0%, rgba(42, 34, 68, 0.62) 48%, #070914 100%);
}
.st-stars-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.65;
  background-image:
    radial-gradient(1.2px 1.2px at 14% 18%, rgba(255, 248, 224, 0.85), transparent),
    radial-gradient(1px 1px at 82% 14%, rgba(255, 224, 150, 0.7), transparent),
    radial-gradient(1.4px 1.4px at 26% 68%, rgba(210, 225, 255, 0.65), transparent),
    radial-gradient(1px 1px at 74% 72%, rgba(255, 240, 200, 0.7), transparent),
    radial-gradient(1.2px 1.2px at 90% 42%, rgba(255, 255, 255, 0.6), transparent),
    radial-gradient(1px 1px at 9% 46%, rgba(255, 220, 140, 0.55), transparent),
    radial-gradient(1.2px 1.2px at 52% 9%, rgba(255, 248, 220, 0.75), transparent),
    radial-gradient(1px 1px at 44% 88%, rgba(190, 212, 255, 0.5), transparent);
}

/* ---------- Overlay Screens ---------- */
.st-ov-col {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  padding: calc(env(safe-area-inset-top, 0px) + 28px) 26px calc(env(safe-area-inset-bottom, 0px) + 28px);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.st-emblem {
  margin-bottom: 18px;
  filter: drop-shadow(0 0 26px rgba(255, 209, 102, 0.32));
  animation: st-float 4.2s ease-in-out infinite;
}
@keyframes st-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.st-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.34);
  color: #FFE08C;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.st-ov-title {
  margin: 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 52px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #FFFDF7;
}
.st-ov-title.gold {
  color: #FFD166;
  text-shadow: 0 0 36px rgba(255, 209, 102, 0.45);
}
.st-ov-sub {
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.45;
  color: #B8C2DC;
  max-width: 280px;
}
.st-count {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  width: 100%;
}
.st-tile {
  background: rgba(18, 25, 50, 0.78);
  border: 1px solid rgba(255, 214, 120, 0.22);
  border-radius: 16px;
  padding: 13px 6px 11px;
  backdrop-filter: blur(12px);
}
.st-tile b {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 30px;
  line-height: 1;
  color: #FFD166;
  font-variant-numeric: tabular-nums;
}
.st-tile span {
  display: block;
  margin-top: 5px;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8E9BBE;
}
.st-pill-list {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}
.st-mini-pill {
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #D5DDF0;
  font-size: 12px;
  font-weight: 600;
}
.st-daynum {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 128px;
  line-height: 0.92;
  color: #FFD166;
  text-shadow: 0 0 48px rgba(255, 209, 102, 0.45);
  animation: st-pop-in 520ms cubic-bezier(.2, 1.3, .4, 1);
}
.st-daynum.still { animation: none; }
@keyframes st-pop-in {
  from { opacity: 0; transform: scale(0.75); }
  to { opacity: 1; transform: scale(1); }
}
.st-of {
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 20px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #B8C2DC;
  margin-top: 6px;
}
.st-ov-date {
  margin: 12px 0 22px;
  font-size: 15px;
  color: #96A3C4;
}

.st-primary-btn {
  margin-top: 26px;
  width: 100%;
  max-width: 280px;
  padding: 15px 22px;
  border-radius: 16px;
  border: 1px solid rgba(255, 236, 179, 0.55);
  background: linear-gradient(135deg, #FFE08A 0%, #F5B038 100%);
  color: #140D02;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(245, 176, 56, 0.3);
  transition: transform 120ms ease, filter 120ms ease;
}
.st-primary-btn.sm {
  margin-top: 0;
  max-width: none;
  padding: 12px 18px;
  font-size: 15px;
}
.st-primary-btn:active { transform: scale(0.97); }
.st-secondary-btn {
  width: 100%;
  padding: 12px 16px;
  border-radius: 14px;
  border: 1px solid rgba(255, 209, 102, 0.34);
  background: rgba(255, 209, 102, 0.1);
  color: #FFE49E;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

/* ---------- Main Star Shell ---------- */
.st-shell {
  position: relative;
  z-index: 2;
  max-width: 440px;
  min-height: 100dvh;
  margin: 0 auto;
  box-sizing: border-box;
  padding: calc(env(safe-area-inset-top, 0px) + 14px) 18px calc(env(safe-area-inset-bottom, 0px) + 18px);
  display: flex;
  flex-direction: column;
}

.st-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}
.st-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.st-brand-star {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 17px;
  color: #FFD166;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.28);
  flex-shrink: 0;
}
.st-kicker {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #FFD166;
}
.st-date-title {
  margin: 2px 0 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 21px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #FFFDF7;
  line-height: 1.1;
}
.st-top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.st-stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 38px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 209, 102, 0.28);
  background: rgba(18, 25, 50, 0.78);
  color: #FFFDF7;
  font-size: 14px;
  cursor: pointer;
}
.st-stat-star { color: #FFD166; font-size: 14px; }
.st-stat-sep { color: #9AA6C8; font-size: 12px; font-weight: 600; }
.st-icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(18, 25, 50, 0.76);
  color: #D5DDF0;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.st-icon-btn:active, .st-stat-pill:active { transform: scale(0.95); }

/* Missed-day Banner */
.st-missed {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 13px;
  margin-bottom: 10px;
  border-radius: 14px;
  background: rgba(245, 166, 35, 0.13);
  border: 1px solid rgba(255, 209, 102, 0.36);
}
.st-missed-t {
  font-size: 13px;
  font-weight: 600;
  color: #FFE7AC;
  line-height: 1.3;
}
.st-missed-sub {
  font-size: 12px;
  font-weight: 600;
  color: #FFD166;
  white-space: nowrap;
}
.st-missed-btn {
  padding: 6px 12px;
  border-radius: 999px;
  border: 0;
  background: #FFD166;
  color: #160F02;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

/* Period Nav & Dots */
.st-nav-wrap {
  margin-bottom: 4px;
}
.st-nav-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.st-navbtn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(18, 25, 50, 0.72);
  color: #E7ECF8;
  font-size: 18px;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}
.st-navbtn:disabled { opacity: 0.25; cursor: default; }
.st-dots {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(15, 1fr);
  gap: 5px;
  padding: 4px 2px;
}
.st-dot {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  max-width: 10px;
  margin: 0 auto;
  border-radius: 50%;
  border: 0;
  padding: 0;
  background: rgba(180, 198, 238, 0.16);
}
.st-dot.pick { cursor: pointer; }
.st-dot.ok {
  background: #FFD166;
  box-shadow: 0 0 8px rgba(255, 209, 102, 0.75);
}
.st-dot.part { background: rgba(255, 209, 102, 0.45); }
.st-dot.answered { background: rgba(145, 160, 195, 0.42); }
.st-dot.miss {
  background: rgba(240, 100, 100, 0.75);
  box-shadow: 0 0 6px rgba(240, 100, 100, 0.45);
}
.st-dot.now {
  box-shadow: 0 0 0 2px #FFFDF7;
}
.st-dot.now.ok {
  background: #FFD166;
  box-shadow: 0 0 0 2px #FFFDF7, 0 0 10px rgba(255, 209, 102, 0.9);
}
.st-dot.view {
  transform: scale(1.28);
  box-shadow: 0 0 0 2px #FFD166;
}

/* ---------- Hero Star Constellation Stage ---------- */
.st-stage-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0 6px;
}
.st-root.is-past .st-stage-wrap { flex: 0 0 auto; padding: 6px 0 2px; }
.st-root.is-past .st-stage { width: min(268px, calc(100vw - 64px)); }
.st-root.is-past .st-status-area { min-height: 32px; margin: 4px 0 6px; }
.st-stage {
  position: relative;
  width: min(352px, calc(100vw - 24px));
  aspect-ratio: 1;
  margin: 0 auto;
  touch-action: none;
}

.st-aura {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 209, 102, 0.42) 0%, rgba(245, 166, 35, 0.14) 48%, transparent 72%);
  opacity: 0;
  transform: scale(0.82);
  pointer-events: none;
  transition: opacity 700ms ease, transform 700ms ease;
}
.st-stage.lit .st-aura {
  opacity: 1;
  transform: scale(1.1);
  animation: st-breathe 3.8s ease-in-out infinite;
}
@keyframes st-breathe {
  0%, 100% { transform: scale(1.06); opacity: 0.88; }
  50% { transform: scale(1.18); opacity: 1; }
}

.st-rays {
  position: absolute;
  inset: -4%;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  background: repeating-conic-gradient(
    from 0deg at 50% 50%,
    rgba(255, 224, 140, 0.16) 0deg 5deg,
    transparent 5deg 18deg
  );
  -webkit-mask-image: radial-gradient(circle, transparent 16%, #000 44%, transparent 72%);
  mask-image: radial-gradient(circle, transparent 16%, #000 44%, transparent 72%);
  transition: opacity 800ms ease;
}
.st-stage.lit .st-rays {
  opacity: 1;
  animation: st-spin 36s linear infinite;
}
@keyframes st-spin { to { transform: rotate(360deg); } }

.st-shockwave {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border-radius: 50%;
  border: 3px solid #FFF2BE;
  box-shadow: 0 0 28px rgba(255, 209, 102, 0.85);
  pointer-events: none;
  animation: st-wave 1.1s cubic-bezier(.16, .84, .3, 1) forwards;
}
@keyframes st-wave {
  0% { transform: scale(0.5); opacity: 1; }
  100% { transform: scale(6.2); opacity: 0; }
}

.st-motes {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.st-motes i {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #FFF2BE;
  box-shadow: 0 0 10px #FFD166;
  animation: st-mote 3.6s ease-in-out infinite;
}
.st-motes .m1 { left: 22%; top: 24%; animation-delay: 0s; }
.st-motes .m2 { left: 78%; top: 22%; animation-delay: 0.7s; }
.st-motes .m3 { left: 16%; top: 68%; animation-delay: 1.4s; }
.st-motes .m4 { left: 82%; top: 66%; animation-delay: 2.1s; }
.st-motes .m5 { left: 50%; top: 10%; animation-delay: 1.1s; }
.st-motes .m6 { left: 50%; top: 86%; animation-delay: 2.6s; }
@keyframes st-mote {
  0%, 100% { transform: translateY(0) scale(0.6); opacity: 0.25; }
  50% { transform: translateY(-10px) scale(1.25); opacity: 1; }
}

.st-svg {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.st-stage.ignite .st-svg {
  animation: st-star-pop 760ms cubic-bezier(.2, 1.45, .35, 1);
}
@keyframes st-star-pop {
  0% { transform: scale(0.92); }
  45% { transform: scale(1.08); }
  100% { transform: scale(1); }
}

.st-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.st-center-num {
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #FFFDF7;
  letter-spacing: 0.04em;
  line-height: 1;
}
.st-center-num span {
  font-size: 16px;
  color: #93A0C2;
  font-weight: 500;
}
.st-center.lit .st-center-star {
  font-size: 26px;
  line-height: 1;
  color: #2B1A02;
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
}
.st-center.lit .st-center-lbl {
  margin-top: 2px;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #3D2504;
}

/* ---------- The 5 Interactive Point Nodes ---------- */
.st-node-wrap {
  position: absolute;
  z-index: 5;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.st-node {
  position: relative;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  touch-action: none;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
  display: grid;
  place-items: center;
  transition: transform 180ms cubic-bezier(.2, 1.3, .4, 1);
}
.st-node-wrap.holding .st-node {
  transform: scale(1.13);
}
.st-node-core {
  position: relative;
  z-index: 2;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 35% 30%, #1F2A52 0%, #101730 100%);
  border: 1.5px solid rgba(190, 208, 248, 0.28);
  color: #CBD6F2;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.14);
  transition: background 240ms ease, border-color 240ms ease, color 240ms ease, box-shadow 240ms ease;
}
.st-node-wrap.holding .st-node-core {
  background: radial-gradient(circle at 35% 30%, #523B12 0%, #241A08 100%);
  border-color: #FFD166;
  color: #FFF3C4;
  box-shadow: 0 0 26px rgba(255, 209, 102, 0.55);
}
.st-node-wrap.yes .st-node-core {
  background: radial-gradient(circle at 30% 25%, #FFF4CE 0%, #FFD166 55%, #D98B1C 100%);
  border-color: #FFF7DC;
  color: #1C1102;
  box-shadow: 0 0 24px rgba(255, 209, 102, 0.65), inset 0 1px 2px rgba(255, 255, 255, 0.7);
}
.st-node-wrap.no .st-node-core {
  background: rgba(24, 30, 50, 0.9);
  border-color: rgba(240, 100, 100, 0.45);
  color: #E08A8A;
}

.st-ring {
  position: absolute;
  inset: -1px;
  width: 68px;
  height: 68px;
  transform: rotate(-90deg);
  pointer-events: none;
}
.st-ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.08);
  stroke-width: 3.5;
}
.st-ring-fill {
  fill: none;
  stroke: #FFD166;
  stroke-width: 4;
  stroke-linecap: round;
  filter: drop-shadow(0 0 6px rgba(255, 209, 102, 0.85));
}
.st-node-wrap.yes .st-ring-fill {
  stroke: #FFF0B8;
  opacity: 0.7;
}

.st-node-lbl {
  position: absolute;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #D5DDF2;
  text-shadow: 0 2px 8px rgba(4, 6, 16, 0.95);
  pointer-events: none;
}
.st-node-wrap.yes .st-node-lbl { color: #FFE39A; }
.st-node-wrap.pos-top .st-node-lbl { bottom: calc(100% + 4px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-right .st-node-lbl { top: calc(100% + 3px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-left .st-node-lbl { top: calc(100% + 3px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-bottom-right .st-node-lbl { top: calc(100% + 4px); left: 50%; transform: translateX(-50%); }
.st-node-wrap.pos-bottom-left .st-node-lbl { top: calc(100% + 4px); left: 50%; transform: translateX(-50%); }

/* ---------- Live Status Area ---------- */
.st-status-area {
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 12px 0 8px;
}
.st-hint {
  margin: 0;
  font-size: 13px;
  color: #93A0C2;
  text-align: center;
}
.st-hold-pill {
  width: 100%;
  max-width: 300px;
  padding: 10px 14px;
  border-radius: 14px;
  background: rgba(255, 209, 102, 0.12);
  border: 1px solid rgba(255, 209, 102, 0.42);
  text-align: center;
  font-size: 13px;
  color: #FFE7A8;
}
.st-hold-bar {
  margin-top: 7px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.st-hold-bar > i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #F5A623, #FFF2BE);
}
.st-complete-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255, 209, 102, 0.2) 0%, rgba(217, 139, 28, 0.12) 100%);
  border: 1px solid rgba(255, 219, 128, 0.48);
  box-shadow: 0 8px 26px rgba(255, 209, 102, 0.16);
}
.st-cb-ico {
  font-size: 22px;
  color: #FFD166;
  text-shadow: 0 0 12px rgba(255, 209, 102, 0.8);
}
.st-complete-banner b {
  display: block;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 16px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #FFF4CE;
}
.st-complete-banner span {
  display: block;
  font-size: 12px;
  color: #D8C59A;
}

/* ---------- Past-Day Backfill Panel ---------- */
.st-backfill-panel {
  margin: 4px 0 12px;
  padding: 12px;
  border-radius: 18px;
  background: rgba(16, 22, 46, 0.82);
  border: 1px solid rgba(255, 214, 120, 0.18);
  backdrop-filter: blur(12px);
}
.st-bf-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.st-bf-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
}
.st-bf-row.yes { background: rgba(255, 209, 102, 0.1); }
.st-bf-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #EDF1FA;
}
.st-bf-btns {
  display: flex;
  gap: 6px;
}
.st-bf-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: #AEB8D4;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.st-bf-btn.yes.on {
  background: #FFD166;
  border-color: #FFF0B8;
  color: #1A1102;
}
.st-bf-btn.no.on {
  background: rgba(240, 100, 100, 0.25);
  border-color: rgba(240, 100, 100, 0.6);
  color: #FFC6C6;
}
.st-bf-actions {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* ---------- Bottom Tool Dock ---------- */
.st-dock {
  margin-top: auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 8px;
  border-radius: 20px;
  background: rgba(15, 21, 43, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(16px);
}
.st-dock-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 9px 4px;
  border-radius: 14px;
  border: 0;
  background: transparent;
  color: #B4C0DE;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.st-dock-btn:active {
  background: rgba(255, 209, 102, 0.12);
  color: #FFE49E;
}
.st-dock-badge {
  position: absolute;
  top: 4px;
  right: 12px;
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  border-radius: 999px;
  background: #FFD166;
  color: #160F02;
  font-style: normal;
  font-size: 10px;
  font-weight: 800;
  display: grid;
  place-items: center;
}

/* ---------- Confirm Modal ---------- */
.st-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(4, 6, 15, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  animation: st-fade-in 180ms ease-out;
}
.st-modal {
  width: 100%;
  max-width: 330px;
  padding: 24px 22px 20px;
  border-radius: 24px;
  background: linear-gradient(165deg, #161E3C 0%, #0C1124 100%);
  border: 1px solid rgba(255, 214, 120, 0.34);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 209, 102, 0.12);
  text-align: center;
}
.st-modal-ico {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 209, 102, 0.16);
  border: 1.5px solid rgba(255, 209, 102, 0.48);
  color: #FFD166;
}
.st-modal h2 {
  margin: 0;
  font-family: var(--font-display, "Oswald"), sans-serif;
  font-size: 23px;
  font-weight: 600;
  color: #FFFDF7;
  letter-spacing: 0.02em;
}
.st-modal-sub {
  margin: 8px 0 20px;
  font-size: 14px;
  color: #AEB8D4;
}
.st-modal-sub b { color: #FFE49E; }
.st-modal-btns {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 10px;
}
.st-modal-no {
  padding: 13px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #CBD4EC;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.st-modal-yes {
  padding: 13px 14px;
  border-radius: 14px;
  border: 1px solid rgba(255, 240, 184, 0.65);
  background: linear-gradient(135deg, #FFE08A 0%, #F5B038 100%);
  color: #1A1102;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(245, 176, 56, 0.3);
}
.st-modal-yes:active, .st-modal-no:active { transform: scale(0.97); }

/* Reduced motion */
html.rm .st-emblem, html.rm .st-aura, html.rm .st-rays, html.rm .st-motes i, html.rm .st-shockwave { animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  .st-emblem, .st-aura, .st-rays, .st-motes i, .st-shockwave { animation: none !important; }
}
`});function d3(t=new Date){return t.getTime()>=s3}function f3(){return new Promise((t,e)=>{if(!("indexedDB"in window)||!window.indexedDB){e(new Error("no-indexeddb"));return}let a;try{a=indexedDB.open(c3,1)}catch(n){e(n);return}a.onupgradeneeded=()=>{let n=a.result;n.objectStoreNames.contains(Rc)||n.createObjectStore(Rc)},a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error||new Error("open")),a.onblocked=()=>e(new Error("blocked"))})}function F0(t,e){return f3().then(a=>new Promise((n,l)=>{let i;try{i=a.transaction(Rc,t)}catch(r){a.close(),l(r);return}let o=e(i.objectStore(Rc));i.oncomplete=()=>{a.close(),n(o.result)},i.onerror=()=>{a.close(),l(i.error||o.error||new Error("tx"))},i.onabort=()=>{a.close(),l(i.error||new Error("abort"))}}))}async function p3(){let t={};for(let e of Yl){let a=await F0("readonly",n=>n.get(e));a&&(a.buf instanceof ArrayBuffer&&a.buf.byteLength>0?t[e]={blob:new Blob([a.buf],{type:a.type||"image/jpeg"}),w:a.w,h:a.h,at:a.at}:a.blob instanceof Blob&&a.blob.size>0&&(t[e]={blob:a.blob,w:a.w,h:a.h,at:a.at}))}return t}async function m3(t,e){let n={buf:await e.blob.arrayBuffer(),type:e.blob.type||"image/jpeg",w:e.w,h:e.h,at:e.at};await F0("readwrite",l=>l.put(n,t))}async function g3(t){await F0("readwrite",e=>e.delete(t))}function h3(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}}async function b3(t){if(typeof createImageBitmap=="function")try{let a=await createImageBitmap(t,{imageOrientation:"from-image"});if(a.width>0&&a.height>0)return{src:a,w:a.width,h:a.height,close:()=>a.close()}}catch{}let e=URL.createObjectURL(t);try{let a=new Image;if(a.decoding="async",await new Promise((n,l)=>{a.onload=()=>n(),a.onerror=()=>l(new Error("decode")),a.src=e}),!a.naturalWidth||!a.naturalHeight)throw new Error("decode");return{src:a,w:a.naturalWidth,h:a.naturalHeight,close:()=>URL.revokeObjectURL(e)}}catch(a){throw URL.revokeObjectURL(e),a}}async function y3(t){let e=await b3(t);try{let a=Math.min(1,u3/Math.max(e.w,e.h)),n=Math.max(1,Math.round(e.w*a)),l=Math.max(1,Math.round(e.h*a)),i=document.createElement("canvas");i.width=n,i.height=l;let o=i.getContext("2d");if(!o)throw new Error("canvas");o.fillStyle="#000",o.fillRect(0,0,n,l),o.drawImage(e.src,0,0,n,l);let r=await new Promise(s=>i.toBlob(s,"image/jpeg",.86));if(!r||r.size===0)throw new Error("encode");return{blob:r,w:n,h:l,at:Date.now()}}finally{e.close()}}function x3(){let t=document.getElementById("intro-lock");return!!t&&!t.hidden}function My(){let[t,e]=(0,ve.useState)(!1),[a,n]=(0,ve.useState)("loading"),[l,i]=(0,ve.useState)({}),[o,r]=(0,ve.useState)({}),[s,c]=(0,ve.useState)("front"),[g,h]=(0,ve.useState)(null),[u,b]=(0,ve.useState)(null),[S,C]=(0,ve.useState)(!1),E=(0,ve.useRef)({}),p=(0,ve.useRef)(!1);p.current=t,(0,ve.useEffect)(()=>{let k=document.getElementById("intro-lock"),z=()=>{x3()||p.current||d3()&&(h(null),C(!1),n("loading"),e(!0))};if(!k){z();return}let O=new MutationObserver(()=>z());return O.observe(k,{attributes:!0,attributeFilter:["hidden"]}),z(),()=>O.disconnect()},[]),(0,ve.useEffect)(()=>{if(!t)return;let k=!0;return p3().then(z=>{if(!k)return;i(z);let O=Yl.filter(F=>z[F]);c(O[0]||"front"),n(O.length?"view":"empty")}).catch(()=>{k&&(i({}),n("empty"),h("Couldn't open saved photos."))}),()=>{k=!1}},[t]),(0,ve.useEffect)(()=>{let k={};return Yl.forEach(z=>{let O=l[z];O&&(k[z]=URL.createObjectURL(O.blob))}),r(k),()=>{Object.values(k).forEach(z=>z&&URL.revokeObjectURL(z))}},[l]);let f=()=>{C(!1),document.documentElement.removeAttribute("data-pp-pending"),e(!1)},m=async(k,z)=>{if(!z)return;b(k),h(null);let O;try{O=await y3(z)}catch{b(null),h("Couldn't read that photo.");return}try{await m3(k,O),h3(),i(F=>({...F,[k]:O})),c(k),n("view")}catch{h("Couldn't save. Storage may be full.")}b(null)},v=async()=>{try{await g3(s);let k={...l};delete k[s],i(k);let z=Yl.filter(O=>k[O]);z.length?c(z[0]):n("empty")}catch{h("Couldn't delete.")}C(!1)};if(!t)return null;let T=k=>{let z=E.current[k];z&&(z.value="",z.click())},A=Yl.map(k=>(0,ot.jsx)("input",{ref:z=>{E.current[k]=z},type:"file",accept:"image/*",hidden:!0,"data-pp-file":k,onChange:z=>{let O=z.target.files&&z.target.files[0];m(k,O||void 0)}},k));return(0,ot.jsxs)("div",{className:"pp-root pp-"+a,role:"dialog","aria-label":"Progress photo",children:[(0,ot.jsx)("div",{className:"pp-bg"}),A,a==="loading"?(0,ot.jsx)("div",{className:"pp-col"}):null,a==="empty"?(0,ot.jsxs)("div",{className:"pp-col",children:[(0,ot.jsx)("span",{className:"pp-cap",children:"Day 1"}),(0,ot.jsx)("h1",{className:"pp-title",children:"Progress photo"}),(0,ot.jsx)("div",{className:"pp-slots",children:Yl.map(k=>(0,ot.jsxs)("button",{className:"pp-slot","data-pp-add":k,disabled:u!==null,onClick:()=>T(k),children:[(0,ot.jsxs)("svg",{viewBox:"0 0 24 24",width:"30",height:"30","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,ot.jsx)("path",{d:"M4 8h3l2-3h6l2 3h3v11H4z"}),(0,ot.jsx)("circle",{cx:"12",cy:"13",r:"3.5"})]}),(0,ot.jsx)("span",{children:u===k?"Saving\u2026":kr[k]})]},k))}),g?(0,ot.jsx)("p",{className:"pp-msg",role:"alert",children:g}):null,(0,ot.jsx)("button",{className:"pp-link","data-pp-skip":"",onClick:f,children:"Skip for now"})]}):null,a==="view"?(0,ot.jsxs)("div",{className:"pp-col pp-viewcol",onClick:()=>!S&&f(),children:[(0,ot.jsxs)("div",{className:"pp-stage",children:[o[s]?(0,ot.jsx)("img",{className:"pp-img",src:o[s],alt:kr[s]+" progress photo","data-pp-img":s}):null,(0,ot.jsxs)("span",{className:"pp-tag",children:[kr[s]," \xB7 Day 1"]})]}),(0,ot.jsxs)("div",{className:"pp-bar",onClick:k=>k.stopPropagation(),children:[(0,ot.jsx)("div",{className:"pp-tabs",children:Yl.map(k=>l[k]?(0,ot.jsx)("button",{className:"pp-tab"+(k===s?" on":""),"data-pp-tab":k,onClick:()=>c(k),children:kr[k]},k):(0,ot.jsx)("button",{className:"pp-tab add","data-pp-add":k,disabled:u!==null,onClick:()=>T(k),children:u===k?"\u2026":"+ "+kr[k]},k))}),(0,ot.jsxs)("div",{className:"pp-tools",children:[(0,ot.jsx)("button",{className:"pp-mini","data-pp-replace":"",disabled:u!==null,onClick:()=>T(s),children:"Replace"}),(0,ot.jsx)("button",{className:"pp-mini","data-pp-delete":"",onClick:()=>C(!0),children:"Delete"})]})]}),g?(0,ot.jsx)("p",{className:"pp-msg",role:"alert",children:g}):null,(0,ot.jsx)("span",{className:"pp-hint",children:"Tap to continue"}),S?(0,ot.jsxs)("div",{className:"pp-confirm",role:"alertdialog","aria-label":"Delete this photo?",onClick:k=>k.stopPropagation(),children:[(0,ot.jsx)("b",{children:"Delete this photo?"}),(0,ot.jsxs)("div",{className:"pp-confirm-btns",children:[(0,ot.jsx)("button",{className:"pp-cbtn","data-pp-del-no":"",onClick:()=>C(!1),children:"Cancel"}),(0,ot.jsx)("button",{className:"pp-cbtn danger","data-pp-del-yes":"",onClick:()=>{v()},children:"Delete"})]})]}):null]}):null]})}var ve,ot,s3,c3,Rc,u3,Yl,kr,Oy,By=Ue(()=>{ve=xt(ta()),ot=xt(te()),s3=Date.UTC(2027,0,2,5,0,0),c3="habits-photos",Rc="progress",u3=1600,Yl=["front","side","back"],kr={front:"Front",side:"Side",back:"Back"};Oy=`
.pp-root { position: fixed; inset: 0; z-index: 400; background: #070914; color: #F7F5EE; overflow: hidden; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif; }
.pp-bg { position: absolute; inset: 0; background: radial-gradient(85% 58% at 50% 36%, rgba(35, 48, 102, 0.55) 0%, rgba(12, 17, 38, 0.88) 56%, #060812 100%); }
.pp-col { position: relative; z-index: 2; max-width: 430px; height: 100%; margin: 0 auto; box-sizing: border-box;
  padding: calc(env(safe-area-inset-top, 0px) + 24px) 22px calc(env(safe-area-inset-bottom, 0px) + 22px);
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.pp-cap { display: inline-flex; align-items: center; margin: 0 0 14px; padding: 5px 14px; border-radius: 999px; background: rgba(255, 209, 102, 0.14); color: #FFE08C; border: 1px solid rgba(255, 209, 102, 0.36); font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.pp-title { margin: 0 0 26px; font-family: var(--font-display, "Oswald"), sans-serif; font-weight: 700; font-size: 44px; line-height: 1.05; letter-spacing: .03em; text-transform: uppercase; color: #FFFDF7; }
.pp-slots { display: flex; gap: 12px; width: 100%; justify-content: center; }
.pp-slot { flex: 1; max-width: 120px; aspect-ratio: 3 / 4; border-radius: 18px; border: 1.5px dashed rgba(255, 214, 120, 0.38); background: rgba(16, 22, 46, 0.72); color: #E8EEF9; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; font-family: var(--font-display, "Oswald"), sans-serif; font-size: 15px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; -webkit-tap-highlight-color: transparent; }
.pp-slot:active { border-color: #FFD166; background: rgba(255, 209, 102, 0.12); }
.pp-link { margin-top: 30px; padding: 10px 18px; background: none; border: none; color: #9BA7C8; font-size: 14px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(255, 209, 102, 0.35); cursor: pointer; }
.pp-msg { margin: 16px 0 0; color: #FFD166; font-size: 14px; }
.pp-viewcol { padding-left: 12px; padding-right: 12px; justify-content: flex-start; cursor: pointer; }
.pp-stage { position: relative; flex: 1 1 auto; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; }
.pp-img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 16px; border: 1px solid rgba(255, 214, 120, 0.28); box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65); background: #000; }
.pp-tag { position: absolute; left: 10px; top: 10px; padding: 4px 10px; background: rgba(7, 9, 20, 0.78); border: 1px solid rgba(255, 214, 120, 0.26); border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #FFE49E; }
.pp-bar { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; }
.pp-tabs { display: flex; gap: 6px; }
.pp-tab { height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(16, 22, 46, 0.78); color: #D5DDF0; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.pp-tab.on { background: #FFD166; color: #160F02; border-color: #FFF0B8; }
.pp-tab.add { border-style: dashed; opacity: .82; }
.pp-tools { display: flex; gap: 4px; }
.pp-mini { height: 34px; padding: 0 8px; background: none; border: none; color: #9BA7C8; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; text-decoration: underline; text-underline-offset: 4px; }
.pp-hint { margin-top: 10px; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: #8E9BBE; }
.pp-confirm { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(310px, 86vw); box-sizing: border-box; padding: 20px 18px; border-radius: 20px; background: #10162E; border: 1px solid rgba(255, 214, 120, 0.34); box-shadow: 0 20px 54px rgba(0, 0, 0, 0.7); }
.pp-confirm b { font-family: var(--font-display, "Oswald"), sans-serif; font-weight: 600; font-size: 22px; color: #FFFDF7; }
.pp-confirm-btns { display: flex; gap: 10px; margin-top: 14px; }
.pp-cbtn { flex: 1; height: 44px; border-radius: 12px; font-size: 15px; font-weight: 700; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.08); color: #F7F5EE; }
.pp-cbtn.danger { background: #DC3545; border-color: #FF6B7A; color: #fff; }
@media (max-height: 700px) { .pp-title { font-size: 38px; margin-bottom: 20px; } }
`});var V3=pa(()=>{var L=xt(ta()),Qy=xt(Sb());u2();z2();C0();xr();iy();T0();dn();$n();sy();gy();Ay();By();var d=xt(te()),U0="habits-v2-days",_y="habits-v2-hero",Ry="habits-v2-tasks",Ly="habits-v2-spends",Hy="habits-v2-goal",Fc="habits-v2-links",j0="habits-v2-confirmed",jl="2026-11-30",Sr=10,v3="#3DCF7A",ql=["gym","cook","hygiene","steps","pray"],ll={gym:{accent:"#FF3B3B",soft:"rgba(255,59,59,.22)",deep:"#B0122A"},cook:{accent:"#FFB020",soft:"rgba(255,176,32,.2)",deep:"#B07400"},hygiene:{accent:"#3A9BFF",soft:"rgba(58,155,255,.22)",deep:"#1B5FB8"},steps:{accent:"#2ED3A8",soft:"rgba(46,211,168,.2)",deep:"#14917A"},pray:{accent:"#F7DE9A",soft:"rgba(247,222,154,.2)",deep:"#B5963C"}},Y0={gym:"Gym",cook:"Food",hygiene:"Hygiene",steps:"Steps",pray:"Pray"},w3=[{key:"breakfast",label:"Breakfast"},{key:"lunch",label:"Lunch"},{key:"dinner",label:"Dinner"}];function Nr(){return{gym:!1,steps:!1,pray:!1,cook:{breakfast:!1,lunch:!1,dinner:!1},hygiene:{shower:!1,brushAm:!1,brushPm:!1}}}var Fy=t=>String(t).padStart(2,"0");function G0(t){return t.getFullYear()+"-"+Fy(t.getMonth()+1)+"-"+Fy(t.getDate())}function k3(t){return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1).getTime()-t.getTime()}function S3(t){return t.toLowerCase().trim().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"").slice(0,60)}function Uc(){return"t"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}function Xy(t){return w3.filter(e=>t.cook[e.key]).length}function Ky(t){return(t.hygiene.shower?1:0)+(t.hygiene.brushAm?1:0)+(t.hygiene.brushPm?1:0)}function Gl(t,e){return t==="gym"?e.gym:t==="steps"?e.steps:t==="pray"?e.pray:t==="cook"?Xy(e)===3:Ky(e)===3}function N3(t,e){return t==="cook"?{done:Xy(e),total:3}:t==="hygiene"?{done:Ky(e),total:3}:null}function Uy(t){return ql.filter(e=>Gl(e,t)).length}function bn(t){return t?ql.every(e=>Gl(e,t)):!1}function Yy(t){return{...t,cook:{...t.cook},hygiene:{...t.hygiene}}}function Yc(t,e){return!!e&&bn(t)}function C3(t,e,a){let n=0,l=to(a);for(;;){let i=G0(l);if(i<jl)break;if(Yc(t[i],e[i]))n+=1,l.setDate(l.getDate()-1);else break}return n}function to(t){let e=t.split("-").map(a=>parseInt(a,10));return new Date(e[0],e[1]-1,e[2])}function jy(t,e){let a=[],n=to(t),l=to(e);if(n.getTime()>l.getTime())return a;for(;n.getTime()<=l.getTime();)a.push(G0(n)),n.setDate(n.getDate()+1);return a}function Lc(t){return to(t).toLocaleDateString("en-US",{month:"long",day:"numeric"})}function qa(t){let e=t<0?"-":"",a=Math.abs(t),n=Number.isInteger(a)?String(a):a.toFixed(2);return e+"$"+n}function ja(t){let e=parseFloat(t.replace(/[^0-9.]/g,""));return!isFinite(e)||e<=0?null:Math.round(e*100)/100}function $i(t,e){try{let a=localStorage.getItem(t);if(a)return JSON.parse(a)}catch{}return e}function Ga(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function T3(t){try{let e=localStorage.getItem(j0);if(e===null){let l={};return Object.keys(t).forEach(i=>{bn(t[i])&&(l[i]=!0)}),Ga(j0,l),l}let a=JSON.parse(e),n={};if(Array.isArray(a))return a.forEach(l=>{typeof l=="string"&&l&&(n[l]=!0)}),n;if(a&&typeof a=="object")return Object.keys(a).forEach(l=>{a[l]&&(n[l]=!0)}),n}catch{}return{}}var jc="https://krillion.io/",Hc=[{id:"link:krilion",label:"Krillion",url:jc}];function E3(t){try{let e=new URL(t).host.replace(/^www\./,"");return/^krilion\.io$/i.test(e)}catch{return!1}}function z3(t){let e=!1;return{list:t.map(n=>{let l=n.label,i=n.url;return n.id==="link:krilion"?(l!=="Krillion"&&(l="Krillion",e=!0),i!==jc&&(i=jc,e=!0)):(E3(i)&&(i=jc,e=!0),/^krilion$/i.test(l.trim())&&(l="Krillion",e=!0)),l!==n.label||i!==n.url?{...n,label:l,url:i}:n}),changed:e}}function Cr(t){let e=t.trim();if(!e)return null;/^https?:\/\//i.test(e)||(e="https://"+e);try{let a=new URL(e);return a.protocol!=="http:"&&a.protocol!=="https:"?null:a.href}catch{return null}}function Zy(t){try{return new URL(t).host.replace(/^www\./,"")}catch{return t}}function D3(){try{let t=localStorage.getItem(Fc);if(t===null)return Ga(Fc,Hc),Hc.slice();let e=JSON.parse(t);if(!Array.isArray(e))return Hc.slice();let a=e.filter(i=>i&&typeof i.label=="string"&&typeof i.url=="string"&&Cr(i.url)).map(i=>({id:String(i.id||"link:"+Uc()),label:String(i.label).trim()||Zy(i.url),url:Cr(i.url)})),{list:n,changed:l}=z3(a);return l&&Ga(Fc,n),n}catch{return Hc.slice()}}function Vt(t=10){try{Te().haptics&&"vibrate"in navigator&&navigator.vibrate(t)}catch{}}var A3=`
:root {
  --bg: #110609;
  --bg-elev: #1A0A0E;
  --card: #1E0C10;
  --card-2: #2A1216;
  --line: rgba(255,72,72,.13);
  --line-strong: rgba(255,92,92,.26);
  --text: #F8F1F1;
  --text-2: #C9B4B4;
  --text-3: #8E7373;
  --red: #FF3B3B;
  --shadow: 0 18px 40px rgba(0,0,0,.38);
  --radius-xl: 28px;
  --radius-lg: 22px;
  --ease: cubic-bezier(.22,.9,.28,1);
  --spring: cubic-bezier(.34,1.4,.64,1);
}
* { box-sizing: border-box; }
html, body, #root {
  margin: 0; padding: 0;
  min-height: 100%; min-height: 100dvh;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-text-size-adjust: 100%;
  -webkit-tap-highlight-color: transparent;
  color-scheme: dark;
  overflow-x: hidden;
}
body { overscroll-behavior: none; }
button { font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; -webkit-touch-callout: none; user-select: none; }
input { font-family: inherit; font-size: 16px; }

.app {
  min-height: 100dvh;
  padding-top: calc(env(safe-area-inset-top, 0px) + 18px);
  padding-left: calc(env(safe-area-inset-left, 0px) + 20px);
  padding-right: calc(env(safe-area-inset-right, 0px) + 20px);
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 118px);
  max-width: 430px;
  margin: 0 auto;
  position: relative;
}
.header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-rows: auto auto auto;
  column-gap: 10px;
  align-items: start;
  margin-bottom: 22px;
}
.kicker { grid-column: 1; grid-row: 1; }
.title { grid-column: 1; grid-row: 2; }
.date { grid-column: 1; grid-row: 3; }
.kicker {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--text-3);
  margin: 0 0 4px;
}
.title {
  margin: 0;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
}
.date {
  margin: 6px 0 0;
  font-size: 16px;
  color: var(--text-2);
  font-weight: 500;
}
.icon-btn {
  grid-column: 3; grid-row: 1;
  width: 44px; height: 44px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--card);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 220ms var(--spring), background 200ms var(--ease);
}
.icon-btn:active { transform: scale(.92); background: var(--card-2); }

.hero, .tile, .row, .chip, .fab, .add-btn, .icon-btn, .sheet-close {
  transition: scale 260ms var(--spring), transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease);
}
.pressable:active { transform: scale(.96); }

.hero {
  position: relative;
  width: 100%;
  min-height: 200px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--line);
  background: var(--card);
  padding: 22px 22px 20px;
  text-align: left;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0,0,0,.22);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}
.hero.done { border-color: transparent; }
.hero-glow {
  position: absolute; inset: -40% -20% auto auto;
  width: 240px; height: 240px; border-radius: 50%;
  filter: blur(40px); opacity: .35; pointer-events: none;
  transition: opacity 400ms var(--ease);
}
.hero.done .hero-glow { opacity: .55; }
.hero-top { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.hero-well {
  width: 56px; height: 56px; border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
}
.focus {
  font-size: 12px; font-weight: 600; letter-spacing: .14em;
  text-transform: uppercase; color: var(--text-2);
  margin: 0 0 6px;
}
.hero-name { margin: 0; font-size: 30px; font-weight: 700; letter-spacing: -.03em; line-height: 1.05; }
.hero-sub { margin: 6px 0 0; font-size: 15px; color: var(--text-2); font-weight: 500; }
.bar { height: 6px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
.bar > span { display: block; height: 100%; border-radius: 99px; transition: width 500ms var(--ease); }

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 14px;
}
.tile {
  position: relative;
  min-height: 176px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--card);
  padding: 16px;
  text-align: left;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 8px 20px rgba(0,0,0,.16);
}
.tile.done { border-color: transparent; }
.tile-well {
  width: 40px; height: 40px; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
}
.tile-name { margin: 0; font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.tile-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.prog {
  font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums;
  color: var(--text-2);
}
.check {
  width: 28px; height: 28px; border-radius: 99px;
  display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.check.pop { animation: pop 420ms var(--spring); }
@keyframes pop { 0% { transform: scale(.6); } 60% { transform: scale(1.12); } 100% { transform: scale(1); } }

.fab-space { height: 0; }
.fab {
  position: fixed;
  right: calc(env(safe-area-inset-right, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 22px);
  width: 56px; height: 56px;
  border-radius: 20px;
  background: #F4F4F5;
  color: #111;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 10px 28px rgba(0,0,0,.4);
  z-index: 30;
}
.fab:active { transform: scale(.92); }
.extras-fab {
  position: fixed;
  left: calc(env(safe-area-inset-left, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 22px);
  width: 52px; height: 52px;
  border-radius: 16px;
  background: linear-gradient(160deg, #3A3220 0%, #1A1814 72%);
  color: #E8C87A;
  border: 1px solid rgba(212,177,90,.48);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 16px rgba(212,177,90,.24), 0 10px 24px rgba(0,0,0,.32);
  z-index: 37;
}
.extras-fab:active { transform: scale(.92); }
.extras-fab.open {
  border-color: rgba(232,200,122,.75);
  box-shadow: 0 0 22px rgba(212,177,90,.36), 0 10px 24px rgba(0,0,0,.32);
}
.backdrop.extras-dim {
  background: rgba(0,0,0,.32);
  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  z-index: 34;
}
.extras-menu {
  position: fixed;
  left: calc(env(safe-area-inset-left, 0px) + 20px);
  bottom: calc(env(safe-area-inset-bottom, 0px) + 84px);
  width: 228px;
  background: #16181C;
  border: 1px solid rgba(212,177,90,.24);
  border-radius: 20px;
  padding: 8px;
  box-shadow: 0 18px 44px rgba(0,0,0,.5);
  z-index: 36;
  animation: extras-in 280ms var(--spring);
}
@keyframes extras-in {
  from { opacity: 0; transform: translateY(12px) scale(.96); }
  to { opacity: 1; transform: none; }
}
.extras-head {
  font-size: 11px; font-weight: 600; letter-spacing: .14em;
  text-transform: uppercase; color: #D4B15A;
  padding: 6px 10px 8px;
}
.extras-row { display: flex; align-items: center; width: 100%; }
.extras-item {
  flex: 1;
  min-width: 0;
  min-height: 46px;
  padding: 0 12px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  font-size: 16px; font-weight: 650;
  text-align: left; color: var(--text);
}
.extras-item:active { background: var(--card-2); }
.extras-item span { color: var(--text-3); font-size: 14px; font-weight: 600; }
.extras-add {
  width: 100%;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 14px;
  display: flex; align-items: center; gap: 6px;
  font-size: 14px; font-weight: 600; color: var(--text-3);
  text-align: left;
}
.extras-add:active { background: var(--card-2); }
.extras-form { padding: 6px 4px 4px; display: flex; flex-direction: column; gap: 8px; }
.extras-form .field { height: 42px; font-size: 16px; }
.extras-form .primary-btn { height: 40px; }
.extras-remove {
  width: 28px; height: 28px; border-radius: 9px; flex-shrink: 0;
  color: var(--text-3); font-size: 18px; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
}

.badge {
  position: absolute; top: -5px; right: -5px;
  min-width: 22px; height: 22px; padding: 0 6px;
  border-radius: 99px; background: var(--red); color: #fff;
  font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid var(--bg);
}

.backdrop {
  position: fixed; inset: 0; z-index: 40;
  background: rgba(0,0,0,.52);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  animation: fade .24s var(--ease);
}
.backdrop.nested { background: rgba(0,0,0,.25); }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }

.sheet {
  position: fixed; left: 0; right: 0; bottom: 0;
  max-width: 430px; margin: 0 auto;
  background: #16181C;
  border: 1px solid var(--line);
  border-bottom: none;
  border-radius: 28px 28px 0 0;
  padding: 10px 20px calc(env(safe-area-inset-bottom, 0px) + 20px);
  z-index: 41;
  box-shadow: 0 -16px 50px rgba(0,0,0,.45);
  animation: up 380ms var(--spring);
  max-height: min(86dvh, 720px);
  display: flex; flex-direction: column;
}
.sheet.nested { z-index: 43; }
@keyframes up { from { transform: translateY(110%); } to { transform: none; } }
.handle { width: 40px; height: 5px; border-radius: 99px; background: rgba(255,255,255,.22); margin: 0 auto 14px; flex-shrink: 0; }
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.sheet-title { margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -.02em; }
.sheet-close {
  min-width: 44px; height: 36px; padding: 0 12px;
  border-radius: 12px; background: var(--card-2); color: var(--text-2);
  font-size: 15px; font-weight: 600;
}
.sheet-close:active { transform: scale(.95); }
.rows { display: flex; flex-direction: column; gap: 10px; overflow: auto; }
.row {
  width: 100%;
  min-height: 64px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--card);
  padding: 12px 14px;
  display: flex; align-items: center; gap: 14px;
  text-align: left;
}
.row:active { transform: scale(.98); }
.row.done { background: var(--card-2); }
.row-label { flex: 1; min-width: 0; font-size: 17px; font-weight: 600; }
.row-note { display: block; margin-top: 2px; font-size: 13px; font-weight: 500; color: var(--text-3); }
.chev { color: var(--text-3); }

.composer { display: flex; gap: 8px; margin-top: 14px; }
.composer input {
  flex: 1; min-width: 0; min-height: 46px; padding: 0 14px;
  border-radius: 14px; border: 1px solid var(--line); background: var(--bg-elev); color: var(--text);
  outline: none;
}
.composer input:focus { border-color: var(--line-strong); }
.add-btn {
  min-width: 64px; height: 46px; padding: 0 16px;
  border-radius: 14px; background: #F4F4F5; color: #111; font-weight: 650; font-size: 15px;
}
.add-btn:active { transform: scale(.96); }
.empty { text-align: center; color: var(--text-3); font-size: 15px; padding: 22px 8px; }

.toast {
  position: fixed; left: 20px; right: 20px;
  bottom: calc(env(safe-area-inset-bottom, 0px) + 92px);
  max-width: 390px; margin: 0 auto;
  background: #F4F4F5; color: #111;
  border-radius: 16px; padding: 12px 16px;
  font-size: 15px; font-weight: 600;
  box-shadow: var(--shadow); z-index: 50;
  animation: toast 360ms var(--spring);
  text-align: center;
}
@keyframes toast { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }

.earn-chip-wrap {
  grid-column: 2; grid-row: 1 / 4;
  align-self: center;
  position: relative;
  justify-self: end;
}
.earn-chip {
  min-width: 86px;
  padding: 8px 12px 7px;
  border-radius: 16px;
  background: radial-gradient(120% 140% at 50% 0%, rgba(61,207,122,.18), var(--card) 64%);
  border: 1px solid rgba(61,207,122,.34);
  box-shadow: 0 0 18px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18);
  text-align: left;
  display: block;
}
.earn-chip.open {
  border-color: rgba(61,207,122,.6);
  box-shadow: 0 0 24px rgba(61,207,122,.32), 0 6px 16px rgba(0,0,0,.18);
}
.earn-chip.pop { animation: earn-pop 620ms var(--spring); }
@keyframes earn-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
.earn-k {
  margin: 0;
  font-size: 10px; font-weight: 600; letter-spacing: .12em;
  text-transform: uppercase; color: var(--text-3);
}
.earn-amt {
  margin: 1px 0 0;
  font-size: 22px; font-weight: 700; letter-spacing: -.04em;
  font-variant-numeric: tabular-nums; line-height: 1.1;
  color: #3DCF7A;
  text-shadow: 0 0 16px rgba(61,207,122,.65), 0 0 2px rgba(61,207,122,.4);
}
.earn-plus {
  position: absolute; left: 50%; top: -2px;
  transform: translate(-50%, 0);
  color: #3DCF7A; font-weight: 800; font-size: 15px; letter-spacing: -.02em;
  text-shadow: 0 0 12px rgba(61,207,122,.9);
  animation: plus-fly 1100ms var(--ease) forwards;
  pointer-events: none; white-space: nowrap; z-index: 5;
}
@keyframes plus-fly {
  0% { opacity: 0; transform: translate(-50%, 10px) scale(.85); }
  18% { opacity: 1; }
  100% { opacity: 0; transform: translate(-50%, -30px) scale(1); }
}
.earn-dot {
  position: absolute; left: 50%; top: 50%;
  width: 7px; height: 7px; border-radius: 50%;
  animation: earn-dot 820ms var(--ease) forwards;
  pointer-events: none; z-index: 4;
}
@keyframes earn-dot {
  0% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
  100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.35); }
}

.goal-block { text-align: center; margin: 2px 0 12px; }
.ring-wrap { width: 148px; height: 148px; margin: 0 auto 10px; position: relative; }
.ring-center {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  pointer-events: none;
}
.ring-amt {
  margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -.04em;
  font-variant-numeric: tabular-nums; line-height: 1; color: #3DCF7A;
  text-shadow: 0 0 16px rgba(61,207,122,.55);
}
.ring-of { margin: 3px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.goal-name-row { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
.goal-name { margin: 0; font-size: 17px; font-weight: 650; letter-spacing: -.02em; }
.edit-btn {
  font-size: 13px; font-weight: 650; color: var(--text);
  color: #D4B15A;
  padding: 4px 8px; border-radius: 8px; background: rgba(212,177,90,.12);
}
.goal-sub { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.stats {
  display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;
  margin: 0 0 12px;
}
.stat {
  background: rgba(255,255,255,.04);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 8px 8px 9px;
  text-align: center;
}
.stat b { display: block; font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.stat b.earn { color: #3DCF7A; text-shadow: 0 0 10px rgba(61,207,122,.4); }
.stat span { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--text-3); }
.spend-btn, .primary-btn {
  width: 100%; height: 44px; border-radius: 14px;
  background: #F4F4F5; color: #111;
  font-size: 15px; font-weight: 650;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  flex-shrink: 0;
}
.spend-btn:active, .primary-btn:active { transform: scale(.96); }
.spend-btn:disabled, .primary-btn:disabled { opacity: .45; transform: none; }
.ledger { display: flex; flex-direction: column; gap: 7px; margin-top: 14px; overflow: auto; }
.led {
  display: flex; align-items: center; gap: 12px;
  min-height: 52px; padding: 8px 12px;
  border-radius: 16px; background: var(--card); border: 1px solid var(--line);
}
.led.today { background: var(--bg-elev); }
.led-mark {
  width: 34px; height: 34px; border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; flex-shrink: 0;
}
.led-mark.plus { background: rgba(61,207,122,.18); color: #3DCF7A; }
.led-mark.minus { background: rgba(255,69,58,.16); color: #FF7A73; }
.led-mark.wait { background: rgba(255,255,255,.06); color: var(--text-3); }
.led-body { flex: 1; min-width: 0; }
.led-title { margin: 0; font-size: 15px; font-weight: 650; }
.led-note { margin: 2px 0 0; font-size: 12px; font-weight: 500; color: var(--text-3); }
.led-amt { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
.led-amt.plus { color: #3DCF7A; }
.led-amt.minus { color: #FF7A73; }
.led-amt.wait { color: var(--text-3); }
.led-bal { display: block; text-align: right; font-size: 11px; font-weight: 600; color: var(--text-3); margin-top: 2px; font-variant-numeric: tabular-nums; }
.field-label { margin: 14px 0 6px; font-size: 13px; font-weight: 600; color: var(--text-2); }
.field-label:first-of-type { margin-top: 2px; }
.field {
  width: 100%; height: 48px; padding: 0 14px;
  border-radius: 14px; border: 1px solid var(--line); background: var(--bg-elev);
  color: var(--text); font-size: 16px; font-weight: 550;
  outline: none; font-variant-numeric: tabular-nums;
}
.field:focus { border-color: var(--line-strong); }
.hint-card {
  margin: 16px 0 18px;
  border-radius: 20px;
  border: 1px solid rgba(212,177,90,.28);
  background: linear-gradient(180deg, rgba(212,177,90,.14) 0%, #181B20 100%);
  padding: 14px 16px;
  display: flex; align-items: center; gap: 14px;
}
.hint-copy { flex: 1; min-width: 0; }
.hint-days { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.03em; line-height: 1.15; }
.hint-sub { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); }
.mini-ring { flex-shrink: 0; position: relative; width: 72px; height: 72px; }
.mini-center {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; letter-spacing: -.02em; color: #D4B15A;
}
.ghost-btn {
  width: 100%; margin-top: 10px; height: 40px;
  font-size: 14px; font-weight: 600; color: var(--text-3);
}

.back-day {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin: -6px 0 14px;
  padding: 10px 12px;
  border-radius: 16px;
  background: var(--card);
  border: 1px solid var(--line);
  width: 100%;
  text-align: left;
  color: var(--text);
  font-size: 14px; font-weight: 650;
}
.back-day:active { transform: scale(.98); }
.back-day span { color: var(--text-2); font-weight: 600; }
.hist-meta { font-size: 13px; font-weight: 650; font-variant-numeric: tabular-nums; color: var(--text-2); flex-shrink: 0; }
.hist-meta.plus { color: #3DCF7A; }

/* confirm + celebration */
.confirm-card {
  width: 100%; max-width: 342px;
  background: #16181C;
  border: 1px solid var(--line-strong);
  border-radius: 28px;
  padding: 28px 22px 20px;
  box-shadow: var(--shadow);
  text-align: center;
  animation: extras-in 280ms var(--spring);
  z-index: 61;
  position: relative;
}
.confirm-card h2 {
  margin: 0 0 8px;
  font-size: 24px; font-weight: 700; letter-spacing: -.03em; line-height: 1.2;
}
.confirm-card .confirm-sub {
  margin: 0 0 22px;
  font-size: 16px; font-weight: 500; color: var(--text-2); line-height: 1.4;
}
.confirm-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.confirm-no, .confirm-yes {
  height: 54px; border-radius: 16px;
  font-size: 17px;
}
.confirm-no {
  background: var(--card-2); border: 1px solid var(--line);
  font-weight: 650; color: var(--text);
}
.confirm-yes {
  background: #3DCF7A; color: #0B0C0E;
  font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.28);
}
.confirm-no:active, .confirm-yes:active { transform: scale(.96); }
.backdrop.confirm-dim { z-index: 60; background: rgba(0,0,0,.62); }

.cele-overlay {
  position: fixed; inset: 0; z-index: 70;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 118px) 20px calc(env(safe-area-inset-bottom, 0px) + 28px);
  background: rgba(6,8,10,.72);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  animation: fade .4s var(--ease);
  overflow: hidden;
  cursor: pointer;
}
.cele-overlay.out { animation: cele-out .32s var(--ease) forwards; }
@keyframes cele-out { to { opacity: 0; } }
.header.cele-front {
  position: relative;
  z-index: 86;
  pointer-events: none;
}
.header.cele-front .kicker,
.header.cele-front .title,
.header.cele-front .date,
.header.cele-front .icon-btn {
  opacity: 0;
  transition: opacity .35s var(--ease);
}
.earn-chip-wrap.front { z-index: 86; }
.earn-chip.boom {
  animation: earn-boom 720ms var(--spring);
  box-shadow: 0 0 36px rgba(61,207,122,.7), 0 0 0 10px rgba(61,207,122,.18), 0 6px 16px rgba(0,0,0,.18);
}
@keyframes earn-boom {
  0% { transform: scale(1); box-shadow: 0 0 18px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18); }
  35% { transform: scale(1.16); box-shadow: 0 0 42px rgba(61,207,122,.85), 0 0 0 14px rgba(61,207,122,.22), 0 6px 16px rgba(0,0,0,.18); }
  100% { transform: scale(1); }
}
.cele-title {
  margin: 0;
  font-size: 36px; font-weight: 700; letter-spacing: -.045em; line-height: 1;
  text-align: center;
  animation: cele-pop 700ms var(--spring) both;
  text-shadow: 0 0 28px rgba(61,207,122,.35);
}
.cele-sub {
  margin: 10px 0 0;
  font-size: 17px; font-weight: 600; color: var(--text-2);
  text-align: center;
  animation: cele-pop 700ms var(--spring) 80ms both;
}
.cele-streak {
  margin: 8px 0 0;
  font-size: 14px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  color: #D4B15A;
  animation: cele-pop 700ms var(--spring) 140ms both;
}
@keyframes cele-pop {
  from { opacity: 0; transform: translateY(14px) scale(.94); }
  to { opacity: 1; transform: none; }
}
.cele-stage { position: relative; margin: 18px 0 8px; width: 200px; height: 210px; }
.mascot {
  width: 200px; height: 210px;
  transform-origin: 50% 88%;
  position: relative;
}
.mascot-hand {
  position: absolute; width: 6px; height: 6px;
  left: 158px; top: 70px;
  pointer-events: none;
}
.cele-stage:has(.pose-windup) .mascot-hand { left: 36px; top: 28px; }
.cele-stage:has(.pose-throw) .mascot-hand { left: 176px; top: 52px; }
.mascot.pose-in { animation: mascot-in 560ms var(--spring) both; }
.mascot.pose-party { animation: mascot-dance 700ms var(--ease) infinite; }
.mascot.pose-windup { transform: rotate(-16deg) translate(-6px, 4px) scale(1.04); transition: transform 280ms var(--ease); }
.mascot.pose-throw { transform: rotate(14deg) translate(10px, -8px); transition: transform 160ms var(--spring); }
.mascot.pose-cheer { animation: mascot-cheer 700ms var(--spring) infinite; }
@keyframes mascot-in {
  from { opacity: 0; transform: translateY(36px) scale(.8); }
  to { opacity: 1; transform: none; }
}
@keyframes mascot-dance {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  25% { transform: translateY(-20px) rotate(4deg); }
  50% { transform: translateY(0) rotate(-3deg); }
  75% { transform: translateY(-14px) rotate(5deg); }
}
@keyframes mascot-cheer {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.05); }
}
.mascot .arm-l, .mascot .arm-r, .mascot .leg-l, .mascot .leg-r { transform-box: fill-box; }
.mascot.pose-party .arm-l { animation: arm-l 700ms var(--ease) infinite; transform-origin: 90% 20%; }
.mascot.pose-party .arm-r { animation: arm-r 700ms var(--ease) infinite; transform-origin: 10% 20%; }
.mascot.pose-windup .arm-r { transform-origin: 16px 58px; transform: rotate(-70deg); transition: transform 280ms var(--ease); }
.mascot.pose-throw .arm-r { transform-origin: 16px 58px; transform: rotate(55deg); transition: transform 160ms var(--spring); }
.mascot.pose-cheer .arm-l, .mascot.pose-cheer .arm-r { animation: arms-up 700ms var(--spring) infinite; transform-origin: 50% 20%; }
@keyframes arm-l {
  0%, 100% { transform: rotate(12deg); }
  50% { transform: rotate(-18deg); }
}
@keyframes arm-r {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(22deg); }
}
@keyframes arms-up {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }
}
.confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.confetti-bit {
  position: absolute; top: -16px;
  animation-name: confetti-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  border-radius: 2px;
}
.confetti-bit.circle { border-radius: 50%; }
.confetti-bit.strip { border-radius: 8px; }
@keyframes confetti-fall {
  0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 1; }
  85% { opacity: 1; }
  100% { transform: translate3d(var(--drift), 110vh, 0) rotate(360deg); opacity: 0; }
}
.money-bag {
  position: fixed; left: 0; top: 0;
  width: 58px; height: 58px;
  margin-left: -29px; margin-top: -29px;
  z-index: 90;
  pointer-events: none;
  will-change: transform;
  filter: drop-shadow(0 8px 12px rgba(0,0,0,.35));
}
.cele-goal { margin-top: 6px; text-align: center; animation: cele-pop 700ms var(--spring) 200ms both; }
.cele-goal-name { margin: 4px 0 0; font-size: 14px; font-weight: 650; color: var(--text-2); }
.cele-skip {
  margin-top: auto;
  padding-top: 16px;
  font-size: 13px; font-weight: 600; letter-spacing: .08em;
  text-transform: uppercase; color: var(--text-3);
}

@media (prefers-reduced-motion: reduce) {

  .hero, .tile, .row, .chip, .fab, .extras-fab, .add-btn, .icon-btn, .sheet-close, .bar > span, .hero-glow, .earn-chip, .spend-btn, .primary-btn { transition: none !important; }
  .sheet, .backdrop, .toast, .check.pop, .earn-chip.pop, .earn-plus, .earn-dot, .extras-menu, .cele-overlay, .mascot, .confetti-bit, .cele-title, .cele-sub, .cele-streak, .earn-chip.boom { animation: none !important; }
  .pressable:active, .fab:active, .extras-fab:active, .icon-btn:active, .row:active, .add-btn:active, .spend-btn:active, .primary-btn:active, .row-edit:active { transform: none; }
  .earn-plus, .earn-dot { display: none; }
}
`;function Tr(t){let e=t.size||22;return(0,d.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:t.children})}function M3({size:t=22,color:e="currentColor"}){return(0,d.jsx)(Tr,{size:t,children:(0,d.jsx)("path",{d:"M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11",stroke:e,strokeWidth:"2.1",strokeLinecap:"round"})})}function O3({size:t=22,color:e="currentColor"}){return(0,d.jsxs)(Tr,{size:t,children:[(0,d.jsx)("path",{d:"M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z",stroke:e,strokeWidth:"2",strokeLinejoin:"round"}),(0,d.jsx)("path",{d:"M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5",stroke:e,strokeWidth:"2",strokeLinecap:"round"})]})}function B3({size:t=22,color:e="currentColor"}){return(0,d.jsx)(Tr,{size:t,children:(0,d.jsx)("path",{d:"M12 3.5s5 5.2 5 9a5 5 0 1 1-10 0c0-3.8 5-9 5-9z",stroke:e,strokeWidth:"2",strokeLinejoin:"round"})})}function _3({size:t=22,color:e="currentColor"}){return(0,d.jsxs)(Tr,{size:t,children:[(0,d.jsx)("path",{d:"M8.4 6.2c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z",fill:e}),(0,d.jsx)("path",{d:"M8.15 12.5c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z",fill:e}),(0,d.jsx)("path",{d:"M15.7 10.1c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z",fill:e}),(0,d.jsx)("path",{d:"M15.45 16.4c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z",fill:e})]})}function R3({size:t=22,color:e="currentColor"}){return(0,d.jsxs)(Tr,{size:t,children:[(0,d.jsx)("path",{d:"M12 3.5l.7 2.1H15l-1.8 1.3.7 2.1L12 7.7 10.1 9l.7-2.1L9 5.6h2.3L12 3.5z",fill:e}),(0,d.jsx)("path",{d:"M9.2 12.2c0-1.2.8-2.2 2-2.6.3 1.3 1.4 2.3 2.8 2.6 0 3.2-1.4 6.3-4.8 8-3.4-1.7-4.8-4.8-4.8-8 .9.1 1.8-.3 2.4-.9.6.8 1.5 1.3 2.4 1.5z",stroke:e,strokeWidth:"1.7",strokeLinejoin:"round"})]})}function L3({size:t=16,color:e="#fff"}){return(0,d.jsx)("svg",{className:"check-svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,d.jsx)("path",{d:"M5.5 12.8l4.2 4.2L18.8 7.6",stroke:e,strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function Pi(){return(0,d.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,d.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function qy({size:t=14}){return(0,d.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,d.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function H3({value:t}){let[e,a]=(0,L.useState)(t);return(0,L.useEffect)(()=>{if(va()||e===t){a(t);return}let l=e,i=performance.now(),o=560,r=0,s=c=>{let g=Math.min(1,(c-i)/o),h=1-Math.pow(1-g,3),u=l+(t-l)*h,b=Number.isInteger(t)&&Number.isInteger(l)?Math.round(u):Math.round(u*100)/100;a(b),g<1?r=requestAnimationFrame(s):a(t)};return r=requestAnimationFrame(s),()=>cancelAnimationFrame(r)},[t]),(0,d.jsx)(d.Fragment,{children:qa(e)})}function q0({size:t,value:e,total:a,stroke:n}){let l=(t-n)/2,i=2*Math.PI*l,o=a>0?Math.max(0,Math.min(1,e/a)):0,r=i*o;return(0,d.jsxs)("svg",{width:t,height:t,viewBox:"0 0 "+t+" "+t,"aria-hidden":"true",children:[(0,d.jsx)("circle",{cx:t/2,cy:t/2,r:l,fill:"none",stroke:"rgba(255,255,255,.08)",strokeWidth:n}),(0,d.jsx)("circle",{cx:t/2,cy:t/2,r:l,fill:"none",stroke:"#D4B15A",strokeWidth:n,strokeLinecap:"round",strokeDasharray:r+" "+(i-r),style:{transition:"stroke-dasharray 1.1s cubic-bezier(.22,.9,.28,1)"},transform:"rotate(-90 "+t/2+" "+t/2+")"})]})}function F3(){return(0,d.jsxs)("svg",{width:"58",height:"58",viewBox:"0 0 58 58",fill:"none","aria-hidden":"true",children:[(0,d.jsx)("path",{d:"M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z",fill:"#D4B15A"}),(0,d.jsx)("path",{d:"M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z",fill:"#8A6E22"}),(0,d.jsx)("path",{d:"M20.5 28c2.6 4.2 10.6 4.2 17 0",stroke:"#E8C87A",strokeWidth:"2",strokeLinecap:"round"}),(0,d.jsx)("text",{x:"29",y:"44",textAnchor:"middle",fill:"#5C4A14",fontSize:"16",fontWeight:"800",fontFamily:"ui-sans-serif, system-ui, sans-serif",children:"$"})]})}function U3({from:t,to:e,duration:a,onDone:n}){let l=(0,L.useRef)(null),i=(0,L.useRef)(n);return i.current=n,(0,L.useEffect)(()=>{let o=l.current;if(!o)return;let r=(t.x+e.x)/2+Math.max(24,(e.x-t.x)*.12),s=Math.min(t.y,e.y)-Math.max(130,Math.abs(t.y-e.y)*.42),c=performance.now(),g=0,h=u=>{let b=Math.min(1,(u-c)/a),S=b*b,C=(1-S)*(1-S)*t.x+2*(1-S)*S*r+S*S*e.x,E=(1-S)*(1-S)*t.y+2*(1-S)*S*s+S*S*e.y;o.style.transform="translate("+C+"px,"+E+"px) rotate("+S*400+"deg) scale("+(1.08-S*.28)+")",b<1?g=requestAnimationFrame(h):i.current()};return o.style.transform="translate("+t.x+"px,"+t.y+"px)",g=requestAnimationFrame(h),()=>cancelAnimationFrame(g)},[t.x,t.y,e.x,e.y,a]),(0,d.jsx)("div",{ref:l,className:"money-bag",children:(0,d.jsx)(F3,{})})}function Y3(){let t=(0,L.useMemo)(()=>Array.from({length:40},(e,a)=>({left:(a*19+7)%100,delay:(a*.14%2.6).toFixed(2)+"s",dur:(2.5+a%6*.35).toFixed(2)+"s",color:[v3,"#D4B15A","#8B84F0","#3DB8C8","#E8A03D"][a%5],size:6+a%4*2,drift:(a%7-3)*18+"px",kind:a%3===0?"circle":a%3===1?"strip":"",h:a%3===1?12+a%3*3:6+a%4*2})),[]);return(0,d.jsx)("div",{className:"confetti","aria-hidden":"true",children:t.map((e,a)=>(0,d.jsx)("span",{className:"confetti-bit "+e.kind,style:{left:e.left+"%",width:e.size,height:e.h,background:e.color,animationDuration:e.dur,animationDelay:e.delay,"--drift":e.drift}},a))})}function j3({pose:t,showBag:e}){let a=t==="windup"?"rotate(-18 100 140)":t==="throw"?"rotate(16 100 140)":void 0;return(0,d.jsxs)("svg",{className:"mascot pose-"+t,viewBox:"0 0 200 220",width:"200",height:"210","aria-hidden":"true",children:[(0,d.jsx)("ellipse",{cx:"100",cy:"204",rx:"42",ry:"8",fill:"rgba(0,0,0,.28)"}),(0,d.jsxs)("g",{transform:a,children:[(0,d.jsxs)("g",{className:"leg-l",children:[(0,d.jsx)("rect",{x:"70",y:"168",width:"16",height:"28",rx:"8",fill:"#2AA862"}),(0,d.jsx)("rect",{x:"66",y:"188",width:"22",height:"10",rx:"5",fill:"#1B8A4A"})]}),(0,d.jsxs)("g",{className:"leg-r",children:[(0,d.jsx)("rect",{x:"114",y:"168",width:"16",height:"28",rx:"8",fill:"#2AA862"}),(0,d.jsx)("rect",{x:"112",y:"188",width:"22",height:"10",rx:"5",fill:"#1B8A4A"})]}),t==="windup"?(0,d.jsxs)("g",{children:[(0,d.jsx)("rect",{x:"36",y:"100",width:"18",height:"40",rx:"9",fill:"#3DCF7A",transform:"rotate(24 45 100)"}),(0,d.jsx)("circle",{cx:"40",cy:"142",r:"10",fill:"#2AA862"}),(0,d.jsxs)("g",{transform:"rotate(-125 152 100)",children:[(0,d.jsx)("rect",{x:"144",y:"68",width:"18",height:"52",rx:"9",fill:"#3DCF7A"}),(0,d.jsx)("circle",{cx:"153",cy:"68",r:"10",fill:"#2AA862"})]})]}):t==="throw"||t==="cheer"?(0,d.jsxs)("g",{children:[(0,d.jsx)("rect",{x:"36",y:"70",width:"18",height:"48",rx:"9",fill:"#3DCF7A",transform:"rotate(-28 45 70)"}),(0,d.jsx)("circle",{cx:"34",cy:"68",r:"10",fill:"#2AA862"}),(0,d.jsx)("rect",{x:"146",y:"58",width:"18",height:"56",rx:"9",fill:"#3DCF7A",transform:"rotate(42 155 58)"}),(0,d.jsx)("circle",{cx:"178",cy:"62",r:"10",fill:"#2AA862"})]}):(0,d.jsxs)("g",{children:[(0,d.jsxs)("g",{className:"arm-l",children:[(0,d.jsx)("rect",{x:"38",y:"96",width:"18",height:"44",rx:"9",fill:"#3DCF7A"}),(0,d.jsx)("circle",{cx:"47",cy:"142",r:"10",fill:"#2AA862"})]}),(0,d.jsxs)("g",{className:"arm-r",children:[(0,d.jsx)("rect",{x:"144",y:"96",width:"18",height:"44",rx:"9",fill:"#3DCF7A"}),(0,d.jsx)("circle",{cx:"153",cy:"142",r:"10",fill:"#2AA862"})]})]}),(0,d.jsx)("ellipse",{cx:"100",cy:"118",rx:"58",ry:"62",fill:"#3DCF7A"}),(0,d.jsx)("ellipse",{cx:"100",cy:"132",rx:"34",ry:"28",fill:"#6FE09A"}),(0,d.jsx)("path",{d:"M86 46c-2-16 10-28 14-18 4-10 16 2 14 18",fill:"#3DCF7A"}),(0,d.jsx)("circle",{cx:"100",cy:"34",r:"7",fill:"#D4B15A"}),(0,d.jsx)("circle",{cx:"82",cy:"104",r:"8.5",fill:"#0B0C0E"}),(0,d.jsx)("circle",{cx:"118",cy:"104",r:"8.5",fill:"#0B0C0E"}),(0,d.jsx)("circle",{cx:"84.5",cy:"101.5",r:"3",fill:"#fff"}),(0,d.jsx)("circle",{cx:"120.5",cy:"101.5",r:"3",fill:"#fff"}),(0,d.jsx)("path",{d:t==="windup"?"M88 128c5 6 19 6 24 0":"M86 126c6 10 22 10 28 0",stroke:"#0B0C0E",strokeWidth:"3.4",strokeLinecap:"round",fill:"none"}),(0,d.jsx)("ellipse",{cx:"70",cy:"118",rx:"8",ry:"5",fill:"#E8A03D",opacity:".5"}),(0,d.jsx)("ellipse",{cx:"130",cy:"118",rx:"8",ry:"5",fill:"#E8A03D",opacity:".5"}),e&&t==="windup"?(0,d.jsxs)("g",{transform:"translate(28 18) scale(.72)",children:[(0,d.jsx)("path",{d:"M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z",fill:"#D4B15A"}),(0,d.jsx)("path",{d:"M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z",fill:"#8A6E22"}),(0,d.jsx)("text",{x:"29",y:"44",textAnchor:"middle",fill:"#5C4A14",fontSize:"16",fontWeight:"800",children:"$"})]}):null]})]})}function q3({chipRef:t,streak:e,goal:a,fromAmt:n,toAmt:l,onHit:i,onDone:o}){let[r,s]=(0,L.useState)("in"),[c,g]=(0,L.useState)(null),[h,u]=(0,L.useState)(n),b=(0,L.useRef)(null),S=(0,L.useRef)(!1),C=(0,L.useRef)(!1),E=(0,L.useRef)([]),p=(O,F)=>{let G=window.setTimeout(F,O);E.current.push(G)},f=()=>{E.current.forEach(O=>window.clearTimeout(O)),E.current=[]},m=()=>{S.current||(S.current=!0,i())},v=()=>{C.current||(s("out"),p(320,()=>{C.current||(C.current=!0,o())}))},T=()=>{let O=b.current?b.current.getBoundingClientRect():null,F=t.current?t.current.getBoundingClientRect():null,G=O?{x:O.left+O.width/2,y:O.top+O.height/2}:{x:window.innerWidth/2+60,y:window.innerHeight*.52},Z=F?{x:F.left+F.width/2,y:F.top+F.height/2}:{x:window.innerWidth-90,y:72};g({from:G,to:Z}),s("throw")},A=()=>{g(null),s("impact"),m(),p(1800,v)},k=()=>{f(),g(null),u(l),m(),s("impact"),p(550,v)};(0,L.useEffect)(()=>{let O=va();return p(500,()=>u(l)),O?(p(350,()=>{m(),s("impact")}),p(1400,v)):(p(450,()=>s("party")),p(5e3,()=>s("windup")),p(6400,T),p(13e3,()=>{m(),v()})),f},[]);let z=r==="out"||r==="impact"?"cheer":r==="in"?"in":r==="party"?"party":r==="windup"?"windup":"throw";return(0,d.jsxs)("div",{className:"cele-overlay"+(r==="out"?" out":""),role:"dialog","aria-label":"Day complete","data-cele-phase":r,onClick:k,children:[(0,d.jsx)(Y3,{}),(0,d.jsx)("h2",{className:"cele-title",children:"Day complete"}),(0,d.jsx)("p",{className:"cele-sub",children:"You earned $10"}),e>0?(0,d.jsxs)("p",{className:"cele-streak",children:[e,"-day streak"]}):null,(0,d.jsxs)("div",{className:"cele-stage",children:[(0,d.jsx)(j3,{pose:z,showBag:r==="windup"}),(0,d.jsx)("span",{ref:b,className:"mascot-hand"})]}),a?(0,d.jsxs)("div",{className:"cele-goal",children:[(0,d.jsxs)("div",{className:"mini-ring",style:{margin:"0 auto",width:86,height:86},children:[(0,d.jsx)(q0,{size:86,value:h,total:a.amount,stroke:7}),(0,d.jsxs)("div",{className:"mini-center",children:[Math.round(Math.max(0,Math.min(100,h/a.amount*100))),"%"]})]}),(0,d.jsx)("p",{className:"cele-goal-name",children:a.name})]}):null,(0,d.jsx)("p",{className:"cele-skip",children:"Tap to skip"}),c?(0,d.jsx)(U3,{from:c.from,to:c.to,duration:1100,onDone:A}):null]})}var Gy={gym:M3,cook:O3,hygiene:B3,steps:_3,pray:R3};function il({on:t,color:e,size:a=28}){return(0,d.jsx)("span",{className:"check"+(t?" pop":""),style:{width:a,height:a,border:t?"none":"2px solid rgba(255,255,255,.22)",background:t?e:"transparent"},children:t?(0,d.jsx)(L3,{size:Math.round(a*.58)}):null})}function G3(){let[t,e]=(0,L.useState)(()=>new Date),a=G0(t),[n,l]=(0,L.useState)(()=>$i(U0,{})),[i,o]=(0,L.useState)(()=>T3($i(U0,{}))),[r,s]=(0,L.useState)(()=>{let x=$i(_y,"gym");return ql.indexOf(x)>=0?x:"gym"}),[c,g]=(0,L.useState)(()=>$i(Ry,{})),[h,u]=(0,L.useState)(null),[b,S]=(0,L.useState)(""),[C,E]=(0,L.useState)(""),[p,f]=(0,L.useState)(()=>$i(Ly,[])),[m,v]=(0,L.useState)(()=>$i(Hy,null)),[T,A]=(0,L.useState)(!1),[k,z]=(0,L.useState)(!1),[O,F]=(0,L.useState)(()=>Jb()),[G,Z]=(0,L.useState)(()=>Wb()),[M,Q]=(0,L.useState)(null),[ct,q]=(0,L.useState)(!1),[W,rt]=(0,L.useState)(!1),[It,Mt]=(0,L.useState)(!1),[Ee,Va]=(0,L.useState)(null),[ze,ol]=(0,L.useState)(()=>ty()),[da,Er]=(0,L.useState)(()=>y2()),[Vl,zr]=(0,L.useState)(()=>v2()),[ka,eo]=(0,L.useState)(()=>k2()),[ao,yn]=(0,L.useState)(null),[Qa,Ql]=(0,L.useState)(""),[no,H]=(0,L.useState)(""),[it,ut]=(0,L.useState)(""),[J,yt]=(0,L.useState)(""),St=(0,L.useRef)(null);(0,L.useEffect)(()=>{let x=(M?"wk":"")+(ct?"f":"")+(W?"c":"")+(It?"a":""),B=St.current;St.current={sheet:h,scr:x},B&&(x.length>B.scr.length?j("whoosh"):x.length<B.scr.length?j("whooshBack"):h&&h!==B.sheet&&h!=="confirm"&&j("sheet"))},[h,M,ct,W,It]);let[oe,fa]=(0,L.useState)(null),[Xa,Dr]=(0,L.useState)(()=>D3()),[lo,Xl]=(0,L.useState)(!1),[V0,qc]=(0,L.useState)(""),[Gc,Vc]=(0,L.useState)(""),Ar=(0,L.useRef)(null),Mr=(0,L.useRef)(!1),rl=(0,L.useRef)(null),Jy=(0,L.useRef)(null),Qc=(0,L.useRef)(i);Qc.current=i;let he=oe&&oe>=jl&&oe<=a?oe:a,Xc=he!==a,ee=n[he]||Nr(),Kc=c[he]||[],Iy=Kc.filter(x=>!x.done).length;(0,L.useEffect)(()=>Ga(U0,n),[n]),(0,L.useEffect)(()=>Ga(_y,r),[r]),(0,L.useEffect)(()=>Ga(Ry,c),[c]),(0,L.useEffect)(()=>Ga(Ly,p),[p]),(0,L.useEffect)(()=>Ga(Hy,m),[m]),(0,L.useEffect)(()=>Ga(Fc,Xa),[Xa]),(0,L.useEffect)(()=>Ga(j0,i),[i]),(0,L.useEffect)(()=>Ib(O),[O]),(0,L.useEffect)(()=>$b(G),[G]),(0,L.useEffect)(()=>x2(da),[da]),(0,L.useEffect)(()=>w2(Vl),[Vl]),(0,L.useEffect)(()=>S2(ka),[ka]),(0,L.useEffect)(()=>ey(ze),[ze]);let Q0=(0,L.useRef)(wr().key);(0,L.useEffect)(()=>{let x=()=>{if(document.visibilityState!=="visible")return;let B=wr().key;B!==Q0.current&&(Q0.current=B)};return document.addEventListener("visibilitychange",x),()=>document.removeEventListener("visibilitychange",x)},[]),(0,L.useEffect)(()=>{let x=window.setTimeout(()=>e(new Date),k3(new Date)+250);return()=>window.clearTimeout(x)},[a]),(0,L.useEffect)(()=>{fa(null)},[a]),(0,L.useEffect)(()=>{if(!b)return;let x=window.setTimeout(()=>S(""),1800);return()=>window.clearTimeout(x)},[b]),(0,L.useEffect)(()=>{if(!T)return;let x=window.setTimeout(()=>A(!1),1200);return()=>window.clearTimeout(x)},[T]),(0,L.useEffect)(()=>{bn(n[a])&&!i[a]&&!k&&u(x=>x||"confirm")},[a]),(0,L.useEffect)(()=>{let x=!1;return fetch("./tasks.json",{cache:"no-store"}).then(B=>B.ok?B.json():{}).then(B=>{x||!B||typeof B!="object"||g(Y=>{let dt={...Y};return Object.keys(B).forEach(tt=>{if(tt<jl)return;let $=Array.isArray(B[tt])?B[tt]:[],Tt=dt[tt]?dt[tt].slice():[],xn=Tt.filter(io=>io.source==="local"),yx=$.map(io=>{let tp="steve:"+tt+":"+S3(io),ep=Tt.find(Ic=>Ic.id===tp||Ic.source==="steve"&&Ic.label===io);return{id:tp,label:io,done:ep?ep.done:!1,source:"steve"}});dt[tt]=yx.concat(xn)}),dt})}).catch(()=>{}),()=>{x=!0}},[a]);let Kl=x=>Zc(he,x),Zc=(x,B)=>{let Y=n[x]||Nr(),dt=B(Yy(Y)),tt=!bn(Y)&&bn(dt),$=bn(Y)&&!bn(dt);ql.some(Tt=>!Gl(Tt,Y)&&Gl(Tt,dt))?(gr(),j("pow")):ql.some(Tt=>Gl(Tt,Y)&&!Gl(Tt,dt))?j("undo"):JSON.stringify(Y)!==JSON.stringify(dt)&&j("toggle"),l(Tt=>({...Tt,[x]:dt})),$&&Qc.current[x]&&o(Tt=>{if(!Tt[x])return Tt;let xn={...Tt};return delete xn[x],xn}),tt&&!Qc.current[x]&&(rl.current={key:x,before:Yy(Y)},u("confirm"))},Jc=(x,B,Y)=>{(n[x]||Nr()).cook[B]!==Y&&Zc(x,dt=>({...dt,cook:{...dt.cook,[B]:Y}}))},Wy=(x,B)=>{Er(Y=>({...Y,[x]:(Y[x]||[]).concat([B])})),B.slot!=="snack"&&Jc(x,B.slot,!0),j("chime"),Vt(12)},$y=(x,B)=>{let Y=da[x]||[],dt=Y.find(tt=>tt.id===B);Er(tt=>{let $=(tt[x]||[]).filter(xn=>xn.id!==B),Tt={...tt};return $.length?Tt[x]=$:delete Tt[x],Tt}),dt&&dt.slot!=="snack"&&!Y.some(tt=>tt.id!==B&&tt.slot===dt.slot)&&Jc(x,dt.slot,!1),j("undo"),Vt()},Py=(x,B)=>{Zc(x,Y=>({...Y,cook:{breakfast:B,lunch:B,dinner:B}})),Vt()},tx=()=>{let x=rl.current;rl.current=null,x&&l(B=>({...B,[x.key]:x.before})),u(null),Vt()},ex=()=>{let x=rl.current?.key||he;rl.current=null,o(B=>B[x]?B:{...B,[x]:!0}),u(null),x===a&&(yn(Ft.available),z(!0),j("treasure"),Vt(24))},ax=()=>{yn(null),A(!0),j("coin"),Vt(24)},nx=()=>{z(!1),yn(null)},lx=x=>{Kl(B=>({...B,[x]:!B[x]})),Vt()},ix=()=>{u(null),Kl(x=>({...x,gym:!x.gym})),Vt()},ox=x=>{let B=n2(x,he);B&&(Z(B),u(null),Q("log"),j("whoosh"),Vt(12))},rx=()=>{u(null),Q("log")},sx=x=>{F(Y=>Y.concat([x])),Z(null),Q(null);let B=ee.gym;Kl(Y=>Y.gym?Y:{...Y,gym:!0}),(B||!bn({...ee,gym:!0}))&&S(B?"Workout saved":"Workout saved. Gym checked off"),window.setTimeout(()=>j("fanfare"),60),Vt(24)},cx=()=>{Z(null),Q(null),S("Workout discarded")},X0=x=>{s(x),S(Y0[x]+" is now emphasized"),j("boing"),Vt(16)},Q3=x=>{if(Mr.current){Mr.current=!1;return}x==="cook"?q(!0):x==="hygiene"?u("hygiene"):x==="gym"?u("gym"):lx(x)},ux=()=>{Ar.current!==null&&(window.clearTimeout(Ar.current),Ar.current=null)},X3=x=>{Mr.current=!1,ux(),Ar.current=window.setTimeout(()=>{Mr.current=!0,X0(x)},520)},dx=x=>{g(Y=>{let dt=(Y[he]||[]).map(tt=>tt.id===x?{...tt,done:!tt.done}:tt);return{...Y,[he]:dt}});let B=(c[he]||[]).find(Y=>Y.id===x);j(B&&!B.done?"thwack":"undo"),Vt()},K0=()=>{let x=C.trim();x&&(g(B=>{let Y=(B[he]||[]).concat([{id:"local:"+Uc(),label:x,done:!1,source:"local"}]);return{...B,[he]:Y}}),E(""),Vt())},Ft=(0,L.useMemo)(()=>{let x=[];for(let $ of jy(jl,a))Yc(n[$],i[$])&&x.push({kind:"earn",date:$,amount:Sr,note:"All 5 habits done",id:"earn:"+$,balance:0});p.forEach($=>{!$||typeof $.amount!="number"||$.amount<=0||$.date<jl||x.push({kind:"spend",date:$.date,amount:$.amount,note:$.note||"Spend",id:$.id,balance:0})}),x.sort(($,Tt)=>$.date!==Tt.date?$.date<Tt.date?-1:1:$.kind===Tt.kind?0:$.kind==="earn"?-1:1);let B=0,Y=0,dt=0;x.forEach($=>{$.kind==="earn"?(Y+=$.amount,B+=$.amount):(dt+=$.amount,B-=$.amount),$.balance=B});let tt=x.slice().reverse();if(!Yc(n[a],i[a])){let $=Uy(n[a]||Nr());tt.unshift({kind:"today",date:a,amount:0,note:$+" of 5 done \xB7 $10 waiting",id:"today:"+a,balance:B})}return{earned:Y,spent:dt,available:Y-dt,events:tt}},[n,p,a,i]),Z0=()=>{ut(m?m.name:""),yt(m?String(m.amount):""),u("goal")},J0=()=>{let x=it.trim(),B=ja(J);!x||!B||(v({name:x,amount:B}),u("earn"),j("chime"),Vt(16))},fx=()=>{v(null),u("earn"),Vt()},I0=()=>{let x=ja(Qa);if(!x)return;if(x>Ft.available+1e-9){S("That's more than you have in the pot");return}let B={id:"s"+Uc(),date:a,amount:x,note:no.trim()||"Spend"};f(Y=>Y.concat([B])),Ql(""),H(""),u("earn"),j("coin"),Vt(16)},px=x=>{let B=Cr(x);B&&window.open(B,"_blank","noopener,noreferrer")},mx=()=>{qc(""),Vc(""),Xl(!0)},W0=()=>{let x=Cr(Gc),B=V0.trim()||(x?Zy(x):"");if(!x||!B){S("Add a name and a valid link");return}Dr(Y=>Y.concat([{id:"link:"+Uc(),label:B,url:x}])),qc(""),Vc(""),Xl(!1),j("chime"),Vt(16)},gx=x=>{Dr(B=>B.filter(Y=>Y.id!==x)),Vt()},K3=()=>{h==="links"?(Xl(!1),u(null)):(Xl(!1),u("links"))},Or=()=>{Xl(!1),u(null)},$0=to(he),hx=$0.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}),Z3=Xc?$0.toLocaleDateString("en-US",{month:"short",day:"numeric"}):"Today",P0=jy(jl,a).slice().reverse(),J3=ql.filter(x=>x!==r),bx=(x,B)=>{let Y=Gy[x];return(0,d.jsx)(Y,{size:B,color:ll[x].accent})},I3=(x,B)=>{let Y=ll[x],dt=Gl(x,ee),tt=N3(x,ee),$=x==="cook"||x==="hygiene"||x==="gym",Tt=x==="gym"&&O.some(xn=>xn.date===he);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:B?"hero-top":"tile-meta",style:B?void 0:{alignItems:"flex-start"},children:[(0,d.jsx)("div",{className:B?"hero-well":"tile-well",style:{background:Y.soft},children:bx(x,B?28:22)}),B?(0,d.jsx)(il,{on:dt,color:Y.accent,size:34}):(0,d.jsx)(il,{on:dt,color:Y.accent})]}),(0,d.jsxs)("div",{children:[B?(0,d.jsx)("p",{className:"focus",children:"Today's focus"}):null,(0,d.jsx)("p",{className:B?"hero-name":"tile-name",children:Y0[x]}),B&&tt?(0,d.jsxs)("p",{className:"hero-sub",children:[tt.done," of ",tt.total," done"]}):null,B&&x==="gym"?(0,d.jsx)("p",{className:"hero-sub",children:Tt?"Workout logged":"Tap to log your workout"}):null,B?null:(0,d.jsxs)("div",{className:"tile-meta",style:{marginTop:8},children:[(0,d.jsx)("span",{className:"prog",children:tt?tt.done+"/"+tt.total:Tt?"Logged":""}),$?(0,d.jsx)(Pi,{}):null]}),B&&tt?(0,d.jsx)("div",{className:"bar",style:{marginTop:14},children:(0,d.jsx)("span",{style:{width:tt.done/tt.total*100+"%",background:Y.accent}})}):null]})]})},W3=(x,B)=>{let Y=ll[x];return{"--acc":Y.accent,"--acc-soft":Y.soft,background:B?"linear-gradient(150deg, "+Y.accent+"66 0%, "+Y.accent+"26 42%, #1a0710 100%)":void 0,boxShadow:B?"5px 6px 0 "+Y.accent+", 0 0 30px "+Y.accent+"55, inset 0 0 0 1.5px rgba(255,255,255,.14)":void 0}};return(0,d.jsxs)("div",{className:"app","data-intro":Ee?"1":void 0,children:[(0,d.jsx)("style",{children:A3+c2+E2+Y2+ny+ly+X2+my+ry+Dy+Oy}),(0,d.jsx)(zy,{setYart:ol,openTasks:Iy,onOpenWorkouts:()=>u("gym"),onOpenFood:()=>q(!0),onOpenCalendar:()=>rt(!0),onOpenTasks:()=>u("tasks"),onOpenSettings:()=>u("menu"),onOpenAchievements:()=>Mt(!0)}),h==="cook"||h==="hygiene"||h==="brush"||h==="tasks"||h==="hero"||h==="menu"||h==="history"||h==="gym"||h==="wkday"||h==="earn"||h==="goal"||h==="spend"?(0,d.jsx)("div",{className:"backdrop"+(h==="brush"||h==="goal"||h==="spend"?" nested":""),onClick:()=>u(h==="brush"?"hygiene":h==="goal"||h==="spend"?"earn":null)}):null,h==="confirm"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"backdrop confirm-dim"}),(0,d.jsx)("div",{style:{position:"fixed",inset:0,zIndex:61,display:"flex",alignItems:"center",justifyContent:"center",padding:24},role:"presentation",children:(0,d.jsxs)("div",{className:"confirm-card",role:"dialog","aria-labelledby":"confirm-title","aria-modal":"true",children:[(0,d.jsx)("h2",{id:"confirm-title",children:Xc||rl.current&&rl.current.key!==a?"Are you sure you finished this day?":"Are you sure you finished today?"}),(0,d.jsx)("p",{className:"confirm-sub",children:"Yes adds $10 to your earnings. No takes back that last check so you can fix it."}),(0,d.jsxs)("div",{className:"confirm-actions",children:[(0,d.jsx)("button",{className:"confirm-no",onClick:tx,children:"No"}),(0,d.jsx)("button",{className:"confirm-yes",onClick:ex,children:"Yes"})]})]})})]}):null,Ee?(0,d.jsx)(py,{days:n,yart:ze,replay:Ee.replay,onDone:()=>Va(null)}):null,(0,d.jsx)(My,{}),k?(0,d.jsx)(q3,{chipRef:Jy,streak:C3(n,{...i,[a]:!0},a),goal:m,fromAmt:ao!==null?ao:Math.max(0,Ft.available-Sr),toAmt:Ft.available,onHit:ax,onDone:nx}):null,h==="gym"?(0,d.jsx)(l2,{done:ee.gym,dateLabel:hx,sessions:O,draft:G,onLog:()=>u("wkday"),onResume:rx,onToggle:ix,onHistory:()=>{u(null),Q("history")},onClose:()=>u(null)}):null,h==="wkday"?(0,d.jsx)(i2,{date:he,sessions:O,draft:G,onStart:ox,onBack:()=>u("gym"),onClose:()=>u(null)}):null,M?(0,d.jsx)(s2,{mode:M,sessions:O,draft:G,setDraft:Z,onFinish:sx,onClose:()=>Q(null),onDiscard:cx,onUpdateSession:x=>F(B=>B.map(Y=>Y.id===x.id?x:Y)),onDeleteSession:x=>F(B=>B.filter(Y=>Y.id!==x))}):null,ct?(0,d.jsx)(T2,{date:he,todayKey:a,days:n,log:da,presets:Vl,setPresets:zr,targets:ka,setTargets:eo,onLog:Wy,onRemove:$y,onToggleSlot:Jc,onAllMeals:Py,onClose:()=>q(!1)}):null,W?(0,d.jsx)(U2,{todayKey:a,days:n,onOpenGym:()=>{rt(!1),u("gym")},onOpenFood:()=>{rt(!1),q(!0)},onClose:()=>rt(!1),yartStreak:Ll(ze.marks,a),yartBest:yr(ze.marks),onOpenYart:()=>{rt(!1),Mt(!0)}}):null,It?(0,d.jsx)(ay,{todayKey:a,state:ze,setState:ol,onJumpDay:x=>{Mt(!1),fa(x===a?null:x)},onClose:()=>Mt(!1)}):null,h==="hygiene"||h==="brush"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Hygiene",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Hygiene"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,d.jsxs)("div",{className:"rows",children:[(0,d.jsxs)("button",{className:"row"+(ee.hygiene.shower?" done":""),onClick:()=>{Kl(x=>({...x,hygiene:{...x.hygiene,shower:!x.hygiene.shower}})),Vt()},"aria-pressed":ee.hygiene.shower,children:[(0,d.jsx)(il,{on:ee.hygiene.shower,color:ll.hygiene.accent}),(0,d.jsx)("span",{className:"row-label",children:"Shower"})]}),(0,d.jsxs)("button",{className:"row",onClick:()=>u("brush"),"aria-label":"Brush teeth",children:[(0,d.jsx)(il,{on:ee.hygiene.brushAm&&ee.hygiene.brushPm,color:ll.hygiene.accent}),(0,d.jsxs)("span",{className:"row-label",children:["Brush teeth",(0,d.jsxs)("span",{className:"row-note",children:[(ee.hygiene.brushAm?1:0)+(ee.hygiene.brushPm?1:0)," of 2"]})]}),(0,d.jsx)(Pi,{})]})]})]}):null,h==="brush"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"backdrop nested",onClick:()=>u("hygiene")}),(0,d.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Brush teeth",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Brush teeth"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u("hygiene"),children:"Back"})]}),(0,d.jsxs)("div",{className:"rows",children:[(0,d.jsxs)("button",{className:"row"+(ee.hygiene.brushAm?" done":""),onClick:()=>{Kl(x=>({...x,hygiene:{...x.hygiene,brushAm:!x.hygiene.brushAm}})),Vt()},"aria-pressed":ee.hygiene.brushAm,children:[(0,d.jsx)(il,{on:ee.hygiene.brushAm,color:ll.hygiene.accent}),(0,d.jsx)("span",{className:"row-label",children:"Morning"})]}),(0,d.jsxs)("button",{className:"row"+(ee.hygiene.brushPm?" done":""),onClick:()=>{Kl(x=>({...x,hygiene:{...x.hygiene,brushPm:!x.hygiene.brushPm}})),Vt()},"aria-pressed":ee.hygiene.brushPm,children:[(0,d.jsx)(il,{on:ee.hygiene.brushPm,color:ll.hygiene.accent}),(0,d.jsx)("span",{className:"row-label",children:"Night"})]})]})]})]}):null,h==="tasks"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Today's tasks",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:Xc?"Tasks":"Today's tasks"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,d.jsxs)("div",{className:"rows",children:[Kc.length===0?(0,d.jsx)("div",{className:"empty",children:"Nothing on the list yet. Add one below."}):null,Kc.map(x=>(0,d.jsxs)("button",{className:"row"+(x.done?" done":""),onClick:()=>dx(x.id),"aria-pressed":x.done,children:[(0,d.jsx)(il,{on:x.done,color:"#FF453A"}),(0,d.jsx)("span",{className:"row-label",style:x.done?{color:"#9A9AA3",textDecoration:"line-through"}:void 0,children:x.label})]},x.id))]}),(0,d.jsxs)("div",{className:"composer",children:[(0,d.jsx)("input",{"aria-label":"New task",placeholder:"Add a task",value:C,onChange:x=>E(x.target.value),onKeyDown:x=>{x.key==="Enter"&&K0()}}),(0,d.jsx)("button",{className:"add-btn",onClick:K0,children:"Add"})]})]}):null,h==="links"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"backdrop extras-dim",onClick:Or}),(0,d.jsxs)("div",{className:"extras-menu",role:"menu","aria-label":"Extras",children:[(0,d.jsx)("p",{className:"extras-head",children:"Extras"}),lo?(0,d.jsxs)("div",{className:"extras-form",children:[(0,d.jsx)("input",{className:"field","aria-label":"Name",placeholder:"Name",value:V0,onChange:x=>qc(x.target.value)}),(0,d.jsx)("input",{className:"field","aria-label":"Website",placeholder:"krillion.io",value:Gc,autoCapitalize:"none",autoCorrect:"off",onChange:x=>Vc(x.target.value),onKeyDown:x=>{x.key==="Enter"&&W0()}}),(0,d.jsx)("button",{className:"primary-btn",onClick:W0,disabled:!Cr(Gc),children:"Add"}),(0,d.jsx)("button",{className:"extras-add",onClick:()=>Xl(!1),children:"Cancel"})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"extras-row",children:(0,d.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>{Or(),rt(!0)},children:["Calendar",(0,d.jsx)("span",{"aria-hidden":"true",children:"\u203A"})]})}),(0,d.jsx)("div",{className:"extras-row",children:(0,d.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>{Or(),Mt(!0)},children:["Achievements",(0,d.jsx)("span",{"aria-hidden":"true",children:"\u203A"})]})}),(0,d.jsx)("div",{className:"extras-row",children:(0,d.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>{Or(),Va({replay:!0})},children:["Replay intro",(0,d.jsx)("span",{"aria-hidden":"true",children:"\u203A"})]})}),Xa.map(x=>(0,d.jsxs)("div",{className:"extras-row",children:[(0,d.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>px(x.url),children:[x.label,(0,d.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]}),x.id!=="link:krilion"?(0,d.jsx)("button",{className:"extras-remove","aria-label":"Remove "+x.label,onClick:()=>gx(x.id),children:"\xD7"}):null]},x.id)),(0,d.jsxs)("button",{className:"extras-add",onClick:mx,children:[(0,d.jsx)(qy,{size:14}),"Add"]})]})]})]}):null,h==="menu"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Settings",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Settings"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,d.jsxs)("div",{className:"rows",children:[(0,d.jsxs)("button",{className:"row",onClick:()=>{u(null),Mt(!0)},children:[(0,d.jsxs)("span",{className:"row-label",children:["Yart & Streaks",(0,d.jsx)("span",{className:"row-note",children:"Lock the Yart streak history"})]}),(0,d.jsx)(Pi,{})]}),(0,d.jsxs)("button",{className:"row",onClick:()=>u("links"),children:[(0,d.jsxs)("span",{className:"row-label",children:["Saved Links",(0,d.jsx)("span",{className:"row-note",children:"Quick shortcuts"})]}),(0,d.jsx)(Pi,{})]}),(0,d.jsxs)("button",{className:"row",onClick:()=>u("history"),children:[(0,d.jsxs)("span",{className:"row-label",children:["View previous days",(0,d.jsx)("span",{className:"row-note",children:"See a day's habits and pot earnings"})]}),(0,d.jsx)(Pi,{})]}),(0,d.jsx)(oy,{onReplayIntro:()=>{u(null),Va({replay:!0})}})]})]}):null,h==="history"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Previous days",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Previous days"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u("menu"),children:"Back"})]}),(0,d.jsxs)("div",{className:"rows",children:[P0.length===0?(0,d.jsxs)("div",{className:"empty",children:["Tracking starts ",Lc(jl),"."]}):null,P0.map(x=>{let B=n[x]||Nr(),Y=Uy(B),dt=bn(B),tt=Yc(B,i[x]),$=x===a;return(0,d.jsxs)("button",{className:"row"+(x===he?" done":""),onClick:()=>{fa($?null:x),u(null)},children:[(0,d.jsxs)("span",{className:"row-label",children:[$?"Today":Lc(x),(0,d.jsx)("span",{className:"row-note",children:to(x).toLocaleDateString("en-US",{weekday:"long"})})]}),(0,d.jsx)("span",{className:"hist-meta"+(tt?" plus":""),children:tt?"+$10":Y+"/5"}),(0,d.jsx)(Pi,{})]},x)})]})]}):null,h==="hero"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Choose emphasized habit",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Emphasize"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u("menu"),children:"Back"})]}),(0,d.jsx)("p",{style:{margin:"0 0 12px",color:"var(--text-2)",fontSize:15},children:"The one on top is today's focus. You can also hold any card to change it."}),(0,d.jsx)("div",{className:"rows",children:ql.map(x=>{let B=r===x,Y=ll[x],dt=Gy[x];return(0,d.jsxs)("button",{className:"row"+(B?" done":""),onClick:()=>{X0(x),u(null)},"aria-pressed":B,children:[(0,d.jsx)("span",{className:"tile-well",style:{background:Y.soft,width:36,height:36,borderRadius:12},children:(0,d.jsx)(dt,{size:20,color:Y.accent})}),(0,d.jsx)("span",{className:"row-label",children:Y0[x]}),B?(0,d.jsx)(il,{on:!0,color:Y.accent}):null]},x)})})]}):null,h==="earn"||h==="goal"||h==="spend"?(0,d.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Earnings",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Earnings"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,d.jsxs)("div",{className:"goal-block",children:[(0,d.jsxs)("div",{className:"ring-wrap",children:[(0,d.jsx)(q0,{size:148,value:Ft.available,total:m?m.amount:0,stroke:12}),(0,d.jsxs)("div",{className:"ring-center",children:[(0,d.jsx)("p",{className:"ring-amt",children:(0,d.jsx)(H3,{value:Ft.available})}),(0,d.jsx)("p",{className:"ring-of",children:m?"of "+qa(m.amount):"available"})]})]}),m?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"goal-name-row",children:[(0,d.jsx)("p",{className:"goal-name",children:m.name}),(0,d.jsx)("button",{className:"edit-btn",onClick:Z0,children:"Edit goal"})]}),(0,d.jsxs)("p",{className:"goal-sub",children:[Math.round(Math.max(0,Math.min(1,Ft.available/m.amount))*100),"%",Ft.available>=m.amount?" \xB7 you can afford this":" \xB7 "+Math.ceil((m.amount-Ft.available)/Sr)+" more perfect days"]})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"goal-name-row",children:(0,d.jsx)("button",{className:"edit-btn",onClick:Z0,children:"Set a goal"})}),(0,d.jsx)("p",{className:"goal-sub",children:"Save toward something you want"})]})]}),(0,d.jsxs)("div",{className:"stats",children:[(0,d.jsxs)("div",{className:"stat",children:[(0,d.jsx)("span",{children:"Available"}),(0,d.jsx)("b",{className:"earn",children:qa(Ft.available)})]}),(0,d.jsxs)("div",{className:"stat",children:[(0,d.jsx)("span",{children:"Earned"}),(0,d.jsx)("b",{children:qa(Ft.earned)})]}),(0,d.jsxs)("div",{className:"stat",children:[(0,d.jsx)("span",{children:"Spent"}),(0,d.jsx)("b",{children:qa(Ft.spent)})]})]}),(0,d.jsxs)("button",{className:"spend-btn",onClick:()=>u("spend"),disabled:Ft.available<=0,children:[(0,d.jsx)(qy,{}),"Spend"]}),(0,d.jsxs)("div",{className:"ledger",children:[Ft.events.length===0?(0,d.jsx)("div",{className:"empty",children:"Complete all 5 habits to earn $10."}):null,Ft.events.map(x=>(0,d.jsxs)("div",{className:"led"+(x.kind==="today"?" today":""),children:[(0,d.jsx)("div",{className:"led-mark "+(x.kind==="earn"?"plus":x.kind==="spend"?"minus":"wait"),children:x.kind==="earn"?"+$":x.kind==="spend"?"\u2212$":"\xB7\xB7"}),(0,d.jsxs)("div",{className:"led-body",children:[(0,d.jsx)("p",{className:"led-title",children:x.kind==="today"?"Today":x.kind==="spend"?x.note:Lc(x.date)}),(0,d.jsx)("p",{className:"led-note",children:x.kind==="today"?x.note:x.kind==="spend"?Lc(x.date):x.note})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("div",{className:"led-amt "+(x.kind==="earn"?"plus":x.kind==="spend"?"minus":"wait"),children:x.kind==="today"?qa(0):(x.kind==="spend"?"\u2212":"+")+qa(x.amount)}),(0,d.jsx)("span",{className:"led-bal",children:qa(x.balance)})]})]},x.id))]})]}):null,h==="spend"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"backdrop nested",onClick:()=>u("earn")}),(0,d.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Log a spend",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Log a spend"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u("earn"),children:"Back"})]}),(0,d.jsx)("p",{className:"field-label",children:"Amount"}),(0,d.jsx)("input",{className:"field","aria-label":"Spend amount",inputMode:"decimal",placeholder:"$0",value:Qa,onChange:x=>Ql(x.target.value)}),(0,d.jsx)("p",{className:"field-label",children:"What did you buy?"}),(0,d.jsx)("input",{className:"field","aria-label":"Spend note",placeholder:"Golf balls",value:no,onChange:x=>H(x.target.value),onKeyDown:x=>{x.key==="Enter"&&I0()}}),(0,d.jsxs)("p",{className:"goal-sub",style:{margin:"12px 0 16px"},children:[qa(Ft.available)," available"]}),(0,d.jsx)("button",{className:"primary-btn",onClick:I0,disabled:!ja(Qa),children:"Spend"})]})]}):null,h==="goal"?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("div",{className:"backdrop nested",onClick:()=>u("earn")}),(0,d.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Set a goal",children:[(0,d.jsx)("div",{className:"handle"}),(0,d.jsxs)("div",{className:"sheet-head",children:[(0,d.jsx)("h2",{className:"sheet-title",children:"Set a goal"}),(0,d.jsx)("button",{className:"sheet-close",onClick:()=>u("earn"),children:"Cancel"})]}),(0,d.jsx)("p",{className:"field-label",children:"What are you saving for?"}),(0,d.jsx)("input",{className:"field","aria-label":"Goal name",placeholder:"Golf driver",value:it,onChange:x=>ut(x.target.value)}),(0,d.jsx)("p",{className:"field-label",children:"How much does it cost?"}),(0,d.jsx)("input",{className:"field","aria-label":"Goal price",inputMode:"decimal",placeholder:"$200",value:J,onChange:x=>yt(x.target.value),onKeyDown:x=>{x.key==="Enter"&&J0()}}),ja(J)?(0,d.jsxs)("div",{className:"hint-card",children:[(0,d.jsxs)("div",{className:"mini-ring",children:[(0,d.jsx)(q0,{size:72,value:Ft.available,total:ja(J)||0,stroke:7}),(0,d.jsxs)("div",{className:"mini-center",children:[Math.round(Math.max(0,Math.min(1,Ft.available/(ja(J)||1)))*100),"%"]})]}),(0,d.jsxs)("div",{className:"hint-copy",children:[(0,d.jsxs)("p",{className:"hint-days",children:[Math.ceil((ja(J)||0)/Sr)," perfect days"]}),(0,d.jsx)("p",{className:"hint-sub",children:Ft.available<=0?"at $10 a day.":Ft.available>=(ja(J)||0)?"You already have enough for this.":"at $10 a day. You already have "+qa(Ft.available)+", so that's "+Math.ceil(((ja(J)||0)-Ft.available)/Sr)+" more days to go."})]})]}):(0,d.jsx)("p",{className:"hint-sub",style:{margin:"16px 0 18px"},children:"At $10 a day, the number of perfect days will show up here."}),(0,d.jsx)("button",{className:"primary-btn",onClick:J0,disabled:!it.trim()||!ja(J),children:"Set goal"}),m?(0,d.jsx)("button",{className:"ghost-btn",onClick:fx,children:"Remove goal"}):null]})]}):null,b?(0,d.jsx)("div",{className:"toast",children:b}):null]})}var Vy=document.getElementById("root");Q2();Rb();Vy&&(0,Qy.createRoot)(Vy).render((0,d.jsx)(G3,{}))});V3();})();
