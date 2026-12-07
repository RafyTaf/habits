(()=>{var GE=Object.create;var Yx=Object.defineProperty;var VE=Object.getOwnPropertyDescriptor;var WE=Object.getOwnPropertyNames;var XE=Object.getPrototypeOf,YE=Object.prototype.hasOwnProperty;var Fa=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Yi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var qE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of WE(t))!YE.call(e,a)&&a!==n&&Yx(e,a,{get:()=>t[a],enumerable:!(i=VE(t,a))||i.enumerable});return e};var un=(e,t,n)=>(n=e!=null?GE(XE(e)):{},qE(t||!e||!e.__esModule?Yx(n,"default",{value:e,enumerable:!0}):n,e));var sy=Yi(Kt=>{"use strict";var im=Symbol.for("react.transitional.element"),ZE=Symbol.for("react.portal"),KE=Symbol.for("react.fragment"),JE=Symbol.for("react.strict_mode"),jE=Symbol.for("react.profiler"),QE=Symbol.for("react.consumer"),$E=Symbol.for("react.context"),tT=Symbol.for("react.forward_ref"),eT=Symbol.for("react.suspense"),nT=Symbol.for("react.memo"),jx=Symbol.for("react.lazy"),iT=Symbol.for("react.activity"),aT=Symbol.for("react.view_transition"),qx=Symbol.iterator;function sT(e){return e===null||typeof e!="object"?null:(e=qx&&e[qx]||e["@@iterator"],typeof e=="function"?e:null)}var Qx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$x=Object.assign,ty={};function lo(e,t,n){this.props=e,this.context=t,this.refs=ty,this.updater=n||Qx}lo.prototype.isReactComponent={};lo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};lo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ey(){}ey.prototype=lo.prototype;function am(e,t,n){this.props=e,this.context=t,this.refs=ty,this.updater=n||Qx}var sm=am.prototype=new ey;sm.constructor=am;$x(sm,lo.prototype);sm.isPureReactComponent=!0;var Zx=Array.isArray;function nm(){}var Ie={H:null,A:null,T:null,S:null},ny=Object.prototype.hasOwnProperty;function rm(e,t,n){var i=n.ref;return{$$typeof:im,type:e,key:t,ref:i!==void 0?i:null,props:n}}function rT(e,t){return rm(e.type,t,e.props)}function om(e){return typeof e=="object"&&e!==null&&e.$$typeof===im}function oT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Kx=/\/+/g;function em(e,t){return typeof e=="object"&&e!==null&&e.key!=null?oT(""+e.key):t.toString(36)}function lT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(nm,nm):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function oo(e,t,n,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case im:case ZE:r=!0;break;case jx:return r=e._init,oo(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+em(e,0):i,Zx(a)?(n="",r!=null&&(n=r.replace(Kx,"$&/")+"/"),oo(a,t,n,"",function(c){return c})):a!=null&&(om(a)&&(a=rT(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Kx,"$&/")+"/")+r)),t.push(a)),1;r=0;var o=i===""?".":i+":";if(Zx(e))for(var l=0;l<e.length;l++)i=e[l],s=o+em(i,l),r+=oo(i,t,n,s,a);else if(l=sT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+em(i,l++),r+=oo(i,t,n,s,a);else if(s==="object"){if(typeof e.then=="function")return oo(lT(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function nd(e,t,n){if(e==null)return e;var i=[],a=0;return oo(e,i,"","",function(s){return t.call(n,s,a++)}),i}function cT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Jx=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function iy(e){var t=Ie.T,n={};n.types=t!==null?t.types:null,Ie.T=n;try{var i=e(),a=Ie.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(nm,Jx)}catch(s){Jx(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ie.T=t}}function ay(e){var t=Ie.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else iy(ay.bind(null,e))}var uT={map:nd,forEach:function(e,t,n){nd(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return nd(e,function(){t++}),t},toArray:function(e){return nd(e,function(t){return t})||[]},only:function(e){if(!om(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Kt.Activity=iT;Kt.Children=uT;Kt.Component=lo;Kt.Fragment=KE;Kt.Profiler=jE;Kt.PureComponent=am;Kt.StrictMode=JE;Kt.Suspense=eT;Kt.ViewTransition=aT;Kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;Kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};Kt.addTransitionType=ay;Kt.cache=function(e){return function(){return e.apply(null,arguments)}};Kt.cacheSignal=function(){return null};Kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=$x({},e.props),a=e.key;if(t!=null)for(s in t.key!==void 0&&(a=""+t.key),t)!ny.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return rm(e.type,a,i)};Kt.createContext=function(e){return e={$$typeof:$E,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:QE,_context:e},e};Kt.createElement=function(e,t,n){var i,a={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)ny.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return rm(e,s,a)};Kt.createRef=function(){return{current:null}};Kt.forwardRef=function(e){return{$$typeof:tT,render:e}};Kt.isValidElement=om;Kt.lazy=function(e){return{$$typeof:jx,_payload:{_status:-1,_result:e},_init:cT}};Kt.memo=function(e,t){return{$$typeof:nT,type:e,compare:t===void 0?null:t}};Kt.startTransition=iy;Kt.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};Kt.use=function(e){return Ie.H.use(e)};Kt.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};Kt.useCallback=function(e,t){return Ie.H.useCallback(e,t)};Kt.useContext=function(e){return Ie.H.useContext(e)};Kt.useDebugValue=function(){};Kt.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};Kt.useEffect=function(e,t){return Ie.H.useEffect(e,t)};Kt.useEffectEvent=function(e){return Ie.H.useEffectEvent(e)};Kt.useId=function(){return Ie.H.useId()};Kt.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};Kt.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};Kt.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};Kt.useMemo=function(e,t){return Ie.H.useMemo(e,t)};Kt.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};Kt.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};Kt.useRef=function(e){return Ie.H.useRef(e)};Kt.useState=function(e){return Ie.H.useState(e)};Kt.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};Kt.useTransition=function(){return Ie.H.useTransition()};Kt.version="19.3.1"});var Ha=Yi((fI,ry)=>{"use strict";ry.exports=sy()});var gy=Yi(Ge=>{"use strict";function dm(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,a=e[i];if(0<id(a,t))e[i]=t,e[n]=a,n=i;else break t}}function da(e){return e.length===0?null:e[0]}function sd(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,a=e.length,s=a>>>1;i<s;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>id(o,n))l<a&&0>id(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<a&&0>id(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function id(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ge.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(oy=performance,Ge.unstable_now=function(){return oy.now()}):(lm=Date,ly=lm.now(),Ge.unstable_now=function(){return lm.now()-ly});var oy,lm,ly,Ga=[],Ms=[],dT=1,Di=null,In=3,hm=!1,Kl=!1,Jl=!1,fm=!1,dy=typeof setTimeout=="function"?setTimeout:null,hy=typeof clearTimeout=="function"?clearTimeout:null,cy=typeof setImmediate<"u"?setImmediate:null;function ad(e){for(var t=da(Ms);t!==null;){if(t.callback===null)sd(Ms);else if(t.startTime<=e)sd(Ms),t.sortIndex=t.expirationTime,dm(Ga,t);else break;t=da(Ms)}}function pm(e){if(Jl=!1,ad(e),!Kl)if(da(Ga)!==null)Kl=!0,uo||(uo=!0,co());else{var t=da(Ms);t!==null&&mm(pm,t.startTime-e)}}var uo=!1,jl=-1,fy=5,py=-1;function my(){return fm?!0:!(Ge.unstable_now()-py<fy)}function cm(){if(fm=!1,uo){var e=Ge.unstable_now();py=e;var t=!0;try{t:{Kl=!1,Jl&&(Jl=!1,hy(jl),jl=-1),hm=!0;var n=In;try{e:{for(ad(e),Di=da(Ga);Di!==null&&!(Di.expirationTime>e&&my());){var i=Di.callback;if(typeof i=="function"){Di.callback=null,In=Di.priorityLevel;var a=i(Di.expirationTime<=e);if(e=Ge.unstable_now(),typeof a=="function"){Di.callback=a,ad(e),t=!0;break e}Di===da(Ga)&&sd(Ga),ad(e)}else sd(Ga);Di=da(Ga)}if(Di!==null)t=!0;else{var s=da(Ms);s!==null&&mm(pm,s.startTime-e),t=!1}}break t}finally{Di=null,In=n,hm=!1}t=void 0}}finally{t?co():uo=!1}}}var co;typeof cy=="function"?co=function(){cy(cm)}:typeof MessageChannel<"u"?(um=new MessageChannel,uy=um.port2,um.port1.onmessage=cm,co=function(){uy.postMessage(null)}):co=function(){dy(cm,0)};var um,uy;function mm(e,t){jl=dy(function(){e(Ge.unstable_now())},t)}Ge.unstable_IdlePriority=5;Ge.unstable_ImmediatePriority=1;Ge.unstable_LowPriority=4;Ge.unstable_NormalPriority=3;Ge.unstable_Profiling=null;Ge.unstable_UserBlockingPriority=2;Ge.unstable_cancelCallback=function(e){e.callback=null};Ge.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):fy=0<e?Math.floor(1e3/e):5};Ge.unstable_getCurrentPriorityLevel=function(){return In};Ge.unstable_next=function(e){switch(In){case 1:case 2:case 3:var t=3;break;default:t=In}var n=In;In=t;try{return e()}finally{In=n}};Ge.unstable_requestPaint=function(){fm=!0};Ge.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=In;In=e;try{return t()}finally{In=n}};Ge.unstable_scheduleCallback=function(e,t,n){var i=Ge.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:dT++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>i?(e.sortIndex=n,dm(Ms,e),da(Ga)===null&&e===da(Ms)&&(Jl?(hy(jl),jl=-1):Jl=!0,mm(pm,n-i))):(e.sortIndex=a,dm(Ga,e),Kl||hm||(Kl=!0,uo||(uo=!0,co()))),e};Ge.unstable_shouldYield=my;Ge.unstable_wrapCallback=function(e){var t=In;return function(){var n=In;In=t;try{return e.apply(this,arguments)}finally{In=n}}}});var xy=Yi((mI,vy)=>{"use strict";vy.exports=gy()});var _y=Yi(Pn=>{"use strict";var hT=Ha();function by(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ws(){}var Xn={d:{f:ws,r:function(){throw Error(by(522))},D:ws,C:ws,L:ws,m:ws,X:ws,S:ws,M:ws},p:0,findDOMNode:null},fT=Symbol.for("react.portal"),pT=Symbol.for("react.recoverable"),yy=Symbol.for("react.optimistic_key");function mT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fT,key:i==null?null:i===yy?yy:""+i,children:e,containerInfo:t,implementation:n}}var Ql=hT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function rd(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xn;Pn.browser=function(e){return{$$typeof:pT,_reason:e}};Pn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(by(299));return mT(e,t,null,n)};Pn.flushSync=function(e){var t=Ql.T,n=Xn.p;try{if(Ql.T=null,Xn.p=2,e)return e()}finally{Ql.T=t,Xn.p=n,Xn.d.f()}};Pn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Xn.d.C(e,t))};Pn.prefetchDNS=function(e){typeof e=="string"&&Xn.d.D(e)};Pn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=rd(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Xn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Xn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Pn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=rd(t.as,t.crossOrigin);Xn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Xn.d.M(e)};Pn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=rd(n,t.crossOrigin);Xn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Pn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=rd(t.as,t.crossOrigin);Xn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Xn.d.m(e)};Pn.requestFormReset=function(e){Xn.d.r(e)};Pn.unstable_batchedUpdates=function(e,t){return e(t)};Pn.useFormState=function(e,t,n){return Ql.H.useFormState(e,t,n)};Pn.useFormStatus=function(){return Ql.H.useHostTransitionStatus()};Pn.version="19.3.1"});var wy=Yi((vI,My)=>{"use strict";function Sy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sy)}catch(e){console.error(e)}}Sy(),My.exports=_y()});var uM=Yi(Hh=>{"use strict";var fn=xy(),c_=Ha(),gT=wy();function ot(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u_(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function d_(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h_(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ey(e){if(Bc(e)!==e)throw Error(ot(188))}function vT(e){var t=e.alternate;if(!t){if(t=Bc(e),t===null)throw Error(ot(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return Ey(a),e;if(s===i)return Ey(a),t;s=s.sibling}throw Error(ot(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(ot(189))}}if(n.alternate!==i)throw Error(ot(190))}if(n.tag!==3)throw Error(ot(188));return n.stateNode.current===n?e:t}function f_(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f_(e),t!==null)return t;e=e.sibling}return null}function ri(e,t,n,i,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ri(e.child,t,n,i,a,s))return!0;e=e.sibling}return!1}function Gr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ty(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function p_(e){var t=[null,null],n=Gr(e);return n===null||m_(t,e,n.child,{foundSelf:!1}),t}function m_(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&m_(e,t,n.child,i))return!0;n=n.sibling}return!1}function hn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(ot(559))}}var xo=null,qm=null;function xT(e,t,n){return e===n?!0:e===t?(xo=e,!0):!1}function yT(e,t,n){return e===n?(qm=e,!1):e===t?(qm!==null&&(xo=e),!0):!1}function Ay(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Zm(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var s=t;s;s=n(s))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ue=Object.assign,bT=Symbol.for("react.element"),od=Symbol.for("react.transitional.element"),sc=Symbol.for("react.portal"),yo=Symbol.for("react.fragment"),g_=Symbol.for("react.strict_mode"),Km=Symbol.for("react.profiler"),v_=Symbol.for("react.consumer"),va=Symbol.for("react.context"),a0=Symbol.for("react.forward_ref"),Jm=Symbol.for("react.suspense"),jm=Symbol.for("react.suspense_list"),s0=Symbol.for("react.memo"),Cs=Symbol.for("react.lazy"),Qm=Symbol.for("react.activity"),_T=Symbol.for("react.legacy_hidden"),ST=Symbol.for("react.memo_cache_sentinel"),$m=Symbol.for("react.view_transition"),MT=Symbol.for("react.recoverable"),Cy=Symbol.iterator;function $l(e){return e===null||typeof e!="object"?null:(e=Cy&&e[Cy]||e["@@iterator"],typeof e=="function"?e:null)}var wT=Symbol.for("react.client.reference");function tg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===wT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case yo:return"Fragment";case Km:return"Profiler";case g_:return"StrictMode";case Jm:return"Suspense";case jm:return"SuspenseList";case Qm:return"Activity";case $m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case sc:return"Portal";case va:return e.displayName||"Context";case v_:return(e._context.displayName||"Context")+".Consumer";case a0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case s0:return t=e.displayName||null,t!==null?t:tg(e.type)||"Memo";case Cs:t=e._payload,e=e._init;try{return tg(e(t))}catch{}}return null}var rc=Array.isArray,Xt=c_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye=gT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Rr={pending:!1,data:null,method:null,action:null},eg=[],bo=-1;function wa(e){return{current:e}}function An(e){0>bo||(e.current=eg[bo],eg[bo]=null,bo--)}function ze(e,t){bo++,eg[bo]=e.current,e.current=t}var _a=wa(null),Mc=wa(null),ks=wa(null),qd=wa(null);function Zd(e,t){switch(ze(ks,t),ze(Mc,e),ze(_a,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Gb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Gb(t),e=BS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}An(_a),ze(_a,e)}function Fo(){An(_a),An(Mc),An(ks)}function ng(e){var t=e.memoizedState;t!==null&&(Jo._currentValue=t.memoizedState,ze(qd,e)),t=_a.current;var n=BS(t,e.type);t!==n&&(ze(Mc,e),ze(_a,n))}function Kd(e){Mc.current===e&&(An(_a),An(Mc)),qd.current===e&&(An(qd),Jo._currentValue=Rr)}var gm,Ry;function Ts(e){if(gm===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);gm=t&&t[1]||"",Ry=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gm+e+Ry}var vm=!1;function xm(e,t){if(!e||vm)return"";vm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(v){var u=v}Reflect.construct(e,[],f)}else{try{f.call()}catch(v){u=v}f=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),f=!0,new e}finally{f&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(f=e())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{vm=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ts(n):""}function ET(e,t){switch(e.tag){case 26:case 27:case 5:return Ts(e.type);case 16:return Ts("Lazy");case 13:return e.child!==t&&t!==null?Ts("Suspense Fallback"):Ts("Suspense");case 19:return Ts("SuspenseList");case 0:case 15:return xm(e.type,!1);case 11:return xm(e.type.render,!1);case 1:return xm(e.type,!0);case 31:return Ts("Activity");case 30:return Ts("ViewTransition");default:return""}}function Ny(e){try{var t="",n=null;do t+=ET(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ig=Object.prototype.hasOwnProperty,r0=fn.unstable_scheduleCallback,ym=fn.unstable_cancelCallback,TT=fn.unstable_shouldYield,AT=fn.unstable_requestPaint,xi=fn.unstable_now,CT=fn.unstable_getCurrentPriorityLevel,x_=fn.unstable_ImmediatePriority,y_=fn.unstable_UserBlockingPriority,Jd=fn.unstable_NormalPriority,RT=fn.unstable_LowPriority,b_=fn.unstable_IdlePriority,NT=fn.log,DT=fn.unstable_setDisableYieldValue,Fc=null,yi=null;function Ds(e){if(typeof NT=="function"&&DT(e),yi&&typeof yi.setStrictMode=="function")try{yi.setStrictMode(Fc,e)}catch{}}var bi=Math.clz32?Math.clz32:OT,LT=Math.log,UT=Math.LN2;function OT(e){return e>>>=0,e===0?32:31-(LT(e)/UT|0)|0}var ld=256,cd=262144,ud=4194304;function wr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Sh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=wr(i):(r&=o,r!==0?a=wr(r):n||(n=o&~e,n!==0&&(a=wr(n))))):(o=i&~s,o!==0?a=wr(o):r!==0?a=wr(r):n||(n=i&~e,n!==0&&(a=wr(n)))),a===0?0:t!==0&&t!==a&&(t&s)===0&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Hc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function __(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-bi(n),a=1<<i;t|=e[i],n&=~a}return t}function IT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function S_(){var e=ud;return ud<<=1,(ud&62914560)===0&&(ud=4194304),e}function bm(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function PT(e,t,n,i,a,s){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-bi(n),f=1<<h;o[h]=0,l[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var p=u[h];p!==null&&(p.lane&=-536870913)}n&=~f}i!==0&&M_(e,i,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function M_(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-bi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function w_(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-bi(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function E_(e,t){var n=t&-t;return n=(n&42)!==0?1:o0(n),(n&(e.suspendedLanes|t))!==0?0:n}function o0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function l0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function T_(){var e=ye.p;return e!==0?e:(e=window.event,e===void 0?32:oM(e.type))}function Dy(e,t){var n=ye.p;try{return ye.p=e,t()}finally{ye.p=n}}var es=Math.random().toString(36).slice(2),En="__reactFiber$"+es,oi="__reactProps$"+es,$o="__reactContainer$"+es,Ly="__reactEvents$"+es,kT="__reactListeners$"+es,zT="__reactHandles$"+es,Uy="__reactResources$"+es,Vc="__reactMarker$"+es,jd="__reactLoad$"+es;function Mh(e){delete e[En],delete e[oi],delete e[kT],delete e[zT]}function Ar(e){var t;if(t=e[En])return t;for(var n=e.parentNode;n;){if(t=n[$o]||n[En]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Jb(e);e!==null;){if(n=e[En])return n;e=Jb(e)}return t}e=n,n=e.parentNode}return null}function tl(e){if(e=e[En]||e[$o]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function oc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(ot(33))}function No(e){var t=e[Uy];return t||(t=e[Uy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function yn(e){e[Vc]=!0}function A_(e){e[jd]=void 0}var C_=new Set,R_={};function Vr(e,t){Ho(e,t),Ho(e+"Capture",t)}function Ho(e,t){for(R_[e]=t,e=0;e<t.length;e++)C_.add(t[e])}var BT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oy={},Iy={};function FT(e){return ig.call(Iy,e)?!0:ig.call(Oy,e)?!1:BT.test(e)?Iy[e]=!0:(Oy[e]=!0,!1)}var me=!1;function Py(){var e=me;return me=!1,e}function Cd(e,t,n){if(FT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function dd(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Va(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function pi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function N_(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function HT(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ag(e){if(!e._valueTracker){var t=N_(e)?"checked":"value";e._valueTracker=HT(e,t,""+e[t])}}function D_(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=N_(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var GT=/[\n"\\]/g;function Pi(e){return e.replace(GT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function sg(e,t,n,i,a,s,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+pi(t)):e.value!==""+pi(t)&&(e.value=""+pi(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?_m(e,pi(e.value)):_m(e,pi(t)):n!=null?_m(e,pi(n)):i!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+pi(o):e.removeAttribute("name")}function L_(e,t,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){ag(e);return}n=n!=null?""+pi(n):"",t=t!=null?""+pi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),ag(e)}function _m(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Do(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+pi(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function U_(e,t,n){if(t!=null&&(t=""+pi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+pi(n):""}function O_(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(ot(92));if(rc(i)){if(1<i.length)throw Error(ot(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=pi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),ag(e)}function Go(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var VT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ky(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||VT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function I_(e,t,n){if(t!=null&&typeof t!="object")throw Error(ot(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",me=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(ky(e,a,i),me=!0)}else for(var s in t)t.hasOwnProperty(s)&&ky(e,s,t[s])}function c0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var WT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),XT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rd(e){return XT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function xa(){}var rg=null;function u0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _o=null,Lo=null;function zy(e){var t=tl(e);if(t&&(e=t.stateNode)){var n=e[oi]||null;t:switch(e=t.stateNode,t.type){case"input":if(sg(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Pi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[oi]||null;if(!a)throw Error(ot(90));sg(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&D_(i)}break t;case"textarea":U_(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Do(e,!!n.multiple,t,!1)}}}var Sm=!1;function P_(e,t,n){if(Sm)return e(t,n);Sm=!0;try{var i=e(t);return i}finally{if(Sm=!1,(_o!==null||Lo!==null)&&(kh(),_o&&(t=_o,e=Lo,Lo=_o=null,zy(t),e)))for(t=0;t<e.length;t++)zy(e[t])}}function wc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[oi]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(ot(231,t,typeof n));return n}var Ka=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),og=!1;if(Ka)try{ho={},Object.defineProperty(ho,"passive",{get:function(){og=!0}}),window.addEventListener("test",ho,ho),window.removeEventListener("test",ho,ho)}catch{og=!1}var ho,Ls=null,d0=null,Nd=null;function k_(){if(Nd)return Nd;var e,t=d0,n=t.length,i,a="value"in Ls?Ls.value:Ls.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[s-i];i++);return Nd=a.slice(e,1<i?1-i:void 0)}function Dd(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function hd(){return!0}function By(){return!1}function Kn(e){function t(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?hd:By,this.isPropagationStopped=By,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=hd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=hd)},persist:function(){},isPersistent:hd}),t}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wh=Kn(Qs),Wc=Ue({},Qs,{view:0,detail:0}),YT=Kn(Wc),Mm,wm,tc,Eh=Ue({},Wc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:h0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tc&&(tc&&e.type==="mousemove"?(Mm=e.screenX-tc.screenX,wm=e.screenY-tc.screenY):wm=Mm=0,tc=e),Mm)},movementY:function(e){return"movementY"in e?e.movementY:wm}}),Fy=Kn(Eh),qT=Ue({},Eh,{dataTransfer:0}),ZT=Kn(qT),KT=Ue({},Wc,{relatedTarget:0}),Em=Kn(KT),JT=Ue({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),jT=Kn(JT),QT=Ue({},Qs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$T=Kn(QT),tA=Ue({},Qs,{data:0}),Hy=Kn(tA),eA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function aA(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=iA[e])?!!t[e]:!1}function h0(){return aA}var sA=Ue({},Wc,{key:function(e){if(e.key){var t=eA[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Dd(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nA[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:h0,charCode:function(e){return e.type==="keypress"?Dd(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Dd(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rA=Kn(sA),oA=Ue({},Eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gy=Kn(oA),lA=Ue({},Qs,{submitter:0}),cA=Kn(lA),uA=Ue({},Wc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:h0}),dA=Kn(uA),hA=Ue({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),fA=Kn(hA),pA=Ue({},Eh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mA=Kn(pA),gA=Ue({},Qs,{newState:0,oldState:0,source:0}),vA=Kn(gA),xA=[9,13,27,32],f0=Ka&&"CompositionEvent"in window,uc=null;Ka&&"documentMode"in document&&(uc=document.documentMode);var yA=Ka&&"TextEvent"in window&&!uc,z_=Ka&&(!f0||uc&&8<uc&&11>=uc),Vy=" ",Wy=!1;function B_(e,t){switch(e){case"keyup":return xA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function F_(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var So=!1;function bA(e,t){switch(e){case"compositionend":return F_(t);case"keypress":return t.which!==32?null:(Wy=!0,Vy);case"textInput":return e=t.data,e===Vy&&Wy?null:e;default:return null}}function _A(e,t){if(So)return e==="compositionend"||!f0&&B_(e,t)?(e=k_(),Nd=d0=Ls=null,So=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return z_&&t.locale!=="ko"?null:t.data;default:return null}}var SA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xy(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!SA[e.type]:t==="textarea"}function H_(e,t,n,i){_o?Lo?Lo.push(i):Lo=[i]:_o=i,t=yh(t,"onChange"),0<t.length&&(n=new wh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var dc=null,Ec=null;function MA(e){PS(e,0)}function Th(e){var t=oc(e);if(D_(t))return e}function Yy(e,t){if(e==="change")return t}var G_=!1;Ka&&(Ka?(pd="oninput"in document,pd||(Tm=document.createElement("div"),Tm.setAttribute("oninput","return;"),pd=typeof Tm.oninput=="function"),fd=pd):fd=!1,G_=fd&&(!document.documentMode||9<document.documentMode));var fd,pd,Tm;function qy(){dc&&(dc.detachEvent("onpropertychange",V_),Ec=dc=null)}function V_(e){if(e.propertyName==="value"&&Th(Ec)){var t=[];H_(t,Ec,e,u0(e)),P_(MA,t)}}function wA(e,t,n){e==="focusin"?(qy(),dc=t,Ec=n,dc.attachEvent("onpropertychange",V_)):e==="focusout"&&qy()}function EA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Th(Ec)}function TA(e,t){if(e==="click")return Th(t)}function AA(e,t){if(e==="input"||e==="change")return Th(t)}function CA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Si=typeof Object.is=="function"?Object.is:CA;function Tc(e,t){if(Si(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!ig.call(t,a)||!Si(e[a],t[a]))return!1}return!0}function lg(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ky(e,t){var n=Zy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Zy(n)}}function W_(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?W_(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function X_(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lg(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lg(e.document)}return t}function p0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var RA=Ka&&"documentMode"in document&&11>=document.documentMode,Mo=null,cg=null,hc=null,ug=!1;function Jy(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ug||Mo==null||Mo!==lg(i)||(i=Mo,"selectionStart"in i&&p0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hc&&Tc(hc,i)||(hc=i,i=yh(cg,"onSelect"),0<i.length&&(t=new wh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Mo)))}function Sr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var wo={animationend:Sr("Animation","AnimationEnd"),animationiteration:Sr("Animation","AnimationIteration"),animationstart:Sr("Animation","AnimationStart"),transitionrun:Sr("Transition","TransitionRun"),transitionstart:Sr("Transition","TransitionStart"),transitioncancel:Sr("Transition","TransitionCancel"),transitionend:Sr("Transition","TransitionEnd")},Am={},Y_={};Ka&&(Y_=document.createElement("div").style,"AnimationEvent"in window||(delete wo.animationend.animation,delete wo.animationiteration.animation,delete wo.animationstart.animation),"TransitionEvent"in window||delete wo.transitionend.transition);function Wr(e){if(Am[e])return Am[e];if(!wo[e])return e;var t=wo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Y_)return Am[e]=t[n];return e}var q_=Wr("animationend"),Z_=Wr("animationiteration"),K_=Wr("animationstart"),NA=Wr("transitionrun"),DA=Wr("transitionstart"),LA=Wr("transitioncancel"),J_=Wr("transitionend"),j_=new Map,dg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dg.push("scrollEnd");function Qi(e,t){j_.set(e,t),Vr(t,[e])}var UA=0;function Ja(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ji.identifierPrefix;var n=UA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function jy(e){if(e==null||typeof e=="string")return e;var t=null,n=Bo;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function ns(e,t){return e=jy(e),t=jy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Qd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ui=[],Eo=0,m0=0;function Ah(){for(var e=Eo,t=m0=Eo=0;t<e;){var n=Ui[t];Ui[t++]=null;var i=Ui[t];Ui[t++]=null;var a=Ui[t];Ui[t++]=null;var s=Ui[t];if(Ui[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&Q_(n,a,s)}}function Ch(e,t,n,i){Ui[Eo++]=e,Ui[Eo++]=t,Ui[Eo++]=n,Ui[Eo++]=i,m0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function g0(e,t,n,i){return Ch(e,t,n,i),$d(e)}function Xr(e,t){return Ch(e,null,null,t),$d(e)}function Q_(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-bi(n),e=s.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),s):null}function $d(e){if(50<Sc)throw Sc=0,Hd=null,Error(ot(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var To={};function OA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(e,t,n,i){return new OA(e,t,n,i)}function v0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function qa(e,t){var n=e.alternate;return n===null?(n=ai(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function $_(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ld(e,t,n,i,a,s){var r=0;if(i=e,typeof i=="function")v0(i)&&(r=1);else if(typeof i=="string")r=r3(e,n,_a.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Qm:return e=ai(31,n,t,a),e.elementType=Qm,e.lanes=s,e;case yo:return Nr(n.children,a,s,t);case g_:r=8,a|=24;break;case Km:return e=ai(12,n,t,a|2),e.elementType=Km,e.lanes=s,e;case Jm:return e=ai(13,n,t,a),e.elementType=Jm,e.lanes=s,e;case jm:return e=ai(19,n,t,a),e.elementType=jm,e.lanes=s,e;case _T:case $m:return e=a|32,e=ai(30,n,t,e),e.elementType=$m,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case va:r=10;break t;case v_:r=9;break t;case a0:r=11;break t;case s0:r=14;break t;case Cs:r=16,i=null;break t}r=29,n=Error(ot(130,e===null?"null":typeof e,"")),i=null}return t=ai(r,n,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function Nr(e,t,n,i){return e=ai(7,e,i,t),e.lanes=n,e}function Cm(e,t,n){return e=ai(6,e,null,t),e.lanes=n,e}function t1(e){var t=ai(18,null,null,0);return t.stateNode=e,t}function Rm(e,t,n){return t=ai(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qy=new WeakMap;function ki(e,t){if(typeof e=="object"&&e!==null){var n=Qy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ny(t)},Qy.set(e,t),t)}return{value:e,source:t,stack:Ny(t)}}var Ao=[],Co=0,th=null,Ac=0,Oi=[],Ii=0,qs=null,ya=1,ba="";function Xa(e,t){Ao[Co++]=Ac,Ao[Co++]=th,th=e,Ac=t}function e1(e,t,n){Oi[Ii++]=ya,Oi[Ii++]=ba,Oi[Ii++]=qs,qs=e;var i=ya;e=ba;var a=32-bi(i)-1;i&=~(1<<a),n+=1;var s=32-bi(t)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,ya=1<<32-bi(t)+a|n<<a|i,ba=s+e}else ya=1<<s|n<<a|i,ba=e}function Rh(e){e.return!==null&&(Xa(e,1),e1(e,1,0))}function x0(e){for(;e===th;)th=Ao[--Co],Ao[Co]=null,Ac=Ao[--Co],Ao[Co]=null;for(;e===qs;)qs=Oi[--Ii],Oi[Ii]=null,ba=Oi[--Ii],Oi[Ii]=null,ya=Oi[--Ii],Oi[Ii]=null}function n1(e,t){Oi[Ii++]=ya,Oi[Ii++]=ba,Oi[Ii++]=qs,ya=t.id,ba=t.overflow,qs=e}var bn=null,ke=null,ie=!1,zs=null,zi=!1,hg=Error(ot(519));function Zs(e){var t=Error(ot(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Cc(ki(t,e)),hg}function $y(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[En]=e,t[oi]=i,n){case"dialog":oe("cancel",t),oe("close",t);break;case"iframe":case"object":case"embed":oe("load",t);break;case"video":case"audio":for(n=0;n<Lc.length;n++)oe(Lc[n],t);break;case"source":oe("error",t);break;case"img":case"image":case"link":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"input":oe("invalid",t),L_(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":oe("invalid",t);break;case"textarea":oe("invalid",t),O_(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||zS(t.textContent,n)?(i.popover!=null&&(oe("beforetoggle",t),oe("toggle",t)),i.onScroll!=null&&oe("scroll",t),i.onScrollEnd!=null&&oe("scrollend",t),i.onClick!=null&&(t.onclick=xa),t=!0):t=!1,t||Zs(e,!0)}function eh(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 31:case 13:zi=!1;return;case 27:case 3:zi=!0;return;default:bn=bn.return}}function fo(e){if(e!==bn)return!1;if(!ie)return eh(e),ie=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Jg(e.type,e.memoizedProps)),n=!n),n&&ke&&Zs(e),eh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));ke=Kb(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));ke=Kb(e)}else t===27?(t=ke,$s(e.type)?(e=t0,t0=null,ke=e):ke=t):ke=bn?Bi(e.stateNode.nextSibling):null;return!0}function Or(){ke=bn=null,ie=!1}function Nm(){var e=zs;return e!==null&&(ni===null?ni=e:ni.push.apply(ni,e),zs=null),e}function Cc(e){zs===null?zs=[e]:zs.push(e)}var fg=wa(null),Yr=null,Ya=null;function Us(e,t,n){ze(fg,t._currentValue),t._currentValue=n}function Za(e){e._currentValue=fg.current,An(fg)}function Ud(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function pg(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ud(s.return,n,e),i||(r=null);break t}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(ot(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Ud(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),Ud(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Ir(e,t,n,i){e=null;for(var a=t,s=!1;a!==null;){if(!s){if((a.flags&524288)!==0)s=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(ot(387));if(r=r.memoizedProps,r!==null){var o=a.type;Si(a.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(a===qd.current){if(r=a.alternate,r===null)throw Error(ot(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Jo):e=[Jo])}a=a.return}return e!==null&&pg(t,e,n,i),t.flags|=262144,e!==null}function nh(e){for(e=e.firstContext;e!==null;){if(!Si(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Pr(e){Yr=e,Ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return i1(Yr,e)}function md(e,t){return Yr===null&&Pr(e),i1(e,t)}function i1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ya===null){if(e===null)throw Error(ot(308));Ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ya=Ya.next=t;return n}var IA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},PA=fn.unstable_scheduleCallback,kA=fn.unstable_NormalPriority,rn={$$typeof:va,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function y0(){return{controller:new IA,data:new Map,refCount:0}}function Xc(e){e.refCount--,e.refCount===0&&PA(kA,function(){e.controller.abort()})}function tb(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var lc=null;function zA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var fc=null,mg=0,kr=0,Uo=null;function BA(e,t){if(fc===null){var n=fc=[];mg=0,kr=q0(),Uo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return mg++,t.then(eb,eb),t}function eb(){if(--mg===0&&(lc=null,fc!==null)){Uo!==null&&(Uo.status="fulfilled");var e=fc;fc=null,kr=0,Uo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function FA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var nb=Xt.S;Xt.S=function(e,t){if(_S=xi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&BA(e,t),lc!==null)for(var n=qo;n!==null;)tb(n,lc),n=n.next;if(n=e.types,n!==null){for(var i=qo;i!==null;)tb(i,n),i=i.next;if(kr!==0){i=lc,i===null&&(i=lc=[]);for(var a=0;a<n.length;a++){var s=n[a];i.indexOf(s)===-1&&i.push(s)}}}nb!==null&&nb(e,t)};var Dr=wa(null);function b0(){var e=Dr.current;return e!==null?e:Le.pooledCache}function Od(e,t){t===null?ze(Dr,Dr.current):ze(Dr,t.pool)}function a1(){var e=b0();return e===null?null:{parent:rn._currentValue,pool:e}}var el=Error(ot(460)),_0=Error(ot(474)),Nh=Error(ot(542)),ih={then:function(){}};function ib(e){return e=e.status,e==="fulfilled"||e==="rejected"}function s1(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(xa,xa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sb(e),e===void 0&&!("reason"in t)?Error(ot(600)):e;default:if(typeof t.status=="string")t.then(xa,xa);else{if(e=Le,e!==null&&100<e.shellSuspendCounter)throw Error(ot(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sb(e),e}throw Lr=t,el}}function Er(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Lr=n,el):n}}var Lr=null;function ab(){if(Lr===null)throw Error(ot(459));var e=Lr;return Lr=null,e}function sb(e){if(e===el||e===Nh)throw Error(ot(483))}var Oo=null,Rc=0;function gd(e){var t=Rc;return Rc+=1,Oo===null&&(Oo=[]),s1(Oo,e,t)}function Es(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function vd(e,t){throw t.$$typeof===bT?Error(ot(525)):(e=Object.prototype.toString.call(t),Error(ot(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function r1(e){function t(d,m){if(e){var x=d.deletions;x===null?(d.deletions=[m],d.flags|=16):x.push(m)}}function n(d,m){if(!e)return null;for(;m!==null;)t(d,m),m=m.sibling;return null}function i(d){for(var m=new Map;d!==null;)d.key===null?m.set(d.index,d):m.set(d.key,d),d=d.sibling;return m}function a(d,m){return d=qa(d,m),d.index=0,d.sibling=null,d}function s(d,m,x){return d.index=x,e?(x=d.alternate,x!==null?(x=x.index,x<m?(d.flags|=2,m):x):(d.flags|=134217730,m)):(d.flags|=1048576,m)}function r(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,m,x,b){return m===null||m.tag!==6?(m=Cm(x,d.mode,b),m.return=d,m):(m=a(m,x),m.return=d,m)}function l(d,m,x,b){var E=x.type;return E===yo?(d=h(d,m,x.props.children,b,x.key),Es(d,x),d):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cs&&Er(E)===m.type)?(m=a(m,x.props),Es(m,x),m.return=d,m):(m=Ld(x.type,x.key,x.props,null,d.mode,b),Es(m,x),m.return=d,m)}function c(d,m,x,b){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Rm(x,d.mode,b),m.return=d,m):(m=a(m,x.children||[]),m.return=d,m)}function h(d,m,x,b,E){return m===null||m.tag!==7?(m=Nr(x,d.mode,b,E),m.return=d,m):(m=a(m,x),m.return=d,m)}function f(d,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Cm(""+m,d.mode,x),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case od:return x=Ld(m.type,m.key,m.props,null,d.mode,x),Es(x,m),x.return=d,x;case sc:return m=Rm(m,d.mode,x),m.return=d,m;case Cs:return m=Er(m),f(d,m,x)}if(rc(m)||$l(m))return m=Nr(m,d.mode,x,null),m.return=d,m;if(typeof m.then=="function")return f(d,gd(m),x);if(m.$$typeof===va)return f(d,md(d,m),x);vd(d,m)}return null}function u(d,m,x,b){var E=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return E!==null?null:o(d,m,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case od:return x.key===E?l(d,m,x,b):null;case sc:return x.key===E?c(d,m,x,b):null;case Cs:return x=Er(x),u(d,m,x,b)}if(rc(x)||$l(x))return E!==null?null:h(d,m,x,b,null);if(typeof x.then=="function")return u(d,m,gd(x),b);if(x.$$typeof===va)return u(d,m,md(d,x),b);vd(d,x)}return null}function p(d,m,x,b,E){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return d=d.get(x)||null,o(m,d,""+b,E);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case od:return d=d.get(b.key===null?x:b.key)||null,l(m,d,b,E);case sc:return d=d.get(b.key===null?x:b.key)||null,c(m,d,b,E);case Cs:return b=Er(b),p(d,m,x,b,E)}if(rc(b)||$l(b))return d=d.get(x)||null,h(m,d,b,E,null);if(typeof b.then=="function")return p(d,m,x,gd(b),E);if(b.$$typeof===va)return p(d,m,x,md(m,b),E);vd(m,b)}return null}function v(d,m,x,b){for(var E=null,T=null,g=m,_=m=0,L=null;g!==null&&_<x.length;_++){g.index>_?(L=g,g=null):L=g.sibling;var R=u(d,g,x[_],b);if(R===null){g===null&&(g=L);break}e&&g&&R.alternate===null&&t(d,g),m=s(R,m,_),T===null?E=R:T.sibling=R,T=R,g=L}if(_===x.length)return n(d,g),ie&&Xa(d,_),E;if(g===null){for(;_<x.length;_++)g=f(d,x[_],b),g!==null&&(m=s(g,m,_),T===null?E=g:T.sibling=g,T=g);return ie&&Xa(d,_),E}for(g=i(g);_<x.length;_++)L=p(g,d,_,x[_],b),L!==null&&(e&&(R=L.alternate,R!==null&&g.delete(R.key===null?_:R.key)),m=s(L,m,_),T===null?E=L:T.sibling=L,T=L);return e&&g.forEach(function(I){return t(d,I)}),ie&&Xa(d,_),E}function S(d,m,x,b){if(x==null)throw Error(ot(151));for(var E=null,T=null,g=m,_=m=0,L=null,R=x.next();g!==null&&!R.done;_++,R=x.next()){g.index>_?(L=g,g=null):L=g.sibling;var I=u(d,g,R.value,b);if(I===null){g===null&&(g=L);break}e&&g&&I.alternate===null&&t(d,g),m=s(I,m,_),T===null?E=I:T.sibling=I,T=I,g=L}if(R.done)return n(d,g),ie&&Xa(d,_),E;if(g===null){for(;!R.done;_++,R=x.next())R=f(d,R.value,b),R!==null&&(m=s(R,m,_),T===null?E=R:T.sibling=R,T=R);return ie&&Xa(d,_),E}for(g=i(g);!R.done;_++,R=x.next())R=p(g,d,_,R.value,b),R!==null&&(e&&(L=R.alternate,L!==null&&g.delete(L.key===null?_:L.key)),m=s(R,m,_),T===null?E=R:T.sibling=R,T=R);return e&&g.forEach(function(z){return t(d,z)}),ie&&Xa(d,_),E}function y(d,m,x,b){if(typeof x=="object"&&x!==null&&x.type===yo&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case od:t:{for(var E=x.key;m!==null;){if(m.key===E){if(E=x.type,E===yo){if(m.tag===7){n(d,m.sibling),b=a(m,x.props.children),Es(b,x),b.return=d,d=b;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Cs&&Er(E)===m.type){n(d,m.sibling),b=a(m,x.props),Es(b,x),b.return=d,d=b;break t}n(d,m);break}else t(d,m);m=m.sibling}x.type===yo?(b=Nr(x.props.children,d.mode,b,x.key),Es(b,x),b.return=d,d=b):(b=Ld(x.type,x.key,x.props,null,d.mode,b),Es(b,x),b.return=d,d=b)}return r(d);case sc:t:{for(E=x.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(d,m.sibling),b=a(m,x.children||[]),b.return=d,d=b;break t}else{n(d,m);break}else t(d,m);m=m.sibling}b=Rm(x,d.mode,b),b.return=d,d=b}return r(d);case Cs:return x=Er(x),y(d,m,x,b)}if(rc(x))return v(d,m,x,b);if($l(x)){if(E=$l(x),typeof E!="function")throw Error(ot(150));return x=E.call(x),S(d,m,x,b)}if(typeof x.then=="function")return y(d,m,gd(x),b);if(x.$$typeof===va)return y(d,m,md(d,x),b);vd(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(d,m.sibling),b=a(m,x),b.return=d,d=b):(n(d,m),b=Cm(x,d.mode,b),b.return=d,d=b),r(d)):n(d,m)}return function(d,m,x,b){try{Rc=0;var E=y(d,m,x,b);return Oo=null,E}catch(g){if(g===el||g===Nh)throw g;var T=ai(29,g,null,d.mode);return T.lanes=b,T.return=d,T}}}var zr=r1(!0),o1=r1(!1),Rs=!1;function S0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Bs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(xe&2)!==0){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=$d(e),Q_(e,null,n),t}return Ch(e,i,t,n),$d(e)}function pc(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,w_(e,n)}}function Dm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var vg=!1;function mc(){if(vg){var e=Uo;if(e!==null)throw e}}function gc(e,t,n,i){vg=!1;var a=e.updateQueue;Rs=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=a.baseState;r=0,h=c=l=null,o=s;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?(de&u)===u:(i&u)===u){u!==0&&u===kr&&(vg=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,S=o;u=t;var y=n;switch(S.tag){case 1:if(v=S.payload,typeof v=="function"){f=v.call(y,f,u);break t}f=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,u=typeof v=="function"?v.call(y,f,u):v,u==null)break t;f=Ue({},f,u);break t;case 2:Rs=!0}}u=o.callback,u!==null&&(e.flags|=64,p&&(e.flags|=8192),p=a.callbacks,p===null?a.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=f):h=h.next=p,r|=u;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;p=o,o=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);h===null&&(l=f),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),js|=r,e.lanes=r,e.memoizedState=f}}function l1(e,t){if(typeof e!="function")throw Error(ot(191,e));e.call(t)}function c1(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)l1(n[e],t)}var Ks=wa(null),ah=wa(0);function rb(e,t){e=ts,ze(ah,e),ze(Ks,t),ts=e|t.baseLanes}function xg(){ze(ah,ts),ze(Ks,Ks.current)}function M0(){ts=ah.current,An(Ks),An(ah)}var Nn=wa(null),kn=null;function Hs(e){var t=e.alternate;ze(Cn,Cn.current&1),ze(Nn,e),kn===null&&(t===null||Ks.current!==null||t.memoizedState!==null)&&(kn=e)}function yg(e){ze(Cn,Cn.current),ze(Nn,e),kn===null&&(kn=e)}function u1(e){e.tag===22?(ze(Cn,Cn.current),ze(Nn,e),kn===null&&(kn=e)):Gs()}function Gs(){ze(Cn,Cn.current),ze(Nn,Nn.current)}function mi(e){An(Nn),kn===e&&(kn=null),An(Cn)}var Cn=wa(0);function Nc(e,t){ze(Nn,Nn.current),ze(Cn,t)}function w0(e){An(Cn),An(Nn),kn===e&&(kn=null)}function sh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||$g(n)||j0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ja=0,$t=null,Re=null,sn=null,rh=!1,Io=!1,Br=!1,oh=0,Dc=0,Po=null,HA=0;function Qe(){throw Error(ot(321))}function E0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Si(e[n],t[n]))return!1;return!0}function T0(e,t,n,i,a,s){return ja=s,$t=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Xt.H=e===null||e.memoizedState===null?H1:G1,Br=!1,s=n(i,a),Br=!1,Io&&(s=h1(t,n,i,a)),d1(e),s}function d1(e){Xt.H=lh;var t=Re!==null&&Re.next!==null;if(ja=0,sn=Re=$t=null,rh=!1,Dc=0,Po=null,t)throw Error(ot(300));e===null||on||(e=e.dependencies,e!==null&&nh(e)&&(on=!0))}function h1(e,t,n,i){$t=e;var a=0;do{if(Io&&(Po=null),Dc=0,Io=!1,25<=a)throw Error(ot(301));if(a+=1,sn=Re=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Xt.H=KA,s=t(n,i)}while(Io);return s}function GA(){var e=Xt.H,t=e.useState()[0];return t=typeof t.then=="function"?Yc(t):t,e=e.useState()[0],(Re!==null?Re.memoizedState:null)!==e&&($t.flags|=1024),t}function A0(){var e=oh!==0;return oh=0,e}function C0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function R0(e){if(rh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}rh=!1}ja=0,sn=Re=$t=null,Io=!1,Dc=oh=0,Po=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?$t.memoizedState=sn=e:sn=sn.next=e,sn}function en(){if(Re===null){var e=$t.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var t=sn===null?$t.memoizedState:sn.next;if(t!==null)sn=t,Re=e;else{if(e===null)throw $t.alternate===null?Error(ot(467)):Error(ot(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},sn===null?$t.memoizedState=sn=e:sn=sn.next=e}return sn}function Dh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yc(e){var t=Dc;return Dc+=1,Po===null&&(Po=[]),e=s1(Po,e,t),t=$t,(sn===null?t.memoizedState:sn.next)===null&&(t=t.alternate,Xt.H=t===null||t.memoizedState===null?H1:G1),e}function Lh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Yc(e);if(e.$$typeof===MT)return;if(e.$$typeof===va)return Tn(e)}throw Error(ot(438,String(e)))}function N0(e){var t=null,n=$t.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Dh(),$t.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=ST;return t.index++,n}function Qa(e,t){return typeof t=="function"?t(e):t}function Id(e){var t=en();return D0(t,Re,e)}function D0(e,t,n){var i=e.queue;if(i===null)throw Error(ot(311));i.lastRenderedReducer=n;var a=e.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}t.baseQueue=a=s,i.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var o=r=null,l=null,c=t,h=!1;do{var f=c.lane&-536870913;if(f!==c.lane?(de&f)===f:(ja&f)===f){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),f===kr&&(h=!0);else if((ja&u)===u){c=c.next,u===kr&&(h=!0);continue}else f={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,$t.lanes|=u,js|=u;f=c.action,Br&&n(s,f),s=c.hasEagerState?c.eagerState:n(s,f)}else u={lane:f,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=s):l=l.next=u,$t.lanes|=f,js|=f;c=c.next}while(c!==null&&c!==t);if(l===null?r=s:l.next=o,!Si(s,e.memoizedState)&&(on=!0,h&&(n=Uo,n!==null)))throw n;e.memoizedState=s,e.baseState=r,e.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Lm(e){var t=en(),n=t.queue;if(n===null)throw Error(ot(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=e(s,r.action),r=r.next;while(r!==a);Si(s,t.memoizedState)||(on=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function f1(e,t,n){var i=$t,a=en(),s=ie;if(s){if(n===void 0)throw Error(ot(407));n=n()}else n=t();var r=!Si((Re||a).memoizedState,n);if(r&&(a.memoizedState=n,on=!0),a=a.queue,L0(g1.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||sn!==null&&(sn.memoizedState.tag&1)!==0,Vo(e?9:8,{destroy:void 0},m1.bind(null,i,a,n,t),null),e){if(i.flags|=2048,Le===null)throw Error(ot(349));s||(ja&127)!==0||p1(i,t,n)}return n}function p1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$t.updateQueue,t===null?(t=Dh(),$t.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function m1(e,t,n,i){t.value=n,t.getSnapshot=i,v1(t)&&x1(e)}function g1(e,t,n){return n(function(){v1(t)&&x1(e)})}function v1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Si(e,n)}catch{return!0}}function x1(e){var t=Xr(e,2);t!==null&&si(t,e,2)}function bg(e){var t=Zn();if(typeof e=="function"){var n=e;if(e=n(),Br){Ds(!0);try{n()}finally{Ds(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:e},t}function y1(e,t,n,i){return e.baseState=n,D0(e,Re,typeof i=="function"?i:Qa)}function VA(e,t,n,i,a){if(Oh(e))throw Error(ot(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Xt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,b1(t,s)):(s.next=n.next,t.pending=n.next=s)}}function b1(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var s=Xt.T,r={};r.types=s!==null?s.types:null,Xt.T=r;try{var o=n(a,i),l=Xt.S;l!==null&&l(r,o),ob(e,t,o)}catch(c){_g(e,t,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Xt.T=s}}else try{s=n(a,i),ob(e,t,s)}catch(c){_g(e,t,c)}}function ob(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){lb(e,t,i)},function(i){return _g(e,t,i)}):lb(e,t,n)}function lb(e,t,n){t.status="fulfilled",t.value=n,_1(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,b1(e,n)))}function _g(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,_1(t),t=t.next;while(t!==i)}e.action=null}function _1(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function S1(e,t){return t}function cb(e,t){if(ie){var n=Le.formState;if(n!==null){t:{var i=$t;if(ie){if(ke){e:{for(var a=ke,s=zi;a.nodeType!==8;){if(!s){a=null;break e}if(a=Bi(a.nextSibling),a===null){a=null;break e}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){ke=Bi(a.nextSibling),i=a.data==="F!";break t}}Zs(i)}i=!1}i&&(t=n[0])}}return n=Zn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:S1,lastRenderedState:t},n.queue=i,n=z1.bind(null,$t,i),i.dispatch=n,i=bg(!1),s=P0.bind(null,$t,!1,i.queue),i=Zn(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=VA.bind(null,$t,a,s,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function ub(e){var t=en();return M1(t,Re,e)}function M1(e,t,n){if(t=D0(e,t,S1)[0],e=Id(Qa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Yc(t)}catch(r){throw r===el?Nh:r}else i=t;t=en();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&($t.flags|=2048,Vo(9,{destroy:void 0},WA.bind(null,a,n),null)),[i,s,e]}function WA(e,t){e.action=t}function db(e){var t=en(),n=Re;if(n!==null)return M1(t,n,e);en(),t=t.memoizedState,n=en();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Vo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=$t.updateQueue,t===null&&(t=Dh(),$t.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function w1(){return en().memoizedState}function Pd(e,t,n,i){var a=Zn();$t.flags|=e,a.memoizedState=Vo(1|t,{destroy:void 0},n,i===void 0?null:i)}function Uh(e,t,n,i){var a=en();i=i===void 0?null:i;var s=a.memoizedState.inst;Re!==null&&i!==null&&E0(i,Re.memoizedState.deps)?a.memoizedState=Vo(t,s,n,i):($t.flags|=e,a.memoizedState=Vo(1|t,s,n,i))}function hb(e,t){Pd(8390656,8,e,t)}function L0(e,t){Uh(2048,8,e,t)}function XA(e){$t.flags|=4;var t=$t.updateQueue;if(t===null)t=Dh(),$t.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function E1(e){var t=en().memoizedState;return XA({ref:t,nextImpl:e}),function(){if((xe&2)!==0)throw Error(ot(440));return t.impl.apply(void 0,arguments)}}function T1(e,t){return Uh(4,2,e,t)}function A1(e,t){return Uh(4,4,e,t)}function C1(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function R1(e,t,n){n=n!=null?n.concat([e]):null,Uh(4,4,C1.bind(null,t,e),n)}function U0(){}function N1(e,t){var n=en();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&E0(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function D1(e,t){var n=en();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&E0(t,i[1]))return i[0];if(i=e(),Br){Ds(!0);try{e()}finally{Ds(!1)}}return n.memoizedState=[i,t],i}function O0(e,t,n){return n===void 0||(ja&1073741824)!==0&&(de&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=MS(),$t.lanes|=e,js|=e,n)}function L1(e,t,n,i){return Si(n,t)?n:Ks.current!==null?(e=O0(e,n,i),Si(e,t)||(on=!0),e):(ja&106)===0||(ja&1073741824)!==0&&(de&261930)===0?(on=!0,e.memoizedState=n):(e=MS(),$t.lanes|=e,js|=e,t)}function U1(e,t,n,i,a){var s=ye.p;ye.p=s!==0&&8>s?s:8;var r=Xt.T,o={};o.types=r!==null?r.types:null,Xt.T=o,P0(e,!1,t,n);try{var l=a(),c=Xt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=FA(l,i);vc(e,t,h,_i(e))}else vc(e,t,i,_i(e))}catch(f){vc(e,t,{then:function(){},status:"rejected",reason:f},_i())}finally{ye.p=s,r!==null&&o.types!==null&&(r.types=o.types),Xt.T=r}}function YA(){}function Sg(e,t,n,i){if(e.tag!==5)throw Error(ot(476));var a=O1(e).queue;U1(e,a,t,Rr,n===null?YA:function(){return I1(e),n(i)})}function O1(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Rr,baseState:Rr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:Rr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function I1(e){var t=O1(e);t.next===null&&(t=e.alternate.memoizedState),vc(e,t.next.queue,{},_i())}function I0(){return Tn(Jo)}function P1(){return en().memoizedState}function k1(){return en().memoizedState}function qA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_i();e=Bs(n);var i=Fs(t,e,n);i!==null&&(si(i,t,n),pc(i,t,n)),t={cache:y0()},e.payload=t;return}t=t.return}}function ZA(e,t,n){var i=_i();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Oh(e)?B1(t,n):(n=g0(e,t,n,i),n!==null&&(si(n,e,i),F1(n,t,i)))}function z1(e,t,n){var i=_i();vc(e,t,n,i)}function vc(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Oh(e))B1(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,Si(o,r))return Ch(e,t,a,0),Le===null&&Ah(),!1}catch{}if(n=g0(e,t,a,i),n!==null)return si(n,e,i),F1(n,t,i),!0}return!1}function P0(e,t,n,i){if(i={lane:2,revertLane:q0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Oh(e)){if(t)throw Error(ot(479))}else t=g0(e,n,i,2),t!==null&&si(t,e,2)}function Oh(e){var t=e.alternate;return e===$t||t!==null&&t===$t}function B1(e,t){Io=rh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function F1(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,w_(e,n)}}var lh={readContext:Tn,use:Lh,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},H1={readContext:Tn,use:Lh,useCallback:function(e,t){return Zn().memoizedState=[e,t===void 0?null:t],e},useContext:Tn,useEffect:hb,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Pd(4194308,4,C1.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Pd(4194308,4,e,t)},useInsertionEffect:function(e,t){Pd(4,2,e,t)},useMemo:function(e,t){var n=Zn();t=t===void 0?null:t;var i=e();if(Br){Ds(!0);try{e()}finally{Ds(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Zn();if(n!==void 0){var a=n(t);if(Br){Ds(!0);try{n(t)}finally{Ds(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=ZA.bind(null,$t,e),[i.memoizedState,e]},useRef:function(e){var t=Zn();return e={current:e},t.memoizedState=e},useState:function(e){e=bg(e);var t=e.queue,n=z1.bind(null,$t,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:U0,useDeferredValue:function(e,t){var n=Zn();return O0(n,e,t)},useTransition:function(){var e=bg(!1);return e=U1.bind(null,$t,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=$t,a=Zn();if(ie){if(n===void 0)throw Error(ot(407));n=n()}else{if(n=t(),Le===null)throw Error(ot(349));(de&127)!==0||p1(i,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,hb(g1.bind(null,i,s,e),[e]),i.flags|=2048,Vo(9,{destroy:void 0},m1.bind(null,i,s,n,t),null),n},useId:function(){var e=Zn(),t=Le.identifierPrefix;if(ie){var n=ba,i=ya;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=oh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=HA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:I0,useFormState:cb,useActionState:cb,useOptimistic:function(e){var t=Zn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=P0.bind(null,$t,!0,n),n.dispatch=t,[e,t]},useMemoCache:N0,useCacheRefresh:function(){return Zn().memoizedState=qA.bind(null,$t)},useEffectEvent:function(e){var t=Zn(),n={impl:e};return t.memoizedState=n,function(){if((xe&2)!==0)throw Error(ot(440));return n.impl.apply(void 0,arguments)}}},G1={readContext:Tn,use:Lh,useCallback:N1,useContext:Tn,useEffect:L0,useImperativeHandle:R1,useInsertionEffect:T1,useLayoutEffect:A1,useMemo:D1,useReducer:Id,useRef:w1,useState:function(){return Id(Qa)},useDebugValue:U0,useDeferredValue:function(e,t){var n=en();return L1(n,Re.memoizedState,e,t)},useTransition:function(){var e=Id(Qa)[0],t=en().memoizedState;return[typeof e=="boolean"?e:Yc(e),t]},useSyncExternalStore:f1,useId:P1,useHostTransitionStatus:I0,useFormState:ub,useActionState:ub,useOptimistic:function(e,t){var n=en();return y1(n,Re,e,t)},useMemoCache:N0,useCacheRefresh:k1,useEffectEvent:E1},KA={readContext:Tn,use:Lh,useCallback:N1,useContext:Tn,useEffect:L0,useImperativeHandle:R1,useInsertionEffect:T1,useLayoutEffect:A1,useMemo:D1,useReducer:Lm,useRef:w1,useState:function(){return Lm(Qa)},useDebugValue:U0,useDeferredValue:function(e,t){var n=en();return Re===null?O0(n,e,t):L1(n,Re.memoizedState,e,t)},useTransition:function(){var e=Lm(Qa)[0],t=en().memoizedState;return[typeof e=="boolean"?e:Yc(e),t]},useSyncExternalStore:f1,useId:P1,useHostTransitionStatus:I0,useFormState:db,useActionState:db,useOptimistic:function(e,t){var n=en();return Re!==null?y1(n,Re,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:N0,useCacheRefresh:k1,useEffectEvent:E1};function Um(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Mg={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=_i(),a=Bs(i);a.payload=t,n!=null&&(a.callback=n),t=Fs(e,a,i),t!==null&&(si(t,e,i),pc(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=_i(),a=Bs(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Fs(e,a,i),t!==null&&(si(t,e,i),pc(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_i(),i=Bs(n);i.tag=2,t!=null&&(i.callback=t),t=Fs(e,i,n),t!==null&&(si(t,e,n),pc(t,e,n))}};function fb(e,t,n,i,a,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,r):t.prototype&&t.prototype.isPureReactComponent?!Tc(n,i)||!Tc(a,s):!0}function pb(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Mg.enqueueReplaceState(t,t.state,null)}function Fr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function V1(e){Qd(e)}function W1(e){console.error(e)}function X1(e){Qd(e)}function ch(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function mb(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function wg(e,t,n){return n=Bs(n),n.tag=3,n.payload={element:null},n.callback=function(){ch(e,t)},n}function Y1(e){return e=Bs(e),e.tag=3,e}function q1(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;e.payload=function(){return a(s)},e.callback=function(){mb(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){mb(t,n,i),typeof a!="function"&&(Vs===null?Vs=new Set([this]):Vs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function JA(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ir(t,n,a,!0),n=Nn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return kn===null?vh():n.alternate===null&&$e===0&&($e=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===ih?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Fm(e,i,a)),!1;case 22:return n.flags|=65536,i===ih?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Fm(e,i,a)),!1}throw Error(ot(435,n.tag))}return Fm(e,i,a),vh(),!1}if(ie)return t=Nn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==hg&&(e=Error(ot(422),{cause:i}),Cc(ki(e,n)))):(i!==hg&&(t=Error(ot(423),{cause:i}),Cc(ki(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=ki(i,n),a=wg(e.stateNode,i,a),Dm(e,a),$e!==4&&($e=2)),!1;var s=Error(ot(520),{cause:i});if(s=ki(s,n),_c===null?_c=[s]:_c.push(s),$e!==4&&($e=2),t===null)return!0;i=ki(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=wg(n.stateNode,i,e),Dm(n,e),!1;case 1:if(t=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Vs===null||!Vs.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Y1(a),q1(a,e,n,i),Dm(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var k0=Error(ot(461)),on=!1;function dn(e,t,n,i){t.child=e===null?o1(t,null,n,i):zr(t,e.child,n,i)}function gb(e,t,n,i,a){n=n.render;var s=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Pr(t),i=T0(e,t,n,r,s,a),o=A0(),e!==null&&!on?(C0(e,t,a),$a(e,t,a)):(ie&&o&&Rh(t),t.flags|=1,dn(e,t,i,a),t.child)}function vb(e,t,n,i,a){if(e===null){var s=n.type;return typeof s=="function"&&!v0(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,Z1(e,t,s,i,a)):(e=Ld(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!B0(e,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Tc,n(r,i)&&e.ref===t.ref)return $a(e,t,a)}return t.flags|=1,e=qa(s,i),e.ref=t.ref,e.return=t,t.child=e}function Z1(e,t,n,i,a){if(e!==null){var s=e.memoizedProps;if(Tc(s,i)&&e.ref===t.ref)if(on=!1,t.pendingProps=i=s,B0(e,a))(e.flags&131072)!==0&&(on=!0);else return t.lanes=e.lanes,$a(e,t,a)}return Eg(e,t,n,i,a)}function K1(e,t,n,i){var a=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,t.child=null;return xb(e,t,s,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Od(t,s!==null?s.cachePool:null),s!==null?rb(t,s):xg(),u1(t);else return i=t.lanes=536870912,xb(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Od(t,s.cachePool),rb(t,s),Gs(),t.memoizedState=null):(e!==null&&Od(t,null),xg(),Gs());return dn(e,t,a,n),t.child}function xc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xb(e,t,n,i,a){var s=b0();return s=s===null?null:{parent:rn._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Od(t,null),xg(),u1(t),e!==null&&Ir(e,t,i,!0),t.childLanes=a,null}function kd(e,t){return t=Ih({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function yb(e,t,n){return zr(t,e.child,null,n),e=kd(t,t.pendingProps),e.flags|=2,mi(t),t.memoizedState=null,e}function jA(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ie){if(i.mode==="hidden")return e=kd(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},xc(null,e);if(yg(t),(e=ke)?(e=KS(e,zi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:qs!==null?{id:ya,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},n=t1(e),n.return=t,t.child=n,bn=t,ke=null)):e=null,e===null)throw Zs(t);return t.lanes=536870912,null}return kd(t,i)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(yg(t),a)if(t.flags&256)t.flags&=-257,t=yb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(ot(558));else if(on||Ir(e,t,n,!1),a=(n&e.childLanes)!==0,on||a){if(Ks.current===null){if(i=Le,i!==null&&(r=E_(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,Xr(e,r),si(i,e,r),k0;vh()}t=yb(e,t,n)}else e=s.treeContext,ke=Bi(r.nextSibling),bn=t,ie=!0,zs=null,zi=!1,e!==null&&n1(t,e),t=kd(t,i),t.flags|=134221824;return t}return e=qa(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function mo(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ot(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Eg(e,t,n,i,a){return Pr(t),n=T0(e,t,n,i,void 0,a),i=A0(),e!==null&&!on?(C0(e,t,a),$a(e,t,a)):(ie&&i&&Rh(t),t.flags|=1,dn(e,t,n,a),t.child)}function bb(e,t,n,i,a,s){return Pr(t),t.updateQueue=null,n=h1(t,i,n,a),d1(e),i=A0(),e!==null&&!on?(C0(e,t,s),$a(e,t,s)):(ie&&i&&Rh(t),t.flags|=1,dn(e,t,n,s),t.child)}function _b(e,t,n,i,a){if(Pr(t),t.stateNode===null){var s=To,r=n.contextType;typeof r=="object"&&r!==null&&(s=Tn(r)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Mg,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},S0(t),r=n.contextType,s.context=typeof r=="object"&&r!==null?Tn(r):To,s.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Um(t,n,r,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Mg.enqueueReplaceState(s,s.state,null),gc(t,i,s,a),mc(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=Fr(n,o);s.props=l;var c=s.context,h=n.contextType;r=To,typeof h=="object"&&h!==null&&(r=Tn(h));var f=n.getDerivedStateFromProps;h=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&pb(t,s,i,r),Rs=!1;var u=t.memoizedState;s.state=u,gc(t,i,s,a),mc(),c=t.memoizedState,o||u!==c||Rs?(typeof f=="function"&&(Um(t,n,f,i),c=t.memoizedState),(l=Rs||fb(t,n,l,i,u,c,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,gg(e,t),r=t.memoizedProps,h=Fr(n,r),s.props=h,f=t.pendingProps,u=s.context,c=n.contextType,l=To,typeof c=="object"&&c!==null&&(l=Tn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==f||u!==l)&&pb(t,s,i,l),Rs=!1,u=t.memoizedState,s.state=u,gc(t,i,s,a),mc();var p=t.memoizedState;r!==f||u!==p||Rs||e!==null&&e.dependencies!==null&&nh(e.dependencies)?(typeof o=="function"&&(Um(t,n,o,i),p=t.memoizedState),(h=Rs||fb(t,n,h,i,u,p,l)||e!==null&&e.dependencies!==null&&nh(e.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,p,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),s.props=i,s.state=p,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,mo(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=zr(t,e.child,null,a),t.child=zr(t,null,n,a)):dn(e,t,n,a),t.memoizedState=s.state,e=t.child):e=$a(e,t,a),e}function Sb(e,t,n,i){return Or(),t.flags|=256,dn(e,t,n,i),t.child}var Tg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ag(e){return{baseLanes:e,cachePool:a1()}}function Cg(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=vi),e}function J1(e,t,n){var i=t.pendingProps,a=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(Cn.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ie){if(a?Hs(t):Gs(),(e=ke)?(e=KS(e,zi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:qs!==null?{id:ya,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},n=t1(e),n.return=t,t.child=n,bn=t,ke=null)):e=null,e===null)throw Zs(t);return j0(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,a?(Gs(),a=t.mode,s=Ih({mode:"hidden",children:s},a),i=Nr(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=Ag(n),i.childLanes=Cg(e,r,n),t.memoizedState=Tg,xc(null,i)):(Hs(t),z0(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return QA(e,t,s,r,i,l,o,n)}return a?(Gs(),a=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=qa(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=qa(l,a):(a=Nr(a,s,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,xc(null,i),i=t.child,a=e.child.memoizedState,a===null?a=Ag(n):(s=a.cachePool,s!==null?(o=rn._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=a1(),a={baseLanes:a.baseLanes|n,cachePool:s}),i.memoizedState=a,i.childLanes=Cg(e,r,n),t.memoizedState=Tg,xc(e.child,i)):(Hs(t),n=e.child,e=n.sibling,n=qa(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function z0(e,t){return t=Ih({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ih(e,t){return e=ai(22,e,null,t),e.lanes=0,e}function xd(e,t,n){return zr(t,e.child,null,n),e=z0(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function QA(e,t,n,i,a,s,r,o){if(n)return t.flags&256?(Hs(t),t.flags&=-257,xd(e,t,o)):t.memoizedState!==null?(Gs(),t.child=e.child,t.flags|=128,null):(Gs(),s=a.fallback,r=t.mode,a=Ih({mode:"visible",children:a.children},r),s=Nr(s,r,o,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,zr(t,e.child,null,o),a=t.child,a.memoizedState=Ag(o),a.childLanes=Cg(e,i,o),t.memoizedState=Tg,xc(null,a));if(Hs(t),j0(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(ot(419)),a.stack="",a.digest=i,Cc({value:a,source:null,stack:null})),xd(e,t,o)}if(on||Ir(e,t,o,!1),i=(o&e.childLanes)!==0,on||i){if(Ks.current!==null)return xd(e,t,o);if(i=Le,i!==null&&(a=E_(i,o),a!==0&&a!==r.retryLane))throw r.retryLane=a,Xr(e,a),si(i,e,a),k0;return $g(s)||vh(),xd(e,t,o)}return $g(s)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,ke=Bi(s.nextSibling),bn=t,ie=!0,zs=null,zi=!1,e!==null&&n1(t,e),t=z0(t,a.children),t.flags|=134221824,t)}function Mb(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Ud(e.return,t,n)}function wb(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&sh(n)===null&&(t=e),e=e.sibling}return t}function yd(e,t,n,i,a,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Om(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Rg(e,t,n){var i=t.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=Cn.current;if(t.flags&128)return Nc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Nc(t,r),a==="backwards"&&e!==null?(Om(e),dn(e,t,i,n),Om(e)):dn(e,t,i,n),i=ie?Ac:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mb(e,n,t);else if(e.tag===19)Mb(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=wb(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Om(t)),yd(t,!0,a,null,s,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&sh(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}yd(t,!0,n,null,s,i);break;case"together":yd(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=wb(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),yd(t,!1,a,n,s,i)}return t.child}function Eb(e,t,n){var i=t.pendingProps;return Us(t,t.type,i.value),dn(e,t,i.children,n),t.child}function $a(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),js|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ir(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(ot(153));if(t.child!==null){for(e=t.child,n=qa(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=qa(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function B0(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&nh(e)))}function $A(e,t,n){switch(t.tag){case 3:Zd(t,t.stateNode.containerInfo),Us(t,rn,e.memoizedState.cache),Or();break;case 27:case 5:ng(t);break;case 4:Zd(t,t.stateNode.containerInfo);break;case 10:Us(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yg(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Hs(t),t.flags|=128,null;i=Ir(e,t,n,!1);var a=t.child.childLanes;return i||(n&a)!==0?J1(e,t,n):(Hs(t),e=$a(e,t,n),e!==null?e.sibling:null)}Hs(t);break;case 19:if(t.flags&128)return Rg(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(Ir(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return Rg(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Nc(t,Cn.current),i)break;return null;case 22:return t.lanes=0,K1(e,t,n,t.pendingProps);case 24:Us(t,rn,e.memoizedState.cache)}return $a(e,t,n)}function j1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)on=!0;else{if(!B0(e,n)&&(t.flags&128)===0)return on=!1,$A(e,t,n);on=(e.flags&131072)!==0}else on=!1,ie&&(t.flags&1048576)!==0&&e1(t,Ac,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Er(t.elementType),t.type=e,typeof e=="function")v0(e)?(i=Fr(e,i),t.tag=1,t=_b(null,t,e,i,n)):(t.tag=0,t=Eg(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===a0){t.tag=11,t=gb(null,t,e,i,n);break t}else if(a===s0){t.tag=14,t=vb(null,t,e,i,n);break t}else if(a===va){t.tag=10,t.type=e,t=Eb(null,t,n);break t}}throw t=tg(e)||e,Error(ot(306,t,""))}}return t;case 0:return Eg(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Fr(i,t.pendingProps),_b(e,t,i,a,n);case 3:t:{if(Zd(t,t.stateNode.containerInfo),e===null)throw Error(ot(387));i=t.pendingProps;var s=t.memoizedState;a=s.element,gg(e,t),gc(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Us(t,rn,i),i!==s.cache&&pg(t,[rn],n,!0),mc(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Sb(e,t,i,n);break t}else if(i!==a){a=ki(Error(ot(424)),t),Cc(a),t=Sb(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ke=Bi(e.firstChild),bn=t,ie=!0,zs=null,zi=!0,n=o1(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Or(),i===a){t=$a(e,t,n);break t}dn(e,t,i,n)}t=t.child}return t;case 26:return mo(e,t),e===null?(n=Qb(t.type,null,t.pendingProps,null))?t.memoizedState=n:ie||(t.stateNode=FS(t.type,t.pendingProps,ks.current,t)):t.memoizedState=Qb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ng(t),e===null&&ie&&(i=t.stateNode=JS(t.type,t.pendingProps,ks.current),bn=t,zi=!0,a=ke,$s(t.type)?(t0=a,ke=Bi(i.firstChild)):ke=a),dn(e,t,t.pendingProps.children,n),mo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ie&&((a=i=ke)&&(i=XC(i,t.type,t.pendingProps,zi),i!==null?(t.stateNode=i,bn=t,ke=Bi(i.firstChild),zi=!1,a=!0):a=!1),a||Zs(t)),ng(t),a=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,i=s.children,Jg(a,s)?i=null:r!==null&&Jg(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=T0(e,t,GA,null,null,n),Jo._currentValue=a),mo(e,t),dn(e,t,i,n),t.child;case 6:return e===null&&ie&&((e=n=ke)&&(n=YC(n,t.pendingProps,zi),n!==null?(t.stateNode=n,bn=t,ke=null,e=!0):e=!1),e||Zs(t)),null;case 13:return J1(e,t,n);case 4:return Zd(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=zr(t,null,i,n):dn(e,t,i,n),t.child;case 11:return gb(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,mo(e,t),dn(e,t,i,n),t.child;case 8:return dn(e,t,t.pendingProps.children,n),t.child;case 12:return dn(e,t,t.pendingProps.children,n),t.child;case 10:return Eb(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Pr(t),a=Tn(a),i=i(a),t.flags|=1,dn(e,t,i,n),t.child;case 14:return vb(e,t,t.type,t.pendingProps,n);case 15:return Z1(e,t,t.type,t.pendingProps,n);case 19:return Rg(e,t,n);case 31:return jA(e,t,n);case 22:return K1(e,t,n,t.pendingProps);case 24:return Pr(t),i=Tn(rn),e===null?(a=b0(),a===null&&(a=Le,s=y0(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:i,cache:a},S0(t),Us(t,rn,a)):((e.lanes&n)!==0&&(gg(e,t),gc(t,null,null,n),mc()),a=e.memoizedState,s=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Us(t,rn,i)):(i=s.cache,Us(t,rn,i),i!==a.cache&&pg(t,[rn],n,!0))),dn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ie&&Rh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:mo(e,t),dn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(ot(156,t.tag))}function Wa(e){e.flags|=4}function Im(e,t,n,i,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?e_(t,i):e_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(TS())e.flags|=8192;else throw Lr=ih,_0}else e.flags&=-16777217}function Tb(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!tM(t))if(TS())e.flags|=8192;else throw Lr=ih,_0}function bd(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?S_():536870912,e.lanes|=t,Wo|=t)}function ec(e,t){if(!ie)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function tC(e,t,n){var i=t.pendingProps;switch(x0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Za(rn),Fo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fo(t)?Wa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Nm())),Pe(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(Wa(t),s!==null?(Pe(t),Tb(t,s)):(Pe(t),Im(t,a,null,i,n))):s?s!==e.memoizedState?(Wa(t),Pe(t),Tb(t,s)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Wa(t),Pe(t),Im(t,a,e,i,n)),null;case 27:if(Kd(t),n=ks.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Wa(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Pe(t),t.subtreeFlags&=-33554433,null}e=_a.current,fo(t)?$y(t,e):(e=JS(a,i,n),t.stateNode=e,Wa(t))}return Pe(t),t.subtreeFlags&=-33554433,null;case 5:if(Kd(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Wa(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Pe(t),t.subtreeFlags&=-33554433,null}if(s=_a.current,fo(t))$y(t,s);else{var r=Oc(ks.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[En]=t,s[oi]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;t:switch(Rn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Wa(t)}}return Pe(t),t.subtreeFlags&=-33554433,Im(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Wa(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(ot(166));if(e=ks.current,fo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=bn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[En]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||zS(e.nodeValue,n)),e||Zs(t,!0)}else e=Oc(e).createTextNode(i),e[En]=t,t.stateNode=e}return Pe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=fo(t),n!==null){if(e===null){if(!i)throw Error(ot(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(557));e[En]=t}else Or(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else n=Nm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(mi(t),t):(mi(t),null);if((t.flags&128)!==0)throw Error(ot(558))}return Pe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(ot(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ot(317));a[En]=t}else Or(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),a=!1}else a=Nm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(mi(t),t):(mi(t),null)}return mi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),bd(t,t.updateQueue),Pe(t),null);case 4:return Fo(),e===null&&Z0(t.stateNode.containerInfo),t.flags|=67108864,Pe(t),null;case 10:return Za(t.type),Pe(t),null;case 19:if(w0(t),i=t.memoizedState,i===null)return Pe(t),null;if(a=(t.flags&128)!==0,s=i.rendering,s===null)if(a)ec(i,!1);else{if($e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=sh(e),s!==null){for(t.flags|=128,ec(i,!1),e=s.updateQueue,t.updateQueue=e,bd(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)$_(n,e),n=n.sibling;return Nc(t,Cn.current&1|2),ie&&Xa(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&xi()>mh&&(t.flags|=128,a=!0,ec(i,!1),t.lanes=4194304)}else{if(!a)if(e=sh(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,bd(t,e),ec(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!ie)return Pe(t),null}else 2*xi()-i.renderingStartTime>mh&&n!==536870912&&(t.flags|=128,a=!0,ec(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=xi(),e.sibling=null,s=Cn.current,s=a?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ie?Nc(t,s):(n=s,ze(Nn,t),ze(Cn,n),kn===null&&(kn=t)),ie&&Xa(t,i.treeForkCount),e}return Pe(t),null;case 22:case 23:return mi(t),M0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),n=t.updateQueue,n!==null&&bd(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&An(Dr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Za(rn),Pe(t),null;case 25:return null;case 30:return t.flags|=33554432,Pe(t),null}throw Error(ot(156,t.tag))}function eC(e,t){switch(x0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Za(rn),Fo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Kd(t),null;case 31:if(t.memoizedState!==null){if(mi(t),t.alternate===null)throw Error(ot(340));Or()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(mi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(ot(340));Or()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return w0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fo(),null;case 10:return Za(t.type),null;case 22:case 23:return mi(t),M0(),e!==null&&An(Dr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Za(rn),null;case 25:return null;default:return null}}function Q1(e,t){switch(x0(t),t.tag){case 3:Za(rn),Fo();break;case 26:case 27:case 5:Kd(t);break;case 4:Fo();break;case 31:t.memoizedState!==null&&mi(t);break;case 13:mi(t);break;case 19:w0(t);break;case 10:Za(t.type);break;case 22:case 23:mi(t),M0(),e!==null&&An(Dr);break;case 24:Za(rn)}}function qc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){Ee(t,t.return,o)}}function Js(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=t;var l=n,c=o;try{c()}catch(h){Ee(a,l,h)}}}i=i.next}while(i!==s)}}catch(h){Ee(t,t.return,h)}}function $1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{c1(t,n)}catch(i){Ee(e,e.return,i)}}}function tS(e,t,n){n.props=Fr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ee(e,t,i)}}function ma(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,s=Ja(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=WS(s)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new Mi(e);ri(e.child,!1,VC,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Ee(e,t,o)}}function wn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){Ee(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ee(e,t,a)}else n.current=null}function uh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)ZS(e.stateNode,t[n])}function Ab(e){for(var t=e.return;t!==null&&(H0(t)&&ZS(e.stateNode,t.stateNode),!F0(t));)t=t.return}function yc(e){for(var t=e.return;t!==null&&(H0(t)&&WC(e.stateNode,t.stateNode),!F0(t));)t=t.return}function F0(e){return e.tag===5||e.tag===3||e.tag===27}function H0(e){return e&&e.tag===7&&e.stateNode!==null}function Ng(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){Ee(e,e.return,a)}}function Pm(e,t,n){try{var i=e.stateNode;EC(i,e.type,n,t),i[oi]=t}catch(a){Ee(e,e.return,a)}}function eS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&$s(e.type)||e.tag===4}function km(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||eS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&$s(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dg(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=xa)),uh(e,i),me=!0;else if(a!==4&&(a===27&&(uh(e,i),i=null,$s(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Dg(e,t,n,i),e=e.sibling;e!==null;)Dg(e,t,n,i),e=e.sibling}function dh(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),uh(e,i),me=!0;else if(a!==4&&(a===27&&(uh(e,i),i=null,$s(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(dh(e,t,n,i),e=e.sibling;e!==null;)dh(e,t,n,i),e=e.sibling}function nS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Rn(t,i,n),t[En]=e,t[oi]=n}catch(s){Ee(e,e.return,s)}}var hh=!1,gi=null;function Cb(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(hh=!0)}var ga=null;function Rb(){var e=ga;return ga=null,e}var ii=0;function nl(e,t,n,i,a){return ii=0,iS(e.child,t,n,i,a)}function iS(e,t,n,i,a){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=jg(r);i.push(o),o.view&&(s=!0)}else s||jg(r).view&&(s=!0);hh=!0,HS(r,ii===0?t:t+"_"+ii,n),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||iS(e.child,t,n,i,a)&&(s=!0));e=e.sibling}return s}function Ma(e,t){for(;e!==null;)e.tag===5?GS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ma(e.child,t)),e=e.sibling}function zd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zd(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(ot(544));var n=t.name;t=ns(t.default,t.share),t!=="none"&&(nl(e,n,t,null,!1)||Ma(e.child,!1))}e=e.sibling}}function Lg(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=Ja(i,n),s=ns(i.default,n.paired?i.share:i.enter);s!=="none"?nl(e,a,s,null,!1)?(zd(e),n.paired||t||Xo(e,i.onEnter)):Ma(e.child,!1):zd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lg(e,t),e=e.sibling;else zd(e)}function Ug(e){if(gi!==null&&gi.size!==0){var t=gi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var s=ns(n.default,n.share);if(s!=="none"&&(nl(e,i,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,Xo(e,n.onShare)):Ma(e.child,!1)),t.delete(i),t.size===0)break}}}Ug(e)}e=e.sibling}}}function Og(e){if(e.tag===30){var t=e.memoizedProps,n=Ja(t,e.stateNode),i=gi!==null?gi.get(n):void 0,a=ns(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(nl(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,gi.delete(n),Xo(e,t.onShare)):Xo(e,t.onExit):Ma(e.child,!1)),gi!==null&&Ug(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Og(e),e=e.sibling;else gi!==null&&Ug(e)}function aS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ja(t,e.stateNode);t=ns(t.default,t.update),e.flags&=-5,t!=="none"&&nl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&aS(e);e=e.sibling}}function Ig(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ma(e.child,!1))}Ig(e)}e=e.sibling}}function Bd(e){if(e.tag===30)e.stateNode.paired=null,Ma(e.child,!1),Ig(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bd(e),e=e.sibling;else Ig(e)}function sS(e){for(e=e.child;e!==null;)e.tag===30?Ma(e.child,!1):(e.subtreeFlags&33554432)!==0&&sS(e),e=e.sibling}function G0(e,t,n,i,a,s,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&ii<s.length){var c=s[ii],h=jg(l);(c.view||h.view)&&(o=!0);var f;if(f=(e.flags&4)===0)if(h.clip)f=!0;else{f=c.rect;var u=h.rect;f=f.y!==u.y||f.x!==u.x||f.height!==u.height||f.width!==u.width}f&&(e.flags|=4),h.abs?h=!c.abs:(c=c.rect,h=h.rect,h=c.height!==h.height||c.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&HS(l,ii===0?n:n+"_"+ii,a),o&&(e.flags&4)!==0||(ga===null&&(ga=[]),ga.push(l,ii===0?i:i+"_"+ii,t.memoizedProps)),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:G0(e,t.child,n,i,a,s,r)&&(o=!0));t=t.sibling}return o}function rS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=Ja(n,i),s=ns(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(DC)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ii=0,a=G0(i,o,a,a,s,r,!1),(e.flags&4)!==0&&a&&(t||Xo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&rS(e,t);e=e.sibling}}var vn=!1,_e=!1,ha=!1,zm=!1,Nb=typeof WeakSet=="function"?WeakSet:Set,xn=null,fa=!1,cc=!1,fh=!1,Pg=!1;function nC(e,t,n){if(e=e.containerInfo,Zg=jo,e=X_(e),p0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var s=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,h=0,f=0,u=e,p=null;e:for(;;){for(var v;u!==i||s!==0&&u.nodeType!==3||(l=o+s),u!==r||a!==0&&u.nodeType!==3||(c=o+a),u.nodeType===3&&(o+=u.nodeValue.length),(v=u.firstChild)!==null;)p=u,u=v;for(;;){if(u===e)break e;if(p===i&&++h===s&&(l=o),p===r&&++f===a&&(c=o),(v=u.nextSibling)!==null)break;u=p,p=u.parentNode}u=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Kg={focusedElem:e,selectionRange:i},jo=!1,n=(n&335544064)===n,xn=t,t=n?9270:1024;xn!==null;){if(e=xn,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&Og(i[s]);if(e.alternate===null&&(e.flags&2)!==0)n&&Cb(e),_d(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Og(i),_d(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Cb(e),_d(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,xn=i):(n&&aS(e),_d(n))}}gi=null}function _d(e){for(;xn!==null;){var t=xn,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var r=Fr(t.type,a);n=s.getSnapshotBeforeUpdate(r,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){Ee(t,t.return,o)}}break;case 3:if((a&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Qg(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Qg(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ja(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=ns(a.default,a.update),a!=="none"&&nl(i,n,a,i.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(ot(163))}if(i=t.sibling,i!==null){i.return=t.return,xn=i;break}xn=t.return}}function oS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:pa(e,n),i&4&&qc(5,n);break;case 1:if(pa(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Ee(n,n.return,r)}else{var a=Fr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ee(n,n.return,r)}}i&64&&$1(n),i&512&&ma(n,n.return);break;case 3:if(pa(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{c1(e,t)}catch(r){Ee(n,n.return,r)}}break;case 27:t===null&&i&4&&nS(n);case 26:case 5:pa(e,n),t===null&&i&4&&Ng(n),i&512&&ma(n,n.return);break;case 12:pa(e,n);break;case 31:pa(e,n),i&4&&dS(e,n);break;case 13:pa(e,n),i&4&&hS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=pC.bind(null,n),qC(e,n))));break;case 22:if(i=n.memoizedState!==null||vn,!i){var s=t!==null&&t.memoizedState!==null||_e;t=vn,a=_e,vn=i,(_e=s)&&!a?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Zi(e,n,i)):pa(e,n),vn=t,_e=a}break;case 30:pa(e,n),i&512&&ma(n,n.return);break;case 7:i&512&&ma(n,n.return);default:pa(e,n)}}function kg(e,t){for(e=e.child;e!==null;)lS(e,t),e=e.sibling}function lS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Ee(e,e.return,l)}zg(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,me=!0}catch(l){Ee(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Yb(o,!0):Yb(e.stateNode,!1)}catch(l){Ee(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&kg(e,t);break;default:kg(e,t)}}function zg(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:lS(n,i);break t;case 22:n.memoizedState===null&&zg(n,i);break t;default:zg(n,i)}}e=e.sibling}}function cS(e){var t=e.alternate;t!==null&&(e.alternate=null,cS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ve=null,ei=!1;function qi(e,t,n){for(n=n.child;n!==null;)uS(e,t,n),n=n.sibling}function uS(e,t,n){if(yi&&typeof yi.onCommitFiberUnmount=="function")try{yi.onCommitFiberUnmount(Fc,n)}catch{}switch(n.tag){case 26:_e||wn(n,t),qi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!_e&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:_e||wn(n,t),yc(n);var i=Ve,a=ei;$s(n.type)&&(Ve=n.stateNode,ei=!1),qi(e,t,n),jS(n.stateNode,n.type,n.memoizedProps),Ve=i,ei=a;break;case 5:_e||wn(n,t),yc(n);case 6:if(n.tag===6&&yc(n),i=Ve,a=ei,Ve=null,qi(e,t,n),Ve=i,ei=a,Ve!==null)if(ei)try{(Ve.nodeType===9?Ve.body:Ve.nodeName==="HTML"?Ve.ownerDocument.body:Ve).removeChild(n.stateNode),me=!0}catch(s){Ee(n,t,s)}else try{Ve.removeChild(n.stateNode),me=!0}catch(s){Ee(n,t,s)}break;case 18:Ve!==null&&(ei?(e=Ve,Xb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Qo(e)):Xb(Ve,n.stateNode));break;case 4:i=Ve,a=ei,Ve=n.stateNode.containerInfo,ei=!0,qi(e,t,n),Ve=i,ei=a;break;case 0:case 11:case 14:case 15:Js(2,n,t),_e||Js(4,n,t),qi(e,t,n);break;case 1:_e||(wn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&tS(n,t,i)),qi(e,t,n);break;case 21:qi(e,t,n);break;case 22:_e=(i=_e)||n.memoizedState!==null,qi(e,t,n),_e=i;break;case 30:wn(n,t),qi(e,t,n);break;case 7:_e||wn(n,t),qi(e,t,n);break;default:qi(e,t,n)}}function dS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Qo(e)}catch(n){Ee(t,t.return,n)}}}function hS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Qo(e)}catch(n){Ee(t,t.return,n)}}function iC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Nb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Nb),t;default:throw Error(ot(435,e.tag))}}function Sd(e,t){var n=iC(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=mC.bind(null,e,i);i.then(a,a)}})}function Yn(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var s=i[a],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if($s(l.type)){Ve=l.stateNode,ei=!1;break t}break;case 5:Ve=l.stateNode,ei=!1;break t;case 3:case 4:Ve=l.stateNode.containerInfo,ei=!0;break t}l=l.return}if(Ve===null)throw Error(ot(160));uS(r,o,s),Ve=null,ei=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)fS(t,e,n),t=t.sibling}var Ki=null;function fS(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var r=i[s];r.ref.impl=r.nextImpl}Yn(t,e,n),qn(e),a&4&&(Js(3,e,e.return),qc(3,e),Js(5,e,e.return));break;case 1:Yn(t,e,n),qn(e),a&512&&(_e||i===null||wn(i,i.return)),a&64&&vn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=Ki,Yn(t,e,n),qn(e),a&512&&(_e||i===null||wn(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(vn)e.stateNode=FS(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Vc]||i[En]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),Rn(i,t,n),i[En]=e,yn(i),t=i;break t;case"link":if(s=t_("link","href",a).get(t+(n.href||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break e}}i=a.createElement(t),Rn(i,t,n),a.head.appendChild(i);break;case"meta":if(s=t_("meta","content",a).get(t+(n.content||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break e}}i=a.createElement(t),Rn(i,t,n),a.head.appendChild(i);break;default:throw Error(ot(468,t))}i[En]=e,yn(i),t=i}e.stateNode=t}else vn||e0(s,e.type,e.stateNode);else e.stateNode=$b(s,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||_e||t.parentNode.removeChild(t)):a.count--,n===null?vn||e0(s,e.type,e.stateNode):$b(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Pm(e,e.memoizedProps,i.memoizedProps);break;case 27:Yn(t,e,n),qn(e),a&512&&(_e||i===null||wn(i,i.return)),i!==null&&a&4&&Pm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=ha,ha=!1,Yn(t,e,n),ha=s,qn(e),a&512&&(_e||i===null||wn(i,i.return)),e.flags&32){t=e.stateNode;try{Go(t,""),me=!0}catch(h){Ee(e,e.return,h)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Pm(e,t,i!==null?i.memoizedProps:t)),a&1024&&(zm=!0);break;case 6:if(Yn(t,e,n),qn(e),a&4){if(e.stateNode===null)throw Error(ot(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,me=!0}catch(h){Ee(e,e.return,h)}}break;case 3:if(me=!1,Vd=null,s=Ki,Ki=Ic(t.containerInfo),Yn(t,e,n),Ki=s,qn(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{Qo(t.containerInfo)}catch(h){Ee(e,e.return,h)}zm&&(zm=!1,pS(e)),me=!1;break;case 4:a=ha,ha=vn,i=Py(),s=Ki,Ki=Ic(e.stateNode.containerInfo),Yn(t,e,n),qn(e),Ki=s,me&&cc&&(fh=!0),me=i,ha=a;break;case 12:Yn(t,e,n),qn(e);break;case 31:Yn(t,e,n),qn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Sd(e,t)));break;case 13:Yn(t,e,n),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Ph=xi()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Sd(e,t)));break;case 22:s=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=vn,l=_e,c=ha;vn=o||s,ha=c||s,_e=l||r,Yn(t,e,n),_e=l,ha=c,vn=o,qn(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||r||vn||_e||(t=r||_e,n=vn,i=_e,vn=s||vn,_e=t,As(e,2),vn=n,_e=i),!s&&ha||kg(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Sd(e,n))));break;case 19:Yn(t,e,n),qn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Sd(e,t)));break;case 30:a&512&&(_e||i===null||wn(i,i.return)),a=Py(),s=cc,r=(n&335544064)===n,o=e.memoizedProps,cc=r&&ns(o.default,o.update)!=="none",Yn(t,e,n),qn(e),r&&i!==null&&me&&(e.flags|=4),cc=s,me=a;break;case 21:break;case 7:a&512&&(_e||i===null||wn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Yn(t,e,n),qn(e)}}function qn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(eS(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(H0(a)){var s=a.stateNode;i===null?i=[s]:i.push(s)}if(F0(a))break;a=a.return}var r=i;if(n==null)throw Error(ot(160));switch(n.tag){case 27:var o=n.stateNode,l=km(e);dh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Go(c,""),n.flags&=-33);var h=km(e);dh(e,h,c,r);break;case 3:case 4:var f=n.stateNode.containerInfo,u=km(e);Dg(e,u,f,r);break;default:throw Error(ot(161))}}catch(p){Ee(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function pS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;pS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,jo=!0,t.reset(),jo=!1),e=e.sibling}}function po(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)mS(t,e),t=t.sibling;else rS(t,!1)}function mS(e,t){var n=e.alternate;if(n===null)Lg(e,!1);else switch(e.tag){case 3:if(Pg=fa=!1,Rb(),po(t,e),!fa&&!fh){if(e=ga,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];GS(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Pg=!0}ga=null;break;case 5:po(t,e);break;case 4:i=fa,fa=!1,po(t,e),fa&&(fh=!0),fa=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Lg(e,!1):po(t,e));break;case 30:i=fa,a=Rb(),fa=!1,po(t,e),fa&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;t=Ja(s,r),r=Ja(n.memoizedProps,r);var o=ns(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,ii=0,t=G0(e,n,t,r,o,s,!0),ii!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Xo(e,e.memoizedProps.onUpdate),ga=a):a!==null&&(a.push.apply(a,ga),ga=a),fa=(e.flags&32)!==0?!0:i;break;default:po(t,e)}}function pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)oS(e,t.alternate,t),t=t.sibling}function As(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Js(4,n,n.return),As(n,i);break;case 1:wn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&tS(n,n.return,a),As(n,i);break;case 27:(i&2)!==0&&jS(n.stateNode,n.type,n.memoizedProps);case 5:wn(n,n.return),n.tag!==5&&n.tag!==27||yc(n),As(n,i);break;case 6:yc(n);break;case 26:wn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||_e||a.parentNode.removeChild(a),As(n,i);break;case 22:n.memoizedState===null&&As(n,i);break;case 30:wn(n,n.return),As(n,i);break;case 7:wn(n,n.return);default:As(n,i)}e=e.sibling}}function Zi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,s=t,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Zi(a,s,n),qc(4,s);break;case 1:if(Zi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){Ee(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)l1(c[a],l)}catch(h){Ee(i,i.return,h)}}o&&r&64&&$1(s),ma(s,s.return);break;case 27:(n&2)!==0&&nS(s);case 5:s.tag!==5&&s.tag!==27||Ab(s),Zi(a,s,n),o&&i===null&&r&4&&Ng(s),ma(s,s.return);break;case 6:Ab(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||vn||e0(Ic(l.ownerDocument),s.type,l),Zi(a,s,n),o&&i===null&&r&4&&Ng(s),ma(s,s.return);break;case 12:Zi(a,s,n);break;case 31:Zi(a,s,n),o&&r&4&&dS(a,s);break;case 13:Zi(a,s,n),o&&r&4&&hS(a,s);break;case 22:s.memoizedState===null&&Zi(a,s,n),ma(s,s.return);break;case 30:Zi(a,s,n),ma(s,s.return);break;case 7:ma(s,s.return);default:Zi(a,s,n)}t=t.sibling}}function V0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Xc(n))}function W0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xc(e))}function Li(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)gS(e,t,n,i),t=t.sibling;else a&&sS(t)}function gS(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Bd(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:Li(e,t,n,i),s&2048&&qc(9,t);break;case 1:Li(e,t,n,i);break;case 3:Li(e,t,n,i),a&&Pg&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Xc(s)));break;case 12:if(s&2048){Li(e,t,n,i),s=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(c){Ee(t,t.return,c)}}else Li(e,t,n,i);break;case 31:Li(e,t,n,i);break;case 13:Li(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&Bd(o),r._visibility&2?Li(e,t,n,i):bc(e,t)):(a&&o!==null&&o.memoizedState!==null&&Bd(t),r._visibility&2?Li(e,t,n,i):(r._visibility|=2,go(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&V0(o,t);break;case 24:Li(e,t,n,i),s&2048&&W0(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(Ma(s.child,!0),Ma(t.child,!0))),Li(e,t,n,i);break;default:Li(e,t,n,i)}}function go(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:go(s,r,o,l,a),qc(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?go(s,r,o,l,a):bc(s,r):(h._visibility|=2,go(s,r,o,l,a)),a&&c&2048&&V0(r.alternate,r);break;case 24:go(s,r,o,l,a),a&&c&2048&&W0(r.alternate,r);break;default:go(s,r,o,l,a)}t=t.sibling}}function bc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:bc(n,i),a&2048&&V0(i.alternate,i);break;case 24:bc(n,i),a&2048&&W0(i.alternate,i);break;default:bc(n,i)}t=t.sibling}}var Tr=8192;function Mr(e,t,n){if(e.subtreeFlags&Tr)for(e=e.child;e!==null;)vS(e,t,n),e=e.sibling}function vS(e,t,n){switch(e.tag){case 26:Mr(e,t,n),e.flags&Tr&&(e.memoizedState!==null?o3(n,Ki,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&n_(n,e)));break;case 5:Mr(e,t,n),e.flags&Tr&&(e=e.stateNode,(t&335544128)===t&&n_(n,e));break;case 3:case 4:var i=Ki;Ki=Ic(e.stateNode.containerInfo),Mr(e,t,n),Ki=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Tr,Tr=16777216,Mr(e,t,n),Tr=i):Mr(e,t,n));break;case 30:if((e.flags&Tr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,gi===null&&(gi=new Map),gi.set(i,a)}Mr(e,t,n);break;default:Mr(e,t,n)}}function xS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function nc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];xn=i,bS(i,e)}xS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yS(e),e=e.sibling}function yS(e){switch(e.tag){case 0:case 11:case 15:nc(e),e.flags&2048&&Js(9,e,e.return);break;case 3:nc(e);break;case 12:nc(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fd(e)):nc(e);break;default:nc(e)}}function Fd(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];xn=i,bS(i,e)}xS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Js(8,t,t.return),Fd(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fd(t));break;default:Fd(t)}e=e.sibling}}function bS(e,t){for(;xn!==null;){var n=xn;switch(n.tag){case 0:case 11:case 15:Js(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Xc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,xn=i;else t:for(n=e;xn!==null;){i=xn;var a=i.sibling,s=i.return;if(cS(i),i===n){xn=null;break t}if(a!==null){a.return=s,xn=a;break t}xn=s}}}var aC={getCacheForType:function(e){var t=Tn(rn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Tn(rn).controller.signal}},sC=typeof WeakMap=="function"?WeakMap:Map,xe=0,Le=null,le=null,de=0,Me=0,fi=null,Os=!1,il=!1,X0=!1,ts=0,$e=0,js=0,Ur=0,ph=0,vi=0,Wo=0,_c=null,ni=null,Bg=!1,Ph=0,_S=0,mh=1/0,gh=null,Vs=null,je=0,ji=null,Hr=null,Sa=0,Fg=0,Hg=null,SS=null,ko=null,zo=null,Bo=null,Sc=0,Hd=null;function _i(){return(xe&2)!==0&&de!==0?de&-de:Xt.T!==null?q0():T_()}function MS(){if(vi===0)if((de&536870912)===0||ie){var e=cd;cd<<=1,(cd&3932160)===0&&(cd=262144),vi=e}else vi=536870912;return e=Nn.current,e!==null&&(e.flags|=32),vi}function Xo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=WS(Ja(e.memoizedProps,n))),zo===null&&(zo=[]),zo.push(t.bind(null,i))}}function si(e,t,n){(e===Le&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(Yo(e,0),Is(e,de,vi,!1)),Gc(e,n),((xe&2)===0||e!==Le)&&(e===Le&&((xe&2)===0&&(Ur|=n),$e===4&&Is(e,de,vi,!1)),Ea(e))}function wS(e,t,n){if((xe&6)!==0)throw Error(ot(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Hc(e,t),a=i?lC(e,t):Bm(e,t,!0),s=i;do{if(a===0){il&&!i&&Is(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!rC(n)){a=Bm(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;a=_c;var l=o.current.memoizedState.isDehydrated;if(l&&(Yo(o,r).flags|=256),r=Bm(o,r,!1),r!==2&&r!==6){if(X0&&!l){o.errorRecoveryDisabledLanes|=s,Ur|=s,a=4;break t}s=ni,ni=a,s!==null&&(ni===null?ni=s:ni.push.apply(ni,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Yo(e,0),Is(e,t,0,!0);break}t:{switch(i=e,s=a,s){case 0:case 1:throw Error(ot(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Is(i,t,vi,!Os);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(ot(329))}if((t&62914560)===t&&(a=Ph+300-xi(),10<a)){if(Is(i,t,vi,!Os),Sh(i,0,!0)!==0)break t;Sa=t,i.timeoutHandle=K0(Db.bind(null,i,n,ni,gh,Bg,t,vi,Ur,Wo,Os,s,"Throttled",-0,0),a);break t}Db(i,n,ni,gh,Bg,t,vi,Ur,Wo,Os,s,null,-0,0)}}break}while(!0);Ea(e)}function Db(e,t,n,i,a,s,r,o,l,c,h,f,u,p){e.timeoutHandle=-1;var v=t.subtreeFlags,S=(s&335544064)===s;if(f=null,(S||v&8192||(v&16785408)===16785408)&&(f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xa},gi=null,vS(t,s,f),S&&(v=f,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(v.count++,v.waitingForViewTransition=!0,v=Pc.bind(v),S.finished.then(v,v))),v=(s&62914560)===s?Ph-xi():(s&4194048)===s?_S-xi():0,v=l3(f,v),v!==null)){Sa=s,e.cancelPendingCommit=v(Ub.bind(null,e,t,s,n,i,a,r,o,l,c,h,f,null,u,p)),Is(e,s,r,!c);return}Ub(e,t,s,n,i,a,r,o,l,c,h,f)}function rC(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!Si(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Is(e,t,n,i){t=__(e,t),t&=~ph,t&=~Ur,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var s=31-bi(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&M_(e,n,t)}function kh(){return(xe&6)===0?(Zc(0,!1),!1):!0}function Y0(){if(le!==null){if(Me===0)var e=le.return;else e=le,Ya=Yr=null,R0(e),Oo=null,Rc=0,e=le;for(;e!==null;)Q1(e.alternate,e),e=e.return;le=null}}function Yo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,CC(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sa=0,Y0(),Le=e,le=n=qa(e.current,null),de=t,Me=0,fi=null,Os=!1,il=Hc(e,t),X0=!1,Wo=vi=ph=Ur=js=$e=0,ni=_c=null,Bg=!1,ts=__(e,t),Ah(),n}function ES(e,t){$t=null,Xt.H=lh,t===el||t===Nh?(t=ab(),Me=3):t===_0?(t=ab(),Me=4):Me=t===k0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,fi=t,le===null&&($e=1,ch(e,ki(t,e.current)))}function TS(){var e=Nn.current;return e===null?!0:(de&4194048)===de?kn===null:(de&62914560)===de||(de&536870912)!==0?e===kn:!1}function AS(){var e=Xt.H;return Xt.H=lh,e===null?lh:e}function CS(){var e=Xt.A;return Xt.A=aC,e}function vh(){$e=4,Os||(de&4194048)!==de&&Nn.current!==null||(il=!0),(js&134217727)===0&&(Ur&134217727)===0||Le===null||Is(Le,de,vi,!1)}function Bm(e,t,n){var i=xe;xe|=2;var a=AS(),s=CS();(Le!==e||de!==t)&&(gh=null,Yo(e,t)),t=!1;var r=$e;t:do try{if(Me!==0&&le!==null){var o=le,l=fi;switch(Me){case 8:Y0(),r=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(t=!0);var c=Me;if(Me=0,fi=null,Ro(e,o,l,c),n&&il){r=0;break t}break;default:c=Me,Me=0,fi=null,Ro(e,o,l,c)}}oC(),r=$e;break}catch(h){ES(e,h)}while(!0);return t&&e.shellSuspendCounter++,Ya=Yr=null,xe=i,Xt.H=a,Xt.A=s,le===null&&(Le=null,de=0,Ah()),r}function oC(){for(;le!==null;)RS(le)}function lC(e,t){var n=xe;xe|=2;var i=AS(),a=CS();Le!==e||de!==t?(gh=null,mh=xi()+500,Yo(e,t)):il=Hc(e,t);t:do try{if(Me!==0&&le!==null){t=le;var s=fi;e:switch(Me){case 1:Me=0,fi=null,Ro(e,t,s,1);break;case 2:case 9:if(ib(s)){Me=0,fi=null,Lb(t);break}t=function(){Me!==2&&Me!==9||Le!==e||(Me=7),Ea(e)},s.then(t,t);break t;case 3:Me=7;break t;case 4:Me=5;break t;case 7:ib(s)?(Me=0,fi=null,Lb(t)):(Me=0,fi=null,Ro(e,t,s,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var o=le;if(r?tM(r):o.stateNode.complete){Me=0,fi=null;var l=o.sibling;if(l!==null)le=l;else{var c=o.return;c!==null?(le=c,zh(c)):le=null}break e}}Me=0,fi=null,Ro(e,t,s,5);break;case 6:Me=0,fi=null,Ro(e,t,s,6);break;case 8:Y0(),$e=6;break t;default:throw Error(ot(462))}}cC();break}catch(h){ES(e,h)}while(!0);return Ya=Yr=null,Xt.H=i,Xt.A=a,xe=n,le!==null?0:(Le=null,de=0,Ah(),$e)}function cC(){for(;le!==null&&!TT();)RS(le)}function RS(e){var t=j1(e.alternate,e,ts);e.memoizedProps=e.pendingProps,t===null?zh(e):le=t}function Lb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=bb(n,t,t.pendingProps,t.type,void 0,de);break;case 11:t=bb(n,t,t.pendingProps,t.type.render,t.ref,de);break;case 5:R0(t);var i=t;i===bn&&(ie?(eh(i),i.tag===5&&i.stateNode!=null&&(ke=i.stateNode)):(eh(i),ie=!0));default:Q1(n,t),t=le=$_(t,ts),t=j1(n,t,ts)}e.memoizedProps=e.pendingProps,t===null?zh(e):le=t}function Ro(e,t,n,i){Ya=Yr=null,R0(t),Oo=null,Rc=0;var a=t.return;try{if(JA(e,a,t,n,de)){$e=1,ch(e,ki(n,e.current)),le=null;return}}catch(s){if(a!==null)throw le=a,s;$e=1,ch(e,ki(n,e.current)),le=null;return}t.flags&32768?(ie||i===1?e=!0:il||(de&536870912)!==0?e=!1:(Os=e=!0,(i===2||i===9||i===3||i===6)&&(i=Nn.current,i!==null&&i.tag===13&&(i.flags|=16384))),NS(t,e)):zh(t)}function zh(e){var t=e;do{if((t.flags&32768)!==0){NS(t,Os);return}e=t.return;var n=tC(t.alternate,t,ts);if(n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);$e===0&&($e=5)}function NS(e,t){do{var n=eC(e.alternate,e);if(n!==null){n.flags&=32767,le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=n}while(e!==null);$e=6,le=null}function Ub(e,t,n,i,a,s,r,o,l,c,h,f){e.cancelPendingCommit=null;do Bh();while(je!==0);if((xe&6)!==0)throw Error(ot(327));if(t!==null){if(t===e.current)throw Error(ot(177));e===Le&&(le=Le=null,de=0),Hr=t,ji=e,Sa=n,Hg=a,SS=i,uC(e,t,n,r,o,l,f)}}function uC(e,t,n,i,a,s,r){var o=t.lanes|t.childLanes;if(Fg=o,o|=m0,PT(e,n,o,i,a,s),zo=null,(n&335544064)===n?(Bo=zA(e),i=10262):(Bo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,gC(Jd,function(){return Xg(),null})):(e.callbackNode=null,e.callbackPriority=0),hh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null,a=ye.p,ye.p=2,s=xe,xe|=4;try{nC(e,t,n)}finally{xe=s,ye.p=a,Xt.T=i}}je=1,hh?ko=OC(r,e.containerInfo,Bo,Gg,Vg,hC,Wg,Xg,dC,null,null):(Gg(),Vg(),Wg())}function dC(e){if(je!==0){var t=ji.onRecoverableError;t(e,{componentStack:null})}}function hC(){je===3&&(je=0,mS(Hr,ji),je=4)}function Gg(){if(je===1){je=0;var e=ji,t=Hr,n=Sa,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Xt.T,Xt.T=null;var a=ye.p;ye.p=2;var s=xe;xe|=4;try{cc=fh=!1,fS(t,e,n),n=Kg;var r=X_(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&W_(o.ownerDocument.documentElement,o)){if(l!==null&&p0(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var f=o.ownerDocument||document,u=f&&f.defaultView||window;if(u.getSelection){var p=u.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),y=l.end===void 0?S:Math.min(l.end,v);!p.extend&&S>y&&(r=y,y=S,S=r);var d=Ky(o,S),m=Ky(o,y);if(d&&m&&(p.rangeCount!==1||p.anchorNode!==d.node||p.anchorOffset!==d.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var x=f.createRange();x.setStart(d.node,d.offset),p.removeAllRanges(),S>y?(p.addRange(x),p.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),p.addRange(x))}}}}for(f=[],p=o;p=p.parentNode;)p.nodeType===1&&f.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var b=f[o];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}jo=!!Zg,Kg=Zg=null}finally{xe=s,ye.p=a,Xt.T=i}}e.current=t,je=2}}function Vg(){if(je===2){je=0;var e=ji,t=Hr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Xt.T,Xt.T=null;var i=ye.p;ye.p=2;var a=xe;xe|=4;try{oS(e,t.alternate,t)}finally{xe=a,ye.p=i,Xt.T=n}}je=3}}function Wg(){if(je===4||je===3){je=0;var e=ko;ko=null,AT();var t=ji,n=Hr,i=Sa,a=SS,s=(i&335544064)===i?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?je=5:(je=0,Hr=ji=null,DS(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(Vs=null),l0(i),n=n.stateNode,yi&&typeof yi.onCommitFiberRoot=="function")try{yi.onCommitFiberRoot(Fc,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Xt.T,s=ye.p,ye.p=2,Xt.T=null;try{for(var r=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Xt.T=n,ye.p=s}}if(a=zo,r=Bo,Bo=null,a!==null&&(zo=null,r===null&&(r=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(r),n!==void 0&&e.finished.finally(n);(Sa&3)!==0&&Bh(),Ea(t),s=t.pendingLanes,(i&261930)!==0&&(s&42)!==0?t===Hd?Sc++:(Sc=0,Hd=t):(Sc=0,Hd=null),Zc(0,!1)}}function DS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Xc(t)))}function Bh(){return ko!==null&&(ko.skipTransition(),ko=null),Gg(),Vg(),Wg(),Xg()}function Xg(){if(je!==5)return!1;var e=ji,t=Fg;Fg=0;var n=l0(Sa),i=Xt.T,a=ye.p;try{ye.p=32>n?32:n,Xt.T=null,n=Hg,Hg=null;var s=ji,r=Sa;if(je=0,Hr=ji=null,Sa=0,(xe&6)!==0)throw Error(ot(331));var o=xe;if(xe|=4,yS(s.current),gS(s,s.current,r,n),xe=o,Zc(0,!1),yi&&typeof yi.onPostCommitFiberRoot=="function")try{yi.onPostCommitFiberRoot(Fc,s)}catch{}return!0}finally{ye.p=a,Xt.T=i,DS(e,t)}}function Ob(e,t,n){t=ki(n,t),t=wg(e.stateNode,t,2),e=Fs(e,t,2),e!==null&&(Gc(e,2),Ea(e))}function Ee(e,t,n){if(e.tag===3)Ob(e,e,n);else for(;t!==null;){if(t.tag===3){Ob(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vs===null||!Vs.has(i))){e=ki(n,e),n=Y1(2),i=Fs(t,n,2),i!==null&&(q1(n,i,t,e),Gc(i,2),Ea(i));break}}t=t.return}}function Fm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new sC;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(X0=!0,a.add(n),e=fC.bind(null,e,t,n),t.then(e,e))}function fC(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Le===e&&(de&n)===n&&(($e===4||$e===3&&(de&62914560)===de&&300>xi()-Ph)&&(xe&2)===0?Yo(e,0):ph|=n,Wo===de&&(Wo=0)),Ea(e)}function LS(e,t){t===0&&(t=S_()),e=Xr(e,t),e!==null&&(Gc(e,t),Ea(e))}function pC(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),LS(e,n)}function mC(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(ot(314))}i!==null&&i.delete(t),LS(e,n)}function gC(e,t){return r0(e,t)}var qo=null,vo=null,Yg=!1,xh=!1,Hm=!1,Ps=0;function Ea(e){e!==vo&&e.next===null&&(vo===null?qo=vo=e:vo=vo.next=e),xh=!0,Yg||(Yg=!0,xC())}function Zc(e,t){if(!Hm&&xh){Hm=!0;do for(var n=!1,i=qo;i!==null;){if(!t)if(e!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-bi(42|e)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,Ib(i,s))}else s=de,s=Sh(i,i===Le?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(s&3)===0||Hc(i,s)||(n=!0,Ib(i,s));i=i.next}while(n);Hm=!1}}function vC(){US()}function US(){xh=Yg=!1;var e=0;Ps!==0&&AC()&&(e=Ps);for(var t=xi(),n=null,i=qo;i!==null;){var a=i.next,s=OS(i,t);s===0?(i.next=null,n===null?qo=a:n.next=a,a===null&&(vo=n)):(n=i,(e!==0||(s&3)!==0)&&(xh=!0)),i=a}je!==0&&je!==5||Zc(e,!1),Ps!==0&&(Ps=0)}function OS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-bi(s),o=1<<r,l=a[r];l===-1?((o&n)===0||(o&i)!==0)&&(a[r]=IT(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=Le,n=de,n=Sh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ym(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Hc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ym(i),l0(n)){case 2:case 8:n=y_;break;case 32:n=Jd;break;case 268435456:n=b_;break;default:n=Jd}return i=IS.bind(null,e),n=r0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ym(i),e.callbackPriority=2,e.callbackNode=null,2}function IS(e,t){if(je!==0&&je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Bh()&&e.callbackNode!==n)return null;var i=de;return i=Sh(e,e===Le?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(wS(e,i,t),OS(e,xi()),e.callbackNode!=null&&e.callbackNode===n?IS.bind(null,e):null)}function Ib(e,t){if(Bh())return null;wS(e,t,!0)}function xC(){RC(function(){(xe&6)!==0?r0(x_,vC):US()})}function q0(){if(Ps===0){var e=kr;e===0&&(e=ld,ld<<=1,(ld&261888)===0&&(ld=256)),Ps=e}return Ps}function Pb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Rd(e)}function yC(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var s=Pb((a[oi]||null).action),r=i.submitter;r&&(t=(t=r[oi]||null)?Pb(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var o=new wh("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ps!==0){var l=new FormData(a,r);Sg(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(a,r),Sg(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(Md=0;Md<dg.length;Md++)wd=dg[Md],kb=wd.toLowerCase(),zb=wd[0].toUpperCase()+wd.slice(1),Qi(kb,"on"+zb);var wd,kb,zb,Md;Qi(q_,"onAnimationEnd");Qi(Z_,"onAnimationIteration");Qi(K_,"onAnimationStart");Qi("dblclick","onDoubleClick");Qi("focusin","onFocus");Qi("focusout","onBlur");Qi(NA,"onTransitionRun");Qi(DA,"onTransitionStart");Qi(LA,"onTransitionCancel");Qi(J_,"onTransitionEnd");Ho("onMouseEnter",["mouseout","mouseover"]);Ho("onMouseLeave",["mouseout","mouseover"]);Ho("onPointerEnter",["pointerout","pointerover"]);Ho("onPointerLeave",["pointerout","pointerover"]);Vr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lc));function PS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Qd(h)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Qd(h)}a.currentTarget=null,s=l}}}}function oe(e,t){var n=t[Ly];n===void 0&&(n=t[Ly]=new Set);var i=e+"__bubble";n.has(i)||(kS(t,e,2,!1),n.add(i))}function Gm(e,t,n){var i=0;t&&(i|=4),kS(n,e,i,t)}var Ed="_reactListening"+Math.random().toString(36).slice(2);function Z0(e){if(!e[Ed]){e[Ed]=!0,C_.forEach(function(n){n!=="selectionchange"&&(bC.has(n)||Gm(n,!1,e),Gm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ed]||(t[Ed]=!0,Gm("selectionchange",!1,t))}}function kS(e,t,n,i){switch(oM(t)){case 2:var a=h3;break;case 8:a=f3;break;default:a=ev}n=a.bind(null,t,n,e),a=void 0,!og||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Vm(e,t,n,i,a){var s=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=Ar(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue t}o=o.parentNode}}i=i.return}P_(function(){var c=s,h=u0(n),f=[];t:{var u=j_.get(e);if(u!==void 0){var p=wh,v=e;switch(e){case"keypress":if(Dd(n)===0)break t;case"keydown":case"keyup":p=rA;break;case"focusin":v="focus",p=Em;break;case"focusout":v="blur",p=Em;break;case"beforeblur":case"afterblur":p=Em;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Fy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ZT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=dA;break;case q_:case Z_:case K_:p=jT;break;case J_:p=fA;break;case"scroll":case"scrollend":p=YT;break;case"wheel":p=mA;break;case"copy":case"cut":case"paste":p=$T;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Gy;break;case"submit":p=cA;break;case"toggle":case"beforetoggle":p=vA}var S=(t&4)!==0,y=!S&&(e==="scroll"||e==="scrollend"),d=S?u!==null?u+"Capture":null:u;S=[];for(var m=c,x;m!==null;){var b=m;if(x=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||x===null||d===null||(b=wc(m,d),b!=null&&S.push(Uc(m,b,x))),y)break;m=m.return}0<S.length&&(u=new p(u,v,null,n,h),f.push({event:u,listeners:S}))}}if((t&7)===0){t:{if(p=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",p&&n!==rg&&(v=n.relatedTarget||n.fromElement)&&(Ar(v)||v[$o]))break t;(u||p)&&(v=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,u?(p=n.relatedTarget||n.toElement,u=c,p=p?Ar(p):null,p!==null&&(y=Bc(p),S=p.tag,p!==y||S!==5&&S!==27&&S!==6)&&(p=null)):(u=null,p=c),u!==p&&(S=Fy,b="onMouseLeave",d="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=Gy,b="onPointerLeave",d="onPointerEnter",m="pointer"),y=u==null?v:oc(u),x=p==null?v:oc(p),v=new S(b,m+"leave",u,n,h),v.target=y,v.relatedTarget=x,b=null,Ar(h)===c&&(S=new S(d,m+"enter",p,n,h),S.target=x,S.relatedTarget=y,b=S),y=b,S=u&&p?Zm(u,p,_C):null,u!==null&&Bb(f,v,u,S,!1),p!==null&&y!==null&&Bb(f,y,p,S,!0)))}t:{if(u=c?oc(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var E=Yy;else if(Xy(u))if(G_)E=AA;else{E=EA;var T=wA}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&c0(c.elementType)&&(E=Yy):E=TA;if(E&&(E=E(e,c))){H_(f,E,n,h);break t}T&&T(e,u,c)}switch(T=c?oc(c):window,e){case"focusin":(Xy(T)||T.contentEditable==="true")&&(Mo=T,cg=c,hc=null);break;case"focusout":hc=cg=Mo=null;break;case"mousedown":ug=!0;break;case"contextmenu":case"mouseup":case"dragend":ug=!1,Jy(f,n,h);break;case"selectionchange":if(RA)break;case"keydown":case"keyup":Jy(f,n,h)}var g;if(f0)t:{switch(e){case"compositionstart":var _="onCompositionStart";break t;case"compositionend":_="onCompositionEnd";break t;case"compositionupdate":_="onCompositionUpdate";break t}_=void 0}else So?B_(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(z_&&n.locale!=="ko"&&(So||_!=="onCompositionStart"?_==="onCompositionEnd"&&So&&(g=k_()):(Ls=h,d0="value"in Ls?Ls.value:Ls.textContent,So=!0)),T=yh(c,_),0<T.length&&(_=new Hy(_,e,null,n,h),f.push({event:_,listeners:T}),g?_.data=g:(g=F_(n),g!==null&&(_.data=g)))),(g=yA?bA(e,n):_A(e,n))&&(_=yh(c,"onBeforeInput"),0<_.length&&(T=new Hy("onBeforeInput","beforeinput",null,n,h),f.push({event:T,listeners:_}),T.data=g)),yC(f,e,c,n,h)}PS(f,t)})}function Uc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function yh(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=wc(e,n),a!=null&&i.unshift(Uc(e,a,s)),a=wc(e,t),a!=null&&i.push(Uc(e,a,s))),e.tag===3)return i;e=e.return}return[]}function _C(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bb(e,t,n,i,a){for(var s=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=wc(n,s),c!=null&&r.unshift(Uc(n,c,l))):a||(c=wc(n,s),c!=null&&r.push(Uc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var SC=/\r\n?/g,MC=/\u0000|\uFFFD/g;function Fb(e){return(typeof e=="string"?e:""+e).replace(SC,`
`).replace(MC,"")}function zS(e,t){return t=Fb(t),Fb(e)===t}function we(e,t,n,i,a,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Go(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Go(e,""+i);else return;break;case"className":dd(e,"class",i);break;case"tabIndex":dd(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":dd(e,n,i);break;case"style":I_(e,i,s);return;case"data":if(t!=="object"){dd(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Rd(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&we(e,t,"name",a.name,a,null),we(e,t,"formEncType",a.formEncType,a,null),we(e,t,"formMethod",a.formMethod,a,null),we(e,t,"formTarget",a.formTarget,a,null)):(we(e,t,"encType",a.encType,a,null),we(e,t,"method",a.method,a,null),we(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Rd(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=xa);return;case"onScroll":i!=null&&oe("scroll",e);return;case"onScrollEnd":i!=null&&oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ot(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Rd(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":oe("beforetoggle",e),oe("toggle",e),Cd(e,"popover",i);break;case"xlinkActuate":Va(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Va(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Va(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Va(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Va(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Va(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Va(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Va(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Va(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Cd(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=WT.get(n)||n,Cd(e,n,i);else return}me=!0}function qg(e,t,n,i,a,s){switch(n){case"style":I_(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(ot(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Go(e,i);else if(typeof i=="number"||typeof i=="bigint")Go(e,""+i);else return;break;case"onScroll":i!=null&&oe("scroll",e);return;case"onScrollEnd":i!=null&&oe("scrollend",e);return;case"onClick":i!=null&&(e.onclick=xa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!R_.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[oi]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,a);break t}me=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Cd(e,n,i)}return}me=!0}function Rn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",e),oe("load",e);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:we(e,t,s,r,n,null)}}a&&we(e,t,"srcSet",n.srcSet,n,null),i&&we(e,t,"src",n.src,n,null);return;case"input":oe("invalid",e);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":s=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ot(137,t));break;default:we(e,t,i,h,n,null)}}L_(e,s,o,l,c,r,a,!1);return;case"select":oe("invalid",e),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:we(e,t,a,o,n,null)}t=s,n=r,e.multiple=!!i,t!=null?Do(e,!!i,t,!1):n!=null&&Do(e,!!i,n,!0);return;case"textarea":oe("invalid",e),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ot(91));break;default:we(e,t,r,o,n,null)}O_(e,i,a,s);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":we(e,t,l,i,n,null));return;case"dialog":oe("beforetoggle",e),oe("toggle",e),oe("cancel",e),oe("close",e);break;case"iframe":case"object":oe("load",e);break;case"video":case"audio":for(i=0;i<Lc.length;i++)oe(Lc[i],e);break;case"image":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"embed":case"source":case"link":oe("error",e),oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:we(e,t,c,i,n,null)}return;default:if(c0(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&qg(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&we(e,t,o,i,n,null))}var wC={};function EC(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var f=n[p];if(n.hasOwnProperty(p)&&f!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=f;default:i.hasOwnProperty(p)||we(e,t,p,null,i,f)}}for(var u in i){var p=i[u];if(f=n[u],i.hasOwnProperty(u)&&(p!=null||f!=null))switch(u){case"type":p!==f&&(me=!0),s=p;break;case"name":p!==f&&(me=!0),a=p;break;case"checked":p!==f&&(me=!0),c=p;break;case"defaultChecked":p!==f&&(me=!0),h=p;break;case"value":p!==f&&(me=!0),r=p;break;case"defaultValue":p!==f&&(me=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(ot(137,t));break;default:p!==f&&we(e,t,u,p,i,f)}}sg(e,r,o,l,c,h,s,a);return;case"select":p=r=o=u=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(s)||we(e,t,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":s!==l&&(me=!0),u=s;break;case"defaultValue":s!==l&&(me=!0),o=s;break;case"multiple":s!==l&&(me=!0),r=s;default:s!==l&&we(e,t,a,s,i,l)}t=o,n=r,i=p,u!=null?Do(e,!!n,u,!1):!!i!=!!n&&(t!=null?Do(e,!!n,t,!0):Do(e,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:we(e,t,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":a!==s&&(me=!0),u=a;break;case"defaultValue":a!==s&&(me=!0),p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(ot(91));break;default:a!==s&&we(e,t,r,a,i,s)}U_(e,u,p);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:we(e,t,v,null,i,u));for(l in i)u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null)&&(l==="selected"?(u!==p&&(me=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):we(e,t,l,u,i,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&we(e,t,S,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ot(137,t));break;default:we(e,t,c,u,i,p)}return;default:if(c0(t)){for(var y in n)u=n[y],n.hasOwnProperty(y)&&u!==void 0&&!i.hasOwnProperty(y)&&qg(e,t,y,void 0,i,u);for(h in i)u=i[h],p=n[h],!i.hasOwnProperty(h)||u===p||u===void 0&&p===void 0||qg(e,t,h,u,i,p);return}}for(var d in n)u=n[d],n.hasOwnProperty(d)&&u!=null&&!i.hasOwnProperty(d)&&we(e,t,d,null,i,u);for(f in i)u=i[f],p=n[f],!i.hasOwnProperty(f)||u===p||u==null&&p==null||we(e,t,f,u,i,p)}function Hb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function TC(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&Hb(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,f=l.initiatorType;h&&Hb(f)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(s+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zg=null,Kg=null;function Oc(e){return e.nodeType===9?e:e.ownerDocument}function Gb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function BS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function FS(e,t,n,i){return n=Oc(n).createElement(e),n[En]=i,n[oi]=t,Rn(n,e,t),yn(n),n}function Jg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wm=null;function AC(){var e=window.event;return e&&e.type==="popstate"?e===Wm?!1:(Wm=e,!0):(Wm=null,!1)}var K0=typeof setTimeout=="function"?setTimeout:void 0,CC=typeof clearTimeout=="function"?clearTimeout:void 0,Vb=typeof Promise=="function"?Promise:void 0,Wb=typeof requestAnimationFrame=="function"?requestAnimationFrame:K0,RC=typeof queueMicrotask=="function"?queueMicrotask:typeof Vb<"u"?function(e){return Vb.resolve(null).then(e).catch(NC)}:K0;function NC(e){setTimeout(function(){throw e})}function $s(e){return e==="head"}function Xb(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),Qo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Ym(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ym(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Vc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&Ym(e.ownerDocument.body);n=a}while(n);Qo(t)}function Yb(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function HS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function GS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function VS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function jg(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return VS(t,n,e)}function DC(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return VS(t,n,e)}function LC(e){return e.documentElement.clientHeight}function UC(e){this.addEventListener("load",e),this.addEventListener("error",e)}function OC(e,t,n,i,a,s,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var h=c.startViewTransition({update:function(){var u=c.defaultView,p=u.navigation&&u.navigation.transition,v=c.fonts.status;i();var S=[];if(v==="loaded"&&(LC(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),v=S.length,e!==null)for(var y=e.suspenseyImages,d=0,m=0;m<y.length;m++){var x=y[m];if(!x.complete){var b=x.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<u.innerHeight&&b.left<u.innerWidth){if(d+=eM(x),d>Wd){S.length=v;break}x=new Promise(UC.bind(x)),S.push(x)}}}if(0<S.length)return u=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(a,a),(p?Promise.allSettled([p.finished,u]):u).then(s,s);if(a(),p)return p.finished.then(s,s);s()},types:n});c.__reactViewTransition=h;var f=[];return h.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),p=0;p<u.length;p++){var v=u[p],S=v.effect,y=S.pseudoElement;if(y!=null&&y.startsWith("::view-transition")){f.push(v),v=S.getKeyframes();for(var d=y=void 0,m=!0,x=0;x<v.length;x++){var b=v[x],E=b.width;if(y===void 0)y=E;else if(y!==E){m=!1;break}if(E=b.height,d===void 0)d=E;else if(d!==E){m=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}m&&y!==void 0&&d!==void 0&&(S.setKeyframes(v),m=getComputedStyle(S.target,S.pseudoElement),m.width!==y||m.height!==d)&&(m=v[0],m.width=y,m.height=d,m=v[v.length-1],m.width=y,m.height=d,S.setKeyframes(v))}}r()},function(u){c.__reactViewTransition===h&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),a(),r()}}),h.finished.finally(function(){for(var u=0;u<f.length;u++)f[u].cancel();c.__reactViewTransition===h&&(c.__reactViewTransition=null),o()}),h}catch{return i(),a(),r(),null}}function Cr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Cr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ue({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Cr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[a])}return i};Cr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function WS(e){return{name:e,group:new Cr("group",e),imagePair:new Cr("image-pair",e),old:new Cr("old",e),new:new Cr("new",e)}}function Mi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Mi.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(XS(s,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=Zo(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),ri(this._fragmentFiber.child,!1,IC,e,o,i)}this._eventListeners=s}};function IC(e,t,n,i){return hn(e).addEventListener(t,n,i),!1}Mi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=XS(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var s=a.cleanup;a=Zo(a.optionsOrUseCapture),ri(this._fragmentFiber.child,!1,PC,e,n,a),i.splice(t,1),s!==null&&s()}};function PC(e,t,n,i){return hn(e).removeEventListener(t,n,i),!1}function Zo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function qb(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function XS(e,t,n,i){if(e.length===0)return-1;i=qb(i);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&qb(s.optionsOrUseCapture)===i)return a}return-1}Mi.prototype.dispatchEvent=function(e){var t=Gr(this._fragmentFiber);if(t===null)return!0;t=hn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];i.addEventListener(s.type,s.attachedListener,Zo(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],i.removeEventListener(s.type,s.attachedListener,Zo(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};Mi.prototype.focus=function(e){ri(this._fragmentFiber.child,!0,YS,e,void 0,void 0)};function YS(e,t){return e.tag===6?!1:(e=hn(e),ZC(e,t))}Mi.prototype.focusLast=function(e){var t=[];ri(this._fragmentFiber.child,!0,J0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!YS(t[n],e);n--);};function J0(e,t){return t.push(e),!1}Mi.prototype.blur=function(){var e=Gr(this._fragmentFiber);e!==null&&(e=hn(e),e=Oc(e).activeElement,e!==null&&ri(this._fragmentFiber.child,!1,kC,e,void 0,void 0))};function kC(e,t){return e.tag===6?!1:(e=hn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Mi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ri(this._fragmentFiber.child,!1,zC,e,void 0,void 0)};function zC(e,t){return e.tag===6||(e=hn(e),t.observe(e)),!1}Mi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ri(this._fragmentFiber.child,!1,BC,e,void 0,void 0);for(var n=t=0;n<Ji.length;n++){var i=Ji[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ji[t++]=i}Ji.length=t}};function BC(e,t){return e.tag===6||(e=hn(e),t.unobserve(e)),!1}var Ji=[],Xm=!1;function FC(e,t,n){Ji.push({fragmentInstance:e,observer:t,instance:n}),Xm||(Xm=!0,KC(function(){Xm=!1;var i=Ji;Ji=[];for(var a=0;a<i.length;a++){var s=i[a];s.observer.unobserve(s.instance)}}))}Mi.prototype.getClientRects=function(){var e=[];return ri(this._fragmentFiber.child,!1,HC,e,void 0,void 0),e};function HC(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=hn(e),t.push.apply(t,e.getClientRects());return!1}Mi.prototype.getRootNode=function(e){var t=Gr(this._fragmentFiber);return t===null?this:hn(t).getRootNode(e)};Mi.prototype.compareDocumentPosition=function(e){var t=Gr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ri(this._fragmentFiber.child,!1,J0,n,void 0,void 0);var i=hn(t);if(n.length===0){if(n=i,Ty(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=p_(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=hn(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=hn(n[0]),a=hn(n[n.length-1]);var s=Ty(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GC(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GC(e,t,n,i,a){var s=Ar(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;t:{for(s=t,t=Gr(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Zm(n,s,Ay),t===null?t=!1:(ri(t,!0,xT,s,n),s=xo,xo=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=Zm(i,s,Ay),t===null?t=!1:(ri(t,!0,yT,s,i),s=xo,qm=xo=null,t=s!==null)),t):!1}function Zb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Mi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(ot(566));var t=[];ri(this._fragmentFiber.child,!1,J0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=p_(this._fragmentFiber);if(i=n?i[1]||i[0]||Gr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=hn(i),Zb(e,n);return}if(i=hn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=hn(a),Zb(a,n)):hn(a).scrollIntoView(e),i+=n?-1:1}};function VC(e,t){return e=hn(e),qS(e,t),!1}function qS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function ZS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,Zo(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Ji.length;o++){var l=Ji[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(Ji[r++]=l)}Ji.length=r,s.observe(e)}),qS(e,t))}function WC(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,Zo(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?FC(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Qg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Qg(n),Mh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function XC(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Vc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Bi(e.nextSibling),e===null)break}return null}function YC(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Bi(e.nextSibling),e===null))return null;return e}function KS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Bi(e.nextSibling),e===null))return null;return e}function $g(e){return e.data==="$?"||e.data==="$~"}function j0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qC(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Bi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var t0=null;function Kb(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Bi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Jb(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function ZC(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function KC(e){Wb(function(){Wb(function(t){return e(t)})})}function JS(e,t,n){switch(t=Oc(n),e){case"html":if(e=t.documentElement,!e)throw Error(ot(452));return e;case"head":if(e=t.head,!e)throw Error(ot(453));return e;case"body":if(e=t.body,!e)throw Error(ot(454));return e;default:throw Error(ot(451))}}function jS(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&we(e,t,i,null,wC,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===xa&&(e.onclick=null),Mh(e)}function Ym(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mh(e)}var Fi=new Map,jb=new Set;function Ic(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var is=ye.d;ye.d={f:JC,r:jC,D:QC,C:$C,L:t3,m:e3,X:i3,S:n3,M:a3};function JC(){var e=is.f(),t=kh();return e||t}function jC(e){var t=tl(e);t!==null&&t.tag===5&&t.type==="form"?I1(t):is.r(e)}var al=typeof document>"u"?null:document;function QS(e,t,n){var i=al;if(i&&typeof t=="string"&&t){var a=Pi(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),jb.has(a)||(jb.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),Rn(t,"link",e),yn(t),i.head.appendChild(t)))}}function QC(e){is.D(e),QS("dns-prefetch",e,null)}function $C(e,t){is.C(e,t),QS("preconnect",e,t)}function t3(e,t,n){is.L(e,t,n);var i=al;if(i&&e&&t){var a='link[rel="preload"][as="'+Pi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Pi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Pi(n.imageSizes)+'"]')):a+='[href="'+Pi(e)+'"]';var s=a;switch(t){case"style":s=Ko(e);break;case"script":s=sl(e)}if(!(Fi.has(s)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Fi.set(s,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Kc(s))||t==="script"&&i.querySelector(Jc(s))))){var r=i.createElement("link");Rn(r,"link",e),t==="style"&&(r[jd]=!0,r.onload=r.onerror=function(){A_(r)}),yn(r),i.head.appendChild(r)}}}function e3(e,t){is.m(e,t);var n=al;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Pi(i)+'"][href="'+Pi(e)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=sl(e)}if(!Fi.has(s)&&(e=Ue({rel:"modulepreload",href:e},t),Fi.set(s,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Jc(s)))return}i=n.createElement("link"),Rn(i,"link",e),yn(i),n.head.appendChild(i)}}}function n3(e,t,n){is.S(e,t,n);var i=al;if(i&&e){var a=No(i).hoistableStyles,s=Ko(e);t=t||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Kc(s)))o.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Fi.get(s))&&Q0(e,n);var l=r=i.createElement("link");yn(l),Rn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Gd(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function i3(e,t){is.X(e,t);var n=al;if(n&&e){var i=No(n).hoistableScripts,a=sl(e),s=i.get(a);s||(s=n.querySelector(Jc(a)),s||(e=Ue({src:e,async:!0},t),(t=Fi.get(a))&&$0(e,t),s=n.createElement("script"),yn(s),Rn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function a3(e,t){is.M(e,t);var n=al;if(n&&e){var i=No(n).hoistableScripts,a=sl(e),s=i.get(a);s||(s=n.querySelector(Jc(a)),s||(e=Ue({src:e,async:!0,type:"module"},t),(t=Fi.get(a))&&$0(e,t),s=n.createElement("script"),yn(s),Rn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function Qb(e,t,n,i){var a=(a=ks.current)?Ic(a):null;if(!a)throw Error(ot(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ko(n.href),t=No(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ko(n.href);var s=No(a).hoistableStyles,r=s.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=a.querySelector(Kc(e)))?s._p||(r.instance=s,r.state.loading=5):(s=Fi.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Fi.set(e,s)),s3(a,e,s,r.state))),t&&i===null)throw Error(ot(528,""));return r}if(t&&i!==null)throw Error(ot(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=sl(n),t=No(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ot(444,e))}}function Ko(e){return'href="'+Pi(e)+'"'}function Kc(e){return'link[rel="stylesheet"]['+e+"]"}function $S(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function s3(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[jd]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[jd]=!0,t.onload=t.onerror=A_.bind(null,t),Rn(t,"link",n),yn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function sl(e){return'[src="'+Pi(e)+'"]'}function Jc(e){return"script[async]"+e}function $b(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Pi(n.href)+'"]');if(i)return t.instance=i,yn(i),i;var a=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),yn(i),Rn(i,"style",a),Gd(i,n.precedence,e),t.instance=i;case"stylesheet":a=Ko(n.href);var s=e.querySelector(Kc(a));if(s)return t.state.loading|=4,t.instance=s,yn(s),s;i=$S(n),(a=Fi.get(a))&&Q0(i,a),s=(e.ownerDocument||e).createElement("link"),yn(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Rn(s,"link",i),t.state.loading|=4,Gd(s,n.precedence,e),t.instance=s;case"script":return s=sl(n.src),(a=e.querySelector(Jc(s)))?(t.instance=a,yn(a),a):(i=n,(a=Fi.get(s))&&(i=Ue({},n),$0(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),yn(a),Rn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(ot(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Gd(i,n.precedence,e));return t.instance}function Gd(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Q0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Vd=null;function t_(e,t,n){if(Vd===null){var i=new Map,a=Vd=new Map;a.set(n,i)}else a=Vd,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Vc]||s[En]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function e0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function r3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function e_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function tM(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function eM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function n_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=eM(t),e.suspenseyImages.push(t)),e=c3.bind(e),t.decode().then(e,e))}function o3(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Ko(i.href),s=t.querySelector(Kc(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Pc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,yn(s);return}s=t.ownerDocument||t,i=$S(i),(a=Fi.get(a))&&Q0(i,a),s=s.createElement("link"),yn(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Rn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Pc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Wd=0;function l3(e,t){return e.stylesheets&&e.count===0&&Xd(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Xd(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&Wd===0&&(Wd=62500*TC());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xd(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Wd?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function nM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xd(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Pc(){this.count--,nM(this)}function c3(){this.imgCount--,nM(this)}var bh=null;function Xd(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bh=new Map,t.forEach(u3,e),bh=null,Pc.call(e))}function u3(e,t){if(!(t.state.loading&4)){var n=bh.get(e);if(n)var i=n.get(null);else{n=new Map,bh.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Pc.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Jo={$$typeof:va,Provider:null,Consumer:null,_currentValue:Rr,_currentValue2:Rr,_threadCount:0};function d3(e,t,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bm(0),this.hiddenUpdates=bm(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function iM(e,t,n,i,a,s,r,o,l,c,h,f){return e=new d3(e,t,n,r,l,c,h,f,o),t=1,s===!0&&(t|=24),s=ai(3,null,null,t),e.current=s,s.stateNode=e,t=y0(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},S0(s),e}function aM(e){return e?(e=To,e):To}function sM(e,t,n,i,a,s){a=aM(a),i.context===null?i.context=a:i.pendingContext=a,i=Bs(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Fs(e,i,t),n!==null&&(si(n,e,t),pc(n,e,t))}function i_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function tv(e,t){i_(e,t),(e=e.alternate)&&i_(e,t)}function rM(e){if(e.tag===13||e.tag===31){var t=Xr(e,67108864);t!==null&&si(t,e,67108864),tv(e,67108864)}}function a_(e){if(e.tag===13||e.tag===31){var t=_i();t=o0(t);var n=Xr(e,t);n!==null&&si(n,e,t),tv(e,t)}}var jo=!0;function h3(e,t,n,i){var a=Xt.T;Xt.T=null;var s=ye.p;try{ye.p=2,ev(e,t,n,i)}finally{ye.p=s,Xt.T=a}}function f3(e,t,n,i){var a=Xt.T;Xt.T=null;var s=ye.p;try{ye.p=8,ev(e,t,n,i)}finally{ye.p=s,Xt.T=a}}function ev(e,t,n,i){if(jo){var a=n0(i);if(a===null)Vm(e,t,i,_h,n),s_(e,i);else if(m3(a,e,t,n,i))i.stopPropagation();else if(s_(e,i),t&4&&-1<p3.indexOf(e)){for(;a!==null;){var s=tl(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=wr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-bi(r);o.entanglements[1]|=l,r&=~l}Ea(s),(xe&6)===0&&(mh=xi()+500,Zc(0,!1))}}break;case 31:case 13:o=Xr(s,2),o!==null&&si(o,s,2),kh(),tv(s,2)}if(s=n0(i),s===null&&Vm(e,t,i,_h,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else Vm(e,t,i,null,n)}}function n0(e){return e=u0(e),nv(e)}var _h=null;function nv(e){if(_h=null,e=Ar(e),e!==null){var t=Bc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=d_(t),e!==null)return e;e=null}else if(n===31){if(e=h_(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return _h=e,null}function oM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(CT()){case x_:return 2;case y_:return 8;case Jd:case RT:return 32;case b_:return 268435456;default:return 32}default:return 32}}var i0=!1,Ws=null,Xs=null,Ys=null,kc=new Map,zc=new Map,Ns=[],p3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function s_(e,t){switch(e){case"focusin":case"focusout":Ws=null;break;case"dragenter":case"dragleave":Xs=null;break;case"mouseover":case"mouseout":Ys=null;break;case"pointerover":case"pointerout":kc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":zc.delete(t.pointerId)}}function ic(e,t,n,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=tl(t),t!==null&&rM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function m3(e,t,n,i,a){switch(t){case"focusin":return Ws=ic(Ws,e,t,n,i,a),!0;case"dragenter":return Xs=ic(Xs,e,t,n,i,a),!0;case"mouseover":return Ys=ic(Ys,e,t,n,i,a),!0;case"pointerover":var s=a.pointerId;return kc.set(s,ic(kc.get(s)||null,e,t,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,zc.set(s,ic(zc.get(s)||null,e,t,n,i,a)),!0}return!1}function lM(e){var t=Ar(e.target);if(t!==null){var n=Bc(t);if(n!==null){if(t=n.tag,t===13){if(t=d_(n),t!==null){e.blockedOn=t,Dy(e.priority,function(){a_(n)});return}}else if(t===31){if(t=h_(n),t!==null){e.blockedOn=t,Dy(e.priority,function(){a_(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yd(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);rg=i,n.target.dispatchEvent(i),rg=null}else return t=tl(n),t!==null&&rM(t),e.blockedOn=n,!1;t.shift()}return!0}function r_(e,t,n){Yd(e)&&n.delete(t)}function g3(){i0=!1,Ws!==null&&Yd(Ws)&&(Ws=null),Xs!==null&&Yd(Xs)&&(Xs=null),Ys!==null&&Yd(Ys)&&(Ys=null),kc.forEach(r_),zc.forEach(r_)}function Td(e,t){e.blockedOn===t&&(e.blockedOn=null,i0||(i0=!0,fn.unstable_scheduleCallback(fn.unstable_NormalPriority,g3)))}var Ad=null;function o_(e){Ad!==e&&(Ad=e,fn.unstable_scheduleCallback(fn.unstable_NormalPriority,function(){Ad===e&&(Ad=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(nv(i||n)===null)continue;break}var s=tl(n);s!==null&&(e.splice(t,3),t-=3,Sg(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Qo(e){function t(l){return Td(l,e)}Ws!==null&&Td(Ws,e),Xs!==null&&Td(Xs,e),Ys!==null&&Td(Ys,e),kc.forEach(t),zc.forEach(t);for(var n=0;n<Ns.length;n++){var i=Ns[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ns.length&&(n=Ns[0],n.blockedOn===null);)lM(n),n.blockedOn===null&&Ns.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[oi]||null;if(typeof s=="function")r||o_(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[oi]||null)o=r.formAction;else if(nv(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),o_(n)}}}function cM(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function iv(e){this._internalRoot=e}Fh.prototype.render=iv.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(ot(409));var n=t.current,i=_i();sM(n,i,e,t,null,null)};Fh.prototype.unmount=iv.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;sM(e.current,2,null,e,null,null),kh(),t[$o]=null}};function Fh(e){this._internalRoot=e}Fh.prototype.unstable_scheduleHydration=function(e){if(e){var t=T_();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ns.length&&t!==0&&t<Ns[n].priority;n++);Ns.splice(n,0,e),n===0&&lM(e)}};var l_=c_.version;if(l_!=="19.3.1")throw Error(ot(527,l_,"19.3.1"));ye.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ot(188)):(e=Object.keys(e).join(","),Error(ot(268,e)));return e=vT(t),e=e!==null?f_(e):null,e=e===null?null:e.stateNode,e};var v3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ac=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ac.isDisabled&&ac.supportsFiber))try{Fc=ac.inject(v3),yi=ac}catch{}var ac;Hh.createRoot=function(e,t){if(!u_(e))throw Error(ot(299));var n=!1,i="",a=V1,s=W1,r=X1;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=iM(e,1,!1,null,null,n,i,null,a,s,r,cM),e[$o]=t.current,Z0(e),new iv(t)};Hh.hydrateRoot=function(e,t,n){if(!u_(e))throw Error(ot(299));var i=!1,a="",s=V1,r=W1,o=X1,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=iM(e,1,!0,t,n??null,i,a,l,s,r,o,cM),t.context=aM(null),n=t.current,i=_i(),i=o0(i),a=Bs(i),a.callback=null,Fs(n,a,i),n=i,t.current.lanes=n,Gc(t,n),Ea(t),e[$o]=t.current,Z0(e),new Fh(t)};Hh.version="19.3.1"});var fM=Yi((yI,hM)=>{"use strict";function dM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dM)}catch(e){console.error(e)}}dM(),hM.exports=uM()});function mM(e){return rl.find(t=>t.id===e)}function Gh(e){return rl.find(t=>t.wd===e)}function gM(e){return e.blocks.reduce((t,n)=>t+n.items.length,0)}var wi,Dn,pM,rl,av=Fa(()=>{wi="~2 min rest",Dn="60-90 s rest",pM="1 min rest",rl=[{id:"mon-push",wd:1,short:"Mon",title:"Push",focus:"Chest focus",blocks:[{items:[{id:"flat-bench",name:"DB or Smith flat bench",sets:3,lo:5,hi:8,rest:wi}]},{items:[{id:"smith-incline",name:"Smith incline press",sets:3,lo:8,hi:12,rest:wi}]},{items:[{id:"db-fly",name:"DB fly",sets:2,lo:12,hi:15,rest:Dn}]},{items:[{id:"db-ohp",name:"DB overhead press",sets:2,lo:5,hi:8,rest:wi}]},{superset:!0,items:[{id:"db-lateral-raise",name:"DB lateral raise",sets:3,lo:15,hi:20,rest:Dn},{id:"db-oh-triceps",name:"Seated DB overhead triceps extension",sets:3,lo:12,hi:15,rest:Dn}]},{items:[{id:"db-kickback",name:"DB kickback",sets:2,lo:12,hi:15,rest:Dn}]}]},{id:"tue-legs-a",wd:2,short:"Tue",title:"Legs A",focus:"Quad focus",blocks:[{items:[{id:"smith-squat",name:"Smith squat",sets:4,lo:5,hi:8,rest:wi}]},{items:[{id:"leg-extension",name:"Leg extension",sets:3,lo:12,hi:15,rest:Dn}]},{items:[{id:"db-rdl",name:"DB Romanian deadlift",sets:3,lo:8,hi:12,rest:wi}]},{items:[{id:"leg-curl",name:"Leg curl",sets:2,lo:12,hi:15,rest:Dn}]},{superset:!0,items:[{id:"calf-raise",name:"Calf raise",sets:3,lo:18,hi:20,rest:pM,note:"Pause at the top and bottom"},{id:"wrist-curl",name:"Wrist curl",sets:3,lo:10,hi:20,rest:Dn,note:"Light weight, full range"}]}]},{id:"wed-pull",wd:3,short:"Wed",title:"Pull",focus:"Back + biceps",blocks:[{items:[{id:"cs-db-row",name:"Chest-supported DB row",sets:3,lo:8,hi:12,rest:wi}]},{items:[{id:"lat-pulldown",name:"Lat pulldown",sets:3,lo:8,hi:12,rest:wi}]},{items:[{id:"db-rear-delt-fly",name:"DB rear delt fly",sets:3,lo:15,hi:20,rest:Dn}]},{items:[{id:"db-curl",name:"DB curl",sets:3,lo:6,hi:8,rest:wi}]},{items:[{id:"hammer-curl",name:"Hammer curl",sets:2,lo:12,hi:15,rest:Dn}]},{items:[{id:"smith-shrug",name:"Smith shrug",sets:2,lo:10,hi:15,rest:Dn}]}]},{id:"thu-legs-b",wd:4,short:"Thu",title:"Legs B",focus:"Hamstring focus",blocks:[{items:[{id:"smith-rdl",name:"Smith RDL",sets:3,lo:8,hi:12,rest:wi}]},{items:[{id:"bulgarian",name:"Bulgarian split squat",sets:3,lo:8,hi:12,rest:wi,unit:"per leg"}]},{items:[{id:"leg-curl",name:"Leg curl",sets:3,lo:12,hi:15,rest:Dn}]},{items:[{id:"leg-extension",name:"Leg extension",sets:3,lo:12,hi:15,rest:Dn}]},{superset:!0,items:[{id:"calf-raise",name:"Calf raise",sets:3,lo:18,hi:20,rest:pM,note:"Pause at the top and bottom"},{id:"wrist-curl",name:"Wrist curl",sets:3,lo:10,hi:20,rest:Dn,note:"Light weight, full range"}]}]},{id:"fri-upper",wd:5,short:"Fri",title:"Upper",focus:"Chest + arms",blocks:[{items:[{id:"incline-db-press",name:"Incline DB press",sets:3,lo:6,hi:10,rest:wi}]},{items:[{id:"db-fly",name:"DB fly",sets:2,lo:12,hi:15,rest:Dn}]},{superset:!0,items:[{id:"lat-pulldown",name:"Lat pulldown",sets:2,lo:8,hi:12,rest:wi},{id:"one-arm-row",name:"One-arm DB row",sets:2,lo:8,hi:12,rest:wi,unit:"per arm"}]},{items:[{id:"db-lateral-raise",name:"DB lateral raise",sets:2,lo:15,hi:20,rest:Dn}]},{superset:!0,items:[{id:"incline-curl",name:"Incline or preacher curl",sets:3,lo:12,hi:15,rest:Dn},{id:"db-skull-crusher",name:"DB skull crusher",sets:3,lo:12,hi:15,rest:Dn}]}]}]});var xM=Yi(Vh=>{"use strict";var x3=Symbol.for("react.transitional.element"),y3=Symbol.for("react.fragment");function vM(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:x3,type:e,key:i,ref:t!==void 0?t:null,props:n}}Vh.Fragment=y3;Vh.jsx=vM;Vh.jsxs=vM});var Ei=Yi((SI,yM)=>{"use strict";yM.exports=xM()});function Wh(e){return typeof e=="number"&&isFinite(e)?e:null}function MM(){try{let e=localStorage.getItem(sv);if(!e)return[];let t=JSON.parse(e),n=Array.isArray(t)?t:t&&Array.isArray(t.sessions)?t.sessions:[],i=[];return n.forEach(a=>{if(!a||typeof a.date!="string"||!Array.isArray(a.exercises))return;let s=[];a.exercises.forEach(r=>{if(!r||typeof r.id!="string"||!Array.isArray(r.sets))return;let o=[];r.sets.forEach(l=>{let c=Wh(l&&l.r);c!==null&&c>0&&o.push({w:Wh(l.w),r:c})}),o.length&&s.push({id:r.id,name:String(r.name||r.id),sets:o})}),i.push({id:String(a.id||"w"+i.length),date:a.date,dayId:String(a.dayId||""),title:String(a.title||"Workout"),startedAt:Wh(a.startedAt)||0,finishedAt:Wh(a.finishedAt)||0,exercises:s})}),i}catch{return[]}}function wM(e){try{if(e.length===0&&localStorage.getItem(sv)===null)return;localStorage.setItem(sv,JSON.stringify({v:1,sessions:e}))}catch{}}function EM(){try{let e=localStorage.getItem(rv);if(!e)return null;let t=JSON.parse(e);return!t||typeof t.date!="string"||!Array.isArray(t.exercises)||!t.exercises.length?null:t}catch{return null}}function TM(e){try{e?localStorage.setItem(rv,JSON.stringify(e)):localStorage.removeItem(rv)}catch{}}function AM(e){let t=e.split("-").map(n=>parseInt(n,10));return new Date(t[0],t[1]-1,t[2])}function ol(e){return AM(e).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function _3(e){return e===null||e===0?"BW":(Number.isInteger(e)?String(e):e.toFixed(1))+" lb"}function Yh(e){return _3(e.w)+" \xD7 "+e.r}function bM(e){return"Last: "+Yh(e)}function tr(e){return e.date+"|"+String(e.finishedAt).padStart(15,"0")}function ov(e,t,n){let i=[];return e.slice().sort((a,s)=>tr(a)<tr(s)?1:-1).forEach(a=>{if(n&&a.date>n)return;let s=a.exercises.find(r=>r.id===t);s&&s.sets.length&&i.push({session:a,ex:s})}),i}function CM(e,t){let n=e.w||0,i=t.w||0;return n>i||n===i&&e.r>t.r}function RM(e){let t=null;return e.forEach(n=>{n.ex.sets.forEach(i=>{(!t||CM(i,t.set))&&(t={set:i,date:n.session.date})})}),t}function lv(e){let t=parseFloat(e.w),n=parseInt(e.r,10);return{w:isFinite(t)&&t>0?t:null,r:isFinite(n)&&n>0?n:0}}function NM(e){return e.exercises.reduce((t,n)=>t+n.rows.filter(i=>lv(i).r>0).length,0)}function DM(e,t){let n=mM(e);if(!n)return null;let i=[];return n.blocks.forEach((a,s)=>{a.items.forEach(r=>{i.push({id:r.id,name:r.name,group:s,ss:!!a.superset,sets:r.sets,lo:r.lo,hi:r.hi,rest:r.rest,unit:r.unit,note:r.note,rows:Array.from({length:r.sets},()=>({w:"",r:""}))})})}),{date:t,dayId:e,title:n.short+" "+n.title,startedAt:Date.now(),exercises:i}}function S3(e){let t=[];return e.exercises.forEach(n=>{let i=[];n.rows.forEach(a=>{let s=lv(a);s.r>0&&i.push({w:s.w,r:s.r})}),i.length&&t.push({id:n.id,name:n.name,sets:i})}),{id:"w"+Date.now().toString(36),date:e.date,dayId:e.dayId,title:e.title,startedAt:e.startedAt,finishedAt:Date.now(),exercises:t}}function ll({children:e,size:t=22}){return(0,H.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e})}function _M({size:e=22}){return(0,H.jsx)(ll,{size:e,children:(0,H.jsx)("path",{d:"M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round"})})}function M3({size:e=22}){return(0,H.jsxs)(ll,{size:e,children:[(0,H.jsx)("circle",{cx:"12",cy:"12",r:"8.4",stroke:"currentColor",strokeWidth:"1.9"}),(0,H.jsx)("path",{d:"M8.4 12.4l2.6 2.6 4.8-5.2",stroke:"currentColor",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}function w3({size:e=22}){return(0,H.jsx)(ll,{size:e,children:(0,H.jsx)("path",{d:"M5 19V11M12 19V5M19 19v-6",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function E3({size:e=18}){return(0,H.jsxs)(ll,{size:e,children:[(0,H.jsx)("circle",{cx:"12",cy:"12",r:"8.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,H.jsx)("path",{d:"M12 7.6V12l3 1.9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Xh(){return(0,H.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,H.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function T3({size:e=14}){return(0,H.jsx)(ll,{size:e,children:(0,H.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function SM({size:e=12}){return(0,H.jsx)(ll,{size:e,children:(0,H.jsx)("path",{d:"M12 19V6M6.5 11.5L12 6l5.5 5.5",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function LM(e){let t=e.sessions.slice().sort((i,a)=>tr(i)<tr(a)?1:-1)[0],n=e.draft?NM(e.draft):0;return(0,H.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Gym",children:[(0,H.jsx)("div",{className:"handle"}),(0,H.jsxs)("div",{className:"sheet-head",children:[(0,H.jsxs)("div",{children:[(0,H.jsx)("h2",{className:"sheet-title",children:"Gym"}),(0,H.jsxs)("p",{className:"wk-sub",children:[e.dateLabel," \xB7 ",e.done?"Checked off":"Not done yet"]})]}),(0,H.jsx)("button",{className:"sheet-close",onClick:e.onClose,children:"Done"})]}),(0,H.jsxs)("div",{className:"rows",children:[e.draft?(0,H.jsxs)("button",{className:"row wk-row-main",onClick:e.onResume,children:[(0,H.jsx)("span",{className:"wk-ico",children:(0,H.jsx)(_M,{})}),(0,H.jsxs)("span",{className:"row-label",children:["Resume ",e.draft.title,(0,H.jsxs)("span",{className:"row-note",children:[n," ",n===1?"set":"sets"," logged so far"]})]}),(0,H.jsx)(Xh,{})]}):null,(0,H.jsxs)("button",{className:"row"+(e.draft?"":" wk-row-main"),onClick:e.onLog,children:[(0,H.jsx)("span",{className:"wk-ico",children:(0,H.jsx)(_M,{})}),(0,H.jsxs)("span",{className:"row-label",children:["Log workout",(0,H.jsx)("span",{className:"row-note",children:t?"Last: "+t.title+", "+ol(t.date):"Pick the day, then track sets and reps"})]}),(0,H.jsx)(Xh,{})]}),(0,H.jsxs)("button",{className:"row",onClick:e.onToggle,children:[(0,H.jsx)("span",{className:"wk-ico plain",children:(0,H.jsx)(M3,{})}),(0,H.jsxs)("span",{className:"row-label",children:[e.done?"Mark Gym not done":"Check off without logging",(0,H.jsx)("span",{className:"row-note",children:e.done?"Undo the check-off for this day":"Just tick Gym, no sets or reps"})]})]}),(0,H.jsxs)("button",{className:"row",onClick:e.onHistory,children:[(0,H.jsx)("span",{className:"wk-ico plain",children:(0,H.jsx)(w3,{})}),(0,H.jsxs)("span",{className:"row-label",children:["Progress and history",(0,H.jsx)("span",{className:"row-note",children:"Best sets and past sessions"})]}),(0,H.jsx)(Xh,{})]})]})]})}function UM(e){let t=AM(e.date).getDay(),n=Gh(t),i=!n,a=n?n.id:rl[0].id,[s,r]=(0,as.useState)(a),o=l=>{let c=e.sessions.filter(h=>h.dayId===l.id).sort((h,f)=>tr(h)<tr(f)?1:-1)[0];return c?" \xB7 Last "+ol(c.date):""};return(0,H.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Pick the day",children:[(0,H.jsx)("div",{className:"handle"}),(0,H.jsxs)("div",{className:"sheet-head",children:[(0,H.jsxs)("div",{children:[(0,H.jsx)("h2",{className:"sheet-title",children:"Which day is it?"}),(0,H.jsx)("p",{className:"wk-sub",children:i?"It's the weekend, so Monday is up next":"Today's workout is picked for you"})]}),(0,H.jsx)("button",{className:"sheet-close",onClick:e.onBack,children:"Back"})]}),(0,H.jsx)("div",{className:"rows",role:"radiogroup","aria-label":"Workout day",children:rl.map(l=>{let c=s===l.id,h=!!n&&n.id===l.id;return(0,H.jsxs)("button",{className:"row wk-day"+(c?" on":""),role:"radio","aria-checked":c,onClick:()=>r(l.id),children:[(0,H.jsx)("span",{className:"wk-badge",children:l.short}),(0,H.jsxs)("span",{className:"row-label",children:[l.title,h?(0,H.jsx)("span",{className:"wk-today",children:"Today"}):null,(0,H.jsxs)("span",{className:"row-note",children:[l.focus," \xB7 ",gM(l)," exercises",o(l)]})]}),(0,H.jsx)("span",{className:"wk-radio"+(c?" on":""),"aria-hidden":"true"})]},l.id)})}),(0,H.jsx)("button",{className:"wk-go",onClick:()=>e.onStart(s),children:e.draft&&e.draft.dayId!==s?"Start fresh workout":"Start workout"}),e.draft?(0,H.jsxs)("p",{className:"wk-fine",children:["Starting a new one replaces your saved in-progress ",e.draft.title,"."]}):null]})}function OM(e){let t=(0,as.useMemo)(()=>ov(e.sessions,e.exId),[e.sessions,e.exId]),n=RM(t),i=t.slice(0,10).reverse(),a=i.map(c=>{let h=Math.max(...c.ex.sets.map(u=>u.w||0)),f=Math.max(...c.ex.sets.map(u=>u.r));return{v:h>0?h:f,date:c.session.date}}),s=Math.max(1,...a.map(c=>c.v)),r=Math.min(...a.map(c=>c.v)),o=c=>s===r?40:16+(c-r)/(s-r)*38,l=i.some(c=>c.ex.sets.some(h=>(h.w||0)>0));return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("div",{className:"backdrop",onClick:e.onClose}),(0,H.jsxs)("div",{className:"sheet",role:"dialog","aria-label":e.name+" history",children:[(0,H.jsx)("div",{className:"handle"}),(0,H.jsxs)("div",{className:"sheet-head",children:[(0,H.jsx)("h2",{className:"sheet-title",style:{fontSize:20},children:e.name}),(0,H.jsx)("button",{className:"sheet-close",onClick:e.onClose,children:"Done"})]}),t.length===0?(0,H.jsx)("div",{className:"empty",children:"Nothing logged for this one yet. Your numbers show up here after your first session."}):(0,H.jsxs)("div",{className:"wk-hist-body",children:[(0,H.jsxs)("div",{className:"wk-stats",children:[(0,H.jsxs)("div",{className:"wk-stat best",children:[(0,H.jsx)("b",{children:n?Yh(n.set):"-"}),(0,H.jsx)("span",{children:"Best set"})]}),(0,H.jsxs)("div",{className:"wk-stat",children:[(0,H.jsx)("b",{children:t.length}),(0,H.jsx)("span",{children:t.length===1?"Session":"Sessions"})]}),(0,H.jsxs)("div",{className:"wk-stat",children:[(0,H.jsx)("b",{children:ol(t[0].session.date).replace(/^\w+, /,"")}),(0,H.jsx)("span",{children:"Last done"})]})]}),a.length>1?(0,H.jsx)("div",{className:"wk-spark","aria-label":l?"Top weight per session":"Top reps per session",children:a.map((c,h)=>(0,H.jsx)("div",{className:"wk-bar-col",children:(0,H.jsx)("div",{className:"wk-sbar"+(h===a.length-1?" now":""),style:{height:o(c.v)}})},h))}):null,a.length>1?(0,H.jsx)("p",{className:"wk-spark-note",children:l?"Top weight per session":"Top reps per session"}):null,(0,H.jsx)("div",{className:"wk-hist-list",children:t.map(c=>(0,H.jsxs)("div",{className:"wk-hist-item",children:[(0,H.jsxs)("div",{className:"wk-hist-top",children:[(0,H.jsx)("span",{children:ol(c.session.date)}),(0,H.jsx)("span",{className:"wk-hist-title",children:c.session.title})]}),(0,H.jsx)("div",{className:"wk-chips",children:c.ex.sets.map((h,f)=>(0,H.jsx)("span",{className:"wk-chip"+(n&&h===n.set?" best":""),children:Yh(h)},f))})]},c.session.id))})]})]})]})}function A3(e){let{draft:t,setDraft:n,sessions:i}=e,[a,s]=(0,as.useState)(null),[r,o]=(0,as.useState)(!1),l=NM(t),c=t.exercises.reduce((d,m)=>d+m.sets,0),h=c>0?Math.min(100,l/c*100):0,f=(d,m)=>{n(x=>x&&{...x,exercises:x.exercises.map((b,E)=>E===d?m(b):b)})},u=(d,m,x)=>{f(d,b=>({...b,rows:b.rows.map((E,T)=>T===m?{...E,...x}:E)}))},p=d=>{f(d,m=>{let x=m.rows[m.rows.length-1];return{...m,rows:m.rows.concat([{w:x?x.w:"",r:""}])}})},v=(d,m)=>{f(d,x=>x.rows.length<=1?x:{...x,rows:x.rows.filter((b,E)=>E!==m)})},S=[];t.exercises.forEach((d,m)=>{let x=S[S.length-1];x&&x.items[0].ex.group===d.group?x.items.push({ex:d,idx:m}):S.push({ss:d.ss,items:[{ex:d,idx:m}]})});let y=(d,m,x)=>{let b=ov(i,d.id,t.date),E=b.length?b[0].ex:null,T=!!E&&E.sets.length>0&&E.sets.every(R=>R.r>=d.hi),g=E?Math.max(...E.sets.map(R=>R.w||0)):0,_=0,L=d.rows.map((R,I)=>{let z=E?E.sets[I]||E.sets[E.sets.length-1]:null,W=lv(R),O=W.r>0,q=!!z&&O&&CM({w:W.w,r:W.r},z);return q&&(_+=1),{row:R,ri:I,ls:z,filled:O,beat:q}});return(0,H.jsxs)("div",{className:"wk-card",children:[(0,H.jsxs)("div",{className:"wk-card-head",children:[(0,H.jsxs)("div",{className:"wk-card-title",children:[x?(0,H.jsx)("span",{className:"wk-tag",children:x}):null,(0,H.jsx)("h3",{children:d.name})]}),(0,H.jsx)("button",{className:"wk-hist-btn","aria-label":"History for "+d.name,onClick:()=>s({id:d.id,name:d.name}),children:(0,H.jsx)(E3,{})})]}),(0,H.jsxs)("div",{className:"wk-meta",children:[(0,H.jsxs)("span",{className:"wk-pill goal",children:[d.sets," \xD7 ",d.lo===d.hi?d.lo:d.lo+"-"+d.hi,d.unit?" "+d.unit:""]}),(0,H.jsx)("span",{className:"wk-pill",children:d.rest}),_>0?(0,H.jsxs)("span",{className:"wk-pill beat",children:[(0,H.jsx)(SM,{})," ",_," beat last time"]}):null]}),d.note?(0,H.jsx)("p",{className:"wk-note",children:d.note}):null,T?(0,H.jsxs)("p",{className:"wk-hint",children:["You hit ",d.hi," reps on every set last time. Add weight today",g>0?", try "+(g+b3)+" lb":"","."]}):null,(0,H.jsxs)("div",{className:"wk-grid wk-grid-head","aria-hidden":"true",children:[(0,H.jsx)("span",{children:"Set"}),(0,H.jsx)("span",{children:"Last time"}),(0,H.jsx)("span",{children:"Lb"}),(0,H.jsx)("span",{children:"Reps"}),(0,H.jsx)("span",{})]}),L.map(({row:R,ri:I,ls:z,filled:W,beat:O})=>(0,H.jsxs)("div",{className:"wk-grid wk-set"+(O?" beat":"")+(W?" filled":""),children:[(0,H.jsx)("span",{className:"wk-n",children:O?(0,H.jsx)(SM,{size:13}):I+1}),z?(0,H.jsx)("button",{className:"wk-last","aria-label":bM(z)+", set "+(I+1)+", tap to copy",onClick:()=>u(m,I,{w:z.w?String(z.w):"",r:String(z.r)}),children:bM(z)}):(0,H.jsx)("span",{className:"wk-last none",children:"First time"}),(0,H.jsx)("input",{className:"wk-in",inputMode:"decimal","aria-label":d.name+" set "+(I+1)+" weight in pounds",placeholder:z&&z.w?String(z.w):"0",value:R.w,onChange:q=>u(m,I,{w:q.target.value.replace(/[^0-9.]/g,"").slice(0,6)})}),(0,H.jsx)("input",{className:"wk-in",inputMode:"numeric","aria-label":d.name+" set "+(I+1)+" reps",placeholder:String(z?z.r:d.hi),value:R.r,onChange:q=>u(m,I,{r:q.target.value.replace(/[^0-9]/g,"").slice(0,3)})}),(0,H.jsx)("button",{className:"wk-x","aria-label":"Remove set "+(I+1)+" of "+d.name,onClick:()=>v(m,I),disabled:d.rows.length<=1,children:"\xD7"})]},I)),(0,H.jsxs)("button",{className:"wk-add",onClick:()=>p(m),children:[(0,H.jsx)(T3,{})," Add set"]})]},d.id+m)};return(0,H.jsxs)("div",{className:"wk-screen",role:"dialog","aria-label":"Log "+t.title,children:[(0,H.jsxs)("div",{className:"wk-top",children:[(0,H.jsx)("button",{className:"wk-back",onClick:e.onClose,children:"Close"}),(0,H.jsxs)("div",{className:"wk-top-mid",children:[(0,H.jsx)("h2",{children:t.title}),(0,H.jsxs)("p",{children:[ol(t.date)," \xB7 ",l," of ",c," sets"]})]}),(0,H.jsx)("span",{style:{width:62}})]}),(0,H.jsx)("div",{className:"wk-progress",children:(0,H.jsx)("span",{style:{width:h+"%"}})}),(0,H.jsxs)("div",{className:"wk-scroll",children:[S.map((d,m)=>d.ss?(0,H.jsxs)("div",{className:"wk-ss",children:[(0,H.jsx)("p",{className:"wk-ss-label",children:"Superset \xB7 one set of A, then one of B"}),d.items.map((x,b)=>y(x.ex,x.idx,b===0?"A":"B"))]},m):d.items.map(x=>y(x.ex,x.idx))),(0,H.jsx)("p",{className:"wk-fine",style:{marginTop:6},children:"Close saves where you are. Finish adds it to your history and checks off Gym."}),(0,H.jsx)("button",{className:"ghost-btn",onClick:()=>{r?e.onDiscard():o(!0)},children:r?"Tap again to discard this workout":"Discard workout"}),(0,H.jsx)("div",{style:{height:92}})]}),(0,H.jsx)("div",{className:"wk-bar",children:(0,H.jsx)("button",{className:"wk-go",disabled:l===0,onClick:()=>e.onFinish(S3(t)),children:l===0?"Log a set to finish":"Finish workout \xB7 "+l+(l===1?" set":" sets")})}),a?(0,H.jsx)(OM,{exId:a.id,name:a.name,sessions:i,onClose:()=>s(null)}):null]})}function C3(e){let[t,n]=(0,as.useState)("ex"),[i,a]=(0,as.useState)(null),s=(0,as.useMemo)(()=>{let o=new Map;rl.forEach(c=>c.blocks.forEach(h=>h.items.forEach(f=>o.set(f.id,f.name)))),e.sessions.forEach(c=>c.exercises.forEach(h=>o.set(h.id,o.get(h.id)||h.name)));let l=Array.from(o.entries()).map(([c,h])=>{let f=ov(e.sessions,c);return{id:c,name:h,count:f.length,best:RM(f),last:f.length?f[0].session.date:""}});return l.sort((c,h)=>c.count>0&&h.count===0?-1:c.count===0&&h.count>0||c.last<h.last?1:c.last>h.last?-1:c.name.localeCompare(h.name)),l},[e.sessions]),r=e.sessions.slice().sort((o,l)=>tr(o)<tr(l)?1:-1);return(0,H.jsxs)("div",{className:"wk-screen",role:"dialog","aria-label":"Progress and history",children:[(0,H.jsxs)("div",{className:"wk-top",children:[(0,H.jsx)("button",{className:"wk-back",onClick:e.onClose,children:"Close"}),(0,H.jsxs)("div",{className:"wk-top-mid",children:[(0,H.jsx)("h2",{children:"Progress"}),(0,H.jsxs)("p",{children:[r.length," ",r.length===1?"session":"sessions"," logged"]})]}),(0,H.jsx)("span",{style:{width:62}})]}),(0,H.jsxs)("div",{className:"wk-seg",role:"tablist",children:[(0,H.jsx)("button",{className:t==="ex"?"on":"",role:"tab","aria-selected":t==="ex",onClick:()=>n("ex"),children:"Exercises"}),(0,H.jsx)("button",{className:t==="sess"?"on":"",role:"tab","aria-selected":t==="sess",onClick:()=>n("sess"),children:"Sessions"})]}),(0,H.jsxs)("div",{className:"wk-scroll",children:[t==="ex"?(0,H.jsx)("div",{className:"rows",style:{overflow:"visible"},children:s.map(o=>(0,H.jsxs)("button",{className:"row",onClick:()=>a({id:o.id,name:o.name}),children:[(0,H.jsxs)("span",{className:"row-label",children:[o.name,(0,H.jsx)("span",{className:"row-note",children:o.count>0?"Best "+(o.best?Yh(o.best.set):"")+" \xB7 "+o.count+(o.count===1?" session":" sessions"):"Not logged yet"})]}),(0,H.jsx)(Xh,{})]},o.id))}):r.length===0?(0,H.jsx)("div",{className:"empty",children:"No sessions yet. Log your first workout and it shows up here."}):r.map(o=>(0,H.jsxs)("div",{className:"wk-card",children:[(0,H.jsxs)("div",{className:"wk-hist-top",style:{marginBottom:8},children:[(0,H.jsx)("b",{style:{fontSize:17},children:o.title}),(0,H.jsx)("span",{children:ol(o.date)})]}),o.exercises.map(l=>(0,H.jsxs)("p",{className:"wk-sess-line",children:[(0,H.jsx)("span",{children:l.name}),(0,H.jsx)("span",{children:l.sets.map(c=>(c.w?c.w:"BW")+"\xD7"+c.r).join("  ")})]},l.id))]},o.id)),(0,H.jsx)("div",{style:{height:30}})]}),i?(0,H.jsx)(OM,{exId:i.id,name:i.name,sessions:e.sessions,onClose:()=>a(null)}):null]})}function IM(e){return e.mode==="history"?(0,H.jsx)(C3,{sessions:e.sessions,onClose:e.onClose}):e.draft?(0,H.jsx)(A3,{draft:e.draft,setDraft:e.setDraft,sessions:e.sessions,onFinish:e.onFinish,onClose:e.onClose,onDiscard:e.onDiscard}):null}var as,H,sv,rv,b3,PM,kM=Fa(()=>{as=un(Ha());av();H=un(Ei()),sv="habits-v2-workouts",rv="habits-v2-workout-draft",b3=5;PM=`
.wk-sub { margin: 3px 0 0; font-size: 14px; font-weight: 500; color: var(--text-2); }
.wk-ico {
  width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(61,207,122,.18); color: #3DCF7A;
}
.wk-ico.plain { background: var(--card-2); color: var(--text-2); }
.row.wk-row-main { border-color: rgba(61,207,122,.4); background: linear-gradient(180deg, rgba(61,207,122,.12) 0%, var(--card) 100%); }
.wk-badge {
  width: 48px; height: 48px; border-radius: 15px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--card-2); color: var(--text-2);
  font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
}
.wk-day.on { border-color: rgba(61,207,122,.6); background: linear-gradient(180deg, rgba(61,207,122,.12) 0%, var(--card) 100%); }
.wk-day.on .wk-badge { background: rgba(61,207,122,.2); color: #3DCF7A; }
.wk-today {
  margin-left: 8px; padding: 2px 8px; border-radius: 99px;
  font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
  background: rgba(61,207,122,.18); color: #3DCF7A; vertical-align: 2px;
}
.wk-radio {
  width: 24px; height: 24px; border-radius: 99px; flex-shrink: 0;
  border: 2px solid rgba(255,255,255,.22);
}
.wk-radio.on { border: 7px solid #3DCF7A; }
.wk-go {
  width: 100%; height: 52px; margin-top: 14px; flex-shrink: 0;
  border-radius: 16px; background: #3DCF7A; color: #0B0C0E;
  font-size: 17px; font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.25);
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
.wk-progress span { display: block; height: 100%; border-radius: 99px; background: #3DCF7A; transition: width 360ms var(--ease); }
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
.wk-pill.goal { background: rgba(61,207,122,.14); color: #3DCF7A; }
.wk-pill.beat { background: rgba(61,207,122,.2); color: #3DCF7A; }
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
.wk-set.filled .wk-n { background: rgba(61,207,122,.18); color: #3DCF7A; }
.wk-set.beat .wk-n { background: #3DCF7A; color: #0B0C0E; }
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
.wk-set.beat .wk-in { border-color: rgba(61,207,122,.55); background: rgba(61,207,122,.08); }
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
.wk-sbar { width: 100%; border-radius: 6px 6px 3px 3px; background: rgba(61,207,122,.35); }
.wk-sbar.now { background: #3DCF7A; }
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
`});function li(e){let t=typeof e=="number"?e:parseFloat(e);return isFinite(t)&&t>=0?t:0}function WM(e){return e==="breakfast"||e==="lunch"||e==="dinner"||e==="snack"}function XM(){try{let e=localStorage.getItem(uv);if(!e)return{};let t=JSON.parse(e),n=t&&t.log&&typeof t.log=="object"?t.log:{},i={};return Object.keys(n).forEach(a=>{let s=Array.isArray(n[a])?n[a]:[],r=[];s.forEach(o=>{!o||!WM(o.slot)||r.push({id:String(o.id||"f"+r.length),slot:o.slot,name:String(o.name||"Food"),qty:li(o.qty)||1,presetId:o.presetId?String(o.presetId):void 0,est:!!o.est,custom:!!o.custom,cal:li(o.cal),p:li(o.p),c:li(o.c),f:li(o.f),at:li(o.at)})}),r.length&&(i[a]=r)}),i}catch{return{}}}function YM(e){try{if(Object.keys(e).length===0&&localStorage.getItem(uv)===null)return;localStorage.setItem(uv,JSON.stringify({v:1,log:e}))}catch{}}function qM(){try{let e=localStorage.getItem(GM);if(e===null)return zM.map(a=>({...a,slots:a.slots.slice()}));let t=JSON.parse(e),n=Array.isArray(t)?t:t&&Array.isArray(t.presets)?t.presets:[],i=[];return n.forEach(a=>{if(!a||typeof a.name!="string")return;let s=Array.isArray(a.slots)?a.slots.filter(WM):[];i.push({id:String(a.id||"p"+i.length),name:a.name,slots:s.length?s:["snack"],cal:li(a.cal),p:li(a.p),c:li(a.c),f:li(a.f),est:!!a.est})}),i}catch{return zM.map(e=>({...e,slots:e.slots.slice()}))}}function ZM(e){try{localStorage.setItem(GM,JSON.stringify({v:1,presets:e}))}catch{}}function KM(){try{let e=localStorage.getItem(VM);if(!e)return{...Ta};let t=JSON.parse(e);return{cal:li(t.cal)||Ta.cal,p:li(t.p)||Ta.p,c:li(t.c)||Ta.c,f:li(t.f)||Ta.f}}catch{return{...Ta}}}function JM(e){try{localStorage.setItem(VM,JSON.stringify({v:1,...e}))}catch{}}function qh(){return"f"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}function R3(e){let t=e.split("-").map(n=>parseInt(n,10));return new Date(t[0],t[1]-1,t[2])}function dv(e){return R3(e).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function Zh(e){let t={cal:0,p:0,c:0,f:0};return e.forEach(n=>{t.cal+=n.cal*n.qty,t.p+=n.p*n.qty,t.c+=n.c*n.qty,t.f+=n.f*n.qty}),t}function BM(e,t=1){return Xe(e.cal*t)+" cal \xB7 "+Xe(e.p*t)+" P \xB7 "+Xe(e.c*t)+" C \xB7 "+Xe(e.f*t)+" F"}function We(e){let t=parseFloat(e);return isFinite(t)&&t>=0?t:0}function N3(e){let[t,n]=(0,ce.useState)(0),i=(0,ce.useRef)(0);return(0,ce.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){n(e),i.current=e;return}let s=i.current,r=performance.now(),o=0,l=c=>{let h=Math.min(1,(c-r)/700),f=s+(e-s)*(1-Math.pow(1-h,3));n(f),i.current=f,h<1&&(o=requestAnimationFrame(l))};return o=requestAnimationFrame(l),()=>cancelAnimationFrame(o)},[e]),t}function ss({children:e,size:t=22}){return(0,D.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e})}function D3({slot:e}){return e==="breakfast"?(0,D.jsxs)(ss,{children:[(0,D.jsx)("circle",{cx:"12",cy:"13",r:"3.6",stroke:"currentColor",strokeWidth:"2"}),(0,D.jsx)("path",{d:"M12 5.2v2M5.4 8.4l1.4 1.4M18.6 8.4l-1.4 1.4M3.6 14.6h2M18.4 14.6h2M4 19h16",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):e==="lunch"?(0,D.jsxs)(ss,{children:[(0,D.jsx)("path",{d:"M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),(0,D.jsx)("path",{d:"M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}):e==="dinner"?(0,D.jsx)(ss,{children:(0,D.jsx)("path",{d:"M19 14.6A7.4 7.4 0 0 1 9.4 5a7.4 7.4 0 1 0 9.6 9.6z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"})}):(0,D.jsx)(ss,{children:(0,D.jsx)("path",{d:"M13 3.6L6.4 13h4.8l-.8 7.4L17.6 11h-4.8l.2-7.4z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"})})}function jM(){return(0,D.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,D.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function cv({size:e=14}){return(0,D.jsx)(ss,{size:e,children:(0,D.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round"})})}function QM({size:e=14}){return(0,D.jsx)(ss,{size:e,children:(0,D.jsx)("path",{d:"M5.5 12.8l4.2 4.2L18.8 7.6",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function L3(){return(0,D.jsxs)(ss,{size:19,children:[(0,D.jsx)("circle",{cx:"12",cy:"12",r:"8.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,D.jsx)("path",{d:"M12 7.6V12l3 1.9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})]})}function U3(){return(0,D.jsxs)(ss,{size:19,children:[(0,D.jsx)("path",{d:"M5 8h9M18 8h1M5 16h1M10 16h9",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round"}),(0,D.jsx)("circle",{cx:"16",cy:"8",r:"2.2",stroke:"currentColor",strokeWidth:"1.9"}),(0,D.jsx)("circle",{cx:"8",cy:"16",r:"2.2",stroke:"currentColor",strokeWidth:"1.9"})]})}function O3(){return(0,D.jsx)(ss,{size:16,children:(0,D.jsx)("path",{d:"M14.2 5.2l4.6 4.6M5 19l1.7-6.4L16.6 3.7a2.2 2.2 0 0 1 3.1 0l.6.6a2.2 2.2 0 0 1 0 3.1L10.4 17.3 5 19z",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"})})}function FM(e){let a=2*Math.PI*60,s=e.target>0?e.value/e.target:0,[r,o]=(0,ce.useState)(!1);(0,ce.useEffect)(()=>{let u=window.setTimeout(()=>o(!0),60);return()=>window.clearTimeout(u)},[]);let l=s>1&&e.label==="Calories",c=a*Math.min(1,Math.max(0,r?s:0)),h=N3(e.value),f=s>=1&&e.label==="Protein";return(0,D.jsxs)("div",{className:"fd-ring-col",children:[(0,D.jsxs)("div",{className:"fd-ring"+(f?" hit":""),role:"img","aria-label":e.label+" "+Xe(e.value)+" of "+Xe(e.target)+" "+e.unit,children:[(0,D.jsxs)("svg",{width:132,height:132,viewBox:"0 0 132 132","aria-hidden":"true",children:[(0,D.jsx)("circle",{cx:132/2,cy:132/2,r:60,fill:"none",stroke:"rgba(255,255,255,.08)",strokeWidth:12}),(0,D.jsx)("circle",{cx:132/2,cy:132/2,r:60,fill:"none",stroke:l?"#FF7A73":e.color,strokeWidth:12,strokeLinecap:"round",strokeDasharray:c+" "+(a-c),style:{transition:"stroke-dasharray 900ms cubic-bezier(.22,.9,.28,1)"},transform:"rotate(-90 "+132/2+" "+132/2+")"})]}),(0,D.jsxs)("div",{className:"fd-ring-mid",children:[(0,D.jsx)("b",{style:{color:l?"#FF7A73":e.color},children:Xe(h)}),(0,D.jsxs)("span",{children:["of ",Xe(e.target)]})]})]}),(0,D.jsxs)("p",{className:"fd-ring-label",children:[e.label," ",(0,D.jsx)("em",{children:e.unit})]})]})}function HM(e){let t=e.target>0?Math.min(100,e.value/e.target*100):0;return(0,D.jsxs)("div",{className:"fd-mini",children:[(0,D.jsxs)("div",{className:"fd-mini-top",children:[(0,D.jsx)("span",{children:e.label}),(0,D.jsxs)("b",{children:[Xe(e.value)," ",(0,D.jsxs)("i",{children:["/ ",Xe(e.target)," g"]})]})]}),(0,D.jsx)("div",{className:"fd-mini-bar",children:(0,D.jsx)("span",{style:{width:t+"%",background:e.color}})})]})}function I3(e){let t=jc.find(u=>u.id===e.slot).label,[n,i]=(0,ce.useState)({}),[a,s]=(0,ce.useState)(null),[r,o]=(0,ce.useState)(!1),l=e.presets.filter(u=>u.slots.includes(e.slot)),c=e.presets.filter(u=>!u.slots.includes(e.slot)),h=Zh(e.entries);(0,ce.useEffect)(()=>{if(!a)return;let u=window.setTimeout(()=>s(null),1100);return()=>window.clearTimeout(u)},[a]);let f=u=>{let p=n[u.id]||1;return(0,D.jsxs)("div",{className:"fd-preset"+(a===u.id?" flash":""),children:[(0,D.jsxs)("div",{className:"fd-preset-main",children:[(0,D.jsxs)("div",{className:"fd-preset-name",children:[(0,D.jsx)("b",{children:u.name}),u.est?(0,D.jsx)("span",{className:"fd-est",children:"estimate \xB7 edit"}):null]}),(0,D.jsx)("p",{children:BM(u)})]}),(0,D.jsxs)("div",{className:"fd-preset-act",children:[(0,D.jsxs)("div",{className:"fd-step",role:"group","aria-label":"Servings of "+u.name,children:[(0,D.jsx)("button",{"aria-label":"Fewer servings of "+u.name,disabled:p<=1,onClick:()=>i(v=>({...v,[u.id]:Math.max(1,p-1)})),children:"\u2212"}),(0,D.jsx)("span",{"aria-live":"polite",children:p}),(0,D.jsx)("button",{"aria-label":"More servings of "+u.name,disabled:p>=20,onClick:()=>i(v=>({...v,[u.id]:Math.min(20,p+1)})),children:"+"})]}),(0,D.jsx)("button",{className:"fd-log","aria-label":"Log "+(p>1?p+" \xD7 ":"")+u.name,onClick:()=>{e.onLog(u,e.slot,p),s(u.id),i(v=>({...v,[u.id]:1}))},children:a===u.id?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(QM,{})," Logged"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(cv,{})," Log",p>1?" "+Xe(u.cal*p):""]})}),(0,D.jsx)("button",{className:"fd-edit","aria-label":"Edit "+u.name,onClick:()=>e.onEdit(u),children:(0,D.jsx)(O3,{})})]})]},u.id)};return(0,D.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":t,children:[(0,D.jsx)("div",{className:"handle"}),(0,D.jsxs)("div",{className:"sheet-head",children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("h2",{className:"sheet-title",children:t}),(0,D.jsx)("p",{className:"fd-sub",children:e.entries.length?Xe(h.cal)+" cal \xB7 "+Xe(h.p)+" g protein":"Nothing logged yet"})]}),(0,D.jsx)("button",{className:"sheet-close",onClick:e.onClose,children:"Done"})]}),(0,D.jsxs)("div",{className:"fd-body",children:[(0,D.jsxs)("div",{className:"fd-strip","aria-label":"Day so far",children:[(0,D.jsxs)("span",{children:[(0,D.jsx)("b",{children:Xe(e.dayTotal.cal)})," / ",Xe(e.targets.cal)," cal"]}),(0,D.jsxs)("span",{children:[(0,D.jsx)("b",{children:Xe(e.dayTotal.p)})," / ",Xe(e.targets.p)," g protein"]})]}),e.entries.length?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("p",{className:"fd-label",children:"Logged"}),(0,D.jsx)("div",{className:"fd-logged",children:e.entries.map(u=>(0,D.jsxs)("div",{className:"fd-item",children:[(0,D.jsxs)("div",{className:"fd-item-main",children:[(0,D.jsxs)("b",{children:[u.name,u.qty!==1?(0,D.jsxs)("em",{children:[" \xD7 ",u.qty]}):null]}),(0,D.jsxs)("p",{children:[BM(u,u.qty),u.est?" \xB7 est.":""]})]}),(0,D.jsx)("button",{className:"fd-x","aria-label":"Remove "+u.name,onClick:()=>e.onRemove(u.id),children:"\xD7"})]},u.id))})]}):null,(0,D.jsx)("p",{className:"fd-label",children:"Quick add"}),l.length?l.map(f):(0,D.jsxs)("div",{className:"fd-empty",children:[(0,D.jsxs)("p",{children:["No ",t.toLowerCase()," meals saved yet."]}),(0,D.jsx)("span",{children:"Save one and it's a single tap from now on."}),(0,D.jsxs)("button",{className:"fd-soft",onClick:e.onCreate,children:[(0,D.jsx)(cv,{})," Create a ",t.toLowerCase()," meal"]})]}),c.length?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("button",{className:"fd-link",onClick:()=>o(u=>!u),"aria-expanded":r,children:r?"Hide other meals":"Other meals ("+c.length+")"}),r?c.map(f):null]}):null,(0,D.jsxs)("div",{className:"fd-foot",children:[(0,D.jsxs)("button",{onClick:e.onCreate,children:[(0,D.jsx)(cv,{})," Create meal"]}),(0,D.jsx)("button",{onClick:e.onCustom,children:"Log custom food"})]}),e.slot!=="snack"&&e.entries.length===0?(0,D.jsx)("button",{className:"ghost-btn",onClick:e.onToggleEaten,children:e.eaten?"Unmark as eaten":"Ate this, skip logging"}):null]})]})}function P3(e){let t=e.initial,[n,i]=(0,ce.useState)(t?t.name:""),[a,s]=(0,ce.useState)(t?t.slots:[e.defaultSlot]),[r,o]=(0,ce.useState)(t?String(t.cal):""),[l,c]=(0,ce.useState)(t?String(t.p):""),[h,f]=(0,ce.useState)(t?String(t.c):""),[u,p]=(0,ce.useState)(t?String(t.f):""),[v,S]=(0,ce.useState)(t?!!t.est:!1),[y,d]=(0,ce.useState)(!1),m=Math.round(We(l)*4+We(h)*4+We(u)*9),x=r.trim()!==""?We(r):m,b=n.trim()!==""&&a.length>0&&(x>0||We(l)>0),E=T=>s(g=>g.includes(T)?g.filter(_=>_!==T):g.concat([T]));return(0,D.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":t?"Edit meal":"Create meal",children:[(0,D.jsx)("div",{className:"handle"}),(0,D.jsxs)("div",{className:"sheet-head",children:[(0,D.jsx)("h2",{className:"sheet-title",children:t?"Edit meal":"Create meal"}),(0,D.jsx)("button",{className:"sheet-close",onClick:e.onBack,children:"Cancel"})]}),(0,D.jsxs)("div",{className:"fd-body",children:[t&&t.est?(0,D.jsx)("p",{className:"fd-note",children:"These numbers are a placeholder estimate. Put in the real ones when you have them."}):null,(0,D.jsx)("label",{className:"fd-label",htmlFor:"fd-name",children:"Name"}),(0,D.jsx)("input",{id:"fd-name",className:"field",placeholder:"Chicken burrito bowl",value:n,onChange:T=>i(T.target.value)}),(0,D.jsx)("p",{className:"fd-label",children:"Shows up under"}),(0,D.jsx)("div",{className:"fd-chips",role:"group","aria-label":"Meal slots",children:jc.map(T=>(0,D.jsx)("button",{className:a.includes(T.id)?"on":"","aria-pressed":a.includes(T.id),onClick:()=>E(T.id),children:T.label},T.id))}),(0,D.jsx)("p",{className:"fd-label",children:"Per serving"}),(0,D.jsxs)("div",{className:"fd-grid",children:[(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Calories"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Calories",placeholder:m>0?"~"+m:"0",value:r,onChange:T=>o(T.target.value.replace(/[^0-9.]/g,"").slice(0,6))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Protein g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Protein grams",placeholder:"0",value:l,onChange:T=>c(T.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Carbs g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Carbs grams",placeholder:"0",value:h,onChange:T=>f(T.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Fat g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Fat grams",placeholder:"0",value:u,onChange:T=>p(T.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]})]}),(0,D.jsxs)("button",{className:"fd-toggle",role:"switch","aria-checked":v,onClick:()=>S(T=>!T),children:[(0,D.jsxs)("span",{children:["Numbers are an estimate",(0,D.jsx)("i",{children:'Keeps an "estimate" tag on it until you edit'})]}),(0,D.jsx)("span",{className:"fd-sw"+(v?" on":""),"aria-hidden":"true"})]}),(0,D.jsx)("button",{className:"fd-go",disabled:!b,onClick:()=>e.onSave({id:t?t.id:"p"+qh(),name:n.trim(),slots:a,cal:Math.round(x),p:We(l),c:We(h),f:We(u),est:v}),children:t?"Save changes":"Save meal"}),t?(0,D.jsx)("button",{className:"ghost-btn",onClick:()=>{y?e.onDelete(t.id):d(!0)},children:y?"Tap again to delete this meal":"Delete meal"}):null]})]})}function k3(e){let[t,n]=(0,ce.useState)(""),[i,a]=(0,ce.useState)(e.defaultSlot),[s,r]=(0,ce.useState)(""),[o,l]=(0,ce.useState)(""),[c,h]=(0,ce.useState)(""),[f,u]=(0,ce.useState)(""),[p,v]=(0,ce.useState)(!1),S=Math.round(We(o)*4+We(c)*4+We(f)*9),y=s.trim()!==""?We(s):S,d=y>0||We(o)>0;return(0,D.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Log custom food",children:[(0,D.jsx)("div",{className:"handle"}),(0,D.jsxs)("div",{className:"sheet-head",children:[(0,D.jsx)("h2",{className:"sheet-title",children:"Custom food"}),(0,D.jsx)("button",{className:"sheet-close",onClick:e.onBack,children:"Cancel"})]}),(0,D.jsxs)("div",{className:"fd-body",children:[(0,D.jsxs)("label",{className:"fd-label",htmlFor:"fd-cname",children:["What was it? ",(0,D.jsx)("i",{children:"(optional)"})]}),(0,D.jsx)("input",{id:"fd-cname",className:"field",placeholder:"Chipotle bowl",value:t,onChange:m=>n(m.target.value)}),(0,D.jsx)("p",{className:"fd-label",children:"Meal"}),(0,D.jsx)("div",{className:"fd-chips",role:"group","aria-label":"Meal",children:jc.map(m=>(0,D.jsx)("button",{className:i===m.id?"on":"","aria-pressed":i===m.id,onClick:()=>a(m.id),children:m.label},m.id))}),(0,D.jsx)("p",{className:"fd-label",children:"Macros"}),(0,D.jsxs)("div",{className:"fd-grid",children:[(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Calories"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Calories",placeholder:S>0?"~"+S:"0",value:s,onChange:m=>r(m.target.value.replace(/[^0-9.]/g,"").slice(0,6))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Protein g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Protein grams",placeholder:"0",value:o,onChange:m=>l(m.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Carbs g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Carbs grams",placeholder:"0",value:c,onChange:m=>h(m.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Fat g"}),(0,D.jsx)("input",{className:"field",inputMode:"decimal","aria-label":"Fat grams",placeholder:"0",value:f,onChange:m=>u(m.target.value.replace(/[^0-9.]/g,"").slice(0,5))})]})]}),(0,D.jsxs)("button",{className:"fd-toggle",role:"switch","aria-checked":p,onClick:()=>v(m=>!m),children:[(0,D.jsxs)("span",{children:["Also save as a meal",(0,D.jsx)("i",{children:"One tap next time"})]}),(0,D.jsx)("span",{className:"fd-sw"+(p?" on":""),"aria-hidden":"true"})]}),(0,D.jsxs)("button",{className:"fd-go",disabled:!d,onClick:()=>e.onAdd({slot:i,name:t.trim()||"Custom food",qty:1,cal:Math.round(y),p:We(o),c:We(c),f:We(f),custom:!0},p),children:["Add to ",jc.find(m=>m.id===i).label.toLowerCase()]})]})]})}function z3(e){let[t,n]=(0,ce.useState)(String(e.targets.cal)),[i,a]=(0,ce.useState)(String(e.targets.p)),[s,r]=(0,ce.useState)(String(e.targets.c)),[o,l]=(0,ce.useState)(String(e.targets.f)),c=We(t)>0&&We(i)>0&&We(s)>0&&We(o)>0;return(0,D.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Daily targets",children:[(0,D.jsx)("div",{className:"handle"}),(0,D.jsxs)("div",{className:"sheet-head",children:[(0,D.jsx)("h2",{className:"sheet-title",children:"Daily targets"}),(0,D.jsx)("button",{className:"sheet-close",onClick:e.onBack,children:"Cancel"})]}),(0,D.jsxs)("div",{className:"fd-body",children:[(0,D.jsx)("p",{className:"fd-note",style:{marginTop:0},children:"Calories and protein are the goals. Carbs and fat are just soft guides."}),(0,D.jsxs)("div",{className:"fd-grid",children:[(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Calories"}),(0,D.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Calories target",value:t,onChange:h=>n(h.target.value.replace(/[^0-9]/g,"").slice(0,5))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Protein g"}),(0,D.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Protein target",value:i,onChange:h=>a(h.target.value.replace(/[^0-9]/g,"").slice(0,4))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Carbs g (guide)"}),(0,D.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Carbs target",value:s,onChange:h=>r(h.target.value.replace(/[^0-9]/g,"").slice(0,4))})]}),(0,D.jsxs)("label",{children:[(0,D.jsx)("span",{children:"Fat g (guide)"}),(0,D.jsx)("input",{className:"field",inputMode:"numeric","aria-label":"Fat target",value:o,onChange:h=>l(h.target.value.replace(/[^0-9]/g,"").slice(0,4))})]})]}),(0,D.jsx)("button",{className:"fd-go",disabled:!c,onClick:()=>e.onSave({cal:We(t),p:We(i),c:We(s),f:We(o)}),children:"Save targets"}),(0,D.jsx)("button",{className:"ghost-btn",onClick:()=>{n(String(Ta.cal)),a(String(Ta.p)),r(String(Ta.c)),l(String(Ta.f))},children:"Reset to defaults"})]})]})}function B3(e){let t=Object.keys(e.log).filter(n=>e.log[n].length).sort().reverse();return(0,D.jsxs)("div",{className:"sheet fd-sheet",role:"dialog","aria-label":"Food history",children:[(0,D.jsx)("div",{className:"handle"}),(0,D.jsxs)("div",{className:"sheet-head",children:[(0,D.jsx)("h2",{className:"sheet-title",children:"Food history"}),(0,D.jsx)("button",{className:"sheet-close",onClick:e.onBack,children:"Done"})]}),(0,D.jsx)("div",{className:"fd-body",children:t.length===0?(0,D.jsx)("div",{className:"empty",children:"Nothing logged yet. Each day you log shows up here with its totals."}):(0,D.jsx)("div",{className:"rows",style:{overflow:"visible"},children:t.map(n=>{let i=Zh(e.log[n]),a=i.p>=e.targets.p;return(0,D.jsxs)("button",{className:"row",onClick:()=>e.onPick(n),children:[(0,D.jsxs)("span",{className:"row-label",children:[n===e.todayKey?"Today":dv(n),(0,D.jsxs)("span",{className:"row-note",children:[Xe(i.cal)," cal \xB7 ",Xe(i.p)," g protein \xB7 ",e.log[n].length," ",e.log[n].length===1?"item":"items"]})]}),a?(0,D.jsx)("span",{className:"fd-hit",children:"Protein goal"}):null,(0,D.jsx)(jM,{})]},n)})})})]})}function $M(e){let[t,n]=(0,ce.useState)(e.date),[i,a]=(0,ce.useState)(null),[s,r]=(0,ce.useState)("");(0,ce.useEffect)(()=>{if(!s)return;let d=window.setTimeout(()=>r(""),1600);return()=>window.clearTimeout(d)},[s]);let o=e.log[t]||[],l=(0,ce.useMemo)(()=>Zh(o),[o]),c=e.days[t]&&e.days[t].cook||{breakfast:!1,lunch:!1,dinner:!1},h=c.breakfast&&c.lunch&&c.dinner,f=e.targets,u=Math.round(f.cal-l.cal),p=Math.round(f.p-l.p),v=t!==e.todayKey,S=(d,m,x)=>{e.onLog(t,{id:"e"+qh(),slot:m,name:d.name,qty:x,presetId:d.id,est:!!d.est,cal:d.cal,p:d.p,c:d.c,f:d.f,at:Date.now()})},y=(d,m)=>{e.setPresets(x=>x.some(b=>b.id===d.id)?x.map(b=>b.id===d.id?d:b):x.concat([d])),r("Meal saved"),a(m?{k:"slot",slot:m}:null)};return(0,D.jsxs)("div",{className:"fd-screen",role:"dialog","aria-label":"Food",children:[(0,D.jsxs)("div",{className:"fd-top",children:[(0,D.jsx)("button",{className:"fd-back",onClick:e.onClose,children:"Close"}),(0,D.jsxs)("div",{className:"fd-top-mid",children:[(0,D.jsx)("h2",{children:"Food"}),(0,D.jsx)("p",{children:v?dv(t):"Today"})]}),(0,D.jsxs)("div",{className:"fd-top-r",children:[(0,D.jsx)("button",{className:"fd-icon","aria-label":"Food history",onClick:()=>a({k:"history"}),children:(0,D.jsx)(L3,{})}),(0,D.jsx)("button",{className:"fd-icon","aria-label":"Daily targets",onClick:()=>a({k:"targets"}),children:(0,D.jsx)(U3,{})})]})]}),(0,D.jsxs)("div",{className:"fd-scroll",children:[v?(0,D.jsxs)("button",{className:"fd-pastbar",onClick:()=>n(e.todayKey),children:["Viewing ",dv(t),(0,D.jsx)("span",{children:"Back to today"})]}):null,(0,D.jsxs)("div",{className:"fd-hero",children:[(0,D.jsxs)("div",{className:"fd-rings",children:[(0,D.jsx)(FM,{value:l.cal,target:f.cal,color:"#E8A03D",label:"Calories",unit:"cal"}),(0,D.jsx)(FM,{value:l.p,target:f.p,color:"#3DCF7A",label:"Protein",unit:"g"})]}),(0,D.jsxs)("p",{className:"fd-status",children:[u>=0?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("b",{children:Xe(u)})," cal left"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("b",{className:"over",children:Xe(-u)})," cal over"]}),(0,D.jsx)("span",{children:" \xB7 "}),p>0?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)("b",{children:[Xe(p)," g"]})," protein to go"]}):(0,D.jsx)("b",{className:"good",children:"Protein goal hit"})]}),(0,D.jsxs)("div",{className:"fd-minis",children:[(0,D.jsx)(HM,{label:"Carbs",value:l.c,target:f.c,color:"#8B84F0"}),(0,D.jsx)(HM,{label:"Fat",value:l.f,target:f.f,color:"#D4B15A"})]})]}),(0,D.jsx)("div",{className:"fd-slots",children:jc.map(d=>{let m=o.filter(T=>T.slot===d.id),x=Zh(m),b=d.id!=="snack"&&c[d.id],E=m.map(T=>T.qty!==1?T.name+" \xD7 "+T.qty:T.name).join(", ");return(0,D.jsxs)("button",{className:"row fd-slot"+(m.length||b?" has":""),onClick:()=>a({k:"slot",slot:d.id}),children:[(0,D.jsx)("span",{className:"fd-slot-ico",children:(0,D.jsx)(D3,{slot:d.id})}),(0,D.jsxs)("span",{className:"row-label",children:[d.label,(0,D.jsx)("span",{className:"row-note fd-clip",children:m.length?E:b?"Marked as eaten":"Tap to add"})]}),m.length?(0,D.jsxs)("span",{className:"fd-slot-num",children:[(0,D.jsx)("b",{children:Xe(x.cal)})," cal",(0,D.jsxs)("i",{children:[Xe(x.p)," g P"]})]}):b?(0,D.jsx)("span",{className:"fd-eaten",children:(0,D.jsx)(QM,{size:13})}):null,(0,D.jsx)(jM,{})]},d.id)})}),(0,D.jsx)("button",{className:"ghost-btn",onClick:()=>e.onAllMeals(t,!h),children:h?"Uncheck meals":"Check off meals without logging"}),(0,D.jsx)("p",{className:"fd-fine",children:"Logging breakfast, lunch and dinner checks them off for the Food habit."}),(0,D.jsx)("div",{style:{height:30}})]}),i?(0,D.jsx)("div",{className:"backdrop",onClick:()=>a(null)}):null,i&&i.k==="slot"?(0,D.jsx)(I3,{slot:i.slot,entries:o.filter(d=>d.slot===i.slot),dayTotal:l,targets:f,presets:e.presets,eaten:i.slot!=="snack"&&c[i.slot],onLog:S,onRemove:d=>e.onRemove(t,d),onToggleEaten:()=>e.onToggleSlot(t,i.slot,!c[i.slot]),onCreate:()=>a({k:"meal",edit:null,slot:i.slot,back:i.slot}),onCustom:()=>a({k:"custom",slot:i.slot}),onEdit:d=>a({k:"meal",edit:d,slot:i.slot,back:i.slot}),onClose:()=>a(null)}):null,i&&i.k==="meal"?(0,D.jsx)(P3,{initial:i.edit,defaultSlot:i.slot,onSave:d=>y(d,i.back),onDelete:d=>{e.setPresets(m=>m.filter(x=>x.id!==d)),r("Meal deleted"),a(i.back?{k:"slot",slot:i.back}:null)},onBack:()=>a(i.back?{k:"slot",slot:i.back}:null)}):null,i&&i.k==="custom"?(0,D.jsx)(k3,{defaultSlot:i.slot,onBack:()=>a({k:"slot",slot:i.slot}),onAdd:(d,m)=>{e.onLog(t,{...d,id:"e"+qh(),at:Date.now()}),m&&e.setPresets(x=>x.concat([{id:"p"+qh(),name:d.name,slots:[d.slot],cal:d.cal,p:d.p,c:d.c,f:d.f,est:!1}])),r(m?"Logged and saved as a meal":"Logged"),a({k:"slot",slot:d.slot})}}):null,i&&i.k==="targets"?(0,D.jsx)(z3,{targets:f,onBack:()=>a(null),onSave:d=>{e.setTargets(d),r("Targets saved"),a(null)}}):null,i&&i.k==="history"?(0,D.jsx)(B3,{log:e.log,targets:f,todayKey:e.todayKey,onBack:()=>a(null),onPick:d=>{n(d),a(null)}}):null,s?(0,D.jsx)("div",{className:"fd-toast",children:s}):null]})}var ce,D,uv,GM,VM,jc,Ta,zM,Xe,tw,ew=Fa(()=>{ce=un(Ha()),D=un(Ei()),uv="habits-v2-food",GM="habits-v2-food-presets",VM="habits-v2-food-targets",jc=[{id:"breakfast",label:"Breakfast"},{id:"lunch",label:"Lunch"},{id:"dinner",label:"Dinner"},{id:"snack",label:"Snack"}],Ta={cal:2550,p:185,c:300,f:70},zM=[{id:"seed-protein-bar",name:"Protein bar",slots:["breakfast"],cal:200,p:20,c:22,f:8,est:!0},{id:"seed-costco-chicken",name:"Costco frozen chicken",slots:["lunch"],cal:140,p:26,c:0,f:3,est:!0},{id:"seed-protein-shake",name:"Protein shake",slots:["snack"],cal:160,p:30,c:5,f:3,est:!0}];Xe=e=>Math.round(e).toLocaleString("en-US");tw=`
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
.fd-ring.hit { filter: drop-shadow(0 0 12px rgba(61,207,122,.45)); }
.fd-ring-mid { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.fd-ring-mid b { font-size: 28px; font-weight: 700; letter-spacing: -.04em; font-variant-numeric: tabular-nums; line-height: 1; }
.fd-ring-mid span { margin-top: 4px; font-size: 12px; font-weight: 500; color: var(--text-2); }
.fd-ring-label { margin: 8px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--text-2); }
.fd-ring-label em { font-style: normal; color: var(--text-3); letter-spacing: .04em; }
.fd-status { margin: 14px 0 0; text-align: center; font-size: 14px; font-weight: 500; color: var(--text-2); }
.fd-status b { color: var(--text); font-weight: 700; font-variant-numeric: tabular-nums; }
.fd-status b.over { color: #FF7A73; }
.fd-status b.good { color: #3DCF7A; }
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
.fd-slot-num i { display: block; font-style: normal; font-size: 12px; color: #3DCF7A; font-weight: 600; margin-top: 1px; }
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
.fd-item { display: flex; align-items: center; gap: 8px; padding: 10px 6px 10px 14px; border-radius: 16px; background: rgba(61,207,122,.08); border: 1px solid rgba(61,207,122,.25); }
.fd-item-main { flex: 1; min-width: 0; }
.fd-item-main b { font-size: 16px; font-weight: 650; }
.fd-item-main b em { font-style: normal; color: #3DCF7A; }
.fd-item-main p { margin: 2px 0 0; font-size: 12px; font-weight: 500; color: var(--text-2); font-variant-numeric: tabular-nums; }
.fd-x { width: 38px; height: 38px; border-radius: 12px; color: var(--text-2); font-size: 22px; line-height: 1; flex-shrink: 0; }
.fd-x:active { background: var(--card-2); }
.fd-preset { display: flex; flex-direction: column; gap: 10px; padding: 12px 12px 10px 14px; margin-bottom: 8px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); transition: background 240ms var(--ease), border-color 240ms var(--ease); }
.fd-preset.flash { background: rgba(61,207,122,.14); border-color: rgba(61,207,122,.5); }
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
.fd-log { flex: 1; height: 40px; border-radius: 12px; background: #3DCF7A; color: #0B0C0E; font-size: 15px; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 0 14px rgba(61,207,122,.2); }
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
.fd-sw.on { background: #3DCF7A; }
.fd-sw.on::after { transform: translateX(18px); }
.fd-go { width: 100%; height: 52px; margin-top: 16px; border-radius: 16px; background: #3DCF7A; color: #0B0C0E; font-size: 17px; font-weight: 800; box-shadow: 0 0 18px rgba(61,207,122,.25); flex-shrink: 0; }
.fd-go:active { transform: scale(.97); }
.fd-go:disabled { background: var(--card-2); color: var(--text-3); box-shadow: none; transform: none; }
.fd-hit { padding: 3px 9px; border-radius: 99px; background: rgba(61,207,122,.16); color: #3DCF7A; font-size: 11px; font-weight: 700; letter-spacing: .04em; white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .fd-screen, .fd-toast { animation: none !important; }
  .fd-mini-bar span, .fd-sw, .fd-sw::after, .fd-preset { transition: none !important; }
}
`});function F3(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function H3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ru(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function r2(){let e=ru("canvas");return e.style.display="block",e}function fx(...e){let t="THREE."+e.shift();El?El("log",t,...e):console.log(t,...e)}function o2(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Wt(...e){e=o2(e);let t="THREE."+e.shift();if(El)El("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Yt(...e){e=o2(e);let t="THREE."+e.shift();if(El)El("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nu(...e){let t=e.join(" ");t in nw||(nw[t]=!0,Wt(...e))}function l2(e,t,n){return new Promise(function(i,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function Iu(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[e&255]+zn[e>>8&255]+zn[e>>16&255]+zn[e>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[n&63|128]+zn[n>>8&255]+"-"+zn[n>>16&255]+zn[n>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function ue(e,t,n){return Math.max(t,Math.min(n,e))}function G3(e,t){return(e%t+t)%t}function fv(e,t,n){return(1-n)*e+n*t}function u2(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function px(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V3(e,t){if(t.constructor===Float32Array)return e;let n=px(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function W3(e,t){if(t.constructor===Float32Array)return e;let n=px(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function X3(){let e={enabled:!0,workingColorSpace:au,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Se&&(a.r=ds(a.r),a.g=ds(a.g),a.b=ds(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(a.r=Sl(a.r),a.g=Sl(a.g),a.b=Sl(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===vs?su:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[au]:{primaries:t,whitePoint:i,transfer:su,toXYZ:aw,fromXYZ:sw,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:aw,fromXYZ:sw,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),e}function ds(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Sl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function gv(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Rf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}function yv(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function Av(e,t,n,i,a){for(let s=0,r=e.length-3;s<=r;s+=3){Zr.fromArray(e,s);let o=a.x*Math.abs(Zr.x)+a.y*Math.abs(Zr.y)+a.z*Math.abs(Zr.z),l=t.dot(Zr),c=n.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function oR(e,t,n,i,a,s,r,o){let l;if(t.side===$n?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===pr,o),l===null)return null;uf.copy(o),uf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uf);return c<n.near||c>n.far?null:{distance:c,point:uf.clone(),object:e}}function df(e,t,n,i,a,s,r,o,l,c){e.getVertexPosition(o,rf),e.getVertexPosition(l,of),e.getVertexPosition(c,lf);let h=oR(e,t,n,i,rf,of,lf,gw);if(h){let f=new G;rr.getBarycoord(gw,rf,of,lf,f),a&&(h.uv=rr.getInterpolatedAttribute(a,o,l,c,f,new te)),s&&(h.uv1=rr.getInterpolatedAttribute(s,o,l,c,f,new te)),r&&(h.normal=rr.getInterpolatedAttribute(r,o,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};rr.getNormal(rf,of,lf,u.normal),h.face=u,h.barycoord=f}return h}function eo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let a=e[n][i];if(xw(a))a.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(xw(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[n][i]=s}else t[n][i]=a.slice();else t[n][i]=a}}return t}function Hn(e){let t={};for(let n=0;n<e.length;n++){let i=eo(e[n]);for(let a in i)t[a]=i[a]}return t}function xw(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cR(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mx(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}function yl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ff(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function f2(e,t,n,i,a){let s=1-e;return s*s*s*t+3*s*s*e*n+3*s*e*e*i+e*e*e*a}function hR(e,t,n,i,a){let s=1-e;return 3*s*s*(n-t)+6*s*e*(i-n)+3*e*e*(a-i)}function fR(e,t,n,i,a){let s=(e-t)/(a-t);for(let r=0;r<8;r++){let o=f2(s,t,n,i,a)-e;if(Math.abs(o)<1e-10)break;let l=hR(s,t,n,i,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}function yw(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function bw(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function Tw(e,t){return e.distance-t.distance}function Fv(e,t,n,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(a=!1),a===!0&&i===!0){let s=e.children;for(let r=0,o=s.length;r<o;r++)Fv(s[r],t,n,!0)}}function xx(e,t,n,i){let a=SR(i);switch(n){case rx:return e*t;case lx:return e*t/a.components*a.byteLength;case ip:return e*t/a.components*a.byteLength;case mr:return e*t*2/a.components*a.byteLength;case ap:return e*t*2/a.components*a.byteLength;case ox:return e*t*3/a.components*a.byteLength;case oa:return e*t*4/a.components*a.byteLength;case sp:return e*t*4/a.components*a.byteLength;case Ru:case Nu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Du:case Lu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case op:case cp:return Math.max(e,16)*Math.max(t,8)/4;case rp:case lp:return Math.max(e,8)*Math.max(t,8)/2;case up:case dp:case fp:case pp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hp:case Uu:case mp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _p:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Mp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ep:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Tp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ap:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Rp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Np:case Dp:case Lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Up:case Op:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ou:case Ip:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function SR(e){switch(e){case di:case nx:return{byteLength:1,components:1};case zl:case ix:case ra:return{byteLength:2,components:1};case ep:case np:return{byteLength:2,components:4};case aa:case tp:case sa:return{byteLength:4,components:1};case ax:case sx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Aw,Gv,Cw,Au,Rw,Il,pr,$n,Ua,jr,Pl,Vv,Wv,Xv,Nw,Qr,Dw,Lw,Uw,Ow,Iw,Pw,kw,zw,Yv,qv,Bw,Fw,Hw,Gw,Vw,Ww,Xw,Yw,qw,xf,yf,bf,Ml,_f,Sf,Mf,wf,Jf,Zw,Kw,Oa,Zv,Kv,Jv,jv,Qv,$v,tx,ex,$r,kl,jf,Qf,Ef,Ca,Tf,Sn,Jw,Cu,Qn,$f,ms,di,nx,ix,zl,tp,aa,sa,ra,ep,np,to,ax,sx,rx,ox,oa,hs,gs,lx,ip,mr,ap,sp,Ru,Nu,Du,Lu,rp,op,lp,cp,up,dp,hp,fp,pp,Uu,mp,gp,vp,xp,yp,bp,_p,Sp,Mp,wp,Ep,Tp,Ap,Cp,Rp,Np,Dp,Lp,Up,Op,Ou,Ip,iu,Af,gf,Ov,Iv,Pv,kv,jw,Pp,Qw,vs,Jn,au,su,Se,vf,$w,t2,e2,n2,cx,i2,a2,ux,dx,s2,hx,Gi,wl,nw,El,c2,Na,zn,hv,Cf,te,Da,G,pv,iw,Zt,mv,aw,sw,he,cl,Rf,Y3,Tl,q3,vv,ui,Ye,Nf,Ci,ou,Df,Fe,ul,$i,Z3,K3,er,Kh,Ti,rw,ow,fs,Al,J3,lw,dl,rs,Jh,Qc,j3,Q3,cw,uw,dw,hw,$3,hl,xv,Fn,ci,tR,Cl,d2,nr,jh,se,Bn,lu,cu,ta,os,bv,ls,fl,pl,fw,_v,Sv,Mv,wv,Ev,Tv,rr,or,cs,ea,Qh,ml,gl,vl,ir,ar,qr,$c,$h,tf,Zr,ln,ef,eR,Ra,uu,du,nn,nR,tu,Cv,Rl,iR,Hi,Rv,xl,Ai,eu,_n,ia,Nv,aR,sR,na,rR,lr,us,Dv,nf,af,hu,Nl,pw,Kr,sf,mw,rf,of,lf,Lv,cf,gw,uf,Ri,Lf,Jr,lR,hf,cr,vw,Uf,fu,ps,pu,mu,ur,gu,Of,vu,xu,yu,h2,uR,dR,La,If,Dl,Pf,kf,dr,zf,Bf,Ff,Hf,Ni,hr,Gf,Vf,Wf,bu,fr,Xf,Yf,p2,qf,Ll,_u,Uv,_w,Sw,Zf,pf,mf,Aa,Su,sr,Mw,ww,jn,Mu,zv,Ul,wu,bl,_l,Ol,Kf,gx,pR,vx,mR,gR,vR,xR,yR,bR,_R,Bv,Be,TI,Ew,Eu,Tu,Hv,yx=Fa(()=>{Aw=0,Gv=1,Cw=2,Au=1,Rw=2,Il=3,pr=0,$n=1,Ua=2,jr=0,Pl=1,Vv=2,Wv=3,Xv=4,Nw=5,Qr=100,Dw=101,Lw=102,Uw=103,Ow=104,Iw=200,Pw=201,kw=202,zw=203,Yv=204,qv=205,Bw=206,Fw=207,Hw=208,Gw=209,Vw=210,Ww=211,Xw=212,Yw=213,qw=214,xf=0,yf=1,bf=2,Ml=3,_f=4,Sf=5,Mf=6,wf=7,Jf=0,Zw=1,Kw=2,Oa=0,Zv=1,Kv=2,Jv=3,jv=4,Qv=5,$v=6,tx=7,ex=300,$r=301,kl=302,jf=303,Qf=304,Ef=1e3,Ca=1001,Tf=1002,Sn=1003,Jw=1004,Cu=1005,Qn=1006,$f=1007,ms=1008,di=1009,nx=1010,ix=1011,zl=1012,tp=1013,aa=1014,sa=1015,ra=1016,ep=1017,np=1018,to=1020,ax=35902,sx=35899,rx=1021,ox=1022,oa=1023,hs=1026,gs=1027,lx=1028,ip=1029,mr=1030,ap=1031,sp=1033,Ru=33776,Nu=33777,Du=33778,Lu=33779,rp=35840,op=35841,lp=35842,cp=35843,up=36196,dp=37492,hp=37496,fp=37488,pp=37489,Uu=37490,mp=37491,gp=37808,vp=37809,xp=37810,yp=37811,bp=37812,_p=37813,Sp=37814,Mp=37815,wp=37816,Ep=37817,Tp=37818,Ap=37819,Cp=37820,Rp=37821,Np=36492,Dp=36494,Lp=36495,Up=36283,Op=36284,Ou=36285,Ip=36286,iu=2300,Af=2301,gf=2302,Ov=2303,Iv=2400,Pv=2401,kv=2402,jw=3200,Pp=0,Qw=1,vs="",Jn="srgb",au="srgb-linear",su="linear",Se="srgb",vf=7680,$w=519,t2=512,e2=513,n2=514,cx=515,i2=516,a2=517,ux=518,dx=519,s2=35044,hx="300 es",Gi=2e3,wl=2001;nw={},El=null;c2={[xf]:xf,[bf]:Mf,[_f]:_f,[Ml]:Sf,[yf]:yf,[Mf]:bf,[wf]:wf,[Sf]:Ml},Na=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let a=i[t];if(a!==void 0){let s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hv=Math.PI/180,Cf=180/Math.PI;te=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),a=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Da=class{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],f=i[a+3],u=s[r+0],p=s[r+1],v=s[r+2],S=s[r+3];if(f!==S||l!==u||c!==p||h!==v){let y=l*u+c*p+h*v+f*S;y<0&&(u=-u,p=-p,v=-v,S=-S,y=-y);let d=1-o;if(y<.9995){let m=Math.acos(y),x=Math.sin(m);d=Math.sin(d*m)/x,o=Math.sin(o*m)/x,l=l*d+u*o,c=c*d+p*o,h=h*d+v*o,f=f*d+S*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+v*o,f=f*d+S*o;let m=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=m,c*=m,h*=m,f*=m}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,a,s,r){let o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],f=s[r],u=s[r+1],p=s[r+2],v=s[r+3];return t[n]=o*v+h*f+l*p-c*u,t[n+1]=l*v+h*u+c*f-o*p,t[n+2]=c*v+h*p+o*u-l*f,t[n+3]=h*v-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),f=o(s/2),u=l(i/2),p=l(a/2),v=l(s/2);switch(r){case"XYZ":this._x=u*h*f+c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f-u*p*v;break;case"YXZ":this._x=u*h*f+c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f+u*p*v;break;case"ZXY":this._x=u*h*f-c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f-u*p*v;break;case"ZYX":this._x=u*h*f-c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f+u*p*v;break;case"YZX":this._x=u*h*f+c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f-u*p*v;break;case"XZY":this._x=u*h*f-c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f+u*p*v;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(iw.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(iw.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),h=2*(o*n-s*a),f=2*(s*i-r*n);return this.x=n+l*c+r*f-o*h,this.y=i+l*h+o*c-s*f,this.z=a+l*f+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,a=t.y,s=t.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pv.copy(this).projectOnVector(t),this.sub(pv)}reflect(t){return this.sub(pv.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pv=new G,iw=new Da,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c)}set(t,n,i,a,s,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],v=i[8],S=a[0],y=a[3],d=a[6],m=a[1],x=a[4],b=a[7],E=a[2],T=a[5],g=a[8];return s[0]=r*S+o*m+l*E,s[3]=r*y+o*x+l*T,s[6]=r*d+o*b+l*g,s[1]=c*S+h*m+f*E,s[4]=c*y+h*x+f*T,s[7]=c*d+h*b+f*g,s[2]=u*S+p*m+v*E,s[5]=u*y+p*x+v*T,s[8]=u*d+p*b+v*g,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,u=o*l-h*s,p=c*s-r*l,v=n*f+i*u+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=f*S,t[1]=(a*c-h*i)*S,t[2]=(o*i-a*r)*S,t[3]=u*S,t[4]=(h*n-a*l)*S,t[5]=(a*s-o*n)*S,t[6]=p*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*s)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return nu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mv.makeScale(t,n)),this}rotate(t){return nu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mv.makeRotation(-t)),this}translate(t,n){return nu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mv.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mv=new Zt,aw=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sw=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he=X3();Rf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cl===void 0&&(cl=ru("canvas")),cl.width=t.width,cl.height=t.height;let a=cl.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=cl}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ru("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ds(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ds(n[i]/255)*255):n[i]=ds(n[i]);return{data:n,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y3=0,Tl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y3++}),this.uuid=Iu(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(gv(a[r].image)):s.push(gv(a[r]))}else s=gv(a);i.url=s}return n||(t.images[this.uuid]=i),i}};q3=0,vv=new G,ui=class e extends Na{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ca,a=Ca,s=Qn,r=ms,o=oa,l=di,c=e.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=Iu(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vv).x}get height(){return this.source.getSize(vv).y}get depth(){return this.source.getSize(vv).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Wt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let a=this[n];if(a===void 0){Wt(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ex)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ef:t.x=t.x-Math.floor(t.x);break;case Ca:t.x=t.x<0?0:1;break;case Tf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ef:t.y=t.y-Math.floor(t.y);break;case Ca:t.y=t.y<0?0:1;break;case Tf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=ex;ui.DEFAULT_ANISOTROPY=1;Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],v=l[9],S=l[2],y=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(v-y)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(v+y)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,b=(p+1)/2,E=(d+1)/2,T=(h+u)/4,g=(f+S)/4,_=(v+y)/4;return x>b&&x>E?x<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(x),a=T/i,s=g/i):b>E?b<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(b),i=T/a,s=_/a):E<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(E),i=g/s,a=_/s),this.set(i,a,s,n),this}let m=Math.sqrt((y-v)*(y-v)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(y-v)/m,this.y=(f-S)/m,this.z=(u-h)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this.w=ue(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this.w=ue(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nf=class extends Na{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ye(0,0,t,n),this.scissorTest=!1,this.viewport=new Ye(0,0,t,n),this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=new ui({width:t,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let a=Object.assign({},t.textures[n].image);this.textures[n].source=new Tl(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Nf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ou=class extends ui{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Df=class extends ui{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Fe=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,a,s,r,o,l,c,h,f,u,p,v,S,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c,h,f,u,p,v,S,y)}set(t,n,i,a,s,r,o,l,c,h,f,u,p,v,S,y){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=a,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=v,d[11]=S,d[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,a=1/ul.setFromMatrixColumn(t,0).length(),s=1/ul.setFromMatrixColumn(t,1).length(),r=1/ul.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=r*h,p=r*f,v=o*h,S=o*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+v*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=v+p*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,v=c*h,S=c*f;n[0]=u+S*o,n[4]=v*o-p,n[8]=r*c,n[1]=r*f,n[5]=r*h,n[9]=-o,n[2]=p*o-v,n[6]=S+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,v=c*h,S=c*f;n[0]=u-S*o,n[4]=-r*f,n[8]=v+p*o,n[1]=p+v*o,n[5]=r*h,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*h,p=r*f,v=o*h,S=o*f;n[0]=l*h,n[4]=v*c-p,n[8]=u*c+S,n[1]=l*f,n[5]=S*c+u,n[9]=p*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,p=r*c,v=o*l,S=o*c;n[0]=l*h,n[4]=S-u*f,n[8]=v*f+p,n[1]=f,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*f+v,n[10]=u-S*f}else if(t.order==="XZY"){let u=r*l,p=r*c,v=o*l,S=o*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+S,n[5]=r*h,n[9]=p*f-v,n[2]=v*f-p,n[6]=o*h,n[10]=S*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z3,t,K3)}lookAt(t,n,i){let a=this.elements;return Ti.subVectors(t,n),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),er.crossVectors(i,Ti),er.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),er.crossVectors(i,Ti)),er.normalize(),Kh.crossVectors(Ti,er),a[0]=er.x,a[4]=Kh.x,a[8]=Ti.x,a[1]=er.y,a[5]=Kh.y,a[9]=Ti.y,a[2]=er.z,a[6]=Kh.z,a[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],v=i[2],S=i[6],y=i[10],d=i[14],m=i[3],x=i[7],b=i[11],E=i[15],T=a[0],g=a[4],_=a[8],L=a[12],R=a[1],I=a[5],z=a[9],W=a[13],O=a[2],q=a[6],j=a[10],V=a[14],it=a[3],X=a[7],tt=a[11],rt=a[15];return s[0]=r*T+o*R+l*O+c*it,s[4]=r*g+o*I+l*q+c*X,s[8]=r*_+o*z+l*j+c*tt,s[12]=r*L+o*W+l*V+c*rt,s[1]=h*T+f*R+u*O+p*it,s[5]=h*g+f*I+u*q+p*X,s[9]=h*_+f*z+u*j+p*tt,s[13]=h*L+f*W+u*V+p*rt,s[2]=v*T+S*R+y*O+d*it,s[6]=v*g+S*I+y*q+d*X,s[10]=v*_+S*z+y*j+d*tt,s[14]=v*L+S*W+y*V+d*rt,s[3]=m*T+x*R+b*O+E*it,s[7]=m*g+x*I+b*q+E*X,s[11]=m*_+x*z+b*j+E*tt,s[15]=m*L+x*W+b*V+E*rt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],v=t[3],S=t[7],y=t[11],d=t[15],m=l*p-c*u,x=o*p-c*f,b=o*u-l*f,E=r*p-c*h,T=r*u-l*h,g=r*f-o*h;return n*(S*m-y*x+d*b)-i*(v*m-y*E+d*T)+a*(v*x-S*E+d*g)-s*(v*b-S*T+y*g)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],a=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return n*(r*h-o*c)-i*(s*h-o*l)+a*(s*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],v=t[12],S=t[13],y=t[14],d=t[15],m=n*o-i*r,x=n*l-a*r,b=n*c-s*r,E=i*l-a*o,T=i*c-s*o,g=a*c-s*l,_=h*S-f*v,L=h*y-u*v,R=h*d-p*v,I=f*y-u*S,z=f*d-p*S,W=u*d-p*y,O=m*W-x*z+b*I+E*R-T*L+g*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return t[0]=(o*W-l*z+c*I)*q,t[1]=(a*z-i*W-s*I)*q,t[2]=(S*g-y*T+d*E)*q,t[3]=(u*T-f*g-p*E)*q,t[4]=(l*R-r*W-c*L)*q,t[5]=(n*W-a*R+s*L)*q,t[6]=(y*b-v*g-d*x)*q,t[7]=(h*g-u*b+p*x)*q,t[8]=(r*z-o*R+c*_)*q,t[9]=(i*R-n*z-s*_)*q,t[10]=(v*T-S*b+d*m)*q,t[11]=(f*b-h*T-p*m)*q,t[12]=(o*L-r*I-l*_)*q,t[13]=(n*I-i*L+a*_)*q,t[14]=(S*x-v*E-y*m)*q,t[15]=(h*E-f*x+u*m)*q,this}scale(t){let n=this.elements,i=t.x,a=t.y,s=t.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),a=Math.sin(n),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){let a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,h=r+r,f=o+o,u=s*c,p=s*h,v=s*f,S=r*h,y=r*f,d=o*f,m=l*c,x=l*h,b=l*f,E=i.x,T=i.y,g=i.z;return a[0]=(1-(S+d))*E,a[1]=(p+b)*E,a[2]=(v-x)*E,a[3]=0,a[4]=(p-b)*T,a[5]=(1-(u+d))*T,a[6]=(y+m)*T,a[7]=0,a[8]=(v+x)*g,a[9]=(y-m)*g,a[10]=(1-(u+S))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=ul.set(a[0],a[1],a[2]).length(),o=ul.set(a[4],a[5],a[6]).length(),l=ul.set(a[8],a[9],a[10]).length();s<0&&(r=-r),$i.copy(this);let c=1/r,h=1/o,f=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,n.setFromRotationMatrix($i),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,a,s,r,o=Gi,l=!1){let c=this.elements,h=2*s/(n-t),f=2*s/(i-a),u=(n+t)/(n-t),p=(i+a)/(i-a),v,S;if(l)v=s/(r-s),S=r*s/(r-s);else if(o===Gi)v=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===wl)v=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,a,s,r,o=Gi,l=!1){let c=this.elements,h=2/(n-t),f=2/(i-a),u=-(n+t)/(n-t),p=-(i+a)/(i-a),v,S;if(l)v=1/(r-s),S=r/(r-s);else if(o===Gi)v=-2/(r-s),S=-(r+s)/(r-s);else if(o===wl)v=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},ul=new G,$i=new Fe,Z3=new G(0,0,0),K3=new G(1,1,1),er=new G,Kh=new G,Ti=new G,rw=new Fe,ow=new Da,fs=class e{constructor(t=0,n=0,i=0,a=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],f=a[2],u=a[6],p=a[10];switch(n){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return rw.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rw,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ow.setFromEuler(this),this.setFromQuaternion(ow,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";Al=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J3=0,lw=new G,dl=new Da,rs=new Fe,Jh=new G,Qc=new G,j3=new G,Q3=new Da,cw=new G(1,0,0),uw=new G(0,1,0),dw=new G(0,0,1),hw={type:"added"},$3={type:"removed"},hl={type:"childadded",child:null},xv={type:"childremoved",child:null},Fn=class e extends Na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J3++}),this.uuid=Iu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new fs,i=new Da,a=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Zt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return dl.setFromAxisAngle(t,n),this.quaternion.multiply(dl),this}rotateOnWorldAxis(t,n){return dl.setFromAxisAngle(t,n),this.quaternion.premultiply(dl),this}rotateX(t){return this.rotateOnAxis(cw,t)}rotateY(t){return this.rotateOnAxis(uw,t)}rotateZ(t){return this.rotateOnAxis(dw,t)}translateOnAxis(t,n){return lw.copy(t).applyQuaternion(this.quaternion),this.position.add(lw.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(cw,t)}translateY(t){return this.translateOnAxis(uw,t)}translateZ(t){return this.translateOnAxis(dw,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Jh.copy(t):Jh.set(t,n,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Qc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Qc,Jh,this.up):rs.lookAt(Jh,Qc,this.up),this.quaternion.setFromRotationMatrix(rs),a&&(rs.extractRotation(a.matrixWorld),dl.setFromRotationMatrix(rs),this.quaternion.premultiply(dl.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hw),hl.child=t,this.dispatchEvent(hl),hl.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent($3),xv.child=t,this.dispatchEvent(xv),xv.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hw),hl.child=t,this.dispatchEvent(hl),hl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qc,t,j3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qc,Q3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=a,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fn.DEFAULT_UP=new G(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ci=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tR={type:"move"},Cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let y=n.getJointPose(S,i),d=this._getHandJoint(c,S);y!==null&&(d.matrix.fromArray(y.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=y.radius),d.visible=y!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tR)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},d2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},jh={h:0,s:0,l:0};se=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=he.workingColorSpace){if(t=G3(t,1),n=ue(n,0,1),i=ue(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=yv(r,s,t+1/3),this.g=yv(r,s,t),this.b=yv(r,s,t-1/3)}return he.colorSpaceToWorking(this,a),this}setStyle(t,n=Jn){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Wt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Jn){let i=d2[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Sl(t.r),this.g=Sl(t.g),this.b=Sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return he.workingToColorSpace(Bn.copy(this),t),Math.round(ue(Bn.r*255,0,255))*65536+Math.round(ue(Bn.g*255,0,255))*256+Math.round(ue(Bn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(Bn.copy(this),n);let i=Bn.r,a=Bn.g,s=Bn.b,r=Math.max(i,a,s),o=Math.min(i,a,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case i:l=(a-s)/f+(a<s?6:0);break;case a:l=(s-i)/f+2;break;case s:l=(i-a)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(Bn.copy(this),n),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Jn){he.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,i=Bn.g,a=Bn.b;return t!==Jn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+n,nr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(nr),t.getHSL(jh);let i=fv(nr.h,jh.h,n),a=fv(nr.s,jh.s,n),s=fv(nr.l,jh.l,n);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new se;se.NAMES=d2;lu=class e{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=n,this.far=i}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cu=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ta=new G,os=new G,bv=new G,ls=new G,fl=new G,pl=new G,fw=new G,_v=new G,Sv=new G,Mv=new G,wv=new Ye,Ev=new Ye,Tv=new Ye,rr=class e{constructor(t=new G,n=new G,i=new G){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),ta.subVectors(t,n),a.cross(ta);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,n,i,a,s){ta.subVectors(a,n),os.subVectors(i,n),bv.subVectors(t,n);let r=ta.dot(ta),o=ta.dot(os),l=ta.dot(bv),c=os.dot(os),h=os.dot(bv),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,v=(r*h-o*l)*u;return s.set(1-p-v,v,p)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,n,i,a,s,r,o,l){return this.getBarycoord(t,n,i,a,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ls.x),l.addScaledVector(r,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(t,n,i,a,s,r){return wv.setScalar(0),Ev.setScalar(0),Tv.setScalar(0),wv.fromBufferAttribute(t,n),Ev.fromBufferAttribute(t,i),Tv.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(wv,s.x),r.addScaledVector(Ev,s.y),r.addScaledVector(Tv,s.z),r}static isFrontFacing(t,n,i,a){return ta.subVectors(i,n),os.subVectors(t,n),ta.cross(os).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ta.subVectors(this.c,this.b),os.subVectors(this.a,this.b),ta.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,a,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,a=this.b,s=this.c,r,o;fl.subVectors(a,i),pl.subVectors(s,i),_v.subVectors(t,i);let l=fl.dot(_v),c=pl.dot(_v);if(l<=0&&c<=0)return n.copy(i);Sv.subVectors(t,a);let h=fl.dot(Sv),f=pl.dot(Sv);if(h>=0&&f<=h)return n.copy(a);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),n.copy(i).addScaledVector(fl,r);Mv.subVectors(t,s);let p=fl.dot(Mv),v=pl.dot(Mv);if(v>=0&&p<=v)return n.copy(s);let S=p*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(pl,o);let y=h*v-p*f;if(y<=0&&f-h>=0&&p-v>=0)return fw.subVectors(s,a),o=(f-h)/(f-h+(p-v)),n.copy(a).addScaledVector(fw,o);let d=1/(y+S+u);return r=S*d,o=u*d,n.copy(i).addScaledVector(fl,r).addScaledVector(pl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},or=class{constructor(t=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ea.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ea.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ea.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ea):ea.fromBufferAttribute(s,r),ea.applyMatrix4(t.matrixWorld),this.expandByPoint(ea);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qh.copy(i.boundingBox)),Qh.applyMatrix4(t.matrixWorld),this.union(Qh)}let a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ea),ea.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($c),$h.subVectors(this.max,$c),ml.subVectors(t.a,$c),gl.subVectors(t.b,$c),vl.subVectors(t.c,$c),ir.subVectors(gl,ml),ar.subVectors(vl,gl),qr.subVectors(ml,vl);let n=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-qr.z,qr.y,ir.z,0,-ir.x,ar.z,0,-ar.x,qr.z,0,-qr.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-qr.y,qr.x,0];return!Av(n,ml,gl,vl,$h)||(n=[1,0,0,0,1,0,0,0,1],!Av(n,ml,gl,vl,$h))?!1:(tf.crossVectors(ir,ar),n=[tf.x,tf.y,tf.z],Av(n,ml,gl,vl,$h))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ea).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ea).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new G,new G,new G,new G,new G,new G,new G,new G],ea=new G,Qh=new or,ml=new G,gl=new G,vl=new G,ir=new G,ar=new G,qr=new G,$c=new G,$h=new G,tf=new G,Zr=new G;ln=new G,ef=new te,eR=0,Ra=class extends Na{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=s2,this.updateRanges=[],this.gpuType=sa,this.version=0,this._normalizationScale=t!==void 0?px(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ef.fromBufferAttribute(this,n),ef.applyMatrix3(t),this.setXY(n,ef.x,ef.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.applyMatrix3(t),this.setXYZ(n,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.applyMatrix4(t),this.setXYZ(n,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.applyNormalMatrix(t),this.setXYZ(n,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)ln.fromBufferAttribute(this,n),ln.transformDirection(t),this.setXYZ(n,ln.x,ln.y,ln.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):V3(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):W3(t,this.array)}},uu=class extends Ra{constructor(t,n,i){super(new Uint16Array(t),n,i)}},du=class extends Ra{constructor(t,n,i){super(new Uint32Array(t),n,i)}},nn=class extends Ra{constructor(t,n,i){super(new Float32Array(t),n,i)}},nR=new or,tu=new G,Cv=new G,Rl=class{constructor(t=new G,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):nR.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tu.subVectors(t,this.center);let n=tu.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(tu,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cv.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tu.copy(t.center).add(Cv)),this.expandByPoint(tu.copy(t.center).sub(Cv))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},iR=0,Hi=new Fe,Rv=new Fn,xl=new G,Ai=new or,eu=new or,_n=new G,ia=class e extends Na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iR++}),this.uuid=Iu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F3(t)?du:uu)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,n,i){return Hi.makeTranslation(t,n,i),this.applyMatrix4(Hi),this}scale(t,n,i){return Hi.makeScale(t,n,i),this.applyMatrix4(Hi),this}lookAt(t){return Rv.lookAt(t),Rv.updateMatrix(),this.applyMatrix4(Rv.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xl).negate(),this.translate(xl.x,xl.y,xl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let a=0,s=t.length;a<s;a++){let r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(t.length,n.count);for(let a=0;a<i;a++){let s=t[a];n.setXYZ(a,s.x,s.y,s.z||0)}t.length>n.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){let s=n[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){let o=n[s];eu.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Ai.min,eu.min),Ai.expandByPoint(_n),_n.addVectors(Ai.max,eu.max),Ai.expandByPoint(_n)):(Ai.expandByPoint(eu.min),Ai.expandByPoint(eu.max))}Ai.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)_n.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(_n));if(n)for(let s=0,r=n.length;s<r;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(xl.fromBufferAttribute(t,c),_n.add(xl)),a=Math.max(a,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,a=n.normal,s=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ra(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new G,l[L]=new G;let h=new G,f=new G,u=new G,p=new te,v=new te,S=new te,y=new G,d=new G;function m(L,R,I){c[L]=c[R]=c[I]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),p.fromBufferAttribute(s,L),v.fromBufferAttribute(s,R),S.fromBufferAttribute(s,I),f.sub(h),u.sub(h),v.sub(p),S.sub(p);let z=1/(v.x*S.y-S.x*v.y);isFinite(z)&&(y.copy(f).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(z),d.copy(u).multiplyScalar(v.x).addScaledVector(f,-S.x).multiplyScalar(z),o[L].add(y),o[R].add(y),o[I].add(y),l[L].add(d),l[R].add(d),l[I].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,R=x.length;L<R;++L){let I=x[L],z=I.start,W=I.count;for(let O=z,q=z+W;O<q;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new G,E=new G,T=new G,g=new G;function _(L){T.fromBufferAttribute(a,L),g.copy(T);let R=o[L];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(g,R);let z=E.dot(l[L])<0?-1:1;r.setXYZW(L,b.x,b.y,b.z,z)}for(let L=0,R=i.count;L<R;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ra(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let a=new G,s=new G,r=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),S=t.getX(u+1),y=t.getX(u+2);a.fromBufferAttribute(n,v),s.fromBufferAttribute(n,S),r.fromBufferAttribute(n,y),h.subVectors(r,s),f.subVectors(a,s),h.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,y),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),h.subVectors(r,s),f.subVectors(a,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)_n.fromBufferAttribute(t,n),_n.normalize(),t.setXYZ(n,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,v=0;for(let S=0,y=l.length;S<y;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let d=0;d<h;d++)u[v++]=c[p++]}return new Ra(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nv=new G,aR=new G,sR=new Zt,na=class{constructor(t=new G(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let a=Nv.subVectors(i,n).cross(aR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let a=t.delta(Nv),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(a,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||sR.getNormalMatrix(t),a=this.coplanarPoint(Nv).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rR=0,lr=class extends Na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rR++}),this.uuid=Iu(),this.name="",this.type="Material",this.blending=Pl,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yv,this.blendDst=qv,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ml,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$w,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vf,this.stencilZFail=vf,this.stencilZPass=vf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Wt(`Material: parameter '${n}' has value of undefined.`);continue}let a=this[n];if(a===void 0){Wt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(n){let s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new na().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=new G,Dv=new G,nf=new G,af=new G,hu=class{constructor(t=new G,n=new G(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=us.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,n),us.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){Dv.copy(t).add(n).multiplyScalar(.5),nf.copy(n).sub(t).normalize(),af.copy(this.origin).sub(Dv);let s=t.distanceTo(n)*.5,r=-this.direction.dot(nf),o=af.dot(this.direction),l=-af.dot(nf),c=af.lengthSq(),h=Math.abs(1-r*r),f,u,p,v;if(h>0)if(f=r*l-o,u=r*o-l,v=s*h,f>=0)if(u>=-v)if(u<=v){let S=1/h;f*=S,u*=S,p=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(Dv).addScaledVector(nf,u),p}intersectSphere(t,n){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let i=us.dot(this.direction),a=us.dot(us)-i*i,s=t.radius*t.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,a=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,a=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,n,i,a,s){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,u=t.y-r.y,p=t.z-r.z,v=n.x-r.x,S=n.y-r.y,y=n.z-r.z,d=i.x-r.x,m=i.y-r.y,x=i.z-r.z,b=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,_,L,R,I,z,W,O,q,j,V,it;if(b>=E&&b>=T?(L=l,z=f,q=v,it=d,l>=0?(g=c,_=h,R=u,I=p,W=S,O=y,j=m,V=x):(g=h,_=c,R=p,I=u,W=y,O=S,j=x,V=m)):E>=T?(L=c,z=u,q=S,it=m,c>=0?(g=h,_=l,R=p,I=f,W=y,O=v,j=x,V=d):(g=l,_=h,R=f,I=p,W=v,O=y,j=d,V=x)):(L=h,z=p,q=y,it=x,h>=0?(g=l,_=c,R=f,I=u,W=v,O=S,j=d,V=m):(g=c,_=l,R=u,I=f,W=S,O=v,j=m,V=d)),L===0)return null;let X=g/L,tt=_/L,rt=1/L,vt=R-X*z,Ot=I-tt*z,K=W-X*q,Y=O-tt*q,at=j-X*it,St=V-tt*it,ht=at*Y-St*K,Dt=vt*St-Ot*at,Pt=K*Ot-Y*vt;if(a){if(ht<0||Dt<0||Pt<0)return null}else if((ht<0||Dt<0||Pt<0)&&(ht>0||Dt>0||Pt>0))return null;let Lt=ht+Dt+Pt;if(Lt===0)return null;let qt=rt*(ht*z+Dt*q+Pt*it);return(Lt>0?qt<0:qt>0)?null:this.at(qt/Lt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pw=new Fe,Kr=new hu,sf=new Rl,mw=new G,rf=new G,of=new G,lf=new G,Lv=new G,cf=new G,gw=new G,uf=new G,Ri=class extends Fn{constructor(t=new ia,n=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){let i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(s&&o){cf.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(Lv.fromBufferAttribute(f,t),r?cf.addScaledVector(Lv,h):cf.addScaledVector(Lv.sub(n),h))}n.add(cf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sf.copy(i.boundingSphere),sf.applyMatrix4(s),Kr.copy(t.ray).recast(t.near),!(sf.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(sf,mw)===null||Kr.origin.distanceToSquared(mw)>(t.far-t.near)**2))&&(pw.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(pw),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Kr)))}_computeIntersections(t,n,i){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let y=u[v],d=r[y.materialIndex],m=Math.max(y.start,p.start),x=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let b=m,E=x;b<E;b+=3){let T=o.getX(b),g=o.getX(b+1),_=o.getX(b+2);a=df(this,d,t,i,c,h,f,T,g,_),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{let v=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let y=v,d=S;y<d;y+=3){let m=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);a=df(this,r,t,i,c,h,f,m,x,b),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let y=u[v],d=r[y.materialIndex],m=Math.max(y.start,p.start),x=Math.min(l.count,Math.min(y.start+y.count,p.start+p.count));for(let b=m,E=x;b<E;b+=3){let T=b,g=b+1,_=b+2;a=df(this,d,t,i,c,h,f,T,g,_),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{let v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let y=v,d=S;y<d;y+=3){let m=y,x=y+1,b=y+2;a=df(this,r,t,i,c,h,f,m,x,b),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}}};Lf=class extends ui{constructor(t=null,n=1,i=1,a,s,r,o,l,c=Sn,h=Sn,f,u){super(null,r,o,l,c,h,a,s,f,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jr=new Rl,lR=new te(.5,.5),hf=new G,cr=class{constructor(t=new na,n=new na,i=new na,a=new na,s=new na,r=new na){this.planes=[t,n,i,a,s,r]}set(t,n,i,a,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Gi,i=!1){let a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],v=s[8],S=s[9],y=s[10],d=s[11],m=s[12],x=s[13],b=s[14],E=s[15];if(a[0].setComponents(c-r,p-h,d-v,E-m).normalize(),a[1].setComponents(c+r,p+h,d+v,E+m).normalize(),a[2].setComponents(c+o,p+f,d+S,E+x).normalize(),a[3].setComponents(c-o,p-f,d-S,E-x).normalize(),i)a[4].setComponents(l,u,y,b).normalize(),a[5].setComponents(c-l,p-u,d-y,E-b).normalize();else if(a[4].setComponents(c-l,p-u,d-y,E-b).normalize(),n===Gi)a[5].setComponents(c+l,p+u,d+y,E+b).normalize();else if(n===wl)a[5].setComponents(l,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(t){Jr.center.set(0,0,0);let n=lR.distanceTo(t.center);return Jr.radius=.7071067811865476+n,Jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(t){let n=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let a=n[i];if(hf.x=a.normal.x>0?t.max.x:t.min.x,hf.y=a.normal.y>0?t.max.y:t.min.y,hf.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(hf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vw=new Fe,Uf=class e{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let a=0;a<n.length;a++){let s=n[a];vw.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new cr),i[a].setFromProjectionMatrix(vw,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)n[a]===void 0&&(n[a]=new cr),n[a].copy(i[a]);return this._count=t._count,this}clone(){return new e().copy(this)}},fu=class extends ui{constructor(t=[],n=$r,i,a,s,r,o,l,c,h){super(t,n,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends ui{constructor(t,n,i=aa,a,s,r,o=Sn,l=Sn,c,h=hs,f=1){if(h!==hs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:f};super(u,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},pu=class extends ps{constructor(t,n=aa,i=$r,a,s,r=Sn,o=Sn,l,c=hs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,n,i,a,s,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mu=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ur=class e extends ia{constructor(t=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=0,p=0;v("z","y","x",-1,-1,i,n,t,r,s,0),v("z","y","x",1,-1,i,n,-t,r,s,1),v("x","z","y",1,1,t,i,n,a,r,2),v("x","z","y",1,-1,t,i,-n,a,r,3),v("x","y","z",1,-1,t,n,i,a,s,4),v("x","y","z",-1,-1,t,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(f,2));function v(S,y,d,m,x,b,E,T,g,_,L){let R=b/g,I=E/_,z=b/2,W=E/2,O=T/2,q=g+1,j=_+1,V=0,it=0,X=new G;for(let tt=0;tt<j;tt++){let rt=tt*I-W;for(let vt=0;vt<q;vt++){let Ot=vt*R-z;X[S]=Ot*m,X[y]=rt*x,X[d]=O,c.push(X.x,X.y,X.z),X[S]=0,X[y]=0,X[d]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(vt/g),f.push(1-tt/_),V+=1}}for(let tt=0;tt<_;tt++)for(let rt=0;rt<g;rt++){let vt=u+rt+q*tt,Ot=u+rt+q*(tt+1),K=u+(rt+1)+q*(tt+1),Y=u+(rt+1)+q*tt;l.push(vt,Ot,Y),l.push(Ot,K,Y),it+=6}o.addGroup(p,it,L),p+=it,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gu=class e extends ia{constructor(t=1,n=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),s=Math.floor(s);let h=[],f=[],u=[],p=[],v=0,S=[],y=i/2,d=0;m(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new nn(f,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(p,2));function m(){let b=new G,E=new G,T=0,g=(n-t)/i;for(let _=0;_<=s;_++){let L=[],R=_/s,I=R*(n-t)+t;for(let z=0;z<=a;z++){let W=z/a,O=W*l+o,q=Math.sin(O),j=Math.cos(O);E.x=I*q,E.y=-R*i+y,E.z=I*j,f.push(E.x,E.y,E.z),b.set(q,g,j).normalize(),u.push(b.x,b.y,b.z),p.push(W,1-R),L.push(v++)}S.push(L)}for(let _=0;_<a;_++)for(let L=0;L<s;L++){let R=S[L][_],I=S[L+1][_],z=S[L+1][_+1],W=S[L][_+1];(t>0||L!==0)&&(h.push(R,I,W),T+=3),(n>0||L!==s-1)&&(h.push(I,z,W),T+=3)}c.addGroup(d,T,0),d+=T}function x(b){let E=v,T=new te,g=new G,_=0,L=b===!0?t:n,R=b===!0?1:-1;for(let z=1;z<=a;z++)f.push(0,y*R,0),u.push(0,R,0),p.push(.5,.5),v++;let I=v;for(let z=0;z<=a;z++){let O=z/a*l+o,q=Math.cos(O),j=Math.sin(O);g.x=L*j,g.y=y*R,g.z=L*q,f.push(g.x,g.y,g.z),u.push(0,R,0),T.x=q*.5+.5,T.y=j*.5*R+.5,p.push(T.x,T.y),v++}for(let z=0;z<a;z++){let W=E+z,O=I+z;b===!0?h.push(O,O+1,W):h.push(O+1,O,W),_+=3}c.addGroup(d,_,b===!0?1:2),d+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Of=class e extends ia{constructor(t=[],n=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:a};let s=[],r=[];o(a),c(i),h(),this.setAttribute("position",new nn(s,3)),this.setAttribute("normal",new nn(s.slice(),3)),this.setAttribute("uv",new nn(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let x=new G,b=new G,E=new G;for(let T=0;T<n.length;T+=3)p(n[T+0],x),p(n[T+1],b),p(n[T+2],E),l(x,b,E,m)}function l(m,x,b,E){let T=E+1,g=[];for(let _=0;_<=T;_++){g[_]=[];let L=m.clone().lerp(b,_/T),R=x.clone().lerp(b,_/T),I=T-_;for(let z=0;z<=I;z++)z===0&&_===T?g[_][z]=L:g[_][z]=L.clone().lerp(R,z/I)}for(let _=0;_<T;_++)for(let L=0;L<2*(T-_)-1;L++){let R=Math.floor(L/2);L%2===0?(u(g[_][R+1]),u(g[_+1][R]),u(g[_][R])):(u(g[_][R+1]),u(g[_+1][R+1]),u(g[_+1][R]))}}function c(m){let x=new G;for(let b=0;b<s.length;b+=3)x.x=s[b+0],x.y=s[b+1],x.z=s[b+2],x.normalize().multiplyScalar(m),s[b+0]=x.x,s[b+1]=x.y,s[b+2]=x.z}function h(){let m=new G;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];let b=y(m)/2/Math.PI+.5,E=d(m)/Math.PI+.5;r.push(b,1-E)}v(),f()}function f(){for(let m=0;m<r.length;m+=6){let x=r[m+0],b=r[m+2],E=r[m+4],T=Math.max(x,b,E),g=Math.min(x,b,E);T>.9&&g<.1&&(x<.2&&(r[m+0]+=1),b<.2&&(r[m+2]+=1),E<.2&&(r[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function p(m,x){let b=m*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function v(){let m=new G,x=new G,b=new G,E=new G,T=new te,g=new te,_=new te;for(let L=0,R=0;L<s.length;L+=9,R+=6){m.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),b.set(s[L+6],s[L+7],s[L+8]),T.set(r[R+0],r[R+1]),g.set(r[R+2],r[R+3]),_.set(r[R+4],r[R+5]),E.copy(m).add(x).add(b).divideScalar(3);let I=y(E);S(T,R+0,m,I),S(g,R+2,x,I),S(_,R+4,b,I)}}function S(m,x,b,E){E<0&&m.x===1&&(r[x]=m.x-1),b.x===0&&b.z===0&&(r[x]=E/2/Math.PI+.5)}function y(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vu=class e extends Of{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,a,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},xu=class e extends ia{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};let s=t/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,f=t/o,u=n/l,p=[],v=[],S=[],y=[];for(let d=0;d<h;d++){let m=d*u-r;for(let x=0;x<c;x++){let b=x*f-s;v.push(b,-m,0),S.push(0,0,1),y.push(x/o),y.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let x=m+c*d,b=m+c*(d+1),E=m+1+c*(d+1),T=m+1+c*d;p.push(x,b,T),p.push(b,E,T)}this.setIndex(p),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yu=class e extends ia{constructor(t=1,n=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],f=new G,u=new G,p=[],v=[],S=[],y=[];for(let d=0;d<=i;d++){let m=[],x=d/i,b=r+x*o,E=t*Math.cos(b),T=Math.sqrt(t*t-E*E),g=0;d===0&&r===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let _=0;_<=n;_++){let L=_/n,R=a+L*s;f.x=-T*Math.cos(R),f.y=E,f.z=T*Math.sin(R),v.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),y.push(L+g,1-x),m.push(c++)}h.push(m)}for(let d=0;d<i;d++)for(let m=0;m<n;m++){let x=h[d][m+1],b=h[d][m],E=h[d+1][m],T=h[d+1][m+1];(d!==0||r>0)&&p.push(x,b,T),(d!==i-1||l<Math.PI)&&p.push(b,E,T)}this.setIndex(p),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};h2={clone:eo,merge:Hn},uR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,La=class extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uR,this.fragmentShader=dR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=cR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let a=t.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(a.value);break;case"v2":this.uniforms[i].value=new te().fromArray(a.value);break;case"v3":this.uniforms[i].value=new G().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},If=class extends La{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dl=class extends lr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pp,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Jf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pf=class extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kf=class extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};dr=class{constructor(t,n,i,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,a=n[i],s=n[i-1];t:{e:{let r;n:{i:if(!(t<a)){for(let o=i+2;;){if(a===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=n[++i],t<a)break e}r=n.length;break n}if(!(t>=s)){let o=n[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=s,s=n[--i-1],t>=s)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(a=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=t*a;for(let r=0;r!==a;++r)n[r]=i[s+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zf=class extends dr{constructor(t,n,i,a){super(t,n,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iv,endingEnd:Iv}}intervalChanged_(t,n,i){let a=this.parameterPositions,s=t-2,r=t+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case Pv:s=t,o=2*n-i;break;case kv:s=a.length-2,o=n+a[s]-a[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pv:r=t,l=2*i-n;break;case kv:r=1,l=i+a[1]-a[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(i-n)/(a-n),S=v*v,y=S*v,d=-u*y+2*u*S-u*v,m=(1+u)*y+(-1.5-2*u)*S+(-.5+u)*v+1,x=(-1-p)*y+(1.5+p)*S+.5*v,b=p*y-p*S;for(let E=0;E!==o;++E)s[E]=d*r[h+E]+m*r[c+E]+x*r[l+E]+b*r[f+E];return s}},Bf=class extends dr{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(a-n),f=1-h;for(let u=0;u!==o;++u)s[u]=r[c+u]*f+r[l+u]*h;return s}},Ff=class extends dr{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t){return this.copySampleValue_(t-1)}},Hf=class extends dr{interpolate_(t,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(i-n)/(a-n),S=1-v;for(let y=0;y!==o;++y)s[y]=r[c+y]*S+r[l+y]*v;return s}let u=o*2,p=t-1;for(let v=0;v!==o;++v){let S=r[c+v],y=r[l+v],d=p*u+v*2,m=f[d],x=f[d+1],b=t*u+v*2,E=h[b],T=h[b+1],g=fR(i,n,m,E,a);s[v]=f2(g,S,x,T,y)}return s}};Ni=class{constructor(t,n,i,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yl(n,this.TimeBufferType),this.values=yl(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:yl(t.times,Array),values:yl(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(i.interpolation=a),ff(t.settings)&&(i.settings={inTangents:yl(t.settings.inTangents,Array),outTangents:yl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ff(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Hf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case iu:n=this.InterpolantFactoryMethodDiscrete;break;case Af:n=this.InterpolantFactoryMethodLinear;break;case gf:n=this.InterpolantFactoryMethodSmooth;break;case Ov:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return iu;case this.InterpolantFactoryMethodLinear:return Af;case this.InterpolantFactoryMethodSmooth:return gf;case this.InterpolantFactoryMethodBezier:return Ov}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]+=t;ff(this.settings)&&(yw(this.settings.inTangents,t),yw(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]*=t;ff(this.settings)&&(bw(this.settings.inTangents,t),bw(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,a=i.length,s=0,r=a-1;for(;s!==a&&i[s]<t;)++s;for(;r!==-1&&i[r]>n;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,a=this.values,s=i.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(a!==void 0&&H3(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===gf,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(a)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let v=0;v!==i;++v){let S=n[f+v];if(S!==n[u+v]||S!==n[p+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*i,u=r*i;for(let p=0;p!==i;++p)n[u+p]=n[f+p]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,a=new i(this.name,t,n);return a.createInterpolant=this.createInterpolant,ff(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Af;hr=class extends Ni{constructor(t,n,i){super(t,n,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=iu;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;Gf=class extends Ni{constructor(t,n,i,a){super(t,n,i,a)}};Gf.prototype.ValueTypeName="color";Vf=class extends Ni{constructor(t,n,i,a){super(t,n,i,a)}};Vf.prototype.ValueTypeName="number";Wf=class extends dr{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(a-n),c=t*o;for(let h=c+o;c!==h;c+=4)Da.slerpFlat(s,0,r,c-o,r,c,l);return s}},bu=class extends Ni{constructor(t,n,i,a){super(t,n,i,a)}InterpolantFactoryMethodLinear(t){return new Wf(this.times,this.values,this.getValueSize(),t)}};bu.prototype.ValueTypeName="quaternion";bu.prototype.InterpolantFactoryMethodSmooth=void 0;fr=class extends Ni{constructor(t,n,i){super(t,n,i)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=iu;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;Xf=class extends Ni{constructor(t,n,i,a){super(t,n,i,a)}};Xf.prototype.ValueTypeName="vector";Yf=class{constructor(t,n,i){let a=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p2=new Yf,qf=class{constructor(t){this.manager=t!==void 0?t:p2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(a,s){i.load(t,a,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qf.DEFAULT_MATERIAL_NAME="__DEFAULT";Ll=class extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},_u=class extends Ll{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Uv=new Fe,_w=new G,Sw=new G,Zf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;_w.setFromMatrixPosition(t.matrixWorld),n.position.copy(_w),Sw.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Sw),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,a){Uv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uv,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;t.coordinateSystem===wl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Uv)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pf=new G,mf=new Da,Aa=new G,Su=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pf,mf,Aa),Aa.x===1&&Aa.y===1&&Aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,Aa.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(pf,mf,Aa),Aa.x===1&&Aa.y===1&&Aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,Aa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new G,Mw=new te,ww=new te,jn=class extends Su{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Cf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hv*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cf*2*Math.atan(Math.tan(hv*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,n){return this.getViewBounds(t,Mw,ww),n.subVectors(ww,Mw)}setViewOffset(t,n,i,a,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(hv*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Mu=class extends Su{constructor(t=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=i-t,r=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},zv=class extends Zf{constructor(){super(new Mu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ul=class extends Ll{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new zv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},wu=class extends Ll{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}},bl=-90,_l=1,Ol=class extends Fn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new jn(bl,_l,t,n);a.layers=this.layers,this.add(a);let s=new jn(bl,_l,t,n);s.layers=this.layers,this.add(s);let r=new jn(bl,_l,t,n);r.layers=this.layers,this.add(r);let o=new jn(bl,_l,t,n);o.layers=this.layers,this.add(o);let l=new jn(bl,_l,t,n);l.layers=this.layers,this.add(l);let c=new jn(bl,_l,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(let c of n)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,a),y&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(f,u,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Kf=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gx="\\[\\]\\.:\\/",pR=new RegExp("["+gx+"]","g"),vx="[^"+gx+"]",mR="[^"+gx.replace("\\.","")+"]",gR=/((?:WC+[\/:])*)/.source.replace("WC",vx),vR=/(WCOD+)?/.source.replace("WCOD",mR),xR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vx),yR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vx),bR=new RegExp("^"+gR+vR+xR+yR+"$"),_R=["material","materials","bones","map"],Bv=class{constructor(t,n,i){let a=i||Be.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,a)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Be=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pR,"")}static parseTrackName(t){let n=bR.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=i.nodeName.substring(a+1);_R.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)t[n++]=i[a]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,a=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[a];if(r===void 0){let c=n.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Bv;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];TI=new Float32Array(1),Ew=new Fe,Eu=class{constructor(t,n,i=0,a=1/0){this.ray=new hu(t,n),this.near=i,this.far=a,this.camera=null,this.layers=new Al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Yt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Ew.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ew),this}intersectObject(t,n=!0,i=[]){return Fv(t,this,i,n),i.sort(Tw),i}intersectObjects(t,n=!0,i=[]){for(let a=0,s=t.length;a<s;a++)Fv(t[a],this,i,n);return i.sort(Tw),i}};Tu=class{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ue(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hv=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,a){let s=this.elements;return s[0]=t,s[2]=n,s[1]=i,s[3]=a,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function P2(){let e=null,t=!1,n=null,i=null;function a(s,r){i=e.requestAnimationFrame(a),n(s,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function wR(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,h);else{f.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<f.length;p++){let v=f[u],S=f[p];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++u,f[u]=S)}f.length=u+1;for(let p=0,v=f.length;p<v;p++){let S=f[p];e.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}function sL(e,t,n,i,a,s){let r=new se(0),o=a===!0?0:1,l,c,h=null,f=0,u=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){let b=m.backgroundBlurriness>0;x=t.get(x,b)}return x}function v(m){let x=!1,b=p(m);b===null?y(r,o):b&&b.isColor&&(y(b,1),x=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(m,x){let b=p(x);b&&b.isCubeTexture?(c===void 0&&(c=new Ri(new ur(1,1,1),new La({name:"BackgroundCubeMaterial",uniforms:eo(Pa.backgroundCube.uniforms),vertexShader:Pa.backgroundCube.vertexShader,fragmentShader:Pa.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(aL.makeRotationFromEuler(x.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k2),c.material.toneMapped=he.getTransfer(b.colorSpace)!==Se,(h!==b||f!==b.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ri(new xu(2,2),new La({name:"BackgroundMaterial",uniforms:eo(Pa.background.uniforms),vertexShader:Pa.background.vertexShader,fragmentShader:Pa.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==Se,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,x){m.getRGB(kp,mx(e)),n.buffers.color.setClear(kp.r,kp.g,kp.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,x=1){r.set(m),o=x,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,y(r,o)},render:v,addToRenderList:S,dispose:d}}function rL(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null),s=a,r=!1;function o(I,z,W,O,q){let j=!1,V=f(I,O,W,z);s!==V&&(s=V,c(s.object)),j=p(I,O,W,q),j&&v(I,O,W,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,b(I,z,W,O),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function f(I,z,W,O){let q=O.wireframe===!0,j=i[z.id];j===void 0&&(j={},i[z.id]=j);let V=I.isInstancedMesh===!0?I.id:0,it=j[V];it===void 0&&(it={},j[V]=it);let X=it[W.id];X===void 0&&(X={},it[W.id]=X);let tt=X[q];return tt===void 0&&(tt=u(l()),X[q]=tt),tt}function u(I){let z=[],W=[],O=[];for(let q=0;q<n;q++)z[q]=0,W[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:O,object:I,attributes:{},index:null}}function p(I,z,W,O){let q=s.attributes,j=z.attributes,V=0,it=W.getAttributes();for(let X in it)if(it[X].location>=0){let rt=q[X],vt=j[X];if(vt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;V++}return s.attributesNum!==V||s.index!==O}function v(I,z,W,O){let q={},j=z.attributes,V=0,it=W.getAttributes();for(let X in it)if(it[X].location>=0){let rt=j[X];rt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),q[X]=vt,V++}s.attributes=q,s.attributesNum=V,s.index=O}function S(){let I=s.newAttributes;for(let z=0,W=I.length;z<W;z++)I[z]=0}function y(I){d(I,0)}function d(I,z){let W=s.newAttributes,O=s.enabledAttributes,q=s.attributeDivisors;W[I]=1,O[I]===0&&(e.enableVertexAttribArray(I),O[I]=1),q[I]!==z&&(e.vertexAttribDivisor(I,z),q[I]=z)}function m(){let I=s.newAttributes,z=s.enabledAttributes;for(let W=0,O=z.length;W<O;W++)z[W]!==I[W]&&(e.disableVertexAttribArray(W),z[W]=0)}function x(I,z,W,O,q,j,V){V===!0?e.vertexAttribIPointer(I,z,W,q,j):e.vertexAttribPointer(I,z,W,O,q,j)}function b(I,z,W,O){S();let q=O.attributes,j=W.getAttributes(),V=z.defaultAttributeValues;for(let it in j){let X=j[it];if(X.location>=0){let tt=q[it];if(tt===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let rt=tt.normalized,vt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let K=Ot.buffer,Y=Ot.type,at=Ot.bytesPerElement,St=Y===e.INT||Y===e.UNSIGNED_INT||tt.gpuType===tp;if(tt.isInterleavedBufferAttribute){let ht=tt.data,Dt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Pt=tt.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Lt=0;Lt<X.locationSize;Lt++)d(X.location+Lt,ht.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)y(X.location+Lt);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Lt=0;Lt<X.locationSize;Lt++)x(X.location+Lt,vt/X.locationSize,Y,rt,Dt*at,(Pt+vt/X.locationSize*Lt)*at,St)}else{if(tt.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)d(X.location+ht,tt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<X.locationSize;ht++)y(X.location+ht);e.bindBuffer(e.ARRAY_BUFFER,K);for(let ht=0;ht<X.locationSize;ht++)x(X.location+ht,vt/X.locationSize,Y,rt,vt*at,vt/X.locationSize*ht*at,St)}}else if(V!==void 0){let rt=V[it];if(rt!==void 0)switch(rt.length){case 2:e.vertexAttrib2fv(X.location,rt);break;case 3:e.vertexAttrib3fv(X.location,rt);break;case 4:e.vertexAttrib4fv(X.location,rt);break;default:e.vertexAttrib1fv(X.location,rt)}}}}m()}function E(){L();for(let I in i){let z=i[I];for(let W in z){let O=z[W];for(let q in O){let j=O[q];for(let V in j)h(j[V].object),delete j[V];delete O[q]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let z=i[I.id];for(let W in z){let O=z[W];for(let q in O){let j=O[q];for(let V in j)h(j[V].object),delete j[V];delete O[q]}}delete i[I.id]}function g(I){for(let z in i){let W=i[z];for(let O in W){let q=W[O];if(q[I.id]===void 0)continue;let j=q[I.id];for(let V in j)h(j[V].object),delete j[V];delete q[I.id]}}}function _(I){for(let z in i){let W=i[z],O=I.isInstancedMesh===!0?I.id:0,q=W[O];if(q!==void 0){for(let j in q){let V=q[j];for(let it in V)h(V[it].object),delete V[it];delete q[j]}delete W[O],Object.keys(W).length===0&&delete i[z]}}}function L(){R(),r=!0,s!==a&&(s=a,c(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:y,disableUnusedAttributes:m}}function oL(e,t,n){let i;function a(l){i=l}function s(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function lL(e,t,n,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==oa&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===ra&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==di&&g!==sa&&!_&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),y=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:y,maxAttributes:d,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:b,maxSamples:E,samples:T}}function cL(e){let t=this,n=null,i=0,a=!1,s=!1,r=new na,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||a;return a=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,p){let v=f.clippingPlanes,S=f.clipIntersection,y=f.clipShadows,d=e.get(f);if(!a||v===null||v.length===0||s&&!y)s?h(null):c();else{let m=s?0:i,x=m*4,b=d.clippingState||null;l.value=b,b=h(v,u,x,p);for(let E=0;E!==x;++E)b[E]=n[E];d.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,v){let S=f!==null?f.length:0,y=null;if(S!==0){if(y=l.value,v!==!0||y===null){let d=p+S*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<d)&&(y=new Float32Array(d));for(let x=0,b=p;x!==S;++x,b+=4)r.copy(f[x]).applyMatrix4(m,o),r.normal.toArray(y,b),y[b+3]=r.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,y}}function g2(e,t,n){return new zu(e,{minFilter:ms,generateMipmaps:t,type:ra,colorSpace:au,depthBuffer:n})}function Bu(e,t,n){return new La({name:e,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:n,side:$n,blending:jr,depthTest:!1,depthWrite:!1})}function mL(){return Bu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gL(){return Bu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vL(){return Bu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dL}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function v2(){return Bu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function x2(){return Bu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xL(e){let t=new WeakMap,n=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===jf||p===Qf)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new zu(v.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===jf||p===Qf,S=p===$r||p===kl;if(v||S){let y=n.get(u),d=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Bp(e)),y=v?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,n.set(u,y),y.texture;if(y!==void 0)return y.texture;{let m=u.image;return v&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new Bp(e)),y=v?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,n.set(u,y),u.addEventListener("dispose",h),y.texture):null}}}return u}function o(u,p){return p===jf?u.mapping=$r:p===Qf&&(u.mapping=kl),u}function l(u){let p=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&p++;return p===v}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=n.get(p);v!==void 0&&(n.delete(p),v.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function yL(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let a=n(i);return a===null&&nu("WebGLRenderer: "+i+" extension not supported."),a}}}function bL(e,t,n,i){let a={},s=new WeakMap,r=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let y in v.attributes)t.remove(v.attributes[y]);v.removeEventListener("dispose",o),delete a[v.id],r.unregister(v);let S=s.get(v);S&&(t.remove(S),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return a[S.id]!==void 0||(S.addEventListener("dispose",o),a[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function h(v){let S=v.attributes;for(let y in S)t.update(S[y],e.ARRAY_BUFFER)}function f(v){let S=v.index,y=v.attributes.position,d=0;if(y===void 0)return;let m=S!==null?S.array.length:y.array.length/3-1,x=y.count>=65535?du:uu,b=new x(Math.ceil(m/3)*6,1),E=b.array;if(S!==null){let g=S.array;d=S.version;for(let _=0,L=0;_<m;_+=3){let R=g[_+0],I=g[_+1],z=g[_+2];E[L++]=R,E[L++]=I,E[L++]=I,E[L++]=z,E[L++]=z,E[L++]=R}}else{d=y.version;for(let g=0,_=0;g<m;g+=3){let L=g+0,R=g+1,I=g+2;E[_++]=L,E[_++]=R,E[_++]=R,E[_++]=I,E[_++]=I,E[_++]=L}}b.version=d;let T=s.get(v);T&&t.remove(T),s.set(v,b)}function u(v){let S=s.get(v);if(S){let y=v.index;y!==null&&S.version<y.version&&f(v)}else f(v);return s.get(v)}function p(){for(let v in a){let S=a[v].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function _L(e,t,n){let i;function a(f){i=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,u){e.drawElements(i,u,s,f*r),n.update(u,i,1)}function c(f,u,p){p!==0&&(e.drawElementsInstanced(i,u,s,f*r,p),n.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let S=0;for(let y=0;y<p;y++)S+=u[y];n.update(S,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function SL(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:Yt("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function ML(e,t,n){let i=new WeakMap,a=new Ye;function s(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;p===!0&&(x=1),v===!0&&(x=2),S===!0&&(x=3);let b=o.attributes.position.count*x,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*f),g=new ou(T,b,E,f);g.type=sa,g.needsUpdate=!0;let _=x*4;for(let R=0;R<f;R++){let I=y[R],z=d[R],W=m[R],O=b*E*4*R;for(let q=0;q<I.count;q++){let j=q*_;p===!0&&(a.fromBufferAttribute(I,q),T[O+j+0]=a.x,T[O+j+1]=a.y,T[O+j+2]=a.z,T[O+j+3]=0),v===!0&&(a.fromBufferAttribute(z,q),T[O+j+4]=a.x,T[O+j+5]=a.y,T[O+j+6]=a.z,T[O+j+7]=0),S===!0&&(a.fromBufferAttribute(W,q),T[O+j+8]=a.x,T[O+j+9]=a.y,T[O+j+10]=a.z,T[O+j+11]=W.itemSize===4?a.w:1)}}u={count:f,texture:g,size:new te(b,E)},i.set(o,u),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function wL(e,t,n,i,a){let s=new WeakMap;function r(c){let h=a.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}function TL(e,t,n,i,a,s){let r=new Ci(t,n,{type:e,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ia;h.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nn([0,2,0,0,2,0],2));let f=new If({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ri(h,f),p=new Mu(-1,1,1,-1,0,1),v=null,S=null,y=!1,d,m=null,x=[],b=!1;this.setSize=function(E,T){r.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let g=0;g<x.length;g++){let _=x[g];_.setSize&&_.setSize(E,T)}},this.setEffects=function(E){x=E,b=x.length>0&&x[0].isRenderPass===!0;let T=r.width,g=r.height;x.length>0&&o===null&&(o=new Ci(T,g,{type:ra,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(T,g,{type:ra,depthBuffer:!1,stencilBuffer:!1}));let _=a===!0&&x.some(L=>L.needsDepthTexture===!0);_!==(r.depthTexture!==null)&&(_===!0&&c===null&&(c=new ps(T,g),s===!0&&(c.format=gs,c.type=to)),r.dispose(),r.depthTexture=_?c:null,r.resolveDepthBuffer=_,r.storeMultisampledDepthBuffer=_);for(let L=0;L<x.length;L++){let R=x[L];R.setSize&&R.setSize(T,g),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(y||E.toneMapping===Oa&&x.length===0)return!1;if(m=T,T!==null){let g=T.width,_=T.height;(r.width!==g||r.height!==_)&&this.setSize(g,_)}return b===!1&&E.setRenderTarget(r),d=E.toneMapping,E.toneMapping=Oa,!0},this.hasRenderPass=function(){return b},this.end=function(E,T){E.toneMapping=d,y=!0;let g=r,_=o;for(let L=0;L<x.length;L++){let R=x[L];R.enabled!==!1&&(R.render(E,_,g,T),R.needsSwap!==!1&&(g=_,_=_===o?l:o))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,f.defines={},he.getTransfer(v)===Se&&(f.defines.SRGB_TRANSFER="");let L=EL[S];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(m),E.render(u,p),m=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Fl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let a=t*n,s=y2[a];if(s===void 0&&(s=new Float32Array(a),y2[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(s,o)}return s}function pn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function mn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Hp(e,t){let n=b2[t];n===void 0&&(n=new Int32Array(t),b2[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function AL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function CL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2fv(this.addr,t),mn(n,t)}}function RL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pn(n,t))return;e.uniform3fv(this.addr,t),mn(n,t)}}function NL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4fv(this.addr,t),mn(n,t)}}function DL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(pn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,i))return;M2.set(i),e.uniformMatrix2fv(this.addr,!1,M2),mn(n,i)}}function LL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(pn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,i))return;S2.set(i),e.uniformMatrix3fv(this.addr,!1,S2),mn(n,i)}}function UL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(pn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mn(n,t)}else{if(pn(n,i))return;_2.set(i),e.uniformMatrix4fv(this.addr,!1,_2),mn(n,i)}}function OL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function IL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2iv(this.addr,t),mn(n,t)}}function PL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pn(n,t))return;e.uniform3iv(this.addr,t),mn(n,t)}}function kL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4iv(this.addr,t),mn(n,t)}}function zL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function BL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pn(n,t))return;e.uniform2uiv(this.addr,t),mn(n,t)}}function FL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pn(n,t))return;e.uniform3uiv(this.addr,t),mn(n,t)}}function HL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pn(n,t))return;e.uniform4uiv(this.addr,t),mn(n,t)}}function Gp(e){return e.version===0&&(e.compareFunction=dx,e.needsUpdate=!0),e}function GL(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Gp(H2):s=F2,n.setTexture2D(t||s,a)}function VL(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||W2,a)}function WL(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Gp(G2):s=X2,n.setTextureCube(t||s,a)}function XL(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||V2,a)}function YL(e){switch(e){case 5126:return AL;case 35664:return CL;case 35665:return RL;case 35666:return NL;case 35674:return DL;case 35675:return LL;case 35676:return UL;case 5124:case 35670:return OL;case 35667:case 35671:return IL;case 35668:case 35672:return PL;case 35669:case 35673:return kL;case 5125:return zL;case 36294:return BL;case 36295:return FL;case 36296:return HL;case 35678:case 36198:case 36298:case 36306:case 35682:return GL;case 35679:case 36299:case 36307:return VL;case 35680:case 36300:case 36308:case 36293:return WL;case 36289:case 36303:case 36311:case 36292:return XL}}function qL(e,t){e.uniform1fv(this.addr,t)}function ZL(e,t){let n=Fl(t,this.size,2);e.uniform2fv(this.addr,n)}function KL(e,t){let n=Fl(t,this.size,3);e.uniform3fv(this.addr,n)}function JL(e,t){let n=Fl(t,this.size,4);e.uniform4fv(this.addr,n)}function jL(e,t){let n=Fl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function QL(e,t){let n=Fl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $L(e,t){let n=Fl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tU(e,t){e.uniform1iv(this.addr,t)}function eU(e,t){e.uniform2iv(this.addr,t)}function nU(e,t){e.uniform3iv(this.addr,t)}function iU(e,t){e.uniform4iv(this.addr,t)}function aU(e,t){e.uniform1uiv(this.addr,t)}function sU(e,t){e.uniform2uiv(this.addr,t)}function rU(e,t){e.uniform3uiv(this.addr,t)}function oU(e,t){e.uniform4uiv(this.addr,t)}function lU(e,t,n){let i=this.cache,a=t.length,s=Hp(n,a);pn(i,s)||(e.uniform1iv(this.addr,s),mn(i,s));let r;this.type===e.SAMPLER_2D_SHADOW?r=Gp(H2):r=F2;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||r,s[o])}function cU(e,t,n){let i=this.cache,a=t.length,s=Hp(n,a);pn(i,s)||(e.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||W2,s[r])}function uU(e,t,n){let i=this.cache,a=t.length,s=Hp(n,a);pn(i,s)||(e.uniform1iv(this.addr,s),mn(i,s));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Gp(G2):r=X2;for(let o=0;o!==a;++o)n.setTextureCube(t[o]||r,s[o])}function dU(e,t,n){let i=this.cache,a=t.length,s=Hp(n,a);pn(i,s)||(e.uniform1iv(this.addr,s),mn(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||V2,s[r])}function hU(e){switch(e){case 5126:return qL;case 35664:return ZL;case 35665:return KL;case 35666:return JL;case 35674:return jL;case 35675:return QL;case 35676:return $L;case 5124:case 35670:return tU;case 35667:case 35671:return eU;case 35668:case 35672:return nU;case 35669:case 35673:return iU;case 5125:return aU;case 36294:return sU;case 36295:return rU;case 36296:return oU;case 35678:case 36198:case 36298:case 36306:case 35682:return lU;case 35679:case 36299:case 36307:return cU;case 35680:case 36300:case 36308:case 36293:return uU;case 36289:case 36303:case 36311:case 36292:return dU}}function w2(e,t){e.seq.push(t),e.map[t.id]=t}function fU(e,t,n){let i=e.name,a=i.length;for(bx.lastIndex=0;;){let s=bx.exec(i),r=bx.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){w2(n,c===void 0?new Sx(o,e,t):new Mx(o,e,t));break}else{let f=n.map[o];f===void 0&&(f=new wx(o),w2(n,f)),n=f}}}function E2(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function gU(e,t){let n=e.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=a;r<s;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function vU(e){he._getMatrix(T2,he.workingColorSpace,e);let t=`mat3( ${T2.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case su:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function A2(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+gU(e.getShaderSource(t),o)}else return s}function xU(e,t){let n=vU(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function bU(e,t){let n=yU[t];return n===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function _U(){he.getLuminanceCoefficients(zp);let e=zp.x.toFixed(4),t=zp.y.toFixed(4),n=zp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ku).join(`
`)}function MU(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function wU(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let s=e.getActiveAttrib(t,a),r=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function ku(e){return e!==""}function C2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function R2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ex(e){return e.replace(EU,TU)}function TU(e,t){let n=ee[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ex(n)}function N2(e){return e.replace(AU,CU)}function CU(e,t,n,i){let a="";for(let s=parseInt(t);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function D2(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function NU(e){return RU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function LU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":DU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function OU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":UU[e.combine]||"ENVMAP_BLENDING_NONE"}function IU(e,t,n,i){let a=e.getContext(),s=n.defines,r=n.vertexShader,o=n.fragmentShader,l=NU(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LU(n),f=OU(n),u=SU(n),p=MU(s),v=a.createProgram(),S,y,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ku).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ku).join(`
`),y.length>0&&(y+=`
`)):(S=[D2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ku).join(`
`),y=[D2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oa?"#define TONE_MAPPING":"",n.toneMapping!==Oa?ee.tonemapping_pars_fragment:"",n.toneMapping!==Oa?bU("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,xU("linearToOutputTexel",n.outputColorSpace),_U(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ku).join(`
`)),r=Ex(r),r=C2(r,n),r=R2(r,n),o=Ex(o),o=C2(o,n),o=R2(o,n),r=N2(r),o=N2(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",n.glslVersion===hx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let m=d+S+r,x=d+y+o,b=E2(a,a.VERTEX_SHADER,m),E=E2(a,a.FRAGMENT_SHADER,x);a.attachShader(v,b),a.attachShader(v,E),n.index0AttributeName!==void 0?a.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(R){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(v)||"",z=a.getShaderInfoLog(b)||"",W=a.getShaderInfoLog(E)||"",O=I.trim(),q=z.trim(),j=W.trim(),V=!0,it=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,b,E);else{let X=A2(a,b,"vertex"),tt=A2(a,E,"fragment");Yt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+tt)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(q===""||j==="")&&(it=!1);it&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:q,prefix:S},fragmentShader:{log:j,prefix:y}})}a.deleteShader(b),a.deleteShader(E),g=new Bl(a,v),_=wU(a,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=a.getProgramParameter(v,pU)),L},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mU++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}function kU(e){return e===mr||e===Uu||e===Ou}function zU(e,t,n,i,a,s){let r=new Al,o=new Tx,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,_,L,R,I,z){let W=R.fog,O=I.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||q,j),it=u[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=tt!==void 0?tt.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Ot,K,Y,at;if(it){let At=Pa[it];Ot=At.vertexShader,K=At.fragmentShader}else{Ot=g.vertexShader,K=g.fragmentShader;let At=o.getVertexShaderStage(g),ge=o.getFragmentShaderStage(g);o.update(g,At,ge),Y=At.id,at=ge.id}let St=e.getRenderTarget(),ht=e.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,Lt=!!g.map,qt=!!g.matcap,zt=!!V,mt=zt&&V.isPMREMTexture===!0,It=!!g.aoMap,re=!!g.lightMap,jt=!!g.bumpMap&&g.wireframe===!1,fe=!!g.normalMap,cn=!!g.displacementMap,Ze=!!g.emissiveMap,Ln=!!g.metalnessMap,Gn=!!g.roughnessMap,ti=g.anisotropy>0,B=g.clearcoat>0,Vn=g.diffuseRoughness>0,Ae=g.dispersion>0,Ce=g.retroreflectivity>0,wt=g.iridescence>0,He=g.sheen>0,Ft=g.transmission>0,Gt=ti&&!!g.anisotropyMap,N=B&&!!g.clearcoatMap,M=B&&!!g.clearcoatNormalMap,F=B&&!!g.clearcoatRoughnessMap,dt=Vn&&!!g.diffuseRoughnessMap,J=wt&&!!g.iridescenceMap,xt=wt&&!!g.iridescenceThicknessMap,bt=He&&!!g.sheenColorMap,et=He&&!!g.sheenRoughnessMap,nt=!!g.specularMap,yt=!!g.specularColorMap,P=!!g.specularIntensityMap,st=Ft&&!!g.transmissionMap,$=Ft&&!!g.thicknessMap,Mt=!!g.gradientMap,gt=!!g.alphaMap,_t=g.alphaTest>0,Bt=!!g.alphaHash,Qt=!!g.extensions,pt=Oa;g.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(pt=e.toneMapping);let Ht=mt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Jt={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:Ot,fragmentShader:K,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,outputColorSpace:St===null?e.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:qt,envMap:zt,envMapMode:zt&&V.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ht.length-1:null,envMapSize:mt?Ht[0].width:null,aoMap:It,lightMap:re,bumpMap:jt,normalMap:fe,displacementMap:cn,emissiveMap:Ze,normalMapObjectSpace:fe&&g.normalMapType===Qw,normalMapTangentSpace:fe&&g.normalMapType===Pp,packedNormalMap:fe&&g.normalMapType===Pp&&kU(g.normalMap.format),metalnessMap:Ln,roughnessMap:Gn,anisotropy:ti,anisotropyMap:Gt,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Vn,diffuseRoughnessMap:dt,dispersion:Ae,retroreflection:Ce,iridescence:wt,iridescenceMap:J,iridescenceThicknessMap:xt,sheen:He,sheenColorMap:bt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:yt,specularIntensityMap:P,transmission:Ft,transmissionMap:st,thicknessMap:$,gradientMap:Mt,opaque:g.transparent===!1&&g.blending===Pl&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:Bt,combine:g.combine,mapUv:Lt&&p(g.map.channel),aoMapUv:It&&p(g.aoMap.channel),lightMapUv:re&&p(g.lightMap.channel),bumpMapUv:jt&&p(g.bumpMap.channel),normalMapUv:fe&&p(g.normalMap.channel),displacementMapUv:cn&&p(g.displacementMap.channel),emissiveMapUv:Ze&&p(g.emissiveMap.channel),metalnessMapUv:Ln&&p(g.metalnessMap.channel),roughnessMapUv:Gn&&p(g.roughnessMap.channel),anisotropyMapUv:Gt&&p(g.anisotropyMap.channel),clearcoatMapUv:N&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(g.sheenRoughnessMap.channel),specularMapUv:nt&&p(g.specularMap.channel),specularColorMapUv:yt&&p(g.specularColorMap.channel),specularIntensityMapUv:P&&p(g.specularIntensityMap.channel),transmissionMapUv:st&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:gt&&p(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fe||ti),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Lt||gt),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:z.filter(At=>At.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===Se,decodeVideoTextureEmissive:Ze&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===Se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ua,flipSided:g.side===$n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function S(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)_.push(L),_.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(y(_,g),d(_,g),_.push(e.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()}function y(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function d(g,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function m(g){let _=u[g.type],L;if(_){let R=Pa[_];L=h2.clone(R.uniforms)}else L=g.uniforms;return L}function x(g,_){let L=h.get(_);return L!==void 0?++L.usedTimes:(L=new IU(e,_,g,a),c.push(L),h.set(_,L)),L}function b(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:x,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:T}}function BU(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function a(r,o,l){e.get(r)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:s}}function FU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function L2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function U2(){let e=[],t=0,n=[],i=[],a=[];function s(){t=0,n.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,S,y,d){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:y,group:d},e[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=v,m.materialVariant=r(u),m.groupOrder=S,m.renderOrder=u.renderOrder,m.z=y,m.group=d),t++,m}function l(u,p,v,S,y,d,m){m.reversedDepth===!0&&(y=-y);let x=o(u,p,v,S,y,d);v.transmission>0?i.push(x):v.transparent===!0?a.push(x):n.push(x)}function c(u,p,v,S,y,d){let m=o(u,p,v,S,y,d);v.transmission>0?i.unshift(m):v.transparent===!0?a.unshift(m):n.unshift(m)}function h(u,p){n.length>1&&n.sort(u||FU),i.length>1&&i.sort(p||L2),a.length>1&&a.sort(p||L2)}function f(){for(let u=t,p=e.length;u<p;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:f,sort:h}}function HU(){let e=new WeakMap;function t(i,a){let s=e.get(i),r;return s===void 0?(r=new U2,e.set(i,[r])):a>=s.length?(r=new U2,s.push(r)):r=s[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function GU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new se};break;case"SpotLight":n={position:new G,direction:new G,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new se,groundColor:new se};break;case"RectAreaLight":n={color:new se,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function VU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function XU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function YU(e){let t=new GU,n=VU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let a=new G,s=new Fe,r=new Fe;function o(c){let h=0,f=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,v=0,S=0,y=0,d=0,m=0,x=0,b=0,E=0,T=0,g=0,_=0,L=0,R=0;c.sort(XU);for(let z=0,W=c.length;z<W;z++){let O=c[z],q=O.color,j=O.intensity,V=O.distance,it=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===mr?it=O.shadow.map.texture:it=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=q.r*j,f+=q.g*j,u+=q.b*j;else if(O.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(O.sh.coefficients[X],j);R++}else if(O.isSunLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let tt=O.shadow,rt=n.get(O);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[v]=rt,i.sunShadowMap[v]=it;let vt=tt.getViewportCount();for(let Ot=0;Ot<vt;Ot++)i.sunShadowMatrix[S+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[S+Ot]=tt._cascadeData[Ot];S+=vt,v++}i.sun[p]=X,p++}else if(O.isDirectionalLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let tt=O.shadow,rt=n.get(O);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.directionalShadow[y]=rt,i.directionalShadowMap[y]=it,i.directionalShadowMatrix[y]=O.shadow.matrix,E++}i.directional[y]=X,y++}else if(O.isSpotLight){let X=t.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(q).multiplyScalar(j),X.distance=V,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,i.spot[m]=X;let tt=O.shadow;if(O.map&&(i.spotLightMap[_]=O.map,_++,tt.updateMatrices(O),O.castShadow&&L++),i.spotLightMatrix[m]=tt.matrix,O.castShadow){let rt=n.get(O);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.spotShadow[m]=rt,i.spotShadowMap[m]=it,g++}m++}else if(O.isRectAreaLight){let X=t.get(O);X.color.copy(q).multiplyScalar(j),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=X,x++}else if(O.isPointLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let tt=O.shadow,rt=n.get(O);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,i.pointShadow[d]=rt,i.pointShadowMap[d]=it,i.pointShadowMatrix[d]=O.shadow.matrix,T++}i.point[d]=X,d++}else if(O.isHemisphereLight){let X=t.get(O);X.skyColor.copy(O.color).multiplyScalar(j),X.groundColor.copy(O.groundColor).multiplyScalar(j),i.hemi[b]=X,b++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==p||I.directionalLength!==y||I.pointLength!==d||I.spotLength!==m||I.rectAreaLength!==x||I.hemiLength!==b||I.numSunShadows!==v||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==g||I.numSpotMaps!==_||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=y,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=b,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-L,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=p,I.directionalLength=y,I.pointLength=d,I.spotLength=m,I.rectAreaLength=x,I.hemiLength=b,I.numSunShadows=v,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=g,I.numSpotMaps=_,I.numLightProbes=R,i.version=WU++)}function l(c,h){let f=0,u=0,p=0,v=0,S=0,y=0,d=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let b=c[m];if(b.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),u++}else if(b.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),v++}else if(b.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),r.identity(),s.copy(b.matrixWorld),s.premultiply(d),r.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(b.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let E=i.hemi[y];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),y++}}}return{setup:o,setupView:l,state:i}}function O2(e){let t=new YU(e),n=[],i=[],a=[];function s(f){h.camera=f,n.length=0,i.length=0,a.length=0}function r(f){f.isLightProbeGrid?a.push(f):n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),a.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function qU(e){let t=new WeakMap;function n(a,s=0){let r=t.get(a),o;return r===void 0?(o=new O2(e),t.set(a,[o])):s>=r.length?(o=new O2(e),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function QU(e,t,n){let i=new cr,a=new te,s=new te,r=new Ye,o=new Pf,l=new kf,c={},h=n.maxTextureSize,f={[pr]:$n,[$n]:pr,[Ua]:Ua},u=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:ZU,fragmentShader:KU}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new ia;v.setAttribute("position",new Ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ri(v,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let d=this.type;this.render=function(T,g,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===Rw&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Au);let L=e.getRenderTarget(),R=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),z=e.state;z.setBlending(jr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=d!==this.type;W&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=T.length;O<q;O++){let j=T[O],V=j.shadow;if(V===void 0){Wt("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let it=V.getFrameExtents();a.multiply(it),s.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/it.x),a.x=s.x*it.x,V.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/it.y),a.y=s.y*it.y,V.mapSize.y=s.y));let X=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||W===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Il){if(j.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ci(a.x,a.y,{format:mr,type:ra,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new ps(a.x,a.y,sa),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=hs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn}else j.isPointLight?(V.map=new zu(a.x),V.map.depthTexture=new pu(a.x,aa)):(V.map=new Ci(a.x,a.y),V.map.depthTexture=new ps(a.x,a.y,aa)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=hs,this.type===Au?(V.map.depthTexture.compareFunction=X?ux:cx,V.map.depthTexture.minFilter=Qn,V.map.depthTexture.magFilter=Qn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,_);let rt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:_.layers;for(let vt=0;vt<tt;vt++){let Ot=V.getCamera(vt);if(j.isPointLight){let K=V.camera,Y=V.matrix,at=j.distance||K.far;at!==K.far&&(K.far=at,K.updateProjectionMatrix()),Pu.setFromMatrixPosition(j.matrixWorld),K.position.copy(Pu),_x.copy(K.position),_x.add(JU[vt]),K.up.copy(jU[vt]),K.lookAt(_x),K.updateMatrixWorld(),Y.makeTranslation(-Pu.x,-Pu.y,-Pu.z),I2.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(I2,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,vt),e.clear();else{vt===0&&(e.setRenderTarget(V.map),e.clear());let K=V.getViewport(vt);r.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),z.viewport(r)}i=V.getFrustum(vt),b(g,_,Ot,j,rt,this.type)}V.isPointLightShadow!==!0&&this.type===Il&&m(V,_),V.needsUpdate=!1}d=this.type,y.needsUpdate=!1,e.setRenderTarget(L,R,I)};function m(T,g){let _=t.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ci(a.x,a.y,{format:mr,type:ra}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,_,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,_,p,S,null)}function x(T,g,_,L){let R=null,I=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=_.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=R.uuid,W=g.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let q=O[W];q===void 0&&(q=R.clone(),O[W]=q,g.addEventListener("dispose",E)),R=q}if(R.visible=g.visible,R.wireframe=g.wireframe,L===Il?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=e.properties.get(R);z.light=_}return R}function b(T,g,_,L,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Il)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let O=t.update(T),q=T.material;if(Array.isArray(q)){let j=O.groups;for(let V=0,it=j.length;V<it;V++){let X=j[V],tt=q[X.materialIndex];if(tt&&tt.visible){let rt=x(T,tt,L,I);T.onBeforeShadow(e,T,g,_,O,rt,X),e.renderBufferDirect(_,null,O,rt,T,X),T.onAfterShadow(e,T,g,_,O,rt,X)}}}else if(q.visible){let j=x(T,q,L,I);T.onBeforeShadow(e,T,g,_,O,j,null),e.renderBufferDirect(_,null,O,j,T,null),T.onAfterShadow(e,T,g,_,O,j,null)}}let W=T.children;for(let O=0,q=W.length;O<q;O++)b(W[O],g,_,L,R,I)}function E(T){T.target.removeEventListener("dispose",E);for(let _ in c){let L=c[_],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function $U(e,t){function n(){let P=!1,st=new Ye,$=null,Mt=new Ye(0,0,0,0);return{setMask:function(gt){$!==gt&&!P&&(e.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){P=gt},setClear:function(gt,_t,Bt,Qt,pt){pt===!0&&(gt*=Qt,_t*=Qt,Bt*=Qt),st.set(gt,_t,Bt,Qt),Mt.equals(st)===!1&&(e.clearColor(gt,_t,Bt,Qt),Mt.copy(st))},reset:function(){P=!1,$=null,Mt.set(-1,0,0,0)}}}function i(){let P=!1,st=!1,$=null,Mt=null,gt=null;return{setReversed:function(_t){if(st!==_t){let Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),st=_t;let Qt=gt;gt=null,this.setClear(Qt)}},getReversed:function(){return st},setTest:function(_t){_t?ht(e.DEPTH_TEST):Dt(e.DEPTH_TEST)},setMask:function(_t){$!==_t&&!P&&(e.depthMask(_t),$=_t)},setFunc:function(_t){if(st&&(_t=c2[_t]),Mt!==_t){switch(_t){case xf:e.depthFunc(e.NEVER);break;case yf:e.depthFunc(e.ALWAYS);break;case bf:e.depthFunc(e.LESS);break;case Ml:e.depthFunc(e.LEQUAL);break;case _f:e.depthFunc(e.EQUAL);break;case Sf:e.depthFunc(e.GEQUAL);break;case Mf:e.depthFunc(e.GREATER);break;case wf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Mt=_t}},setLocked:function(_t){P=_t},setClear:function(_t){gt!==_t&&(gt=_t,st&&(_t=1-_t),e.clearDepth(_t))},reset:function(){P=!1,$=null,Mt=null,gt=null,st=!1}}}function a(){let P=!1,st=null,$=null,Mt=null,gt=null,_t=null,Bt=null,Qt=null,pt=null;return{setTest:function(Ht){P||(Ht?ht(e.STENCIL_TEST):Dt(e.STENCIL_TEST))},setMask:function(Ht){st!==Ht&&!P&&(e.stencilMask(Ht),st=Ht)},setFunc:function(Ht,Jt,At){($!==Ht||Mt!==Jt||gt!==At)&&(e.stencilFunc(Ht,Jt,At),$=Ht,Mt=Jt,gt=At)},setOp:function(Ht,Jt,At){(_t!==Ht||Bt!==Jt||Qt!==At)&&(e.stencilOp(Ht,Jt,At),_t=Ht,Bt=Jt,Qt=At)},setLocked:function(Ht){P=Ht},setClear:function(Ht){pt!==Ht&&(e.clearStencil(Ht),pt=Ht)},reset:function(){P=!1,st=null,$=null,Mt=null,gt=null,_t=null,Bt=null,Qt=null,pt=null}}}let s=new n,r=new i,o=new a,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,v=[],S=null,y=!1,d=null,m=null,x=null,b=null,E=null,T=null,g=null,_=new se(0,0,0),L=0,R=!1,I=null,z=null,W=null,O=null,q=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,it=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=it>=2);let tt=null,rt={},vt=e.getParameter(e.SCISSOR_BOX),Ot=e.getParameter(e.VIEWPORT),K=new Ye().fromArray(vt),Y=new Ye().fromArray(Ot);function at(P,st,$,Mt){let gt=new Uint8Array(4),_t=e.createTexture();e.bindTexture(P,_t),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<$;Bt++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,Mt,0,e.RGBA,e.UNSIGNED_BYTE,gt):e.texImage2D(st+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,gt);return _t}let St={};St[e.TEXTURE_2D]=at(e.TEXTURE_2D,e.TEXTURE_2D,1),St[e.TEXTURE_CUBE_MAP]=at(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[e.TEXTURE_2D_ARRAY]=at(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),St[e.TEXTURE_3D]=at(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(e.DEPTH_TEST),r.setFunc(Ml),jt(!1),fe(Gv),ht(e.CULL_FACE),It(jr);function ht(P){h[P]!==!0&&(e.enable(P),h[P]=!0)}function Dt(P){h[P]!==!1&&(e.disable(P),h[P]=!1)}function Pt(P,st){return u[P]!==st?(e.bindFramebuffer(P,st),u[P]=st,P===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=st),P===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Lt(P,st){let $=v,Mt=!1;if(P){$=p.get(st),$===void 0&&($=[],p.set(st,$));let gt=P.textures;if($.length!==gt.length||$[0]!==e.COLOR_ATTACHMENT0){for(let _t=0,Bt=gt.length;_t<Bt;_t++)$[_t]=e.COLOR_ATTACHMENT0+_t;$.length=gt.length,Mt=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,Mt=!0);Mt&&e.drawBuffers($)}function qt(P){return S!==P?(e.useProgram(P),S=P,!0):!1}let zt={[Qr]:e.FUNC_ADD,[Dw]:e.FUNC_SUBTRACT,[Lw]:e.FUNC_REVERSE_SUBTRACT};zt[Uw]=e.MIN,zt[Ow]=e.MAX;let mt={[Iw]:e.ZERO,[Pw]:e.ONE,[kw]:e.SRC_COLOR,[Yv]:e.SRC_ALPHA,[Vw]:e.SRC_ALPHA_SATURATE,[Hw]:e.DST_COLOR,[Bw]:e.DST_ALPHA,[zw]:e.ONE_MINUS_SRC_COLOR,[qv]:e.ONE_MINUS_SRC_ALPHA,[Gw]:e.ONE_MINUS_DST_COLOR,[Fw]:e.ONE_MINUS_DST_ALPHA,[Ww]:e.CONSTANT_COLOR,[Xw]:e.ONE_MINUS_CONSTANT_COLOR,[Yw]:e.CONSTANT_ALPHA,[qw]:e.ONE_MINUS_CONSTANT_ALPHA};function It(P,st,$,Mt,gt,_t,Bt,Qt,pt,Ht){if(P===jr){y===!0&&(Dt(e.BLEND),y=!1);return}if(y===!1&&(ht(e.BLEND),y=!0),P!==Nw){if(P!==d||Ht!==R){if((m!==Qr||E!==Qr)&&(e.blendEquation(e.FUNC_ADD),m=Qr,E=Qr),Ht)switch(P){case Pl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vv:e.blendFunc(e.ONE,e.ONE);break;case Wv:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Yt("WebGLState: Invalid blending: ",P);break}else switch(P){case Pl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vv:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wv:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xv:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",P);break}x=null,b=null,T=null,g=null,_.set(0,0,0),L=0,d=P,R=Ht}return}gt=gt||st,_t=_t||$,Bt=Bt||Mt,(st!==m||gt!==E)&&(e.blendEquationSeparate(zt[st],zt[gt]),m=st,E=gt),($!==x||Mt!==b||_t!==T||Bt!==g)&&(e.blendFuncSeparate(mt[$],mt[Mt],mt[_t],mt[Bt]),x=$,b=Mt,T=_t,g=Bt),(Qt.equals(_)===!1||pt!==L)&&(e.blendColor(Qt.r,Qt.g,Qt.b,pt),_.copy(Qt),L=pt),d=P,R=!1}function re(P,st){P.side===Ua?Dt(e.CULL_FACE):ht(e.CULL_FACE);let $=P.side===$n;st&&($=!$),jt($),P.blending===Pl&&P.transparent===!1?It(jr):It(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),s.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ze(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ht(e.SAMPLE_ALPHA_TO_COVERAGE):Dt(e.SAMPLE_ALPHA_TO_COVERAGE)}function jt(P){I!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),I=P)}function fe(P){P!==Aw?(ht(e.CULL_FACE),P!==z&&(P===Gv?e.cullFace(e.BACK):P===Cw?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Dt(e.CULL_FACE),z=P}function cn(P){P!==W&&(V&&e.lineWidth(P),W=P)}function Ze(P,st,$){P?(ht(e.POLYGON_OFFSET_FILL),(O!==st||q!==$)&&(O=st,q=$,r.getReversed()&&(st=-st,$=-$),e.polygonOffset(st,$))):Dt(e.POLYGON_OFFSET_FILL)}function Ln(P){P?ht(e.SCISSOR_TEST):Dt(e.SCISSOR_TEST)}function Gn(P){P===void 0&&(P=e.TEXTURE0+j-1),tt!==P&&(e.activeTexture(P),tt=P)}function ti(P,st,$){$===void 0&&(tt===null?$=e.TEXTURE0+j-1:$=tt);let Mt=rt[$];Mt===void 0&&(Mt={type:void 0,texture:void 0},rt[$]=Mt),(Mt.type!==P||Mt.texture!==st)&&(tt!==$&&(e.activeTexture($),tt=$),e.bindTexture(P,st||St[P]),Mt.type=P,Mt.texture=st)}function B(){let P=rt[tt];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Vn(){try{e.compressedTexImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Ae(){try{e.compressedTexImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function wt(){try{e.texSubImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Ft(){try{e.compressedTexSubImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function Gt(){try{e.texStorage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function N(){try{e.texStorage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function M(){try{e.texImage2D(...arguments)}catch(P){Yt("WebGLState:",P)}}function F(){try{e.texImage3D(...arguments)}catch(P){Yt("WebGLState:",P)}}function dt(P){return f[P]!==void 0?f[P]:e.getParameter(P)}function J(P,st){f[P]!==st&&(e.pixelStorei(P,st),f[P]=st)}function xt(P){K.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function bt(P){Y.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function et(P,st){let $=c.get(st);$===void 0&&($=new WeakMap,c.set(st,$));let Mt=$.get(P);Mt===void 0&&(Mt=e.getUniformBlockIndex(st,P.name),e.uniformBlockBinding(st,Mt,Mt),$.set(P,Mt))}function nt(P,st,$){let gt=c.get(st).get(P);l[gt]!==$&&(e.bindBufferBase(e.UNIFORM_BUFFER,gt,$),l[gt]=$)}function yt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,rt={},u={},l={},p=new WeakMap,v=[],S=null,y=!1,d=null,m=null,x=null,b=null,E=null,T=null,g=null,_=new se(0,0,0),L=0,R=!1,I=null,z=null,W=null,O=null,q=null,K.set(0,0,e.canvas.width,e.canvas.height),Y.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ht,disable:Dt,bindFramebuffer:Pt,drawBuffers:Lt,useProgram:qt,setBlending:It,setMaterial:re,setFlipSided:jt,setCullFace:fe,setLineWidth:cn,setPolygonOffset:Ze,setScissorTest:Ln,activeTexture:Gn,bindTexture:ti,unbindTexture:B,compressedTexImage2D:Vn,compressedTexImage3D:Ae,texImage2D:M,texImage3D:F,pixelStorei:J,getParameter:dt,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Gt,texStorage3D:N,texSubImage2D:Ce,texSubImage3D:wt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ft,scissor:xt,viewport:bt,reset:yt}}function tO(e,t,n,i,a,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f=new Set,u,p=new WeakMap,v=new Set,S=new FinalizationRegistry(N=>v.delete(N)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,M){return y?new OffscreenCanvas(N,M):ru("canvas")}function m(N,M,F){let dt=1,J=Gt(N);if((J.width>F||J.height>F)&&(dt=F/Math.max(J.width,J.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(dt*J.width),bt=Math.floor(dt*J.height);u===void 0&&(u=d(xt,bt));let et=M?d(xt,bt):u;return et.width=xt,et.height=bt,et.getContext("2d").drawImage(N,0,0,xt,bt),Wt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+xt+"x"+bt+")."),et}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),N;return N}function x(N){return N.generateMipmaps}function b(N){e.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(N,M,F,dt,J,xt=!1){if(N!==null){if(e[N]!==void 0)return e[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let bt;dt&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=M;if(M===e.RED&&(F===e.FLOAT&&(et=e.R32F),F===e.HALF_FLOAT&&(et=e.R16F),F===e.UNSIGNED_BYTE&&(et=e.R8),F===e.UNSIGNED_SHORT&&bt&&(et=bt.R16_EXT),F===e.SHORT&&bt&&(et=bt.R16_SNORM_EXT)),M===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(et=e.R8UI),F===e.UNSIGNED_SHORT&&(et=e.R16UI),F===e.UNSIGNED_INT&&(et=e.R32UI),F===e.BYTE&&(et=e.R8I),F===e.SHORT&&(et=e.R16I),F===e.INT&&(et=e.R32I)),M===e.RG&&(F===e.FLOAT&&(et=e.RG32F),F===e.HALF_FLOAT&&(et=e.RG16F),F===e.UNSIGNED_BYTE&&(et=e.RG8),F===e.UNSIGNED_SHORT&&bt&&(et=bt.RG16_EXT),F===e.SHORT&&bt&&(et=bt.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(et=e.RG8UI),F===e.UNSIGNED_SHORT&&(et=e.RG16UI),F===e.UNSIGNED_INT&&(et=e.RG32UI),F===e.BYTE&&(et=e.RG8I),F===e.SHORT&&(et=e.RG16I),F===e.INT&&(et=e.RG32I)),M===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(et=e.RGB8UI),F===e.UNSIGNED_SHORT&&(et=e.RGB16UI),F===e.UNSIGNED_INT&&(et=e.RGB32UI),F===e.BYTE&&(et=e.RGB8I),F===e.SHORT&&(et=e.RGB16I),F===e.INT&&(et=e.RGB32I)),M===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(et=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(et=e.RGBA16UI),F===e.UNSIGNED_INT&&(et=e.RGBA32UI),F===e.BYTE&&(et=e.RGBA8I),F===e.SHORT&&(et=e.RGBA16I),F===e.INT&&(et=e.RGBA32I)),M===e.RGB&&(F===e.UNSIGNED_SHORT&&bt&&(et=bt.RGB16_EXT),F===e.SHORT&&bt&&(et=bt.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(et=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(et=e.R11F_G11F_B10F)),M===e.RGBA){let nt=xt?su:he.getTransfer(J);F===e.FLOAT&&(et=e.RGBA32F),F===e.HALF_FLOAT&&(et=e.RGBA16F),F===e.UNSIGNED_BYTE&&(et=nt===Se?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&bt&&(et=bt.RGBA16_EXT),F===e.SHORT&&bt&&(et=bt.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(et=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(et=e.RGB5_A1)}return(et===e.R16F||et===e.R32F||et===e.RG16F||et===e.RG32F||et===e.RGBA16F||et===e.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(N,M){let F;return N?M===null||M===aa||M===to?F=e.DEPTH24_STENCIL8:M===sa?F=e.DEPTH32F_STENCIL8:M===zl&&(F=e.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===aa||M===to?F=e.DEPTH_COMPONENT24:M===sa?F=e.DEPTH_COMPONENT32F:M===zl&&(F=e.DEPTH_COMPONENT16),F}function _(N,M){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Sn&&N.minFilter!==Qn?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function L(N){let M=new WeakRef(N);i.get(N).__ref=M,v.add(M),S.register(N,M,M)}function R(N){let M=i.get(N).__ref;M!==void 0&&(v.delete(M),S.unregister(M))}function I(N){W(N.target)}function z(N){O(N.target)}function W(N){N.removeEventListener("dispose",I),R(N),j(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function O(N){N.removeEventListener("dispose",z),R(N),it(N)}function q(){for(let N of v){let M=N.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):W(M))}v.clear(),f.clear()}function j(N){let M=i.get(N);if(M.__webglInit===void 0)return;let F=N.source,dt=p.get(F);if(dt){let J=dt[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(N),Object.keys(dt).length===0&&p.delete(F)}i.remove(N)}function V(N){let M=i.get(N);e.deleteTexture(M.__webglTexture);let F=N.source,dt=p.get(F);delete dt[M.__cacheKey],r.memory.textures--}function it(N){let M=i.get(N);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=N.depthTexture;if(F&&F.renderTarget===N&&W(F),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let xt=0;xt<M.__webglFramebuffer[J].length;xt++)e.deleteFramebuffer(M.__webglFramebuffer[J][xt]);else e.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)e.deleteFramebuffer(M.__webglFramebuffer[J]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let dt=N.textures;for(let J=0,xt=dt.length;J<xt;J++){let bt=i.get(dt[J]);bt.__webglTexture&&(e.deleteTexture(bt.__webglTexture),r.memory.textures--),i.remove(dt[J])}i.remove(N)}let X=0;function tt(){X=0}function rt(){return X}function vt(N){X=N}function Ot(){let N=X;return N>=a.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,N}function K(N){let M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.mipmapsAutoUpdate),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function Y(N,M){let F=i.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&F.__version!==N.version){let dt=N.image;if(dt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(F,N,M);return}}else N.isExternalTexture&&(F.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+M)}function at(N,M){let F=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&F.__version!==N.version){re(F,N,M);return}else N.isExternalTexture&&(F.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+M)}function St(N,M){let F=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&F.__version!==N.version){re(F,N,M);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+M)}function ht(N,M){let F=i.get(N);if(N.version>0&&F.__version!==N.version){jt(F,N,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+M)}let Dt={[Ef]:e.REPEAT,[Ca]:e.CLAMP_TO_EDGE,[Tf]:e.MIRRORED_REPEAT},Pt={[Sn]:e.NEAREST,[Jw]:e.NEAREST_MIPMAP_NEAREST,[Cu]:e.NEAREST_MIPMAP_LINEAR,[Qn]:e.LINEAR,[$f]:e.LINEAR_MIPMAP_NEAREST,[ms]:e.LINEAR_MIPMAP_LINEAR},Lt={[t2]:e.NEVER,[dx]:e.ALWAYS,[e2]:e.LESS,[cx]:e.LEQUAL,[n2]:e.EQUAL,[ux]:e.GEQUAL,[i2]:e.GREATER,[a2]:e.NOTEQUAL};function qt(N,M){if(M.type===sa&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qn||M.magFilter===$f||M.magFilter===Cu||M.magFilter===ms||M.minFilter===Qn||M.minFilter===$f||M.minFilter===Cu||M.minFilter===ms)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(N,e.TEXTURE_WRAP_S,Dt[M.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,Dt[M.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,Dt[M.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,Pt[M.magFilter]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,Pt[M.minFilter]),M.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Sn||M.minFilter!==Cu&&M.minFilter!==ms||M.type===sa&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function zt(N,M){let F=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",I),L(M));let dt=M.source,J=p.get(dt);J===void 0&&(J={},p.set(dt,J));let xt=K(M);if(xt!==N.__cacheKey){J[xt]===void 0&&(J[xt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[xt].usedTimes++;let bt=J[N.__cacheKey];bt!==void 0&&(J[N.__cacheKey].usedTimes--,bt.usedTimes===0&&V(M)),N.__cacheKey=xt,N.__webglTexture=J[xt].texture}return F}function mt(N,M,F){return Math.floor(Math.floor(N/F)/M)}function It(N,M,F,dt){let xt=N.updateRanges;if(xt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,F,dt,M.data);else{xt.sort((P,st)=>P.start-st.start);let bt=0;for(let P=1;P<xt.length;P++){let st=xt[bt],$=xt[P],Mt=st.start+st.count,gt=mt($.start,M.width,4),_t=mt(st.start,M.width,4);$.start<=Mt+1&&gt===_t&&mt($.start+$.count-1,M.width,4)===gt?st.count=Math.max(st.count,$.start+$.count-st.start):(++bt,xt[bt]=$)}xt.length=bt+1;let et=n.getParameter(e.UNPACK_ROW_LENGTH),nt=n.getParameter(e.UNPACK_SKIP_PIXELS),yt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let P=0,st=xt.length;P<st;P++){let $=xt[P],Mt=Math.floor($.start/4),gt=Math.ceil($.count/4),_t=Mt%M.width,Bt=Math.floor(Mt/M.width),Qt=gt,pt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,_t),n.pixelStorei(e.UNPACK_SKIP_ROWS,Bt),n.texSubImage2D(e.TEXTURE_2D,0,_t,Bt,Qt,pt,F,dt,M.data)}N.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,et),n.pixelStorei(e.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(e.UNPACK_SKIP_ROWS,yt)}}function re(N,M,F){let dt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(dt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(dt=e.TEXTURE_3D);let J=zt(N,M),xt=M.source;n.bindTexture(dt,N.__webglTexture,e.TEXTURE0+F);let bt=i.get(xt);if(xt.version!==bt.__version||J===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pt=he.getPrimaries(he.workingColorSpace),Ht=M.colorSpace===vs?null:he.getPrimaries(M.colorSpace),Jt=M.colorSpace===vs||pt===Ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let nt=m(M.image,!1,a.maxTextureSize);nt=Ft(M,nt);let yt=s.convert(M.format,M.colorSpace),P=s.convert(M.type),st=T(M.internalFormat,yt,P,M.normalized,M.colorSpace,M.isVideoTexture);qt(dt,M);let $,Mt=M.mipmaps,gt=M.isVideoTexture!==!0,_t=bt.__version===void 0||J===!0,Bt=xt.dataReady,Qt=_(M,nt);if(M.isDepthTexture)st=g(M.format===gs,M.type),_t&&(gt?n.texStorage2D(e.TEXTURE_2D,1,st,nt.width,nt.height):n.texImage2D(e.TEXTURE_2D,0,st,nt.width,nt.height,0,yt,P,null));else if(M.isDataTexture)if(Mt.length>0){gt&&_t&&n.texStorage2D(e.TEXTURE_2D,Qt,st,Mt[0].width,Mt[0].height);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)$=Mt[pt],gt?Bt&&n.texSubImage2D(e.TEXTURE_2D,pt,0,0,$.width,$.height,yt,P,$.data):n.texImage2D(e.TEXTURE_2D,pt,st,$.width,$.height,0,yt,P,$.data);M.generateMipmaps=!1}else gt?(_t&&n.texStorage2D(e.TEXTURE_2D,Qt,st,nt.width,nt.height),Bt&&It(M,nt,yt,P)):n.texImage2D(e.TEXTURE_2D,0,st,nt.width,nt.height,0,yt,P,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){gt&&_t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,st,Mt[0].width,Mt[0].height,nt.depth);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)if($=Mt[pt],M.format!==oa)if(yt!==null)if(gt){if(Bt)if(M.layerUpdates.size>0){let Jt=xx($.width,$.height,M.format,M.type);for(let At of M.layerUpdates){let ge=$.data.subarray(At*Jt/$.data.BYTES_PER_ELEMENT,(At+1)*Jt/$.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pt,0,0,At,$.width,$.height,1,yt,ge)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pt,0,0,0,$.width,$.height,nt.depth,yt,$.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pt,st,$.width,$.height,nt.depth,0,$.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Bt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,pt,0,0,0,$.width,$.height,nt.depth,yt,P,$.data):n.texImage3D(e.TEXTURE_2D_ARRAY,pt,st,$.width,$.height,nt.depth,0,yt,P,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{gt&&_t&&n.texStorage2D(e.TEXTURE_2D,Qt,st,Mt[0].width,Mt[0].height);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)$=Mt[pt],M.format!==oa?yt!==null?gt?Bt&&n.compressedTexSubImage2D(e.TEXTURE_2D,pt,0,0,$.width,$.height,yt,$.data):n.compressedTexImage2D(e.TEXTURE_2D,pt,st,$.width,$.height,0,$.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Bt&&n.texSubImage2D(e.TEXTURE_2D,pt,0,0,$.width,$.height,yt,P,$.data):n.texImage2D(e.TEXTURE_2D,pt,st,$.width,$.height,0,yt,P,$.data)}else if(M.isDataArrayTexture)if(gt){if(_t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,st,nt.width,nt.height,nt.depth),Bt)if(M.layerUpdates.size>0){let pt=xx(nt.width,nt.height,M.format,M.type);for(let Ht of M.layerUpdates){let Jt=nt.data.subarray(Ht*pt/nt.data.BYTES_PER_ELEMENT,(Ht+1)*pt/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ht,nt.width,nt.height,1,yt,P,Jt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,P,nt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,yt,P,nt.data);else if(M.isData3DTexture)gt?(_t&&n.texStorage3D(e.TEXTURE_3D,Qt,st,nt.width,nt.height,nt.depth),Bt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,P,nt.data)):n.texImage3D(e.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,yt,P,nt.data);else if(M.isFramebufferTexture){if(_t)if(gt)n.texStorage2D(e.TEXTURE_2D,Qt,st,nt.width,nt.height);else{let pt=nt.width,Ht=nt.height;for(let Jt=0;Jt<Qt;Jt++)n.texImage2D(e.TEXTURE_2D,Jt,st,pt,Ht,0,yt,P,null),pt>>=1,Ht>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let pt=e.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),nt.parentNode!==pt){pt.appendChild(nt),f.add(M),pt.onpaint=Ht=>{let Jt=Ht.changedElements;for(let At of f)Jt.includes(At.image)&&(At.needsUpdate=!0)},pt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,nt);else{let Jt=e.RGBA,At=e.RGBA,ge=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Jt,At,ge,nt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(gt&&_t){let pt=Gt(Mt[0]);n.texStorage2D(e.TEXTURE_2D,Qt,st,pt.width,pt.height)}for(let pt=0,Ht=Mt.length;pt<Ht;pt++)$=Mt[pt],gt?Bt&&n.texSubImage2D(e.TEXTURE_2D,pt,0,0,yt,P,$):n.texImage2D(e.TEXTURE_2D,pt,st,yt,P,$);M.generateMipmaps=!1}else if(gt){if(_t){let pt=Gt(nt);n.texStorage2D(e.TEXTURE_2D,Qt,st,pt.width,pt.height)}Bt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,yt,P,nt)}else n.texImage2D(e.TEXTURE_2D,0,st,yt,P,nt);x(M)&&M.mipmapsAutoUpdate===!0&&b(dt),bt.__version=xt.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function jt(N,M,F){if(M.image.length!==6)return;let dt=zt(N,M),J=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+F);let xt=i.get(J);if(J.version!==xt.__version||dt===!0){n.activeTexture(e.TEXTURE0+F);let bt=he.getPrimaries(he.workingColorSpace),et=M.colorSpace===vs?null:he.getPrimaries(M.colorSpace),nt=M.colorSpace===vs||bt===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,st=[];for(let At=0;At<6;At++)!yt&&!P?st[At]=m(M.image[At],!0,a.maxCubemapSize):st[At]=P?M.image[At].image:M.image[At],st[At]=Ft(M,st[At]);let $=st[0],Mt=s.convert(M.format,M.colorSpace),gt=s.convert(M.type),_t=T(M.internalFormat,Mt,gt,M.normalized,M.colorSpace),Bt=M.isVideoTexture!==!0,Qt=xt.__version===void 0||dt===!0,pt=J.dataReady,Ht=_(M,$);qt(e.TEXTURE_CUBE_MAP,M);let Jt;if(M.isDepthTexture){if(_t=g(M.format===gs,M.type),Qt)if(Bt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let At=0;At<6;At++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,$.width,$.height,0,Mt,gt,null)}else if(yt){Bt&&Qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ht,_t,$.width,$.height);for(let At=0;At<6;At++){Jt=st[At].mipmaps;for(let ge=0;ge<Jt.length;ge++){let tn=Jt[ge];M.format!==oa?Mt!==null?Bt?pt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,0,0,tn.width,tn.height,Mt,tn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,_t,tn.width,tn.height,0,tn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,0,0,tn.width,tn.height,Mt,gt,tn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge,_t,tn.width,tn.height,0,Mt,gt,tn.data)}}}else{if(Jt=M.mipmaps,Bt&&Qt){Jt.length>0&&Ht++;let At=Gt(st[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ht,_t,At.width,At.height)}for(let At=0;At<6;At++)if(P){Bt?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,st[At].width,st[At].height,Mt,gt,st[At].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,st[At].width,st[At].height,0,Mt,gt,st[At].data);for(let ge=0;ge<Jt.length;ge++){let Wi=Jt[ge].image[At].image;Bt?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,0,0,Wi.width,Wi.height,Mt,gt,Wi.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,_t,Wi.width,Wi.height,0,Mt,gt,Wi.data)}}else{Bt?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Mt,gt,st[At]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,Mt,gt,st[At]);for(let ge=0;ge<Jt.length;ge++){let tn=Jt[ge];Bt?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,0,0,Mt,gt,tn.image[At]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,ge+1,_t,Mt,gt,tn.image[At])}}}x(M)&&M.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),xt.__version=J.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function fe(N,M,F,dt,J,xt){let bt=s.convert(F.format,F.colorSpace),et=s.convert(F.type),nt=T(F.internalFormat,bt,et,F.normalized,F.colorSpace),yt=i.get(M),P=i.get(F);if(P.__renderTarget=M,!yt.__hasExternalTextures){let st=Math.max(1,M.width>>xt),$=Math.max(1,M.height>>xt);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?n.texImage3D(J,xt,nt,st,$,M.depth,0,bt,et,null):n.texImage2D(J,xt,nt,st,$,0,bt,et,null)}n.bindFramebuffer(e.FRAMEBUFFER,N),wt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,J,P.__webglTexture,0,Ce(M)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,dt,J,P.__webglTexture,xt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function cn(N,M,F){if(e.bindRenderbuffer(e.RENDERBUFFER,N),M.depthBuffer){let dt=M.depthTexture,J=dt&&dt.isDepthTexture?dt.type:null,xt=g(M.stencilBuffer,J),bt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;wt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(M),xt,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(M),xt,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,xt,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,N)}else{let dt=M.textures;for(let J=0;J<dt.length;J++){let xt=dt[J],bt=s.convert(xt.format,xt.colorSpace),et=s.convert(xt.type),nt=T(xt.internalFormat,bt,et,xt.normalized,xt.colorSpace);wt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(M),nt,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(M),nt,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,nt,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ze(N,M,F){let dt=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let xt=dt?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||xt.width!==M.width||xt.height!==M.height)&&(xt.width=M.width,xt.height=M.height,M.depthTexture.needsUpdate=!0),dt?ht(M.depthTexture,0):Y(M.depthTexture,0);let bt=J.__webglTexture,et=Ce(M),nt=dt?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,yt=M.depthTexture.format===gs?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===hs)wt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,nt,bt,0,et):e.framebufferTexture2D(e.FRAMEBUFFER,yt,nt,bt,0);else if(M.depthTexture.format===gs)wt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,nt,bt,0,et):e.framebufferTexture2D(e.FRAMEBUFFER,yt,nt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(N){let M=i.get(N),F=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){let dt=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),dt){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,dt.removeEventListener("dispose",J)};dt.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=dt}if(N.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let dt=0;dt<6;dt++)Ze(M.__webglFramebuffer[dt],N,dt);else N.texture.mipmaps.length>0?Ze(M.__webglFramebuffer[0],N,0):Ze(M.__webglFramebuffer,N,0);else if(F){M.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[dt]),M.__webglDepthbuffer[dt]===void 0)M.__webglDepthbuffer[dt]=e.createRenderbuffer(),cn(M.__webglDepthbuffer[dt],N,!1);else{let J=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[dt];e.bindRenderbuffer(e.RENDERBUFFER,xt),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),cn(M.__webglDepthbuffer,N,!1);else{let J=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,xt),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,xt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Gn(N,M,F){let dt=i.get(N);M!==void 0&&fe(dt.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Ln(N)}function ti(N){let M=N.texture,F=i.get(N),dt=i.get(M);N.addEventListener("dispose",z),L(N);let J=N.textures,xt=N.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(dt.__webglTexture===void 0&&(dt.__webglTexture=e.createTexture()),dt.__version=M.version,r.memory.textures++),xt){F.__webglFramebuffer=[];for(let et=0;et<6;et++)if(M.mipmaps.length>0){F.__webglFramebuffer[et]=[];for(let nt=0;nt<M.mipmaps.length;nt++)F.__webglFramebuffer[et][nt]=e.createFramebuffer()}else F.__webglFramebuffer[et]=e.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let et=0;et<M.mipmaps.length;et++)F.__webglFramebuffer[et]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(bt)for(let et=0,nt=J.length;et<nt;et++){let yt=i.get(J[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture(),r.memory.textures++)}if(N.samples>0&&wt(N)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let et=0;et<J.length;et++){let nt=J[et];F.__webglColorRenderbuffer[et]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[et]);let yt=s.convert(nt.format,nt.colorSpace),P=s.convert(nt.type),st=T(nt.internalFormat,yt,P,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),$=Ce(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,$,st,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+et,e.RENDERBUFFER,F.__webglColorRenderbuffer[et])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),cn(F.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(xt){n.bindTexture(e.TEXTURE_CUBE_MAP,dt.__webglTexture),qt(e.TEXTURE_CUBE_MAP,M);for(let et=0;et<6;et++)if(M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)fe(F.__webglFramebuffer[et][nt],N,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else fe(F.__webglFramebuffer[et],N,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);x(M)?b(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(bt){for(let et=0,nt=J.length;et<nt;et++){let yt=J[et],P=i.get(yt),st=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(st=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(st,P.__webglTexture),qt(st,yt),fe(F.__webglFramebuffer,N,yt,e.COLOR_ATTACHMENT0+et,st,0),x(yt)&&b(st)}n.unbindTexture()}else{let et=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(et,dt.__webglTexture),qt(et,M),M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)fe(F.__webglFramebuffer[nt],N,M,e.COLOR_ATTACHMENT0,et,nt);else fe(F.__webglFramebuffer,N,M,e.COLOR_ATTACHMENT0,et,0);x(M)?b(et):M.mipmaps.length>0&&e.texParameteri(et,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&Ln(N)}function B(N){let M=N.textures;for(let F=0,dt=M.length;F<dt;F++){let J=M[F];if(x(J)&&J.mipmapsAutoUpdate===!0){let xt=E(N),bt=i.get(J).__webglTexture;n.bindTexture(xt,bt),b(xt),n.unbindTexture()}}}let Vn=[];function Ae(N){if(N.samples>0){if(wt(N)===!1){let M=N.textures,F=N.width,dt=N.height,J=e.COLOR_BUFFER_BIT,xt=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=i.get(N),et=M.length>1;if(et)for(let yt=0;yt<M.length;yt++)n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<M.length;yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),et){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let P=i.get(M[yt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0)}e.blitFramebuffer(0,0,F,dt,0,0,F,dt,J,e.NEAREST),l===!0&&(Vn.length=0,Vn.push(e.COLOR_ATTACHMENT0+yt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Vn.push(xt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Vn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<M.length;yt++){n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let P=i.get(M[yt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+yt,e.TEXTURE_2D,P,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let M=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Ce(N){return Math.min(a.maxSamples,N.samples)}function wt(N){let M=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function He(N){let M=r.render.frame;h.get(N)!==M&&(h.set(N,M),N.update())}function Ft(N,M){let F=N.colorSpace,dt=N.format,J=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||F!==au&&F!==vs&&(he.getTransfer(F)===Se?(dt!==oa||J!==di)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",F)),M}function Gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=vt,this.setTexture2D=Y,this.setTexture2DArray=at,this.setTexture3D=St,this.setTextureCube=ht,this.rebindTextures=Gn,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=wt,this.dispose=q}function eO(e,t){function n(i,a=vs){let s,r=he.getTransfer(a);if(i===di)return e.UNSIGNED_BYTE;if(i===ep)return e.UNSIGNED_SHORT_4_4_4_4;if(i===np)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ax)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===sx)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===nx)return e.BYTE;if(i===ix)return e.SHORT;if(i===zl)return e.UNSIGNED_SHORT;if(i===tp)return e.INT;if(i===aa)return e.UNSIGNED_INT;if(i===sa)return e.FLOAT;if(i===ra)return e.HALF_FLOAT;if(i===rx)return e.ALPHA;if(i===ox)return e.RGB;if(i===oa)return e.RGBA;if(i===hs)return e.DEPTH_COMPONENT;if(i===gs)return e.DEPTH_STENCIL;if(i===lx)return e.RED;if(i===ip)return e.RED_INTEGER;if(i===mr)return e.RG;if(i===ap)return e.RG_INTEGER;if(i===sp)return e.RGBA_INTEGER;if(i===Ru||i===Nu||i===Du||i===Lu)if(r===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ru)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ru)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Du)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rp||i===op||i===lp||i===cp)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===op)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===up||i===dp||i===hp||i===fp||i===pp||i===Uu||i===mp)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===up||i===dp)return r===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fp)return s.COMPRESSED_R11_EAC;if(i===pp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Uu)return s.COMPRESSED_RG11_EAC;if(i===mp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gp||i===vp||i===xp||i===yp||i===bp||i===_p||i===Sp||i===Mp||i===wp||i===Ep||i===Tp||i===Ap||i===Cp||i===Rp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_p)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ep)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ap)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rp)return r===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Np||i===Dp||i===Lp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Np)return r===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Up||i===Op||i===Ou||i===Ip)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Up)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Op)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ip)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function sO(e,t){function n(y,d){y.matrixAutoUpdate===!0&&y.updateMatrix(),d.value.copy(y.matrix)}function i(y,d){d.color.getRGB(y.fogColor.value,mx(e)),d.isFog?(y.fogNear.value=d.near,y.fogFar.value=d.far):d.isFogExp2&&(y.fogDensity.value=d.density)}function a(y,d,m,x,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(y,d):d.isMeshLambertMaterial?(s(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(y,d),f(y,d)):d.isMeshPhongMaterial?(s(y,d),h(y,d),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(y,d),u(y,d),d.isMeshPhysicalMaterial&&p(y,d,b)):d.isMeshMatcapMaterial?(s(y,d),v(y,d)):d.isMeshDepthMaterial?s(y,d):d.isMeshDistanceMaterial?(s(y,d),S(y,d)):d.isMeshNormalMaterial?s(y,d):d.isLineBasicMaterial?(r(y,d),d.isLineDashedMaterial&&o(y,d)):d.isPointsMaterial?l(y,d,m,x):d.isSpriteMaterial?c(y,d):d.isShadowMaterial?(y.color.value.copy(d.color),y.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(y,d){y.opacity.value=d.opacity,d.color&&y.diffuse.value.copy(d.color),d.emissive&&y.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(y.map.value=d.map,n(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,n(d.alphaMap,y.alphaMapTransform)),d.bumpMap&&(y.bumpMap.value=d.bumpMap,n(d.bumpMap,y.bumpMapTransform),y.bumpScale.value=d.bumpScale,d.side===$n&&(y.bumpScale.value*=-1)),d.normalMap&&(y.normalMap.value=d.normalMap,n(d.normalMap,y.normalMapTransform),y.normalScale.value.copy(d.normalScale),d.side===$n&&y.normalScale.value.negate()),d.displacementMap&&(y.displacementMap.value=d.displacementMap,n(d.displacementMap,y.displacementMapTransform),y.displacementScale.value=d.displacementScale,y.displacementBias.value=d.displacementBias),d.emissiveMap&&(y.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,y.emissiveMapTransform)),d.specularMap&&(y.specularMap.value=d.specularMap,n(d.specularMap,y.specularMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest);let m=t.get(d),x=m.envMap,b=m.envMapRotation;x&&(y.envMap.value=x,y.envMapRotation.value.setFromMatrix4(aO.makeRotationFromEuler(b)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Y2),y.reflectivity.value=d.reflectivity,y.ior.value=d.ior,y.refractionRatio.value=d.refractionRatio),d.lightMap&&(y.lightMap.value=d.lightMap,y.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,y.lightMapTransform)),d.aoMap&&(y.aoMap.value=d.aoMap,y.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,y.aoMapTransform))}function r(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,d.map&&(y.map.value=d.map,n(d.map,y.mapTransform))}function o(y,d){y.dashSize.value=d.dashSize,y.totalSize.value=d.dashSize+d.gapSize,y.scale.value=d.scale}function l(y,d,m,x){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.size.value=d.size*m,y.scale.value=x*.5,d.map&&(y.map.value=d.map,n(d.map,y.uvTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,n(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function c(y,d){y.diffuse.value.copy(d.color),y.opacity.value=d.opacity,y.rotation.value=d.rotation,d.map&&(y.map.value=d.map,n(d.map,y.mapTransform)),d.alphaMap&&(y.alphaMap.value=d.alphaMap,n(d.alphaMap,y.alphaMapTransform)),d.alphaTest>0&&(y.alphaTest.value=d.alphaTest)}function h(y,d){y.specular.value.copy(d.specular),y.shininess.value=Math.max(d.shininess,1e-4)}function f(y,d){d.gradientMap&&(y.gradientMap.value=d.gradientMap)}function u(y,d){y.metalness.value=d.metalness,d.metalnessMap&&(y.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,y.metalnessMapTransform)),y.roughness.value=d.roughness,d.roughnessMap&&(y.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,y.roughnessMapTransform)),d.envMap&&(y.envMapIntensity.value=d.envMapIntensity)}function p(y,d,m){y.ior.value=d.ior,d.diffuseRoughness>0&&(y.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),d.sheen>0&&(y.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),y.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(y.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,y.sheenColorMapTransform)),d.sheenRoughnessMap&&(y.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,y.sheenRoughnessMapTransform))),d.clearcoat>0&&(y.clearcoat.value=d.clearcoat,y.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(y.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,y.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(y.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$n&&y.clearcoatNormalScale.value.negate())),d.dispersion>0&&(y.dispersion.value=d.dispersion),d.retroreflectivity>0&&(y.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(y.iridescence.value=d.iridescence,y.iridescenceIOR.value=d.iridescenceIOR,y.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(y.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,y.iridescenceMapTransform)),d.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),d.transmission>0&&(y.transmission.value=d.transmission,y.transmissionSamplerMap.value=m.texture,y.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(y.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,y.transmissionMapTransform)),y.thickness.value=d.thickness,d.thicknessMap&&(y.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=d.attenuationDistance,y.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(y.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(y.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=d.specularIntensity,y.specularColor.value.copy(d.specularColor),d.specularColorMap&&(y.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,y.specularColorMapTransform)),d.specularIntensityMap&&(y.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,y.specularIntensityMapTransform))}function v(y,d){d.matcap&&(y.matcap.value=d.matcap)}function S(y,d){let m=t.get(d).light;y.referencePosition.value.setFromMatrixPosition(m.matrixWorld),y.nearDistance.value=m.shadow.camera.near,y.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function rO(e,t,n,i){let a={},s={};function r(m,x){let b=x.program;i.uniformBlockBinding(m,b,a[m.id])}function o(m,x){let b=a[m.id];b===void 0&&(v(m),b=l(m),a[m.id]=b,m.addEventListener("dispose",y));let E=x.program;i.updateUBOMapping(m,E);let T=t.render.frame;s[m.id]!==T&&(c(m),s[m.id]=T)}function l(m){let x=e.createBuffer(),b=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,b,E),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(m){let x=a[m.id],b=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,g=b.length;T<g;T++){let _=b[T];if(Array.isArray(_))for(let L=0,R=_.length;L<R;L++)h(_[L],T,L,E);else h(_,T,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(m,x,b,E){if(u(m,x,b,E)===!0){let T=m.__offset,g=m.value;if(Array.isArray(g)){let _=0;for(let L=0;L<g.length;L++){let R=g[L],I=S(R,!0);f(R,m.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,m.__data)}}function f(m,x,b){typeof m=="number"||typeof m=="boolean"?x[b]=m:m.isMatrix3?(x[b]=m.elements[0],x[b+1]=m.elements[1],x[b+2]=m.elements[2],x[b+3]=0,x[b+4]=m.elements[3],x[b+5]=m.elements[4],x[b+6]=m.elements[5],x[b+7]=0,x[b+8]=m.elements[6],x[b+9]=m.elements[7],x[b+10]=m.elements[8],x[b+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-b),b):m.toArray(x,b)}function u(m,x,b,E){let T=m.value,g=x+"_"+b;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let _=E[g],L=!1;for(let R=0;R<T.length;R++)p(T[R],_,R)===!0&&(L=!0);return L}return p(T,E,g)}function p(m,x,b){if(x[b]===void 0)return typeof m=="number"||typeof m=="boolean"?x[b]=m:ArrayBuffer.isView(m)?x[b]=m.slice():x[b]=m.clone(),!0;{let E=x[b];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return x[b]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){let x=m.uniforms,b=0,E=16;for(let g=0,_=x.length;g<_;g++){let L=Array.isArray(x[g])?x[g]:[x[g]];for(let R=0,I=L.length;R<I;R++){let z=L[R],W=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(x[g])||Array.isArray(z.value),q=b;for(let V=0,it=W.length;V<it;V++){let X=W[V],tt=S(X,O),rt=b%E,vt=rt%tt.boundary,Ot=rt+vt;b+=vt,Ot!==0&&E-Ot<tt.storage&&(b+=E-Ot),V===0&&(q=b),b+=tt.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((b-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let T=b%E;return T>0&&(b+=E-T),m.__size=b,m.__cache={},this}function S(m,x){let b={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(b.boundary=4,b.storage=4):m.isVector2?(b.boundary=8,b.storage=8):m.isVector3||m.isColor?(b.boundary=16,b.storage=12):m.isVector4?(b.boundary=16,b.storage=16):m.isMatrix3?(b.boundary=16,b.storage=48):m.isMatrix4?(b.boundary=16,b.storage=64):m.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(b.boundary=16,b.storage=m.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function y(m){let x=m.target;x.removeEventListener("dispose",y),e.deleteBuffer(a[x.id]),delete a[x.id],delete s[x.id]}function d(){for(let m in a)e.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:d}}function lO(){return Ia===null&&(Ia=new Lf(oO,16,16,mr,ra),Ia.name="DFG_LUT",Ia.minFilter=Qn,Ia.magFilter=Qn,Ia.wrapS=Ca,Ia.wrapT=Ca,Ia.generateMipmaps=!1,Ia.needsUpdate=!0),Ia}var ER,TR,AR,CR,RR,NR,DR,LR,UR,OR,IR,PR,kR,zR,BR,FR,HR,GR,VR,WR,XR,YR,qR,ZR,KR,JR,jR,QR,$R,tN,eN,nN,iN,aN,sN,rN,oN,lN,cN,uN,dN,hN,fN,pN,mN,gN,vN,xN,yN,bN,_N,SN,MN,wN,EN,TN,AN,CN,RN,NN,DN,LN,UN,ON,IN,PN,kN,zN,BN,FN,HN,GN,VN,WN,XN,YN,qN,ZN,KN,JN,jN,QN,$N,tD,eD,nD,iD,aD,sD,rD,oD,lD,cD,uD,dD,hD,fD,pD,mD,gD,vD,xD,yD,bD,_D,SD,MD,wD,ED,TD,AD,CD,RD,ND,DD,LD,UD,OD,ID,PD,kD,zD,BD,FD,HD,GD,VD,WD,XD,YD,qD,ZD,KD,JD,jD,QD,$D,tL,eL,nL,iL,ee,Ct,Pa,kp,aL,k2,zu,m2,uL,dL,z2,B2,hL,fL,pL,Bp,EL,F2,H2,G2,V2,W2,X2,y2,b2,_2,S2,M2,Sx,Mx,wx,bx,Bl,pU,mU,T2,yU,zp,EU,AU,RU,DU,UU,PU,Tx,Ax,WU,ZU,KU,JU,jU,I2,Pu,_x,nO,iO,Cx,Rx,aO,Y2,oO,Ia,Fp,q2=Fa(()=>{yx();yx();ER=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,TR=`#ifdef USE_ALPHAHASH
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
#endif`,AR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DR=`#ifdef USE_AOMAP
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
#endif`,LR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UR=`#ifdef USE_BATCHING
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
#endif`,OR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zR=`#ifdef USE_IRIDESCENCE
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
#endif`,BR=`#ifdef USE_BUMPMAP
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
#endif`,FR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,WR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,XR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ZR=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,KR=`vec3 transformedNormal = objectNormal;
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
#endif`,JR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$R=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tN="gl_FragColor = linearToOutputTexel( gl_FragColor );",eN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,iN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,aN=`#ifdef USE_ENVMAP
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
#endif`,sN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,oN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dN=`#ifdef USE_GRADIENTMAP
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
}`,hN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mN=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,gN=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_N=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,SN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,MN=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,EN=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TN=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,AN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ON=`#if defined( USE_POINTS_UV )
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
#endif`,IN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zN=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FN=`#ifdef USE_MORPHTARGETS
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
#endif`,HN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,VN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,WN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qN=`#ifdef USE_NORMALMAP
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
#endif`,ZN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$N=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rD=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,oD=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,lD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,cD=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,uD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dD=`#ifdef USE_SKINNING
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
#endif`,hD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fD=`#ifdef USE_SKINNING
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
#endif`,pD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xD=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yD=`#ifdef USE_TRANSMISSION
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
#endif`,bD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_D=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,SD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,MD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ED=`uniform sampler2D t2D;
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
}`,TD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AD=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RD=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ND=`#include <common>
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
}`,DD=`#if DEPTH_PACKING == 3200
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
}`,LD=`#define DISTANCE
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
}`,UD=`#define DISTANCE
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
void main() {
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
}`,OD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ID=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PD=`uniform float scale;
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
}`,kD=`uniform vec3 diffuse;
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
}`,zD=`#include <common>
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
}`,BD=`uniform vec3 diffuse;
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
}`,FD=`#define LAMBERT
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
}`,HD=`#define LAMBERT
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
}`,GD=`#define MATCAP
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
}`,VD=`#define MATCAP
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
}`,WD=`#define NORMAL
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
}`,XD=`#define NORMAL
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
}`,YD=`#define PHONG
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
}`,qD=`#define PHONG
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
}`,ZD=`#define STANDARD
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
}`,KD=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,JD=`#define TOON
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
}`,jD=`#define TOON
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
}`,QD=`uniform float size;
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
}`,$D=`uniform vec3 diffuse;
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
}`,tL=`#include <common>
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
}`,eL=`uniform vec3 color;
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
}`,nL=`uniform float rotation;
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
}`,iL=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ER,alphahash_pars_fragment:TR,alphamap_fragment:AR,alphamap_pars_fragment:CR,alphatest_fragment:RR,alphatest_pars_fragment:NR,aomap_fragment:DR,aomap_pars_fragment:LR,batching_pars_vertex:UR,batching_vertex:OR,begin_vertex:IR,beginnormal_vertex:PR,bsdfs:kR,iridescence_fragment:zR,bumpmap_pars_fragment:BR,clipping_planes_fragment:FR,clipping_planes_pars_fragment:HR,clipping_planes_pars_vertex:GR,clipping_planes_vertex:VR,color_fragment:WR,color_pars_fragment:XR,color_pars_vertex:YR,color_vertex:qR,common:ZR,defaultnormal_vertex:KR,displacementmap_pars_vertex:JR,displacementmap_vertex:jR,emissivemap_fragment:QR,emissivemap_pars_fragment:$R,colorspace_fragment:tN,colorspace_pars_fragment:eN,envmap_fragment:nN,envmap_common_pars_fragment:iN,envmap_pars_fragment:aN,envmap_pars_vertex:sN,envmap_physical_pars_fragment:gN,envmap_vertex:rN,fog_vertex:oN,fog_pars_vertex:lN,fog_fragment:cN,fog_pars_fragment:uN,gradientmap_pars_fragment:dN,lightmap_pars_fragment:hN,lights_lambert_fragment:fN,lights_lambert_pars_fragment:pN,lights_pars_begin:mN,lights_toon_fragment:vN,lights_toon_pars_fragment:xN,lights_phong_fragment:yN,lights_phong_pars_fragment:bN,lights_physical_fragment:_N,lights_physical_pars_fragment:SN,lights_fragment_begin:MN,lights_fragment_maps:wN,lights_fragment_end:EN,lightprobes_pars_fragment:TN,logdepthbuf_fragment:AN,logdepthbuf_pars_fragment:CN,logdepthbuf_pars_vertex:RN,logdepthbuf_vertex:NN,map_fragment:DN,map_pars_fragment:LN,map_particle_fragment:UN,map_particle_pars_fragment:ON,metalnessmap_fragment:IN,metalnessmap_pars_fragment:PN,morphinstance_vertex:kN,morphcolor_vertex:zN,morphnormal_vertex:BN,morphtarget_pars_vertex:FN,morphtarget_vertex:HN,normal_fragment_begin:GN,normal_fragment_maps:VN,normal_pars_fragment:WN,normal_pars_vertex:XN,normal_vertex:YN,normalmap_pars_fragment:qN,clearcoat_normal_fragment_begin:ZN,clearcoat_normal_fragment_maps:KN,clearcoat_pars_fragment:JN,iridescence_pars_fragment:jN,opaque_fragment:QN,packing:$N,premultiplied_alpha_fragment:tD,project_vertex:eD,dithering_fragment:nD,dithering_pars_fragment:iD,roughnessmap_fragment:aD,roughnessmap_pars_fragment:sD,shadowmap_pars_fragment:rD,shadowmap_pars_vertex:oD,shadowmap_vertex:lD,shadowmask_pars_fragment:cD,skinbase_vertex:uD,skinning_pars_vertex:dD,skinning_vertex:hD,skinnormal_vertex:fD,specularmap_fragment:pD,specularmap_pars_fragment:mD,tonemapping_fragment:gD,tonemapping_pars_fragment:vD,transmission_fragment:xD,transmission_pars_fragment:yD,uv_pars_fragment:bD,uv_pars_vertex:_D,uv_vertex:SD,worldpos_vertex:MD,background_vert:wD,background_frag:ED,backgroundCube_vert:TD,backgroundCube_frag:AD,cube_vert:CD,cube_frag:RD,depth_vert:ND,depth_frag:DD,distance_vert:LD,distance_frag:UD,equirect_vert:OD,equirect_frag:ID,linedashed_vert:PD,linedashed_frag:kD,meshbasic_vert:zD,meshbasic_frag:BD,meshlambert_vert:FD,meshlambert_frag:HD,meshmatcap_vert:GD,meshmatcap_frag:VD,meshnormal_vert:WD,meshnormal_frag:XD,meshphong_vert:YD,meshphong_frag:qD,meshphysical_vert:ZD,meshphysical_frag:KD,meshtoon_vert:JD,meshtoon_frag:jD,points_vert:QD,points_frag:$D,shadow_vert:tL,shadow_frag:eL,sprite_vert:nL,sprite_frag:iL},Ct={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Pa={basic:{uniforms:Hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Hn([Ct.points,Ct.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Hn([Ct.common,Ct.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Hn([Ct.sprite,Ct.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Hn([Ct.lights,Ct.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Pa.physical={uniforms:Hn([Pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};kp={r:0,b:0,g:0},aL=new Fe,k2=new Zt;k2.set(-1,0,0,0,1,0,0,0,1);zu=class extends Ci{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new fu(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ur(5,5,5),s=new La({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:jr});s.uniforms.tEquirect.value=n;let r=new Ri(a,s),o=n.minFilter;return n.minFilter===ms&&(n.minFilter=Qn),new Ol(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,a);t.setRenderTarget(s)}},m2=256,uL=3,dL=20,z2=256,B2=16,hL=3,fL=new G,pL=new se,Bp=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ol(1,10,null),this._boxMesh=new Ri(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,a=100,s={}){let{size:r=256,position:o=fL}=s,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(pL));let y=new Ol(i,a,h);return y.position.copy(o),y.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=v,t.background=S,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(m2,u2(t))}_fromTexture(t,n){t.mapping===$r||t.mapping===kl?this._setSize(t.image.length===0?m2:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=g2(t,!1,!1),i=Math.log2(t)-uL;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:t>>a,height:t>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g2(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=t,s.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===$r||t.mapping===kl?(this._cubemapMaterial===null&&(this._cubemapMaterial=x2()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v2()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mL(),this._integrationMaterial=gL());let n=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/B2);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-hL)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(z2*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=vL());let i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(s,0,i)}};EL={[Zv]:"LINEAR_TONE_MAPPING",[Kv]:"REINHARD_TONE_MAPPING",[Jv]:"CINEON_TONE_MAPPING",[jv]:"ACES_FILMIC_TONE_MAPPING",[$v]:"AGX_TONE_MAPPING",[tx]:"NEUTRAL_TONE_MAPPING",[Qv]:"CUSTOM_TONE_MAPPING"};F2=new ui,H2=new ps(1,1),G2=new pu(1),V2=new ou,W2=new Df,X2=new fu,y2=[],b2=[],_2=new Float32Array(16),S2=new Float32Array(9),M2=new Float32Array(4);Sx=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=YL(n.type)}},Mx=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=hU(n.type)}},wx=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(t,n[o.id],i)}}},bx=/(\w+)(\])?(\[|\.)?/g;Bl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);fU(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,n,i,a){let s=this.map[n];s!==void 0&&s.setValue(t,i,a)}setOptional(t,n,i){let a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let s=0,r=n.length;s!==r;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){let i=[];for(let a=0,s=t.length;a!==s;++a){let r=t[a];r.id in n&&i.push(r)}return i}};pU=37297,mU=0;T2=new Zt;yU={[Zv]:"Linear",[Kv]:"Reinhard",[Jv]:"Cineon",[jv]:"ACESFilmic",[$v]:"AgX",[tx]:"Neutral",[Qv]:"Custom"};zp=new G;EU=/^[ \t]*#include +<([\w\d./]+)>/gm;AU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;RU={[Au]:"SHADOWMAP_TYPE_PCF",[Il]:"SHADOWMAP_TYPE_VSM"};DU={[kl]:"ENVMAP_MODE_REFRACTION"};UU={[Jf]:"ENVMAP_BLENDING_MULTIPLY",[Zw]:"ENVMAP_BLENDING_MIX",[Kw]:"ENVMAP_BLENDING_ADD"};PU=0,Tx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ax(t),n.set(t,i)),i}},Ax=class{constructor(t){this.id=PU++,this.code=t,this.usedTimes=0}};WU=0;ZU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KU=`uniform sampler2D shadow_pass;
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
}`,JU=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jU=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],I2=new Fe,Pu=new G,_x=new G;nO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iO=`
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

}`,Cx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new mu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new La({vertexShader:nO,fragmentShader:iO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ri(new xu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rx=class extends Na{constructor(t,n){super();let i=this,a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,v=null,S=typeof XRWebGLBinding<"u",y=new Cx,d={},m=n.getContextAttributes(),x=null,b=null,E=[],T=[],g=new te,_=null,L=null,R=new jn;R.viewport=new Ye;let I=new jn;I.viewport=new Ye;let z=[R,I],W=new Kf,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=E[K];return Y===void 0&&(Y=new Cl,E[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=E[K];return Y===void 0&&(Y=new Cl,E[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=E[K];return Y===void 0&&(Y=new Cl,E[K]=Y),Y.getHandSpace()};function j(K){let Y=T.indexOf(K.inputSource);if(Y===-1)return;let at=E[Y];at!==void 0&&(at.update(K.inputSource,K.frame,c||r),at.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",it);for(let K=0;K<E.length;K++){let Y=T[K];Y!==null&&(T[K]=null,E[K].disconnect(Y))}O=null,q=null,y.reset();for(let K in d)delete d[K];if(t.setRenderTarget(x),p=null,u=null,f=null,a=null,b=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(x=t.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",V),a.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await n.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,St=null,ht=null;m.depth&&(ht=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,at=m.stencil?gs:hs,St=m.stencil?to:aa);let Dt={colorFormat:n.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Dt),a.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ci(u.textureWidth,u.textureHeight,{format:oa,type:di,depthTexture:new ps(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,n,at),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ci(p.framebufferWidth,p.framebufferHeight,{format:oa,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Ot.setContext(a),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function it(K){for(let Y=0;Y<K.removed.length;Y++){let at=K.removed[Y],St=T.indexOf(at);St>=0&&(T[St]=null,E[St].disconnect(at))}for(let Y=0;Y<K.added.length;Y++){let at=K.added[Y],St=T.indexOf(at);if(St===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=T.length){T.push(at),St=Dt;break}else if(T[Dt]===null){T[Dt]=at,St=Dt;break}if(St===-1)break}let ht=E[St];ht&&ht.connect(at)}}function X(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let Y=K.near,at=K.far;y.texture!==null&&(y.depthNear>0&&(Y=y.depthNear),y.depthFar>0&&(at=y.depthFar)),W.near=I.near=R.near=Y,W.far=I.far=R.far=at,(O!==W.near||q!==W.far)&&(a.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,q=W.far),W.layers.mask=K.layers.mask|6,R.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;let St=K.parent,ht=W.cameras;X(W,St);for(let Dt=0;Dt<ht.length;Dt++)X(ht[Dt],St);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,W,St)};function tt(K,Y,at){at===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(at.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(K){return d[K]};let rt=null;function vt(K,Y){if(h=Y.getViewerPose(c||r),v=Y,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let St=!1;at.length!==W.cameras.length&&(W.cameras.length=0,St=!0);for(let Lt=0;Lt<at.length;Lt++){let qt=at[Lt],zt=null;if(p!==null)zt=p.getViewport(qt);else{let It=f.getViewSubImage(u,qt);zt=It.viewport,Lt===0&&(t.setRenderTargetTextures(b,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(b))}let mt=z[Lt];mt===void 0&&(mt=new jn,mt.layers.enable(Lt),mt.viewport=new Ye,z[Lt]=mt),mt.matrix.fromArray(qt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(qt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(zt.x,zt.y,zt.width,zt.height),Lt===0&&(W.matrix.copy(mt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),St===!0&&W.cameras.push(mt)}let ht=a.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let Lt=f.getDepthInformation(at[0]);Lt&&Lt.isValid&&Lt.texture&&y.init(Lt,a.renderState)}if(ht&&ht.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let Lt=0;Lt<at.length;Lt++){let qt=at[Lt].camera;if(qt){let zt=d[qt];zt||(zt=new mu,d[qt]=zt);let mt=f.getCameraImage(qt);zt.sourceTexture=mt}}}}for(let at=0;at<E.length;at++){let St=T[at],ht=E[at];St!==null&&ht!==void 0&&ht.update(St,Y,c||r)}rt&&rt(K,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),v=null}let Ot=new P2;Ot.setAnimationLoop(vt),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}},aO=new Fe,Y2=new Zt;Y2.set(-1,0,0,0,1,0,0,0,1);oO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ia=null;Fp=class{constructor(t={}){let{canvas:n=r2(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=di}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=p,y=new Set([sp,ap,ip]),d=new Set([di,aa,zl,to,ep,np]),m=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],_=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,z=null,W=null,O=null,q=null;this._outputColorSpace=Jn;let j=0,V=0,it=null,X=-1,tt=null,rt=new Ye,vt=new Ye,Ot=null,K=new se(0),Y=0,at=n.width,St=n.height,ht=1,Dt=null,Pt=null,Lt=new Ye(0,0,at,St),qt=new Ye(0,0,at,St),zt=!1,mt=new cr,It=new Uf,re=!1,jt=!1,fe=new Fe,cn=new G,Ze=new Ye,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function ti(){return it===null?ht:1}let B=i;function Vn(A,k){return n.getContext(A,k)}let Ae,Ce,wt,He,Ft,Gt,N,M,F,dt,J,xt,bt,et,nt,yt,P,st,$,Mt,gt,_t,Bt;try{let A={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Ht,!1),n.addEventListener("webglcontextrestored",Jt,!1),n.addEventListener("webglcontextcreationerror",At,!1),B===null){let k="webgl2";if(B=Vn(k,A),B===null)throw Vn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(A){throw n.removeEventListener("webglcontextlost",Ht,!1),n.removeEventListener("webglcontextrestored",Jt,!1),n.removeEventListener("webglcontextcreationerror",At,!1),Yt("WebGLRenderer: "+A.message),A}function Qt(){Ae=new yL(B),Ae.init(),gt=new eO(B,Ae),Ce=new lL(B,Ae,t,gt),wt=new $U(B,Ae),Ce.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),W=B.createFramebuffer(),O=B.createFramebuffer(),q=B.createFramebuffer(),He=new SL(B),Ft=new BU,Gt=new tO(B,Ae,wt,Ft,Ce,gt,He),N=new xL(R),M=new wR(B),_t=new rL(B,M),F=new bL(B,M,He,_t),dt=new wL(B,F,M,_t,He),st=new ML(B,Ce,Gt),nt=new cL(Ft),J=new zU(R,N,Ae,Ce,_t,nt),xt=new sO(R,Ft),bt=new HU,et=new qU(Ae),P=new sL(R,N,wt,dt,v,l),yt=new QU(R,dt,Ce),Bt=new rO(B,He,Ce,wt),$=new oL(B,Ae,He),Mt=new _L(B,Ae,He),He.programs=J.programs,R.capabilities=Ce,R.extensions=Ae,R.properties=Ft,R.renderLists=bt,R.shadowMap=yt,R.state=wt,R.info=He}S!==di&&(L=new TL(S,n.width,n.height,o,a,s));let pt=new Rx(R,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A!==void 0&&(ht=A,this.setSize(at,St,!1))},this.getSize=function(A){return A.set(at,St)},this.setSize=function(A,k,Z=!0){if(pt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,St=k,n.width=Math.floor(A*ht),n.height=Math.floor(k*ht),Z===!0&&(n.style.width=A+"px",n.style.height=k+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(at*ht,St*ht).floor()},this.setDrawingBufferSize=function(A,k,Z){at=A,St=k,ht=Z,n.width=Math.floor(A*Z),n.height=Math.floor(k*Z),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(S===di){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(Lt)},this.setViewport=function(A,k,Z,w){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,k,Z,w),wt.viewport(rt.copy(Lt).multiplyScalar(ti()).round())},this.getScissor=function(A){return A.copy(qt)},this.setScissor=function(A,k,Z,w){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,k,Z,w),wt.scissor(vt.copy(qt).multiplyScalar(ti()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(A){wt.setScissorTest(zt=A)},this.setOpaqueSort=function(A){Dt=A},this.setTransparentSort=function(A){Pt=A},this.getClearColor=function(A){return A.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Z=!0){let w=0;if(A){let U=!1;if(it!==null){let Q=it.texture.format;U=y.has(Q)}if(U){let Q=it.texture.type,ft=d.has(Q),lt=P.getClearColor(),ct=P.getClearAlpha(),Et=lt.r,Vt=lt.g,ae=lt.b;ft?(m[0]=Et,m[1]=Vt,m[2]=ae,m[3]=ct,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=Et,x[1]=Vt,x[2]=ae,x[3]=ct,B.clearBufferiv(B.COLOR,0,x))}else w|=B.COLOR_BUFFER_BIT}k&&(w|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(w|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w!==0&&B.clear(w)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ht,!1),n.removeEventListener("webglcontextrestored",Jt,!1),n.removeEventListener("webglcontextcreationerror",At,!1),P.dispose(),bt.dispose(),et.dispose(),Gt.dispose(),Ft.dispose(),N.dispose(),dt.dispose(),F.dispose(),_t.dispose(),Bt.dispose(),J.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Xl),pt.removeEventListener("sessionend",Ne),ua.stop()};function Ht(A){A.preventDefault(),fx("WebGLRenderer: Context Lost."),I=!0}function Jt(){fx("WebGLRenderer: Context Restored."),I=!1;let A=He.autoReset,k=yt.enabled,Z=yt.autoUpdate,w=yt.needsUpdate,U=yt.type;Qt(),He.autoReset=A,yt.enabled=k,yt.autoUpdate=Z,yt.needsUpdate=w,yt.type=U}function At(A){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let k=A.target;k.removeEventListener("dispose",ge),tn(k)}function tn(A){Wi(A),Ft.remove(A)}function Wi(A){let k=Ft.get(A).programs;k!==void 0&&(k.forEach(function(Z){J.releaseProgram(Z)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Z,w,U,Q){k===null&&(k=Ln);let ft=U.isMesh&&U.matrixWorld.determinantAffine()<0,lt=Qu(A,k,Z,w,U);wt.setMaterial(w,ft);let ct=Z.index,Et=1;if(w.wireframe===!0){if(ct=F.getWireframeAttribute(Z),ct===void 0)return;Et=2}let Vt=Z.drawRange,ae=Z.attributes.position,Ut=Vt.start*Et,ne=(Vt.start+Vt.count)*Et;Q!==null&&(Ut=Math.max(Ut,Q.start*Et),ne=Math.min(ne,(Q.start+Q.count)*Et)),ct!==null?(Ut=Math.max(Ut,0),ne=Math.min(ne,ct.count)):ae!=null&&(Ut=Math.max(Ut,0),ne=Math.min(ne,ae.count));let Ke=ne-Ut;if(Ke<0||Ke===1/0)return;_t.setup(U,w,lt,Z,ct);let be,De=$;if(ct!==null&&(be=M.get(ct),De=Mt,De.setIndex(be)),U.isMesh)w.wireframe===!0?(wt.setLineWidth(w.wireframeLinewidth*ti()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(U.isLine){let Un=w.linewidth;Un===void 0&&(Un=1),wt.setLineWidth(Un*ti()),U.isLineSegments?De.setMode(B.LINES):U.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else U.isPoints?De.setMode(B.POINTS):U.isSprite&&De.setMode(B.TRIANGLES);if(U.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))De.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Un=U._multiDrawStarts,kt=U._multiDrawCounts,Wn=U._multiDrawCount,ve=ct?M.get(ct).bytesPerElement:1,br=Ft.get(w).currentProgram.getUniforms();for(let On=0;On<Wn;On++)br.setValue(B,"_gl_DrawID",On),De.render(Un[On]/ve,kt[On])}else if(U.isInstancedMesh)De.renderInstances(Ut,Ke,U.count);else if(Z.isInstancedBufferGeometry){let Un=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,kt=Math.min(Z.instanceCount,Un);De.renderInstances(Ut,Ke,kt)}else De.render(Ut,Ke)};function ca(A,k,Z,w){z!==null&&A.isNodeMaterial&&z.setObject(w,A),re===!0&&nt.setState(A,Z,!1),A.transparent===!0&&A.side===Ua&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,yr(A,k,w),A.side=pr,A.needsUpdate=!0,yr(A,k,w),A.side=Ua):yr(A,k,w)}this.compile=function(A,k,Z=null){Z===null&&(Z=A),z!==null&&z.renderStart(A,k,Z),T=et.get(Z),T.init(k),_.push(T),Z.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),A!==Z&&A.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),jt=this.localClippingEnabled,re=nt.init(this.clippingPlanes,jt),re===!0&&nt.setGlobalState(this.clippingPlanes,k),z!==null&&yt.render(T.state.shadowsArray,Z,k);let w=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let Q=U.material;if(Q)if(Array.isArray(Q))for(let ft=0;ft<Q.length;ft++){let lt=Q[ft];ca(lt,Z,k,U),w.add(lt)}else ca(Q,Z,k,U),w.add(Q)}),T=_.pop(),z!==null&&z.renderEnd(),w},this.compileAsync=function(A,k,Z=null){let w=this.compile(A,k,Z);return new Promise(U=>{function Q(){if(w.forEach(function(ft){let ct=Ft.get(ft).currentProgram;(ct===void 0||ct.isReady())&&w.delete(ft)}),w.size===0){U(A);return}setTimeout(Q,10)}Ae.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let io=null;function Qp(A){io&&io(A)}function Xl(){ua.stop()}function Ne(){ua.start()}let ua=new P2;ua.setAnimationLoop(Qp),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(A){io=A,pt.setAnimationLoop(A),A===null?ua.stop():ua.start()},pt.addEventListener("sessionstart",Xl),pt.addEventListener("sessionend",Ne),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(A,k);let Z=pt.enabled===!0&&pt.isPresenting===!0,w=L!==null&&(it===null||Z)&&L.begin(R,it);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,it),T=et.get(A,_.length),T.init(k),T.state.textureUnits=Gt.getTextureUnits(),_.push(T),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?It.setFromArrayCamera(k):mt.setFromProjectionMatrix(fe,Gi,k.reversedDepth),jt=this.localClippingEnabled,re=nt.init(this.clippingPlanes,jt),E=bt.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let ft=R.xr.getDepthSensingMesh();ft!==null&&ao(ft,k,-1/0,R.sortObjects)}ao(A,k,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Dt,Pt),Gn=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Gn&&P.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),re===!0&&nt.beginShadows();let U=T.state.shadowsArray;if(yt.render(U,A,k),re===!0&&nt.endShadows(),(w&&L.hasRenderPass())===!1){let ft=E.opaque,lt=E.transmissive;if(T.setupLights(),k.isArrayCamera){let ct=k.cameras;if(lt.length>0)for(let Et=0,Vt=ct.length;Et<Vt;Et++){let ae=ct[Et];Yl(ft,lt,A,ae)}Gn&&P.render(A);for(let Et=0,Vt=ct.length;Et<Vt;Et++){let ae=ct[Et];Ju(E,A,ae,ae.viewport)}}else lt.length>0&&Yl(ft,lt,A,k),Gn&&P.render(A),Ju(E,A,k)}it!==null&&V===0&&(Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it)),w&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),_t.resetDefaultState(),X=-1,tt=null,_.pop(),_.length>0?(T=_[_.length-1],Gt.setTextureUnits(T.state.textureUnits),re===!0&&nt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,z!==null&&z.renderEnd()};function ao(A,k,Z,w){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let ft=k.isArrayCamera?It:mt;if(!A.frustumCulled||A.intersectsFrustum(ft)){w&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let lt=dt.update(A),ct=A.material;ct.visible&&E.push(A,lt,ct,Z,Ze.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let ft=k.isArrayCamera?It:mt;if(!A.frustumCulled||A.intersectsFrustum(ft)){let lt=dt.update(A),ct=A.material;if(w&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ze.copy(lt.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(ct)){let Et=lt.groups;for(let Vt=0,ae=Et.length;Vt<ae;Vt++){let Ut=Et[Vt],ne=ct[Ut.materialIndex];ne&&ne.visible&&E.push(A,lt,ne,Z,Ze.z,Ut,k)}}else ct.visible&&E.push(A,lt,ct,Z,Ze.z,null,k)}}}let Q=A.children;for(let ft=0,lt=Q.length;ft<lt;ft++)ao(Q[ft],k,Z,w)}function Ju(A,k,Z,w){let{opaque:U,transmissive:Q,transparent:ft}=A;T.setupLightsView(Z),re===!0&&nt.setGlobalState(R.clippingPlanes,Z),w&&wt.viewport(rt.copy(w)),U.length>0&&so(U,k,Z),Q.length>0&&so(Q,k,Z),ft.length>0&&so(ft,k,Z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Yl(A,k,Z,w){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[w.id]===void 0){let Ut=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[w.id]=new Ci(1,1,{generateMipmaps:!0,type:Ut?ra:di,minFilter:ms,samples:Math.max(4,Ce.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Q=T.state.transmissionRenderTarget[w.id],ft=w.viewport||rt;Q.setSize(ft.z*R.transmissionResolutionScale,ft.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),ct=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(Q),R.getClearColor(K),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),Gn&&P.render(Z);let Vt=R.toneMapping;R.toneMapping=Oa;let ae=w.viewport;if(w.viewport!==void 0&&(w.viewport=void 0),T.setupLightsView(w),re===!0&&nt.setGlobalState(R.clippingPlanes,w),so(A,Z,w),Gt.updateMultisampleRenderTarget(Q),Gt.updateRenderTargetMipmap(Q),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ne=0,Ke=k.length;ne<Ke;ne++){let be=k[ne],{object:De,geometry:Un,material:kt,group:Wn}=be;if(kt.side===Ua&&De.layers.test(w.layers)){let ve=kt.side;kt.side=$n,kt.needsUpdate=!0,ju(De,Z,w,Un,kt,Wn),kt.side=ve,kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Gt.updateMultisampleRenderTarget(Q),Gt.updateRenderTargetMipmap(Q))}R.setRenderTarget(lt,ct,Et),R.setClearColor(K,Y),ae!==void 0&&(w.viewport=ae),R.toneMapping=Vt}function so(A,k,Z){let w=k.isScene===!0?k.overrideMaterial:null;for(let U=0,Q=A.length;U<Q;U++){let ft=A[U],{object:lt,geometry:ct,group:Et}=ft,Vt=ft.material;Vt.allowOverride===!0&&w!==null&&(Vt=w),lt.layers.test(Z.layers)&&ju(lt,k,Z,ct,Vt,Et)}}function ju(A,k,Z,w,U,Q){z!==null&&U.isNodeMaterial&&z.setObject(A,U),A.onBeforeRender(R,k,Z,w,U,Q),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(R,k,Z,w,A,Q),U.transparent===!0&&U.side===Ua&&U.forceSinglePass===!1?(U.side=$n,U.needsUpdate=!0,R.renderBufferDirect(Z,k,w,U,A,Q),U.side=pr,U.needsUpdate=!0,R.renderBufferDirect(Z,k,w,U,A,Q),U.side=Ua):R.renderBufferDirect(Z,k,w,U,A,Q),A.onAfterRender(R,k,Z,w,U,Q)}function ql(A){let k=0;for(let Z of A)Z.texture!==null&&k++;return k}function yr(A,k,Z){k.isScene!==!0&&(k=Ln);let w=Ft.get(A),U=T.state.lights,Q=T.state.shadowsArray,ft=U.state.version,lt=J.getParameters(A,U.state,Q,k,Z,T.state.lightProbeGridArray),ct=J.getProgramCacheKey(lt),Et=w.programs;w.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,w.fog=k.fog;let Vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;w.envMap=N.get(A.envMap||w.environment,Vt),w.envMapRotation=w.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Et===void 0&&(A.addEventListener("dispose",ge),Et=new Map,w.programs=Et,w.programVariants=new Map);let ae=Et.get(ct);if(ae!==void 0){if(w.currentProgram===ae&&w.lightsStateVersion===ft)return Zl(A,lt),ae}else lt.uniforms=J.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,Z,lt),A.onBeforeCompile(lt,R),ae=J.acquireProgram(lt,ct),Et.set(ct,ae),w.uniforms=lt.uniforms;let Ut=w.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),Zl(A,lt),w.needsLights=$u(A),w.lightsStateVersion=ft,w.needsLights&&(Ut.ambientLightColor.value=U.state.ambient,Ut.lightProbe.value=U.state.probe,Ut.sunLights.value=U.state.sun,Ut.sunLightShadows.value=U.state.sunShadow,Ut.directionalLights.value=U.state.directional,Ut.directionalLightShadows.value=U.state.directionalShadow,Ut.spotLights.value=U.state.spot,Ut.spotLightShadows.value=U.state.spotShadow,Ut.rectAreaLights.value=U.state.rectArea,Ut.ltc_1.value=U.state.rectAreaLTC1,Ut.ltc_2.value=U.state.rectAreaLTC2,Ut.pointLights.value=U.state.point,Ut.pointLightShadows.value=U.state.pointShadow,Ut.hemisphereLights.value=U.state.hemi,Ut.sunShadowMatrix.value=U.state.sunShadowMatrix,Ut.sunShadowCascade.value=U.state.sunShadowCascade,Ut.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ut.spotLightMatrix.value=U.state.spotLightMatrix,Ut.spotLightMap.value=U.state.spotLightMap,Ut.pointShadowMatrix.value=U.state.pointShadowMatrix),w.numLightProbeGrids=ql(T.state.lightProbeGridArray),w.currentProgram=ae,w.uniformsList=null,ae}function $p(A,k,Z,w,U){let Q=Ft.get(A),ft=Q.currentProgram.id+","+w+","+U,lt=Q.programVariants.get(ft);return lt===void 0?(lt=yr(A,k,Z),Q.programVariants.set(ft,lt)):(Q.currentProgram=lt,Q.uniformsList=null,Q.outputColorSpace=w,Q.toneMapping=U),lt}function ro(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Bl.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Zl(A,k){let Z=Ft.get(A);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Qu(A,k,Z,w,U){k.isScene!==!0&&(k=Ln),Gt.resetTextureUnits();let Q=k.fog,ft=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,lt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:he.workingColorSpace,ct=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Et=N.get(w.envMap||ft,ct),Vt=w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ae=!!Z.attributes.tangent&&(!!w.normalMap||w.anisotropy>0),Ut=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,Ke=!!Z.morphAttributes.color,be=Oa;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(be=R.toneMapping);let De=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Un=De!==void 0?De.length:0,kt=Ft.get(w),Wn=T.state.lights;if(re===!0&&(jt===!0||A!==tt)){let Je=A===tt&&w.id===X;nt.setState(w,A,Je)}let ve=!1,br=!1;w.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Wn.state.version||U.isBatchedMesh&&kt.batching===!1||!U.isBatchedMesh&&kt.batching===!0||U.isBatchedMesh&&kt.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&kt.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&kt.instancing===!1||!U.isInstancedMesh&&kt.instancing===!0||U.isSkinnedMesh&&kt.skinning===!1||!U.isSkinnedMesh&&kt.skinning===!0||U.isInstancedMesh&&kt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&kt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&kt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&kt.instancingMorph===!1&&U.morphTexture!==null||kt.envMap!==Et||w.fog===!0&&kt.fog!==Q||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==ae||kt.morphTargets!==Ut||kt.morphNormals!==ne||kt.morphColors!==Ke||kt.morphTargetsCount!==Un||kt.numLightProbeGrids!==ql(T.state.lightProbeGridArray)?ve=!0:(kt.outputColorSpace!==lt||kt.toneMapping!==be)&&(br=!0):(ve=!0,kt.__version=w.version);let On=kt.currentProgram;(ve===!0||br===!0)&&(On=br===!0?$p(w,k,U,lt,be):yr(w,k,U),z&&w.isNodeMaterial&&z.onUpdateProgram(w,On,kt));let ed=!1,Ss=!1,_r=!1,pe=On.getUniforms(),Mn=kt.uniforms;if(wt.useProgram(On.program)&&(ed=!0,Ss=!0,_r=!0),w.id!==X&&(X=w.id,Ss=!0),ed||tt!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pe.setValue(B,"projectionMatrix",A.projectionMatrix),pe.setValue(B,"viewMatrix",A.matrixWorldInverse);let gn=pe.map.cameraPosition;gn!==void 0&&gn.setValue(B,cn.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(w.isMeshPhongMaterial||w.isMeshToonMaterial||w.isMeshLambertMaterial||w.isMeshBasicMaterial||w.isMeshStandardMaterial||w.isShaderMaterial)&&pe.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,Ss=!0,_r=!0)}if(kt.needsLights&&(Wn.state.sunShadowMap.length>0&&pe.setValue(B,"sunShadowMap",Wn.state.sunShadowMap,Gt),Wn.state.directionalShadowMap.length>0&&pe.setValue(B,"directionalShadowMap",Wn.state.directionalShadowMap,Gt),Wn.state.spotShadowMap.length>0&&pe.setValue(B,"spotShadowMap",Wn.state.spotShadowMap,Gt),Wn.state.pointShadowMap.length>0&&pe.setValue(B,"pointShadowMap",Wn.state.pointShadowMap,Gt)),U.isSkinnedMesh){pe.setOptional(B,U,"bindMatrix"),pe.setOptional(B,U,"bindMatrixInverse");let Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),pe.setValue(B,"boneTexture",Je.boneTexture,Gt))}U.isBatchedMesh&&(pe.setOptional(B,U,"batchingTexture"),pe.setValue(B,"batchingTexture",U._matricesTexture,Gt),pe.setOptional(B,U,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",U._indirectTexture,Gt),pe.setOptional(B,U,"batchingColorTexture"),U._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",U._colorsTexture,Gt));let Xi=Z.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&st.update(U,Z,On),(Ss||kt.receiveShadow!==U.receiveShadow)&&(kt.receiveShadow=U.receiveShadow,pe.setValue(B,"receiveShadow",U.receiveShadow)),(w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial)&&w.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=lO()),Ss){if(pe.setValue(B,"toneMappingExposure",R.toneMappingExposure),kt.needsLights&&tm(Mn,_r),Q&&w.fog===!0&&xt.refreshFogUniforms(Mn,Q),xt.refreshMaterialUniforms(Mn,w,ht,St,T.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Je=b,gn=0;for(let Ba of T.state.lightProbeGridArray)Ba.texture!==null&&(Je.textures[gn]=Ba.texture,Je.min[gn]=Ba.boundingBox.min,Je.max[gn]=Ba.boundingBox.max,Je.resolution[gn]=Ba.resolution,gn++);for(let Ba in Je)Je[Ba].length=gn;Mn.probesSH.value=Je.textures,Mn.probesMin.value=Je.min,Mn.probesMax.value=Je.max,Mn.probesResolution.value=Je.resolution}Bl.upload(B,ro(kt),Mn,Gt)}if(w.isShaderMaterial&&w.uniformsNeedUpdate===!0&&(Bl.upload(B,ro(kt),Mn,Gt),w.uniformsNeedUpdate=!1),w.isSpriteMaterial&&pe.setValue(B,"center",U.center),pe.setValue(B,"modelViewMatrix",U.modelViewMatrix),pe.setValue(B,"normalMatrix",U.normalMatrix),pe.setValue(B,"modelMatrix",U.matrixWorld),w.uniformsGroups!==void 0){let Je=w.uniformsGroups;for(let gn=0,Ba=Je.length;gn<Ba;gn++){let Xx=Je[gn];Bt.update(Xx,On),Bt.bind(Xx,On)}}return On}function tm(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function $u(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(A,k,Z){let w=Ft.get(A);w.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,w.__autoAllocateDepthBuffer===!1&&(w.__useRenderToTexture=!1),Ft.get(A.texture).__webglTexture=k,Ft.get(A.depthTexture).__webglTexture=w.__autoAllocateDepthBuffer?void 0:Z,w.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let Z=Ft.get(A);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Z=0){it=A,j=k,V=Z;let w=null,U=!1,Q=!1;if(A){let lt=Ft.get(A);if(lt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(B.FRAMEBUFFER,lt.__webglFramebuffer),rt.copy(A.viewport),vt.copy(A.scissor),Ot=A.scissorTest,wt.viewport(rt),wt.scissor(vt),wt.setScissorTest(Ot),X=-1;return}else if(lt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(lt.__hasExternalTextures)Gt.rebindTextures(A,Ft.get(A.texture).__webglTexture,Ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(lt.__boundDepthTexture!==Vt){if(Vt!==null&&Ft.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let ct=A.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Q=!0);let Et=Ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Et[k])?w=Et[k][Z]:w=Et[k],U=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?w=Ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Et)?w=Et[Z]:w=Et,rt.copy(A.viewport),vt.copy(A.scissor),Ot=A.scissorTest}else rt.copy(Lt).multiplyScalar(ht).floor(),vt.copy(qt).multiplyScalar(ht).floor(),Ot=zt;if(Z!==0&&(w=W),wt.bindFramebuffer(B.FRAMEBUFFER,w)&&wt.drawBuffers(A,w),wt.viewport(rt),wt.scissor(vt),wt.setScissorTest(Ot),U){let lt=Ft.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,lt.__webglTexture,Z)}else if(Q){let lt=k;for(let ct=0;ct<A.textures.length;ct++){let Et=Ft.get(A.textures[ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ct,Et.__webglTexture,Z,lt)}}else if(A!==null&&Z!==0){let lt=Ft.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,Z)}X=-1};function td(A){let k=Ft.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Ce.textureFormatReadable(A.format),k.__typeReadable=Ce.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,Z,w,U,Q,ft,lt=0){if(!(A&&A.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(ct=ct[ft],Array.isArray(ct)&&(ct=ct[0])),ct){wt.bindFramebuffer(B.FRAMEBUFFER,ct);try{let Et=A.textures[lt],Vt=Et.format,ae=Et.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+lt);let Ut=td(Et);if(Ut.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-w&&Z>=0&&Z<=A.height-U&&B.readPixels(k,Z,w,U,gt.convert(Vt),gt.convert(ae),Q)}finally{let Et=it!==null?Ft.get(it).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,k,Z,w,U,Q,ft,lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(ct=ct[ft],Array.isArray(ct)&&(ct=ct[0])),ct)if(k>=0&&k<=A.width-w&&Z>=0&&Z<=A.height-U){wt.bindFramebuffer(B.FRAMEBUFFER,ct);let Et=A.textures[lt],Vt=Et.format,ae=Et.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+lt);let Ut=td(Et);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.bufferData(B.PIXEL_PACK_BUFFER,Q.byteLength,B.STREAM_READ),B.readPixels(k,Z,w,U,gt.convert(Vt),gt.convert(ae),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ke=it!==null?Ft.get(it).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Ke);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await l2(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Q),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ne),B.deleteSync(be),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Z=0){let w=Math.pow(2,-Z),U=Math.floor(A.image.width*w),Q=Math.floor(A.image.height*w),ft=k!==null?k.x:0,lt=k!==null?k.y:0;Gt.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,ft,lt,U,Q),wt.unbindTexture()},this.copyTextureToTexture=function(A,k,Z=null,w=null,U=0,Q=0){let ft,lt,ct,Et,Vt,ae,Ut,ne,Ke,be=A.isCompressedTexture?A.mipmaps[Q]:A.image;if(Z!==null)ft=Z.max.x-Z.min.x,lt=Z.max.y-Z.min.y,ct=Z.isBox3?Z.max.z-Z.min.z:1,Et=Z.min.x,Vt=Z.min.y,ae=Z.isBox3?Z.min.z:0;else{let pe=Math.pow(2,-U);ft=Math.floor(be.width*pe),lt=Math.floor(be.height*pe),A.isDataArrayTexture?ct=be.depth:A.isData3DTexture?ct=Math.floor(be.depth*pe):ct=1,Et=0,Vt=0,ae=0}w!==null?(Ut=w.x,ne=w.y,Ke=w.z):(Ut=0,ne=0,Ke=0);let De=gt.convert(k.format),Un=gt.convert(k.type),kt;k.isData3DTexture?(Gt.setTexture3D(k,0),kt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Gt.setTexture2DArray(k,0),kt=B.TEXTURE_2D_ARRAY):(Gt.setTexture2D(k,0),kt=B.TEXTURE_2D),wt.activeTexture(B.TEXTURE0),wt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),wt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),wt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Wn=wt.getParameter(B.UNPACK_ROW_LENGTH),ve=wt.getParameter(B.UNPACK_IMAGE_HEIGHT),br=wt.getParameter(B.UNPACK_SKIP_PIXELS),On=wt.getParameter(B.UNPACK_SKIP_ROWS),ed=wt.getParameter(B.UNPACK_SKIP_IMAGES);wt.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Et),wt.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,ae);let Ss=A.isDataArrayTexture||A.isData3DTexture,_r=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let pe=Ft.get(A),Mn=Ft.get(k),Xi=Ft.get(pe.__renderTarget),Je=Ft.get(Mn.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Xi.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let gn=0;gn<ct;gn++)Ss&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(A).__webglTexture,U,ae+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.get(k).__webglTexture,Q,Ke+gn)),B.blitFramebuffer(Et,Vt,Et+ft,Vt+lt,Ut,ne,Ut+ft,ne+lt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(U!==0||A.isRenderTargetTexture||Ft.has(A)){let pe=Ft.get(A),Mn=Ft.get(k);wt.bindFramebuffer(B.READ_FRAMEBUFFER,O),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Xi=0;Xi<ct;Xi++)Ss?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.__webglTexture,U,ae+Xi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,U),_r?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,Q,Ke+Xi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,Q),U!==0?B.blitFramebuffer(Et,Vt,Et+ft,Vt+lt,Ut,ne,Ut+ft,ne+lt,B.COLOR_BUFFER_BIT,B.NEAREST):_r?B.copyTexSubImage3D(kt,Q,Ut,ne,Ke+Xi,Et,Vt,ft,lt):B.copyTexSubImage2D(kt,Q,Ut,ne,Et,Vt,ft,lt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _r?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(kt,Q,Ut,ne,Ke,ft,lt,ct,De,Un,be.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(kt,Q,Ut,ne,Ke,ft,lt,ct,De,be.data):B.texSubImage3D(kt,Q,Ut,ne,Ke,ft,lt,ct,De,Un,be):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Q,Ut,ne,ft,lt,De,Un,be.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Q,Ut,ne,be.width,be.height,De,be.data):B.texSubImage2D(B.TEXTURE_2D,Q,Ut,ne,ft,lt,De,Un,be);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Wn),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,br),wt.pixelStorei(B.UNPACK_SKIP_ROWS,On),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,ed),Q===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(kt),wt.unbindTexture()},this.initRenderTarget=function(A){Ft.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){j=0,V=0,it=null,wt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}}});function Vp(e){if(e.habit==="gym")return"gym";if(e.habit==="breakfast"||e.habit==="lunch"||e.habit==="dinner"||e.habit==="food")return"kitchen";let t=(e.label+" "+(e.note||"")).toLowerCase();return/before bed|lock the cart box before bed/.test(t)||e.period==="night"||/unlock time/.test(t)&&/lock/.test(t)?"bed":/cart unlock/.test(t)?"living":/clock/.test(t)?"desk":(e.habit==="steps"||e.period==="evening"||e.period==="morning"||/golf|outside|sober|stay active/.test(t),"living")}function K2(){try{let e=document.createElement("canvas");return!!(e.getContext("webgl2")||e.getContext("webgl")||e.getContext("experimental-webgl"))}catch{return!1}}function Z2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qe(e,t){return new Dl({color:e,...t})}function Tt(e,t,n,i,a,s,r=1,o=1,l=1){let c=new Ri(t,n);return c.position.set(i,a,s),c.scale.set(r,o,l),e.add(c),c}function dO(){let e=new ci,t=[],n=[],i=(...mt)=>(t.push(...mt),mt[0]),a=mt=>(n.push(mt),mt),s=i(new ur(1,1,1)),r=i(new gu(1,1,1,10)),o=i(new yu(1,12,10)),l=a(qe(Te.floor)),c=a(qe(Te.floor2)),h=a(qe(Te.wall)),f=a(qe(Te.wallIn)),u=a(qe(Te.trim)),p=a(qe(Te.wood)),v=a(qe(Te.woodDk)),S=a(qe(Te.cab)),y=a(qe(Te.cab2)),d=a(qe(Te.metal)),m=a(qe(Te.couch)),x=a(qe(Te.couchDk)),b=a(qe(Te.bed)),E=a(qe(Te.bedDk)),T=a(qe(Te.sheet)),g=a(qe(Te.shirt)),_=a(qe(Te.skin)),L=a(qe(Te.hair)),R=a(qe(Te.pants)),I=a(qe(Te.plant)),z=a(qe(Te.pot)),W=a(qe(Te.lamp,{emissive:Te.lamp,emissiveIntensity:.35})),O=a(qe(Te.screen,{emissive:Te.screen,emissiveIntensity:.45})),q=a(new Dl({color:Te.plumb,emissive:Te.plumb,emissiveIntensity:.7,transparent:!0,opacity:.95})),j=a(qe(12886102)),V=3.7,it=2.15,X=.12;Tt(e,s,l,-V/2,-.05,-V/2,V,.1,V),Tt(e,s,c,V/2,-.05,-V/2,V,.1,V),Tt(e,s,c,-V/2,-.05,V/2,V,.1,V),Tt(e,s,l,V/2,-.05,V/2,V,.1,V);let tt=V;Tt(e,s,h,0,it/2,-tt,tt*2+X,it,X),Tt(e,s,h,-tt,it/2,0,X,it,tt*2+X),Tt(e,s,h,-tt,it/2,tt,X,it,X),Tt(e,s,h,tt,it/2,-tt,X,it,X),Tt(e,s,f,0,it/2,-2.15,X,it,2.9),Tt(e,s,f,0,it/2,2.15,X,it,2.9),Tt(e,s,f,-2.15,it/2,0,2.9,it,X),Tt(e,s,f,2.15,it/2,0,2.9,it,X),Tt(e,s,u,0,.06,-tt+.02,tt*2,.12,.04),Tt(e,s,u,-tt+.02,.06,0,.04,.12,tt*2);let rt=(mt,It,re,jt=1)=>{Tt(mt,r,z,It,.12*jt,re,.12*jt,.24*jt,.12*jt),Tt(mt,o,I,It,.38*jt,re,.22*jt,.22*jt,.22*jt)},vt=new ci;vt.position.set(-2.15,0,-2.15),Tt(vt,s,p,.15,.38,-.15,1.35,.08,.7),Tt(vt,s,v,-.45,.18,-.4,.08,.36,.08),Tt(vt,s,v,.7,.18,-.4,.08,.36,.08),Tt(vt,s,v,-.45,.18,.1,.08,.36,.08),Tt(vt,s,v,.7,.18,.1,.08,.36,.08),Tt(vt,s,d,.15,.48,-.28,.1,.16,.1),Tt(vt,s,d,.15,.72,-.32,.7,.42,.06),Tt(vt,s,O,.15,.72,-.29,.62,.34,.02),Tt(vt,s,y,-.35,.44,-.1,.22,.04,.28),Tt(vt,s,d,.55,.44,0,.1,.04,.16),Tt(vt,s,y,.15,.28,.55,.42,.08,.42),Tt(vt,s,y,.15,.5,.72,.42,.36,.08),Tt(vt,r,d,.15,.14,.55,.05,.2,.05),Tt(vt,s,v,-1.45,.85,-.2,.28,1.5,.9);for(let mt=0;mt<4;mt++)Tt(vt,s,p,-1.45,.25+mt*.36,-.2,.3,.04,.92);for(let mt=0;mt<3;mt++)Tt(vt,s,[g,j,m][mt%3],-1.45,.4+mt*.36,-.45+mt%2*.3,.16,.22,.14);rt(vt,.95,-.35,.9),e.add(vt);let Ot=new ci;Ot.position.set(2.15,0,-2.15),Tt(Ot,s,S,.15,.4,-1.15,2.4,.8,.62),Tt(Ot,s,S,1.2,.4,-.15,.62,.8,2.2),Tt(Ot,s,y,.15,.82,-1.15,2.45,.06,.66),Tt(Ot,s,y,1.2,.82,-.15,.66,.06,2.25),Tt(Ot,s,d,.9,.86,-1.15,.4,.04,.32),Tt(Ot,r,d,.9,.98,-1.28,.03,.2,.03),Tt(Ot,s,d,-.6,1,-1.15,.28,.32,.28),Tt(Ot,s,j,-.6,1.18,-1.15,.12,.06,.12),Tt(Ot,s,d,-.15,1.02,-1.15,.22,.36,.22),rt(Ot,1.2,.7,.8),Tt(Ot,s,y,0,1.7,-1.35,1.8,.4,.28),e.add(Ot);let K=new ci;K.position.set(-2.15,0,2.15),Tt(K,s,d,-.55,.18,.1,.5,.12,1.15),Tt(K,s,x,-.55,.3,.25,.48,.1,.7),Tt(K,s,x,-.55,.48,-.35,.48,.36,.28),Tt(K,s,d,-.7,.16,.55,.06,.32,.06),Tt(K,s,d,-.4,.16,.55,.06,.32,.06);let Y=(mt,It)=>{Tt(K,r,d,mt,.09,It,.04,.28,.04),Tt(K,o,y,mt,.09,It-.16,.09,.09,.09),Tt(K,o,y,mt,.09,It+.16,.09,.09,.09)};Y(-1.2,.7),Y(-.9,.7),Y(-1.2,1.05),Tt(K,o,d,.15,.16,.7,.16,.14,.16),Tt(K,r,d,.15,.3,.7,.03,.12,.03),Tt(K,s,v,-.2,.7,-1.2,1.1,1.2,.28),Tt(K,s,d,-.2,1.15,-1.12,.8,.4,.06),Tt(K,s,O,-.2,1.15,-1.1,.7,.32,.02),e.add(K);let at=new ci;at.position.set(2.15,0,2.15),Tt(at,s,m,-.55,.28,.35,1.3,.28,.6),Tt(at,s,m,-.55,.55,.58,1.3,.4,.2),Tt(at,s,x,-1.15,.42,.35,.16,.44,.6),Tt(at,s,x,.05,.42,.35,.16,.44,.6),Tt(at,s,p,-.5,.22,-.35,.7,.08,.5),Tt(at,s,v,-.75,.1,-.5,.06,.2,.06),Tt(at,s,v,-.25,.1,-.5,.06,.2,.06),Tt(at,s,v,-.75,.1,-.2,.06,.2,.06),Tt(at,s,v,-.25,.1,-.2,.06,.2,.06),Tt(at,s,d,-.5,.38,-.35,.28,.24,.22),Tt(at,s,j,-.5,.42,-.24,.08,.08,.02),Tt(at,s,v,1.05,.16,.05,1.15,.16,1.7),Tt(at,s,T,1.05,.32,.1,1.1,.16,1.5),Tt(at,s,b,1.05,.38,.15,1,.1,1.15),Tt(at,s,T,1.05,.42,-.6,.7,.14,.28),Tt(at,s,p,1.55,.22,-.95,.32,.44,.32),Tt(at,r,d,1.55,.52,-.95,.03,.2,.03),Tt(at,r,W,1.55,.68,-.95,.12,.14,.12),rt(at,-1.2,-.9,.85),e.add(at);let St=[],ht=a(new Nl({visible:!1,transparent:!0,opacity:0})),Dt=(mt,It,re,jt,fe)=>{let cn=Tt(e,s,ht,It,.7,re,jt,1.4,fe);cn.userData.zone=mt,cn.name="hit-"+mt,St.push(cn)};Dt("desk",-2.15,-2.15,3.3,3.3),Dt("kitchen",2.15,-2.15,3.3,3.3),Dt("gym",-2.15,2.15,3.3,3.3),Dt("living",1.15,2.4,2,2.8),Dt("bed",3.05,1.95,1.8,2.8);let Pt=new ci;Pt.name="character",Tt(Pt,r,R,0,.38,0,.13,.5,.13),Tt(Pt,s,R,0,.42,0,.32,.42,.16),Tt(Pt,s,g,0,.92,0,.36,.5,.2),Tt(Pt,s,g,-.26,.88,0,.1,.42,.1),Tt(Pt,s,g,.26,.88,0,.1,.42,.1),Tt(Pt,o,_,0,1.32,0,.2,.2,.2),Tt(Pt,o,L,0,1.44,.02,.21,.12,.22);let Lt=i(new vu(.16,0)),qt=new Ri(Lt,q);return qt.position.set(0,1.78,0),qt.rotation.y=Math.PI/4,Pt.add(qt),Pt.position.copy(Nx.kitchen),e.add(Pt),{scene:e,hits:St,character:Pt,plumbob:qt,dispose:()=>{t.forEach(mt=>mt.dispose()),n.forEach(mt=>mt.dispose())}}}function J2(e){let t=(0,Vi.useRef)(null),n=(0,Vi.useRef)(null),i=(0,Vi.useRef)(e.onZone);i.current=e.onZone;let a=(0,Vi.useRef)(null),[s,r]=(0,Vi.useState)([]),[o,l]=(0,Vi.useState)(!1);(0,Vi.useEffect)(()=>{let f=n.current,u=t.current;if(!f||!u)return;let p=new Fp({canvas:f,antialias:!0,alpha:!1,powerPreference:"low-power"});p.setClearColor(Te.bg,1),p.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),p.outputColorSpace=Jn;let v=new cu;v.fog=new lu(Te.bg,14,24);let S=new jn(36,1,.1,80),y=.68,d=.86,m=18.4,x=new Tu(m,d,y),b=new G(.15,.15,.15),E=new G,T=new _u(15257808,2756628,1.05);v.add(T);let g=new Ul(16771296,1.2);g.position.set(5,12,8),v.add(g);let _=new Ul(11057360,.5);_.position.set(-7,5,2),v.add(_),v.add(new wu(16777215,.32));let L=dO();v.add(L.scene);let R=()=>{E.setFromSpherical(x),S.position.copy(b).add(E),S.lookAt(b)};R();let I=()=>{let zt=u.clientWidth||360,mt=u.clientHeight||420;p.setSize(zt,mt,!1),S.aspect=zt/mt,S.updateProjectionMatrix()};I();let z=(zt,mt,It)=>{if(E.set(zt,mt,It).project(S),E.z>1)return null;let re=u.clientWidth,jt=u.clientHeight;return{x:(E.x*.5+.5)*re,y:(-E.y*.5+.5)*jt}},W=0,O=!1,q=()=>{R(),p.render(v,S)},j=new G,V=new G,it=1,X=!1,tt=()=>{W=0;let zt=!1;if(X){it=Math.min(1,it+1/24);let It=1-Math.pow(1-it,3);L.character.position.lerpVectors(j,V,It),it>=1?X=!1:zt=!0}!Z2()&&O&&(L.plumbob.rotation.y+=.04,zt=!0),q();let mt=uO.map(It=>{let re=z(It.pos[0],It.labelY,It.pos[2]),jt=u.clientWidth,fe=u.clientHeight;return{zone:It.id,title:"",time:"",current:!1,done:!1,dim:!0,x:re?Math.min(jt-18,Math.max(18,re.x)):-999,y:re?Math.min(fe-18,Math.max(28,re.y)):-999}});r(mt),(zt||O)&&(W=window.requestAnimationFrame(tt))},rt=(zt=!1)=>{zt&&(O=!0),W||(W=window.requestAnimationFrame(tt))},vt=()=>{O=!1},Ot=(zt,mt)=>{let It=zt?Nx[zt].clone():Nx.living.clone(),re=It.clone().sub(new G(0,0,0));if(L.character.lookAt(It.x,.8,It.z-1),!mt||Z2()){L.character.position.copy(It),X=!1,rt();return}j.copy(L.character.position),V.copy(It),it=0,X=!0,rt()},K=()=>{x.radius=m,x.phi=d,x.theta=y,rt()},Y=!1,at=!1,St=0,ht=0,Dt=zt=>{Y=!0,at=!1,St=zt.clientX,ht=zt.clientY;try{f.setPointerCapture(zt.pointerId)}catch{}},Pt=zt=>{if(!Y)return;let mt=zt.clientX-St,It=zt.clientY-ht;Math.abs(mt)+Math.abs(It)>5&&(at=!0),St=zt.clientX,ht=zt.clientY,at&&(x.theta-=mt*.007,x.phi=Math.min(1.2,Math.max(.45,x.phi-It*.007)),x.theta=Math.min(1.25,Math.max(-.15,x.theta)),rt(!0))},Lt=zt=>{if(!Y)return;Y=!1,vt(),rt();try{f.releasePointerCapture(zt.pointerId)}catch{}if(at)return;let mt=f.getBoundingClientRect(),It=(zt.clientX-mt.left)/mt.width*2-1,re=-((zt.clientY-mt.top)/mt.height)*2+1,jt=new Eu;jt.setFromCamera(new te(It,re),S);let fe=jt.intersectObjects(L.hits,!1)[0];fe&&fe.object.userData.zone&&i.current(fe.object.userData.zone)};f.addEventListener("pointerdown",Dt),f.addEventListener("pointermove",Pt),f.addEventListener("pointerup",Lt),f.addEventListener("pointercancel",Lt);let qt=new ResizeObserver(()=>{I(),rt()});return qt.observe(u),a.current={render:()=>rt(),setZone:Ot,reset:K,project:z,dispose:()=>{vt(),W&&window.cancelAnimationFrame(W),f.removeEventListener("pointerdown",Dt),f.removeEventListener("pointermove",Pt),f.removeEventListener("pointerup",Lt),f.removeEventListener("pointercancel",Lt),qt.disconnect(),L.dispose(),p.dispose()}},l(!0),rt(),()=>{a.current?.dispose(),a.current=null}},[]),(0,Vi.useEffect)(()=>{a.current&&a.current.setZone(e.currentZone,!0)},[e.currentZone,o]),(0,Vi.useEffect)(()=>{a.current&&a.current.render()},[e.labels,o]);let c=e.labels.map(f=>{let u=s.find(p=>p.zone===f.zone);return!u||u.x<-100?null:{...f,x:u.x,y:u.y}}).filter(Boolean);return(0,hi.jsx)("div",{className:"apt-outer",children:(0,hi.jsxs)("div",{className:"apt-wrap",ref:t,children:[(0,hi.jsx)("canvas",{ref:n,className:"apt-canvas","aria-label":"Apartment calendar, drag to rotate, tap a room to edit"}),(0,hi.jsx)("button",{className:"apt-reset","aria-label":"Reset view",onClick:()=>a.current?.reset(),children:(0,hi.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,hi.jsx)("path",{d:"M3 12a9 9 0 1 0 3-6.7"}),(0,hi.jsx)("path",{d:"M3 4v5h5"})]})}),c.map(f=>(0,hi.jsxs)("button",{className:"apt-label"+(f.current?" cur":"")+(f.done?" done":"")+(f.dim&&!f.current?" dim":""),style:{left:f.x,top:f.y},onClick:()=>e.onZone(f.zone),"aria-label":[f.time,f.title,f.sub,f.done?"done":"",f.current?"current":""].filter(Boolean).join(", "),children:[(0,hi.jsx)("span",{className:"apt-label-ico",children:f.done?"\u2713":f.current?"\u25CF":""}),(0,hi.jsxs)("span",{className:"apt-label-txt",children:[(0,hi.jsxs)("b",{children:[f.time?f.time+" ":"",f.title]}),f.sub?(0,hi.jsx)("em",{children:f.sub}):null]})]},f.zone))]})})}var Vi,hi,uO,Nx,Te,j2,Q2=Fa(()=>{Vi=un(Ha());q2();hi=un(Ei()),uO=[{id:"desk",label:"Office",pos:[-2.15,0,-2.15],labelY:2.15},{id:"kitchen",label:"Kitchen",pos:[2.15,0,-2.15],labelY:2.15},{id:"gym",label:"Gym",pos:[-2.15,0,2.15],labelY:1.7},{id:"living",label:"Living room",pos:[1.35,0,2.35],labelY:1.55},{id:"bed",label:"Bedroom",pos:[2.85,0,1.85],labelY:1.55}],Nx={desk:new G(-2.15,0,-2),kitchen:new G(1.45,0,-1.35),gym:new G(-2.15,0,2.05),living:new G(1.15,0,2.2),bed:new G(2.7,0,2.15)};Te={bg:1115657,floor:3488064,floor2:3027512,wall:5593699,wallIn:4738132,trim:1842722,wood:4864815,woodDk:3812900,cab:3817030,cab2:3290686,metal:1711394,couch:6975352,couchDk:5659492,bed:3111498,bedDk:2383930,sheet:4034394,shirt:4038236,skin:13808534,hair:2761244,pants:2896704,plumb:6094699,screen:8308968,plant:3837774,pot:6963248,lamp:15784352};j2=`
.apt-outer { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 0 4px 8px; }
.apt-wrap { position: relative; width: min(100%, 72dvh); max-height: 100%; aspect-ratio: 1 / 1; }
.apt-canvas { width: 100%; height: 100%; display: block; touch-action: none; border-radius: 18px; }
.apt-reset {
  position: absolute; top: 8px; right: 12px; z-index: 3;
  width: 36px; height: 36px; border-radius: 12px;
  background: var(--card); border: 1px solid var(--line); color: var(--text-2);
  display: flex; align-items: center; justify-content: center;
}
.apt-reset:active { transform: scale(.93); }
.apt-label {
  position: absolute; z-index: 2;
  transform: translate(-50%, -120%);
  display: flex; align-items: center; gap: 7px;
  max-width: 132px; padding: 6px 9px;
  border-radius: 14px;
  background: rgba(24,27,32,.92); border: 1px solid var(--line);
  color: var(--text); text-align: left;
  box-shadow: 0 8px 20px rgba(0,0,0,.35);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
.apt-label.cur {
  background: rgba(20,40,28,.94);
  border-color: rgba(61,207,122,.55);
  box-shadow: 0 0 16px rgba(61,207,122,.2), 0 8px 20px rgba(0,0,0,.35);
}
.apt-label.done { border-color: rgba(61,207,122,.4); }
.apt-label.dim { opacity: .78; }
.apt-label-ico { color: #3DCF7A; font-size: 12px; font-weight: 800; min-width: 10px; }
.apt-label-txt b { display: block; font-size: 12.5px; font-weight: 750; letter-spacing: -.01em; line-height: 1.2; }
.apt-label-txt em { display: block; margin-top: 1px; font-style: normal; font-size: 10.5px; font-weight: 600; color: var(--text-2); font-variant-numeric: tabular-nums; }
.apt-yart {
  display: inline-flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 10px; border-radius: 99px;
  background: rgba(61,207,122,.12); border: 1px solid rgba(61,207,122,.32);
  color: #3DCF7A; font-size: 12px; font-weight: 750; white-space: nowrap;
}
.apt-yart b { color: #E8C87A; font-weight: 800; }
.cal-viewseg { display: flex; gap: 6px; margin: 0 16px 6px; flex-shrink: 0; }
.cal-viewseg button {
  height: 30px; padding: 0 12px; border-radius: 99px;
  background: var(--card); border: 1px solid var(--line);
  font-size: 12px; font-weight: 700; color: var(--text-3);
}
.cal-viewseg button.on { color: var(--text); border-color: var(--line-strong); background: var(--card-2); }
.cal-pick { z-index: 46; }
`});function hO(){try{let e=localStorage.getItem(rE);if(e==="list"||e==="apt")return e}catch{}return"apt"}function fO(e){try{localStorage.setItem(rE,e)}catch{}}function Dx(e){return e<10?"0"+e:String(e)}function Hu(e){return{...e}}function tE(e){return{weekday:e.weekday.map(Hu),weekend:e.weekend.map(Hu)}}function Lx(e){return typeof e=="string"&&/^\d{2}:\d{2}$/.test(e)}function pO(e){return e==="morning"||e==="evening"||e==="night"}function mO(e){return e==="gym"||e==="breakfast"||e==="lunch"||e==="dinner"||e==="steps"||e==="food"}function eE(e,t){if(!e||typeof e.label!="string"||!e.label.trim())return null;let n=Lx(e.time)?e.time:null,i={id:String(e.id||"b"+t),time:n,label:String(e.label).trim()};return e.approx&&n&&(i.approx=!0),typeof e.note=="string"&&e.note.trim()&&(i.note=e.note.trim()),mO(e.habit)&&(i.habit=e.habit),pO(e.period)&&(i.period=e.period),Lx(e.anchor)&&(i.anchor=e.anchor),i}function gO(){try{let e=localStorage.getItem(sE);if(!e)return tE($2);let t=JSON.parse(e),n=Array.isArray(t&&t.weekday)?t.weekday.map(eE).filter(Boolean):[],i=Array.isArray(t&&t.weekend)?t.weekend.map(eE).filter(Boolean):[];return{weekday:n.length?n:Ox.map(Hu),weekend:i.length?i:Ix.map(Hu)}}catch{return tE($2)}}function vO(e){try{localStorage.setItem(sE,JSON.stringify({v:1,weekday:e.weekday,weekend:e.weekend}))}catch{}}function nE(e){let[t,n]=e.split(":").map(Number);return t*60+n}function xs(e){return e.time?nE(e.time):e.anchor?nE(e.anchor):e.period==="morning"?480:e.period==="evening"?1170:e.period==="night"?1260:1439}function iE(e){return e.map((t,n)=>({b:t,i:n})).sort((t,n)=>xs(t.b)-xs(n.b)||t.i-n.i).map(t=>t.b)}function Ux(e,t){let[n,i]=e.split(":").map(Number),a=n>=12?"PM":"AM",r=(n%12||12)+":"+Dx(i)+" "+a;return(t?"~":"")+r}function aE(e){return Ux(Dx(e.getHours())+":"+Dx(e.getMinutes()))}function xO(e){return e.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"})}function yO(e){let t=e.getDay();return t===0||t===6}function bO(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function _O(){let[e,t]=(0,Oe.useState)(()=>new Date);return(0,Oe.useEffect)(()=>{let n=()=>t(new Date),i=window.setInterval(n,15e3),a=()=>{document.visibilityState==="visible"&&n()};return document.addEventListener("visibilitychange",a),()=>{window.clearInterval(i),document.removeEventListener("visibilitychange",a)}},[]),e}function Fu(e,t){return!e||!t?!1:t==="gym"?!!e.gym:t==="steps"?!!e.steps:t==="breakfast"||t==="lunch"||t==="dinner"?!!(e.cook&&e.cook[t]):t==="food"?!!(e.cook&&(e.cook.breakfast||e.cook.lunch||e.cook.dinner)):!1}function Px({children:e,size:t=22}){return(0,ut.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})}function SO(){return(0,ut.jsx)(Px,{children:(0,ut.jsx)("path",{d:"M12 5v14M5 12h14"})})}function MO({size:e=13}){return(0,ut.jsx)(Px,{size:e,children:(0,ut.jsx)("path",{d:"M5 12.5l4.2 4.2L19 7.2"})})}function Wp(){return(0,ut.jsx)(Px,{size:16,children:(0,ut.jsx)("path",{d:"M9 6l6 6-6 6"})})}function wO(e){let t=!e.initial,n=e.initial,[i,a]=(0,Oe.useState)(n?n.label:""),[s,r]=(0,Oe.useState)(n&&n.note?n.note:""),[o,l]=(0,Oe.useState)(n?!!n.time:!0),[c,h]=(0,Oe.useState)(n&&n.time?n.time:"12:00"),[f,u]=(0,Oe.useState)(!!(n&&n.approx)),[p,v]=(0,Oe.useState)(n&&n.period?n.period:""),[S,y]=(0,Oe.useState)(!1),d=n&&n.habit,m=i.trim().length>0&&(!o||Lx(c)),x=()=>{if(!m)return;let b={id:n?n.id:"b-"+bO(),time:o?c:null,label:i.trim()};o&&f&&(b.approx=!0),s.trim()&&(b.note=s.trim()),d&&(b.habit=d),!o&&p&&(b.period=p),o||(b.anchor=n&&n.anchor?n.anchor:void 0),!o&&!b.anchor&&(p==="morning"?b.anchor="08:00":p==="evening"?b.anchor="19:30":p==="night"&&(b.anchor="21:00")),e.onSave(b)};return(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsx)("div",{className:"backdrop nested",onClick:e.onClose}),(0,ut.jsxs)("div",{className:"sheet cal-sheet",role:"dialog","aria-label":t?"Add block":"Edit block",children:[(0,ut.jsx)("div",{className:"handle"}),(0,ut.jsxs)("div",{className:"sheet-head",children:[(0,ut.jsx)("h2",{className:"sheet-title",children:t?"Add block":"Edit block"}),(0,ut.jsx)("button",{className:"sheet-close",onClick:e.onClose,children:"Cancel"})]}),(0,ut.jsxs)("div",{className:"cal-form",children:[(0,ut.jsxs)("label",{className:"cal-field",children:[(0,ut.jsx)("span",{children:"Label"}),(0,ut.jsx)("input",{className:"field","aria-label":"Label",value:i,onChange:b=>a(b.target.value.slice(0,80)),placeholder:"What\u2019s happening"})]}),(0,ut.jsxs)("label",{className:"cal-field",children:[(0,ut.jsx)("span",{children:"Note"}),(0,ut.jsx)("input",{className:"field","aria-label":"Note",value:s,onChange:b=>r(b.target.value.slice(0,140)),placeholder:"Optional"})]}),(0,ut.jsxs)("button",{className:"cal-switch",role:"switch","aria-checked":o,onClick:()=>l(b=>!b),children:[(0,ut.jsxs)("span",{children:[(0,ut.jsx)("b",{children:"Specific time"}),(0,ut.jsx)("em",{children:"Turn off for Morning, Evening, or anytime"})]}),(0,ut.jsx)("i",{className:"cal-sw"+(o?" on":"")})]}),o?(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsxs)("label",{className:"cal-field",children:[(0,ut.jsx)("span",{children:"Time"}),(0,ut.jsx)("input",{className:"field cal-time-in",type:"time","aria-label":"Time",value:c,onChange:b=>h(b.target.value)})]}),(0,ut.jsxs)("button",{className:"cal-switch",role:"switch","aria-checked":f,onClick:()=>u(b=>!b),children:[(0,ut.jsxs)("span",{children:[(0,ut.jsx)("b",{children:"Approximate"}),(0,ut.jsx)("em",{children:"Shows a ~ before the time, like ~4:15 PM"})]}),(0,ut.jsx)("i",{className:"cal-sw"+(f?" on":"")})]})]}):(0,ut.jsxs)("div",{className:"cal-field",children:[(0,ut.jsx)("span",{children:"Period"}),(0,ut.jsx)("div",{className:"cal-chips",role:"group","aria-label":"Period",children:oE.map(b=>(0,ut.jsx)("button",{type:"button","aria-pressed":p===b.id,onClick:()=>v(E=>E===b.id?"":b.id),children:b.label},b.id))})]}),d==="gym"&&e.onOpenGym?(0,ut.jsxs)("button",{className:"cal-linkbtn",onClick:e.onOpenGym,children:["Open gym logger",e.planLabel?" \xB7 "+e.planLabel:"",(0,ut.jsx)(Wp,{})]}):null,(d==="breakfast"||d==="lunch"||d==="dinner"||d==="food")&&e.onOpenFood?(0,ut.jsxs)("button",{className:"cal-linkbtn",onClick:e.onOpenFood,children:["Open Food",(0,ut.jsx)(Wp,{})]}):null,(0,ut.jsx)("button",{className:"cal-go",disabled:!m,onClick:x,children:t?"Add to "+(e.kind==="weekday"?"weekday":"weekend"):"Save changes"}),!t&&e.onDelete?(0,ut.jsx)("button",{className:"cal-del"+(S?" sure":""),onClick:()=>{S?e.onDelete(n.id):y(!0)},children:S?"Tap again to delete":"Remove block"}):null]})]})]})}function EO(e){return/cart unlock/i.test(e.label)}function TO(e,t){if(!EO(e)||!e.time)return;let[n,i]=e.time.split(":").map(Number),s=new Date(t.getFullYear(),t.getMonth(),t.getDate(),n,i,0,0).getTime()-t.getTime();if(s<=0)return"Unlocked";let r=Math.floor(s/1e3),o=l=>l<10?"0"+l:String(l);return"Unlocks in "+o(Math.floor(r/3600))+":"+o(Math.floor(r%3600/60))+":"+o(r%60)}function lE(e){let t=_O(),[n,i]=(0,Oe.useState)(0),a=yO(t),[s,r]=(0,Oe.useState)(a?"weekend":"weekday"),[o,l]=(0,Oe.useState)(()=>gO()),[c,h]=(0,Oe.useState)(null),[f,u]=(0,Oe.useState)(!1),[p,v]=(0,Oe.useState)(""),S=(0,Oe.useMemo)(()=>K2(),[]),[y,d]=(0,Oe.useState)(()=>S?hO():"list"),[m,x]=(0,Oe.useState)(null),b=Y=>{let at=Y==="apt"&&!S?"list":Y;Y==="apt"&&!S&&v("3D isn\u2019t available on this device"),d(at),fO(at)},E=y==="apt"&&S;(0,Oe.useEffect)(()=>{vO(o)},[o]),(0,Oe.useEffect)(()=>{if(!E)return;let Y=window.setInterval(()=>i(at=>at+1),1e3);return()=>window.clearInterval(Y)},[E]),(0,Oe.useEffect)(()=>{if(!p)return;let Y=window.setTimeout(()=>v(""),1600);return()=>window.clearTimeout(Y)},[p]);let T=s==="weekend"===a,g=(0,Oe.useMemo)(()=>iE(o[s]),[o,s]),_=t.getHours()*60+t.getMinutes(),L=Gh(t.getDay()),R=L?L.short+" "+L.title:null,I=T?e.days[e.todayKey]:void 0,z=(0,Oe.useMemo)(()=>{if(!T||!g.length)return null;let Y=null;for(let at of g)if(xs(at)<=_)Y=at.id;else break;return Y},[g,_,T]),W=T&&g.length>0&&_>=xs(g[g.length-1]),O=T&&g.length>0&&_<xs(g[0]),q=Y=>{l(at=>{let St=at[s].slice(),ht=St.findIndex(Dt=>Dt.id===Y.id);return ht>=0?St[ht]=Y:St.push(Y),{...at,[s]:iE(St)}}),h(null),v(o[s].some(at=>at.id===Y.id)?"Saved":"Added")},j=Y=>{l(at=>({...at,[s]:at[s].filter(St=>St.id!==Y)})),h(null),v("Removed")},V=()=>{if(!f){u(!0);return}l(Y=>({...Y,[s]:(s==="weekday"?Ox:Ix).map(Hu)})),u(!1),v("Reset to default")},it=Y=>Y.habit==="gym"?T&&L?{title:"Gym \xB7 "+L.title,note:L.short+" \xB7 "+L.focus}:T?{title:Y.label,note:Y.note}:{title:"Gym",note:"Mon Push \xB7 Tue Legs A \xB7 Wed Pull \xB7 Thu Legs B \xB7 Fri Upper"}:{title:Y.label,note:Y.note},X=Y=>Y.time?Ux(Y.time,Y.approx):Y.period?oE.find(at=>at.id===Y.period).label:"",tt=(0,Oe.useMemo)(()=>["desk","kitchen","gym","living","bed"].map(at=>{let St=g.filter(It=>Vp(It)===at);if(!St.length)return null;let ht=St.find(It=>It.id===z),Dt=St.filter(It=>xs(It)<=_),Pt=ht||(T&&Dt.length?Dt[Dt.length-1]:St.find(It=>It.time)||St[0]),Lt=it(Pt),qt=St.some(It=>Fu(I,It.habit))||(ht?Fu(I,ht.habit):Fu(I,Pt.habit)),zt=Lt.title.replace(/^Breakfast:\s*/i,"").replace(/^Lunch:\s*/i,"").replace(/^Dinner:\s*/i,"").replace(/^Gym · /i,""),mt=Pt.habit==="gym"&&Lt.title.startsWith("Gym")?Lt.title:Pt.habit==="breakfast"?"Breakfast":Pt.habit==="lunch"?"Lunch":Pt.habit==="dinner"?"Dinner":/clock in$/i.test(Pt.label)?"Clock in":/clock-in prompt/i.test(Pt.label)?"Clock-in":/clock out/i.test(Pt.label)?"Clock out":/cart unlock/i.test(Pt.label)?"Cart unlock":/lock the cart box before bed/i.test(Pt.label)?"Lock box":/sober morning/i.test(Pt.label)?"Sober morning":/unlock time/i.test(Pt.label)?"Set unlock":/stay active/i.test(Pt.label)?"Stay active":Pt.label.length>22?Lt.title.split(":")[0]:Pt.label;return{zone:at,title:mt,time:Pt.time?Ux(Pt.time,Pt.approx):"",sub:T?TO(Pt,new Date):void 0,current:!!ht,done:!!qt&&!ht,dim:T&&!ht&&xs(Pt)>_}}).filter(Boolean),[g,z,I,T,_,n,L,s]),rt=z?Vp(g.find(Y=>Y.id===z)||g[0]):null,vt=Y=>{let at=g.filter(St=>Vp(St)===Y);at.length===1?h({block:at[0]}):at.length>1?x({zone:Y,list:at}):v("Nothing scheduled in this room")},Ot=(Y,at,St)=>{let ht=it(Y);return[X(Y),ht.title,ht.note,at?"done":"",St?"current":""].filter(Boolean).join(", ")},K=Y=>(0,ut.jsxs)("li",{className:"cal-now cal-now-"+Y,"aria-label":"Now, "+aE(t),children:[(0,ut.jsx)("div",{className:"cal-time cal-now-t",children:aE(t)}),(0,ut.jsx)("div",{className:"cal-track",children:(0,ut.jsx)("span",{className:"cal-now-dot"})}),(0,ut.jsx)("div",{className:"cal-now-line",children:(0,ut.jsx)("span",{children:"Now"})})]},"now-"+Y);return(0,ut.jsxs)("div",{className:"cal-screen",role:"dialog","aria-label":"Calendar",children:[(0,ut.jsxs)("div",{className:"cal-top",children:[(0,ut.jsx)("button",{className:"cal-back",onClick:e.onClose,children:"Close"}),(0,ut.jsxs)("div",{className:"cal-top-mid",children:[(0,ut.jsx)("h2",{children:"Calendar"}),(0,ut.jsx)("p",{children:xO(t)})]}),(0,ut.jsxs)("div",{className:"cal-top-r",children:[e.yartStreak!==void 0&&e.onOpenYart?(0,ut.jsxs)("button",{className:"apt-yart",onClick:e.onOpenYart,"aria-label":"Lock the Yart, "+e.yartStreak+" day streak"+(e.yartBest?", best "+e.yartBest:""),children:["Lock the Yart ",(0,ut.jsx)("b",{children:e.yartStreak})]}):null,(0,ut.jsx)("button",{className:"cal-icon","aria-label":"Add block",onClick:()=>h({block:null}),children:(0,ut.jsx)(SO,{})})]})]}),(0,ut.jsxs)("div",{className:"cal-seg",role:"tablist","aria-label":"Template",children:[(0,ut.jsx)("button",{role:"tab","aria-selected":s==="weekday",className:s==="weekday"?"on":"",onClick:()=>{r("weekday"),u(!1)},children:"Weekday"}),(0,ut.jsx)("button",{role:"tab","aria-selected":s==="weekend",className:s==="weekend"?"on":"",onClick:()=>{r("weekend"),u(!1)},children:"Weekend"})]}),(0,ut.jsxs)("div",{className:"cal-viewseg",role:"tablist","aria-label":"Calendar view",children:[(0,ut.jsx)("button",{role:"tab","aria-selected":E,className:E?"on":"",onClick:()=>b("apt"),children:"Apartment"}),(0,ut.jsx)("button",{role:"tab","aria-selected":!E,className:E?"":"on",onClick:()=>b("list"),children:"List"})]}),E?(0,ut.jsx)(J2,{labels:tt,currentZone:rt,onZone:vt}):null,(0,ut.jsxs)("div",{className:"cal-scroll",hidden:E,children:[T?null:(0,ut.jsx)("p",{className:"cal-hint",children:s==="weekday"?"Weekday template":"Weekend template"}),g.length===0?(0,ut.jsx)("div",{className:"empty",children:"Nothing on this template yet. Add a block to start the day."}):(0,ut.jsxs)("ol",{className:"cal-tl",children:[O?K("top"):null,g.map((Y,at)=>{let St=g[at+1],ht=T&&z===Y.id&&!W&&(!St||xs(St)>_),Dt=z===Y.id,Pt=T&&xs(Y)<=_&&!Dt,Lt=Fu(I,Y.habit),qt=it(Y),zt=Y.habit==="gym"||Y.habit==="breakfast"||Y.habit==="lunch"||Y.habit==="dinner"||Y.habit==="food",mt=[(0,ut.jsxs)("li",{className:"cal-row"+(Dt?" cur":"")+(Pt?" past":"")+(Lt?" done":""),children:[(0,ut.jsx)("div",{className:"cal-time",children:X(Y)}),(0,ut.jsx)("div",{className:"cal-track",children:(0,ut.jsx)("span",{className:"cal-dot"})}),(0,ut.jsxs)("div",{className:"cal-card",role:"button",tabIndex:0,"aria-label":Ot(Y,Lt,Dt),onClick:()=>h({block:Y}),onKeyDown:It=>{(It.key==="Enter"||It.key===" ")&&(It.preventDefault(),h({block:Y}))},children:[(0,ut.jsxs)("span",{className:"cal-card-h",children:[(0,ut.jsx)("span",{className:"cal-title",children:qt.title}),Lt?(0,ut.jsx)("span",{className:"cal-check","aria-hidden":"true",children:(0,ut.jsx)(MO,{})}):null]}),qt.note?(0,ut.jsx)("span",{className:"cal-note",children:qt.note}):null,Dt?(0,ut.jsx)("span",{className:"cal-nowpill",children:"Now"}):null,zt?(0,ut.jsxs)("button",{className:"cal-jump","aria-label":Y.habit==="gym"?"Open gym logger":"Open Food",onClick:It=>{It.stopPropagation(),Y.habit==="gym"?e.onOpenGym():e.onOpenFood()},children:[Y.habit==="gym"?"Gym":"Food",(0,ut.jsx)(Wp,{})]}):null]})]},Y.id)];return ht&&mt.push(K("mid")),mt}),W?K("bottom"):null]}),(0,ut.jsx)("button",{className:"cal-reset"+(f?" sure":""),onClick:V,children:f?"Tap again to reset this template":"Reset "+(s==="weekday"?"weekday":"weekend")+" to default"})]}),m?(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsx)("div",{className:"backdrop nested",onClick:()=>x(null)}),(0,ut.jsxs)("div",{className:"sheet cal-sheet cal-pick",role:"dialog","aria-label":"Blocks in "+m.zone,children:[(0,ut.jsx)("div",{className:"handle"}),(0,ut.jsxs)("div",{className:"sheet-head",children:[(0,ut.jsx)("h2",{className:"sheet-title",children:m.zone==="desk"?"Office":m.zone==="kitchen"?"Kitchen":m.zone==="gym"?"Gym":m.zone==="bed"?"Bedroom":"Living room"}),(0,ut.jsx)("button",{className:"sheet-close",onClick:()=>x(null),children:"Close"})]}),(0,ut.jsx)("div",{className:"rows",style:{overflow:"visible"},children:m.list.map(Y=>{let at=it(Y),St=Fu(I,Y.habit);return(0,ut.jsxs)("button",{className:"row",onClick:()=>{x(null),h({block:Y})},children:[(0,ut.jsxs)("span",{className:"row-label",children:[at.title,(0,ut.jsx)("span",{className:"row-note",children:[X(Y),at.note,St?"Done":""].filter(Boolean).join(" \xB7 ")})]}),(0,ut.jsx)(Wp,{})]},Y.id)})})]})]}):null,c?(0,ut.jsx)(wO,{kind:s,initial:c.block,planLabel:R,onSave:q,onDelete:c.block?j:void 0,onOpenGym:e.onOpenGym,onOpenFood:e.onOpenFood,onClose:()=>h(null)}):null,p?(0,ut.jsx)("div",{className:"cal-toast",role:"status",children:p}):null]})}var Oe,ut,sE,rE,oE,Ox,Ix,$2,cE,uE=Fa(()=>{Oe=un(Ha());av();Q2();ut=un(Ei()),sE="habits-v2-calendar",rE="habits-v2-cal-view";oE=[{id:"morning",label:"Morning"},{id:"evening",label:"Evening"},{id:"night",label:"Night"}],Ox=[{id:"wd-clockin-prompt",time:"08:13",label:"Clock-in prompt"},{id:"wd-clockin",time:"08:20",label:"Clock in"},{id:"wd-breakfast",time:"08:30",label:"Breakfast: protein bar",note:"Log in Food",habit:"breakfast"},{id:"wd-lunch",time:"12:30",label:"Lunch: Costco chicken",note:"Log in Food",habit:"lunch"},{id:"wd-clockout",time:"16:15",approx:!0,label:"Clock out"},{id:"wd-gym",time:"17:00",label:"Gym",note:"Today's workout",habit:"gym"},{id:"wd-cart",time:"18:00",label:"Cart unlocks",note:"Locked until then, no exceptions"},{id:"wd-dinner",time:"18:30",label:"Dinner",note:"Log in Food \xB7 protein shake if short on protein",habit:"dinner"},{id:"wd-evening",time:null,period:"evening",anchor:"19:30",label:"Hit 8\u201310k steps",note:"No night snacks",habit:"steps"},{id:"wd-lockbox",time:null,anchor:"22:00",label:"Lock the cart box before bed"}],Ix=[{id:"we-morning",time:null,period:"morning",anchor:"08:00",label:"Sober morning",note:"Eat, get outside / golf"},{id:"we-cart",time:"12:00",label:"Earliest cart unlock",note:"Decided the night before \xB7 6 PM if no plans"},{id:"we-active",time:null,anchor:"15:00",label:"Stay active",note:"Log food",habit:"food"},{id:"we-night",time:null,period:"night",anchor:"21:00",label:"Set tomorrow\u2019s unlock time",note:"Lock the box"}],$2={weekday:Ox,weekend:Ix};cE=`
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
`+j2});function dE(){return{v:1,marks:{},unlocked:{},uses:{}}}function Xp(e){return e.getFullYear()+"-"+hE(e.getMonth()+1)+"-"+hE(e.getDate())}function Gu(e){let t=e.split("-").map(n=>parseInt(n,10));return new Date(t[0],t[1]-1,t[2])}function Vu(e,t){let n=Gu(e);return n.setDate(n.getDate()+t),Xp(n)}function CO(e,t){let n=[],i=Gu(e),a=Gu(t);if(i.getTime()>a.getTime())return n;for(;i.getTime()<=a.getTime();)n.push(Xp(i)),i.setDate(i.getDate()+1);return n}function RO(e){let t=Gu(e),n=t.getDay();return t.setDate(t.getDate()-(n===0?6:n-1)),Xp(t)}function kx(e){return Gu(e).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function Hl(e,t){let n=t;if(!e[n])n=Vu(t,-1);else if(e[n]==="not")return 0;let i=0;for(;e[n]==="locked";)i+=1,n=Vu(n,-1);return i}function Gl(e){let t=Object.keys(e).filter(s=>e[s]==="locked").sort();if(!t.length)return 0;let n=0,i=0,a=null;return t.forEach(s=>{a&&s===Vu(a,1)?i+=1:i=1,i>n&&(n=i),a=s}),n}function mE(e,t){let n=Hl(e.marks,t),i=Gl(e.marks),a=Math.max(n,i),s=!1,r={...e.unlocked};return pE.forEach(o=>{!r[o.id]&&a>=o.unlockStreak&&(r[o.id]=t,s=!0)}),s?{...e,unlocked:r}:e}function gE(e,t,n){let i=RO(n),a=Vu(i,6);return(e.uses[t]||[]).filter(s=>s>=i&&s<=a).sort()}function vE(e,t,n){return Math.max(0,t.usesPerWeek-gE(e,t.id,n).length)}function NO(e){return e==="locked"||e==="not"?e:null}function xE(){try{let e=localStorage.getItem(fE);if(!e)return dE();let t=JSON.parse(e),n={},i=t&&t.marks&&typeof t.marks=="object"?t.marks:{};Object.keys(i).forEach(l=>{let c=NO(i[l]);c&&/^\d{4}-\d{2}-\d{2}$/.test(l)&&(n[l]=c)});let a={},s=t&&t.unlocked&&typeof t.unlocked=="object"?t.unlocked:{};Object.keys(s).forEach(l=>{typeof s[l]=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s[l])&&(a[l]=s[l])});let r={},o=t&&t.uses&&typeof t.uses=="object"?t.uses:{};return Object.keys(o).forEach(l=>{Array.isArray(o[l])&&(r[l]=o[l].filter(c=>typeof c=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(c)))}),mE({v:1,marks:n,unlocked:a,uses:r},Xp(new Date))}catch{return dE()}}function yE(e){try{localStorage.setItem(fE,JSON.stringify({v:1,marks:e.marks,unlocked:e.unlocked,uses:e.uses}))}catch{}}function bE(e,t,n,i){let a={...e.marks};return n?a[t]=n:delete a[t],mE({...e,marks:a},i)}function DO(e,t,n){if(!e.unlocked[t.id]||vE(e,t,n)<=0)return null;let i=(e.uses[t.id]||[]).concat([n]);return{...e,uses:{...e.uses,[t.id]:i}}}function Bx({children:e,size:t=22}){return(0,Nt.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e})}function LO({size:e=18}){return(0,Nt.jsxs)(Bx,{size:e,children:[(0,Nt.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),(0,Nt.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]})}function UO({size:e=18}){return(0,Nt.jsxs)(Bx,{size:e,children:[(0,Nt.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),(0,Nt.jsx)("path",{d:"M8 11V8a4 4 0 0 1 7.5-1.9"})]})}function OO(){return(0,Nt.jsx)(Bx,{size:16,children:(0,Nt.jsx)("path",{d:"M9 6l6 6-6 6"})})}function zx(e=10){try{"vibrate"in navigator&&navigator.vibrate(e)}catch{}}function _E(e){let t=e.state.marks[e.date]||null,n=Hl(e.state.marks,e.todayKey),i=Gl(e.state.marks),a=r=>{e.setState(o=>bE(o,e.date,r,e.todayKey)),zx(r==="locked"?14:8)},s=n===1?"1 day":n+" days";return(0,Nt.jsxs)("div",{className:"yt-bar"+(t==="locked"?" on":"")+(t==="not"?" off":""),children:[(0,Nt.jsxs)("button",{className:"yt-left",onClick:e.onOpen,"aria-label":"Lock the Yart, "+s+" streak, best "+i+". Open achievements.",children:[(0,Nt.jsx)("span",{className:"yt-ico",children:t==="not"?(0,Nt.jsx)(UO,{}):(0,Nt.jsx)(LO,{})}),(0,Nt.jsxs)("span",{className:"yt-copy",children:[(0,Nt.jsx)("b",{children:"Lock the Yart"}),(0,Nt.jsxs)("em",{children:[e.past?"This day":"Today"," \xB7 ",n>0?s+" streak":"No streak yet",i>0?" \xB7 best "+i:""]})]}),(0,Nt.jsx)(OO,{})]}),(0,Nt.jsxs)("div",{className:"yt-toggles",role:"group","aria-label":"Lock the Yart for this day",children:[(0,Nt.jsx)("button",{className:t==="locked"?"on":"","aria-pressed":t==="locked",onClick:()=>a(t==="locked"?null:"locked"),children:"Locked"}),(0,Nt.jsx)("button",{className:t==="not"?"off":"","aria-pressed":t==="not",onClick:()=>a(t==="not"?null:"not"),children:"Not locked"})]})]})}function IO(e){let{def:t,state:n,todayKey:i}=e,a=!!n.unlocked[t.id],s=Hl(n.marks,i),r=Gl(n.marks),o=Math.min(t.unlockStreak,a?t.unlockStreak:Math.max(s,0)),l=vE(n,t,i),c=gE(n,t.id,i),[h,f]=(0,gr.useState)(!1);return(0,gr.useEffect)(()=>f(!1),[l]),(0,Nt.jsxs)("article",{className:"yt-ach"+(a?" open":""),"aria-label":t.title,children:[(0,Nt.jsxs)("header",{className:"yt-ach-h",children:[(0,Nt.jsxs)("div",{children:[(0,Nt.jsx)("h3",{children:t.title}),(0,Nt.jsx)("p",{children:t.blurb})]}),a?(0,Nt.jsx)("span",{className:"yt-badge ok",children:"Unlocked"}):(0,Nt.jsx)("span",{className:"yt-badge",children:"Locked"})]}),a?(0,Nt.jsxs)("div",{className:"yt-use",children:[(0,Nt.jsxs)("div",{className:"yt-prog-top",children:[(0,Nt.jsx)("span",{children:"Uses left this week"}),(0,Nt.jsxs)("b",{children:[l,"/",t.usesPerWeek]})]}),(0,Nt.jsx)("p",{className:"yt-prog-note",children:"Resets every Monday. This is the only sanctioned morning exception."}),c.length?(0,Nt.jsxs)("p",{className:"yt-prog-note",children:["Last used ",kx(c[c.length-1]),"."]}):null,(0,Nt.jsx)("button",{className:"yt-go"+(h?" sure":""),disabled:l<=0&&!h,onClick:()=>{if(!(l<=0)){if(!h){f(!0);return}e.onUse(),f(!1)}},children:l<=0?"Used this week":h?"Tap again to use it":"Use it"})]}):(0,Nt.jsxs)("div",{className:"yt-prog",children:[(0,Nt.jsxs)("div",{className:"yt-prog-top",children:[(0,Nt.jsx)("span",{children:"Lock streak to unlock"}),(0,Nt.jsxs)("b",{children:[o,"/",t.unlockStreak," days"]})]}),(0,Nt.jsx)("div",{className:"yt-prog-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":t.unlockStreak,"aria-valuenow":o,"aria-label":"Progress, "+o+" of "+t.unlockStreak+" days",children:(0,Nt.jsx)("span",{style:{width:o/t.unlockStreak*100+"%"}})}),r>0&&r!==s?(0,Nt.jsxs)("p",{className:"yt-prog-note",children:["Best streak so far: ",r," days"]}):null]})]})}function SE(e){let[t,n]=(0,gr.useState)("");(0,gr.useEffect)(()=>{if(!t)return;let l=window.setTimeout(()=>n(""),1600);return()=>window.clearTimeout(l)},[t]);let i=Hl(e.state.marks,e.todayKey),a=Gl(e.state.marks),s=(0,gr.useMemo)(()=>{let l=new Set(Object.keys(e.state.marks));return CO(Vu(e.todayKey,-20),e.todayKey).forEach(c=>l.add(c)),Array.from(l).filter(c=>c<=e.todayKey).sort().reverse()},[e.state.marks,e.todayKey]),r=(l,c)=>{e.setState(h=>bE(h,l,c,e.todayKey)),zx()},o=l=>{e.setState(c=>DO(c,l,e.todayKey)||c),n("Logged for this week"),zx(16)};return(0,Nt.jsxs)("div",{className:"yt-screen",role:"dialog","aria-label":"Achievements",children:[(0,Nt.jsxs)("div",{className:"yt-top",children:[(0,Nt.jsx)("button",{className:"yt-back",onClick:e.onClose,children:"Close"}),(0,Nt.jsxs)("div",{className:"yt-top-mid",children:[(0,Nt.jsx)("h2",{children:"Achievements"}),(0,Nt.jsx)("p",{children:"Lock the Yart"})]}),(0,Nt.jsx)("div",{className:"yt-top-r"})]}),(0,Nt.jsxs)("div",{className:"yt-scroll",children:[(0,Nt.jsxs)("div",{className:"yt-hero",children:[(0,Nt.jsxs)("div",{className:"yt-hero-nums",children:[(0,Nt.jsxs)("div",{children:[(0,Nt.jsx)("b",{children:i}),(0,Nt.jsx)("span",{children:"Current streak"})]}),(0,Nt.jsxs)("div",{children:[(0,Nt.jsx)("b",{children:a}),(0,Nt.jsx)("span",{children:"Best streak"})]})]}),(0,Nt.jsx)("p",{className:"yt-hero-sub",children:"Tap Locked at the top of each day when the box stays locked until unlock time."})]}),(0,Nt.jsx)("p",{className:"yt-sec",children:"Rewards"}),pE.map(l=>(0,Nt.jsx)(IO,{def:l,state:e.state,todayKey:e.todayKey,onUse:()=>o(l)},l.id)),(0,Nt.jsx)("p",{className:"yt-sec",children:"History"}),(0,Nt.jsx)("p",{className:"yt-sec-note",children:"Fix a past day here if you forgot to mark it."}),(0,Nt.jsx)("div",{className:"yt-hist",children:s.map(l=>{let c=e.state.marks[l]||null,h=l===e.todayKey;return(0,Nt.jsxs)("div",{className:"yt-hrow"+(c==="locked"?" on":"")+(c==="not"?" off":""),children:[(0,Nt.jsxs)("button",{className:"yt-hday",onClick:()=>e.onJumpDay&&e.onJumpDay(l),disabled:!e.onJumpDay,children:[(0,Nt.jsx)("b",{children:h?"Today":kx(l)}),(0,Nt.jsx)("em",{children:c==="locked"?"Locked":c==="not"?"Not locked":"Unmarked"})]}),(0,Nt.jsxs)("div",{className:"yt-toggles slim",role:"group","aria-label":"Lock the Yart for "+(h?"today":kx(l)),children:[(0,Nt.jsx)("button",{className:c==="locked"?"on":"","aria-pressed":c==="locked",onClick:()=>r(l,c==="locked"?null:"locked"),children:"Locked"}),(0,Nt.jsx)("button",{className:c==="not"?"off":"","aria-pressed":c==="not",onClick:()=>r(l,c==="not"?null:"not"),children:"Not"})]})]},l)})})]}),t?(0,Nt.jsx)("div",{className:"yt-toast",role:"status",children:t}):null]})}var gr,Nt,fE,AO,pE,hE,ME,wE=Fa(()=>{gr=un(Ha()),Nt=un(Ei()),fE="habits-v2-yartlock",AO=7,pE=[{id:"ryan-morning",title:"Morning rip at Ryan's",blurb:"The only sanctioned morning exception. Earn it with a lock streak, then use it at most once a week.",unlockStreak:AO,usesPerWeek:1}];hE=e=>e<10?"0"+e:String(e);ME=`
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
.yt-ach.open { border-color: rgba(61,207,122,.28); }
.yt-ach-h { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.yt-ach-h h3 { margin: 0; font-size: 17px; font-weight: 750; letter-spacing: -.02em; }
.yt-ach-h p { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--text-2); line-height: 1.4; }
.yt-badge {
  flex-shrink: 0; padding: 4px 8px; border-radius: 99px;
  background: rgba(255,255,255,.06); color: var(--text-3);
  font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase;
}
.yt-badge.ok { background: rgba(61,207,122,.16); color: #3DCF7A; }
.yt-prog, .yt-use { margin-top: 14px; }
.yt-prog-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 8px; }
.yt-prog-top span { font-size: 12px; font-weight: 600; color: var(--text-3); }
.yt-prog-top b { font-size: 14px; font-weight: 750; font-variant-numeric: tabular-nums; }
.yt-prog-bar { height: 8px; border-radius: 99px; background: var(--card-2); overflow: hidden; }
.yt-prog-bar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #C4A056, #E8C87A); }
.yt-prog-note { margin: 8px 0 0; font-size: 12px; font-weight: 500; color: var(--text-3); line-height: 1.4; }
.yt-go {
  width: 100%; height: 48px; margin-top: 12px; border-radius: 16px;
  background: #3DCF7A; color: #0B0C0E; font-size: 16px; font-weight: 800;
  box-shadow: 0 0 18px rgba(61,207,122,.25);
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
`});var EE,TE=Fa(()=>{EE=`
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("./fonts/oswald-400.woff2") format("woff2");
}
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("./fonts/oswald-600.woff2") format("woff2");
}
@font-face {
  font-family: "Oswald";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("./fonts/oswald-700.woff2") format("woff2");
}
@font-face {
  font-family: "Bangers";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("./fonts/bangers-400.woff2") format("woff2");
}

:root {
  --bg: #110609;
  --bg-elev: #1A0A0E;
  --card: #1E0C10;
  --card-2: #2A1216;
  --line: rgba(255, 72, 72, .13);
  --line-strong: rgba(255, 92, 92, .26);
  --text: #F8F1F1;
  --text-2: #C9B4B4;
  --text-3: #8E7373;
  --red: #FF3B3B;
  --crimson: #C41E3A;
  --accent: #E10600;
  --gold: #E8C87A;
  --green: #3DCF7A;
  --shadow: 0 18px 44px rgba(40, 0, 8, .5);
  --font-display: "Oswald", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-impact: "Bangers", "Oswald", sans-serif;
}

html, body, #root { background: var(--bg); color: var(--text); }
body {
  background-image:
    radial-gradient(120% 80% at 50% -10%, rgba(193, 30, 58, .28), transparent 55%),
    radial-gradient(90% 60% at 110% 110%, rgba(225, 6, 0, .12), transparent 50%);
}


/* Display type */
.kicker, .focus, .earn-k, .extras-head, .yt-sec, .yt-hero-nums span, .yt-badge, .cal-hint, .sheet-title, .hero-name, .tile-name, .title {
  font-family: var(--font-display);
  letter-spacing: .04em;
}
.title { font-weight: 700; letter-spacing: .02em; text-transform: uppercase; }
.hero-name, .tile-name, .sheet-title { font-weight: 700; letter-spacing: .03em; text-transform: uppercase; }
.kicker { color: #E8A0A0; letter-spacing: .16em; }

/* Chrome */
.icon-btn { border-color: var(--line-strong); background: var(--card); }
.earn-chip {
  background: radial-gradient(120% 140% at 50% 0%, rgba(61,207,122,.20), var(--card) 64%);
  border-color: rgba(61,207,122,.4);
}
.extras-fab {
  background: linear-gradient(160deg, #5A1218 0%, #1A080A 72%);
  color: #FFD0D0;
  border-color: rgba(225, 6, 0, .55);
  box-shadow: 0 0 18px rgba(225, 6, 0, .28), 0 10px 24px rgba(0,0,0,.35);
}
.extras-fab.open, .extras-fab:active {
  border-color: rgba(255, 90, 90, .8);
  box-shadow: 0 0 24px rgba(225, 6, 0, .42), 0 10px 24px rgba(0,0,0,.35);
}
.extras-menu {
  background: #1A0C10;
  border-color: rgba(225, 6, 0, .32);
}
.extras-head { color: #FF6B6B; }
.fab { background: #F8F1F1; color: #1A0A0E; }
.badge { background: var(--accent); }

/* Cards / sheets */
.hero, .tile, .row, .sheet, .yt-bar, .yt-ach, .yt-hrow, .fd-hero, .cal-card, .stat, .led {
  border-color: var(--line);
}
.sheet {
  background: #1A0C10;
  box-shadow: 0 -16px 50px rgba(40, 0, 8, .55);
}
.sheet-title { color: var(--text); }
.primary-btn, .spend-btn, .cal-go, .fd-go, .yt-go, .add-btn {
  letter-spacing: .04em;
}

/* Press micro-interaction */
.pressable { position: relative; overflow: hidden; }
.pressable:active { transform: scale(.97); }

/* Lock the Yart */
.yt-bar.on {
  border-color: rgba(225, 6, 0, .45);
  background: linear-gradient(180deg, rgba(225, 6, 0, .16), var(--card) 74%);
}
.yt-ico { background: rgba(225, 6, 0, .16); color: #FF6B6B; }
.yt-toggles button.on {
  background: rgba(225, 6, 0, .18);
  border-color: rgba(225, 6, 0, .55);
  color: #FF8A8A;
}
.yt-hero {
  background: radial-gradient(120% 90% at 50% 0%, rgba(225, 6, 0, .22), var(--card) 64%);
  border-color: rgba(225, 6, 0, .28);
}
.yt-hero-nums b {
  font-family: var(--font-impact);
  font-size: 42px;
  letter-spacing: .06em;
  color: #FF5A5A;
  text-shadow: 0 0 20px rgba(225, 6, 0, .45), 0 2px 0 #5A0A10;
}
.yt-ach {
  background:
    linear-gradient(180deg, rgba(232, 200, 122, .08), transparent 28%),
    var(--card);
  border: 2px solid rgba(232, 200, 122, .38);
  box-shadow: inset 0 0 0 4px rgba(30, 12, 16, .9), 0 10px 24px rgba(0,0,0,.28);
  position: relative;
}
.yt-ach::before {
  content: "REWARD";
  position: absolute; bottom: 14px; right: 14px;
  font-family: var(--font-impact);
  font-size: 15px; letter-spacing: .12em;
  color: rgba(225, 6, 0, .55);
  transform: rotate(-8deg);
  pointer-events: none;
}
.yt-ach.open::before { content: none; }
.yt-ach.open { border-color: rgba(61, 207, 122, .4); }
.yt-ach-h h3 { font-family: var(--font-display); text-transform: uppercase; letter-spacing: .05em; }
.yt-prog-bar span { background: linear-gradient(90deg, #8A1018, #E10600 55%, #E8C87A); }

/* Calendar / food / gym accents stay readable on the new surfaces */
.cal-row.cur .cal-card, .cal-now-t, .cal-now-line span, .cal-row.cur .cal-time { color: var(--gold); }
.cal-seg button.on { background: #2A1216; }
.apt-yart {
  background: rgba(225, 6, 0, .14);
  border-color: rgba(225, 6, 0, .4);
  color: #FF8A8A;
}
.apt-yart b { color: #E8C87A; font-family: var(--font-impact); letter-spacing: .06em; font-size: 14px; }
.apt-label.cur { background: rgba(40, 10, 14, .94); border-color: rgba(225, 6, 0, .5); }

/* Day-complete comic energy */
.cele-overlay {
  background:
    radial-gradient(circle at 50% 40%, rgba(225, 6, 0, .2), transparent 42%),
    repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,255,255,.05) 0 4deg, transparent 4deg 12deg),
    rgba(0,0,0,.72);
}
.cele-title, .cele-streak {
  font-family: var(--font-impact);
  letter-spacing: .06em;
}

/* Toasts stay high-contrast */
.toast { background: #F8F1F1; color: #1A0A0E; }

@media (prefers-reduced-motion: reduce) {
  .pressable:active { transform: none; }
  .yt-hero-nums b { text-shadow: none; }
}
`});var uI=Yi(()=>{var Rt=un(Ha()),zE=un(fM());kM();ew();uE();wE();TE();var C=un(Ei()),Fx="habits-v2-days",AE="habits-v2-hero",CE="habits-v2-tasks",RE="habits-v2-spends",NE="habits-v2-goal",Kp="habits-v2-links",Gx="habits-v2-confirmed",no="2026-11-30",Wu=10,PO="#3DCF7A",Zu=["gym","cook","hygiene","steps","pray"],ys={gym:{accent:"#3DCF7A",soft:"rgba(61,207,122,.18)",deep:"#1B8A4A"},cook:{accent:"#E8A03D",soft:"rgba(232,160,61,.18)",deep:"#A66B14"},hygiene:{accent:"#3DB8C8",soft:"rgba(61,184,200,.18)",deep:"#1A7A88"},steps:{accent:"#8B84F0",soft:"rgba(139,132,240,.18)",deep:"#534BC0"},pray:{accent:"#D4B15A",soft:"rgba(212,177,90,.20)",deep:"#8A6E22"}},Yp={gym:"Gym",cook:"Food",hygiene:"Hygiene",steps:"Steps",pray:"Pray"},kO=[{key:"breakfast",label:"Breakfast"},{key:"lunch",label:"Lunch"},{key:"dinner",label:"Dinner"}];function Xu(){return{gym:!1,steps:!1,pray:!1,cook:{breakfast:!1,lunch:!1,dinner:!1},hygiene:{shower:!1,brushAm:!1,brushPm:!1}}}var DE=e=>String(e).padStart(2,"0");function Wx(e){return e.getFullYear()+"-"+DE(e.getMonth()+1)+"-"+DE(e.getDate())}function zO(e){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime()-e.getTime()}function BO(e){return e.toLowerCase().trim().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"").slice(0,60)}function Jp(){return"t"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}function BE(e){return kO.filter(t=>e.cook[t.key]).length}function FE(e){return(e.hygiene.shower?1:0)+(e.hygiene.brushAm?1:0)+(e.hygiene.brushPm?1:0)}function bs(e,t){return e==="gym"?t.gym:e==="steps"?t.steps:e==="pray"?t.pray:e==="cook"?BE(t)===3:FE(t)===3}function FO(e,t){return e==="cook"?{done:BE(t),total:3}:e==="hygiene"?{done:FE(t),total:3}:null}function Hx(e){return Zu.filter(t=>bs(t,e)).length}function _s(e){return e?Zu.every(t=>bs(t,e)):!1}function LE(e){return{...e,cook:{...e.cook},hygiene:{...e.hygiene}}}function qu(e,t){return!!t&&_s(e)}function HO(e,t,n){let i=0,a=Wl(n);for(;;){let s=Wx(a);if(s<no)break;if(qu(e[s],t[s]))i+=1,a.setDate(a.getDate()-1);else break}return i}function Wl(e){let t=e.split("-").map(n=>parseInt(n,10));return new Date(t[0],t[1]-1,t[2])}function UE(e,t){let n=[],i=Wl(e),a=Wl(t);if(i.getTime()>a.getTime())return n;for(;i.getTime()<=a.getTime();)n.push(Wx(i)),i.setDate(i.getDate()+1);return n}function qp(e){return Wl(e).toLocaleDateString("en-US",{month:"long",day:"numeric"})}function la(e){let t=e<0?"-":"",n=Math.abs(e),i=Number.isInteger(n)?String(n):n.toFixed(2);return t+"$"+i}function ka(e){let t=parseFloat(e.replace(/[^0-9.]/g,""));return!isFinite(t)||t<=0?null:Math.round(t*100)/100}function Vl(e,t){try{let n=localStorage.getItem(e);if(n)return JSON.parse(n)}catch{}return t}function za(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function GO(e){try{let t=localStorage.getItem(Gx);if(t===null){let a={};return Object.keys(e).forEach(s=>{_s(e[s])&&(a[s]=!0)}),za(Gx,a),a}let n=JSON.parse(t),i={};if(Array.isArray(n))return n.forEach(a=>{typeof a=="string"&&a&&(i[a]=!0)}),i;if(n&&typeof n=="object")return Object.keys(n).forEach(a=>{n[a]&&(i[a]=!0)}),i}catch{}return{}}var jp="https://krillion.io/",Zp=[{id:"link:krilion",label:"Krillion",url:jp}];function VO(e){try{let t=new URL(e).host.replace(/^www\./,"");return/^krilion\.io$/i.test(t)}catch{return!1}}function WO(e){let t=!1;return{list:e.map(i=>{let a=i.label,s=i.url;return i.id==="link:krilion"?(a!=="Krillion"&&(a="Krillion",t=!0),s!==jp&&(s=jp,t=!0)):(VO(s)&&(s=jp,t=!0),/^krilion$/i.test(a.trim())&&(a="Krillion",t=!0)),a!==i.label||s!==i.url?{...i,label:a,url:s}:i}),changed:t}}function Ku(e){let t=e.trim();if(!t)return null;/^https?:\/\//i.test(t)||(t="https://"+t);try{let n=new URL(t);return n.protocol!=="http:"&&n.protocol!=="https:"?null:n.href}catch{return null}}function HE(e){try{return new URL(e).host.replace(/^www\./,"")}catch{return e}}function XO(){try{let e=localStorage.getItem(Kp);if(e===null)return za(Kp,Zp),Zp.slice();let t=JSON.parse(e);if(!Array.isArray(t))return Zp.slice();let n=t.filter(s=>s&&typeof s.label=="string"&&typeof s.url=="string"&&Ku(s.url)).map(s=>({id:String(s.id||"link:"+Jp()),label:String(s.label).trim()||HE(s.url),url:Ku(s.url)})),{list:i,changed:a}=WO(n);return a&&za(Kp,i),i}catch{return Zp.slice()}}function an(e=10){try{"vibrate"in navigator&&navigator.vibrate(e)}catch{}}var YO=`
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
  transition: transform 280ms var(--spring), box-shadow 220ms var(--ease), background 280ms var(--ease), border-color 280ms var(--ease);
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
`;function xr(e){let t=e.size||22;return(0,C.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.children})}function qO({size:e=22,color:t="currentColor"}){return(0,C.jsx)(xr,{size:e,children:(0,C.jsx)("path",{d:"M3.5 10.5v3M6.5 8.5v7M17.5 8.5v7M20.5 10.5v3M6.5 12h11",stroke:t,strokeWidth:"2.1",strokeLinecap:"round"})})}function ZO({size:e=22,color:t="currentColor"}){return(0,C.jsxs)(xr,{size:e,children:[(0,C.jsx)("path",{d:"M5 14c0-3.2 2.8-6 7-6s7 2.8 7 6v1H5v-1z",stroke:t,strokeWidth:"2",strokeLinejoin:"round"}),(0,C.jsx)("path",{d:"M4 16.5h16M8 8.5V6.5M12 7.5V5M16 8.5V6.5",stroke:t,strokeWidth:"2",strokeLinecap:"round"})]})}function KO({size:e=22,color:t="currentColor"}){return(0,C.jsx)(xr,{size:e,children:(0,C.jsx)("path",{d:"M12 3.5s5 5.2 5 9a5 5 0 1 1-10 0c0-3.8 5-9 5-9z",stroke:t,strokeWidth:"2",strokeLinejoin:"round"})})}function JO({size:e=22,color:t="currentColor"}){return(0,C.jsxs)(xr,{size:e,children:[(0,C.jsx)("path",{d:"M8.4 6.2c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z",fill:t}),(0,C.jsx)("path",{d:"M8.15 12.5c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z",fill:t}),(0,C.jsx)("path",{d:"M15.7 10.1c1.15 0 2.05.95 2.05 2.15 0 1.85-1.2 3.55-2.3 3.55-1.15 0-2.05-.95-2.05-2.15 0-1.85 1.2-3.55 2.3-3.55z",fill:t}),(0,C.jsx)("path",{d:"M15.45 16.4c.85 0 1.45.55 1.45 1.2 0 1-.7 1.85-1.5 1.85-.85 0-1.45-.55-1.45-1.2 0-1 .7-1.85 1.5-1.85z",fill:t})]})}function jO({size:e=22,color:t="currentColor"}){return(0,C.jsxs)(xr,{size:e,children:[(0,C.jsx)("path",{d:"M12 3.5l.7 2.1H15l-1.8 1.3.7 2.1L12 7.7 10.1 9l.7-2.1L9 5.6h2.3L12 3.5z",fill:t}),(0,C.jsx)("path",{d:"M9.2 12.2c0-1.2.8-2.2 2-2.6.3 1.3 1.4 2.3 2.8 2.6 0 3.2-1.4 6.3-4.8 8-3.4-1.7-4.8-4.8-4.8-8 .9.1 1.8-.3 2.4-.9.6.8 1.5 1.3 2.4 1.5z",stroke:t,strokeWidth:"1.7",strokeLinejoin:"round"})]})}function QO({size:e=16,color:t="#fff"}){return(0,C.jsx)("svg",{className:"check-svg",width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,C.jsx)("path",{d:"M5.5 12.8l4.2 4.2L18.8 7.6",stroke:t,strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})})}function $O({size:e=20}){return(0,C.jsxs)(xr,{size:e,children:[(0,C.jsx)("path",{d:"M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z",stroke:"currentColor",strokeWidth:"1.8"}),(0,C.jsx)("path",{d:"M19.2 13.3a7.6 7.6 0 0 0 0-2.6l1.7-1.3-1.6-2.8-2 .6a7.7 7.7 0 0 0-2.2-1.3L14.6 3h-3.2l-.5 2-2.2 1.2-2-.6L5.1 8.4 6.8 9.7a7.6 7.6 0 0 0 0 2.6L5.1 13.6l1.6 2.8 2-.6 2.2 1.3.5 1.9h3.2l.5-2 2.2-1.2 2 .6 1.6-2.8-1.7-1.3z",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"})]})}function tI({size:e=22}){return(0,C.jsxs)(xr,{size:e,children:[(0,C.jsx)("path",{d:"M9 7h11M9 12h11M9 17h11",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),(0,C.jsx)("path",{d:"M4 7h.01M4 12h.01M4 17h.01",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round"})]})}function eI({size:e=22}){return(0,C.jsx)(xr,{size:e,children:(0,C.jsx)("path",{d:"M12 3.2l1.85 6.15L20 11.2l-6.15 1.85L12 19.2l-1.85-6.15L4 11.2l6.15-1.85L12 3.2z",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round"})})}function Yu(){return(0,C.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,C.jsx)("path",{d:"M9 6l6 6-6 6",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function OE({size:e=14}){return(0,C.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,C.jsx)("path",{d:"M12 5v14M5 12h14",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"})})}function IE({value:e}){let[t,n]=(0,Rt.useState)(e);return(0,Rt.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||t===e){n(e);return}let a=t,s=performance.now(),r=560,o=0,l=c=>{let h=Math.min(1,(c-s)/r),f=1-Math.pow(1-h,3),u=a+(e-a)*f,p=Number.isInteger(e)&&Number.isInteger(a)?Math.round(u):Math.round(u*100)/100;n(p),h<1?o=requestAnimationFrame(l):n(e)};return o=requestAnimationFrame(l),()=>cancelAnimationFrame(o)},[e]),(0,C.jsx)(C.Fragment,{children:la(t)})}var nI=[{dx:"18px",dy:"-28px",color:"#3DCF7A"},{dx:"-20px",dy:"-24px",color:"#D4B15A"},{dx:"28px",dy:"-8px",color:"#8B84F0"},{dx:"-30px",dy:"-4px",color:"#3DB8C8"},{dx:"10px",dy:"-36px",color:"#E8A03D"},{dx:"-8px",dy:"-34px",color:"#3DCF7A"},{dx:"26px",dy:"16px",color:"#D4B15A"},{dx:"-24px",dy:"18px",color:"#8B84F0"},{dx:"34px",dy:"4px",color:"#3DCF7A"},{dx:"-16px",dy:"8px",color:"#E8A03D"}];function iI(){return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("span",{className:"earn-plus",children:"+$10"}),nI.map((e,t)=>(0,C.jsx)("span",{className:"earn-dot",style:{background:e.color,"--dx":e.dx,"--dy":e.dy,animationDelay:t*18+"ms"}},t))]})}function Vx({size:e,value:t,total:n,stroke:i}){let a=(e-i)/2,s=2*Math.PI*a,r=n>0?Math.max(0,Math.min(1,t/n)):0,o=s*r;return(0,C.jsxs)("svg",{width:e,height:e,viewBox:"0 0 "+e+" "+e,"aria-hidden":"true",children:[(0,C.jsx)("circle",{cx:e/2,cy:e/2,r:a,fill:"none",stroke:"rgba(255,255,255,.08)",strokeWidth:i}),(0,C.jsx)("circle",{cx:e/2,cy:e/2,r:a,fill:"none",stroke:"#D4B15A",strokeWidth:i,strokeLinecap:"round",strokeDasharray:o+" "+(s-o),style:{transition:"stroke-dasharray 1.1s cubic-bezier(.22,.9,.28,1)"},transform:"rotate(-90 "+e/2+" "+e/2+")"})]})}function aI(){return(0,C.jsxs)("svg",{width:"58",height:"58",viewBox:"0 0 58 58",fill:"none","aria-hidden":"true",children:[(0,C.jsx)("path",{d:"M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z",fill:"#D4B15A"}),(0,C.jsx)("path",{d:"M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z",fill:"#8A6E22"}),(0,C.jsx)("path",{d:"M20.5 28c2.6 4.2 10.6 4.2 17 0",stroke:"#E8C87A",strokeWidth:"2",strokeLinecap:"round"}),(0,C.jsx)("text",{x:"29",y:"44",textAnchor:"middle",fill:"#5C4A14",fontSize:"16",fontWeight:"800",fontFamily:"ui-sans-serif, system-ui, sans-serif",children:"$"})]})}function sI({from:e,to:t,duration:n,onDone:i}){let a=(0,Rt.useRef)(null),s=(0,Rt.useRef)(i);return s.current=i,(0,Rt.useEffect)(()=>{let r=a.current;if(!r)return;let o=(e.x+t.x)/2+Math.max(24,(t.x-e.x)*.12),l=Math.min(e.y,t.y)-Math.max(130,Math.abs(e.y-t.y)*.42),c=performance.now(),h=0,f=u=>{let p=Math.min(1,(u-c)/n),v=p*p,S=(1-v)*(1-v)*e.x+2*(1-v)*v*o+v*v*t.x,y=(1-v)*(1-v)*e.y+2*(1-v)*v*l+v*v*t.y;r.style.transform="translate("+S+"px,"+y+"px) rotate("+v*400+"deg) scale("+(1.08-v*.28)+")",p<1?h=requestAnimationFrame(f):s.current()};return r.style.transform="translate("+e.x+"px,"+e.y+"px)",h=requestAnimationFrame(f),()=>cancelAnimationFrame(h)},[e.x,e.y,t.x,t.y,n]),(0,C.jsx)("div",{ref:a,className:"money-bag",children:(0,C.jsx)(aI,{})})}function rI(){let e=(0,Rt.useMemo)(()=>Array.from({length:40},(t,n)=>({left:(n*19+7)%100,delay:(n*.14%2.6).toFixed(2)+"s",dur:(2.5+n%6*.35).toFixed(2)+"s",color:[PO,"#D4B15A","#8B84F0","#3DB8C8","#E8A03D"][n%5],size:6+n%4*2,drift:(n%7-3)*18+"px",kind:n%3===0?"circle":n%3===1?"strip":"",h:n%3===1?12+n%3*3:6+n%4*2})),[]);return(0,C.jsx)("div",{className:"confetti","aria-hidden":"true",children:e.map((t,n)=>(0,C.jsx)("span",{className:"confetti-bit "+t.kind,style:{left:t.left+"%",width:t.size,height:t.h,background:t.color,animationDuration:t.dur,animationDelay:t.delay,"--drift":t.drift}},n))})}function oI({pose:e,showBag:t}){let n=e==="windup"?"rotate(-18 100 140)":e==="throw"?"rotate(16 100 140)":void 0;return(0,C.jsxs)("svg",{className:"mascot pose-"+e,viewBox:"0 0 200 220",width:"200",height:"210","aria-hidden":"true",children:[(0,C.jsx)("ellipse",{cx:"100",cy:"204",rx:"42",ry:"8",fill:"rgba(0,0,0,.28)"}),(0,C.jsxs)("g",{transform:n,children:[(0,C.jsxs)("g",{className:"leg-l",children:[(0,C.jsx)("rect",{x:"70",y:"168",width:"16",height:"28",rx:"8",fill:"#2AA862"}),(0,C.jsx)("rect",{x:"66",y:"188",width:"22",height:"10",rx:"5",fill:"#1B8A4A"})]}),(0,C.jsxs)("g",{className:"leg-r",children:[(0,C.jsx)("rect",{x:"114",y:"168",width:"16",height:"28",rx:"8",fill:"#2AA862"}),(0,C.jsx)("rect",{x:"112",y:"188",width:"22",height:"10",rx:"5",fill:"#1B8A4A"})]}),e==="windup"?(0,C.jsxs)("g",{children:[(0,C.jsx)("rect",{x:"36",y:"100",width:"18",height:"40",rx:"9",fill:"#3DCF7A",transform:"rotate(24 45 100)"}),(0,C.jsx)("circle",{cx:"40",cy:"142",r:"10",fill:"#2AA862"}),(0,C.jsxs)("g",{transform:"rotate(-125 152 100)",children:[(0,C.jsx)("rect",{x:"144",y:"68",width:"18",height:"52",rx:"9",fill:"#3DCF7A"}),(0,C.jsx)("circle",{cx:"153",cy:"68",r:"10",fill:"#2AA862"})]})]}):e==="throw"||e==="cheer"?(0,C.jsxs)("g",{children:[(0,C.jsx)("rect",{x:"36",y:"70",width:"18",height:"48",rx:"9",fill:"#3DCF7A",transform:"rotate(-28 45 70)"}),(0,C.jsx)("circle",{cx:"34",cy:"68",r:"10",fill:"#2AA862"}),(0,C.jsx)("rect",{x:"146",y:"58",width:"18",height:"56",rx:"9",fill:"#3DCF7A",transform:"rotate(42 155 58)"}),(0,C.jsx)("circle",{cx:"178",cy:"62",r:"10",fill:"#2AA862"})]}):(0,C.jsxs)("g",{children:[(0,C.jsxs)("g",{className:"arm-l",children:[(0,C.jsx)("rect",{x:"38",y:"96",width:"18",height:"44",rx:"9",fill:"#3DCF7A"}),(0,C.jsx)("circle",{cx:"47",cy:"142",r:"10",fill:"#2AA862"})]}),(0,C.jsxs)("g",{className:"arm-r",children:[(0,C.jsx)("rect",{x:"144",y:"96",width:"18",height:"44",rx:"9",fill:"#3DCF7A"}),(0,C.jsx)("circle",{cx:"153",cy:"142",r:"10",fill:"#2AA862"})]})]}),(0,C.jsx)("ellipse",{cx:"100",cy:"118",rx:"58",ry:"62",fill:"#3DCF7A"}),(0,C.jsx)("ellipse",{cx:"100",cy:"132",rx:"34",ry:"28",fill:"#6FE09A"}),(0,C.jsx)("path",{d:"M86 46c-2-16 10-28 14-18 4-10 16 2 14 18",fill:"#3DCF7A"}),(0,C.jsx)("circle",{cx:"100",cy:"34",r:"7",fill:"#D4B15A"}),(0,C.jsx)("circle",{cx:"82",cy:"104",r:"8.5",fill:"#0B0C0E"}),(0,C.jsx)("circle",{cx:"118",cy:"104",r:"8.5",fill:"#0B0C0E"}),(0,C.jsx)("circle",{cx:"84.5",cy:"101.5",r:"3",fill:"#fff"}),(0,C.jsx)("circle",{cx:"120.5",cy:"101.5",r:"3",fill:"#fff"}),(0,C.jsx)("path",{d:e==="windup"?"M88 128c5 6 19 6 24 0":"M86 126c6 10 22 10 28 0",stroke:"#0B0C0E",strokeWidth:"3.4",strokeLinecap:"round",fill:"none"}),(0,C.jsx)("ellipse",{cx:"70",cy:"118",rx:"8",ry:"5",fill:"#E8A03D",opacity:".5"}),(0,C.jsx)("ellipse",{cx:"130",cy:"118",rx:"8",ry:"5",fill:"#E8A03D",opacity:".5"}),t&&e==="windup"?(0,C.jsxs)("g",{transform:"translate(28 18) scale(.72)",children:[(0,C.jsx)("path",{d:"M23 16c0-5 4-9 6.5-9s6.5 4 6.5 9c3.5 1 8 5 10 11 2.2 6.2 1.8 16.5-1.5 22-2.8 4.6-8.4 7-15 7s-12.2-2.4-15-7c-3.3-5.5-3.7-15.8-1.5-22 2-6 6.5-10 10-11z",fill:"#D4B15A"}),(0,C.jsx)("path",{d:"M23 16c2.4 1.2 5.2 1.8 6.5 1.8S33.6 17.2 36 16c.6 2.2-.4 4.6-2.4 5.4-2 .8-5.2.8-7.2 0-2-.8-3-3.2-2.4-5.4z",fill:"#8A6E22"}),(0,C.jsx)("text",{x:"29",y:"44",textAnchor:"middle",fill:"#5C4A14",fontSize:"16",fontWeight:"800",children:"$"})]}):null]})]})}function lI({chipRef:e,streak:t,goal:n,fromAmt:i,toAmt:a,onHit:s,onDone:r}){let[o,l]=(0,Rt.useState)("in"),[c,h]=(0,Rt.useState)(null),[f,u]=(0,Rt.useState)(i),p=(0,Rt.useRef)(null),v=(0,Rt.useRef)(!1),S=(0,Rt.useRef)(!1),y=(0,Rt.useRef)([]),d=(L,R)=>{let I=window.setTimeout(R,L);y.current.push(I)},m=()=>{y.current.forEach(L=>window.clearTimeout(L)),y.current=[]},x=()=>{v.current||(v.current=!0,s())},b=()=>{S.current||(l("out"),d(320,()=>{S.current||(S.current=!0,r())}))},E=()=>{let L=p.current?p.current.getBoundingClientRect():null,R=e.current?e.current.getBoundingClientRect():null,I=L?{x:L.left+L.width/2,y:L.top+L.height/2}:{x:window.innerWidth/2+60,y:window.innerHeight*.52},z=R?{x:R.left+R.width/2,y:R.top+R.height/2}:{x:window.innerWidth-90,y:72};h({from:I,to:z}),l("throw")},T=()=>{h(null),l("impact"),x(),d(1800,b)},g=()=>{m(),h(null),u(a),x(),l("impact"),d(550,b)};(0,Rt.useEffect)(()=>{let L=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return d(500,()=>u(a)),L?(d(350,()=>{x(),l("impact")}),d(1400,b)):(d(450,()=>l("party")),d(5e3,()=>l("windup")),d(6400,E),d(13e3,()=>{x(),b()})),m},[]);let _=o==="out"||o==="impact"?"cheer":o==="in"?"in":o==="party"?"party":o==="windup"?"windup":"throw";return(0,C.jsxs)("div",{className:"cele-overlay"+(o==="out"?" out":""),role:"dialog","aria-label":"Day complete","data-cele-phase":o,onClick:g,children:[(0,C.jsx)(rI,{}),(0,C.jsx)("h2",{className:"cele-title",children:"Day complete"}),(0,C.jsx)("p",{className:"cele-sub",children:"You earned $10"}),t>0?(0,C.jsxs)("p",{className:"cele-streak",children:[t,"-day streak"]}):null,(0,C.jsxs)("div",{className:"cele-stage",children:[(0,C.jsx)(oI,{pose:_,showBag:o==="windup"}),(0,C.jsx)("span",{ref:p,className:"mascot-hand"})]}),n?(0,C.jsxs)("div",{className:"cele-goal",children:[(0,C.jsxs)("div",{className:"mini-ring",style:{margin:"0 auto",width:86,height:86},children:[(0,C.jsx)(Vx,{size:86,value:f,total:n.amount,stroke:7}),(0,C.jsxs)("div",{className:"mini-center",children:[Math.round(Math.max(0,Math.min(100,f/n.amount*100))),"%"]})]}),(0,C.jsx)("p",{className:"cele-goal-name",children:n.name})]}):null,(0,C.jsx)("p",{className:"cele-skip",children:"Tap to skip"}),c?(0,C.jsx)(sI,{from:c.from,to:c.to,duration:1100,onDone:T}):null]})}var PE={gym:qO,cook:ZO,hygiene:KO,steps:JO,pray:jO};function vr({on:e,color:t,size:n=28}){return(0,C.jsx)("span",{className:"check"+(e?" pop":""),style:{width:n,height:n,border:e?"none":"2px solid rgba(255,255,255,.22)",background:e?t:"transparent"},children:e?(0,C.jsx)(QO,{size:Math.round(n*.58)}):null})}function cI(){let[e,t]=(0,Rt.useState)(()=>new Date),n=Wx(e),[i,a]=(0,Rt.useState)(()=>Vl(Fx,{})),[s,r]=(0,Rt.useState)(()=>GO(Vl(Fx,{}))),[o,l]=(0,Rt.useState)(()=>{let w=Vl(AE,"gym");return Zu.indexOf(w)>=0?w:"gym"}),[c,h]=(0,Rt.useState)(()=>Vl(CE,{})),[f,u]=(0,Rt.useState)(null),[p,v]=(0,Rt.useState)(""),[S,y]=(0,Rt.useState)(""),[d,m]=(0,Rt.useState)(()=>Vl(RE,[])),[x,b]=(0,Rt.useState)(()=>Vl(NE,null)),[E,T]=(0,Rt.useState)(!1),[g,_]=(0,Rt.useState)(!1),[L,R]=(0,Rt.useState)(()=>MM()),[I,z]=(0,Rt.useState)(()=>EM()),[W,O]=(0,Rt.useState)(null),[q,j]=(0,Rt.useState)(!1),[V,it]=(0,Rt.useState)(!1),[X,tt]=(0,Rt.useState)(!1),[rt,vt]=(0,Rt.useState)(()=>xE()),[Ot,K]=(0,Rt.useState)(()=>XM()),[Y,at]=(0,Rt.useState)(()=>qM()),[St,ht]=(0,Rt.useState)(()=>KM()),[Dt,Pt]=(0,Rt.useState)(null),[Lt,qt]=(0,Rt.useState)(""),[zt,mt]=(0,Rt.useState)(""),[It,re]=(0,Rt.useState)(""),[jt,fe]=(0,Rt.useState)(""),[cn,Ze]=(0,Rt.useState)(null),[Ln,Gn]=(0,Rt.useState)(()=>XO()),[ti,B]=(0,Rt.useState)(!1),[Vn,Ae]=(0,Rt.useState)(""),[Ce,wt]=(0,Rt.useState)(""),He=(0,Rt.useRef)(null),Ft=(0,Rt.useRef)(!1),Gt=(0,Rt.useRef)(null),N=(0,Rt.useRef)(null),M=(0,Rt.useRef)(s);M.current=s;let F=cn&&cn>=no&&cn<=n?cn:n,dt=F!==n,J=i[F]||Xu(),xt=c[F]||[],bt=xt.filter(w=>!w.done).length;(0,Rt.useEffect)(()=>za(Fx,i),[i]),(0,Rt.useEffect)(()=>za(AE,o),[o]),(0,Rt.useEffect)(()=>za(CE,c),[c]),(0,Rt.useEffect)(()=>za(RE,d),[d]),(0,Rt.useEffect)(()=>za(NE,x),[x]),(0,Rt.useEffect)(()=>za(Kp,Ln),[Ln]),(0,Rt.useEffect)(()=>za(Gx,s),[s]),(0,Rt.useEffect)(()=>wM(L),[L]),(0,Rt.useEffect)(()=>TM(I),[I]),(0,Rt.useEffect)(()=>YM(Ot),[Ot]),(0,Rt.useEffect)(()=>ZM(Y),[Y]),(0,Rt.useEffect)(()=>JM(St),[St]),(0,Rt.useEffect)(()=>yE(rt),[rt]),(0,Rt.useEffect)(()=>{let w=window.setTimeout(()=>t(new Date),zO(new Date)+250);return()=>window.clearTimeout(w)},[n]),(0,Rt.useEffect)(()=>{Ze(null)},[n]),(0,Rt.useEffect)(()=>{if(!p)return;let w=window.setTimeout(()=>v(""),1800);return()=>window.clearTimeout(w)},[p]),(0,Rt.useEffect)(()=>{if(!E)return;let w=window.setTimeout(()=>T(!1),1200);return()=>window.clearTimeout(w)},[E]),(0,Rt.useEffect)(()=>{_s(i[n])&&!s[n]&&!g&&u(w=>w||"confirm")},[n]),(0,Rt.useEffect)(()=>{let w=!1;return fetch("./tasks.json",{cache:"no-store"}).then(U=>U.ok?U.json():{}).then(U=>{w||!U||typeof U!="object"||h(Q=>{let ft={...Q};return Object.keys(U).forEach(lt=>{if(lt<no)return;let ct=Array.isArray(U[lt])?U[lt]:[],Et=ft[lt]?ft[lt].slice():[],Vt=Et.filter(Ut=>Ut.source==="local"),ae=ct.map(Ut=>{let ne="steve:"+lt+":"+BO(Ut),Ke=Et.find(be=>be.id===ne||be.source==="steve"&&be.label===Ut);return{id:ne,label:Ut,done:Ke?Ke.done:!1,source:"steve"}});ft[lt]=ae.concat(Vt)}),ft})}).catch(()=>{}),()=>{w=!0}},[n]);let et=w=>nt(F,w),nt=(w,U)=>{let Q=i[w]||Xu(),ft=U(LE(Q)),lt=!_s(Q)&&_s(ft),ct=_s(Q)&&!_s(ft);a(Et=>({...Et,[w]:ft})),ct&&M.current[w]&&r(Et=>{if(!Et[w])return Et;let Vt={...Et};return delete Vt[w],Vt}),lt&&!M.current[w]&&(Gt.current={key:w,before:LE(Q)},u("confirm"))},yt=(w,U,Q)=>{(i[w]||Xu()).cook[U]!==Q&&nt(w,ft=>({...ft,cook:{...ft.cook,[U]:Q}}))},P=(w,U)=>{K(Q=>({...Q,[w]:(Q[w]||[]).concat([U])})),U.slot!=="snack"&&yt(w,U.slot,!0),an(12)},st=(w,U)=>{let Q=Ot[w]||[],ft=Q.find(lt=>lt.id===U);K(lt=>{let ct=(lt[w]||[]).filter(Vt=>Vt.id!==U),Et={...lt};return ct.length?Et[w]=ct:delete Et[w],Et}),ft&&ft.slot!=="snack"&&!Q.some(lt=>lt.id!==U&&lt.slot===ft.slot)&&yt(w,ft.slot,!1),an()},$=(w,U)=>{nt(w,Q=>({...Q,cook:{breakfast:U,lunch:U,dinner:U}})),an()},Mt=()=>{let w=Gt.current;Gt.current=null,w&&a(U=>({...U,[w.key]:w.before})),u(null),an()},gt=()=>{let w=Gt.current?.key||F;Gt.current=null,r(U=>U[w]?U:{...U,[w]:!0}),u(null),w===n&&(Pt(Ne.available),_(!0),an(24))},_t=()=>{Pt(null),T(!0),an(24)},Bt=()=>{_(!1),Pt(null)},Qt=w=>{et(U=>({...U,[w]:!U[w]})),an()},pt=()=>{u(null),et(w=>({...w,gym:!w.gym})),an()},Ht=w=>{let U=DM(w,F);U&&(z(U),u(null),O("log"),an(12))},Jt=()=>{u(null),O("log")},At=w=>{R(Q=>Q.concat([w])),z(null),O(null);let U=J.gym;et(Q=>Q.gym?Q:{...Q,gym:!0}),(U||!_s({...J,gym:!0}))&&v(U?"Workout saved":"Workout saved. Gym checked off"),an(24)},ge=()=>{z(null),O(null),v("Workout discarded")},tn=w=>{l(w),v(Yp[w]+" is now emphasized"),an(16)},Wi=w=>{if(Ft.current){Ft.current=!1;return}w==="cook"?j(!0):w==="hygiene"?u("hygiene"):w==="gym"?u("gym"):Qt(w)},ca=()=>{He.current!==null&&(window.clearTimeout(He.current),He.current=null)},io=w=>{Ft.current=!1,ca(),He.current=window.setTimeout(()=>{Ft.current=!0,tn(w)},520)},Qp=w=>{h(U=>{let Q=(U[F]||[]).map(ft=>ft.id===w?{...ft,done:!ft.done}:ft);return{...U,[F]:Q}}),an()},Xl=()=>{let w=S.trim();w&&(h(U=>{let Q=(U[F]||[]).concat([{id:"local:"+Jp(),label:w,done:!1,source:"local"}]);return{...U,[F]:Q}}),y(""),an())},Ne=(0,Rt.useMemo)(()=>{let w=[];for(let ct of UE(no,n))qu(i[ct],s[ct])&&w.push({kind:"earn",date:ct,amount:Wu,note:"All 5 habits done",id:"earn:"+ct,balance:0});d.forEach(ct=>{!ct||typeof ct.amount!="number"||ct.amount<=0||ct.date<no||w.push({kind:"spend",date:ct.date,amount:ct.amount,note:ct.note||"Spend",id:ct.id,balance:0})}),w.sort((ct,Et)=>ct.date!==Et.date?ct.date<Et.date?-1:1:ct.kind===Et.kind?0:ct.kind==="earn"?-1:1);let U=0,Q=0,ft=0;w.forEach(ct=>{ct.kind==="earn"?(Q+=ct.amount,U+=ct.amount):(ft+=ct.amount,U-=ct.amount),ct.balance=U});let lt=w.slice().reverse();if(!qu(i[n],s[n])){let ct=Hx(i[n]||Xu());lt.unshift({kind:"today",date:n,amount:0,note:ct+" of 5 done \xB7 $10 waiting",id:"today:"+n,balance:U})}return{earned:Q,spent:ft,available:Q-ft,events:lt}},[i,d,n,s]),ua=()=>{re(x?x.name:""),fe(x?String(x.amount):""),u("goal")},ao=()=>{let w=It.trim(),U=ka(jt);!w||!U||(b({name:w,amount:U}),u("earn"),an(16))},Ju=()=>{b(null),u("earn"),an()},Yl=()=>{let w=ka(Lt);if(!w)return;if(w>Ne.available+1e-9){v("That's more than you have in the pot");return}let U={id:"s"+Jp(),date:n,amount:w,note:zt.trim()||"Spend"};m(Q=>Q.concat([U])),qt(""),mt(""),u("earn"),an(16)},so=w=>{let U=Ku(w);U&&window.open(U,"_blank","noopener,noreferrer")},ju=()=>{Ae(""),wt(""),B(!0)},ql=()=>{let w=Ku(Ce),U=Vn.trim()||(w?HE(w):"");if(!w||!U){v("Add a name and a valid link");return}Gn(Q=>Q.concat([{id:"link:"+Jp(),label:U,url:w}])),Ae(""),wt(""),B(!1),an(16)},yr=w=>{Gn(U=>U.filter(Q=>Q.id!==w)),an()},$p=()=>{f==="links"?(B(!1),u(null)):(B(!1),u("links"))},ro=()=>{B(!1),u(null)},Zl=Wl(F),Qu=Zl.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}),tm=dt?Zl.toLocaleDateString("en-US",{month:"short",day:"numeric"}):"Today",$u=UE(no,n).slice().reverse(),td=Zu.filter(w=>w!==o),A=(w,U)=>{let Q=PE[w];return(0,C.jsx)(Q,{size:U,color:ys[w].accent})},k=(w,U)=>{let Q=ys[w],ft=bs(w,J),lt=FO(w,J),ct=w==="cook"||w==="hygiene"||w==="gym",Et=w==="gym"&&L.some(Vt=>Vt.date===F);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)("div",{className:U?"hero-top":"tile-meta",style:U?void 0:{alignItems:"flex-start"},children:[(0,C.jsx)("div",{className:U?"hero-well":"tile-well",style:{background:Q.soft},children:A(w,U?28:22)}),U?(0,C.jsx)(vr,{on:ft,color:Q.accent,size:34}):(0,C.jsx)(vr,{on:ft,color:Q.accent})]}),(0,C.jsxs)("div",{children:[U?(0,C.jsx)("p",{className:"focus",children:"Today's focus"}):null,(0,C.jsx)("p",{className:U?"hero-name":"tile-name",children:Yp[w]}),U&&lt?(0,C.jsxs)("p",{className:"hero-sub",children:[lt.done," of ",lt.total," done"]}):null,U&&w==="gym"?(0,C.jsx)("p",{className:"hero-sub",children:Et?"Workout logged":"Tap to log your workout"}):null,U?null:(0,C.jsxs)("div",{className:"tile-meta",style:{marginTop:8},children:[(0,C.jsx)("span",{className:"prog",children:lt?lt.done+"/"+lt.total:Et?"Logged":""}),ct?(0,C.jsx)(Yu,{}):null]}),U&&lt?(0,C.jsx)("div",{className:"bar",style:{marginTop:14},children:(0,C.jsx)("span",{style:{width:lt.done/lt.total*100+"%",background:Q.accent}})}):null]})]})},Z=(w,U)=>{let Q=ys[w];return{background:U?"linear-gradient(180deg, "+Q.soft+" 0%, #181B20 100%)":void 0,boxShadow:U?"0 10px 28px "+Q.soft+", 0 0 0 1px "+Q.accent+"55":void 0,borderColor:U?Q.accent+"66":void 0}};return(0,C.jsxs)("div",{className:"app",children:[(0,C.jsx)("style",{children:YO+PM+tw+cE+ME+EE}),(0,C.jsxs)("header",{className:"header"+(g?" cele-front":""),children:[(0,C.jsx)("p",{className:"kicker",children:dt?"Past day":"Habits"}),(0,C.jsx)("h1",{className:"title",children:tm}),(0,C.jsx)("p",{className:"date",children:Qu}),(0,C.jsxs)("div",{className:"earn-chip-wrap"+(g?" front":""),children:[(0,C.jsxs)("button",{ref:N,className:"earn-chip pressable"+(f==="earn"||f==="goal"||f==="spend"?" open":"")+(E?" pop boom":""),onClick:()=>{g||f==="confirm"||u("earn")},"aria-label":"Earnings, "+la(Dt!==null?Dt:Ne.available)+" available",children:[(0,C.jsx)("p",{className:"earn-k",children:"Earnings"}),(0,C.jsx)("p",{className:"earn-amt",children:(0,C.jsx)(IE,{value:Dt!==null?Dt:Ne.available})})]}),E?(0,C.jsx)(iI,{}):null]}),(0,C.jsx)("button",{className:"icon-btn","aria-label":"Settings",onClick:()=>{g||f==="confirm"||u("menu")},children:(0,C.jsx)($O,{})})]}),dt?(0,C.jsxs)("button",{className:"back-day pressable",onClick:()=>Ze(null),children:["Back to today",(0,C.jsx)("span",{children:qu(J,s[F])?"+$10 earned":Hx(J)+" of 5 done"})]}):null,(0,C.jsx)(_E,{date:F,todayKey:n,past:dt,state:rt,setState:vt,onOpen:()=>tt(!0)}),(0,C.jsxs)("button",{className:"hero pressable"+(bs(o,J)?" done":""),style:Z(o,bs(o,J)),onClick:()=>Wi(o),onPointerDown:()=>io(o),onPointerUp:ca,onPointerLeave:ca,onPointerCancel:ca,onContextMenu:w=>w.preventDefault(),"aria-pressed":bs(o,J),children:[(0,C.jsx)("span",{className:"hero-glow",style:{background:ys[o].accent}}),k(o,!0)]}),(0,C.jsx)("div",{className:"grid",children:td.map(w=>(0,C.jsx)("button",{className:"tile pressable"+(bs(w,J)?" done":""),style:Z(w,bs(w,J)),onClick:()=>Wi(w),onPointerDown:()=>io(w),onPointerUp:ca,onPointerLeave:ca,onPointerCancel:ca,onContextMenu:U=>U.preventDefault(),"aria-pressed":bs(w,J),"aria-label":Yp[w],children:k(w,!1)},w))}),(0,C.jsx)("button",{className:"extras-fab pressable"+(f==="links"?" open":""),"aria-label":"Extras","aria-expanded":f==="links",onClick:$p,children:(0,C.jsx)(eI,{size:22})}),(0,C.jsxs)("button",{className:"fab","aria-label":(dt?"This day's tasks, ":"Today's tasks, ")+bt+" open",onClick:()=>u("tasks"),children:[(0,C.jsx)(tI,{size:24}),bt>0?(0,C.jsx)("span",{className:"badge",children:bt>9?"9+":bt}):null]}),f==="cook"||f==="hygiene"||f==="brush"||f==="tasks"||f==="hero"||f==="menu"||f==="history"||f==="gym"||f==="wkday"||f==="earn"||f==="goal"||f==="spend"?(0,C.jsx)("div",{className:"backdrop"+(f==="brush"||f==="goal"||f==="spend"?" nested":""),onClick:()=>u(f==="brush"?"hygiene":f==="goal"||f==="spend"?"earn":null)}):null,f==="confirm"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"backdrop confirm-dim"}),(0,C.jsx)("div",{style:{position:"fixed",inset:0,zIndex:61,display:"flex",alignItems:"center",justifyContent:"center",padding:24},role:"presentation",children:(0,C.jsxs)("div",{className:"confirm-card",role:"dialog","aria-labelledby":"confirm-title","aria-modal":"true",children:[(0,C.jsx)("h2",{id:"confirm-title",children:dt||Gt.current&&Gt.current.key!==n?"Are you sure you finished this day?":"Are you sure you finished today?"}),(0,C.jsx)("p",{className:"confirm-sub",children:"Yes adds $10 to your earnings. No takes back that last check so you can fix it."}),(0,C.jsxs)("div",{className:"confirm-actions",children:[(0,C.jsx)("button",{className:"confirm-no",onClick:Mt,children:"No"}),(0,C.jsx)("button",{className:"confirm-yes",onClick:gt,children:"Yes"})]})]})})]}):null,g?(0,C.jsx)(lI,{chipRef:N,streak:HO(i,{...s,[n]:!0},n),goal:x,fromAmt:Dt!==null?Dt:Math.max(0,Ne.available-Wu),toAmt:Ne.available,onHit:_t,onDone:Bt}):null,f==="gym"?(0,C.jsx)(LM,{done:J.gym,dateLabel:Qu,sessions:L,draft:I,onLog:()=>u("wkday"),onResume:Jt,onToggle:pt,onHistory:()=>{u(null),O("history")},onClose:()=>u(null)}):null,f==="wkday"?(0,C.jsx)(UM,{date:F,sessions:L,draft:I,onStart:Ht,onBack:()=>u("gym"),onClose:()=>u(null)}):null,W?(0,C.jsx)(IM,{mode:W,sessions:L,draft:I,setDraft:z,onFinish:At,onClose:()=>O(null),onDiscard:ge}):null,q?(0,C.jsx)($M,{date:F,todayKey:n,days:i,log:Ot,presets:Y,setPresets:at,targets:St,setTargets:ht,onLog:P,onRemove:st,onToggleSlot:yt,onAllMeals:$,onClose:()=>j(!1)}):null,V?(0,C.jsx)(lE,{todayKey:n,days:i,onOpenGym:()=>{it(!1),u("gym")},onOpenFood:()=>{it(!1),j(!0)},onClose:()=>it(!1),yartStreak:Hl(rt.marks,n),yartBest:Gl(rt.marks),onOpenYart:()=>{it(!1),tt(!0)}}):null,X?(0,C.jsx)(SE,{todayKey:n,state:rt,setState:vt,onJumpDay:w=>{tt(!1),Ze(w===n?null:w)},onClose:()=>tt(!1)}):null,f==="hygiene"||f==="brush"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Hygiene",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Hygiene"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,C.jsxs)("div",{className:"rows",children:[(0,C.jsxs)("button",{className:"row"+(J.hygiene.shower?" done":""),onClick:()=>{et(w=>({...w,hygiene:{...w.hygiene,shower:!w.hygiene.shower}})),an()},"aria-pressed":J.hygiene.shower,children:[(0,C.jsx)(vr,{on:J.hygiene.shower,color:ys.hygiene.accent}),(0,C.jsx)("span",{className:"row-label",children:"Shower"})]}),(0,C.jsxs)("button",{className:"row",onClick:()=>u("brush"),"aria-label":"Brush teeth",children:[(0,C.jsx)(vr,{on:J.hygiene.brushAm&&J.hygiene.brushPm,color:ys.hygiene.accent}),(0,C.jsxs)("span",{className:"row-label",children:["Brush teeth",(0,C.jsxs)("span",{className:"row-note",children:[(J.hygiene.brushAm?1:0)+(J.hygiene.brushPm?1:0)," of 2"]})]}),(0,C.jsx)(Yu,{})]})]})]}):null,f==="brush"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"backdrop nested",onClick:()=>u("hygiene")}),(0,C.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Brush teeth",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Brush teeth"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u("hygiene"),children:"Back"})]}),(0,C.jsxs)("div",{className:"rows",children:[(0,C.jsxs)("button",{className:"row"+(J.hygiene.brushAm?" done":""),onClick:()=>{et(w=>({...w,hygiene:{...w.hygiene,brushAm:!w.hygiene.brushAm}})),an()},"aria-pressed":J.hygiene.brushAm,children:[(0,C.jsx)(vr,{on:J.hygiene.brushAm,color:ys.hygiene.accent}),(0,C.jsx)("span",{className:"row-label",children:"Morning"})]}),(0,C.jsxs)("button",{className:"row"+(J.hygiene.brushPm?" done":""),onClick:()=>{et(w=>({...w,hygiene:{...w.hygiene,brushPm:!w.hygiene.brushPm}})),an()},"aria-pressed":J.hygiene.brushPm,children:[(0,C.jsx)(vr,{on:J.hygiene.brushPm,color:ys.hygiene.accent}),(0,C.jsx)("span",{className:"row-label",children:"Night"})]})]})]})]}):null,f==="tasks"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Today's tasks",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:dt?"Tasks":"Today's tasks"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,C.jsxs)("div",{className:"rows",children:[xt.length===0?(0,C.jsx)("div",{className:"empty",children:"Nothing on the list yet. Add one below."}):null,xt.map(w=>(0,C.jsxs)("button",{className:"row"+(w.done?" done":""),onClick:()=>Qp(w.id),"aria-pressed":w.done,children:[(0,C.jsx)(vr,{on:w.done,color:"#FF453A"}),(0,C.jsx)("span",{className:"row-label",style:w.done?{color:"#9A9AA3",textDecoration:"line-through"}:void 0,children:w.label})]},w.id))]}),(0,C.jsxs)("div",{className:"composer",children:[(0,C.jsx)("input",{"aria-label":"New task",placeholder:"Add a task",value:S,onChange:w=>y(w.target.value),onKeyDown:w=>{w.key==="Enter"&&Xl()}}),(0,C.jsx)("button",{className:"add-btn",onClick:Xl,children:"Add"})]})]}):null,f==="links"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"backdrop extras-dim",onClick:ro}),(0,C.jsxs)("div",{className:"extras-menu",role:"menu","aria-label":"Extras",children:[(0,C.jsx)("p",{className:"extras-head",children:"Extras"}),ti?(0,C.jsxs)("div",{className:"extras-form",children:[(0,C.jsx)("input",{className:"field","aria-label":"Name",placeholder:"Name",value:Vn,onChange:w=>Ae(w.target.value)}),(0,C.jsx)("input",{className:"field","aria-label":"Website",placeholder:"krillion.io",value:Ce,autoCapitalize:"none",autoCorrect:"off",onChange:w=>wt(w.target.value),onKeyDown:w=>{w.key==="Enter"&&ql()}}),(0,C.jsx)("button",{className:"primary-btn",onClick:ql,disabled:!Ku(Ce),children:"Add"}),(0,C.jsx)("button",{className:"extras-add",onClick:()=>B(!1),children:"Cancel"})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"extras-row",children:(0,C.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>{ro(),it(!0)},children:["Calendar",(0,C.jsx)("span",{"aria-hidden":"true",children:"\u203A"})]})}),(0,C.jsx)("div",{className:"extras-row",children:(0,C.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>{ro(),tt(!0)},children:["Achievements",(0,C.jsx)("span",{"aria-hidden":"true",children:"\u203A"})]})}),Ln.map(w=>(0,C.jsxs)("div",{className:"extras-row",children:[(0,C.jsxs)("button",{className:"extras-item",role:"menuitem",onClick:()=>so(w.url),children:[w.label,(0,C.jsx)("span",{"aria-hidden":"true",children:"\u2197"})]}),w.id!=="link:krilion"?(0,C.jsx)("button",{className:"extras-remove","aria-label":"Remove "+w.label,onClick:()=>yr(w.id),children:"\xD7"}):null]},w.id)),(0,C.jsxs)("button",{className:"extras-add",onClick:ju,children:[(0,C.jsx)(OE,{size:14}),"Add"]})]})]})]}):null,f==="menu"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Settings",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Settings"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,C.jsxs)("div",{className:"rows",children:[(0,C.jsxs)("button",{className:"row",onClick:()=>u("hero"),children:[(0,C.jsxs)("span",{className:"row-label",children:["Change emphasis",(0,C.jsx)("span",{className:"row-note",children:"Choose which habit sits on top"})]}),(0,C.jsx)(Yu,{})]}),(0,C.jsxs)("button",{className:"row",onClick:()=>u("history"),children:[(0,C.jsxs)("span",{className:"row-label",children:["View previous days",(0,C.jsx)("span",{className:"row-note",children:"See a day's habits and pot earnings"})]}),(0,C.jsx)(Yu,{})]})]})]}):null,f==="history"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Previous days",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Previous days"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u("menu"),children:"Back"})]}),(0,C.jsxs)("div",{className:"rows",children:[$u.length===0?(0,C.jsxs)("div",{className:"empty",children:["Tracking starts ",qp(no),"."]}):null,$u.map(w=>{let U=i[w]||Xu(),Q=Hx(U),ft=_s(U),lt=qu(U,s[w]),ct=w===n;return(0,C.jsxs)("button",{className:"row"+(w===F?" done":""),onClick:()=>{Ze(ct?null:w),u(null)},children:[(0,C.jsxs)("span",{className:"row-label",children:[ct?"Today":qp(w),(0,C.jsx)("span",{className:"row-note",children:Wl(w).toLocaleDateString("en-US",{weekday:"long"})})]}),(0,C.jsx)("span",{className:"hist-meta"+(lt?" plus":""),children:lt?"+$10":Q+"/5"}),(0,C.jsx)(Yu,{})]},w)})]})]}):null,f==="hero"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Choose emphasized habit",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Emphasize"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u("menu"),children:"Back"})]}),(0,C.jsx)("p",{style:{margin:"0 0 12px",color:"var(--text-2)",fontSize:15},children:"The one on top is today's focus. You can also hold any card to change it."}),(0,C.jsx)("div",{className:"rows",children:Zu.map(w=>{let U=o===w,Q=ys[w],ft=PE[w];return(0,C.jsxs)("button",{className:"row"+(U?" done":""),onClick:()=>{tn(w),u(null)},"aria-pressed":U,children:[(0,C.jsx)("span",{className:"tile-well",style:{background:Q.soft,width:36,height:36,borderRadius:12},children:(0,C.jsx)(ft,{size:20,color:Q.accent})}),(0,C.jsx)("span",{className:"row-label",children:Yp[w]}),U?(0,C.jsx)(vr,{on:!0,color:Q.accent}):null]},w)})})]}):null,f==="earn"||f==="goal"||f==="spend"?(0,C.jsxs)("div",{className:"sheet",role:"dialog","aria-label":"Earnings",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Earnings"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u(null),children:"Done"})]}),(0,C.jsxs)("div",{className:"goal-block",children:[(0,C.jsxs)("div",{className:"ring-wrap",children:[(0,C.jsx)(Vx,{size:148,value:Ne.available,total:x?x.amount:0,stroke:12}),(0,C.jsxs)("div",{className:"ring-center",children:[(0,C.jsx)("p",{className:"ring-amt",children:(0,C.jsx)(IE,{value:Ne.available})}),(0,C.jsx)("p",{className:"ring-of",children:x?"of "+la(x.amount):"available"})]})]}),x?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)("div",{className:"goal-name-row",children:[(0,C.jsx)("p",{className:"goal-name",children:x.name}),(0,C.jsx)("button",{className:"edit-btn",onClick:ua,children:"Edit goal"})]}),(0,C.jsxs)("p",{className:"goal-sub",children:[Math.round(Math.max(0,Math.min(1,Ne.available/x.amount))*100),"%",Ne.available>=x.amount?" \xB7 you can afford this":" \xB7 "+Math.ceil((x.amount-Ne.available)/Wu)+" more perfect days"]})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"goal-name-row",children:(0,C.jsx)("button",{className:"edit-btn",onClick:ua,children:"Set a goal"})}),(0,C.jsx)("p",{className:"goal-sub",children:"Save toward something you want"})]})]}),(0,C.jsxs)("div",{className:"stats",children:[(0,C.jsxs)("div",{className:"stat",children:[(0,C.jsx)("span",{children:"Available"}),(0,C.jsx)("b",{className:"earn",children:la(Ne.available)})]}),(0,C.jsxs)("div",{className:"stat",children:[(0,C.jsx)("span",{children:"Earned"}),(0,C.jsx)("b",{children:la(Ne.earned)})]}),(0,C.jsxs)("div",{className:"stat",children:[(0,C.jsx)("span",{children:"Spent"}),(0,C.jsx)("b",{children:la(Ne.spent)})]})]}),(0,C.jsxs)("button",{className:"spend-btn",onClick:()=>u("spend"),disabled:Ne.available<=0,children:[(0,C.jsx)(OE,{}),"Spend"]}),(0,C.jsxs)("div",{className:"ledger",children:[Ne.events.length===0?(0,C.jsx)("div",{className:"empty",children:"Complete all 5 habits to earn $10."}):null,Ne.events.map(w=>(0,C.jsxs)("div",{className:"led"+(w.kind==="today"?" today":""),children:[(0,C.jsx)("div",{className:"led-mark "+(w.kind==="earn"?"plus":w.kind==="spend"?"minus":"wait"),children:w.kind==="earn"?"+$":w.kind==="spend"?"\u2212$":"\xB7\xB7"}),(0,C.jsxs)("div",{className:"led-body",children:[(0,C.jsx)("p",{className:"led-title",children:w.kind==="today"?"Today":w.kind==="spend"?w.note:qp(w.date)}),(0,C.jsx)("p",{className:"led-note",children:w.kind==="today"?w.note:w.kind==="spend"?qp(w.date):w.note})]}),(0,C.jsxs)("div",{children:[(0,C.jsx)("div",{className:"led-amt "+(w.kind==="earn"?"plus":w.kind==="spend"?"minus":"wait"),children:w.kind==="today"?la(0):(w.kind==="spend"?"\u2212":"+")+la(w.amount)}),(0,C.jsx)("span",{className:"led-bal",children:la(w.balance)})]})]},w.id))]})]}):null,f==="spend"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"backdrop nested",onClick:()=>u("earn")}),(0,C.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Log a spend",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Log a spend"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u("earn"),children:"Back"})]}),(0,C.jsx)("p",{className:"field-label",children:"Amount"}),(0,C.jsx)("input",{className:"field","aria-label":"Spend amount",inputMode:"decimal",placeholder:"$0",value:Lt,onChange:w=>qt(w.target.value)}),(0,C.jsx)("p",{className:"field-label",children:"What did you buy?"}),(0,C.jsx)("input",{className:"field","aria-label":"Spend note",placeholder:"Golf balls",value:zt,onChange:w=>mt(w.target.value),onKeyDown:w=>{w.key==="Enter"&&Yl()}}),(0,C.jsxs)("p",{className:"goal-sub",style:{margin:"12px 0 16px"},children:[la(Ne.available)," available"]}),(0,C.jsx)("button",{className:"primary-btn",onClick:Yl,disabled:!ka(Lt),children:"Spend"})]})]}):null,f==="goal"?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"backdrop nested",onClick:()=>u("earn")}),(0,C.jsxs)("div",{className:"sheet nested",role:"dialog","aria-label":"Set a goal",children:[(0,C.jsx)("div",{className:"handle"}),(0,C.jsxs)("div",{className:"sheet-head",children:[(0,C.jsx)("h2",{className:"sheet-title",children:"Set a goal"}),(0,C.jsx)("button",{className:"sheet-close",onClick:()=>u("earn"),children:"Cancel"})]}),(0,C.jsx)("p",{className:"field-label",children:"What are you saving for?"}),(0,C.jsx)("input",{className:"field","aria-label":"Goal name",placeholder:"Golf driver",value:It,onChange:w=>re(w.target.value)}),(0,C.jsx)("p",{className:"field-label",children:"How much does it cost?"}),(0,C.jsx)("input",{className:"field","aria-label":"Goal price",inputMode:"decimal",placeholder:"$200",value:jt,onChange:w=>fe(w.target.value),onKeyDown:w=>{w.key==="Enter"&&ao()}}),ka(jt)?(0,C.jsxs)("div",{className:"hint-card",children:[(0,C.jsxs)("div",{className:"mini-ring",children:[(0,C.jsx)(Vx,{size:72,value:Ne.available,total:ka(jt)||0,stroke:7}),(0,C.jsxs)("div",{className:"mini-center",children:[Math.round(Math.max(0,Math.min(1,Ne.available/(ka(jt)||1)))*100),"%"]})]}),(0,C.jsxs)("div",{className:"hint-copy",children:[(0,C.jsxs)("p",{className:"hint-days",children:[Math.ceil((ka(jt)||0)/Wu)," perfect days"]}),(0,C.jsx)("p",{className:"hint-sub",children:Ne.available<=0?"at $10 a day.":Ne.available>=(ka(jt)||0)?"You already have enough for this.":"at $10 a day. You already have "+la(Ne.available)+", so that's "+Math.ceil(((ka(jt)||0)-Ne.available)/Wu)+" more days to go."})]})]}):(0,C.jsx)("p",{className:"hint-sub",style:{margin:"16px 0 18px"},children:"At $10 a day, the number of perfect days will show up here."}),(0,C.jsx)("button",{className:"primary-btn",onClick:ao,disabled:!It.trim()||!ka(jt),children:"Set goal"}),x?(0,C.jsx)("button",{className:"ghost-btn",onClick:Ju,children:"Remove goal"}):null]})]}):null,p?(0,C.jsx)("div",{className:"toast",children:p}):null]})}var kE=document.getElementById("root");kE&&(0,zE.createRoot)(kE).render((0,C.jsx)(cI,{}))});uI();})();
