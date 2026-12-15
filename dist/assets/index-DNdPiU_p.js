(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var Au={exports:{}},Oa={},Cu={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function Lx(){if(Hp)return gt;Hp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),y=Symbol.iterator;function _(k){return k===null||typeof k!="object"?null:(k=y&&k[y]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,E={};function S(k,ie,Le){this.props=k,this.context=ie,this.refs=E,this.updater=Le||M}S.prototype.isReactComponent={},S.prototype.setState=function(k,ie){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ie,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function v(){}v.prototype=S.prototype;function U(k,ie,Le){this.props=k,this.context=ie,this.refs=E,this.updater=Le||M}var D=U.prototype=new v;D.constructor=U,b(D,S.prototype),D.isPureReactComponent=!0;var P=Array.isArray,ee=Object.prototype.hasOwnProperty,z={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function B(k,ie,Le){var J,fe={},Se=null,ge=null;if(ie!=null)for(J in ie.ref!==void 0&&(ge=ie.ref),ie.key!==void 0&&(Se=""+ie.key),ie)ee.call(ie,J)&&!R.hasOwnProperty(J)&&(fe[J]=ie[J]);var Te=arguments.length-2;if(Te===1)fe.children=Le;else if(1<Te){for(var De=Array(Te),Ye=0;Ye<Te;Ye++)De[Ye]=arguments[Ye+2];fe.children=De}if(k&&k.defaultProps)for(J in Te=k.defaultProps,Te)fe[J]===void 0&&(fe[J]=Te[J]);return{$$typeof:s,type:k,key:Se,ref:ge,props:fe,_owner:z.current}}function N(k,ie){return{$$typeof:s,type:k.type,key:ie,ref:k.ref,props:k.props,_owner:k._owner}}function C(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function O(k){var ie={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Le){return ie[Le]})}var ae=/\/+/g;function Q(k,ie){return typeof k=="object"&&k!==null&&k.key!=null?O(""+k.key):ie.toString(36)}function H(k,ie,Le,J,fe){var Se=typeof k;(Se==="undefined"||Se==="boolean")&&(k=null);var ge=!1;if(k===null)ge=!0;else switch(Se){case"string":case"number":ge=!0;break;case"object":switch(k.$$typeof){case s:case e:ge=!0}}if(ge)return ge=k,fe=fe(ge),k=J===""?"."+Q(ge,0):J,P(fe)?(Le="",k!=null&&(Le=k.replace(ae,"$&/")+"/"),H(fe,ie,Le,"",function(Ye){return Ye})):fe!=null&&(C(fe)&&(fe=N(fe,Le+(!fe.key||ge&&ge.key===fe.key?"":(""+fe.key).replace(ae,"$&/")+"/")+k)),ie.push(fe)),1;if(ge=0,J=J===""?".":J+":",P(k))for(var Te=0;Te<k.length;Te++){Se=k[Te];var De=J+Q(Se,Te);ge+=H(Se,ie,Le,De,fe)}else if(De=_(k),typeof De=="function")for(k=De.call(k),Te=0;!(Se=k.next()).done;)Se=Se.value,De=J+Q(Se,Te++),ge+=H(Se,ie,Le,De,fe);else if(Se==="object")throw ie=String(k),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return ge}function oe(k,ie,Le){if(k==null)return k;var J=[],fe=0;return H(k,J,"","",function(Se){return ie.call(Le,Se,fe++)}),J}function ue(k){if(k._status===-1){var ie=k._result;ie=ie(),ie.then(function(Le){(k._status===0||k._status===-1)&&(k._status=1,k._result=Le)},function(Le){(k._status===0||k._status===-1)&&(k._status=2,k._result=Le)}),k._status===-1&&(k._status=0,k._result=ie)}if(k._status===1)return k._result.default;throw k._result}var se={current:null},j={transition:null},de={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:j,ReactCurrentOwner:z};function le(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:oe,forEach:function(k,ie,Le){oe(k,function(){ie.apply(this,arguments)},Le)},count:function(k){var ie=0;return oe(k,function(){ie++}),ie},toArray:function(k){return oe(k,function(ie){return ie})||[]},only:function(k){if(!C(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},gt.Component=S,gt.Fragment=n,gt.Profiler=o,gt.PureComponent=U,gt.StrictMode=r,gt.Suspense=p,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,gt.act=le,gt.cloneElement=function(k,ie,Le){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var J=b({},k.props),fe=k.key,Se=k.ref,ge=k._owner;if(ie!=null){if(ie.ref!==void 0&&(Se=ie.ref,ge=z.current),ie.key!==void 0&&(fe=""+ie.key),k.type&&k.type.defaultProps)var Te=k.type.defaultProps;for(De in ie)ee.call(ie,De)&&!R.hasOwnProperty(De)&&(J[De]=ie[De]===void 0&&Te!==void 0?Te[De]:ie[De])}var De=arguments.length-2;if(De===1)J.children=Le;else if(1<De){Te=Array(De);for(var Ye=0;Ye<De;Ye++)Te[Ye]=arguments[Ye+2];J.children=Te}return{$$typeof:s,type:k.type,key:fe,ref:Se,props:J,_owner:ge}},gt.createContext=function(k){return k={$$typeof:h,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:c,_context:k},k.Consumer=k},gt.createElement=B,gt.createFactory=function(k){var ie=B.bind(null,k);return ie.type=k,ie},gt.createRef=function(){return{current:null}},gt.forwardRef=function(k){return{$$typeof:d,render:k}},gt.isValidElement=C,gt.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:ue}},gt.memo=function(k,ie){return{$$typeof:g,type:k,compare:ie===void 0?null:ie}},gt.startTransition=function(k){var ie=j.transition;j.transition={};try{k()}finally{j.transition=ie}},gt.unstable_act=le,gt.useCallback=function(k,ie){return se.current.useCallback(k,ie)},gt.useContext=function(k){return se.current.useContext(k)},gt.useDebugValue=function(){},gt.useDeferredValue=function(k){return se.current.useDeferredValue(k)},gt.useEffect=function(k,ie){return se.current.useEffect(k,ie)},gt.useId=function(){return se.current.useId()},gt.useImperativeHandle=function(k,ie,Le){return se.current.useImperativeHandle(k,ie,Le)},gt.useInsertionEffect=function(k,ie){return se.current.useInsertionEffect(k,ie)},gt.useLayoutEffect=function(k,ie){return se.current.useLayoutEffect(k,ie)},gt.useMemo=function(k,ie){return se.current.useMemo(k,ie)},gt.useReducer=function(k,ie,Le){return se.current.useReducer(k,ie,Le)},gt.useRef=function(k){return se.current.useRef(k)},gt.useState=function(k){return se.current.useState(k)},gt.useSyncExternalStore=function(k,ie,Le){return se.current.useSyncExternalStore(k,ie,Le)},gt.useTransition=function(){return se.current.useTransition()},gt.version="18.3.1",gt}var jp;function th(){return jp||(jp=1,Cu.exports=Lx()),Cu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp;function Dx(){if(Vp)return Oa;Vp=1;var s=th(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function h(d,p,g){var x,y={},_=null,M=null;g!==void 0&&(_=""+g),p.key!==void 0&&(_=""+p.key),p.ref!==void 0&&(M=p.ref);for(x in p)r.call(p,x)&&!c.hasOwnProperty(x)&&(y[x]=p[x]);if(d&&d.defaultProps)for(x in p=d.defaultProps,p)y[x]===void 0&&(y[x]=p[x]);return{$$typeof:e,type:d,key:_,ref:M,props:y,_owner:o.current}}return Oa.Fragment=n,Oa.jsx=h,Oa.jsxs=h,Oa}var Gp;function Ix(){return Gp||(Gp=1,Au.exports=Dx()),Au.exports}var f=Ix(),Fe=th(),ll={},Ru={exports:{}},Ln={},Pu={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wp;function Ux(){return Wp||(Wp=1,(function(s){function e(j,de){var le=j.length;j.push(de);e:for(;0<le;){var k=le-1>>>1,ie=j[k];if(0<o(ie,de))j[k]=de,j[le]=ie,le=k;else break e}}function n(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var de=j[0],le=j.pop();if(le!==de){j[0]=le;e:for(var k=0,ie=j.length,Le=ie>>>1;k<Le;){var J=2*(k+1)-1,fe=j[J],Se=J+1,ge=j[Se];if(0>o(fe,le))Se<ie&&0>o(ge,fe)?(j[k]=ge,j[Se]=le,k=Se):(j[k]=fe,j[J]=le,k=J);else if(Se<ie&&0>o(ge,le))j[k]=ge,j[Se]=le,k=Se;else break e}}return de}function o(j,de){var le=j.sortIndex-de.sortIndex;return le!==0?le:j.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],g=[],x=1,y=null,_=3,M=!1,b=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(j){for(var de=n(g);de!==null;){if(de.callback===null)r(g);else if(de.startTime<=j)r(g),de.sortIndex=de.expirationTime,e(p,de);else break;de=n(g)}}function P(j){if(E=!1,D(j),!b)if(n(p)!==null)b=!0,ue(ee);else{var de=n(g);de!==null&&se(P,de.startTime-j)}}function ee(j,de){b=!1,E&&(E=!1,v(B),B=-1),M=!0;var le=_;try{for(D(de),y=n(p);y!==null&&(!(y.expirationTime>de)||j&&!O());){var k=y.callback;if(typeof k=="function"){y.callback=null,_=y.priorityLevel;var ie=k(y.expirationTime<=de);de=s.unstable_now(),typeof ie=="function"?y.callback=ie:y===n(p)&&r(p),D(de)}else r(p);y=n(p)}if(y!==null)var Le=!0;else{var J=n(g);J!==null&&se(P,J.startTime-de),Le=!1}return Le}finally{y=null,_=le,M=!1}}var z=!1,R=null,B=-1,N=5,C=-1;function O(){return!(s.unstable_now()-C<N)}function ae(){if(R!==null){var j=s.unstable_now();C=j;var de=!0;try{de=R(!0,j)}finally{de?Q():(z=!1,R=null)}}else z=!1}var Q;if(typeof U=="function")Q=function(){U(ae)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,oe=H.port2;H.port1.onmessage=ae,Q=function(){oe.postMessage(null)}}else Q=function(){S(ae,0)};function ue(j){R=j,z||(z=!0,Q())}function se(j,de){B=S(function(){j(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){b||M||(b=!0,ue(ee))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(j){switch(_){case 1:case 2:case 3:var de=3;break;default:de=_}var le=_;_=de;try{return j()}finally{_=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,de){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var le=_;_=j;try{return de()}finally{_=le}},s.unstable_scheduleCallback=function(j,de,le){var k=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?k+le:k):le=k,j){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=le+ie,j={id:x++,callback:de,priorityLevel:j,startTime:le,expirationTime:ie,sortIndex:-1},le>k?(j.sortIndex=le,e(g,j),n(p)===null&&j===n(g)&&(E?(v(B),B=-1):E=!0,se(P,le-k))):(j.sortIndex=ie,e(p,j),b||M||(b=!0,ue(ee))),j},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(j){var de=_;return function(){var le=_;_=de;try{return j.apply(this,arguments)}finally{_=le}}}})(Nu)),Nu}var Xp;function kx(){return Xp||(Xp=1,Pu.exports=Ux()),Pu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Fx(){if(qp)return Ln;qp=1;var s=th(),e=kx();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(t,i){h(t,i),h(t+"Capture",i)}function h(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},y={};function _(t){return p.call(y,t)?!0:p.call(x,t)?!1:g.test(t)?y[t]=!0:(x[t]=!0,!1)}function M(t,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,i,a,l){if(i===null||typeof i>"u"||M(t,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(t,i,a,l,u,m,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=u,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=m,this.removeEmptyString=w}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){S[t]=new E(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];S[i]=new E(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){S[t]=new E(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){S[t]=new E(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){S[t]=new E(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){S[t]=new E(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){S[t]=new E(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){S[t]=new E(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){S[t]=new E(t,5,!1,t.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function U(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(v,U);S[i]=new E(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(v,U);S[i]=new E(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(v,U);S[i]=new E(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){S[t]=new E(t,1,!1,t.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){S[t]=new E(t,1,!1,t.toLowerCase(),null,!0,!0)});function D(t,i,a,l){var u=S.hasOwnProperty(i)?S[i]:null;(u!==null?u.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(b(i,a,u,l)&&(a=null),l||u===null?_(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):u.mustUseProperty?t[u.propertyName]=a===null?u.type===3?!1:"":a:(i=u.attributeName,l=u.attributeNamespace,a===null?t.removeAttribute(i):(u=u.type,a=u===3||u===4&&a===!0?"":""+a,l?t.setAttributeNS(l,i,a):t.setAttribute(i,a))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ee=Symbol.for("react.element"),z=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),O=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),j=Symbol.iterator;function de(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var le=Object.assign,k;function ie(t){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var Le=!1;function J(t,i){if(!t||Le)return"";Le=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(te){var l=te}Reflect.construct(t,[],i)}else{try{i.call()}catch(te){l=te}t.call(i.prototype)}else{try{throw Error()}catch(te){l=te}t()}}catch(te){if(te&&l&&typeof te.stack=="string"){for(var u=te.stack.split(`
`),m=l.stack.split(`
`),w=u.length-1,I=m.length-1;1<=w&&0<=I&&u[w]!==m[I];)I--;for(;1<=w&&0<=I;w--,I--)if(u[w]!==m[I]){if(w!==1||I!==1)do if(w--,I--,0>I||u[w]!==m[I]){var F=`
`+u[w].replace(" at new "," at ");return t.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",t.displayName)),F}while(1<=w&&0<=I);break}}}finally{Le=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?ie(t):""}function fe(t){switch(t.tag){case 5:return ie(t.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return t=J(t.type,!1),t;case 11:return t=J(t.type.render,!1),t;case 1:return t=J(t.type,!0),t;default:return""}}function Se(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case z:return"Portal";case N:return"Profiler";case B:return"StrictMode";case Q:return"Suspense";case H:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case O:return(t.displayName||"Context")+".Consumer";case C:return(t._context.displayName||"Context")+".Provider";case ae:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case oe:return i=t.displayName||null,i!==null?i:Se(t.type)||"Memo";case ue:i=t._payload,t=t._init;try{return Se(t(i))}catch{}}return null}function ge(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Te(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function De(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ye(t){var i=De(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,m=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return u.call(this)},set:function(w){l=""+w,m.call(this,w)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(w){l=""+w},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Tt(t){t._valueTracker||(t._valueTracker=Ye(t))}function lt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return t&&(l=De(t)?t.checked?"true":"false":t.value),t=l,t!==a?(i.setValue(t),!0):!1}function Rt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function W(t,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Xt(t,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=Te(i.value!=null?i.value:a),t._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ht(t,i){i=i.checked,i!=null&&D(t,"checked",i,!1)}function ct(t,i){ht(t,i);var a=Te(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?wt(t,i.type,a):i.hasOwnProperty("defaultValue")&&wt(t,i.type,Te(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ke(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function wt(t,i,a){(i!=="number"||Rt(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var qe=Array.isArray;function L(t,i,a,l){if(t=t.options,i){i={};for(var u=0;u<a.length;u++)i["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=i.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Te(a),i=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,l&&(t[u].defaultSelected=!0);return}i!==null||t[u].disabled||(i=t[u])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function $(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(qe(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:Te(a)}}function he(t,i){var a=Te(i.value),l=Te(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),l!=null&&(t.defaultValue=""+l)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function pe(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?pe(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ae,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,u){MSApp.execUnsafeLocalFunction(function(){return t(i,a,l,u)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ae.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ft(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oe=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(t){Oe.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Me[i]=Me[t]})});function Je(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(t)&&Me[t]?(""+i).trim():i+"px"}function et(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,u=Je(a,i[a],l);a==="float"&&(a="cssFloat"),l?t.setProperty(a,u):t[a]=u}}var ze=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mt(t,i){if(i){if(ze[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function rt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function G(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ce=null,ce=null,me=null;function Ne(t){if(t=wa(t)){if(typeof Ce!="function")throw Error(n(280));var i=t.stateNode;i&&(i=wo(i),Ce(t.stateNode,t.type,i))}}function Pe(t){ce?me?me.push(t):me=[t]:ce=t}function st(){if(ce){var t=ce,i=me;if(me=ce=null,Ne(t),i)for(t=0;t<i.length;t++)Ne(i[t])}}function Ft(t,i){return t(i)}function Kt(){}var yt=!1;function En(t,i,a){if(yt)return t(i,a);yt=!0;try{return Ft(t,i,a)}finally{yt=!1,(ce!==null||me!==null)&&(Kt(),st())}}function yn(t,i){var a=t.stateNode;if(a===null)return null;var l=wo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var rs=!1;if(d)try{var $i={};Object.defineProperty($i,"passive",{get:function(){rs=!0}}),window.addEventListener("test",$i,$i),window.removeEventListener("test",$i,$i)}catch{rs=!1}function Ti(t,i,a,l,u,m,w,I,F){var te=Array.prototype.slice.call(arguments,3);try{i.apply(a,te)}catch(_e){this.onError(_e)}}var Ai=!1,Ar=null,Cr=!1,Yi=null,no={onError:function(t){Ai=!0,Ar=t}};function ss(t,i,a,l,u,m,w,I,F){Ai=!1,Ar=null,Ti.apply(no,arguments)}function io(t,i,a,l,u,m,w,I,F){if(ss.apply(this,arguments),Ai){if(Ai){var te=Ar;Ai=!1,Ar=null}else throw Error(n(198));Cr||(Cr=!0,Yi=te)}}function mi(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function ro(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function so(t){if(mi(t)!==t)throw Error(n(188))}function Yl(t){var i=t.alternate;if(!i){if(i=mi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,l=i;;){var u=a.return;if(u===null)break;var m=u.alternate;if(m===null){if(l=u.return,l!==null){a=l;continue}break}if(u.child===m.child){for(m=u.child;m;){if(m===a)return so(u),t;if(m===l)return so(u),i;m=m.sibling}throw Error(n(188))}if(a.return!==l.return)a=u,l=m;else{for(var w=!1,I=u.child;I;){if(I===a){w=!0,a=u,l=m;break}if(I===l){w=!0,l=u,a=m;break}I=I.sibling}if(!w){for(I=m.child;I;){if(I===a){w=!0,a=m,l=u;break}if(I===l){w=!0,l=m,a=u;break}I=I.sibling}if(!w)throw Error(n(189))}}if(a.alternate!==l)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function A(t){return t=Yl(t),t!==null?X(t):null}function X(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=X(t);if(i!==null)return i;t=t.sibling}return null}var ne=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ee=e.unstable_requestPaint,we=e.unstable_now,Ge=e.unstable_getCurrentPriorityLevel,je=e.unstable_ImmediatePriority,tt=e.unstable_UserBlockingPriority,it=e.unstable_NormalPriority,We=e.unstable_LowPriority,_t=e.unstable_IdlePriority,At=null,vt=null;function dn(t){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(At,t,void 0,(t.current.flags&128)===128)}catch{}}var ot=Math.clz32?Math.clz32:bt,$e=Math.log,ei=Math.LN2;function bt(t){return t>>>=0,t===0?32:31-($e(t)/ei|0)|0}var hn=64,ti=4194304;function Zt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function gi(t,i){var a=t.pendingLanes;if(a===0)return 0;var l=0,u=t.suspendedLanes,m=t.pingedLanes,w=a&268435455;if(w!==0){var I=w&~u;I!==0?l=Zt(I):(m&=w,m!==0&&(l=Zt(m)))}else w=a&~u,w!==0?l=Zt(w):m!==0&&(l=Zt(m));if(l===0)return 0;if(i!==0&&i!==l&&(i&u)===0&&(u=l&-l,m=i&-i,u>=m||u===16&&(m&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)a=31-ot(i),u=1<<a,l|=t[a],i&=~u;return l}function It(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Gn(t,i){for(var a=t.suspendedLanes,l=t.pingedLanes,u=t.expirationTimes,m=t.pendingLanes;0<m;){var w=31-ot(m),I=1<<w,F=u[w];F===-1?((I&a)===0||(I&l)!==0)&&(u[w]=It(I,i)):F<=i&&(t.expiredLanes|=I),m&=~I}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),t}function Wn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function Tn(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ot(i),t[i]=a}function ao(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<a;){var u=31-ot(a),m=1<<u;i[u]=0,l[u]=-1,t[u]=-1,a&=~m}}function Kl(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var l=31-ot(a),u=1<<l;u&i|t[l]&i&&(t[l]|=i),a&=~u}}var Pt=0;function vh(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var _h,Zl,yh,Sh,Mh,Ql=!1,oo=[],Ki=null,Zi=null,Qi=null,oa=new Map,la=new Map,Ji=[],e0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function wh(t,i){switch(t){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":oa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(i.pointerId)}}function ca(t,i,a,l,u,m){return t===null||t.nativeEvent!==m?(t={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:m,targetContainers:[u]},i!==null&&(i=wa(i),i!==null&&Zl(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),t)}function t0(t,i,a,l,u){switch(i){case"focusin":return Ki=ca(Ki,t,i,a,l,u),!0;case"dragenter":return Zi=ca(Zi,t,i,a,l,u),!0;case"mouseover":return Qi=ca(Qi,t,i,a,l,u),!0;case"pointerover":var m=u.pointerId;return oa.set(m,ca(oa.get(m)||null,t,i,a,l,u)),!0;case"gotpointercapture":return m=u.pointerId,la.set(m,ca(la.get(m)||null,t,i,a,l,u)),!0}return!1}function bh(t){var i=Rr(t.target);if(i!==null){var a=mi(i);if(a!==null){if(i=a.tag,i===13){if(i=ro(a),i!==null){t.blockedOn=i,Mh(t.priority,function(){yh(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=ec(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Ct=l,a.target.dispatchEvent(l),Ct=null}else return i=wa(a),i!==null&&Zl(i),t.blockedOn=a,!1;i.shift()}return!0}function Eh(t,i,a){lo(t)&&a.delete(i)}function n0(){Ql=!1,Ki!==null&&lo(Ki)&&(Ki=null),Zi!==null&&lo(Zi)&&(Zi=null),Qi!==null&&lo(Qi)&&(Qi=null),oa.forEach(Eh),la.forEach(Eh)}function ua(t,i){t.blockedOn===i&&(t.blockedOn=null,Ql||(Ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,n0)))}function da(t){function i(u){return ua(u,t)}if(0<oo.length){ua(oo[0],t);for(var a=1;a<oo.length;a++){var l=oo[a];l.blockedOn===t&&(l.blockedOn=null)}}for(Ki!==null&&ua(Ki,t),Zi!==null&&ua(Zi,t),Qi!==null&&ua(Qi,t),oa.forEach(i),la.forEach(i),a=0;a<Ji.length;a++)l=Ji[a],l.blockedOn===t&&(l.blockedOn=null);for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)bh(a),a.blockedOn===null&&Ji.shift()}var as=P.ReactCurrentBatchConfig,co=!0;function i0(t,i,a,l){var u=Pt,m=as.transition;as.transition=null;try{Pt=1,Jl(t,i,a,l)}finally{Pt=u,as.transition=m}}function r0(t,i,a,l){var u=Pt,m=as.transition;as.transition=null;try{Pt=4,Jl(t,i,a,l)}finally{Pt=u,as.transition=m}}function Jl(t,i,a,l){if(co){var u=ec(t,i,a,l);if(u===null)xc(t,i,l,uo,a),wh(t,l);else if(t0(u,t,i,a,l))l.stopPropagation();else if(wh(t,l),i&4&&-1<e0.indexOf(t)){for(;u!==null;){var m=wa(u);if(m!==null&&_h(m),m=ec(t,i,a,l),m===null&&xc(t,i,l,uo,a),m===u)break;u=m}u!==null&&l.stopPropagation()}else xc(t,i,l,null,a)}}var uo=null;function ec(t,i,a,l){if(uo=null,t=G(l),t=Rr(t),t!==null)if(i=mi(t),i===null)t=null;else if(a=i.tag,a===13){if(t=ro(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return uo=t,null}function Th(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ge()){case je:return 1;case tt:return 4;case it:case We:return 16;case _t:return 536870912;default:return 16}default:return 16}}var er=null,tc=null,ho=null;function Ah(){if(ho)return ho;var t,i=tc,a=i.length,l,u="value"in er?er.value:er.textContent,m=u.length;for(t=0;t<a&&i[t]===u[t];t++);var w=a-t;for(l=1;l<=w&&i[a-l]===u[m-l];l++);return ho=u.slice(t,1<l?1-l:void 0)}function fo(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function po(){return!0}function Ch(){return!1}function Fn(t){function i(a,l,u,m,w){this._reactName=a,this._targetInst=u,this.type=l,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var I in t)t.hasOwnProperty(I)&&(a=t[I],this[I]=a?a(m):m[I]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?po:Ch,this.isPropagationStopped=Ch,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=po)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=po)},persist:function(){},isPersistent:po}),i}var os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Fn(os),ha=le({},os,{view:0,detail:0}),s0=Fn(ha),ic,rc,fa,mo=le({},ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ac,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fa&&(fa&&t.type==="mousemove"?(ic=t.screenX-fa.screenX,rc=t.screenY-fa.screenY):rc=ic=0,fa=t),ic)},movementY:function(t){return"movementY"in t?t.movementY:rc}}),Rh=Fn(mo),a0=le({},mo,{dataTransfer:0}),o0=Fn(a0),l0=le({},ha,{relatedTarget:0}),sc=Fn(l0),c0=le({},os,{animationName:0,elapsedTime:0,pseudoElement:0}),u0=Fn(c0),d0=le({},os,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),h0=Fn(d0),f0=le({},os,{data:0}),Ph=Fn(f0),p0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},m0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},g0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function x0(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=g0[t])?!!i[t]:!1}function ac(){return x0}var v0=le({},ha,{key:function(t){if(t.key){var i=p0[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=fo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?m0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ac,charCode:function(t){return t.type==="keypress"?fo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_0=Fn(v0),y0=le({},mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nh=Fn(y0),S0=le({},ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ac}),M0=Fn(S0),w0=le({},os,{propertyName:0,elapsedTime:0,pseudoElement:0}),b0=Fn(w0),E0=le({},mo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),T0=Fn(E0),A0=[9,13,27,32],oc=d&&"CompositionEvent"in window,pa=null;d&&"documentMode"in document&&(pa=document.documentMode);var C0=d&&"TextEvent"in window&&!pa,Lh=d&&(!oc||pa&&8<pa&&11>=pa),Dh=" ",Ih=!1;function Uh(t,i){switch(t){case"keyup":return A0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kh(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function R0(t,i){switch(t){case"compositionend":return kh(i);case"keypress":return i.which!==32?null:(Ih=!0,Dh);case"textInput":return t=i.data,t===Dh&&Ih?null:t;default:return null}}function P0(t,i){if(ls)return t==="compositionend"||!oc&&Uh(t,i)?(t=Ah(),ho=tc=er=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Lh&&i.locale!=="ko"?null:i.data;default:return null}}var N0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fh(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!N0[t.type]:i==="textarea"}function Oh(t,i,a,l){Pe(l),i=yo(i,"onChange"),0<i.length&&(a=new nc("onChange","change",null,a,l),t.push({event:a,listeners:i}))}var ma=null,ga=null;function L0(t){nf(t,0)}function go(t){var i=fs(t);if(lt(i))return t}function D0(t,i){if(t==="change")return i}var zh=!1;if(d){var lc;if(d){var cc="oninput"in document;if(!cc){var Bh=document.createElement("div");Bh.setAttribute("oninput","return;"),cc=typeof Bh.oninput=="function"}lc=cc}else lc=!1;zh=lc&&(!document.documentMode||9<document.documentMode)}function Hh(){ma&&(ma.detachEvent("onpropertychange",jh),ga=ma=null)}function jh(t){if(t.propertyName==="value"&&go(ga)){var i=[];Oh(i,ga,t,G(t)),En(L0,i)}}function I0(t,i,a){t==="focusin"?(Hh(),ma=i,ga=a,ma.attachEvent("onpropertychange",jh)):t==="focusout"&&Hh()}function U0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return go(ga)}function k0(t,i){if(t==="click")return go(i)}function F0(t,i){if(t==="input"||t==="change")return go(i)}function O0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ni=typeof Object.is=="function"?Object.is:O0;function xa(t,i){if(ni(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var u=a[l];if(!p.call(i,u)||!ni(t[u],i[u]))return!1}return!0}function Vh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Gh(t,i){var a=Vh(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=i&&l>=i)return{node:a,offset:i-t};t=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Vh(a)}}function Wh(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Wh(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Xh(){for(var t=window,i=Rt();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Rt(t.document)}return i}function uc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function z0(t){var i=Xh(),a=t.focusedElem,l=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&Wh(a.ownerDocument.documentElement,a)){if(l!==null&&uc(a)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var u=a.textContent.length,m=Math.min(l.start,u);l=l.end===void 0?m:Math.min(l.end,u),!t.extend&&m>l&&(u=l,l=m,m=u),u=Gh(a,m);var w=Gh(a,l);u&&w&&(t.rangeCount!==1||t.anchorNode!==u.node||t.anchorOffset!==u.offset||t.focusNode!==w.node||t.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(u.node,u.offset),t.removeAllRanges(),m>l?(t.addRange(i),t.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var B0=d&&"documentMode"in document&&11>=document.documentMode,cs=null,dc=null,va=null,hc=!1;function qh(t,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hc||cs==null||cs!==Rt(l)||(l=cs,"selectionStart"in l&&uc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),va&&xa(va,l)||(va=l,l=yo(dc,"onSelect"),0<l.length&&(i=new nc("onSelect","select",null,i,a),t.push({event:i,listeners:l}),i.target=cs)))}function xo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var us={animationend:xo("Animation","AnimationEnd"),animationiteration:xo("Animation","AnimationIteration"),animationstart:xo("Animation","AnimationStart"),transitionend:xo("Transition","TransitionEnd")},fc={},$h={};d&&($h=document.createElement("div").style,"AnimationEvent"in window||(delete us.animationend.animation,delete us.animationiteration.animation,delete us.animationstart.animation),"TransitionEvent"in window||delete us.transitionend.transition);function vo(t){if(fc[t])return fc[t];if(!us[t])return t;var i=us[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in $h)return fc[t]=i[a];return t}var Yh=vo("animationend"),Kh=vo("animationiteration"),Zh=vo("animationstart"),Qh=vo("transitionend"),Jh=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(t,i){Jh.set(t,i),c(i,[t])}for(var pc=0;pc<ef.length;pc++){var mc=ef[pc],H0=mc.toLowerCase(),j0=mc[0].toUpperCase()+mc.slice(1);tr(H0,"on"+j0)}tr(Yh,"onAnimationEnd"),tr(Kh,"onAnimationIteration"),tr(Zh,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(Qh,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),V0=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function tf(t,i,a){var l=t.type||"unknown-event";t.currentTarget=a,io(l,i,void 0,t),t.currentTarget=null}function nf(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],u=l.event;l=l.listeners;e:{var m=void 0;if(i)for(var w=l.length-1;0<=w;w--){var I=l[w],F=I.instance,te=I.currentTarget;if(I=I.listener,F!==m&&u.isPropagationStopped())break e;tf(u,I,te),m=F}else for(w=0;w<l.length;w++){if(I=l[w],F=I.instance,te=I.currentTarget,I=I.listener,F!==m&&u.isPropagationStopped())break e;tf(u,I,te),m=F}}}if(Cr)throw t=Yi,Cr=!1,Yi=null,t}function Ot(t,i){var a=i[wc];a===void 0&&(a=i[wc]=new Set);var l=t+"__bubble";a.has(l)||(rf(i,t,2,!1),a.add(l))}function gc(t,i,a){var l=0;i&&(l|=4),rf(a,t,l,i)}var _o="_reactListening"+Math.random().toString(36).slice(2);function ya(t){if(!t[_o]){t[_o]=!0,r.forEach(function(a){a!=="selectionchange"&&(V0.has(a)||gc(a,!1,t),gc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[_o]||(i[_o]=!0,gc("selectionchange",!1,i))}}function rf(t,i,a,l){switch(Th(i)){case 1:var u=i0;break;case 4:u=r0;break;default:u=Jl}a=u.bind(null,i,a,t),u=void 0,!rs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),l?u!==void 0?t.addEventListener(i,a,{capture:!0,passive:u}):t.addEventListener(i,a,!0):u!==void 0?t.addEventListener(i,a,{passive:u}):t.addEventListener(i,a,!1)}function xc(t,i,a,l,u){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var w=l.tag;if(w===3||w===4){var I=l.stateNode.containerInfo;if(I===u||I.nodeType===8&&I.parentNode===u)break;if(w===4)for(w=l.return;w!==null;){var F=w.tag;if((F===3||F===4)&&(F=w.stateNode.containerInfo,F===u||F.nodeType===8&&F.parentNode===u))return;w=w.return}for(;I!==null;){if(w=Rr(I),w===null)return;if(F=w.tag,F===5||F===6){l=m=w;continue e}I=I.parentNode}}l=l.return}En(function(){var te=m,_e=G(a),ye=[];e:{var ve=Jh.get(t);if(ve!==void 0){var Ie=nc,Be=t;switch(t){case"keypress":if(fo(a)===0)break e;case"keydown":case"keyup":Ie=_0;break;case"focusin":Be="focus",Ie=sc;break;case"focusout":Be="blur",Ie=sc;break;case"beforeblur":case"afterblur":Ie=sc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=Rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=o0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=M0;break;case Yh:case Kh:case Zh:Ie=u0;break;case Qh:Ie=b0;break;case"scroll":Ie=s0;break;case"wheel":Ie=T0;break;case"copy":case"cut":case"paste":Ie=h0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=Nh}var Ve=(i&4)!==0,Wt=!Ve&&t==="scroll",K=Ve?ve!==null?ve+"Capture":null:ve;Ve=[];for(var V=te,Z;V!==null;){Z=V;var be=Z.stateNode;if(Z.tag===5&&be!==null&&(Z=be,K!==null&&(be=yn(V,K),be!=null&&Ve.push(Sa(V,be,Z)))),Wt)break;V=V.return}0<Ve.length&&(ve=new Ie(ve,Be,null,a,_e),ye.push({event:ve,listeners:Ve}))}}if((i&7)===0){e:{if(ve=t==="mouseover"||t==="pointerover",Ie=t==="mouseout"||t==="pointerout",ve&&a!==Ct&&(Be=a.relatedTarget||a.fromElement)&&(Rr(Be)||Be[Ri]))break e;if((Ie||ve)&&(ve=_e.window===_e?_e:(ve=_e.ownerDocument)?ve.defaultView||ve.parentWindow:window,Ie?(Be=a.relatedTarget||a.toElement,Ie=te,Be=Be?Rr(Be):null,Be!==null&&(Wt=mi(Be),Be!==Wt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(Ie=null,Be=te),Ie!==Be)){if(Ve=Rh,be="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Ve=Nh,be="onPointerLeave",K="onPointerEnter",V="pointer"),Wt=Ie==null?ve:fs(Ie),Z=Be==null?ve:fs(Be),ve=new Ve(be,V+"leave",Ie,a,_e),ve.target=Wt,ve.relatedTarget=Z,be=null,Rr(_e)===te&&(Ve=new Ve(K,V+"enter",Be,a,_e),Ve.target=Z,Ve.relatedTarget=Wt,be=Ve),Wt=be,Ie&&Be)t:{for(Ve=Ie,K=Be,V=0,Z=Ve;Z;Z=ds(Z))V++;for(Z=0,be=K;be;be=ds(be))Z++;for(;0<V-Z;)Ve=ds(Ve),V--;for(;0<Z-V;)K=ds(K),Z--;for(;V--;){if(Ve===K||K!==null&&Ve===K.alternate)break t;Ve=ds(Ve),K=ds(K)}Ve=null}else Ve=null;Ie!==null&&sf(ye,ve,Ie,Ve,!1),Be!==null&&Wt!==null&&sf(ye,Wt,Be,Ve,!0)}}e:{if(ve=te?fs(te):window,Ie=ve.nodeName&&ve.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&ve.type==="file")var Xe=D0;else if(Fh(ve))if(zh)Xe=F0;else{Xe=U0;var Ze=I0}else(Ie=ve.nodeName)&&Ie.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Xe=k0);if(Xe&&(Xe=Xe(t,te))){Oh(ye,Xe,a,_e);break e}Ze&&Ze(t,ve,te),t==="focusout"&&(Ze=ve._wrapperState)&&Ze.controlled&&ve.type==="number"&&wt(ve,"number",ve.value)}switch(Ze=te?fs(te):window,t){case"focusin":(Fh(Ze)||Ze.contentEditable==="true")&&(cs=Ze,dc=te,va=null);break;case"focusout":va=dc=cs=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,qh(ye,a,_e);break;case"selectionchange":if(B0)break;case"keydown":case"keyup":qh(ye,a,_e)}var Qe;if(oc)e:{switch(t){case"compositionstart":var nt="onCompositionStart";break e;case"compositionend":nt="onCompositionEnd";break e;case"compositionupdate":nt="onCompositionUpdate";break e}nt=void 0}else ls?Uh(t,a)&&(nt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(nt="onCompositionStart");nt&&(Lh&&a.locale!=="ko"&&(ls||nt!=="onCompositionStart"?nt==="onCompositionEnd"&&ls&&(Qe=Ah()):(er=_e,tc="value"in er?er.value:er.textContent,ls=!0)),Ze=yo(te,nt),0<Ze.length&&(nt=new Ph(nt,t,null,a,_e),ye.push({event:nt,listeners:Ze}),Qe?nt.data=Qe:(Qe=kh(a),Qe!==null&&(nt.data=Qe)))),(Qe=C0?R0(t,a):P0(t,a))&&(te=yo(te,"onBeforeInput"),0<te.length&&(_e=new Ph("onBeforeInput","beforeinput",null,a,_e),ye.push({event:_e,listeners:te}),_e.data=Qe))}nf(ye,i)})}function Sa(t,i,a){return{instance:t,listener:i,currentTarget:a}}function yo(t,i){for(var a=i+"Capture",l=[];t!==null;){var u=t,m=u.stateNode;u.tag===5&&m!==null&&(u=m,m=yn(t,a),m!=null&&l.unshift(Sa(t,m,u)),m=yn(t,i),m!=null&&l.push(Sa(t,m,u))),t=t.return}return l}function ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function sf(t,i,a,l,u){for(var m=i._reactName,w=[];a!==null&&a!==l;){var I=a,F=I.alternate,te=I.stateNode;if(F!==null&&F===l)break;I.tag===5&&te!==null&&(I=te,u?(F=yn(a,m),F!=null&&w.unshift(Sa(a,F,I))):u||(F=yn(a,m),F!=null&&w.push(Sa(a,F,I)))),a=a.return}w.length!==0&&t.push({event:i,listeners:w})}var G0=/\r\n?/g,W0=/\u0000|\uFFFD/g;function af(t){return(typeof t=="string"?t:""+t).replace(G0,`
`).replace(W0,"")}function So(t,i,a){if(i=af(i),af(t)!==i&&a)throw Error(n(425))}function Mo(){}var vc=null,_c=null;function yc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,X0=typeof clearTimeout=="function"?clearTimeout:void 0,of=typeof Promise=="function"?Promise:void 0,q0=typeof queueMicrotask=="function"?queueMicrotask:typeof of<"u"?function(t){return of.resolve(null).then(t).catch($0)}:Sc;function $0(t){setTimeout(function(){throw t})}function Mc(t,i){var a=i,l=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"){if(l===0){t.removeChild(u),da(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=u}while(a);da(i)}function nr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function lf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var hs=Math.random().toString(36).slice(2),xi="__reactFiber$"+hs,Ma="__reactProps$"+hs,Ri="__reactContainer$"+hs,wc="__reactEvents$"+hs,Y0="__reactListeners$"+hs,K0="__reactHandles$"+hs;function Rr(t){var i=t[xi];if(i)return i;for(var a=t.parentNode;a;){if(i=a[Ri]||a[xi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=lf(t);t!==null;){if(a=t[xi])return a;t=lf(t)}return i}t=a,a=t.parentNode}return null}function wa(t){return t=t[xi]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function fs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function wo(t){return t[Ma]||null}var bc=[],ps=-1;function ir(t){return{current:t}}function zt(t){0>ps||(t.current=bc[ps],bc[ps]=null,ps--)}function Ut(t,i){ps++,bc[ps]=t.current,t.current=i}var rr={},fn=ir(rr),An=ir(!1),Pr=rr;function ms(t,i){var a=t.type.contextTypes;if(!a)return rr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var u={},m;for(m in a)u[m]=i[m];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=u),u}function Cn(t){return t=t.childContextTypes,t!=null}function bo(){zt(An),zt(fn)}function cf(t,i,a){if(fn.current!==rr)throw Error(n(168));Ut(fn,i),Ut(An,a)}function uf(t,i,a){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var u in l)if(!(u in i))throw Error(n(108,ge(t)||"Unknown",u));return le({},a,l)}function Eo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||rr,Pr=fn.current,Ut(fn,t),Ut(An,An.current),!0}function df(t,i,a){var l=t.stateNode;if(!l)throw Error(n(169));a?(t=uf(t,i,Pr),l.__reactInternalMemoizedMergedChildContext=t,zt(An),zt(fn),Ut(fn,t)):zt(An),Ut(An,a)}var Pi=null,To=!1,Ec=!1;function hf(t){Pi===null?Pi=[t]:Pi.push(t)}function Z0(t){To=!0,hf(t)}function sr(){if(!Ec&&Pi!==null){Ec=!0;var t=0,i=Pt;try{var a=Pi;for(Pt=1;t<a.length;t++){var l=a[t];do l=l(!0);while(l!==null)}Pi=null,To=!1}catch(u){throw Pi!==null&&(Pi=Pi.slice(t+1)),ne(je,sr),u}finally{Pt=i,Ec=!1}}return null}var gs=[],xs=0,Ao=null,Co=0,Xn=[],qn=0,Nr=null,Ni=1,Li="";function Lr(t,i){gs[xs++]=Co,gs[xs++]=Ao,Ao=t,Co=i}function ff(t,i,a){Xn[qn++]=Ni,Xn[qn++]=Li,Xn[qn++]=Nr,Nr=t;var l=Ni;t=Li;var u=32-ot(l)-1;l&=~(1<<u),a+=1;var m=32-ot(i)+u;if(30<m){var w=u-u%5;m=(l&(1<<w)-1).toString(32),l>>=w,u-=w,Ni=1<<32-ot(i)+u|a<<u|l,Li=m+t}else Ni=1<<m|a<<u|l,Li=t}function Tc(t){t.return!==null&&(Lr(t,1),ff(t,1,0))}function Ac(t){for(;t===Ao;)Ao=gs[--xs],gs[xs]=null,Co=gs[--xs],gs[xs]=null;for(;t===Nr;)Nr=Xn[--qn],Xn[qn]=null,Li=Xn[--qn],Xn[qn]=null,Ni=Xn[--qn],Xn[qn]=null}var On=null,zn=null,Bt=!1,ii=null;function pf(t,i){var a=Zn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function mf(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,On=t,zn=nr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,On=t,zn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Nr!==null?{id:Ni,overflow:Li}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Zn(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,On=t,zn=null,!0):!1;default:return!1}}function Cc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Rc(t){if(Bt){var i=zn;if(i){var a=i;if(!mf(t,i)){if(Cc(t))throw Error(n(418));i=nr(a.nextSibling);var l=On;i&&mf(t,i)?pf(l,a):(t.flags=t.flags&-4097|2,Bt=!1,On=t)}}else{if(Cc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Bt=!1,On=t}}}function gf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Ro(t){if(t!==On)return!1;if(!Bt)return gf(t),Bt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!yc(t.type,t.memoizedProps)),i&&(i=zn)){if(Cc(t))throw xf(),Error(n(418));for(;i;)pf(t,i),i=nr(i.nextSibling)}if(gf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){zn=nr(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}zn=null}}else zn=On?nr(t.stateNode.nextSibling):null;return!0}function xf(){for(var t=zn;t;)t=nr(t.nextSibling)}function vs(){zn=On=null,Bt=!1}function Pc(t){ii===null?ii=[t]:ii.push(t)}var Q0=P.ReactCurrentBatchConfig;function ba(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var l=a.stateNode}if(!l)throw Error(n(147,t));var u=l,m=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(w){var I=u.refs;w===null?delete I[m]:I[m]=w},i._stringRef=m,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function Po(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function vf(t){var i=t._init;return i(t._payload)}function _f(t){function i(K,V){if(t){var Z=K.deletions;Z===null?(K.deletions=[V],K.flags|=16):Z.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)i(K,V),V=V.sibling;return null}function l(K,V){for(K=new Map;V!==null;)V.key!==null?K.set(V.key,V):K.set(V.index,V),V=V.sibling;return K}function u(K,V){return K=fr(K,V),K.index=0,K.sibling=null,K}function m(K,V,Z){return K.index=Z,t?(Z=K.alternate,Z!==null?(Z=Z.index,Z<V?(K.flags|=2,V):Z):(K.flags|=2,V)):(K.flags|=1048576,V)}function w(K){return t&&K.alternate===null&&(K.flags|=2),K}function I(K,V,Z,be){return V===null||V.tag!==6?(V=Su(Z,K.mode,be),V.return=K,V):(V=u(V,Z),V.return=K,V)}function F(K,V,Z,be){var Xe=Z.type;return Xe===R?_e(K,V,Z.props.children,be,Z.key):V!==null&&(V.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ue&&vf(Xe)===V.type)?(be=u(V,Z.props),be.ref=ba(K,V,Z),be.return=K,be):(be=el(Z.type,Z.key,Z.props,null,K.mode,be),be.ref=ba(K,V,Z),be.return=K,be)}function te(K,V,Z,be){return V===null||V.tag!==4||V.stateNode.containerInfo!==Z.containerInfo||V.stateNode.implementation!==Z.implementation?(V=Mu(Z,K.mode,be),V.return=K,V):(V=u(V,Z.children||[]),V.return=K,V)}function _e(K,V,Z,be,Xe){return V===null||V.tag!==7?(V=Br(Z,K.mode,be,Xe),V.return=K,V):(V=u(V,Z),V.return=K,V)}function ye(K,V,Z){if(typeof V=="string"&&V!==""||typeof V=="number")return V=Su(""+V,K.mode,Z),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case ee:return Z=el(V.type,V.key,V.props,null,K.mode,Z),Z.ref=ba(K,null,V),Z.return=K,Z;case z:return V=Mu(V,K.mode,Z),V.return=K,V;case ue:var be=V._init;return ye(K,be(V._payload),Z)}if(qe(V)||de(V))return V=Br(V,K.mode,Z,null),V.return=K,V;Po(K,V)}return null}function ve(K,V,Z,be){var Xe=V!==null?V.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Xe!==null?null:I(K,V,""+Z,be);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case ee:return Z.key===Xe?F(K,V,Z,be):null;case z:return Z.key===Xe?te(K,V,Z,be):null;case ue:return Xe=Z._init,ve(K,V,Xe(Z._payload),be)}if(qe(Z)||de(Z))return Xe!==null?null:_e(K,V,Z,be,null);Po(K,Z)}return null}function Ie(K,V,Z,be,Xe){if(typeof be=="string"&&be!==""||typeof be=="number")return K=K.get(Z)||null,I(V,K,""+be,Xe);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case ee:return K=K.get(be.key===null?Z:be.key)||null,F(V,K,be,Xe);case z:return K=K.get(be.key===null?Z:be.key)||null,te(V,K,be,Xe);case ue:var Ze=be._init;return Ie(K,V,Z,Ze(be._payload),Xe)}if(qe(be)||de(be))return K=K.get(Z)||null,_e(V,K,be,Xe,null);Po(V,be)}return null}function Be(K,V,Z,be){for(var Xe=null,Ze=null,Qe=V,nt=V=0,an=null;Qe!==null&&nt<Z.length;nt++){Qe.index>nt?(an=Qe,Qe=null):an=Qe.sibling;var Et=ve(K,Qe,Z[nt],be);if(Et===null){Qe===null&&(Qe=an);break}t&&Qe&&Et.alternate===null&&i(K,Qe),V=m(Et,V,nt),Ze===null?Xe=Et:Ze.sibling=Et,Ze=Et,Qe=an}if(nt===Z.length)return a(K,Qe),Bt&&Lr(K,nt),Xe;if(Qe===null){for(;nt<Z.length;nt++)Qe=ye(K,Z[nt],be),Qe!==null&&(V=m(Qe,V,nt),Ze===null?Xe=Qe:Ze.sibling=Qe,Ze=Qe);return Bt&&Lr(K,nt),Xe}for(Qe=l(K,Qe);nt<Z.length;nt++)an=Ie(Qe,K,nt,Z[nt],be),an!==null&&(t&&an.alternate!==null&&Qe.delete(an.key===null?nt:an.key),V=m(an,V,nt),Ze===null?Xe=an:Ze.sibling=an,Ze=an);return t&&Qe.forEach(function(pr){return i(K,pr)}),Bt&&Lr(K,nt),Xe}function Ve(K,V,Z,be){var Xe=de(Z);if(typeof Xe!="function")throw Error(n(150));if(Z=Xe.call(Z),Z==null)throw Error(n(151));for(var Ze=Xe=null,Qe=V,nt=V=0,an=null,Et=Z.next();Qe!==null&&!Et.done;nt++,Et=Z.next()){Qe.index>nt?(an=Qe,Qe=null):an=Qe.sibling;var pr=ve(K,Qe,Et.value,be);if(pr===null){Qe===null&&(Qe=an);break}t&&Qe&&pr.alternate===null&&i(K,Qe),V=m(pr,V,nt),Ze===null?Xe=pr:Ze.sibling=pr,Ze=pr,Qe=an}if(Et.done)return a(K,Qe),Bt&&Lr(K,nt),Xe;if(Qe===null){for(;!Et.done;nt++,Et=Z.next())Et=ye(K,Et.value,be),Et!==null&&(V=m(Et,V,nt),Ze===null?Xe=Et:Ze.sibling=Et,Ze=Et);return Bt&&Lr(K,nt),Xe}for(Qe=l(K,Qe);!Et.done;nt++,Et=Z.next())Et=Ie(Qe,K,nt,Et.value,be),Et!==null&&(t&&Et.alternate!==null&&Qe.delete(Et.key===null?nt:Et.key),V=m(Et,V,nt),Ze===null?Xe=Et:Ze.sibling=Et,Ze=Et);return t&&Qe.forEach(function(Nx){return i(K,Nx)}),Bt&&Lr(K,nt),Xe}function Wt(K,V,Z,be){if(typeof Z=="object"&&Z!==null&&Z.type===R&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case ee:e:{for(var Xe=Z.key,Ze=V;Ze!==null;){if(Ze.key===Xe){if(Xe=Z.type,Xe===R){if(Ze.tag===7){a(K,Ze.sibling),V=u(Ze,Z.props.children),V.return=K,K=V;break e}}else if(Ze.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ue&&vf(Xe)===Ze.type){a(K,Ze.sibling),V=u(Ze,Z.props),V.ref=ba(K,Ze,Z),V.return=K,K=V;break e}a(K,Ze);break}else i(K,Ze);Ze=Ze.sibling}Z.type===R?(V=Br(Z.props.children,K.mode,be,Z.key),V.return=K,K=V):(be=el(Z.type,Z.key,Z.props,null,K.mode,be),be.ref=ba(K,V,Z),be.return=K,K=be)}return w(K);case z:e:{for(Ze=Z.key;V!==null;){if(V.key===Ze)if(V.tag===4&&V.stateNode.containerInfo===Z.containerInfo&&V.stateNode.implementation===Z.implementation){a(K,V.sibling),V=u(V,Z.children||[]),V.return=K,K=V;break e}else{a(K,V);break}else i(K,V);V=V.sibling}V=Mu(Z,K.mode,be),V.return=K,K=V}return w(K);case ue:return Ze=Z._init,Wt(K,V,Ze(Z._payload),be)}if(qe(Z))return Be(K,V,Z,be);if(de(Z))return Ve(K,V,Z,be);Po(K,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,V!==null&&V.tag===6?(a(K,V.sibling),V=u(V,Z),V.return=K,K=V):(a(K,V),V=Su(Z,K.mode,be),V.return=K,K=V),w(K)):a(K,V)}return Wt}var _s=_f(!0),yf=_f(!1),No=ir(null),Lo=null,ys=null,Nc=null;function Lc(){Nc=ys=Lo=null}function Dc(t){var i=No.current;zt(No),t._currentValue=i}function Ic(t,i,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===a)break;t=t.return}}function Ss(t,i){Lo=t,Nc=ys=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Rn=!0),t.firstContext=null)}function $n(t){var i=t._currentValue;if(Nc!==t)if(t={context:t,memoizedValue:i,next:null},ys===null){if(Lo===null)throw Error(n(308));ys=t,Lo.dependencies={lanes:0,firstContext:t}}else ys=ys.next=t;return i}var Dr=null;function Uc(t){Dr===null?Dr=[t]:Dr.push(t)}function Sf(t,i,a,l){var u=i.interleaved;return u===null?(a.next=a,Uc(i)):(a.next=u.next,u.next=a),i.interleaved=a,Di(t,l)}function Di(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var ar=!1;function kc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Mf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ii(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function or(t,i,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(St&2)!==0){var u=l.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),l.pending=i,Di(t,a)}return u=l.interleaved,u===null?(i.next=i,Uc(l)):(i.next=u.next,u.next=i),l.interleaved=i,Di(t,a)}function Do(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Kl(t,a)}}function wf(t,i){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var u=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?u=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?u=m=i:m=m.next=i}else u=m=i;a={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:m,shared:l.shared,effects:l.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function Io(t,i,a,l){var u=t.updateQueue;ar=!1;var m=u.firstBaseUpdate,w=u.lastBaseUpdate,I=u.shared.pending;if(I!==null){u.shared.pending=null;var F=I,te=F.next;F.next=null,w===null?m=te:w.next=te,w=F;var _e=t.alternate;_e!==null&&(_e=_e.updateQueue,I=_e.lastBaseUpdate,I!==w&&(I===null?_e.firstBaseUpdate=te:I.next=te,_e.lastBaseUpdate=F))}if(m!==null){var ye=u.baseState;w=0,_e=te=F=null,I=m;do{var ve=I.lane,Ie=I.eventTime;if((l&ve)===ve){_e!==null&&(_e=_e.next={eventTime:Ie,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var Be=t,Ve=I;switch(ve=i,Ie=a,Ve.tag){case 1:if(Be=Ve.payload,typeof Be=="function"){ye=Be.call(Ie,ye,ve);break e}ye=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=Ve.payload,ve=typeof Be=="function"?Be.call(Ie,ye,ve):Be,ve==null)break e;ye=le({},ye,ve);break e;case 2:ar=!0}}I.callback!==null&&I.lane!==0&&(t.flags|=64,ve=u.effects,ve===null?u.effects=[I]:ve.push(I))}else Ie={eventTime:Ie,lane:ve,tag:I.tag,payload:I.payload,callback:I.callback,next:null},_e===null?(te=_e=Ie,F=ye):_e=_e.next=Ie,w|=ve;if(I=I.next,I===null){if(I=u.shared.pending,I===null)break;ve=I,I=ve.next,ve.next=null,u.lastBaseUpdate=ve,u.shared.pending=null}}while(!0);if(_e===null&&(F=ye),u.baseState=F,u.firstBaseUpdate=te,u.lastBaseUpdate=_e,i=u.shared.interleaved,i!==null){u=i;do w|=u.lane,u=u.next;while(u!==i)}else m===null&&(u.shared.lanes=0);kr|=w,t.lanes=w,t.memoizedState=ye}}function bf(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],u=l.callback;if(u!==null){if(l.callback=null,l=a,typeof u!="function")throw Error(n(191,u));u.call(l)}}}var Ea={},vi=ir(Ea),Ta=ir(Ea),Aa=ir(Ea);function Ir(t){if(t===Ea)throw Error(n(174));return t}function Fc(t,i){switch(Ut(Aa,i),Ut(Ta,t),Ut(vi,Ea),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:He(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=He(i,t)}zt(vi),Ut(vi,i)}function Ms(){zt(vi),zt(Ta),zt(Aa)}function Ef(t){Ir(Aa.current);var i=Ir(vi.current),a=He(i,t.type);i!==a&&(Ut(Ta,t),Ut(vi,a))}function Oc(t){Ta.current===t&&(zt(vi),zt(Ta))}var jt=ir(0);function Uo(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var zc=[];function Bc(){for(var t=0;t<zc.length;t++)zc[t]._workInProgressVersionPrimary=null;zc.length=0}var ko=P.ReactCurrentDispatcher,Hc=P.ReactCurrentBatchConfig,Ur=0,Vt=null,Qt=null,rn=null,Fo=!1,Ca=!1,Ra=0,J0=0;function pn(){throw Error(n(321))}function jc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!ni(t[a],i[a]))return!1;return!0}function Vc(t,i,a,l,u,m){if(Ur=m,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ko.current=t===null||t.memoizedState===null?ix:rx,t=a(l,u),Ca){m=0;do{if(Ca=!1,Ra=0,25<=m)throw Error(n(301));m+=1,rn=Qt=null,i.updateQueue=null,ko.current=sx,t=a(l,u)}while(Ca)}if(ko.current=Bo,i=Qt!==null&&Qt.next!==null,Ur=0,rn=Qt=Vt=null,Fo=!1,i)throw Error(n(300));return t}function Gc(){var t=Ra!==0;return Ra=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Vt.memoizedState=rn=t:rn=rn.next=t,rn}function Yn(){if(Qt===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var i=rn===null?Vt.memoizedState:rn.next;if(i!==null)rn=i,Qt=t;else{if(t===null)throw Error(n(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},rn===null?Vt.memoizedState=rn=t:rn=rn.next=t}return rn}function Pa(t,i){return typeof i=="function"?i(t):i}function Wc(t){var i=Yn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=Qt,u=l.baseQueue,m=a.pending;if(m!==null){if(u!==null){var w=u.next;u.next=m.next,m.next=w}l.baseQueue=u=m,a.pending=null}if(u!==null){m=u.next,l=l.baseState;var I=w=null,F=null,te=m;do{var _e=te.lane;if((Ur&_e)===_e)F!==null&&(F=F.next={lane:0,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),l=te.hasEagerState?te.eagerState:t(l,te.action);else{var ye={lane:_e,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null};F===null?(I=F=ye,w=l):F=F.next=ye,Vt.lanes|=_e,kr|=_e}te=te.next}while(te!==null&&te!==m);F===null?w=l:F.next=I,ni(l,i.memoizedState)||(Rn=!0),i.memoizedState=l,i.baseState=w,i.baseQueue=F,a.lastRenderedState=l}if(t=a.interleaved,t!==null){u=t;do m=u.lane,Vt.lanes|=m,kr|=m,u=u.next;while(u!==t)}else u===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Xc(t){var i=Yn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=a.dispatch,u=a.pending,m=i.memoizedState;if(u!==null){a.pending=null;var w=u=u.next;do m=t(m,w.action),w=w.next;while(w!==u);ni(m,i.memoizedState)||(Rn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,l]}function Tf(){}function Af(t,i){var a=Vt,l=Yn(),u=i(),m=!ni(l.memoizedState,u);if(m&&(l.memoizedState=u,Rn=!0),l=l.queue,qc(Pf.bind(null,a,l,t),[t]),l.getSnapshot!==i||m||rn!==null&&rn.memoizedState.tag&1){if(a.flags|=2048,Na(9,Rf.bind(null,a,l,u,i),void 0,null),sn===null)throw Error(n(349));(Ur&30)!==0||Cf(a,i,u)}return u}function Cf(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function Rf(t,i,a,l){i.value=a,i.getSnapshot=l,Nf(i)&&Lf(t)}function Pf(t,i,a){return a(function(){Nf(i)&&Lf(t)})}function Nf(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!ni(t,a)}catch{return!0}}function Lf(t){var i=Di(t,1);i!==null&&oi(i,t,1,-1)}function Df(t){var i=_i();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:t},i.queue=t,t=t.dispatch=nx.bind(null,Vt,t),[i.memoizedState,t]}function Na(t,i,a,l){return t={tag:t,create:i,destroy:a,deps:l,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,i.lastEffect=t)),t}function If(){return Yn().memoizedState}function Oo(t,i,a,l){var u=_i();Vt.flags|=t,u.memoizedState=Na(1|i,a,void 0,l===void 0?null:l)}function zo(t,i,a,l){var u=Yn();l=l===void 0?null:l;var m=void 0;if(Qt!==null){var w=Qt.memoizedState;if(m=w.destroy,l!==null&&jc(l,w.deps)){u.memoizedState=Na(i,a,m,l);return}}Vt.flags|=t,u.memoizedState=Na(1|i,a,m,l)}function Uf(t,i){return Oo(8390656,8,t,i)}function qc(t,i){return zo(2048,8,t,i)}function kf(t,i){return zo(4,2,t,i)}function Ff(t,i){return zo(4,4,t,i)}function Of(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function zf(t,i,a){return a=a!=null?a.concat([t]):null,zo(4,4,Of.bind(null,i,t),a)}function $c(){}function Bf(t,i){var a=Yn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&jc(i,l[1])?l[0]:(a.memoizedState=[t,i],t)}function Hf(t,i){var a=Yn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&jc(i,l[1])?l[0]:(t=t(),a.memoizedState=[t,i],t)}function jf(t,i,a){return(Ur&21)===0?(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=a):(ni(a,i)||(a=Sn(),Vt.lanes|=a,kr|=a,t.baseState=!0),i)}function ex(t,i){var a=Pt;Pt=a!==0&&4>a?a:4,t(!0);var l=Hc.transition;Hc.transition={};try{t(!1),i()}finally{Pt=a,Hc.transition=l}}function Vf(){return Yn().memoizedState}function tx(t,i,a){var l=dr(t);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Gf(t))Wf(i,a);else if(a=Sf(t,i,a,l),a!==null){var u=wn();oi(a,t,l,u),Xf(a,i,l)}}function nx(t,i,a){var l=dr(t),u={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Gf(t))Wf(i,u);else{var m=t.alternate;if(t.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var w=i.lastRenderedState,I=m(w,a);if(u.hasEagerState=!0,u.eagerState=I,ni(I,w)){var F=i.interleaved;F===null?(u.next=u,Uc(i)):(u.next=F.next,F.next=u),i.interleaved=u;return}}catch{}finally{}a=Sf(t,i,u,l),a!==null&&(u=wn(),oi(a,t,l,u),Xf(a,i,l))}}function Gf(t){var i=t.alternate;return t===Vt||i!==null&&i===Vt}function Wf(t,i){Ca=Fo=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function Xf(t,i,a){if((a&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Kl(t,a)}}var Bo={readContext:$n,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},ix={readContext:$n,useCallback:function(t,i){return _i().memoizedState=[t,i===void 0?null:i],t},useContext:$n,useEffect:Uf,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Oo(4194308,4,Of.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Oo(4194308,4,t,i)},useInsertionEffect:function(t,i){return Oo(4,2,t,i)},useMemo:function(t,i){var a=_i();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var l=_i();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=tx.bind(null,Vt,t),[l.memoizedState,t]},useRef:function(t){var i=_i();return t={current:t},i.memoizedState=t},useState:Df,useDebugValue:$c,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=Df(!1),i=t[0];return t=ex.bind(null,t[1]),_i().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var l=Vt,u=_i();if(Bt){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),sn===null)throw Error(n(349));(Ur&30)!==0||Cf(l,i,a)}u.memoizedState=a;var m={value:a,getSnapshot:i};return u.queue=m,Uf(Pf.bind(null,l,m,t),[t]),l.flags|=2048,Na(9,Rf.bind(null,l,m,a,i),void 0,null),a},useId:function(){var t=_i(),i=sn.identifierPrefix;if(Bt){var a=Li,l=Ni;a=(l&~(1<<32-ot(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ra++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=J0++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},rx={readContext:$n,useCallback:Bf,useContext:$n,useEffect:qc,useImperativeHandle:zf,useInsertionEffect:kf,useLayoutEffect:Ff,useMemo:Hf,useReducer:Wc,useRef:If,useState:function(){return Wc(Pa)},useDebugValue:$c,useDeferredValue:function(t){var i=Yn();return jf(i,Qt.memoizedState,t)},useTransition:function(){var t=Wc(Pa)[0],i=Yn().memoizedState;return[t,i]},useMutableSource:Tf,useSyncExternalStore:Af,useId:Vf,unstable_isNewReconciler:!1},sx={readContext:$n,useCallback:Bf,useContext:$n,useEffect:qc,useImperativeHandle:zf,useInsertionEffect:kf,useLayoutEffect:Ff,useMemo:Hf,useReducer:Xc,useRef:If,useState:function(){return Xc(Pa)},useDebugValue:$c,useDeferredValue:function(t){var i=Yn();return Qt===null?i.memoizedState=t:jf(i,Qt.memoizedState,t)},useTransition:function(){var t=Xc(Pa)[0],i=Yn().memoizedState;return[t,i]},useMutableSource:Tf,useSyncExternalStore:Af,useId:Vf,unstable_isNewReconciler:!1};function ri(t,i){if(t&&t.defaultProps){i=le({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function Yc(t,i,a,l){i=t.memoizedState,a=a(l,i),a=a==null?i:le({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ho={isMounted:function(t){return(t=t._reactInternals)?mi(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var l=wn(),u=dr(t),m=Ii(l,u);m.payload=i,a!=null&&(m.callback=a),i=or(t,m,u),i!==null&&(oi(i,t,u,l),Do(i,t,u))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var l=wn(),u=dr(t),m=Ii(l,u);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=or(t,m,u),i!==null&&(oi(i,t,u,l),Do(i,t,u))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=wn(),l=dr(t),u=Ii(a,l);u.tag=2,i!=null&&(u.callback=i),i=or(t,u,l),i!==null&&(oi(i,t,l,a),Do(i,t,l))}};function qf(t,i,a,l,u,m,w){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,m,w):i.prototype&&i.prototype.isPureReactComponent?!xa(a,l)||!xa(u,m):!0}function $f(t,i,a){var l=!1,u=rr,m=i.contextType;return typeof m=="object"&&m!==null?m=$n(m):(u=Cn(i)?Pr:fn.current,l=i.contextTypes,m=(l=l!=null)?ms(t,u):rr),i=new i(a,m),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ho,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=u,t.__reactInternalMemoizedMaskedChildContext=m),i}function Yf(t,i,a,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==t&&Ho.enqueueReplaceState(i,i.state,null)}function Kc(t,i,a,l){var u=t.stateNode;u.props=a,u.state=t.memoizedState,u.refs={},kc(t);var m=i.contextType;typeof m=="object"&&m!==null?u.context=$n(m):(m=Cn(i)?Pr:fn.current,u.context=ms(t,m)),u.state=t.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Yc(t,i,m,a),u.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&Ho.enqueueReplaceState(u,u.state,null),Io(t,a,u,l),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308)}function ws(t,i){try{var a="",l=i;do a+=fe(l),l=l.return;while(l);var u=a}catch(m){u=`
Error generating stack: `+m.message+`
`+m.stack}return{value:t,source:i,stack:u,digest:null}}function Zc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function Qc(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var ax=typeof WeakMap=="function"?WeakMap:Map;function Kf(t,i,a){a=Ii(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){$o||($o=!0,fu=l),Qc(t,i)},a}function Zf(t,i,a){a=Ii(-1,a),a.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var u=i.value;a.payload=function(){return l(u)},a.callback=function(){Qc(t,i)}}var m=t.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Qc(t,i),typeof l!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Qf(t,i,a){var l=t.pingCache;if(l===null){l=t.pingCache=new ax;var u=new Set;l.set(i,u)}else u=l.get(i),u===void 0&&(u=new Set,l.set(i,u));u.has(a)||(u.add(a),t=yx.bind(null,t,i,a),i.then(t,t))}function Jf(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function ep(t,i,a,l,u){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ii(-1,1),i.tag=2,or(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=u,t)}var ox=P.ReactCurrentOwner,Rn=!1;function Mn(t,i,a,l){i.child=t===null?yf(i,null,a,l):_s(i,t.child,a,l)}function tp(t,i,a,l,u){a=a.render;var m=i.ref;return Ss(i,u),l=Vc(t,i,a,l,m,u),a=Gc(),t!==null&&!Rn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~u,Ui(t,i,u)):(Bt&&a&&Tc(i),i.flags|=1,Mn(t,i,l,u),i.child)}function np(t,i,a,l,u){if(t===null){var m=a.type;return typeof m=="function"&&!yu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,ip(t,i,m,l,u)):(t=el(a.type,null,l,i,i.mode,u),t.ref=i.ref,t.return=i,i.child=t)}if(m=t.child,(t.lanes&u)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:xa,a(w,l)&&t.ref===i.ref)return Ui(t,i,u)}return i.flags|=1,t=fr(m,l),t.ref=i.ref,t.return=i,i.child=t}function ip(t,i,a,l,u){if(t!==null){var m=t.memoizedProps;if(xa(m,l)&&t.ref===i.ref)if(Rn=!1,i.pendingProps=l=m,(t.lanes&u)!==0)(t.flags&131072)!==0&&(Rn=!0);else return i.lanes=t.lanes,Ui(t,i,u)}return Jc(t,i,a,l,u)}function rp(t,i,a){var l=i.pendingProps,u=l.children,m=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Es,Bn),Bn|=a;else{if((a&1073741824)===0)return t=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ut(Es,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=m!==null?m.baseLanes:a,Ut(Es,Bn),Bn|=l}else m!==null?(l=m.baseLanes|a,i.memoizedState=null):l=a,Ut(Es,Bn),Bn|=l;return Mn(t,i,u,a),i.child}function sp(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Jc(t,i,a,l,u){var m=Cn(a)?Pr:fn.current;return m=ms(i,m),Ss(i,u),a=Vc(t,i,a,l,m,u),l=Gc(),t!==null&&!Rn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~u,Ui(t,i,u)):(Bt&&l&&Tc(i),i.flags|=1,Mn(t,i,a,u),i.child)}function ap(t,i,a,l,u){if(Cn(a)){var m=!0;Eo(i)}else m=!1;if(Ss(i,u),i.stateNode===null)Vo(t,i),$f(i,a,l),Kc(i,a,l,u),l=!0;else if(t===null){var w=i.stateNode,I=i.memoizedProps;w.props=I;var F=w.context,te=a.contextType;typeof te=="object"&&te!==null?te=$n(te):(te=Cn(a)?Pr:fn.current,te=ms(i,te));var _e=a.getDerivedStateFromProps,ye=typeof _e=="function"||typeof w.getSnapshotBeforeUpdate=="function";ye||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(I!==l||F!==te)&&Yf(i,w,l,te),ar=!1;var ve=i.memoizedState;w.state=ve,Io(i,l,w,u),F=i.memoizedState,I!==l||ve!==F||An.current||ar?(typeof _e=="function"&&(Yc(i,a,_e,l),F=i.memoizedState),(I=ar||qf(i,a,I,l,ve,F,te))?(ye||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=F),w.props=l,w.state=F,w.context=te,l=I):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{w=i.stateNode,Mf(t,i),I=i.memoizedProps,te=i.type===i.elementType?I:ri(i.type,I),w.props=te,ye=i.pendingProps,ve=w.context,F=a.contextType,typeof F=="object"&&F!==null?F=$n(F):(F=Cn(a)?Pr:fn.current,F=ms(i,F));var Ie=a.getDerivedStateFromProps;(_e=typeof Ie=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(I!==ye||ve!==F)&&Yf(i,w,l,F),ar=!1,ve=i.memoizedState,w.state=ve,Io(i,l,w,u);var Be=i.memoizedState;I!==ye||ve!==Be||An.current||ar?(typeof Ie=="function"&&(Yc(i,a,Ie,l),Be=i.memoizedState),(te=ar||qf(i,a,te,l,ve,Be,F)||!1)?(_e||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(l,Be,F),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(l,Be,F)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||I===t.memoizedProps&&ve===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&ve===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=Be),w.props=l,w.state=Be,w.context=F,l=te):(typeof w.componentDidUpdate!="function"||I===t.memoizedProps&&ve===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&ve===t.memoizedState||(i.flags|=1024),l=!1)}return eu(t,i,a,l,m,u)}function eu(t,i,a,l,u,m){sp(t,i);var w=(i.flags&128)!==0;if(!l&&!w)return u&&df(i,a,!1),Ui(t,i,m);l=i.stateNode,ox.current=i;var I=w&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&w?(i.child=_s(i,t.child,null,m),i.child=_s(i,null,I,m)):Mn(t,i,I,m),i.memoizedState=l.state,u&&df(i,a,!0),i.child}function op(t){var i=t.stateNode;i.pendingContext?cf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&cf(t,i.context,!1),Fc(t,i.containerInfo)}function lp(t,i,a,l,u){return vs(),Pc(u),i.flags|=256,Mn(t,i,a,l),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(t){return{baseLanes:t,cachePool:null,transitions:null}}function cp(t,i,a){var l=i.pendingProps,u=jt.current,m=!1,w=(i.flags&128)!==0,I;if((I=w)||(I=t!==null&&t.memoizedState===null?!1:(u&2)!==0),I?(m=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(u|=1),Ut(jt,u&1),t===null)return Rc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=l.children,t=l.fallback,m?(l=i.mode,m=i.child,w={mode:"hidden",children:w},(l&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=tl(w,l,0,null),t=Br(t,l,a,null),m.return=i,t.return=i,m.sibling=t,i.child=m,i.child.memoizedState=nu(a),i.memoizedState=tu,t):iu(i,w));if(u=t.memoizedState,u!==null&&(I=u.dehydrated,I!==null))return lx(t,i,w,l,I,u,a);if(m){m=l.fallback,w=i.mode,u=t.child,I=u.sibling;var F={mode:"hidden",children:l.children};return(w&1)===0&&i.child!==u?(l=i.child,l.childLanes=0,l.pendingProps=F,i.deletions=null):(l=fr(u,F),l.subtreeFlags=u.subtreeFlags&14680064),I!==null?m=fr(I,m):(m=Br(m,w,a,null),m.flags|=2),m.return=i,l.return=i,l.sibling=m,i.child=l,l=m,m=i.child,w=t.child.memoizedState,w=w===null?nu(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=t.childLanes&~a,i.memoizedState=tu,l}return m=t.child,t=m.sibling,l=fr(m,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=l,i.memoizedState=null,l}function iu(t,i){return i=tl({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function jo(t,i,a,l){return l!==null&&Pc(l),_s(i,t.child,null,a),t=iu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function lx(t,i,a,l,u,m,w){if(a)return i.flags&256?(i.flags&=-257,l=Zc(Error(n(422))),jo(t,i,w,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(m=l.fallback,u=i.mode,l=tl({mode:"visible",children:l.children},u,0,null),m=Br(m,u,w,null),m.flags|=2,l.return=i,m.return=i,l.sibling=m,i.child=l,(i.mode&1)!==0&&_s(i,t.child,null,w),i.child.memoizedState=nu(w),i.memoizedState=tu,m);if((i.mode&1)===0)return jo(t,i,w,null);if(u.data==="$!"){if(l=u.nextSibling&&u.nextSibling.dataset,l)var I=l.dgst;return l=I,m=Error(n(419)),l=Zc(m,l,void 0),jo(t,i,w,l)}if(I=(w&t.childLanes)!==0,Rn||I){if(l=sn,l!==null){switch(w&-w){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=(u&(l.suspendedLanes|w))!==0?0:u,u!==0&&u!==m.retryLane&&(m.retryLane=u,Di(t,u),oi(l,t,u,-1))}return _u(),l=Zc(Error(n(421))),jo(t,i,w,l)}return u.data==="$?"?(i.flags|=128,i.child=t.child,i=Sx.bind(null,t),u._reactRetry=i,null):(t=m.treeContext,zn=nr(u.nextSibling),On=i,Bt=!0,ii=null,t!==null&&(Xn[qn++]=Ni,Xn[qn++]=Li,Xn[qn++]=Nr,Ni=t.id,Li=t.overflow,Nr=i),i=iu(i,l.children),i.flags|=4096,i)}function up(t,i,a){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Ic(t.return,i,a)}function ru(t,i,a,l,u){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:u}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=a,m.tailMode=u)}function dp(t,i,a){var l=i.pendingProps,u=l.revealOrder,m=l.tail;if(Mn(t,i,l.children,a),l=jt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&up(t,a,i);else if(t.tag===19)up(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Ut(jt,l),(i.mode&1)===0)i.memoizedState=null;else switch(u){case"forwards":for(a=i.child,u=null;a!==null;)t=a.alternate,t!==null&&Uo(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=i.child,i.child=null):(u=a.sibling,a.sibling=null),ru(i,!1,u,a,m);break;case"backwards":for(a=null,u=i.child,i.child=null;u!==null;){if(t=u.alternate,t!==null&&Uo(t)===null){i.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}ru(i,!0,a,null,m);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Vo(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ui(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=fr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=fr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function cx(t,i,a){switch(i.tag){case 3:op(i),vs();break;case 5:Ef(i);break;case 1:Cn(i.type)&&Eo(i);break;case 4:Fc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,u=i.memoizedProps.value;Ut(No,l._currentValue),l._currentValue=u;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ut(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?cp(t,i,a):(Ut(jt,jt.current&1),t=Ui(t,i,a),t!==null?t.sibling:null);Ut(jt,jt.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(t.flags&128)!==0){if(l)return dp(t,i,a);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ut(jt,jt.current),l)break;return null;case 22:case 23:return i.lanes=0,rp(t,i,a)}return Ui(t,i,a)}var hp,su,fp,pp;hp=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},su=function(){},fp=function(t,i,a,l){var u=t.memoizedProps;if(u!==l){t=i.stateNode,Ir(vi.current);var m=null;switch(a){case"input":u=W(t,u),l=W(t,l),m=[];break;case"select":u=le({},u,{value:void 0}),l=le({},l,{value:void 0}),m=[];break;case"textarea":u=T(t,u),l=T(t,l),m=[];break;default:typeof u.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=Mo)}mt(a,l);var w;a=null;for(te in u)if(!l.hasOwnProperty(te)&&u.hasOwnProperty(te)&&u[te]!=null)if(te==="style"){var I=u[te];for(w in I)I.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else te!=="dangerouslySetInnerHTML"&&te!=="children"&&te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&te!=="autoFocus"&&(o.hasOwnProperty(te)?m||(m=[]):(m=m||[]).push(te,null));for(te in l){var F=l[te];if(I=u!=null?u[te]:void 0,l.hasOwnProperty(te)&&F!==I&&(F!=null||I!=null))if(te==="style")if(I){for(w in I)!I.hasOwnProperty(w)||F&&F.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in F)F.hasOwnProperty(w)&&I[w]!==F[w]&&(a||(a={}),a[w]=F[w])}else a||(m||(m=[]),m.push(te,a)),a=F;else te==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,I=I?I.__html:void 0,F!=null&&I!==F&&(m=m||[]).push(te,F)):te==="children"?typeof F!="string"&&typeof F!="number"||(m=m||[]).push(te,""+F):te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&(o.hasOwnProperty(te)?(F!=null&&te==="onScroll"&&Ot("scroll",t),m||I===F||(m=[])):(m=m||[]).push(te,F))}a&&(m=m||[]).push("style",a);var te=m;(i.updateQueue=te)&&(i.flags|=4)}},pp=function(t,i,a,l){a!==l&&(i.flags|=4)};function La(t,i){if(!Bt)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function mn(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(i)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags&14680064,l|=u.flags&14680064,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=l,t.childLanes=a,i}function ux(t,i,a){var l=i.pendingProps;switch(Ac(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(i),null;case 1:return Cn(i.type)&&bo(),mn(i),null;case 3:return l=i.stateNode,Ms(),zt(An),zt(fn),Bc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(Ro(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(gu(ii),ii=null))),su(t,i),mn(i),null;case 5:Oc(i);var u=Ir(Aa.current);if(a=i.type,t!==null&&i.stateNode!=null)fp(t,i,a,l,u),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return mn(i),null}if(t=Ir(vi.current),Ro(i)){l=i.stateNode,a=i.type;var m=i.memoizedProps;switch(l[xi]=i,l[Ma]=m,t=(i.mode&1)!==0,a){case"dialog":Ot("cancel",l),Ot("close",l);break;case"iframe":case"object":case"embed":Ot("load",l);break;case"video":case"audio":for(u=0;u<_a.length;u++)Ot(_a[u],l);break;case"source":Ot("error",l);break;case"img":case"image":case"link":Ot("error",l),Ot("load",l);break;case"details":Ot("toggle",l);break;case"input":Xt(l,m),Ot("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!m.multiple},Ot("invalid",l);break;case"textarea":$(l,m),Ot("invalid",l)}mt(a,m),u=null;for(var w in m)if(m.hasOwnProperty(w)){var I=m[w];w==="children"?typeof I=="string"?l.textContent!==I&&(m.suppressHydrationWarning!==!0&&So(l.textContent,I,t),u=["children",I]):typeof I=="number"&&l.textContent!==""+I&&(m.suppressHydrationWarning!==!0&&So(l.textContent,I,t),u=["children",""+I]):o.hasOwnProperty(w)&&I!=null&&w==="onScroll"&&Ot("scroll",l)}switch(a){case"input":Tt(l),Ke(l,m,!0);break;case"textarea":Tt(l),xe(l);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(l.onclick=Mo)}l=u,i.updateQueue=l,l!==null&&(i.flags|=4)}else{w=u.nodeType===9?u:u.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=pe(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=w.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=w.createElement(a,{is:l.is}):(t=w.createElement(a),a==="select"&&(w=t,l.multiple?w.multiple=!0:l.size&&(w.size=l.size))):t=w.createElementNS(t,a),t[xi]=i,t[Ma]=l,hp(t,i,!1,!1),i.stateNode=t;e:{switch(w=rt(a,l),a){case"dialog":Ot("cancel",t),Ot("close",t),u=l;break;case"iframe":case"object":case"embed":Ot("load",t),u=l;break;case"video":case"audio":for(u=0;u<_a.length;u++)Ot(_a[u],t);u=l;break;case"source":Ot("error",t),u=l;break;case"img":case"image":case"link":Ot("error",t),Ot("load",t),u=l;break;case"details":Ot("toggle",t),u=l;break;case"input":Xt(t,l),u=W(t,l),Ot("invalid",t);break;case"option":u=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},u=le({},l,{value:void 0}),Ot("invalid",t);break;case"textarea":$(t,l),u=T(t,l),Ot("invalid",t);break;default:u=l}mt(a,u),I=u;for(m in I)if(I.hasOwnProperty(m)){var F=I[m];m==="style"?et(t,F):m==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,F!=null&&Ue(t,F)):m==="children"?typeof F=="string"?(a!=="textarea"||F!=="")&&ft(t,F):typeof F=="number"&&ft(t,""+F):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?F!=null&&m==="onScroll"&&Ot("scroll",t):F!=null&&D(t,m,F,w))}switch(a){case"input":Tt(t),Ke(t,l,!1);break;case"textarea":Tt(t),xe(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Te(l.value));break;case"select":t.multiple=!!l.multiple,m=l.value,m!=null?L(t,!!l.multiple,m,!1):l.defaultValue!=null&&L(t,!!l.multiple,l.defaultValue,!0);break;default:typeof u.onClick=="function"&&(t.onclick=Mo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return mn(i),null;case 6:if(t&&i.stateNode!=null)pp(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(a=Ir(Aa.current),Ir(vi.current),Ro(i)){if(l=i.stateNode,a=i.memoizedProps,l[xi]=i,(m=l.nodeValue!==a)&&(t=On,t!==null))switch(t.tag){case 3:So(l.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&So(l.nodeValue,a,(t.mode&1)!==0)}m&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[xi]=i,i.stateNode=l}return mn(i),null;case 13:if(zt(jt),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Bt&&zn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)xf(),vs(),i.flags|=98560,m=!1;else if(m=Ro(i),l!==null&&l.dehydrated!==null){if(t===null){if(!m)throw Error(n(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(n(317));m[xi]=i}else vs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;mn(i),m=!1}else ii!==null&&(gu(ii),ii=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(jt.current&1)!==0?Jt===0&&(Jt=3):_u())),i.updateQueue!==null&&(i.flags|=4),mn(i),null);case 4:return Ms(),su(t,i),t===null&&ya(i.stateNode.containerInfo),mn(i),null;case 10:return Dc(i.type._context),mn(i),null;case 17:return Cn(i.type)&&bo(),mn(i),null;case 19:if(zt(jt),m=i.memoizedState,m===null)return mn(i),null;if(l=(i.flags&128)!==0,w=m.rendering,w===null)if(l)La(m,!1);else{if(Jt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(w=Uo(t),w!==null){for(i.flags|=128,La(m,!1),l=w.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)m=a,t=l,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=t,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,t=w.dependencies,m.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Ut(jt,jt.current&1|2),i.child}t=t.sibling}m.tail!==null&&we()>Ts&&(i.flags|=128,l=!0,La(m,!1),i.lanes=4194304)}else{if(!l)if(t=Uo(w),t!==null){if(i.flags|=128,l=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),La(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!Bt)return mn(i),null}else 2*we()-m.renderingStartTime>Ts&&a!==1073741824&&(i.flags|=128,l=!0,La(m,!1),i.lanes=4194304);m.isBackwards?(w.sibling=i.child,i.child=w):(a=m.last,a!==null?a.sibling=w:i.child=w,m.last=w)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=we(),i.sibling=null,a=jt.current,Ut(jt,l?a&1|2:a&1),i):(mn(i),null);case 22:case 23:return vu(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(mn(i),i.subtreeFlags&6&&(i.flags|=8192)):mn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function dx(t,i){switch(Ac(i),i.tag){case 1:return Cn(i.type)&&bo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Ms(),zt(An),zt(fn),Bc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Oc(i),null;case 13:if(zt(jt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));vs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return zt(jt),null;case 4:return Ms(),null;case 10:return Dc(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var Go=!1,gn=!1,hx=typeof WeakSet=="function"?WeakSet:Set,ke=null;function bs(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Gt(t,i,l)}else a.current=null}function au(t,i,a){try{a()}catch(l){Gt(t,i,l)}}var mp=!1;function fx(t,i){if(vc=co,t=Xh(),uc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,I=-1,F=-1,te=0,_e=0,ye=t,ve=null;t:for(;;){for(var Ie;ye!==a||u!==0&&ye.nodeType!==3||(I=w+u),ye!==m||l!==0&&ye.nodeType!==3||(F=w+l),ye.nodeType===3&&(w+=ye.nodeValue.length),(Ie=ye.firstChild)!==null;)ve=ye,ye=Ie;for(;;){if(ye===t)break t;if(ve===a&&++te===u&&(I=w),ve===m&&++_e===l&&(F=w),(Ie=ye.nextSibling)!==null)break;ye=ve,ve=ye.parentNode}ye=Ie}a=I===-1||F===-1?null:{start:I,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(_c={focusedElem:t,selectionRange:a},co=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var Ve=Be.memoizedProps,Wt=Be.memoizedState,K=i.stateNode,V=K.getSnapshotBeforeUpdate(i.elementType===i.type?Ve:ri(i.type,Ve),Wt);K.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var Z=i.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(be){Gt(i,i.return,be)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return Be=mp,mp=!1,Be}function Da(t,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var u=l=l.next;do{if((u.tag&t)===t){var m=u.destroy;u.destroy=void 0,m!==void 0&&au(i,a,m)}u=u.next}while(u!==l)}}function Wo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function ou(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function gp(t){var i=t.alternate;i!==null&&(t.alternate=null,gp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[xi],delete i[Ma],delete i[wc],delete i[Y0],delete i[K0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function xp(t){return t.tag===5||t.tag===3||t.tag===4}function vp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||xp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function lu(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Mo));else if(l!==4&&(t=t.child,t!==null))for(lu(t,i,a),t=t.sibling;t!==null;)lu(t,i,a),t=t.sibling}function cu(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(cu(t,i,a),t=t.sibling;t!==null;)cu(t,i,a),t=t.sibling}var ln=null,si=!1;function lr(t,i,a){for(a=a.child;a!==null;)_p(t,i,a),a=a.sibling}function _p(t,i,a){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(At,a)}catch{}switch(a.tag){case 5:gn||bs(a,i);case 6:var l=ln,u=si;ln=null,lr(t,i,a),ln=l,si=u,ln!==null&&(si?(t=ln,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):ln.removeChild(a.stateNode));break;case 18:ln!==null&&(si?(t=ln,a=a.stateNode,t.nodeType===8?Mc(t.parentNode,a):t.nodeType===1&&Mc(t,a),da(t)):Mc(ln,a.stateNode));break;case 4:l=ln,u=si,ln=a.stateNode.containerInfo,si=!0,lr(t,i,a),ln=l,si=u;break;case 0:case 11:case 14:case 15:if(!gn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){u=l=l.next;do{var m=u,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&au(a,i,w),u=u.next}while(u!==l)}lr(t,i,a);break;case 1:if(!gn&&(bs(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(I){Gt(a,i,I)}lr(t,i,a);break;case 21:lr(t,i,a);break;case 22:a.mode&1?(gn=(l=gn)||a.memoizedState!==null,lr(t,i,a),gn=l):lr(t,i,a);break;default:lr(t,i,a)}}function yp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new hx),i.forEach(function(l){var u=Mx.bind(null,t,l);a.has(l)||(a.add(l),l.then(u,u))})}}function ai(t,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var u=a[l];try{var m=t,w=i,I=w;e:for(;I!==null;){switch(I.tag){case 5:ln=I.stateNode,si=!1;break e;case 3:ln=I.stateNode.containerInfo,si=!0;break e;case 4:ln=I.stateNode.containerInfo,si=!0;break e}I=I.return}if(ln===null)throw Error(n(160));_p(m,w,u),ln=null,si=!1;var F=u.alternate;F!==null&&(F.return=null),u.return=null}catch(te){Gt(u,i,te)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Sp(i,t),i=i.sibling}function Sp(t,i){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ai(i,t),yi(t),l&4){try{Da(3,t,t.return),Wo(3,t)}catch(Ve){Gt(t,t.return,Ve)}try{Da(5,t,t.return)}catch(Ve){Gt(t,t.return,Ve)}}break;case 1:ai(i,t),yi(t),l&512&&a!==null&&bs(a,a.return);break;case 5:if(ai(i,t),yi(t),l&512&&a!==null&&bs(a,a.return),t.flags&32){var u=t.stateNode;try{ft(u,"")}catch(Ve){Gt(t,t.return,Ve)}}if(l&4&&(u=t.stateNode,u!=null)){var m=t.memoizedProps,w=a!==null?a.memoizedProps:m,I=t.type,F=t.updateQueue;if(t.updateQueue=null,F!==null)try{I==="input"&&m.type==="radio"&&m.name!=null&&ht(u,m),rt(I,w);var te=rt(I,m);for(w=0;w<F.length;w+=2){var _e=F[w],ye=F[w+1];_e==="style"?et(u,ye):_e==="dangerouslySetInnerHTML"?Ue(u,ye):_e==="children"?ft(u,ye):D(u,_e,ye,te)}switch(I){case"input":ct(u,m);break;case"textarea":he(u,m);break;case"select":var ve=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!m.multiple;var Ie=m.value;Ie!=null?L(u,!!m.multiple,Ie,!1):ve!==!!m.multiple&&(m.defaultValue!=null?L(u,!!m.multiple,m.defaultValue,!0):L(u,!!m.multiple,m.multiple?[]:"",!1))}u[Ma]=m}catch(Ve){Gt(t,t.return,Ve)}}break;case 6:if(ai(i,t),yi(t),l&4){if(t.stateNode===null)throw Error(n(162));u=t.stateNode,m=t.memoizedProps;try{u.nodeValue=m}catch(Ve){Gt(t,t.return,Ve)}}break;case 3:if(ai(i,t),yi(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{da(i.containerInfo)}catch(Ve){Gt(t,t.return,Ve)}break;case 4:ai(i,t),yi(t);break;case 13:ai(i,t),yi(t),u=t.child,u.flags&8192&&(m=u.memoizedState!==null,u.stateNode.isHidden=m,!m||u.alternate!==null&&u.alternate.memoizedState!==null||(hu=we())),l&4&&yp(t);break;case 22:if(_e=a!==null&&a.memoizedState!==null,t.mode&1?(gn=(te=gn)||_e,ai(i,t),gn=te):ai(i,t),yi(t),l&8192){if(te=t.memoizedState!==null,(t.stateNode.isHidden=te)&&!_e&&(t.mode&1)!==0)for(ke=t,_e=t.child;_e!==null;){for(ye=ke=_e;ke!==null;){switch(ve=ke,Ie=ve.child,ve.tag){case 0:case 11:case 14:case 15:Da(4,ve,ve.return);break;case 1:bs(ve,ve.return);var Be=ve.stateNode;if(typeof Be.componentWillUnmount=="function"){l=ve,a=ve.return;try{i=l,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(Ve){Gt(l,a,Ve)}}break;case 5:bs(ve,ve.return);break;case 22:if(ve.memoizedState!==null){bp(ye);continue}}Ie!==null?(Ie.return=ve,ke=Ie):bp(ye)}_e=_e.sibling}e:for(_e=null,ye=t;;){if(ye.tag===5){if(_e===null){_e=ye;try{u=ye.stateNode,te?(m=u.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(I=ye.stateNode,F=ye.memoizedProps.style,w=F!=null&&F.hasOwnProperty("display")?F.display:null,I.style.display=Je("display",w))}catch(Ve){Gt(t,t.return,Ve)}}}else if(ye.tag===6){if(_e===null)try{ye.stateNode.nodeValue=te?"":ye.memoizedProps}catch(Ve){Gt(t,t.return,Ve)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===t)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===t)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===t)break e;_e===ye&&(_e=null),ye=ye.return}_e===ye&&(_e=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:ai(i,t),yi(t),l&4&&yp(t);break;case 21:break;default:ai(i,t),yi(t)}}function yi(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(xp(a)){var l=a;break e}a=a.return}throw Error(n(160))}switch(l.tag){case 5:var u=l.stateNode;l.flags&32&&(ft(u,""),l.flags&=-33);var m=vp(t);cu(t,m,u);break;case 3:case 4:var w=l.stateNode.containerInfo,I=vp(t);lu(t,I,w);break;default:throw Error(n(161))}}catch(F){Gt(t,t.return,F)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function px(t,i,a){ke=t,Mp(t)}function Mp(t,i,a){for(var l=(t.mode&1)!==0;ke!==null;){var u=ke,m=u.child;if(u.tag===22&&l){var w=u.memoizedState!==null||Go;if(!w){var I=u.alternate,F=I!==null&&I.memoizedState!==null||gn;I=Go;var te=gn;if(Go=w,(gn=F)&&!te)for(ke=u;ke!==null;)w=ke,F=w.child,w.tag===22&&w.memoizedState!==null?Ep(u):F!==null?(F.return=w,ke=F):Ep(u);for(;m!==null;)ke=m,Mp(m),m=m.sibling;ke=u,Go=I,gn=te}wp(t)}else(u.subtreeFlags&8772)!==0&&m!==null?(m.return=u,ke=m):wp(t)}}function wp(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:gn||Wo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!gn)if(a===null)l.componentDidMount();else{var u=i.elementType===i.type?a.memoizedProps:ri(i.type,a.memoizedProps);l.componentDidUpdate(u,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&bf(i,m,l);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}bf(i,w,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var F=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":F.autoFocus&&a.focus();break;case"img":F.src&&(a.src=F.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var te=i.alternate;if(te!==null){var _e=te.memoizedState;if(_e!==null){var ye=_e.dehydrated;ye!==null&&da(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}gn||i.flags&512&&ou(i)}catch(ve){Gt(i,i.return,ve)}}if(i===t){ke=null;break}if(a=i.sibling,a!==null){a.return=i.return,ke=a;break}ke=i.return}}function bp(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ke=a;break}ke=i.return}}function Ep(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Wo(4,i)}catch(F){Gt(i,a,F)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var u=i.return;try{l.componentDidMount()}catch(F){Gt(i,u,F)}}var m=i.return;try{ou(i)}catch(F){Gt(i,m,F)}break;case 5:var w=i.return;try{ou(i)}catch(F){Gt(i,w,F)}}}catch(F){Gt(i,i.return,F)}if(i===t){ke=null;break}var I=i.sibling;if(I!==null){I.return=i.return,ke=I;break}ke=i.return}}var mx=Math.ceil,Xo=P.ReactCurrentDispatcher,uu=P.ReactCurrentOwner,Kn=P.ReactCurrentBatchConfig,St=0,sn=null,qt=null,cn=0,Bn=0,Es=ir(0),Jt=0,Ia=null,kr=0,qo=0,du=0,Ua=null,Pn=null,hu=0,Ts=1/0,ki=null,$o=!1,fu=null,cr=null,Yo=!1,ur=null,Ko=0,ka=0,pu=null,Zo=-1,Qo=0;function wn(){return(St&6)!==0?we():Zo!==-1?Zo:Zo=we()}function dr(t){return(t.mode&1)===0?1:(St&2)!==0&&cn!==0?cn&-cn:Q0.transition!==null?(Qo===0&&(Qo=Sn()),Qo):(t=Pt,t!==0||(t=window.event,t=t===void 0?16:Th(t.type)),t)}function oi(t,i,a,l){if(50<ka)throw ka=0,pu=null,Error(n(185));Tn(t,a,l),((St&2)===0||t!==sn)&&(t===sn&&((St&2)===0&&(qo|=a),Jt===4&&hr(t,cn)),Nn(t,l),a===1&&St===0&&(i.mode&1)===0&&(Ts=we()+500,To&&sr()))}function Nn(t,i){var a=t.callbackNode;Gn(t,i);var l=gi(t,t===sn?cn:0);if(l===0)a!==null&&re(a),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(a!=null&&re(a),i===1)t.tag===0?Z0(Ap.bind(null,t)):hf(Ap.bind(null,t)),q0(function(){(St&6)===0&&sr()}),a=null;else{switch(vh(l)){case 1:a=je;break;case 4:a=tt;break;case 16:a=it;break;case 536870912:a=_t;break;default:a=it}a=Up(a,Tp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function Tp(t,i){if(Zo=-1,Qo=0,(St&6)!==0)throw Error(n(327));var a=t.callbackNode;if(As()&&t.callbackNode!==a)return null;var l=gi(t,t===sn?cn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Jo(t,l);else{i=l;var u=St;St|=2;var m=Rp();(sn!==t||cn!==i)&&(ki=null,Ts=we()+500,Or(t,i));do try{vx();break}catch(I){Cp(t,I)}while(!0);Lc(),Xo.current=m,St=u,qt!==null?i=0:(sn=null,cn=0,i=Jt)}if(i!==0){if(i===2&&(u=Ci(t),u!==0&&(l=u,i=mu(t,u))),i===1)throw a=Ia,Or(t,0),hr(t,l),Nn(t,we()),a;if(i===6)hr(t,l);else{if(u=t.current.alternate,(l&30)===0&&!gx(u)&&(i=Jo(t,l),i===2&&(m=Ci(t),m!==0&&(l=m,i=mu(t,m))),i===1))throw a=Ia,Or(t,0),hr(t,l),Nn(t,we()),a;switch(t.finishedWork=u,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:zr(t,Pn,ki);break;case 3:if(hr(t,l),(l&130023424)===l&&(i=hu+500-we(),10<i)){if(gi(t,0)!==0)break;if(u=t.suspendedLanes,(u&l)!==l){wn(),t.pingedLanes|=t.suspendedLanes&u;break}t.timeoutHandle=Sc(zr.bind(null,t,Pn,ki),i);break}zr(t,Pn,ki);break;case 4:if(hr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,u=-1;0<l;){var w=31-ot(l);m=1<<w,w=i[w],w>u&&(u=w),l&=~m}if(l=u,l=we()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*mx(l/1960))-l,10<l){t.timeoutHandle=Sc(zr.bind(null,t,Pn,ki),l);break}zr(t,Pn,ki);break;case 5:zr(t,Pn,ki);break;default:throw Error(n(329))}}}return Nn(t,we()),t.callbackNode===a?Tp.bind(null,t):null}function mu(t,i){var a=Ua;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=Jo(t,i),t!==2&&(i=Pn,Pn=a,i!==null&&gu(i)),t}function gu(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function gx(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var u=a[l],m=u.getSnapshot;u=u.value;try{if(!ni(m(),u))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function hr(t,i){for(i&=~du,i&=~qo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-ot(i),l=1<<a;t[a]=-1,i&=~l}}function Ap(t){if((St&6)!==0)throw Error(n(327));As();var i=gi(t,0);if((i&1)===0)return Nn(t,we()),null;var a=Jo(t,i);if(t.tag!==0&&a===2){var l=Ci(t);l!==0&&(i=l,a=mu(t,l))}if(a===1)throw a=Ia,Or(t,0),hr(t,i),Nn(t,we()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,zr(t,Pn,ki),Nn(t,we()),null}function xu(t,i){var a=St;St|=1;try{return t(i)}finally{St=a,St===0&&(Ts=we()+500,To&&sr())}}function Fr(t){ur!==null&&ur.tag===0&&(St&6)===0&&As();var i=St;St|=1;var a=Kn.transition,l=Pt;try{if(Kn.transition=null,Pt=1,t)return t()}finally{Pt=l,Kn.transition=a,St=i,(St&6)===0&&sr()}}function vu(){Bn=Es.current,zt(Es)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,X0(a)),qt!==null)for(a=qt.return;a!==null;){var l=a;switch(Ac(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&bo();break;case 3:Ms(),zt(An),zt(fn),Bc();break;case 5:Oc(l);break;case 4:Ms();break;case 13:zt(jt);break;case 19:zt(jt);break;case 10:Dc(l.type._context);break;case 22:case 23:vu()}a=a.return}if(sn=t,qt=t=fr(t.current,null),cn=Bn=i,Jt=0,Ia=null,du=qo=kr=0,Pn=Ua=null,Dr!==null){for(i=0;i<Dr.length;i++)if(a=Dr[i],l=a.interleaved,l!==null){a.interleaved=null;var u=l.next,m=a.pending;if(m!==null){var w=m.next;m.next=u,l.next=w}a.pending=l}Dr=null}return t}function Cp(t,i){do{var a=qt;try{if(Lc(),ko.current=Bo,Fo){for(var l=Vt.memoizedState;l!==null;){var u=l.queue;u!==null&&(u.pending=null),l=l.next}Fo=!1}if(Ur=0,rn=Qt=Vt=null,Ca=!1,Ra=0,uu.current=null,a===null||a.return===null){Jt=1,Ia=i,qt=null;break}e:{var m=t,w=a.return,I=a,F=i;if(i=cn,I.flags|=32768,F!==null&&typeof F=="object"&&typeof F.then=="function"){var te=F,_e=I,ye=_e.tag;if((_e.mode&1)===0&&(ye===0||ye===11||ye===15)){var ve=_e.alternate;ve?(_e.updateQueue=ve.updateQueue,_e.memoizedState=ve.memoizedState,_e.lanes=ve.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Ie=Jf(w);if(Ie!==null){Ie.flags&=-257,ep(Ie,w,I,m,i),Ie.mode&1&&Qf(m,te,i),i=Ie,F=te;var Be=i.updateQueue;if(Be===null){var Ve=new Set;Ve.add(F),i.updateQueue=Ve}else Be.add(F);break e}else{if((i&1)===0){Qf(m,te,i),_u();break e}F=Error(n(426))}}else if(Bt&&I.mode&1){var Wt=Jf(w);if(Wt!==null){(Wt.flags&65536)===0&&(Wt.flags|=256),ep(Wt,w,I,m,i),Pc(ws(F,I));break e}}m=F=ws(F,I),Jt!==4&&(Jt=2),Ua===null?Ua=[m]:Ua.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var K=Kf(m,F,i);wf(m,K);break e;case 1:I=F;var V=m.type,Z=m.stateNode;if((m.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(cr===null||!cr.has(Z)))){m.flags|=65536,i&=-i,m.lanes|=i;var be=Zf(m,I,i);wf(m,be);break e}}m=m.return}while(m!==null)}Np(a)}catch(Xe){i=Xe,qt===a&&a!==null&&(qt=a=a.return);continue}break}while(!0)}function Rp(){var t=Xo.current;return Xo.current=Bo,t===null?Bo:t}function _u(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),sn===null||(kr&268435455)===0&&(qo&268435455)===0||hr(sn,cn)}function Jo(t,i){var a=St;St|=2;var l=Rp();(sn!==t||cn!==i)&&(ki=null,Or(t,i));do try{xx();break}catch(u){Cp(t,u)}while(!0);if(Lc(),St=a,Xo.current=l,qt!==null)throw Error(n(261));return sn=null,cn=0,Jt}function xx(){for(;qt!==null;)Pp(qt)}function vx(){for(;qt!==null&&!q();)Pp(qt)}function Pp(t){var i=Ip(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?Np(t):qt=i,uu.current=null}function Np(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=ux(a,i,Bn),a!==null){qt=a;return}}else{if(a=dx(a,i),a!==null){a.flags&=32767,qt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=t}while(i!==null);Jt===0&&(Jt=5)}function zr(t,i,a){var l=Pt,u=Kn.transition;try{Kn.transition=null,Pt=1,_x(t,i,a,l)}finally{Kn.transition=u,Pt=l}return null}function _x(t,i,a,l){do As();while(ur!==null);if((St&6)!==0)throw Error(n(327));a=t.finishedWork;var u=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var m=a.lanes|a.childLanes;if(ao(t,m),t===sn&&(qt=sn=null,cn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Yo||(Yo=!0,Up(it,function(){return As(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Kn.transition,Kn.transition=null;var w=Pt;Pt=1;var I=St;St|=4,uu.current=null,fx(t,a),Sp(a,t),z0(_c),co=!!vc,_c=vc=null,t.current=a,px(a),Ee(),St=I,Pt=w,Kn.transition=m}else t.current=a;if(Yo&&(Yo=!1,ur=t,Ko=u),m=t.pendingLanes,m===0&&(cr=null),dn(a.stateNode),Nn(t,we()),i!==null)for(l=t.onRecoverableError,a=0;a<i.length;a++)u=i[a],l(u.value,{componentStack:u.stack,digest:u.digest});if($o)throw $o=!1,t=fu,fu=null,t;return(Ko&1)!==0&&t.tag!==0&&As(),m=t.pendingLanes,(m&1)!==0?t===pu?ka++:(ka=0,pu=t):ka=0,sr(),null}function As(){if(ur!==null){var t=vh(Ko),i=Kn.transition,a=Pt;try{if(Kn.transition=null,Pt=16>t?16:t,ur===null)var l=!1;else{if(t=ur,ur=null,Ko=0,(St&6)!==0)throw Error(n(331));var u=St;for(St|=4,ke=t.current;ke!==null;){var m=ke,w=m.child;if((ke.flags&16)!==0){var I=m.deletions;if(I!==null){for(var F=0;F<I.length;F++){var te=I[F];for(ke=te;ke!==null;){var _e=ke;switch(_e.tag){case 0:case 11:case 15:Da(8,_e,m)}var ye=_e.child;if(ye!==null)ye.return=_e,ke=ye;else for(;ke!==null;){_e=ke;var ve=_e.sibling,Ie=_e.return;if(gp(_e),_e===te){ke=null;break}if(ve!==null){ve.return=Ie,ke=ve;break}ke=Ie}}}var Be=m.alternate;if(Be!==null){var Ve=Be.child;if(Ve!==null){Be.child=null;do{var Wt=Ve.sibling;Ve.sibling=null,Ve=Wt}while(Ve!==null)}}ke=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,ke=w;else e:for(;ke!==null;){if(m=ke,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Da(9,m,m.return)}var K=m.sibling;if(K!==null){K.return=m.return,ke=K;break e}ke=m.return}}var V=t.current;for(ke=V;ke!==null;){w=ke;var Z=w.child;if((w.subtreeFlags&2064)!==0&&Z!==null)Z.return=w,ke=Z;else e:for(w=V;ke!==null;){if(I=ke,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:Wo(9,I)}}catch(Xe){Gt(I,I.return,Xe)}if(I===w){ke=null;break e}var be=I.sibling;if(be!==null){be.return=I.return,ke=be;break e}ke=I.return}}if(St=u,sr(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(At,t)}catch{}l=!0}return l}finally{Pt=a,Kn.transition=i}}return!1}function Lp(t,i,a){i=ws(a,i),i=Kf(t,i,1),t=or(t,i,1),i=wn(),t!==null&&(Tn(t,1,i),Nn(t,i))}function Gt(t,i,a){if(t.tag===3)Lp(t,t,a);else for(;i!==null;){if(i.tag===3){Lp(i,t,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(cr===null||!cr.has(l))){t=ws(a,t),t=Zf(i,t,1),i=or(i,t,1),t=wn(),i!==null&&(Tn(i,1,t),Nn(i,t));break}}i=i.return}}function yx(t,i,a){var l=t.pingCache;l!==null&&l.delete(i),i=wn(),t.pingedLanes|=t.suspendedLanes&a,sn===t&&(cn&a)===a&&(Jt===4||Jt===3&&(cn&130023424)===cn&&500>we()-hu?Or(t,0):du|=a),Nn(t,i)}function Dp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ti,ti<<=1,(ti&130023424)===0&&(ti=4194304)));var a=wn();t=Di(t,i),t!==null&&(Tn(t,i,a),Nn(t,a))}function Sx(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),Dp(t,a)}function Mx(t,i){var a=0;switch(t.tag){case 13:var l=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),Dp(t,a)}var Ip;Ip=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||An.current)Rn=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return Rn=!1,cx(t,i,a);Rn=(t.flags&131072)!==0}else Rn=!1,Bt&&(i.flags&1048576)!==0&&ff(i,Co,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Vo(t,i),t=i.pendingProps;var u=ms(i,fn.current);Ss(i,a),u=Vc(null,i,l,t,u,a);var m=Gc();return i.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Cn(l)?(m=!0,Eo(i)):m=!1,i.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,kc(i),u.updater=Ho,i.stateNode=u,u._reactInternals=i,Kc(i,l,t,a),i=eu(null,i,l,!0,m,a)):(i.tag=0,Bt&&m&&Tc(i),Mn(null,i,u,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Vo(t,i),t=i.pendingProps,u=l._init,l=u(l._payload),i.type=l,u=i.tag=bx(l),t=ri(l,t),u){case 0:i=Jc(null,i,l,t,a);break e;case 1:i=ap(null,i,l,t,a);break e;case 11:i=tp(null,i,l,t,a);break e;case 14:i=np(null,i,l,ri(l.type,t),a);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,u=i.pendingProps,u=i.elementType===l?u:ri(l,u),Jc(t,i,l,u,a);case 1:return l=i.type,u=i.pendingProps,u=i.elementType===l?u:ri(l,u),ap(t,i,l,u,a);case 3:e:{if(op(i),t===null)throw Error(n(387));l=i.pendingProps,m=i.memoizedState,u=m.element,Mf(t,i),Io(i,l,null,a);var w=i.memoizedState;if(l=w.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){u=ws(Error(n(423)),i),i=lp(t,i,l,a,u);break e}else if(l!==u){u=ws(Error(n(424)),i),i=lp(t,i,l,a,u);break e}else for(zn=nr(i.stateNode.containerInfo.firstChild),On=i,Bt=!0,ii=null,a=yf(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(vs(),l===u){i=Ui(t,i,a);break e}Mn(t,i,l,a)}i=i.child}return i;case 5:return Ef(i),t===null&&Rc(i),l=i.type,u=i.pendingProps,m=t!==null?t.memoizedProps:null,w=u.children,yc(l,u)?w=null:m!==null&&yc(l,m)&&(i.flags|=32),sp(t,i),Mn(t,i,w,a),i.child;case 6:return t===null&&Rc(i),null;case 13:return cp(t,i,a);case 4:return Fc(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=_s(i,null,l,a):Mn(t,i,l,a),i.child;case 11:return l=i.type,u=i.pendingProps,u=i.elementType===l?u:ri(l,u),tp(t,i,l,u,a);case 7:return Mn(t,i,i.pendingProps,a),i.child;case 8:return Mn(t,i,i.pendingProps.children,a),i.child;case 12:return Mn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,u=i.pendingProps,m=i.memoizedProps,w=u.value,Ut(No,l._currentValue),l._currentValue=w,m!==null)if(ni(m.value,w)){if(m.children===u.children&&!An.current){i=Ui(t,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var I=m.dependencies;if(I!==null){w=m.child;for(var F=I.firstContext;F!==null;){if(F.context===l){if(m.tag===1){F=Ii(-1,a&-a),F.tag=2;var te=m.updateQueue;if(te!==null){te=te.shared;var _e=te.pending;_e===null?F.next=F:(F.next=_e.next,_e.next=F),te.pending=F}}m.lanes|=a,F=m.alternate,F!==null&&(F.lanes|=a),Ic(m.return,a,i),I.lanes|=a;break}F=F.next}}else if(m.tag===10)w=m.type===i.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(n(341));w.lanes|=a,I=w.alternate,I!==null&&(I.lanes|=a),Ic(w,a,i),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===i){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}Mn(t,i,u.children,a),i=i.child}return i;case 9:return u=i.type,l=i.pendingProps.children,Ss(i,a),u=$n(u),l=l(u),i.flags|=1,Mn(t,i,l,a),i.child;case 14:return l=i.type,u=ri(l,i.pendingProps),u=ri(l.type,u),np(t,i,l,u,a);case 15:return ip(t,i,i.type,i.pendingProps,a);case 17:return l=i.type,u=i.pendingProps,u=i.elementType===l?u:ri(l,u),Vo(t,i),i.tag=1,Cn(l)?(t=!0,Eo(i)):t=!1,Ss(i,a),$f(i,l,u),Kc(i,l,u,a),eu(null,i,l,!0,t,a);case 19:return dp(t,i,a);case 22:return rp(t,i,a)}throw Error(n(156,i.tag))};function Up(t,i){return ne(t,i)}function wx(t,i,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,i,a,l){return new wx(t,i,a,l)}function yu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function bx(t){if(typeof t=="function")return yu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ae)return 11;if(t===oe)return 14}return 2}function fr(t,i){var a=t.alternate;return a===null?(a=Zn(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function el(t,i,a,l,u,m){var w=2;if(l=t,typeof t=="function")yu(t)&&(w=1);else if(typeof t=="string")w=5;else e:switch(t){case R:return Br(a.children,u,m,i);case B:w=8,u|=8;break;case N:return t=Zn(12,a,i,u|2),t.elementType=N,t.lanes=m,t;case Q:return t=Zn(13,a,i,u),t.elementType=Q,t.lanes=m,t;case H:return t=Zn(19,a,i,u),t.elementType=H,t.lanes=m,t;case se:return tl(a,u,m,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:w=10;break e;case O:w=9;break e;case ae:w=11;break e;case oe:w=14;break e;case ue:w=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Zn(w,a,i,u),i.elementType=t,i.type=l,i.lanes=m,i}function Br(t,i,a,l){return t=Zn(7,t,l,i),t.lanes=a,t}function tl(t,i,a,l){return t=Zn(22,t,l,i),t.elementType=se,t.lanes=a,t.stateNode={isHidden:!1},t}function Su(t,i,a){return t=Zn(6,t,null,i),t.lanes=a,t}function Mu(t,i,a){return i=Zn(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function Ex(t,i,a,l,u){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wn(0),this.expirationTimes=Wn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wn(0),this.identifierPrefix=l,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function wu(t,i,a,l,u,m,w,I,F){return t=new Ex(t,i,a,I,F),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Zn(3,null,null,i),t.current=m,m.stateNode=t,m.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},kc(m),t}function Tx(t,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:l==null?null:""+l,children:t,containerInfo:i,implementation:a}}function kp(t){if(!t)return rr;t=t._reactInternals;e:{if(mi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Cn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Cn(a))return uf(t,a,i)}return i}function Fp(t,i,a,l,u,m,w,I,F){return t=wu(a,l,!0,t,u,m,w,I,F),t.context=kp(null),a=t.current,l=wn(),u=dr(a),m=Ii(l,u),m.callback=i??null,or(a,m,u),t.current.lanes=u,Tn(t,u,l),Nn(t,l),t}function nl(t,i,a,l){var u=i.current,m=wn(),w=dr(u);return a=kp(a),i.context===null?i.context=a:i.pendingContext=a,i=Ii(m,w),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=or(u,i,w),t!==null&&(oi(t,u,w,m),Do(t,u,w)),w}function il(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Op(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function bu(t,i){Op(t,i),(t=t.alternate)&&Op(t,i)}function Ax(){return null}var zp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Eu(t){this._internalRoot=t}rl.prototype.render=Eu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));nl(t,i,null,null)},rl.prototype.unmount=Eu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Fr(function(){nl(null,t,null,null)}),i[Ri]=null}};function rl(t){this._internalRoot=t}rl.prototype.unstable_scheduleHydration=function(t){if(t){var i=Sh();t={blockedOn:null,target:t,priority:i};for(var a=0;a<Ji.length&&i!==0&&i<Ji[a].priority;a++);Ji.splice(a,0,t),a===0&&bh(t)}};function Tu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Bp(){}function Cx(t,i,a,l,u){if(u){if(typeof l=="function"){var m=l;l=function(){var te=il(w);m.call(te)}}var w=Fp(i,l,t,0,null,!1,!1,"",Bp);return t._reactRootContainer=w,t[Ri]=w.current,ya(t.nodeType===8?t.parentNode:t),Fr(),w}for(;u=t.lastChild;)t.removeChild(u);if(typeof l=="function"){var I=l;l=function(){var te=il(F);I.call(te)}}var F=wu(t,0,!1,null,null,!1,!1,"",Bp);return t._reactRootContainer=F,t[Ri]=F.current,ya(t.nodeType===8?t.parentNode:t),Fr(function(){nl(i,F,a,l)}),F}function al(t,i,a,l,u){var m=a._reactRootContainer;if(m){var w=m;if(typeof u=="function"){var I=u;u=function(){var F=il(w);I.call(F)}}nl(i,w,t,u)}else w=Cx(a,i,t,u,l);return il(w)}_h=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=Zt(i.pendingLanes);a!==0&&(Kl(i,a|1),Nn(i,we()),(St&6)===0&&(Ts=we()+500,sr()))}break;case 13:Fr(function(){var l=Di(t,1);if(l!==null){var u=wn();oi(l,t,1,u)}}),bu(t,1)}},Zl=function(t){if(t.tag===13){var i=Di(t,134217728);if(i!==null){var a=wn();oi(i,t,134217728,a)}bu(t,134217728)}},yh=function(t){if(t.tag===13){var i=dr(t),a=Di(t,i);if(a!==null){var l=wn();oi(a,t,i,l)}bu(t,i)}},Sh=function(){return Pt},Mh=function(t,i){var a=Pt;try{return Pt=t,i()}finally{Pt=a}},Ce=function(t,i,a){switch(i){case"input":if(ct(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==t&&l.form===t.form){var u=wo(l);if(!u)throw Error(n(90));lt(l),ct(l,u)}}}break;case"textarea":he(t,a);break;case"select":i=a.value,i!=null&&L(t,!!a.multiple,i,!1)}},Ft=xu,Kt=Fr;var Rx={usingClientEntryPoint:!1,Events:[wa,fs,wo,Pe,st,xu]},Fa={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Px={bundleType:Fa.bundleType,version:Fa.version,rendererPackageName:Fa.rendererPackageName,rendererConfig:Fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=A(t),t===null?null:t.stateNode},findFiberByHostInstance:Fa.findFiberByHostInstance||Ax,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ol.isDisabled&&ol.supportsFiber)try{At=ol.inject(Px),vt=ol}catch{}}return Ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rx,Ln.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Tu(i))throw Error(n(200));return Tx(t,i,null,a)},Ln.createRoot=function(t,i){if(!Tu(t))throw Error(n(299));var a=!1,l="",u=zp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(u=i.onRecoverableError)),i=wu(t,1,!1,null,null,a,!1,l,u),t[Ri]=i.current,ya(t.nodeType===8?t.parentNode:t),new Eu(i)},Ln.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=A(i),t=t===null?null:t.stateNode,t},Ln.flushSync=function(t){return Fr(t)},Ln.hydrate=function(t,i,a){if(!sl(i))throw Error(n(200));return al(null,t,i,!0,a)},Ln.hydrateRoot=function(t,i,a){if(!Tu(t))throw Error(n(405));var l=a!=null&&a.hydratedSources||null,u=!1,m="",w=zp;if(a!=null&&(a.unstable_strictMode===!0&&(u=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=Fp(i,null,t,1,a??null,u,!1,m,w),t[Ri]=i.current,ya(t),l)for(t=0;t<l.length;t++)a=l[t],u=a._getVersion,u=u(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,u]:i.mutableSourceEagerHydrationData.push(a,u);return new rl(i)},Ln.render=function(t,i,a){if(!sl(i))throw Error(n(200));return al(null,t,i,!1,a)},Ln.unmountComponentAtNode=function(t){if(!sl(t))throw Error(n(40));return t._reactRootContainer?(Fr(function(){al(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Ln.unstable_batchedUpdates=xu,Ln.unstable_renderSubtreeIntoContainer=function(t,i,a,l){if(!sl(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return al(t,i,a,!1,l)},Ln.version="18.3.1-next-f1338f8080-20240426",Ln}var $p;function Ox(){if($p)return Ru.exports;$p=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ru.exports=Fx(),Ru.exports}var Yp;function zx(){if(Yp)return ll;Yp=1;var s=Ox();return ll.createRoot=s.createRoot,ll.hydrateRoot=s.hydrateRoot,ll}var Bx=zx();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),og=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=Fe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:h,...d},p)=>Fe.createElement("svg",{ref:p,...jx,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:og("lucide",o),...d},[...h.map(([g,x])=>Fe.createElement(g,x)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=(s,e)=>{const n=Fe.forwardRef(({className:r,...o},c)=>Fe.createElement(Vx,{ref:c,iconNode:e,className:og(`lucide-${Hx(s)}`,r),...o}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ks=pt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=pt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=pt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=pt("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=pt("BedDouble",[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=pt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=pt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=pt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=pt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=pt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=pt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=pt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hl=pt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=pt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=pt("Earth",[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=pt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=pt("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=pt("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=pt("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=pt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=pt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jr=pt("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=pt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=pt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dd=pt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=pt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=pt("PhoneCall",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}],["path",{d:"M14.05 2a9 9 0 0 1 8 7.94",key:"vmijpz"}],["path",{d:"M14.05 6A5 5 0 0 1 18 10",key:"13nbpp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=pt("Plane",[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=pt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=pt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=pt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=pt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=pt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ka=pt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=pt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=pt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=pt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=pt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qr=pt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ih="170",Xs={ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lv=0,Zp=1,cv=2,mg=1,gg=2,ji=3,Er=0,Un=1,Vi=2,wr=0,qs=1,Qp=2,Jp=3,em=4,uv=5,$r=100,dv=101,hv=102,fv=103,pv=104,mv=200,gv=201,xv=202,vv=203,fd=204,pd=205,_v=206,yv=207,Sv=208,Mv=209,wv=210,bv=211,Ev=212,Tv=213,Av=214,md=0,gd=1,xd=2,Qs=3,vd=4,_d=5,yd=6,Sd=7,xg=0,Cv=1,Rv=2,br=0,Pv=1,Nv=2,Lv=3,vg=4,Dv=5,Iv=6,Uv=7,_g=300,Js=301,ea=302,Md=303,wd=304,Wl=306,bd=1e3,Kr=1001,Ed=1002,fi=1003,kv=1004,cl=1005,Mi=1006,Lu=1007,Zr=1008,qi=1009,yg=1010,Sg=1011,Za=1012,rh=1013,es=1014,Gi=1015,Qa=1016,sh=1017,ah=1018,ta=1020,Mg=35902,wg=1021,bg=1022,hi=1023,Eg=1024,Tg=1025,$s=1026,na=1027,Ag=1028,oh=1029,Cg=1030,lh=1031,ch=1033,Il=33776,Ul=33777,kl=33778,Fl=33779,Td=35840,Ad=35841,Cd=35842,Rd=35843,Pd=36196,Nd=37492,Ld=37496,Dd=37808,Id=37809,Ud=37810,kd=37811,Fd=37812,Od=37813,zd=37814,Bd=37815,Hd=37816,jd=37817,Vd=37818,Gd=37819,Wd=37820,Xd=37821,Ol=36492,qd=36494,$d=36495,Rg=36283,Yd=36284,Kd=36285,Zd=36286,Fv=3200,Ov=3201,Pg=0,zv=1,Mr="",Jn="srgb",ra="srgb-linear",Xl="linear",Nt="srgb",Cs=7680,tm=519,Bv=512,Hv=513,jv=514,Ng=515,Vv=516,Gv=517,Wv=518,Xv=519,nm=35044,im="300 es",Wi=2e3,Vl=2001;class is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,h=o.length;c<h;c++)o[c].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=Math.PI/180,Qd=180/Math.PI;function Ja(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function _n(s,e,n){return Math.max(e,Math.min(n,s))}function qv(s,e){return(s%e+e)%e}function Du(s,e,n){return(1-n)*s+n*e}function za(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $v={DEG2RAD:zl};class at{constructor(e=0,n=0){at.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(_n(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*o+e.x,this.y=c*o+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,n,r,o,c,h,d,p,g){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,h,d,p,g)}set(e,n,r,o,c,h,d,p,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=n,x[4]=c,x[5]=p,x[6]=r,x[7]=h,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],x=r[4],y=r[7],_=r[2],M=r[5],b=r[8],E=o[0],S=o[3],v=o[6],U=o[1],D=o[4],P=o[7],ee=o[2],z=o[5],R=o[8];return c[0]=h*E+d*U+p*ee,c[3]=h*S+d*D+p*z,c[6]=h*v+d*P+p*R,c[1]=g*E+x*U+y*ee,c[4]=g*S+x*D+y*z,c[7]=g*v+x*P+y*R,c[2]=_*E+M*U+b*ee,c[5]=_*S+M*D+b*z,c[8]=_*v+M*P+b*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8];return n*h*x-n*d*g-r*c*x+r*d*p+o*c*g-o*h*p}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8],y=x*h-d*g,_=d*p-x*c,M=g*c-h*p,b=n*y+r*_+o*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=y*E,e[1]=(o*g-x*r)*E,e[2]=(d*r-o*h)*E,e[3]=_*E,e[4]=(x*n-o*p)*E,e[5]=(o*c-d*n)*E,e[6]=M*E,e[7]=(r*p-g*n)*E,e[8]=(h*n-r*c)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,c,h,d){const p=Math.cos(c),g=Math.sin(c);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-o*g,o*p,-o*(-g*h+p*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(Iu.makeScale(e,n)),this}rotate(e){return this.premultiply(Iu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Iu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Iu=new ut;function Lg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yv(){const s=Gl("canvas");return s.style.display="block",s}const rm={};function qa(s){s in rm||(rm[s]=!0,console.warn(s))}function Kv(s,e,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function Zv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mt={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Nt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Nt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Xl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const sm=[.64,.33,.3,.6,.15,.06],am=[.2126,.7152,.0722],om=[.3127,.329],lm=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cm=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[ra]:{primaries:sm,whitePoint:om,transfer:Xl,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:am,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:sm,whitePoint:om,transfer:Nt,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:am,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}});let Rs;class Jv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Gl("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Rs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Gl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let h=0;h<c.length;h++)c[h]=Xi(c[h]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Xi(n[r]/255)*255):n[r]=Xi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e_=0;class Dg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Ja(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let h=0,d=o.length;h<d;h++)o[h].isDataTexture?c.push(Uu(o[h].image)):c.push(Uu(o[h]))}else c=Uu(o);r.url=c}return n||(e.images[this.uuid]=r),r}}function Uu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let t_=0;class kn extends is{constructor(e=kn.DEFAULT_IMAGE,n=kn.DEFAULT_MAPPING,r=Kr,o=Kr,c=Mi,h=Zr,d=hi,p=qi,g=kn.DEFAULT_ANISOTROPY,x=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Ja(),this.name="",this.source=new Dg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_g)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bd:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case Ed:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bd:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case Ed:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=_g;kn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,n=0,r=0,o=1){Dt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=this.w,h=e.elements;return this.x=h[0]*n+h[4]*r+h[8]*o+h[12]*c,this.y=h[1]*n+h[5]*r+h[9]*o+h[13]*c,this.z=h[2]*n+h[6]*r+h[10]*o+h[14]*c,this.w=h[3]*n+h[7]*r+h[11]*o+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,c;const p=e.elements,g=p[0],x=p[4],y=p[8],_=p[1],M=p[5],b=p[9],E=p[2],S=p[6],v=p[10];if(Math.abs(x-_)<.01&&Math.abs(y-E)<.01&&Math.abs(b-S)<.01){if(Math.abs(x+_)<.1&&Math.abs(y+E)<.1&&Math.abs(b+S)<.1&&Math.abs(g+M+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(g+1)/2,P=(M+1)/2,ee=(v+1)/2,z=(x+_)/4,R=(y+E)/4,B=(b+S)/4;return D>P&&D>ee?D<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(D),o=z/r,c=R/r):P>ee?P<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(P),r=z/o,c=B/o):ee<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(ee),r=R/c,o=B/c),this.set(r,o,c,n),this}let U=Math.sqrt((S-b)*(S-b)+(y-E)*(y-E)+(_-x)*(_-x));return Math.abs(U)<.001&&(U=1),this.x=(S-b)/U,this.y=(y-E)/U,this.z=(_-x)/U,this.w=Math.acos((g+M+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n_ extends is{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n);const o={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new kn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Dg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends n_{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Ig extends kn{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=fi,this.minFilter=fi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i_ extends kn{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=fi,this.minFilter=fi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,c,h,d){let p=r[o+0],g=r[o+1],x=r[o+2],y=r[o+3];const _=c[h+0],M=c[h+1],b=c[h+2],E=c[h+3];if(d===0){e[n+0]=p,e[n+1]=g,e[n+2]=x,e[n+3]=y;return}if(d===1){e[n+0]=_,e[n+1]=M,e[n+2]=b,e[n+3]=E;return}if(y!==E||p!==_||g!==M||x!==b){let S=1-d;const v=p*_+g*M+x*b+y*E,U=v>=0?1:-1,D=1-v*v;if(D>Number.EPSILON){const ee=Math.sqrt(D),z=Math.atan2(ee,v*U);S=Math.sin(S*z)/ee,d=Math.sin(d*z)/ee}const P=d*U;if(p=p*S+_*P,g=g*S+M*P,x=x*S+b*P,y=y*S+E*P,S===1-d){const ee=1/Math.sqrt(p*p+g*g+x*x+y*y);p*=ee,g*=ee,x*=ee,y*=ee}}e[n]=p,e[n+1]=g,e[n+2]=x,e[n+3]=y}static multiplyQuaternionsFlat(e,n,r,o,c,h){const d=r[o],p=r[o+1],g=r[o+2],x=r[o+3],y=c[h],_=c[h+1],M=c[h+2],b=c[h+3];return e[n]=d*b+x*y+p*M-g*_,e[n+1]=p*b+x*_+g*y-d*M,e[n+2]=g*b+x*M+d*_-p*y,e[n+3]=x*b-d*y-p*_-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),x=d(o/2),y=d(c/2),_=p(r/2),M=p(o/2),b=p(c/2);switch(h){case"XYZ":this._x=_*x*y+g*M*b,this._y=g*M*y-_*x*b,this._z=g*x*b+_*M*y,this._w=g*x*y-_*M*b;break;case"YXZ":this._x=_*x*y+g*M*b,this._y=g*M*y-_*x*b,this._z=g*x*b-_*M*y,this._w=g*x*y+_*M*b;break;case"ZXY":this._x=_*x*y-g*M*b,this._y=g*M*y+_*x*b,this._z=g*x*b+_*M*y,this._w=g*x*y-_*M*b;break;case"ZYX":this._x=_*x*y-g*M*b,this._y=g*M*y+_*x*b,this._z=g*x*b-_*M*y,this._w=g*x*y+_*M*b;break;case"YZX":this._x=_*x*y+g*M*b,this._y=g*M*y+_*x*b,this._z=g*x*b-_*M*y,this._w=g*x*y-_*M*b;break;case"XZY":this._x=_*x*y-g*M*b,this._y=g*M*y-_*x*b,this._z=g*x*b+_*M*y,this._w=g*x*y+_*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],c=n[8],h=n[1],d=n[5],p=n[9],g=n[2],x=n[6],y=n[10],_=r+d+y;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(x-p)*M,this._y=(c-g)*M,this._z=(h-o)*M}else if(r>d&&r>y){const M=2*Math.sqrt(1+r-d-y);this._w=(x-p)/M,this._x=.25*M,this._y=(o+h)/M,this._z=(c+g)/M}else if(d>y){const M=2*Math.sqrt(1+d-r-y);this._w=(c-g)/M,this._x=(o+h)/M,this._y=.25*M,this._z=(p+x)/M}else{const M=2*Math.sqrt(1+y-r-d);this._w=(h-o)/M,this._x=(c+g)/M,this._y=(p+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,c=e._z,h=e._w,d=n._x,p=n._y,g=n._z,x=n._w;return this._x=r*x+h*d+o*g-c*p,this._y=o*x+h*p+c*d-r*g,this._z=c*x+h*g+r*p-o*d,this._w=h*x-r*d-o*p-c*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+o*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=o,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-n;return this._w=M*h+n*this._w,this._x=M*r+n*this._x,this._y=M*o+n*this._y,this._z=M*c+n*this._z,this.normalize(),this}const g=Math.sqrt(p),x=Math.atan2(g,d),y=Math.sin((1-n)*x)/g,_=Math.sin(n*x)/g;return this._w=h*y+this._w*_,this._x=r*y+this._x*_,this._y=o*y+this._y*_,this._z=c*y+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,n=0,r=0){Y.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(um.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(um.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=e.elements,h=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*h,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*h,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*h,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,c=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*o-d*r),x=2*(d*n-c*o),y=2*(c*r-h*n);return this.x=n+p*g+h*y-d*x,this.y=r+p*x+d*g-c*y,this.z=o+p*y+c*x-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,c=e.z,h=n.x,d=n.y,p=n.z;return this.x=o*p-c*d,this.y=c*h-r*p,this.z=r*d-o*h,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(_n(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ku=new Y,um=new ns;class eo{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(li.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(li.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=li.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,li):li.fromBufferAttribute(c,h),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const o=e.children;for(let c=0,h=o.length;c<h;c++)this.expandByObject(o[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),dl.subVectors(this.max,Ba),Ps.subVectors(e.a,Ba),Ns.subVectors(e.b,Ba),Ls.subVectors(e.c,Ba),mr.subVectors(Ns,Ps),gr.subVectors(Ls,Ns),Hr.subVectors(Ps,Ls);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Hr.z,Hr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Hr.z,0,-Hr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Hr.y,Hr.x,0];return!Fu(n,Ps,Ns,Ls,dl)||(n=[1,0,0,0,1,0,0,0,1],!Fu(n,Ps,Ns,Ls,dl))?!1:(hl.crossVectors(mr,gr),n=[hl.x,hl.y,hl.z],Fu(n,Ps,Ns,Ls,dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],li=new Y,ul=new eo,Ps=new Y,Ns=new Y,Ls=new Y,mr=new Y,gr=new Y,Hr=new Y,Ba=new Y,dl=new Y,hl=new Y,jr=new Y;function Fu(s,e,n,r,o){for(let c=0,h=s.length-3;c<=h;c+=3){jr.fromArray(s,c);const d=o.x*Math.abs(jr.x)+o.y*Math.abs(jr.y)+o.z*Math.abs(jr.z),p=e.dot(jr),g=n.dot(jr),x=r.dot(jr);if(Math.max(-Math.max(p,g,x),Math.min(p,g,x))>d)return!1}return!0}const r_=new eo,Ha=new Y,Ou=new Y;class ql{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):r_.setFromPoints(e).getCenter(r);let o=0;for(let c=0,h=e.length;c<h;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);const n=Ha.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Ha,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Ou)),this.expandByPoint(Ha.copy(e.center).sub(Ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new Y,zu=new Y,fl=new Y,xr=new Y,Bu=new Y,pl=new Y,Hu=new Y;class uh{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){zu.copy(e).add(n).multiplyScalar(.5),fl.copy(n).sub(e).normalize(),xr.copy(this.origin).sub(zu);const c=e.distanceTo(n)*.5,h=-this.direction.dot(fl),d=xr.dot(this.direction),p=-xr.dot(fl),g=xr.lengthSq(),x=Math.abs(1-h*h);let y,_,M,b;if(x>0)if(y=h*p-d,_=h*d-p,b=c*x,y>=0)if(_>=-b)if(_<=b){const E=1/x;y*=E,_*=E,M=y*(y+h*_+2*d)+_*(h*y+_+2*p)+g}else _=c,y=Math.max(0,-(h*_+d)),M=-y*y+_*(_+2*p)+g;else _=-c,y=Math.max(0,-(h*_+d)),M=-y*y+_*(_+2*p)+g;else _<=-b?(y=Math.max(0,-(-h*c+d)),_=y>0?-c:Math.min(Math.max(-c,-p),c),M=-y*y+_*(_+2*p)+g):_<=b?(y=0,_=Math.min(Math.max(-c,-p),c),M=_*(_+2*p)+g):(y=Math.max(0,-(h*c+d)),_=y>0?c:Math.min(Math.max(-c,-p),c),M=-y*y+_*(_+2*p)+g);else _=h>0?-c:c,y=Math.max(0,-(h*_+d)),M=-y*y+_*(_+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(zu).addScaledVector(fl,_),M}intersectSphere(e,n){Oi.subVectors(e.center,this.origin);const r=Oi.dot(this.direction),o=Oi.dot(Oi)-r*r,c=e.radius*e.radius;if(o>c)return null;const h=Math.sqrt(c-o),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,c,h,d,p;const g=1/this.direction.x,x=1/this.direction.y,y=1/this.direction.z,_=this.origin;return g>=0?(r=(e.min.x-_.x)*g,o=(e.max.x-_.x)*g):(r=(e.max.x-_.x)*g,o=(e.min.x-_.x)*g),x>=0?(c=(e.min.y-_.y)*x,h=(e.max.y-_.y)*x):(c=(e.max.y-_.y)*x,h=(e.min.y-_.y)*x),r>h||c>o||((c>r||isNaN(r))&&(r=c),(h<o||isNaN(o))&&(o=h),y>=0?(d=(e.min.z-_.z)*y,p=(e.max.z-_.z)*y):(d=(e.max.z-_.z)*y,p=(e.min.z-_.z)*y),r>p||d>o)||((d>r||r!==r)&&(r=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,r,o,c){Bu.subVectors(n,e),pl.subVectors(r,e),Hu.crossVectors(Bu,pl);let h=this.direction.dot(Hu),d;if(h>0){if(o)return null;d=1}else if(h<0)d=-1,h=-h;else return null;xr.subVectors(this.origin,e);const p=d*this.direction.dot(pl.crossVectors(xr,pl));if(p<0)return null;const g=d*this.direction.dot(Bu.cross(xr));if(g<0||p+g>h)return null;const x=-d*xr.dot(Hu);return x<0?null:this.at(x/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,n,r,o,c,h,d,p,g,x,y,_,M,b,E,S){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,h,d,p,g,x,y,_,M,b,E,S)}set(e,n,r,o,c,h,d,p,g,x,y,_,M,b,E,S){const v=this.elements;return v[0]=e,v[4]=n,v[8]=r,v[12]=o,v[1]=c,v[5]=h,v[9]=d,v[13]=p,v[2]=g,v[6]=x,v[10]=y,v[14]=_,v[3]=M,v[7]=b,v[11]=E,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/Ds.setFromMatrixColumn(e,0).length(),c=1/Ds.setFromMatrixColumn(e,1).length(),h=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*h,n[9]=r[9]*h,n[10]=r[10]*h,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(o),g=Math.sin(o),x=Math.cos(c),y=Math.sin(c);if(e.order==="XYZ"){const _=h*x,M=h*y,b=d*x,E=d*y;n[0]=p*x,n[4]=-p*y,n[8]=g,n[1]=M+b*g,n[5]=_-E*g,n[9]=-d*p,n[2]=E-_*g,n[6]=b+M*g,n[10]=h*p}else if(e.order==="YXZ"){const _=p*x,M=p*y,b=g*x,E=g*y;n[0]=_+E*d,n[4]=b*d-M,n[8]=h*g,n[1]=h*y,n[5]=h*x,n[9]=-d,n[2]=M*d-b,n[6]=E+_*d,n[10]=h*p}else if(e.order==="ZXY"){const _=p*x,M=p*y,b=g*x,E=g*y;n[0]=_-E*d,n[4]=-h*y,n[8]=b+M*d,n[1]=M+b*d,n[5]=h*x,n[9]=E-_*d,n[2]=-h*g,n[6]=d,n[10]=h*p}else if(e.order==="ZYX"){const _=h*x,M=h*y,b=d*x,E=d*y;n[0]=p*x,n[4]=b*g-M,n[8]=_*g+E,n[1]=p*y,n[5]=E*g+_,n[9]=M*g-b,n[2]=-g,n[6]=d*p,n[10]=h*p}else if(e.order==="YZX"){const _=h*p,M=h*g,b=d*p,E=d*g;n[0]=p*x,n[4]=E-_*y,n[8]=b*y+M,n[1]=y,n[5]=h*x,n[9]=-d*x,n[2]=-g*x,n[6]=M*y+b,n[10]=_-E*y}else if(e.order==="XZY"){const _=h*p,M=h*g,b=d*p,E=d*g;n[0]=p*x,n[4]=-y,n[8]=g*x,n[1]=_*y+E,n[5]=h*x,n[9]=M*y-b,n[2]=b*y-M,n[6]=d*x,n[10]=E*y+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,a_)}lookAt(e,n,r){const o=this.elements;return Hn.subVectors(e,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),vr.crossVectors(r,Hn),vr.lengthSq()===0&&(Math.abs(r.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),vr.crossVectors(r,Hn)),vr.normalize(),ml.crossVectors(Hn,vr),o[0]=vr.x,o[4]=ml.x,o[8]=Hn.x,o[1]=vr.y,o[5]=ml.y,o[9]=Hn.y,o[2]=vr.z,o[6]=ml.z,o[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],x=r[1],y=r[5],_=r[9],M=r[13],b=r[2],E=r[6],S=r[10],v=r[14],U=r[3],D=r[7],P=r[11],ee=r[15],z=o[0],R=o[4],B=o[8],N=o[12],C=o[1],O=o[5],ae=o[9],Q=o[13],H=o[2],oe=o[6],ue=o[10],se=o[14],j=o[3],de=o[7],le=o[11],k=o[15];return c[0]=h*z+d*C+p*H+g*j,c[4]=h*R+d*O+p*oe+g*de,c[8]=h*B+d*ae+p*ue+g*le,c[12]=h*N+d*Q+p*se+g*k,c[1]=x*z+y*C+_*H+M*j,c[5]=x*R+y*O+_*oe+M*de,c[9]=x*B+y*ae+_*ue+M*le,c[13]=x*N+y*Q+_*se+M*k,c[2]=b*z+E*C+S*H+v*j,c[6]=b*R+E*O+S*oe+v*de,c[10]=b*B+E*ae+S*ue+v*le,c[14]=b*N+E*Q+S*se+v*k,c[3]=U*z+D*C+P*H+ee*j,c[7]=U*R+D*O+P*oe+ee*de,c[11]=U*B+D*ae+P*ue+ee*le,c[15]=U*N+D*Q+P*se+ee*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],c=e[12],h=e[1],d=e[5],p=e[9],g=e[13],x=e[2],y=e[6],_=e[10],M=e[14],b=e[3],E=e[7],S=e[11],v=e[15];return b*(+c*p*y-o*g*y-c*d*_+r*g*_+o*d*M-r*p*M)+E*(+n*p*M-n*g*_+c*h*_-o*h*M+o*g*x-c*p*x)+S*(+n*g*y-n*d*M-c*h*y+r*h*M+c*d*x-r*g*x)+v*(-o*d*x-n*p*y+n*d*_+o*h*y-r*h*_+r*p*x)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],x=e[8],y=e[9],_=e[10],M=e[11],b=e[12],E=e[13],S=e[14],v=e[15],U=y*S*g-E*_*g+E*p*M-d*S*M-y*p*v+d*_*v,D=b*_*g-x*S*g-b*p*M+h*S*M+x*p*v-h*_*v,P=x*E*g-b*y*g+b*d*M-h*E*M-x*d*v+h*y*v,ee=b*y*p-x*E*p-b*d*_+h*E*_+x*d*S-h*y*S,z=n*U+r*D+o*P+c*ee;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/z;return e[0]=U*R,e[1]=(E*_*c-y*S*c-E*o*M+r*S*M+y*o*v-r*_*v)*R,e[2]=(d*S*c-E*p*c+E*o*g-r*S*g-d*o*v+r*p*v)*R,e[3]=(y*p*c-d*_*c-y*o*g+r*_*g+d*o*M-r*p*M)*R,e[4]=D*R,e[5]=(x*S*c-b*_*c+b*o*M-n*S*M-x*o*v+n*_*v)*R,e[6]=(b*p*c-h*S*c-b*o*g+n*S*g+h*o*v-n*p*v)*R,e[7]=(h*_*c-x*p*c+x*o*g-n*_*g-h*o*M+n*p*M)*R,e[8]=P*R,e[9]=(b*y*c-x*E*c-b*r*M+n*E*M+x*r*v-n*y*v)*R,e[10]=(h*E*c-b*d*c+b*r*g-n*E*g-h*r*v+n*d*v)*R,e[11]=(x*d*c-h*y*c-x*r*g+n*y*g+h*r*M-n*d*M)*R,e[12]=ee*R,e[13]=(x*E*o-b*y*o+b*r*_-n*E*_-x*r*S+n*y*S)*R,e[14]=(b*d*o-h*E*o-b*r*p+n*E*p+h*r*S-n*d*S)*R,e[15]=(h*y*o-x*d*o+x*r*p-n*y*p-h*r*_+n*d*_)*R,this}scale(e){const n=this.elements,r=e.x,o=e.y,c=e.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,h=e.x,d=e.y,p=e.z,g=c*h,x=c*d;return this.set(g*h+r,g*d-o*p,g*p+o*d,0,g*d+o*p,x*d+r,x*p-o*h,0,g*p-o*d,x*p+o*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,c,h){return this.set(1,r,c,0,e,1,h,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,c=n._x,h=n._y,d=n._z,p=n._w,g=c+c,x=h+h,y=d+d,_=c*g,M=c*x,b=c*y,E=h*x,S=h*y,v=d*y,U=p*g,D=p*x,P=p*y,ee=r.x,z=r.y,R=r.z;return o[0]=(1-(E+v))*ee,o[1]=(M+P)*ee,o[2]=(b-D)*ee,o[3]=0,o[4]=(M-P)*z,o[5]=(1-(_+v))*z,o[6]=(S+U)*z,o[7]=0,o[8]=(b+D)*R,o[9]=(S-U)*R,o[10]=(1-(_+E))*R,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let c=Ds.set(o[0],o[1],o[2]).length();const h=Ds.set(o[4],o[5],o[6]).length(),d=Ds.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],ci.copy(this);const g=1/c,x=1/h,y=1/d;return ci.elements[0]*=g,ci.elements[1]*=g,ci.elements[2]*=g,ci.elements[4]*=x,ci.elements[5]*=x,ci.elements[6]*=x,ci.elements[8]*=y,ci.elements[9]*=y,ci.elements[10]*=y,n.setFromRotationMatrix(ci),r.x=c,r.y=h,r.z=d,this}makePerspective(e,n,r,o,c,h,d=Wi){const p=this.elements,g=2*c/(n-e),x=2*c/(r-o),y=(n+e)/(n-e),_=(r+o)/(r-o);let M,b;if(d===Wi)M=-(h+c)/(h-c),b=-2*h*c/(h-c);else if(d===Vl)M=-h/(h-c),b=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=x,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,o,c,h,d=Wi){const p=this.elements,g=1/(n-e),x=1/(r-o),y=1/(h-c),_=(n+e)*g,M=(r+o)*x;let b,E;if(d===Wi)b=(h+c)*y,E=-2*y;else if(d===Vl)b=c*y,E=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*x,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Ds=new Y,ci=new Ht,s_=new Y(0,0,0),a_=new Y(1,1,1),vr=new Y,ml=new Y,Hn=new Y,dm=new Ht,hm=new ns;class bi{constructor(e=0,n=0,r=0,o=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,c=o[0],h=o[4],d=o[8],p=o[1],g=o[5],x=o[9],y=o[2],_=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(_n(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-y,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-_n(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(_n(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return hm.setFromEuler(this),this.setFromQuaternion(hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Ug{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let o_=0;const fm=new Y,Is=new ns,zi=new Ht,gl=new Y,ja=new Y,l_=new Y,c_=new ns,pm=new Y(1,0,0),mm=new Y(0,1,0),gm=new Y(0,0,1),xm={type:"added"},u_={type:"removed"},Us={type:"childadded",child:null},ju={type:"childremoved",child:null};class un extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new Y,n=new bi,r=new ns,o=new Y(1,1,1);function c(){r.setFromEuler(n,!1)}function h(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ut}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ug,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(pm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,n){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(pm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?gl.copy(e):gl.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(ja,gl,this.up):zi.lookAt(gl,ja,this.up),this.quaternion.setFromRotationMatrix(zi),o&&(zi.extractRotation(o.matrixWorld),Is.setFromRotationMatrix(zi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xm),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(u_),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xm),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const h=this.children[r].getObjectByProperty(e,n);if(h!==void 0)return h}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let c=0,h=o.length;c<h;c++)o[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,l_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,c_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,h=o.length;c<h;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,x=p.length;g<x;g++){const y=p[g];c(e.shapes,y)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(c(e.materials,this.material[p]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(c(e.animations,p))}}if(n){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),x=h(e.images),y=h(e.shapes),_=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),y.length>0&&(r.shapes=y),_.length>0&&(r.skeletons=_),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=o,r;function h(d){const p=[];for(const g in d){const x=d[g];delete x.metadata,p.push(x)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}un.DEFAULT_UP=new Y(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new Y,Bi=new Y,Vu=new Y,Hi=new Y,ks=new Y,Fs=new Y,vm=new Y,Gu=new Y,Wu=new Y,Xu=new Y,qu=new Dt,$u=new Dt,Yu=new Dt;class di{constructor(e=new Y,n=new Y,r=new Y){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),ui.subVectors(e,n),o.cross(ui);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,n,r,o,c){ui.subVectors(o,n),Bi.subVectors(r,n),Vu.subVectors(e,n);const h=ui.dot(ui),d=ui.dot(Bi),p=ui.dot(Vu),g=Bi.dot(Bi),x=Bi.dot(Vu),y=h*g-d*d;if(y===0)return c.set(0,0,0),null;const _=1/y,M=(g*p-d*x)*_,b=(h*x-d*p)*_;return c.set(1-M-b,b,M)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,n,r,o,c,h,d,p){return this.getBarycoord(e,n,r,o,Hi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Hi.x),p.addScaledVector(h,Hi.y),p.addScaledVector(d,Hi.z),p)}static getInterpolatedAttribute(e,n,r,o,c,h){return qu.setScalar(0),$u.setScalar(0),Yu.setScalar(0),qu.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,r),Yu.fromBufferAttribute(e,o),h.setScalar(0),h.addScaledVector(qu,c.x),h.addScaledVector($u,c.y),h.addScaledVector(Yu,c.z),h}static isFrontFacing(e,n,r,o){return ui.subVectors(r,n),Bi.subVectors(e,n),ui.cross(Bi).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return di.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,c){return di.getInterpolation(e,this.a,this.b,this.c,n,r,o,c)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,c=this.c;let h,d;ks.subVectors(o,r),Fs.subVectors(c,r),Gu.subVectors(e,r);const p=ks.dot(Gu),g=Fs.dot(Gu);if(p<=0&&g<=0)return n.copy(r);Wu.subVectors(e,o);const x=ks.dot(Wu),y=Fs.dot(Wu);if(x>=0&&y<=x)return n.copy(o);const _=p*y-x*g;if(_<=0&&p>=0&&x<=0)return h=p/(p-x),n.copy(r).addScaledVector(ks,h);Xu.subVectors(e,c);const M=ks.dot(Xu),b=Fs.dot(Xu);if(b>=0&&M<=b)return n.copy(c);const E=M*g-p*b;if(E<=0&&g>=0&&b<=0)return d=g/(g-b),n.copy(r).addScaledVector(Fs,d);const S=x*b-M*y;if(S<=0&&y-x>=0&&M-b>=0)return vm.subVectors(c,o),d=(y-x)/(y-x+(M-b)),n.copy(o).addScaledVector(vm,d);const v=1/(S+E+_);return h=E*v,d=_*v,n.copy(r).addScaledVector(ks,h).addScaledVector(Fs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Ku(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class xt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,o=Mt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Mt.toWorkingColorSpace(this,o),this}setHSL(e,n,r,o=Mt.workingColorSpace){if(e=qv(e,1),n=_n(n,0,1),r=_n(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,h=2*r-c;this.r=Ku(h,c,e+1/3),this.g=Ku(h,c,e),this.b=Ku(h,c,e-1/3)}return Mt.toWorkingColorSpace(this,o),this}setStyle(e,n=Jn){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=o[1],d=o[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(h===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Jn){const r=kg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Mt.fromWorkingColorSpace(vn.copy(this),e),Math.round(_n(vn.r*255,0,255))*65536+Math.round(_n(vn.g*255,0,255))*256+Math.round(_n(vn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Mt.workingColorSpace){Mt.fromWorkingColorSpace(vn.copy(this),n);const r=vn.r,o=vn.g,c=vn.b,h=Math.max(r,o,c),d=Math.min(r,o,c);let p,g;const x=(d+h)/2;if(d===h)p=0,g=0;else{const y=h-d;switch(g=x<=.5?y/(h+d):y/(2-h-d),h){case r:p=(o-c)/y+(o<c?6:0);break;case o:p=(c-r)/y+2;break;case c:p=(r-o)/y+4;break}p/=6}return e.h=p,e.s=g,e.l=x,e}getRGB(e,n=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(vn.copy(this),n),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Jn){Mt.fromWorkingColorSpace(vn.copy(this),e);const n=vn.r,r=vn.g,o=vn.b;return e!==Jn?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(xl);const r=Du(_r.h,xl.h,n),o=Du(_r.s,xl.s,n),c=Du(_r.l,xl.l,n);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new xt;xt.NAMES=kg;let d_=0;class sa extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Ja(),this.name="",this.blending=qs,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fd,this.blendDst=pd,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(r.blending=this.blending),this.side!==Er&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==fd&&(r.blendSrc=this.blendSrc),this.blendDst!==pd&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(n){const c=o(e.textures),h=o(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dh extends sa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=xg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new Y,vl=new at;class pi{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=nm,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)vl.fromBufferAttribute(this,n),vl.applyMatrix3(e),this.setXY(n,vl.x,vl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=za(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=za(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=za(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=za(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=za(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),o=Dn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,c){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),o=Dn(o,this.array),c=Dn(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nm&&(e.usage=this.usage),e}}class Fg extends pi{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Og extends pi{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class wi extends pi{constructor(e,n,r){super(new Float32Array(e),n,r)}}let h_=0;const Qn=new Ht,Zu=new un,Os=new Y,jn=new eo,Va=new eo,on=new Y;class Ei extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lg(e)?Og:Fg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ut().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,r){return Qn.makeTranslation(e,n,r),this.applyMatrix4(Qn),this}scale(e,n,r){return Qn.makeScale(e,n,r),this.applyMatrix4(Qn),this}lookAt(e){return Zu.lookAt(e),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const h=e[o];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new wi(r,3))}else{for(let r=0,o=n.count;r<o;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];jn.setFromBufferAttribute(c),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const r=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),n)for(let c=0,h=n.length;c<h;c++){const d=n[c];Va.setFromBufferAttribute(d),this.morphTargetsRelative?(on.addVectors(jn.min,Va.min),jn.expandByPoint(on),on.addVectors(jn.max,Va.max),jn.expandByPoint(on)):(jn.expandByPoint(Va.min),jn.expandByPoint(Va.max))}jn.getCenter(r);let o=0;for(let c=0,h=e.count;c<h;c++)on.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(on));if(n)for(let c=0,h=n.length;c<h;c++){const d=n[c],p=this.morphTargetsRelative;for(let g=0,x=d.count;g<x;g++)on.fromBufferAttribute(d,g),p&&(Os.fromBufferAttribute(e,g),on.add(Os)),o=Math.max(o,r.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<r.count;B++)d[B]=new Y,p[B]=new Y;const g=new Y,x=new Y,y=new Y,_=new at,M=new at,b=new at,E=new Y,S=new Y;function v(B,N,C){g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,N),y.fromBufferAttribute(r,C),_.fromBufferAttribute(c,B),M.fromBufferAttribute(c,N),b.fromBufferAttribute(c,C),x.sub(g),y.sub(g),M.sub(_),b.sub(_);const O=1/(M.x*b.y-b.x*M.y);isFinite(O)&&(E.copy(x).multiplyScalar(b.y).addScaledVector(y,-M.y).multiplyScalar(O),S.copy(y).multiplyScalar(M.x).addScaledVector(x,-b.x).multiplyScalar(O),d[B].add(E),d[N].add(E),d[C].add(E),p[B].add(S),p[N].add(S),p[C].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let B=0,N=U.length;B<N;++B){const C=U[B],O=C.start,ae=C.count;for(let Q=O,H=O+ae;Q<H;Q+=3)v(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const D=new Y,P=new Y,ee=new Y,z=new Y;function R(B){ee.fromBufferAttribute(o,B),z.copy(ee);const N=d[B];D.copy(N),D.sub(ee.multiplyScalar(ee.dot(N))).normalize(),P.crossVectors(z,N);const O=P.dot(p[B])<0?-1:1;h.setXYZW(B,D.x,D.y,D.z,O)}for(let B=0,N=U.length;B<N;++B){const C=U[B],O=C.start,ae=C.count;for(let Q=O,H=O+ae;Q<H;Q+=3)R(e.getX(Q+0)),R(e.getX(Q+1)),R(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new pi(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let _=0,M=r.count;_<M;_++)r.setXYZ(_,0,0,0);const o=new Y,c=new Y,h=new Y,d=new Y,p=new Y,g=new Y,x=new Y,y=new Y;if(e)for(let _=0,M=e.count;_<M;_+=3){const b=e.getX(_+0),E=e.getX(_+1),S=e.getX(_+2);o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),x.subVectors(h,c),y.subVectors(o,c),x.cross(y),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),d.add(x),p.add(x),g.add(x),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let _=0,M=n.count;_<M;_+=3)o.fromBufferAttribute(n,_+0),c.fromBufferAttribute(n,_+1),h.fromBufferAttribute(n,_+2),x.subVectors(h,c),y.subVectors(o,c),x.cross(y),r.setXYZ(_+0,x.x,x.y,x.z),r.setXYZ(_+1,x.x,x.y,x.z),r.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)on.fromBufferAttribute(e,n),on.normalize(),e.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function e(d,p){const g=d.array,x=d.itemSize,y=d.normalized,_=new g.constructor(p.length*x);let M=0,b=0;for(let E=0,S=p.length;E<S;E++){d.isInterleavedBufferAttribute?M=p[E]*d.data.stride+d.offset:M=p[E]*x;for(let v=0;v<x;v++)_[b++]=g[M++]}return new pi(_,x,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ei,r=this.index.array,o=this.attributes;for(const d in o){const p=o[d],g=e(p,r);n.setAttribute(d,g)}const c=this.morphAttributes;for(const d in c){const p=[],g=c[d];for(let x=0,y=g.length;x<y;x++){const _=g[x],M=e(_,r);p.push(M)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const o={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],x=[];for(let y=0,_=g.length;y<_;y++){const M=g[y];x.push(M.toJSON(e.data))}x.length>0&&(o[p]=x,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(n))}const c=e.morphAttributes;for(const g in c){const x=[],y=c[g];for(let _=0,M=y.length;_<M;_++)x.push(y[_].clone(n));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,x=h.length;g<x;g++){const y=h[g];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _m=new Ht,Vr=new uh,_l=new ql,ym=new Y,yl=new Y,Sl=new Y,Ml=new Y,Qu=new Y,wl=new Y,Sm=new Y,bl=new Y;class kt extends un{constructor(e=new Ei,n=new dh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=o.length;c<h;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){wl.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const x=d[p],y=c[p];x!==0&&(Qu.fromBufferAttribute(y,e),h?wl.addScaledVector(Qu,x):wl.addScaledVector(Qu.sub(n),x))}n.add(wl)}return n}raycast(e,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),_l.copy(r.boundingSphere),_l.applyMatrix4(c),Vr.copy(e.ray).recast(e.near),!(_l.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(_l,ym)===null||Vr.origin.distanceToSquared(ym)>(e.far-e.near)**2))&&(_m.copy(c).invert(),Vr.copy(e.ray).applyMatrix4(_m),!(r.boundingBox!==null&&Vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Vr)))}_computeIntersections(e,n,r){let o;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,g=c.attributes.uv,x=c.attributes.uv1,y=c.attributes.normal,_=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,E=_.length;b<E;b++){const S=_[b],v=h[S.materialIndex],U=Math.max(S.start,M.start),D=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let P=U,ee=D;P<ee;P+=3){const z=d.getX(P),R=d.getX(P+1),B=d.getX(P+2);o=El(this,v,e,r,g,x,y,z,R,B),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const b=Math.max(0,M.start),E=Math.min(d.count,M.start+M.count);for(let S=b,v=E;S<v;S+=3){const U=d.getX(S),D=d.getX(S+1),P=d.getX(S+2);o=El(this,h,e,r,g,x,y,U,D,P),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,E=_.length;b<E;b++){const S=_[b],v=h[S.materialIndex],U=Math.max(S.start,M.start),D=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let P=U,ee=D;P<ee;P+=3){const z=P,R=P+1,B=P+2;o=El(this,v,e,r,g,x,y,z,R,B),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const b=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let S=b,v=E;S<v;S+=3){const U=S,D=S+1,P=S+2;o=El(this,h,e,r,g,x,y,U,D,P),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function f_(s,e,n,r,o,c,h,d){let p;if(e.side===Un?p=r.intersectTriangle(h,c,o,!0,d):p=r.intersectTriangle(o,c,h,e.side===Er,d),p===null)return null;bl.copy(d),bl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(bl);return g<n.near||g>n.far?null:{distance:g,point:bl.clone(),object:s}}function El(s,e,n,r,o,c,h,d,p,g){s.getVertexPosition(d,yl),s.getVertexPosition(p,Sl),s.getVertexPosition(g,Ml);const x=f_(s,e,n,r,yl,Sl,Ml,Sm);if(x){const y=new Y;di.getBarycoord(Sm,yl,Sl,Ml,y),o&&(x.uv=di.getInterpolatedAttribute(o,d,p,g,y,new at)),c&&(x.uv1=di.getInterpolatedAttribute(c,d,p,g,y,new at)),h&&(x.normal=di.getInterpolatedAttribute(h,d,p,g,y,new Y),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const _={a:d,b:p,c:g,normal:new Y,materialIndex:0};di.getNormal(yl,Sl,Ml,_.normal),x.face=_,x.barycoord=y}return x}class Yt extends Ei{constructor(e=1,n=1,r=1,o=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:h};const d=this;o=Math.floor(o),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],x=[],y=[];let _=0,M=0;b("z","y","x",-1,-1,r,n,e,h,c,0),b("z","y","x",1,-1,r,n,-e,h,c,1),b("x","z","y",1,1,e,r,n,o,h,2),b("x","z","y",1,-1,e,r,-n,o,h,3),b("x","y","z",1,-1,e,n,r,o,c,4),b("x","y","z",-1,-1,e,n,-r,o,c,5),this.setIndex(p),this.setAttribute("position",new wi(g,3)),this.setAttribute("normal",new wi(x,3)),this.setAttribute("uv",new wi(y,2));function b(E,S,v,U,D,P,ee,z,R,B,N){const C=P/R,O=ee/B,ae=P/2,Q=ee/2,H=z/2,oe=R+1,ue=B+1;let se=0,j=0;const de=new Y;for(let le=0;le<ue;le++){const k=le*O-Q;for(let ie=0;ie<oe;ie++){const Le=ie*C-ae;de[E]=Le*U,de[S]=k*D,de[v]=H,g.push(de.x,de.y,de.z),de[E]=0,de[S]=0,de[v]=z>0?1:-1,x.push(de.x,de.y,de.z),y.push(ie/R),y.push(1-le/B),se+=1}}for(let le=0;le<B;le++)for(let k=0;k<R;k++){const ie=_+k+oe*le,Le=_+k+oe*(le+1),J=_+(k+1)+oe*(le+1),fe=_+(k+1)+oe*le;p.push(ie,Le,fe),p.push(Le,J,fe),j+=6}d.addGroup(M,j,N),M+=j,_+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ia(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function bn(s){const e={};for(let n=0;n<s.length;n++){const r=ia(s[n]);for(const o in r)e[o]=r[o]}return e}function p_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function zg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const m_={clone:ia,merge:bn};var g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends sa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=x_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=p_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const h=this.uniforms[o].value;h&&h.isTexture?n.uniforms[o]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?n.uniforms[o]={type:"c",value:h.getHex()}:h&&h.isVector2?n.uniforms[o]={type:"v2",value:h.toArray()}:h&&h.isVector3?n.uniforms[o]={type:"v3",value:h.toArray()}:h&&h.isVector4?n.uniforms[o]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?n.uniforms[o]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?n.uniforms[o]={type:"m4",value:h.toArray()}:n.uniforms[o]={value:h}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Bg extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Wi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new Y,Mm=new at,wm=new at;class Vn extends Bg{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Qd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qd*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,Mm,wm),n.subVectors(wm,Mm)}setViewOffset(e,n,r,o,c,h){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(zl*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*o/p,n-=h.offsetY*r/g,o*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const zs=-90,Bs=1;class v_ extends un{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Vn(zs,Bs,e,n);o.layers=this.layers,this.add(o);const c=new Vn(zs,Bs,e,n);c.layers=this.layers,this.add(c);const h=new Vn(zs,Bs,e,n);h.layers=this.layers,this.add(h);const d=new Vn(zs,Bs,e,n);d.layers=this.layers,this.add(d);const p=new Vn(zs,Bs,e,n);p.layers=this.layers,this.add(p);const g=new Vn(zs,Bs,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,c,h,d,p]=n;for(const g of n)this.remove(g);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Vl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,g,x]=this.children,y=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,c),e.setRenderTarget(r,1,o),e.render(n,h),e.setRenderTarget(r,2,o),e.render(n,d),e.setRenderTarget(r,3,o),e.render(n,p),e.setRenderTarget(r,4,o),e.render(n,g),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(n,x),e.setRenderTarget(y,_,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class Hg extends kn{constructor(e,n,r,o,c,h,d,p,g,x){e=e!==void 0?e:[],n=n!==void 0?n:Js,super(e,n,r,o,c,h,d,p,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class __ extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Hg(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Mi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Yt(5,5,5),c=new Tr({name:"CubemapFromEquirect",uniforms:ia(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Un,blending:wr});c.uniforms.tEquirect.value=n;const h=new kt(o,c),d=n.minFilter;return n.minFilter===Zr&&(n.minFilter=Mi),new v_(1,10,this).update(e,h),n.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,n,r,o){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(n,r,o);e.setRenderTarget(c)}}const Ju=new Y,y_=new Y,S_=new ut;class Sr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=Ju.subVectors(r,n).cross(y_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Ju),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||S_.getNormalMatrix(e),o=this.coplanarPoint(Ju).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new ql,Tl=new Y;class hh{constructor(e=new Sr,n=new Sr,r=new Sr,o=new Sr,c=new Sr,h=new Sr){this.planes=[e,n,r,o,c,h]}set(e,n,r,o,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(h),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Wi){const r=this.planes,o=e.elements,c=o[0],h=o[1],d=o[2],p=o[3],g=o[4],x=o[5],y=o[6],_=o[7],M=o[8],b=o[9],E=o[10],S=o[11],v=o[12],U=o[13],D=o[14],P=o[15];if(r[0].setComponents(p-c,_-g,S-M,P-v).normalize(),r[1].setComponents(p+c,_+g,S+M,P+v).normalize(),r[2].setComponents(p+h,_+x,S+b,P+U).normalize(),r[3].setComponents(p-h,_-x,S-b,P-U).normalize(),r[4].setComponents(p-d,_-y,S-E,P-D).normalize(),n===Wi)r[5].setComponents(p+d,_+y,S+E,P+D).normalize();else if(n===Vl)r[5].setComponents(d,y,E,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Tl.x=o.normal.x>0?e.max.x:e.min.x,Tl.y=o.normal.y>0?e.max.y:e.min.y,Tl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jg(){let s=null,e=!1,n=null,r=null;function o(c,h){n(c,h),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function M_(s){const e=new WeakMap;function n(d,p){const g=d.array,x=d.usage,y=g.byteLength,_=s.createBuffer();s.bindBuffer(p,_),s.bufferData(p,g,x),d.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:y}}function r(d,p,g){const x=p.array,y=p.updateRanges;if(s.bindBuffer(g,d),y.length===0)s.bufferSubData(g,0,x);else{y.sort((M,b)=>M.start-b.start);let _=0;for(let M=1;M<y.length;M++){const b=y[_],E=y[M];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++_,y[_]=E)}y.length=_+1;for(let M=0,b=y.length;M<b;M++){const E=y[M];s.bufferSubData(g,E.start*x.BYTES_PER_ELEMENT,x,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(s.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,n(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:o,remove:c,update:h}}class to extends Ei{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const c=e/2,h=n/2,d=Math.floor(r),p=Math.floor(o),g=d+1,x=p+1,y=e/d,_=n/p,M=[],b=[],E=[],S=[];for(let v=0;v<x;v++){const U=v*_-h;for(let D=0;D<g;D++){const P=D*y-c;b.push(P,-U,0),E.push(0,0,1),S.push(D/d),S.push(1-v/p)}}for(let v=0;v<p;v++)for(let U=0;U<d;U++){const D=U+g*v,P=U+g*(v+1),ee=U+1+g*(v+1),z=U+1+g*v;M.push(D,P,z),M.push(P,ee,z)}this.setIndex(M),this.setAttribute("position",new wi(b,3)),this.setAttribute("normal",new wi(E,3)),this.setAttribute("uv",new wi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.width,e.height,e.widthSegments,e.heightSegments)}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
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
#endif`,P_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N_=`#ifdef USE_BATCHING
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
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X_=`#define PI 3.141592653589793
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
} // validated`,q_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$_=`vec3 transformedNormal = objectNormal;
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
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J_="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p1=`uniform bool receiveShadow;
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
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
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
#endif`,S1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,zy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,jy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Yy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,Jy=`uniform vec3 color;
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
}`,eS=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:w_,alphahash_pars_fragment:b_,alphamap_fragment:E_,alphamap_pars_fragment:T_,alphatest_fragment:A_,alphatest_pars_fragment:C_,aomap_fragment:R_,aomap_pars_fragment:P_,batching_pars_vertex:N_,batching_vertex:L_,begin_vertex:D_,beginnormal_vertex:I_,bsdfs:U_,iridescence_fragment:k_,bumpmap_pars_fragment:F_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:z_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:H_,color_fragment:j_,color_pars_fragment:V_,color_pars_vertex:G_,color_vertex:W_,common:X_,cube_uv_reflection_fragment:q_,defaultnormal_vertex:$_,displacementmap_pars_vertex:Y_,displacementmap_vertex:K_,emissivemap_fragment:Z_,emissivemap_pars_fragment:Q_,colorspace_fragment:J_,colorspace_pars_fragment:e1,envmap_fragment:t1,envmap_common_pars_fragment:n1,envmap_pars_fragment:i1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:m1,envmap_vertex:s1,fog_vertex:a1,fog_pars_vertex:o1,fog_fragment:l1,fog_pars_fragment:c1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:f1,lights_pars_begin:p1,lights_toon_fragment:g1,lights_toon_pars_fragment:x1,lights_phong_fragment:v1,lights_phong_pars_fragment:_1,lights_physical_fragment:y1,lights_physical_pars_fragment:S1,lights_fragment_begin:M1,lights_fragment_maps:w1,lights_fragment_end:b1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:C1,map_fragment:R1,map_pars_fragment:P1,map_particle_fragment:N1,map_particle_pars_fragment:L1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:I1,morphinstance_vertex:U1,morphcolor_vertex:k1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:z1,normal_fragment_begin:B1,normal_fragment_maps:H1,normal_pars_fragment:j1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:Y1,opaque_fragment:K1,packing:Z1,premultiplied_alpha_fragment:Q1,project_vertex:J1,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:sy,shadowmap_vertex:ay,shadowmask_pars_fragment:oy,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:uy,skinnormal_vertex:dy,specularmap_fragment:hy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:vy,uv_pars_vertex:_y,uv_vertex:yy,worldpos_vertex:Sy,background_vert:My,background_frag:wy,backgroundCube_vert:by,backgroundCube_frag:Ey,cube_vert:Ty,cube_frag:Ay,depth_vert:Cy,depth_frag:Ry,distanceRGBA_vert:Py,distanceRGBA_frag:Ny,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Iy,linedashed_frag:Uy,meshbasic_vert:ky,meshbasic_frag:Fy,meshlambert_vert:Oy,meshlambert_frag:zy,meshmatcap_vert:By,meshmatcap_frag:Hy,meshnormal_vert:jy,meshnormal_frag:Vy,meshphong_vert:Gy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:qy,meshtoon_vert:$y,meshtoon_frag:Yy,points_vert:Ky,points_frag:Zy,shadow_vert:Qy,shadow_frag:Jy,sprite_vert:eS,sprite_frag:tS},Re={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Si={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Si.physical={uniforms:bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Al={r:0,b:0,g:0},Wr=new bi,nS=new Ht;function iS(s,e,n,r,o,c,h){const d=new xt(0);let p=c===!0?0:1,g,x,y=null,_=0,M=null;function b(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?n:e).get(D)),D}function E(U){let D=!1;const P=b(U);P===null?v(d,p):P&&P.isColor&&(v(P,1),D=!0);const ee=s.xr.getEnvironmentBlendMode();ee==="additive"?r.buffers.color.setClear(0,0,0,1,h):ee==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(U,D){const P=b(D);P&&(P.isCubeTexture||P.mapping===Wl)?(x===void 0&&(x=new kt(new Yt(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:ia(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(ee,z,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),Wr.copy(D.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),x.material.uniforms.envMap.value=P,x.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(nS.makeRotationFromEuler(Wr)),x.material.toneMapped=Mt.getTransfer(P.colorSpace)!==Nt,(y!==P||_!==P.version||M!==s.toneMapping)&&(x.material.needsUpdate=!0,y=P,_=P.version,M=s.toneMapping),x.layers.enableAll(),U.unshift(x,x.geometry,x.material,0,0,null)):P&&P.isTexture&&(g===void 0&&(g=new kt(new to(2,2),new Tr({name:"BackgroundMaterial",uniforms:ia(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=P,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Mt.getTransfer(P.colorSpace)!==Nt,P.matrixAutoUpdate===!0&&P.updateMatrix(),g.material.uniforms.uvTransform.value.copy(P.matrix),(y!==P||_!==P.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,y=P,_=P.version,M=s.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function v(U,D){U.getRGB(Al,zg(s)),r.buffers.color.setClear(Al.r,Al.g,Al.b,D,h)}return{getClearColor:function(){return d},setClearColor:function(U,D=1){d.set(U),p=D,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,v(d,p)},render:E,addToRenderList:S}}function rS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=_(null);let c=o,h=!1;function d(C,O,ae,Q,H){let oe=!1;const ue=y(Q,ae,O);c!==ue&&(c=ue,g(c.object)),oe=M(C,Q,ae,H),oe&&b(C,Q,ae,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(oe||h)&&(h=!1,P(C,O,ae,Q),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function p(){return s.createVertexArray()}function g(C){return s.bindVertexArray(C)}function x(C){return s.deleteVertexArray(C)}function y(C,O,ae){const Q=ae.wireframe===!0;let H=r[C.id];H===void 0&&(H={},r[C.id]=H);let oe=H[O.id];oe===void 0&&(oe={},H[O.id]=oe);let ue=oe[Q];return ue===void 0&&(ue=_(p()),oe[Q]=ue),ue}function _(C){const O=[],ae=[],Q=[];for(let H=0;H<n;H++)O[H]=0,ae[H]=0,Q[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ae,attributeDivisors:Q,object:C,attributes:{},index:null}}function M(C,O,ae,Q){const H=c.attributes,oe=O.attributes;let ue=0;const se=ae.getAttributes();for(const j in se)if(se[j].location>=0){const le=H[j];let k=oe[j];if(k===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),le===void 0||le.attribute!==k||k&&le.data!==k.data)return!0;ue++}return c.attributesNum!==ue||c.index!==Q}function b(C,O,ae,Q){const H={},oe=O.attributes;let ue=0;const se=ae.getAttributes();for(const j in se)if(se[j].location>=0){let le=oe[j];le===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));const k={};k.attribute=le,le&&le.data&&(k.data=le.data),H[j]=k,ue++}c.attributes=H,c.attributesNum=ue,c.index=Q}function E(){const C=c.newAttributes;for(let O=0,ae=C.length;O<ae;O++)C[O]=0}function S(C){v(C,0)}function v(C,O){const ae=c.newAttributes,Q=c.enabledAttributes,H=c.attributeDivisors;ae[C]=1,Q[C]===0&&(s.enableVertexAttribArray(C),Q[C]=1),H[C]!==O&&(s.vertexAttribDivisor(C,O),H[C]=O)}function U(){const C=c.newAttributes,O=c.enabledAttributes;for(let ae=0,Q=O.length;ae<Q;ae++)O[ae]!==C[ae]&&(s.disableVertexAttribArray(ae),O[ae]=0)}function D(C,O,ae,Q,H,oe,ue){ue===!0?s.vertexAttribIPointer(C,O,ae,H,oe):s.vertexAttribPointer(C,O,ae,Q,H,oe)}function P(C,O,ae,Q){E();const H=Q.attributes,oe=ae.getAttributes(),ue=O.defaultAttributeValues;for(const se in oe){const j=oe[se];if(j.location>=0){let de=H[se];if(de===void 0&&(se==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),se==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),de!==void 0){const le=de.normalized,k=de.itemSize,ie=e.get(de);if(ie===void 0)continue;const Le=ie.buffer,J=ie.type,fe=ie.bytesPerElement,Se=J===s.INT||J===s.UNSIGNED_INT||de.gpuType===rh;if(de.isInterleavedBufferAttribute){const ge=de.data,Te=ge.stride,De=de.offset;if(ge.isInstancedInterleavedBuffer){for(let Ye=0;Ye<j.locationSize;Ye++)v(j.location+Ye,ge.meshPerAttribute);C.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ye=0;Ye<j.locationSize;Ye++)S(j.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Ye=0;Ye<j.locationSize;Ye++)D(j.location+Ye,k/j.locationSize,J,le,Te*fe,(De+k/j.locationSize*Ye)*fe,Se)}else{if(de.isInstancedBufferAttribute){for(let ge=0;ge<j.locationSize;ge++)v(j.location+ge,de.meshPerAttribute);C.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ge=0;ge<j.locationSize;ge++)S(j.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let ge=0;ge<j.locationSize;ge++)D(j.location+ge,k/j.locationSize,J,le,k*fe,k/j.locationSize*ge*fe,Se)}}else if(ue!==void 0){const le=ue[se];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(j.location,le);break;case 3:s.vertexAttrib3fv(j.location,le);break;case 4:s.vertexAttrib4fv(j.location,le);break;default:s.vertexAttrib1fv(j.location,le)}}}}U()}function ee(){B();for(const C in r){const O=r[C];for(const ae in O){const Q=O[ae];for(const H in Q)x(Q[H].object),delete Q[H];delete O[ae]}delete r[C]}}function z(C){if(r[C.id]===void 0)return;const O=r[C.id];for(const ae in O){const Q=O[ae];for(const H in Q)x(Q[H].object),delete Q[H];delete O[ae]}delete r[C.id]}function R(C){for(const O in r){const ae=r[O];if(ae[C.id]===void 0)continue;const Q=ae[C.id];for(const H in Q)x(Q[H].object),delete Q[H];delete ae[C.id]}}function B(){N(),h=!0,c!==o&&(c=o,g(c.object))}function N(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:B,resetDefaultState:N,dispose:ee,releaseStatesOfGeometry:z,releaseStatesOfProgram:R,initAttributes:E,enableAttribute:S,disableUnusedAttributes:U}}function sS(s,e,n){let r;function o(g){r=g}function c(g,x){s.drawArrays(r,g,x),n.update(x,r,1)}function h(g,x,y){y!==0&&(s.drawArraysInstanced(r,g,x,y),n.update(x,r,y))}function d(g,x,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,x,0,y);let M=0;for(let b=0;b<y;b++)M+=x[b];n.update(M,r,1)}function p(g,x,y,_){if(y===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)h(g[b],x[b],_[b]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,x,0,_,0,y);let b=0;for(let E=0;E<y;E++)b+=x[E]*_[E];n.update(b,r,1)}}this.setMode=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function aS(s,e,n,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function h(R){return!(R!==hi&&r.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(R){const B=R===Qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==qi&&r.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!B)}function p(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const x=p(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const y=n.logarithmicDepthBuffer===!0,_=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),ee=b>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:y,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:U,maxVaryings:D,maxFragmentUniforms:P,vertexTextures:ee,maxSamples:z}}function oS(s){const e=this;let n=null,r=0,o=!1,c=!1;const h=new Sr,d=new ut,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(y,_){const M=y.length!==0||_||r!==0||o;return o=_,r=y.length,M},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,_){n=x(y,_,0)},this.setState=function(y,_,M){const b=y.clippingPlanes,E=y.clipIntersection,S=y.clipShadows,v=s.get(y);if(!o||b===null||b.length===0||c&&!S)c?x(null):g();else{const U=c?0:r,D=U*4;let P=v.clippingState||null;p.value=P,P=x(b,_,D,M);for(let ee=0;ee!==D;++ee)P[ee]=n[ee];v.clippingState=P,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=U}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(y,_,M,b){const E=y!==null?y.length:0;let S=null;if(E!==0){if(S=p.value,b!==!0||S===null){const v=M+E*4,U=_.matrixWorldInverse;d.getNormalMatrix(U),(S===null||S.length<v)&&(S=new Float32Array(v));for(let D=0,P=M;D!==E;++D,P+=4)h.copy(y[D]).applyMatrix4(U,d),h.normal.toArray(S,P),S[P+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function lS(s){let e=new WeakMap;function n(h,d){return d===Md?h.mapping=Js:d===wd&&(h.mapping=ea),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Md||d===wd)if(e.has(h)){const p=e.get(h).texture;return n(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new __(p.height);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",o),n(g.texture,h.mapping)}else return null}}return h}function o(h){const d=h.target;d.removeEventListener("dispose",o);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class Vg extends Bg{constructor(e=-1,n=1,r=1,o=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,d-=x*this.view.offsetY,p=d-x*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Gs=4,bm=[.125,.215,.35,.446,.526,.582],Yr=20,ed=new Vg,Em=new xt;let td=null,nd=0,id=0,rd=!1;const qr=(1+Math.sqrt(5))/2,Hs=1/qr,Tm=[new Y(-qr,Hs,0),new Y(qr,Hs,0),new Y(-Hs,0,qr),new Y(Hs,0,qr),new Y(0,qr,-Hs),new Y(0,qr,Hs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class Am{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100){td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(td,nd,id),this._renderer.xr.enabled=rd,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Js||e.mapping===ea?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Qa,format:hi,colorSpace:ra,depthBuffer:!1},o=Cm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cS(c)),this._blurMaterial=uS(c,e,n)}return o}_compileMaterial(e){const n=new kt(this._lodPlanes[0],e);this._renderer.compile(n,ed)}_sceneToCubeUV(e,n,r,o){const d=new Vn(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,y=x.autoClear,_=x.toneMapping;x.getClearColor(Em),x.toneMapping=br,x.autoClear=!1;const M=new dh({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),b=new kt(new Yt,M);let E=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,E=!0):(M.color.copy(Em),E=!0);for(let v=0;v<6;v++){const U=v%3;U===0?(d.up.set(0,p[v],0),d.lookAt(g[v],0,0)):U===1?(d.up.set(0,0,p[v]),d.lookAt(0,g[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,g[v]));const D=this._cubeSize;Cl(o,U*D,v>2?D:0,D,D),x.setRenderTarget(o),E&&x.render(b,d),x.render(e,d)}b.geometry.dispose(),b.material.dispose(),x.toneMapping=_,x.autoClear=y,e.background=S}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===Js||e.mapping===ea;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());const c=o?this._cubemapMaterial:this._equirectMaterial,h=new kt(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;Cl(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(h,ed)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Tm[(o-c-1)%Tm.length];this._blur(e,c-1,c,h,d)}n.autoClear=r}_blur(e,n,r,o,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,n,r,o,"latitudinal",c),this._halfBlur(h,e,r,r,o,"longitudinal",c)}_halfBlur(e,n,r,o,c,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,y=new kt(this._lodPlanes[o],g),_=g.uniforms,M=this._sizeLods[r]-1,b=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Yr-1),E=c/b,S=isFinite(c)?1+Math.floor(x*E):Yr;S>Yr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Yr}`);const v=[];let U=0;for(let R=0;R<Yr;++R){const B=R/E,N=Math.exp(-B*B/2);v.push(N),R===0?U+=N:R<S&&(U+=2*N)}for(let R=0;R<v.length;R++)v[R]=v[R]/U;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=v,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:D}=this;_.dTheta.value=b,_.mipInt.value=D-r;const P=this._sizeLods[o],ee=3*P*(o>D-Gs?o-D+Gs:0),z=4*(this._cubeSize-P);Cl(n,ee,z,3*P,2*P),p.setRenderTarget(n),p.render(y,ed)}}function cS(s){const e=[],n=[],r=[];let o=s;const c=s-Gs+1+bm.length;for(let h=0;h<c;h++){const d=Math.pow(2,o);n.push(d);let p=1/d;h>s-Gs?p=bm[h-s+Gs-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),x=-g,y=1+g,_=[x,x,y,x,y,y,x,x,y,y,x,y],M=6,b=6,E=3,S=2,v=1,U=new Float32Array(E*b*M),D=new Float32Array(S*b*M),P=new Float32Array(v*b*M);for(let z=0;z<M;z++){const R=z%3*2/3-1,B=z>2?0:-1,N=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];U.set(N,E*b*z),D.set(_,S*b*z);const C=[z,z,z,z,z,z];P.set(C,v*b*z)}const ee=new Ei;ee.setAttribute("position",new pi(U,E)),ee.setAttribute("uv",new pi(D,S)),ee.setAttribute("faceIndex",new pi(P,v)),e.push(ee),o>Gs&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Cm(s,e,n){const r=new ts(s,e,n);return r.texture.mapping=Wl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cl(s,e,n,r,o){s.viewport.set(e,n,r,o),s.scissor.set(e,n,r,o)}function uS(s,e,n){const r=new Float32Array(Yr),o=new Y(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:fh(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function Rm(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function Pm(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function dS(s){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===Md||p===wd,x=p===Js||p===ea;if(g||x){let y=e.get(d);const _=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Am(s)),y=g?n.fromEquirectangular(d,y):n.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),y.texture;if(y!==void 0)return y.texture;{const M=d.image;return g&&M&&M.height>0||x&&M&&o(M)?(n===null&&(n=new Am(s)),y=g?n.fromEquirectangular(d):n.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,e.set(d,y),d.addEventListener("dispose",c),y.texture):null}}}return d}function o(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function hS(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&qa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function fS(s,e,n,r){const o={},c=new WeakMap;function h(y){const _=y.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);for(const b in _.morphAttributes){const E=_.morphAttributes[b];for(let S=0,v=E.length;S<v;S++)e.remove(E[S])}_.removeEventListener("dispose",h),delete o[_.id];const M=c.get(_);M&&(e.remove(M),c.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function d(y,_){return o[_.id]===!0||(_.addEventListener("dispose",h),o[_.id]=!0,n.memory.geometries++),_}function p(y){const _=y.attributes;for(const b in _)e.update(_[b],s.ARRAY_BUFFER);const M=y.morphAttributes;for(const b in M){const E=M[b];for(let S=0,v=E.length;S<v;S++)e.update(E[S],s.ARRAY_BUFFER)}}function g(y){const _=[],M=y.index,b=y.attributes.position;let E=0;if(M!==null){const U=M.array;E=M.version;for(let D=0,P=U.length;D<P;D+=3){const ee=U[D+0],z=U[D+1],R=U[D+2];_.push(ee,z,z,R,R,ee)}}else if(b!==void 0){const U=b.array;E=b.version;for(let D=0,P=U.length/3-1;D<P;D+=3){const ee=D+0,z=D+1,R=D+2;_.push(ee,z,z,R,R,ee)}}else return;const S=new(Lg(_)?Og:Fg)(_,1);S.version=E;const v=c.get(y);v&&e.remove(v),c.set(y,S)}function x(y){const _=c.get(y);if(_){const M=y.index;M!==null&&_.version<M.version&&g(y)}else g(y);return c.get(y)}return{get:d,update:p,getWireframeAttribute:x}}function pS(s,e,n){let r;function o(_){r=_}let c,h;function d(_){c=_.type,h=_.bytesPerElement}function p(_,M){s.drawElements(r,M,c,_*h),n.update(M,r,1)}function g(_,M,b){b!==0&&(s.drawElementsInstanced(r,M,c,_*h,b),n.update(M,r,b))}function x(_,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,_,0,b);let S=0;for(let v=0;v<b;v++)S+=M[v];n.update(S,r,1)}function y(_,M,b,E){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<_.length;v++)g(_[v]/h,M[v],E[v]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,c,_,0,E,0,b);let v=0;for(let U=0;U<b;U++)v+=M[U]*E[U];n.update(v,r,1)}}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=y}function mS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(n.calls++,h){case s.TRIANGLES:n.triangles+=d*(c/3);break;case s.LINES:n.lines+=d*(c/2);break;case s.LINE_STRIP:n.lines+=d*(c-1);break;case s.LINE_LOOP:n.lines+=d*c;break;case s.POINTS:n.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function gS(s,e,n){const r=new WeakMap,o=new Dt;function c(h,d,p){const g=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=x!==void 0?x.length:0;let _=r.get(d);if(_===void 0||_.count!==y){let C=function(){B.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var M=C;_!==void 0&&_.texture.dispose();const b=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let P=0;b===!0&&(P=1),E===!0&&(P=2),S===!0&&(P=3);let ee=d.attributes.position.count*P,z=1;ee>e.maxTextureSize&&(z=Math.ceil(ee/e.maxTextureSize),ee=e.maxTextureSize);const R=new Float32Array(ee*z*4*y),B=new Ig(R,ee,z,y);B.type=Gi,B.needsUpdate=!0;const N=P*4;for(let O=0;O<y;O++){const ae=v[O],Q=U[O],H=D[O],oe=ee*z*4*O;for(let ue=0;ue<ae.count;ue++){const se=ue*N;b===!0&&(o.fromBufferAttribute(ae,ue),R[oe+se+0]=o.x,R[oe+se+1]=o.y,R[oe+se+2]=o.z,R[oe+se+3]=0),E===!0&&(o.fromBufferAttribute(Q,ue),R[oe+se+4]=o.x,R[oe+se+5]=o.y,R[oe+se+6]=o.z,R[oe+se+7]=0),S===!0&&(o.fromBufferAttribute(H,ue),R[oe+se+8]=o.x,R[oe+se+9]=o.y,R[oe+se+10]=o.z,R[oe+se+11]=H.itemSize===4?o.w:1)}}_={count:y,texture:B,size:new at(ee,z)},r.set(d,_),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",h.morphTexture,n);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const E=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:c}}function xS(s,e,n,r){let o=new WeakMap;function c(p){const g=r.render.frame,x=p.geometry,y=e.get(p,x);if(o.get(y)!==g&&(e.update(y),o.set(y,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,g))),p.isSkinnedMesh){const _=p.skeleton;o.get(_)!==g&&(_.update(),o.set(_,g))}return y}function h(){o=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:h}}class Gg extends kn{constructor(e,n,r,o,c,h,d,p,g,x=$s){if(x!==$s&&x!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===$s&&(r=es),r===void 0&&x===na&&(r=ta),super(null,o,c,h,d,p,x,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=d!==void 0?d:fi,this.minFilter=p!==void 0?p:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Wg=new kn,Nm=new Gg(1,1),Xg=new Ig,qg=new i_,$g=new Hg,Lm=[],Dm=[],Im=new Float32Array(16),Um=new Float32Array(9),km=new Float32Array(4);function aa(s,e,n){const r=s[0];if(r<=0||r>0)return s;const o=e*n;let c=Lm[o];if(c===void 0&&(c=new Float32Array(o),Lm[o]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=n,s[h].toArray(c,d)}return c}function tn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function nn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function $l(s,e){let n=Dm[e];n===void 0&&(n=new Int32Array(e),Dm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function vS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function _S(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2fv(this.addr,e),nn(n,e)}}function yS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(tn(n,e))return;s.uniform3fv(this.addr,e),nn(n,e)}}function SS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4fv(this.addr,e),nn(n,e)}}function MS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;km.set(r),s.uniformMatrix2fv(this.addr,!1,km),nn(n,r)}}function wS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;Um.set(r),s.uniformMatrix3fv(this.addr,!1,Um),nn(n,r)}}function bS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;Im.set(r),s.uniformMatrix4fv(this.addr,!1,Im),nn(n,r)}}function ES(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function TS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2iv(this.addr,e),nn(n,e)}}function AS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;s.uniform3iv(this.addr,e),nn(n,e)}}function CS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4iv(this.addr,e),nn(n,e)}}function RS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function PS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2uiv(this.addr,e),nn(n,e)}}function NS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;s.uniform3uiv(this.addr,e),nn(n,e)}}function LS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4uiv(this.addr,e),nn(n,e)}}function DS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(Nm.compareFunction=Ng,c=Nm):c=Wg,n.setTexture2D(e||c,o)}function IS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||qg,o)}function US(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||$g,o)}function kS(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||Xg,o)}function FS(s){switch(s){case 5126:return vS;case 35664:return _S;case 35665:return yS;case 35666:return SS;case 35674:return MS;case 35675:return wS;case 35676:return bS;case 5124:case 35670:return ES;case 35667:case 35671:return TS;case 35668:case 35672:return AS;case 35669:case 35673:return CS;case 5125:return RS;case 36294:return PS;case 36295:return NS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return DS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return kS}}function OS(s,e){s.uniform1fv(this.addr,e)}function zS(s,e){const n=aa(e,this.size,2);s.uniform2fv(this.addr,n)}function BS(s,e){const n=aa(e,this.size,3);s.uniform3fv(this.addr,n)}function HS(s,e){const n=aa(e,this.size,4);s.uniform4fv(this.addr,n)}function jS(s,e){const n=aa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function VS(s,e){const n=aa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function GS(s,e){const n=aa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function WS(s,e){s.uniform1iv(this.addr,e)}function XS(s,e){s.uniform2iv(this.addr,e)}function qS(s,e){s.uniform3iv(this.addr,e)}function $S(s,e){s.uniform4iv(this.addr,e)}function YS(s,e){s.uniform1uiv(this.addr,e)}function KS(s,e){s.uniform2uiv(this.addr,e)}function ZS(s,e){s.uniform3uiv(this.addr,e)}function QS(s,e){s.uniform4uiv(this.addr,e)}function JS(s,e,n){const r=this.cache,o=e.length,c=$l(n,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)n.setTexture2D(e[h]||Wg,c[h])}function eM(s,e,n){const r=this.cache,o=e.length,c=$l(n,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)n.setTexture3D(e[h]||qg,c[h])}function tM(s,e,n){const r=this.cache,o=e.length,c=$l(n,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)n.setTextureCube(e[h]||$g,c[h])}function nM(s,e,n){const r=this.cache,o=e.length,c=$l(n,o);tn(r,c)||(s.uniform1iv(this.addr,c),nn(r,c));for(let h=0;h!==o;++h)n.setTexture2DArray(e[h]||Xg,c[h])}function iM(s){switch(s){case 5126:return OS;case 35664:return zS;case 35665:return BS;case 35666:return HS;case 35674:return jS;case 35675:return VS;case 35676:return GS;case 5124:case 35670:return WS;case 35667:case 35671:return XS;case 35668:case 35672:return qS;case 35669:case 35673:return $S;case 5125:return YS;case 36294:return KS;case 36295:return ZS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}class rM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=FS(n.type)}}class sM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=iM(n.type)}}class aM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let c=0,h=o.length;c!==h;++c){const d=o[c];d.setValue(e,n[d.id],r)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function Fm(s,e){s.seq.push(e),s.map[e.id]=e}function oM(s,e,n){const r=s.name,o=r.length;for(sd.lastIndex=0;;){const c=sd.exec(r),h=sd.lastIndex;let d=c[1];const p=c[2]==="]",g=c[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===o){Fm(n,g===void 0?new rM(d,s,e):new sM(d,s,e));break}else{let y=n.map[d];y===void 0&&(y=new aM(d),Fm(n,y)),n=y}}}class Bl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(n,o),h=e.getUniformLocation(n,c.name);oM(c,h,this)}}setValue(e,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let c=0,h=n.length;c!==h;++c){const d=n[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,c=e.length;o!==c;++o){const h=e[o];h.id in n&&r.push(h)}return r}}function Om(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const lM=37297;let cM=0;function uM(s,e){const n=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let h=o;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${n[h]}`)}return r.join(`
`)}const zm=new ut;function dM(s){Mt._getMatrix(zm,Mt.workingColorSpace,s);const e=`mat3( ${zm.elements.map(n=>n.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Xl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bm(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const h=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+uM(s.getShaderSource(e),h)}else return o}function hM(s,e){const n=dM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function fM(s,e){let n;switch(e){case Pv:n="Linear";break;case Nv:n="Reinhard";break;case Lv:n="Cineon";break;case vg:n="ACESFilmic";break;case Iv:n="AgX";break;case Uv:n="Neutral";break;case Dv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Rl=new Y;function pM(){Mt.getLuminanceCoefficients(Rl);const s=Rl.x.toFixed(4),e=Rl.y.toFixed(4),n=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function gM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function xM(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),h=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),n[h]={type:c.type,location:s.getAttribLocation(e,h),locationSize:d}}return n}function $a(s){return s!==""}function Hm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(s){return s.replace(vM,yM)}const _M=new Map;function yM(s,e){let n=dt[e];if(n===void 0){const r=_M.get(e);if(r!==void 0)n=dt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Jd(n)}const SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(s){return s.replace(SM,MM)}function MM(s,e,n,r){let o="";for(let c=parseInt(e);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Gm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===gg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function bM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case ea:e="ENVMAP_TYPE_CUBE";break;case Wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ea:e="ENVMAP_MODE_REFRACTION";break}return e}function TM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xg:e="ENVMAP_BLENDING_MULTIPLY";break;case Cv:e="ENVMAP_BLENDING_MIX";break;case Rv:e="ENVMAP_BLENDING_ADD";break}return e}function AM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function CM(s,e,n,r){const o=s.getContext(),c=n.defines;let h=n.vertexShader,d=n.fragmentShader;const p=wM(n),g=bM(n),x=EM(n),y=TM(n),_=AM(n),M=mM(n),b=gM(c),E=o.createProgram();let S,v,U=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter($a).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter($a).join(`
`),v.length>0&&(v+=`
`)):(S=[Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+x:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),v=[Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+x:"",n.envMap?"#define "+y:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==br?"#define TONE_MAPPING":"",n.toneMapping!==br?dt.tonemapping_pars_fragment:"",n.toneMapping!==br?fM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,hM("linearToOutputTexel",n.outputColorSpace),pM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter($a).join(`
`)),h=Jd(h),h=Hm(h,n),h=jm(h,n),d=Jd(d),d=Hm(d,n),d=jm(d,n),h=Vm(h),d=Vm(d),n.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",n.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=U+S+h,P=U+v+d,ee=Om(o,o.VERTEX_SHADER,D),z=Om(o,o.FRAGMENT_SHADER,P);o.attachShader(E,ee),o.attachShader(E,z),n.index0AttributeName!==void 0?o.bindAttribLocation(E,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function R(O){if(s.debug.checkShaderErrors){const ae=o.getProgramInfoLog(E).trim(),Q=o.getShaderInfoLog(ee).trim(),H=o.getShaderInfoLog(z).trim();let oe=!0,ue=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,ee,z);else{const se=Bm(o,ee,"vertex"),j=Bm(o,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ae+`
`+se+`
`+j)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(Q===""||H==="")&&(ue=!1);ue&&(O.diagnostics={runnable:oe,programLog:ae,vertexShader:{log:Q,prefix:S},fragmentShader:{log:H,prefix:v}})}o.deleteShader(ee),o.deleteShader(z),B=new Bl(o,E),N=xM(o,E)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let N;this.getAttributes=function(){return N===void 0&&R(this),N};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(E,lM)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cM++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=ee,this.fragmentShader=z,this}let RM=0;class PM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(o)===!1&&(h.add(o),o.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new NM(e),n.set(e,r)),r}}class NM{constructor(e){this.id=RM++,this.code=e,this.usedTimes=0}}function LM(s,e,n,r,o,c,h){const d=new Ug,p=new PM,g=new Set,x=[],y=o.logarithmicDepthBuffer,_=o.vertexTextures;let M=o.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(N){return g.add(N),N===0?"uv":`uv${N}`}function S(N,C,O,ae,Q){const H=ae.fog,oe=Q.geometry,ue=N.isMeshStandardMaterial?ae.environment:null,se=(N.isMeshStandardMaterial?n:e).get(N.envMap||ue),j=se&&se.mapping===Wl?se.image.height:null,de=b[N.type];N.precision!==null&&(M=o.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const le=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,k=le!==void 0?le.length:0;let ie=0;oe.morphAttributes.position!==void 0&&(ie=1),oe.morphAttributes.normal!==void 0&&(ie=2),oe.morphAttributes.color!==void 0&&(ie=3);let Le,J,fe,Se;if(de){const yt=Si[de];Le=yt.vertexShader,J=yt.fragmentShader}else Le=N.vertexShader,J=N.fragmentShader,p.update(N),fe=p.getVertexShaderID(N),Se=p.getFragmentShaderID(N);const ge=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),De=Q.isInstancedMesh===!0,Ye=Q.isBatchedMesh===!0,Tt=!!N.map,lt=!!N.matcap,Rt=!!se,W=!!N.aoMap,Xt=!!N.lightMap,ht=!!N.bumpMap,ct=!!N.normalMap,Ke=!!N.displacementMap,wt=!!N.emissiveMap,qe=!!N.metalnessMap,L=!!N.roughnessMap,T=N.anisotropy>0,$=N.clearcoat>0,he=N.dispersion>0,xe=N.iridescence>0,pe=N.sheen>0,He=N.transmission>0,Ae=T&&!!N.anisotropyMap,Ue=$&&!!N.clearcoatMap,ft=$&&!!N.clearcoatNormalMap,Me=$&&!!N.clearcoatRoughnessMap,Oe=xe&&!!N.iridescenceMap,Je=xe&&!!N.iridescenceThicknessMap,et=pe&&!!N.sheenColorMap,ze=pe&&!!N.sheenRoughnessMap,mt=!!N.specularMap,rt=!!N.specularColorMap,Ct=!!N.specularIntensityMap,G=He&&!!N.transmissionMap,Ce=He&&!!N.thicknessMap,ce=!!N.gradientMap,me=!!N.alphaMap,Ne=N.alphaTest>0,Pe=!!N.alphaHash,st=!!N.extensions;let Ft=br;N.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ft=s.toneMapping);const Kt={shaderID:de,shaderType:N.type,shaderName:N.name,vertexShader:Le,fragmentShader:J,defines:N.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Ye,batchingColor:Ye&&Q._colorsTexture!==null,instancing:De,instancingColor:De&&Q.instanceColor!==null,instancingMorph:De&&Q.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ge===null?s.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ra,alphaToCoverage:!!N.alphaToCoverage,map:Tt,matcap:lt,envMap:Rt,envMapMode:Rt&&se.mapping,envMapCubeUVHeight:j,aoMap:W,lightMap:Xt,bumpMap:ht,normalMap:ct,displacementMap:_&&Ke,emissiveMap:wt,normalMapObjectSpace:ct&&N.normalMapType===zv,normalMapTangentSpace:ct&&N.normalMapType===Pg,metalnessMap:qe,roughnessMap:L,anisotropy:T,anisotropyMap:Ae,clearcoat:$,clearcoatMap:Ue,clearcoatNormalMap:ft,clearcoatRoughnessMap:Me,dispersion:he,iridescence:xe,iridescenceMap:Oe,iridescenceThicknessMap:Je,sheen:pe,sheenColorMap:et,sheenRoughnessMap:ze,specularMap:mt,specularColorMap:rt,specularIntensityMap:Ct,transmission:He,transmissionMap:G,thicknessMap:Ce,gradientMap:ce,opaque:N.transparent===!1&&N.blending===qs&&N.alphaToCoverage===!1,alphaMap:me,alphaTest:Ne,alphaHash:Pe,combine:N.combine,mapUv:Tt&&E(N.map.channel),aoMapUv:W&&E(N.aoMap.channel),lightMapUv:Xt&&E(N.lightMap.channel),bumpMapUv:ht&&E(N.bumpMap.channel),normalMapUv:ct&&E(N.normalMap.channel),displacementMapUv:Ke&&E(N.displacementMap.channel),emissiveMapUv:wt&&E(N.emissiveMap.channel),metalnessMapUv:qe&&E(N.metalnessMap.channel),roughnessMapUv:L&&E(N.roughnessMap.channel),anisotropyMapUv:Ae&&E(N.anisotropyMap.channel),clearcoatMapUv:Ue&&E(N.clearcoatMap.channel),clearcoatNormalMapUv:ft&&E(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&E(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&E(N.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&E(N.iridescenceThicknessMap.channel),sheenColorMapUv:et&&E(N.sheenColorMap.channel),sheenRoughnessMapUv:ze&&E(N.sheenRoughnessMap.channel),specularMapUv:mt&&E(N.specularMap.channel),specularColorMapUv:rt&&E(N.specularColorMap.channel),specularIntensityMapUv:Ct&&E(N.specularIntensityMap.channel),transmissionMapUv:G&&E(N.transmissionMap.channel),thicknessMapUv:Ce&&E(N.thicknessMap.channel),alphaMapUv:me&&E(N.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(ct||T),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!oe.attributes.uv&&(Tt||me),fog:!!H,useFog:N.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Te,skinning:Q.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Tt&&N.map.isVideoTexture===!0&&Mt.getTransfer(N.map.colorSpace)===Nt,decodeVideoTextureEmissive:wt&&N.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(N.emissiveMap.colorSpace)===Nt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Vi,flipSided:N.side===Un,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:st&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&N.extensions.multiDraw===!0||Ye)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Kt.vertexUv1s=g.has(1),Kt.vertexUv2s=g.has(2),Kt.vertexUv3s=g.has(3),g.clear(),Kt}function v(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const O in N.defines)C.push(O),C.push(N.defines[O]);return N.isRawShaderMaterial===!1&&(U(C,N),D(C,N),C.push(s.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function U(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function D(N,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),N.push(d.mask)}function P(N){const C=b[N.type];let O;if(C){const ae=Si[C];O=m_.clone(ae.uniforms)}else O=N.uniforms;return O}function ee(N,C){let O;for(let ae=0,Q=x.length;ae<Q;ae++){const H=x[ae];if(H.cacheKey===C){O=H,++O.usedTimes;break}}return O===void 0&&(O=new CM(s,C,N,c),x.push(O)),O}function z(N){if(--N.usedTimes===0){const C=x.indexOf(N);x[C]=x[x.length-1],x.pop(),N.destroy()}}function R(N){p.remove(N)}function B(){p.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:P,acquireProgram:ee,releaseProgram:z,releaseShaderCache:R,programs:x,dispose:B}}function DM(){let s=new WeakMap;function e(h){return s.has(h)}function n(h){let d=s.get(h);return d===void 0&&(d={},s.set(h,d)),d}function r(h){s.delete(h)}function o(h,d,p){s.get(h)[d]=p}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:c}}function IM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Wm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Xm(){const s=[];let e=0;const n=[],r=[],o=[];function c(){e=0,n.length=0,r.length=0,o.length=0}function h(y,_,M,b,E,S){let v=s[e];return v===void 0?(v={id:y.id,object:y,geometry:_,material:M,groupOrder:b,renderOrder:y.renderOrder,z:E,group:S},s[e]=v):(v.id=y.id,v.object=y,v.geometry=_,v.material=M,v.groupOrder=b,v.renderOrder=y.renderOrder,v.z=E,v.group=S),e++,v}function d(y,_,M,b,E,S){const v=h(y,_,M,b,E,S);M.transmission>0?r.push(v):M.transparent===!0?o.push(v):n.push(v)}function p(y,_,M,b,E,S){const v=h(y,_,M,b,E,S);M.transmission>0?r.unshift(v):M.transparent===!0?o.unshift(v):n.unshift(v)}function g(y,_){n.length>1&&n.sort(y||IM),r.length>1&&r.sort(_||Wm),o.length>1&&o.sort(_||Wm)}function x(){for(let y=e,_=s.length;y<_;y++){const M=s[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:d,unshift:p,finish:x,sort:g}}function UM(){let s=new WeakMap;function e(r,o){const c=s.get(r);let h;return c===void 0?(h=new Xm,s.set(r,[h])):o>=c.length?(h=new Xm,c.push(h)):h=c[o],h}function n(){s=new WeakMap}return{get:e,dispose:n}}function kM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Y,color:new xt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=n,n}}}function FM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let OM=0;function zM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function BM(s){const e=new kM,n=FM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new Y);const o=new Y,c=new Ht,h=new Ht;function d(g){let x=0,y=0,_=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let M=0,b=0,E=0,S=0,v=0,U=0,D=0,P=0,ee=0,z=0,R=0;g.sort(zM);for(let N=0,C=g.length;N<C;N++){const O=g[N],ae=O.color,Q=O.intensity,H=O.distance,oe=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)x+=ae.r*Q,y+=ae.g*Q,_+=ae.b*Q;else if(O.isLightProbe){for(let ue=0;ue<9;ue++)r.probe[ue].addScaledVector(O.sh.coefficients[ue],Q);R++}else if(O.isDirectionalLight){const ue=e.get(O);if(ue.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const se=O.shadow,j=n.get(O);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,r.directionalShadow[M]=j,r.directionalShadowMap[M]=oe,r.directionalShadowMatrix[M]=O.shadow.matrix,U++}r.directional[M]=ue,M++}else if(O.isSpotLight){const ue=e.get(O);ue.position.setFromMatrixPosition(O.matrixWorld),ue.color.copy(ae).multiplyScalar(Q),ue.distance=H,ue.coneCos=Math.cos(O.angle),ue.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ue.decay=O.decay,r.spot[E]=ue;const se=O.shadow;if(O.map&&(r.spotLightMap[ee]=O.map,ee++,se.updateMatrices(O),O.castShadow&&z++),r.spotLightMatrix[E]=se.matrix,O.castShadow){const j=n.get(O);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,r.spotShadow[E]=j,r.spotShadowMap[E]=oe,P++}E++}else if(O.isRectAreaLight){const ue=e.get(O);ue.color.copy(ae).multiplyScalar(Q),ue.halfWidth.set(O.width*.5,0,0),ue.halfHeight.set(0,O.height*.5,0),r.rectArea[S]=ue,S++}else if(O.isPointLight){const ue=e.get(O);if(ue.color.copy(O.color).multiplyScalar(O.intensity),ue.distance=O.distance,ue.decay=O.decay,O.castShadow){const se=O.shadow,j=n.get(O);j.shadowIntensity=se.intensity,j.shadowBias=se.bias,j.shadowNormalBias=se.normalBias,j.shadowRadius=se.radius,j.shadowMapSize=se.mapSize,j.shadowCameraNear=se.camera.near,j.shadowCameraFar=se.camera.far,r.pointShadow[b]=j,r.pointShadowMap[b]=oe,r.pointShadowMatrix[b]=O.shadow.matrix,D++}r.point[b]=ue,b++}else if(O.isHemisphereLight){const ue=e.get(O);ue.skyColor.copy(O.color).multiplyScalar(Q),ue.groundColor.copy(O.groundColor).multiplyScalar(Q),r.hemi[v]=ue,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=y,r.ambient[2]=_;const B=r.hash;(B.directionalLength!==M||B.pointLength!==b||B.spotLength!==E||B.rectAreaLength!==S||B.hemiLength!==v||B.numDirectionalShadows!==U||B.numPointShadows!==D||B.numSpotShadows!==P||B.numSpotMaps!==ee||B.numLightProbes!==R)&&(r.directional.length=M,r.spot.length=E,r.rectArea.length=S,r.point.length=b,r.hemi.length=v,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=P+ee-z,r.spotLightMap.length=ee,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=R,B.directionalLength=M,B.pointLength=b,B.spotLength=E,B.rectAreaLength=S,B.hemiLength=v,B.numDirectionalShadows=U,B.numPointShadows=D,B.numSpotShadows=P,B.numSpotMaps=ee,B.numLightProbes=R,r.version=OM++)}function p(g,x){let y=0,_=0,M=0,b=0,E=0;const S=x.matrixWorldInverse;for(let v=0,U=g.length;v<U;v++){const D=g[v];if(D.isDirectionalLight){const P=r.directional[y];P.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(S),y++}else if(D.isSpotLight){const P=r.spot[M];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(S),P.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(S),M++}else if(D.isRectAreaLight){const P=r.rectArea[b];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(S),h.identity(),c.copy(D.matrixWorld),c.premultiply(S),h.extractRotation(c),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),b++}else if(D.isPointLight){const P=r.point[_];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(S),_++}else if(D.isHemisphereLight){const P=r.hemi[E];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(S),E++}}}return{setup:d,setupView:p,state:r}}function qm(s){const e=new BM(s),n=[],r=[];function o(x){g.camera=x,n.length=0,r.length=0}function c(x){n.push(x)}function h(x){r.push(x)}function d(){e.setup(n)}function p(x){e.setupView(n,x)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function HM(s){let e=new WeakMap;function n(o,c=0){const h=e.get(o);let d;return h===void 0?(d=new qm(s),e.set(o,[d])):c>=h.length?(d=new qm(s),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:n,dispose:r}}class jM extends sa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class VM extends sa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`;function XM(s,e,n){let r=new hh;const o=new at,c=new at,h=new Dt,d=new jM({depthPacking:Ov}),p=new VM,g={},x=n.maxTextureSize,y={[Er]:Un,[Un]:Er,[Vi]:Vi},_=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:GM,fragmentShader:WM}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ei;b.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new kt(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mg;let v=this.type;this.render=function(z,R,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;const N=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),ae=s.state;ae.setBlending(wr),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const Q=v!==ji&&this.type===ji,H=v===ji&&this.type!==ji;for(let oe=0,ue=z.length;oe<ue;oe++){const se=z[oe],j=se.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const de=j.getFrameExtents();if(o.multiply(de),c.copy(j.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(c.x=Math.floor(x/de.x),o.x=c.x*de.x,j.mapSize.x=c.x),o.y>x&&(c.y=Math.floor(x/de.y),o.y=c.y*de.y,j.mapSize.y=c.y)),j.map===null||Q===!0||H===!0){const k=this.type!==ji?{minFilter:fi,magFilter:fi}:{};j.map!==null&&j.map.dispose(),j.map=new ts(o.x,o.y,k),j.map.texture.name=se.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const le=j.getViewportCount();for(let k=0;k<le;k++){const ie=j.getViewport(k);h.set(c.x*ie.x,c.y*ie.y,c.x*ie.z,c.y*ie.w),ae.viewport(h),j.updateMatrices(se,k),r=j.getFrustum(),P(R,B,j.camera,se,this.type)}j.isPointLightShadow!==!0&&this.type===ji&&U(j,B),j.needsUpdate=!1}v=this.type,S.needsUpdate=!1,s.setRenderTarget(N,C,O)};function U(z,R){const B=e.update(E);_.defines.VSM_SAMPLES!==z.blurSamples&&(_.defines.VSM_SAMPLES=z.blurSamples,M.defines.VSM_SAMPLES=z.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new ts(o.x,o.y)),_.uniforms.shadow_pass.value=z.map.texture,_.uniforms.resolution.value=z.mapSize,_.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(R,null,B,_,E,null),M.uniforms.shadow_pass.value=z.mapPass.texture,M.uniforms.resolution.value=z.mapSize,M.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(R,null,B,M,E,null)}function D(z,R,B,N){let C=null;const O=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(O!==void 0)C=O;else if(C=B.isPointLight===!0?p:d,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const ae=C.uuid,Q=R.uuid;let H=g[ae];H===void 0&&(H={},g[ae]=H);let oe=H[Q];oe===void 0&&(oe=C.clone(),H[Q]=oe,R.addEventListener("dispose",ee)),C=oe}if(C.visible=R.visible,C.wireframe=R.wireframe,N===ji?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:y[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ae=s.properties.get(C);ae.light=B}return C}function P(z,R,B,N,C){if(z.visible===!1)return;if(z.layers.test(R.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===ji)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const Q=e.update(z),H=z.material;if(Array.isArray(H)){const oe=Q.groups;for(let ue=0,se=oe.length;ue<se;ue++){const j=oe[ue],de=H[j.materialIndex];if(de&&de.visible){const le=D(z,de,N,C);z.onBeforeShadow(s,z,R,B,Q,le,j),s.renderBufferDirect(B,null,Q,le,z,j),z.onAfterShadow(s,z,R,B,Q,le,j)}}}else if(H.visible){const oe=D(z,H,N,C);z.onBeforeShadow(s,z,R,B,Q,oe,null),s.renderBufferDirect(B,null,Q,oe,z,null),z.onAfterShadow(s,z,R,B,Q,oe,null)}}const ae=z.children;for(let Q=0,H=ae.length;Q<H;Q++)P(ae[Q],R,B,N,C)}function ee(z){z.target.removeEventListener("dispose",ee);for(const B in g){const N=g[B],C=z.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const qM={[md]:gd,[xd]:yd,[vd]:Sd,[Qs]:_d,[gd]:md,[yd]:xd,[Sd]:vd,[_d]:Qs};function $M(s,e){function n(){let G=!1;const Ce=new Dt;let ce=null;const me=new Dt(0,0,0,0);return{setMask:function(Ne){ce!==Ne&&!G&&(s.colorMask(Ne,Ne,Ne,Ne),ce=Ne)},setLocked:function(Ne){G=Ne},setClear:function(Ne,Pe,st,Ft,Kt){Kt===!0&&(Ne*=Ft,Pe*=Ft,st*=Ft),Ce.set(Ne,Pe,st,Ft),me.equals(Ce)===!1&&(s.clearColor(Ne,Pe,st,Ft),me.copy(Ce))},reset:function(){G=!1,ce=null,me.set(-1,0,0,0)}}}function r(){let G=!1,Ce=!1,ce=null,me=null,Ne=null;return{setReversed:function(Pe){if(Ce!==Pe){const st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const Ft=Ne;Ne=null,this.setClear(Ft)}Ce=Pe},getReversed:function(){return Ce},setTest:function(Pe){Pe?ge(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Pe){ce!==Pe&&!G&&(s.depthMask(Pe),ce=Pe)},setFunc:function(Pe){if(Ce&&(Pe=qM[Pe]),me!==Pe){switch(Pe){case md:s.depthFunc(s.NEVER);break;case gd:s.depthFunc(s.ALWAYS);break;case xd:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case vd:s.depthFunc(s.EQUAL);break;case _d:s.depthFunc(s.GEQUAL);break;case yd:s.depthFunc(s.GREATER);break;case Sd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Pe}},setLocked:function(Pe){G=Pe},setClear:function(Pe){Ne!==Pe&&(Ce&&(Pe=1-Pe),s.clearDepth(Pe),Ne=Pe)},reset:function(){G=!1,ce=null,me=null,Ne=null,Ce=!1}}}function o(){let G=!1,Ce=null,ce=null,me=null,Ne=null,Pe=null,st=null,Ft=null,Kt=null;return{setTest:function(yt){G||(yt?ge(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(yt){Ce!==yt&&!G&&(s.stencilMask(yt),Ce=yt)},setFunc:function(yt,En,yn){(ce!==yt||me!==En||Ne!==yn)&&(s.stencilFunc(yt,En,yn),ce=yt,me=En,Ne=yn)},setOp:function(yt,En,yn){(Pe!==yt||st!==En||Ft!==yn)&&(s.stencilOp(yt,En,yn),Pe=yt,st=En,Ft=yn)},setLocked:function(yt){G=yt},setClear:function(yt){Kt!==yt&&(s.clearStencil(yt),Kt=yt)},reset:function(){G=!1,Ce=null,ce=null,me=null,Ne=null,Pe=null,st=null,Ft=null,Kt=null}}}const c=new n,h=new r,d=new o,p=new WeakMap,g=new WeakMap;let x={},y={},_=new WeakMap,M=[],b=null,E=!1,S=null,v=null,U=null,D=null,P=null,ee=null,z=null,R=new xt(0,0,0),B=0,N=!1,C=null,O=null,ae=null,Q=null,H=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,se=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(j)[1]),ue=se>=1):j.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ue=se>=2);let de=null,le={};const k=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Le=new Dt().fromArray(k),J=new Dt().fromArray(ie);function fe(G,Ce,ce,me){const Ne=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(G,Pe),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<ce;st++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Ce+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Pe}const Se={};Se[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ge(s.DEPTH_TEST),h.setFunc(Qs),ht(!1),ct(Zp),ge(s.CULL_FACE),W(wr);function ge(G){x[G]!==!0&&(s.enable(G),x[G]=!0)}function Te(G){x[G]!==!1&&(s.disable(G),x[G]=!1)}function De(G,Ce){return y[G]!==Ce?(s.bindFramebuffer(G,Ce),y[G]=Ce,G===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=Ce),G===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ye(G,Ce){let ce=M,me=!1;if(G){ce=_.get(Ce),ce===void 0&&(ce=[],_.set(Ce,ce));const Ne=G.textures;if(ce.length!==Ne.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,st=Ne.length;Pe<st;Pe++)ce[Pe]=s.COLOR_ATTACHMENT0+Pe;ce.length=Ne.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function Tt(G){return b!==G?(s.useProgram(G),b=G,!0):!1}const lt={[$r]:s.FUNC_ADD,[dv]:s.FUNC_SUBTRACT,[hv]:s.FUNC_REVERSE_SUBTRACT};lt[fv]=s.MIN,lt[pv]=s.MAX;const Rt={[mv]:s.ZERO,[gv]:s.ONE,[xv]:s.SRC_COLOR,[fd]:s.SRC_ALPHA,[wv]:s.SRC_ALPHA_SATURATE,[Sv]:s.DST_COLOR,[_v]:s.DST_ALPHA,[vv]:s.ONE_MINUS_SRC_COLOR,[pd]:s.ONE_MINUS_SRC_ALPHA,[Mv]:s.ONE_MINUS_DST_COLOR,[yv]:s.ONE_MINUS_DST_ALPHA,[bv]:s.CONSTANT_COLOR,[Ev]:s.ONE_MINUS_CONSTANT_COLOR,[Tv]:s.CONSTANT_ALPHA,[Av]:s.ONE_MINUS_CONSTANT_ALPHA};function W(G,Ce,ce,me,Ne,Pe,st,Ft,Kt,yt){if(G===wr){E===!0&&(Te(s.BLEND),E=!1);return}if(E===!1&&(ge(s.BLEND),E=!0),G!==uv){if(G!==S||yt!==N){if((v!==$r||P!==$r)&&(s.blendEquation(s.FUNC_ADD),v=$r,P=$r),yt)switch(G){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qp:s.blendFunc(s.ONE,s.ONE);break;case Jp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case em:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case em:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}U=null,D=null,ee=null,z=null,R.set(0,0,0),B=0,S=G,N=yt}return}Ne=Ne||Ce,Pe=Pe||ce,st=st||me,(Ce!==v||Ne!==P)&&(s.blendEquationSeparate(lt[Ce],lt[Ne]),v=Ce,P=Ne),(ce!==U||me!==D||Pe!==ee||st!==z)&&(s.blendFuncSeparate(Rt[ce],Rt[me],Rt[Pe],Rt[st]),U=ce,D=me,ee=Pe,z=st),(Ft.equals(R)===!1||Kt!==B)&&(s.blendColor(Ft.r,Ft.g,Ft.b,Kt),R.copy(Ft),B=Kt),S=G,N=!1}function Xt(G,Ce){G.side===Vi?Te(s.CULL_FACE):ge(s.CULL_FACE);let ce=G.side===Un;Ce&&(ce=!ce),ht(ce),G.blending===qs&&G.transparent===!1?W(wr):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),c.setMask(G.colorWrite);const me=G.stencilWrite;d.setTest(me),me&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(G){C!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),C=G)}function ct(G){G!==lv?(ge(s.CULL_FACE),G!==O&&(G===Zp?s.cullFace(s.BACK):G===cv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),O=G}function Ke(G){G!==ae&&(ue&&s.lineWidth(G),ae=G)}function wt(G,Ce,ce){G?(ge(s.POLYGON_OFFSET_FILL),(Q!==Ce||H!==ce)&&(s.polygonOffset(Ce,ce),Q=Ce,H=ce)):Te(s.POLYGON_OFFSET_FILL)}function qe(G){G?ge(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function L(G){G===void 0&&(G=s.TEXTURE0+oe-1),de!==G&&(s.activeTexture(G),de=G)}function T(G,Ce,ce){ce===void 0&&(de===null?ce=s.TEXTURE0+oe-1:ce=de);let me=le[ce];me===void 0&&(me={type:void 0,texture:void 0},le[ce]=me),(me.type!==G||me.texture!==Ce)&&(de!==ce&&(s.activeTexture(ce),de=ce),s.bindTexture(G,Ce||Se[G]),me.type=G,me.texture=Ce)}function $(){const G=le[de];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function he(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(G){Le.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Le.copy(G))}function ze(G){J.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function mt(G,Ce){let ce=g.get(Ce);ce===void 0&&(ce=new WeakMap,g.set(Ce,ce));let me=ce.get(G);me===void 0&&(me=s.getUniformBlockIndex(Ce,G.name),ce.set(G,me))}function rt(G,Ce){const me=g.get(Ce).get(G);p.get(Ce)!==me&&(s.uniformBlockBinding(Ce,me,G.__bindingPointIndex),p.set(Ce,me))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),h.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},de=null,le={},y={},_=new WeakMap,M=[],b=null,E=!1,S=null,v=null,U=null,D=null,P=null,ee=null,z=null,R=new xt(0,0,0),B=0,N=!1,C=null,O=null,ae=null,Q=null,H=null,Le.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ge,disable:Te,bindFramebuffer:De,drawBuffers:Ye,useProgram:Tt,setBlending:W,setMaterial:Xt,setFlipSided:ht,setCullFace:ct,setLineWidth:Ke,setPolygonOffset:wt,setScissorTest:qe,activeTexture:L,bindTexture:T,unbindTexture:$,compressedTexImage2D:he,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:Je,updateUBOMapping:mt,uniformBlockBinding:rt,texStorage2D:ft,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:He,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ue,scissor:et,viewport:ze,reset:Ct}}function $m(s,e,n,r){const o=YM(r);switch(n){case wg:return s*e;case Eg:return s*e;case Tg:return s*e*2;case Ag:return s*e/o.components*o.byteLength;case oh:return s*e/o.components*o.byteLength;case Cg:return s*e*2/o.components*o.byteLength;case lh:return s*e*2/o.components*o.byteLength;case bg:return s*e*3/o.components*o.byteLength;case hi:return s*e*4/o.components*o.byteLength;case ch:return s*e*4/o.components*o.byteLength;case Il:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kl:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ad:case Rd:return Math.max(s,16)*Math.max(e,8)/4;case Td:case Cd:return Math.max(s,8)*Math.max(e,8)/2;case Pd:case Nd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Od:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ol:case qd:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rg:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kd:case Zd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function YM(s){switch(s){case qi:case yg:return{byteLength:1,components:1};case Za:case Sg:case Qa:return{byteLength:2,components:1};case sh:case ah:return{byteLength:2,components:4};case es:case rh:case Gi:return{byteLength:4,components:1};case Mg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function KM(s,e,n,r,o,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new at,x=new WeakMap;let y;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return M?new OffscreenCanvas(L,T):Gl("canvas")}function E(L,T,$){let he=1;const xe=qe(L);if((xe.width>$||xe.height>$)&&(he=$/Math.max(xe.width,xe.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pe=Math.floor(he*xe.width),He=Math.floor(he*xe.height);y===void 0&&(y=b(pe,He));const Ae=T?b(pe,He):y;return Ae.width=pe,Ae.height=He,Ae.getContext("2d").drawImage(L,0,0,pe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+pe+"x"+He+")."),Ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function U(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(L,T,$,he,xe=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=T;if(T===s.RED&&($===s.FLOAT&&(pe=s.R32F),$===s.HALF_FLOAT&&(pe=s.R16F),$===s.UNSIGNED_BYTE&&(pe=s.R8)),T===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(pe=s.R8UI),$===s.UNSIGNED_SHORT&&(pe=s.R16UI),$===s.UNSIGNED_INT&&(pe=s.R32UI),$===s.BYTE&&(pe=s.R8I),$===s.SHORT&&(pe=s.R16I),$===s.INT&&(pe=s.R32I)),T===s.RG&&($===s.FLOAT&&(pe=s.RG32F),$===s.HALF_FLOAT&&(pe=s.RG16F),$===s.UNSIGNED_BYTE&&(pe=s.RG8)),T===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(pe=s.RG8UI),$===s.UNSIGNED_SHORT&&(pe=s.RG16UI),$===s.UNSIGNED_INT&&(pe=s.RG32UI),$===s.BYTE&&(pe=s.RG8I),$===s.SHORT&&(pe=s.RG16I),$===s.INT&&(pe=s.RG32I)),T===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),$===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),$===s.UNSIGNED_INT&&(pe=s.RGB32UI),$===s.BYTE&&(pe=s.RGB8I),$===s.SHORT&&(pe=s.RGB16I),$===s.INT&&(pe=s.RGB32I)),T===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),$===s.UNSIGNED_INT&&(pe=s.RGBA32UI),$===s.BYTE&&(pe=s.RGBA8I),$===s.SHORT&&(pe=s.RGBA16I),$===s.INT&&(pe=s.RGBA32I)),T===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),T===s.RGBA){const He=xe?Xl:Mt.getTransfer(he);$===s.FLOAT&&(pe=s.RGBA32F),$===s.HALF_FLOAT&&(pe=s.RGBA16F),$===s.UNSIGNED_BYTE&&(pe=He===Nt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function P(L,T){let $;return L?T===null||T===es||T===ta?$=s.DEPTH24_STENCIL8:T===Gi?$=s.DEPTH32F_STENCIL8:T===Za&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===ta?$=s.DEPTH_COMPONENT24:T===Gi?$=s.DEPTH_COMPONENT32F:T===Za&&($=s.DEPTH_COMPONENT16),$}function ee(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==fi&&L.minFilter!==Mi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function z(L){const T=L.target;T.removeEventListener("dispose",z),B(T),T.isVideoTexture&&x.delete(T)}function R(L){const T=L.target;T.removeEventListener("dispose",R),C(T)}function B(L){const T=r.get(L);if(T.__webglInit===void 0)return;const $=L.source,he=_.get($);if(he){const xe=he[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&N(L),Object.keys(he).length===0&&_.delete($)}r.remove(L)}function N(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const $=L.source,he=_.get($);delete he[T.__cacheKey],h.memory.textures--}function C(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let xe=0;xe<T.__webglFramebuffer[he].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[he][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)s.deleteFramebuffer(T.__webglFramebuffer[he]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=L.textures;for(let he=0,xe=$.length;he<xe;he++){const pe=r.get($[he]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),h.memory.textures--),r.remove($[he])}r.remove(L)}let O=0;function ae(){O=0}function Q(){const L=O;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),O+=1,L}function H(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function oe(L,T){const $=r.get(L);if(L.isVideoTexture&&Ke(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){const he=L.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J($,L,T);return}}n.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+T)}function ue(L,T){const $=r.get(L);if(L.version>0&&$.__version!==L.version){J($,L,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+T)}function se(L,T){const $=r.get(L);if(L.version>0&&$.__version!==L.version){J($,L,T);return}n.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+T)}function j(L,T){const $=r.get(L);if(L.version>0&&$.__version!==L.version){fe($,L,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+T)}const de={[bd]:s.REPEAT,[Kr]:s.CLAMP_TO_EDGE,[Ed]:s.MIRRORED_REPEAT},le={[fi]:s.NEAREST,[kv]:s.NEAREST_MIPMAP_NEAREST,[cl]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[Lu]:s.LINEAR_MIPMAP_NEAREST,[Zr]:s.LINEAR_MIPMAP_LINEAR},k={[Bv]:s.NEVER,[Xv]:s.ALWAYS,[Hv]:s.LESS,[Ng]:s.LEQUAL,[jv]:s.EQUAL,[Wv]:s.GEQUAL,[Vv]:s.GREATER,[Gv]:s.NOTEQUAL};function ie(L,T){if(T.type===Gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mi||T.magFilter===Lu||T.magFilter===cl||T.magFilter===Zr||T.minFilter===Mi||T.minFilter===Lu||T.minFilter===cl||T.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,de[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,de[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,de[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,le[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fi||T.minFilter!==cl&&T.minFilter!==Zr||T.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Le(L,T){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",z));const he=T.source;let xe=_.get(he);xe===void 0&&(xe={},_.set(he,xe));const pe=H(T);if(pe!==L.__cacheKey){xe[pe]===void 0&&(xe[pe]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,$=!0),xe[pe].usedTimes++;const He=xe[L.__cacheKey];He!==void 0&&(xe[L.__cacheKey].usedTimes--,He.usedTimes===0&&N(T)),L.__cacheKey=pe,L.__webglTexture=xe[pe].texture}return $}function J(L,T,$){let he=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=s.TEXTURE_3D);const xe=Le(L,T),pe=T.source;n.bindTexture(he,L.__webglTexture,s.TEXTURE0+$);const He=r.get(pe);if(pe.version!==He.__version||xe===!0){n.activeTexture(s.TEXTURE0+$);const Ae=Mt.getPrimaries(Mt.workingColorSpace),Ue=T.colorSpace===Mr?null:Mt.getPrimaries(T.colorSpace),ft=T.colorSpace===Mr||Ae===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Me=E(T.image,!1,o.maxTextureSize);Me=wt(T,Me);const Oe=c.convert(T.format,T.colorSpace),Je=c.convert(T.type);let et=D(T.internalFormat,Oe,Je,T.colorSpace,T.isVideoTexture);ie(he,T);let ze;const mt=T.mipmaps,rt=T.isVideoTexture!==!0,Ct=He.__version===void 0||xe===!0,G=pe.dataReady,Ce=ee(T,Me);if(T.isDepthTexture)et=P(T.format===na,T.type),Ct&&(rt?n.texStorage2D(s.TEXTURE_2D,1,et,Me.width,Me.height):n.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,Oe,Je,null));else if(T.isDataTexture)if(mt.length>0){rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Ce,et,mt[0].width,mt[0].height);for(let ce=0,me=mt.length;ce<me;ce++)ze=mt[ce],rt?G&&n.texSubImage2D(s.TEXTURE_2D,ce,0,0,ze.width,ze.height,Oe,Je,ze.data):n.texImage2D(s.TEXTURE_2D,ce,et,ze.width,ze.height,0,Oe,Je,ze.data);T.generateMipmaps=!1}else rt?(Ct&&n.texStorage2D(s.TEXTURE_2D,Ce,et,Me.width,Me.height),G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Oe,Je,Me.data)):n.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,Oe,Je,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,et,mt[0].width,mt[0].height,Me.depth);for(let ce=0,me=mt.length;ce<me;ce++)if(ze=mt[ce],T.format!==hi)if(Oe!==null)if(rt){if(G)if(T.layerUpdates.size>0){const Ne=$m(ze.width,ze.height,T.format,T.type);for(const Pe of T.layerUpdates){const st=ze.data.subarray(Pe*Ne/ze.data.BYTES_PER_ELEMENT,(Pe+1)*Ne/ze.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Pe,ze.width,ze.height,1,Oe,st)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ze.width,ze.height,Me.depth,Oe,ze.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,et,ze.width,ze.height,Me.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?G&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ze.width,ze.height,Me.depth,Oe,Je,ze.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ce,et,ze.width,ze.height,Me.depth,0,Oe,Je,ze.data)}else{rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Ce,et,mt[0].width,mt[0].height);for(let ce=0,me=mt.length;ce<me;ce++)ze=mt[ce],T.format!==hi?Oe!==null?rt?G&&n.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,ze.width,ze.height,Oe,ze.data):n.compressedTexImage2D(s.TEXTURE_2D,ce,et,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?G&&n.texSubImage2D(s.TEXTURE_2D,ce,0,0,ze.width,ze.height,Oe,Je,ze.data):n.texImage2D(s.TEXTURE_2D,ce,et,ze.width,ze.height,0,Oe,Je,ze.data)}else if(T.isDataArrayTexture)if(rt){if(Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,et,Me.width,Me.height,Me.depth),G)if(T.layerUpdates.size>0){const ce=$m(Me.width,Me.height,T.format,T.type);for(const me of T.layerUpdates){const Ne=Me.data.subarray(me*ce/Me.data.BYTES_PER_ELEMENT,(me+1)*ce/Me.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,Oe,Je,Ne)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(T.isData3DTexture)rt?(Ct&&n.texStorage3D(s.TEXTURE_3D,Ce,et,Me.width,Me.height,Me.depth),G&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)):n.texImage3D(s.TEXTURE_3D,0,et,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(T.isFramebufferTexture){if(Ct)if(rt)n.texStorage2D(s.TEXTURE_2D,Ce,et,Me.width,Me.height);else{let ce=Me.width,me=Me.height;for(let Ne=0;Ne<Ce;Ne++)n.texImage2D(s.TEXTURE_2D,Ne,et,ce,me,0,Oe,Je,null),ce>>=1,me>>=1}}else if(mt.length>0){if(rt&&Ct){const ce=qe(mt[0]);n.texStorage2D(s.TEXTURE_2D,Ce,et,ce.width,ce.height)}for(let ce=0,me=mt.length;ce<me;ce++)ze=mt[ce],rt?G&&n.texSubImage2D(s.TEXTURE_2D,ce,0,0,Oe,Je,ze):n.texImage2D(s.TEXTURE_2D,ce,et,Oe,Je,ze);T.generateMipmaps=!1}else if(rt){if(Ct){const ce=qe(Me);n.texStorage2D(s.TEXTURE_2D,Ce,et,ce.width,ce.height)}G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Je,Me)}else n.texImage2D(s.TEXTURE_2D,0,et,Oe,Je,Me);S(T)&&v(he),He.__version=pe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function fe(L,T,$){if(T.image.length!==6)return;const he=Le(L,T),xe=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+$);const pe=r.get(xe);if(xe.version!==pe.__version||he===!0){n.activeTexture(s.TEXTURE0+$);const He=Mt.getPrimaries(Mt.workingColorSpace),Ae=T.colorSpace===Mr?null:Mt.getPrimaries(T.colorSpace),Ue=T.colorSpace===Mr||He===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ft=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,Oe=[];for(let me=0;me<6;me++)!ft&&!Me?Oe[me]=E(T.image[me],!0,o.maxCubemapSize):Oe[me]=Me?T.image[me].image:T.image[me],Oe[me]=wt(T,Oe[me]);const Je=Oe[0],et=c.convert(T.format,T.colorSpace),ze=c.convert(T.type),mt=D(T.internalFormat,et,ze,T.colorSpace),rt=T.isVideoTexture!==!0,Ct=pe.__version===void 0||he===!0,G=xe.dataReady;let Ce=ee(T,Je);ie(s.TEXTURE_CUBE_MAP,T);let ce;if(ft){rt&&Ct&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,mt,Je.width,Je.height);for(let me=0;me<6;me++){ce=Oe[me].mipmaps;for(let Ne=0;Ne<ce.length;Ne++){const Pe=ce[Ne];T.format!==hi?et!==null?rt?G&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,Pe.width,Pe.height,et,Pe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,mt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,Pe.width,Pe.height,et,ze,Pe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,mt,Pe.width,Pe.height,0,et,ze,Pe.data)}}}else{if(ce=T.mipmaps,rt&&Ct){ce.length>0&&Ce++;const me=qe(Oe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,mt,me.width,me.height)}for(let me=0;me<6;me++)if(Me){rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Oe[me].width,Oe[me].height,et,ze,Oe[me].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,mt,Oe[me].width,Oe[me].height,0,et,ze,Oe[me].data);for(let Ne=0;Ne<ce.length;Ne++){const st=ce[Ne].image[me].image;rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,st.width,st.height,et,ze,st.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,mt,st.width,st.height,0,et,ze,st.data)}}else{rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,et,ze,Oe[me]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,mt,et,ze,Oe[me]);for(let Ne=0;Ne<ce.length;Ne++){const Pe=ce[Ne];rt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,et,ze,Pe.image[me]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,mt,et,ze,Pe.image[me])}}}S(T)&&v(s.TEXTURE_CUBE_MAP),pe.__version=xe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Se(L,T,$,he,xe,pe){const He=c.convert($.format,$.colorSpace),Ae=c.convert($.type),Ue=D($.internalFormat,He,Ae,$.colorSpace),ft=r.get(T),Me=r.get($);if(Me.__renderTarget=T,!ft.__hasExternalTextures){const Oe=Math.max(1,T.width>>pe),Je=Math.max(1,T.height>>pe);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,pe,Ue,Oe,Je,T.depth,0,He,Ae,null):n.texImage2D(xe,pe,Ue,Oe,Je,0,He,Ae,null)}n.bindFramebuffer(s.FRAMEBUFFER,L),ct(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,xe,Me.__webglTexture,0,ht(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,xe,Me.__webglTexture,pe),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(L,T,$){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const he=T.depthTexture,xe=he&&he.isDepthTexture?he.type:null,pe=P(T.stencilBuffer,xe),He=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ht(T);ct(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,pe,T.width,T.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,pe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,L)}else{const he=T.textures;for(let xe=0;xe<he.length;xe++){const pe=he[xe],He=c.convert(pe.format,pe.colorSpace),Ae=c.convert(pe.type),Ue=D(pe.internalFormat,He,Ae,pe.colorSpace),ft=ht(T);$&&ct(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Ue,T.width,T.height):ct(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=r.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe(T.depthTexture,0);const xe=he.__webglTexture,pe=ht(T);if(T.depthTexture.format===$s)ct(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(T.depthTexture.format===na)ct(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function De(L){const T=r.get(L),$=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const he=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",xe)};he.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=he}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Te(T.__webglFramebuffer,L)}else if($){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=s.createRenderbuffer(),ge(T.__webglDepthbuffer[he],L,!1);else{const xe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,pe)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ge(T.__webglDepthbuffer,L,!1);else{const he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(L,T,$){const he=r.get(L);T!==void 0&&Se(he.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&De(L)}function Tt(L){const T=L.texture,$=r.get(L),he=r.get(T);L.addEventListener("dispose",R);const xe=L.textures,pe=L.isWebGLCubeRenderTarget===!0,He=xe.length>1;if(He||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=T.version,h.memory.textures++),pe){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)$.__webglFramebuffer[Ae][Ue]=s.createFramebuffer()}else $.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(He)for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const ft=r.get(xe[Ae]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),h.memory.textures++)}if(L.samples>0&&ct(L)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<xe.length;Ae++){const Ue=xe[Ae];$.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);const ft=c.convert(Ue.format,Ue.colorSpace),Me=c.convert(Ue.type),Oe=D(Ue.internalFormat,ft,Me,Ue.colorSpace,L.isXRRenderTarget===!0),Je=ht(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Oe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ge($.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){n.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),ie(s.TEXTURE_CUBE_MAP,T);for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Se($.__webglFramebuffer[Ae][Ue],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ue);else Se($.__webglFramebuffer[Ae],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);S(T)&&v(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(He){for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const ft=xe[Ae],Me=r.get(ft);n.bindTexture(s.TEXTURE_2D,Me.__webglTexture),ie(s.TEXTURE_2D,ft),Se($.__webglFramebuffer,L,ft,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),S(ft)&&v(s.TEXTURE_2D)}n.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ae,he.__webglTexture),ie(Ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Se($.__webglFramebuffer[Ue],L,T,s.COLOR_ATTACHMENT0,Ae,Ue);else Se($.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Ae,0);S(T)&&v(Ae),n.unbindTexture()}L.depthBuffer&&De(L)}function lt(L){const T=L.textures;for(let $=0,he=T.length;$<he;$++){const xe=T[$];if(S(xe)){const pe=U(L),He=r.get(xe).__webglTexture;n.bindTexture(pe,He),v(pe),n.unbindTexture()}}}const Rt=[],W=[];function Xt(L){if(L.samples>0){if(ct(L)===!1){const T=L.textures,$=L.width,he=L.height;let xe=s.COLOR_BUFFER_BIT;const pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(L),Ae=T.length>1;if(Ae)for(let Ue=0;Ue<T.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Ue]);const ft=r.get(T[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ft,0)}s.blitFramebuffer(0,0,$,he,0,0,$,he,xe,s.NEAREST),p===!0&&(Rt.length=0,W.length=0,Rt.push(s.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(pe),W.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Ue=0;Ue<T.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,He.__webglColorRenderbuffer[Ue]);const ft=r.get(T[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ft,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ht(L){return Math.min(o.maxSamples,L.samples)}function ct(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(L){const T=h.render.frame;x.get(L)!==T&&(x.set(L,T),L.update())}function wt(L,T){const $=L.colorSpace,he=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==ra&&$!==Mr&&(Mt.getTransfer($)===Nt?(he!==hi||xe!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=Q,this.resetTextureUnits=ae,this.setTexture2D=oe,this.setTexture2DArray=ue,this.setTexture3D=se,this.setTextureCube=j,this.rebindTextures=Ye,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ct}function ZM(s,e){function n(r,o=Mr){let c;const h=Mt.getTransfer(o);if(r===qi)return s.UNSIGNED_BYTE;if(r===sh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ah)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Mg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===yg)return s.BYTE;if(r===Sg)return s.SHORT;if(r===Za)return s.UNSIGNED_SHORT;if(r===rh)return s.INT;if(r===es)return s.UNSIGNED_INT;if(r===Gi)return s.FLOAT;if(r===Qa)return s.HALF_FLOAT;if(r===wg)return s.ALPHA;if(r===bg)return s.RGB;if(r===hi)return s.RGBA;if(r===Eg)return s.LUMINANCE;if(r===Tg)return s.LUMINANCE_ALPHA;if(r===$s)return s.DEPTH_COMPONENT;if(r===na)return s.DEPTH_STENCIL;if(r===Ag)return s.RED;if(r===oh)return s.RED_INTEGER;if(r===Cg)return s.RG;if(r===lh)return s.RG_INTEGER;if(r===ch)return s.RGBA_INTEGER;if(r===Il||r===Ul||r===kl||r===Fl)if(h===Nt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Il)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Il)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Td||r===Ad||r===Cd||r===Rd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Td)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ad)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Pd||r===Nd||r===Ld)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Pd||r===Nd)return h===Nt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Ld)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dd||r===Id||r===Ud||r===kd||r===Fd||r===Od||r===zd||r===Bd||r===Hd||r===jd||r===Vd||r===Gd||r===Wd||r===Xd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Dd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Id)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ud)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Od)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xd)return h===Nt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ol||r===qd||r===$d)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Ol)return h===Nt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$d)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rg||r===Yd||r===Kd||r===Zd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Ol)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Yd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ta?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class QM extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ya extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const JM={type:"move"};class ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,c=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const E of e.hand.values()){const S=n.getJointPose(E,r),v=this._getHandJoint(g,E);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const x=g.joints["index-finger-tip"],y=g.joints["thumb-tip"],_=x.position.distanceTo(y.position),M=.02,b=.005;g.inputState.pinching&&_>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(JM)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Ya;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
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

}`;class nw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const o=new kn,c=e.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Tr({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new to(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iw extends is{constructor(e,n){super();const r=this;let o=null,c=1,h=null,d="local-floor",p=1,g=null,x=null,y=null,_=null,M=null,b=null;const E=new nw,S=n.getContextAttributes();let v=null,U=null;const D=[],P=[],ee=new at;let z=null;const R=new Vn;R.viewport=new Dt;const B=new Vn;B.viewport=new Dt;const N=[R,B],C=new QM;let O=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getHandSpace()};function Q(J){const fe=P.indexOf(J.inputSource);if(fe===-1)return;const Se=D[fe];Se!==void 0&&(Se.update(J.inputSource,J.frame,g||h),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",H),o.removeEventListener("inputsourceschange",oe);for(let J=0;J<D.length;J++){const fe=P[J];fe!==null&&(P[J]=null,D[J].disconnect(fe))}O=null,ae=null,E.reset(),e.setRenderTarget(v),M=null,_=null,y=null,o=null,U=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(ee.width,ee.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){c=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return y},this.getFrame=function(){return b},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",H),o.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await n.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(ee),o.renderState.layers===void 0){const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,n,fe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new ts(M.framebufferWidth,M.framebufferHeight,{format:hi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let fe=null,Se=null,ge=null;S.depth&&(ge=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=S.stencil?na:$s,Se=S.stencil?ta:es);const Te={colorFormat:n.RGBA8,depthFormat:ge,scaleFactor:c};y=new XRWebGLBinding(o,n),_=y.createProjectionLayer(Te),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new ts(_.textureWidth,_.textureHeight,{format:hi,type:qi,depthTexture:new Gg(_.textureWidth,_.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await o.requestReferenceSpace(d),Le.setContext(o),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function oe(J){for(let fe=0;fe<J.removed.length;fe++){const Se=J.removed[fe],ge=P.indexOf(Se);ge>=0&&(P[ge]=null,D[ge].disconnect(Se))}for(let fe=0;fe<J.added.length;fe++){const Se=J.added[fe];let ge=P.indexOf(Se);if(ge===-1){for(let De=0;De<D.length;De++)if(De>=P.length){P.push(Se),ge=De;break}else if(P[De]===null){P[De]=Se,ge=De;break}if(ge===-1)break}const Te=D[ge];Te&&Te.connect(Se)}}const ue=new Y,se=new Y;function j(J,fe,Se){ue.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(Se.matrixWorld);const ge=ue.distanceTo(se),Te=fe.projectionMatrix.elements,De=Se.projectionMatrix.elements,Ye=Te[14]/(Te[10]-1),Tt=Te[14]/(Te[10]+1),lt=(Te[9]+1)/Te[5],Rt=(Te[9]-1)/Te[5],W=(Te[8]-1)/Te[0],Xt=(De[8]+1)/De[0],ht=Ye*W,ct=Ye*Xt,Ke=ge/(-W+Xt),wt=Ke*-W;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(wt),J.translateZ(Ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const qe=Ye+Ke,L=Tt+Ke,T=ht-wt,$=ct+(ge-wt),he=lt*Tt/L*qe,xe=Rt*Tt/L*qe;J.projectionMatrix.makePerspective(T,$,he,xe,qe,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let fe=J.near,Se=J.far;E.texture!==null&&(E.depthNear>0&&(fe=E.depthNear),E.depthFar>0&&(Se=E.depthFar)),C.near=B.near=R.near=fe,C.far=B.far=R.far=Se,(O!==C.near||ae!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,ae=C.far),R.layers.mask=J.layers.mask|2,B.layers.mask=J.layers.mask|4,C.layers.mask=R.layers.mask|B.layers.mask;const ge=J.parent,Te=C.cameras;de(C,ge);for(let De=0;De<Te.length;De++)de(Te[De],ge);Te.length===2?j(C,R,B):C.projectionMatrix.copy(R.projectionMatrix),le(J,C,ge)};function le(J,fe,Se){Se===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&M===null))return p},this.setFoveation=function(J){p=J,_!==null&&(_.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let k=null;function ie(J,fe){if(x=fe.getViewerPose(g||h),b=fe,x!==null){const Se=x.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let ge=!1;Se.length!==C.cameras.length&&(C.cameras.length=0,ge=!0);for(let De=0;De<Se.length;De++){const Ye=Se[De];let Tt=null;if(M!==null)Tt=M.getViewport(Ye);else{const Rt=y.getViewSubImage(_,Ye);Tt=Rt.viewport,De===0&&(e.setRenderTargetTextures(U,Rt.colorTexture,_.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(U))}let lt=N[De];lt===void 0&&(lt=new Vn,lt.layers.enable(De),lt.viewport=new Dt,N[De]=lt),lt.matrix.fromArray(Ye.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ye.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),De===0&&(C.matrix.copy(lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ge===!0&&C.cameras.push(lt)}const Te=o.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const De=y.getDepthInformation(Se[0]);De&&De.isValid&&De.texture&&E.init(e,De,o.renderState)}}for(let Se=0;Se<D.length;Se++){const ge=P[Se],Te=D[Se];ge!==null&&Te!==void 0&&Te.update(ge,fe,g||h)}k&&k(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),b=null}const Le=new jg;Le.setAnimationLoop(ie),this.setAnimationLoop=function(J){k=J},this.dispose=function(){}}}const Xr=new bi,rw=new Ht;function sw(s,e){function n(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function r(S,v){v.color.getRGB(S.fogColor.value,zg(s)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function o(S,v,U,D,P){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(S,v):v.isMeshToonMaterial?(c(S,v),y(S,v)):v.isMeshPhongMaterial?(c(S,v),x(S,v)):v.isMeshStandardMaterial?(c(S,v),_(S,v),v.isMeshPhysicalMaterial&&M(S,v,P)):v.isMeshMatcapMaterial?(c(S,v),b(S,v)):v.isMeshDepthMaterial?c(S,v):v.isMeshDistanceMaterial?(c(S,v),E(S,v)):v.isMeshNormalMaterial?c(S,v):v.isLineBasicMaterial?(h(S,v),v.isLineDashedMaterial&&d(S,v)):v.isPointsMaterial?p(S,v,U,D):v.isSpriteMaterial?g(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,n(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,n(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,n(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===Un&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,n(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===Un&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,n(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,n(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const U=e.get(v),D=U.envMap,P=U.envMapRotation;D&&(S.envMap.value=D,Xr.copy(P),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),S.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(Xr)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,S.aoMapTransform))}function h(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,n(v.map,S.mapTransform))}function d(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function p(S,v,U,D){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*U,S.scale.value=D*.5,v.map&&(S.map.value=v.map,n(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,n(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,n(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,n(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function x(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function y(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function _(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,U){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Un&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,v){v.matcap&&(S.matcap.value=v.matcap)}function E(S,v){const U=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function aw(s,e,n,r){let o={},c={},h=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,D){const P=D.program;r.uniformBlockBinding(U,P)}function g(U,D){let P=o[U.id];P===void 0&&(b(U),P=x(U),o[U.id]=P,U.addEventListener("dispose",S));const ee=D.program;r.updateUBOMapping(U,ee);const z=e.render.frame;c[U.id]!==z&&(_(U),c[U.id]=z)}function x(U){const D=y();U.__bindingPointIndex=D;const P=s.createBuffer(),ee=U.__size,z=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,ee,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,P),P}function y(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const D=o[U.id],P=U.uniforms,ee=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let z=0,R=P.length;z<R;z++){const B=Array.isArray(P[z])?P[z]:[P[z]];for(let N=0,C=B.length;N<C;N++){const O=B[N];if(M(O,z,N,ee)===!0){const ae=O.__offset,Q=Array.isArray(O.value)?O.value:[O.value];let H=0;for(let oe=0;oe<Q.length;oe++){const ue=Q[oe],se=E(ue);typeof ue=="number"||typeof ue=="boolean"?(O.__data[0]=ue,s.bufferSubData(s.UNIFORM_BUFFER,ae+H,O.__data)):ue.isMatrix3?(O.__data[0]=ue.elements[0],O.__data[1]=ue.elements[1],O.__data[2]=ue.elements[2],O.__data[3]=0,O.__data[4]=ue.elements[3],O.__data[5]=ue.elements[4],O.__data[6]=ue.elements[5],O.__data[7]=0,O.__data[8]=ue.elements[6],O.__data[9]=ue.elements[7],O.__data[10]=ue.elements[8],O.__data[11]=0):(ue.toArray(O.__data,H),H+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ae,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(U,D,P,ee){const z=U.value,R=D+"_"+P;if(ee[R]===void 0)return typeof z=="number"||typeof z=="boolean"?ee[R]=z:ee[R]=z.clone(),!0;{const B=ee[R];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return ee[R]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function b(U){const D=U.uniforms;let P=0;const ee=16;for(let R=0,B=D.length;R<B;R++){const N=Array.isArray(D[R])?D[R]:[D[R]];for(let C=0,O=N.length;C<O;C++){const ae=N[C],Q=Array.isArray(ae.value)?ae.value:[ae.value];for(let H=0,oe=Q.length;H<oe;H++){const ue=Q[H],se=E(ue),j=P%ee,de=j%se.boundary,le=j+de;P+=de,le!==0&&ee-le<se.storage&&(P+=ee-le),ae.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=P,P+=se.storage}}}const z=P%ee;return z>0&&(P+=ee-z),U.__size=P,U.__cache={},this}function E(U){const D={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(D.boundary=4,D.storage=4):U.isVector2?(D.boundary=8,D.storage=8):U.isVector3||U.isColor?(D.boundary=16,D.storage=12):U.isVector4?(D.boundary=16,D.storage=16):U.isMatrix3?(D.boundary=48,D.storage=48):U.isMatrix4?(D.boundary=64,D.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),D}function S(U){const D=U.target;D.removeEventListener("dispose",S);const P=h.indexOf(D.__bindingPointIndex);h.splice(P,1),s.deleteBuffer(o[D.id]),delete o[D.id],delete c[D.id]}function v(){for(const U in o)s.deleteBuffer(o[U]);h=[],o={},c={}}return{bind:p,update:g,dispose:v}}class ow{constructor(e={}){const{canvas:n=Yv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),E=new Int32Array(4);let S=null,v=null;const U=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=br,this.toneMappingExposure=1;const P=this;let ee=!1,z=0,R=0,B=null,N=-1,C=null;const O=new Dt,ae=new Dt;let Q=null;const H=new xt(0);let oe=0,ue=n.width,se=n.height,j=1,de=null,le=null;const k=new Dt(0,0,ue,se),ie=new Dt(0,0,ue,se);let Le=!1;const J=new hh;let fe=!1,Se=!1;const ge=new Ht,Te=new Ht,De=new Y,Ye=new Dt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Rt(){return B===null?j:1}let W=r;function Xt(A,X){return n.getContext(A,X)}try{const A={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:y};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ih}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",Ne,!1),n.addEventListener("webglcontextcreationerror",Pe,!1),W===null){const X="webgl2";if(W=Xt(X,A),W===null)throw Xt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,ct,Ke,wt,qe,L,T,$,he,xe,pe,He,Ae,Ue,ft,Me,Oe,Je,et,ze,mt,rt,Ct,G;function Ce(){ht=new hS(W),ht.init(),rt=new ZM(W,ht),ct=new aS(W,ht,e,rt),Ke=new $M(W,ht),ct.reverseDepthBuffer&&_&&Ke.buffers.depth.setReversed(!0),wt=new mS(W),qe=new DM,L=new KM(W,ht,Ke,qe,ct,rt,wt),T=new lS(P),$=new dS(P),he=new M_(W),Ct=new rS(W,he),xe=new fS(W,he,wt,Ct),pe=new xS(W,xe,he,wt),et=new gS(W,ct,L),Me=new oS(qe),He=new LM(P,T,$,ht,ct,Ct,Me),Ae=new sw(P,qe),Ue=new UM,ft=new HM(ht),Je=new iS(P,T,$,Ke,pe,M,p),Oe=new XM(P,pe,ct),G=new aw(W,wt,ct,Ke),ze=new sS(W,ht,wt),mt=new pS(W,ht,wt),wt.programs=He.programs,P.capabilities=ct,P.extensions=ht,P.properties=qe,P.renderLists=Ue,P.shadowMap=Oe,P.state=Ke,P.info=wt}Ce();const ce=new iw(P,W);this.xr=ce,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(ue,se,!1))},this.getSize=function(A){return A.set(ue,se)},this.setSize=function(A,X,ne=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,se=X,n.width=Math.floor(A*j),n.height=Math.floor(X*j),ne===!0&&(n.style.width=A+"px",n.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(ue*j,se*j).floor()},this.setDrawingBufferSize=function(A,X,ne){ue=A,se=X,j=ne,n.width=Math.floor(A*ne),n.height=Math.floor(X*ne),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(k)},this.setViewport=function(A,X,ne,re){A.isVector4?k.set(A.x,A.y,A.z,A.w):k.set(A,X,ne,re),Ke.viewport(O.copy(k).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,X,ne,re){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,X,ne,re),Ke.scissor(ae.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(A){Ke.setScissorTest(Le=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(A=!0,X=!0,ne=!0){let re=0;if(A){let q=!1;if(B!==null){const Ee=B.texture.format;q=Ee===ch||Ee===lh||Ee===oh}if(q){const Ee=B.texture.type,we=Ee===qi||Ee===es||Ee===Za||Ee===ta||Ee===sh||Ee===ah,Ge=Je.getClearColor(),je=Je.getClearAlpha(),tt=Ge.r,it=Ge.g,We=Ge.b;we?(b[0]=tt,b[1]=it,b[2]=We,b[3]=je,W.clearBufferuiv(W.COLOR,0,b)):(E[0]=tt,E[1]=it,E[2]=We,E[3]=je,W.clearBufferiv(W.COLOR,0,E))}else re|=W.COLOR_BUFFER_BIT}X&&(re|=W.DEPTH_BUFFER_BIT),ne&&(re|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Ne,!1),n.removeEventListener("webglcontextcreationerror",Pe,!1),Ue.dispose(),ft.dispose(),qe.dispose(),T.dispose(),$.dispose(),pe.dispose(),Ct.dispose(),G.dispose(),He.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",rs),ce.removeEventListener("sessionend",$i),Ti.stop()};function me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ee=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),ee=!1;const A=wt.autoReset,X=Oe.enabled,ne=Oe.autoUpdate,re=Oe.needsUpdate,q=Oe.type;Ce(),wt.autoReset=A,Oe.enabled=X,Oe.autoUpdate=ne,Oe.needsUpdate=re,Oe.type=q}function Pe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const X=A.target;X.removeEventListener("dispose",st),Ft(X)}function Ft(A){Kt(A),qe.remove(A)}function Kt(A){const X=qe.get(A).programs;X!==void 0&&(X.forEach(function(ne){He.releaseProgram(ne)}),A.isShaderMaterial&&He.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ne,re,q,Ee){X===null&&(X=Tt);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ge=ro(A,X,ne,re,q);Ke.setMaterial(re,we);let je=ne.index,tt=1;if(re.wireframe===!0){if(je=xe.getWireframeAttribute(ne),je===void 0)return;tt=2}const it=ne.drawRange,We=ne.attributes.position;let _t=it.start*tt,At=(it.start+it.count)*tt;Ee!==null&&(_t=Math.max(_t,Ee.start*tt),At=Math.min(At,(Ee.start+Ee.count)*tt)),je!==null?(_t=Math.max(_t,0),At=Math.min(At,je.count)):We!=null&&(_t=Math.max(_t,0),At=Math.min(At,We.count));const vt=At-_t;if(vt<0||vt===1/0)return;Ct.setup(q,re,Ge,ne,je);let dn,ot=ze;if(je!==null&&(dn=he.get(je),ot=mt,ot.setIndex(dn)),q.isMesh)re.wireframe===!0?(Ke.setLineWidth(re.wireframeLinewidth*Rt()),ot.setMode(W.LINES)):ot.setMode(W.TRIANGLES);else if(q.isLine){let $e=re.linewidth;$e===void 0&&($e=1),Ke.setLineWidth($e*Rt()),q.isLineSegments?ot.setMode(W.LINES):q.isLineLoop?ot.setMode(W.LINE_LOOP):ot.setMode(W.LINE_STRIP)}else q.isPoints?ot.setMode(W.POINTS):q.isSprite&&ot.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ot.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $e=q._multiDrawStarts,ei=q._multiDrawCounts,bt=q._multiDrawCount,hn=je?he.get(je).bytesPerElement:1,ti=qe.get(re).currentProgram.getUniforms();for(let Zt=0;Zt<bt;Zt++)ti.setValue(W,"_gl_DrawID",Zt),ot.render($e[Zt]/hn,ei[Zt])}else if(q.isInstancedMesh)ot.renderInstances(_t,vt,q.count);else if(ne.isInstancedBufferGeometry){const $e=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ei=Math.min(ne.instanceCount,$e);ot.renderInstances(_t,vt,ei)}else ot.render(_t,vt)};function yt(A,X,ne){A.transparent===!0&&A.side===Vi&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,ss(A,X,ne),A.side=Er,A.needsUpdate=!0,ss(A,X,ne),A.side=Vi):ss(A,X,ne)}this.compile=function(A,X,ne=null){ne===null&&(ne=A),v=ft.get(ne),v.init(X),D.push(v),ne.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),A!==ne&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const re=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let we=0;we<Ee.length;we++){const Ge=Ee[we];yt(Ge,ne,q),re.add(Ge)}else yt(Ee,ne,q),re.add(Ee)}),D.pop(),v=null,re},this.compileAsync=function(A,X,ne=null){const re=this.compile(A,X,ne);return new Promise(q=>{function Ee(){if(re.forEach(function(we){qe.get(we).currentProgram.isReady()&&re.delete(we)}),re.size===0){q(A);return}setTimeout(Ee,10)}ht.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let En=null;function yn(A){En&&En(A)}function rs(){Ti.stop()}function $i(){Ti.start()}const Ti=new jg;Ti.setAnimationLoop(yn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(A){En=A,ce.setAnimationLoop(A),A===null?Ti.stop():Ti.start()},ce.addEventListener("sessionstart",rs),ce.addEventListener("sessionend",$i),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(X),X=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,X,B),v=ft.get(A,D.length),v.init(X),D.push(v),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(Te),Se=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,Se),S=Ue.get(A,U.length),S.init(),U.push(S),ce.enabled===!0&&ce.isPresenting===!0){const Ee=P.xr.getDepthSensingMesh();Ee!==null&&Ai(Ee,X,-1/0,P.sortObjects)}Ai(A,X,0,P.sortObjects),S.finish(),P.sortObjects===!0&&S.sort(de,le),lt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,lt&&Je.addToRenderList(S,A),this.info.render.frame++,fe===!0&&Me.beginShadows();const ne=v.state.shadowsArray;Oe.render(ne,A,X),fe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=S.opaque,q=S.transmissive;if(v.setupLights(),X.isArrayCamera){const Ee=X.cameras;if(q.length>0)for(let we=0,Ge=Ee.length;we<Ge;we++){const je=Ee[we];Cr(re,q,A,je)}lt&&Je.render(A);for(let we=0,Ge=Ee.length;we<Ge;we++){const je=Ee[we];Ar(S,A,je,je.viewport)}}else q.length>0&&Cr(re,q,A,X),lt&&Je.render(A),Ar(S,A,X);B!==null&&(L.updateMultisampleRenderTarget(B),L.updateRenderTargetMipmap(B)),A.isScene===!0&&A.onAfterRender(P,A,X),Ct.resetDefaultState(),N=-1,C=null,D.pop(),D.length>0?(v=D[D.length-1],fe===!0&&Me.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function Ai(A,X,ne,re){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){re&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);const we=pe.update(A),Ge=A.material;Ge.visible&&S.push(A,we,Ge,ne,Ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const we=pe.update(A),Ge=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ye.copy(we.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Ge)){const je=we.groups;for(let tt=0,it=je.length;tt<it;tt++){const We=je[tt],_t=Ge[We.materialIndex];_t&&_t.visible&&S.push(A,we,_t,ne,Ye.z,We)}}else Ge.visible&&S.push(A,we,Ge,ne,Ye.z,null)}}const Ee=A.children;for(let we=0,Ge=Ee.length;we<Ge;we++)Ai(Ee[we],X,ne,re)}function Ar(A,X,ne,re){const q=A.opaque,Ee=A.transmissive,we=A.transparent;v.setupLightsView(ne),fe===!0&&Me.setGlobalState(P.clippingPlanes,ne),re&&Ke.viewport(O.copy(re)),q.length>0&&Yi(q,X,ne),Ee.length>0&&Yi(Ee,X,ne),we.length>0&&Yi(we,X,ne),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Cr(A,X,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[re.id]===void 0&&(v.state.transmissionRenderTarget[re.id]=new ts(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Qa:qi,minFilter:Zr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const Ee=v.state.transmissionRenderTarget[re.id],we=re.viewport||O;Ee.setSize(we.z,we.w);const Ge=P.getRenderTarget();P.setRenderTarget(Ee),P.getClearColor(H),oe=P.getClearAlpha(),oe<1&&P.setClearColor(16777215,.5),P.clear(),lt&&Je.render(ne);const je=P.toneMapping;P.toneMapping=br;const tt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),v.setupLightsView(re),fe===!0&&Me.setGlobalState(P.clippingPlanes,re),Yi(A,ne,re),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),ht.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let We=0,_t=X.length;We<_t;We++){const At=X[We],vt=At.object,dn=At.geometry,ot=At.material,$e=At.group;if(ot.side===Vi&&vt.layers.test(re.layers)){const ei=ot.side;ot.side=Un,ot.needsUpdate=!0,no(vt,ne,re,dn,ot,$e),ot.side=ei,ot.needsUpdate=!0,it=!0}}it===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Ge),P.setClearColor(H,oe),tt!==void 0&&(re.viewport=tt),P.toneMapping=je}function Yi(A,X,ne){const re=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Ee=A.length;q<Ee;q++){const we=A[q],Ge=we.object,je=we.geometry,tt=re===null?we.material:re,it=we.group;Ge.layers.test(ne.layers)&&no(Ge,X,ne,je,tt,it)}}function no(A,X,ne,re,q,Ee){A.onBeforeRender(P,X,ne,re,q,Ee),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(P,X,ne,re,A,Ee),q.transparent===!0&&q.side===Vi&&q.forceSinglePass===!1?(q.side=Un,q.needsUpdate=!0,P.renderBufferDirect(ne,X,re,q,A,Ee),q.side=Er,q.needsUpdate=!0,P.renderBufferDirect(ne,X,re,q,A,Ee),q.side=Vi):P.renderBufferDirect(ne,X,re,q,A,Ee),A.onAfterRender(P,X,ne,re,q,Ee)}function ss(A,X,ne){X.isScene!==!0&&(X=Tt);const re=qe.get(A),q=v.state.lights,Ee=v.state.shadowsArray,we=q.state.version,Ge=He.getParameters(A,q.state,Ee,X,ne),je=He.getProgramCacheKey(Ge);let tt=re.programs;re.environment=A.isMeshStandardMaterial?X.environment:null,re.fog=X.fog,re.envMap=(A.isMeshStandardMaterial?$:T).get(A.envMap||re.environment),re.envMapRotation=re.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,tt===void 0&&(A.addEventListener("dispose",st),tt=new Map,re.programs=tt);let it=tt.get(je);if(it!==void 0){if(re.currentProgram===it&&re.lightsStateVersion===we)return mi(A,Ge),it}else Ge.uniforms=He.getUniforms(A),A.onBeforeCompile(Ge,P),it=He.acquireProgram(Ge,je),tt.set(je,it),re.uniforms=Ge.uniforms;const We=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=Me.uniform),mi(A,Ge),re.needsLights=Yl(A),re.lightsStateVersion=we,re.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.directionalShadowMap.value=q.state.directionalShadowMap,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotShadowMap.value=q.state.spotShadowMap,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMap.value=q.state.pointShadowMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=it,re.uniformsList=null,it}function io(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Bl.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function mi(A,X){const ne=qe.get(A);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function ro(A,X,ne,re,q){X.isScene!==!0&&(X=Tt),L.resetTextureUnits();const Ee=X.fog,we=re.isMeshStandardMaterial?X.environment:null,Ge=B===null?P.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ra,je=(re.isMeshStandardMaterial?$:T).get(re.envMap||we),tt=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,it=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),We=!!ne.morphAttributes.position,_t=!!ne.morphAttributes.normal,At=!!ne.morphAttributes.color;let vt=br;re.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(vt=P.toneMapping);const dn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ot=dn!==void 0?dn.length:0,$e=qe.get(re),ei=v.state.lights;if(fe===!0&&(Se===!0||A!==C)){const Sn=A===C&&re.id===N;Me.setState(re,A,Sn)}let bt=!1;re.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ei.state.version||$e.outputColorSpace!==Ge||q.isBatchedMesh&&$e.batching===!1||!q.isBatchedMesh&&$e.batching===!0||q.isBatchedMesh&&$e.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$e.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$e.instancing===!1||!q.isInstancedMesh&&$e.instancing===!0||q.isSkinnedMesh&&$e.skinning===!1||!q.isSkinnedMesh&&$e.skinning===!0||q.isInstancedMesh&&$e.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$e.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$e.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$e.instancingMorph===!1&&q.morphTexture!==null||$e.envMap!==je||re.fog===!0&&$e.fog!==Ee||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Me.numPlanes||$e.numIntersection!==Me.numIntersection)||$e.vertexAlphas!==tt||$e.vertexTangents!==it||$e.morphTargets!==We||$e.morphNormals!==_t||$e.morphColors!==At||$e.toneMapping!==vt||$e.morphTargetsCount!==ot)&&(bt=!0):(bt=!0,$e.__version=re.version);let hn=$e.currentProgram;bt===!0&&(hn=ss(re,X,q));let ti=!1,Zt=!1,gi=!1;const It=hn.getUniforms(),Gn=$e.uniforms;if(Ke.useProgram(hn.program)&&(ti=!0,Zt=!0,gi=!0),re.id!==N&&(N=re.id,Zt=!0),ti||C!==A){Ke.buffers.depth.getReversed()?(ge.copy(A.projectionMatrix),Zv(ge),Qv(ge),It.setValue(W,"projectionMatrix",ge)):It.setValue(W,"projectionMatrix",A.projectionMatrix),It.setValue(W,"viewMatrix",A.matrixWorldInverse);const Wn=It.map.cameraPosition;Wn!==void 0&&Wn.setValue(W,De.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Zt=!0,gi=!0)}if(q.isSkinnedMesh){It.setOptional(W,q,"bindMatrix"),It.setOptional(W,q,"bindMatrixInverse");const Sn=q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),It.setValue(W,"boneTexture",Sn.boneTexture,L))}q.isBatchedMesh&&(It.setOptional(W,q,"batchingTexture"),It.setValue(W,"batchingTexture",q._matricesTexture,L),It.setOptional(W,q,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",q._indirectTexture,L),It.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",q._colorsTexture,L));const Ci=ne.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&et.update(q,ne,hn),(Zt||$e.receiveShadow!==q.receiveShadow)&&($e.receiveShadow=q.receiveShadow,It.setValue(W,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Gn.envMap.value=je,Gn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&X.environment!==null&&(Gn.envMapIntensity.value=X.environmentIntensity),Zt&&(It.setValue(W,"toneMappingExposure",P.toneMappingExposure),$e.needsLights&&so(Gn,gi),Ee&&re.fog===!0&&Ae.refreshFogUniforms(Gn,Ee),Ae.refreshMaterialUniforms(Gn,re,j,se,v.state.transmissionRenderTarget[A.id]),Bl.upload(W,io($e),Gn,L)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Bl.upload(W,io($e),Gn,L),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(W,"center",q.center),It.setValue(W,"modelViewMatrix",q.modelViewMatrix),It.setValue(W,"normalMatrix",q.normalMatrix),It.setValue(W,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Sn=re.uniformsGroups;for(let Wn=0,Tn=Sn.length;Wn<Tn;Wn++){const ao=Sn[Wn];G.update(ao,hn),G.bind(ao,hn)}}return hn}function so(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Yl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,X,ne){qe.get(A.texture).__webglTexture=X,qe.get(A.depthTexture).__webglTexture=ne;const re=qe.get(A);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ne===void 0,re.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){const ne=qe.get(A);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ne=0){B=A,z=X,R=ne;let re=!0,q=null,Ee=!1,we=!1;if(A){const je=qe.get(A);if(je.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(W.FRAMEBUFFER,null),re=!1;else if(je.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(je.__hasExternalTextures)L.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(je.__boundDepthTexture!==We){if(We!==null&&qe.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const tt=A.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(we=!0);const it=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(it[X])?q=it[X][ne]:q=it[X],Ee=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?q=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(it)?q=it[ne]:q=it,O.copy(A.viewport),ae.copy(A.scissor),Q=A.scissorTest}else O.copy(k).multiplyScalar(j).floor(),ae.copy(ie).multiplyScalar(j).floor(),Q=Le;if(Ke.bindFramebuffer(W.FRAMEBUFFER,q)&&re&&Ke.drawBuffers(A,q),Ke.viewport(O),Ke.scissor(ae),Ke.setScissorTest(Q),Ee){const je=qe.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,je.__webglTexture,ne)}else if(we){const je=qe.get(A.texture),tt=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.__webglTexture,ne||0,tt)}N=-1},this.readRenderTargetPixels=function(A,X,ne,re,q,Ee,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){Ke.bindFramebuffer(W.FRAMEBUFFER,Ge);try{const je=A.texture,tt=je.format,it=je.type;if(!ct.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-re&&ne>=0&&ne<=A.height-q&&W.readPixels(X,ne,re,q,rt.convert(tt),rt.convert(it),Ee)}finally{const je=B!==null?qe.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(W.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,X,ne,re,q,Ee,we){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){const je=A.texture,tt=je.format,it=je.type;if(!ct.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-re&&ne>=0&&ne<=A.height-q){Ke.bindFramebuffer(W.FRAMEBUFFER,Ge);const We=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,We),W.bufferData(W.PIXEL_PACK_BUFFER,Ee.byteLength,W.STREAM_READ),W.readPixels(X,ne,re,q,rt.convert(tt),rt.convert(it),0);const _t=B!==null?qe.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(W.FRAMEBUFFER,_t);const At=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Kv(W,At,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,We),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ee),W.deleteBuffer(We),W.deleteSync(At),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,ne=0){A.isTexture!==!0&&(qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);const re=Math.pow(2,-ne),q=Math.floor(A.image.width*re),Ee=Math.floor(A.image.height*re),we=X!==null?X.x:0,Ge=X!==null?X.y:0;L.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,ne,0,0,we,Ge,q,Ee),Ke.unbindTexture()},this.copyTextureToTexture=function(A,X,ne=null,re=null,q=0){A.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,A=arguments[1],X=arguments[2],q=arguments[3]||0,ne=null);let Ee,we,Ge,je,tt,it,We,_t,At;const vt=A.isCompressedTexture?A.mipmaps[q]:A.image;ne!==null?(Ee=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Ge=ne.isBox3?ne.max.z-ne.min.z:1,je=ne.min.x,tt=ne.min.y,it=ne.isBox3?ne.min.z:0):(Ee=vt.width,we=vt.height,Ge=vt.depth||1,je=0,tt=0,it=0),re!==null?(We=re.x,_t=re.y,At=re.z):(We=0,_t=0,At=0);const dn=rt.convert(X.format),ot=rt.convert(X.type);let $e;X.isData3DTexture?(L.setTexture3D(X,0),$e=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),$e=W.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),$e=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const ei=W.getParameter(W.UNPACK_ROW_LENGTH),bt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),hn=W.getParameter(W.UNPACK_SKIP_PIXELS),ti=W.getParameter(W.UNPACK_SKIP_ROWS),Zt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,vt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,je),W.pixelStorei(W.UNPACK_SKIP_ROWS,tt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,it);const gi=A.isDataArrayTexture||A.isData3DTexture,It=X.isDataArrayTexture||X.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Gn=qe.get(A),Ci=qe.get(X),Sn=qe.get(Gn.__renderTarget),Wn=qe.get(Ci.__renderTarget);Ke.bindFramebuffer(W.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ke.bindFramebuffer(W.DRAW_FRAMEBUFFER,Wn.__webglFramebuffer);for(let Tn=0;Tn<Ge;Tn++)gi&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,q,it+Tn),A.isDepthTexture?(It&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,q,At+Tn),W.blitFramebuffer(je,tt,Ee,we,We,_t,Ee,we,W.DEPTH_BUFFER_BIT,W.NEAREST)):It?W.copyTexSubImage3D($e,q,We,_t,At+Tn,je,tt,Ee,we):W.copyTexSubImage2D($e,q,We,_t,At+Tn,je,tt,Ee,we);Ke.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else It?A.isDataTexture||A.isData3DTexture?W.texSubImage3D($e,q,We,_t,At,Ee,we,Ge,dn,ot,vt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D($e,q,We,_t,At,Ee,we,Ge,dn,vt.data):W.texSubImage3D($e,q,We,_t,At,Ee,we,Ge,dn,ot,vt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,We,_t,Ee,we,dn,ot,vt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,We,_t,vt.width,vt.height,dn,vt.data):W.texSubImage2D(W.TEXTURE_2D,q,We,_t,Ee,we,dn,ot,vt);W.pixelStorei(W.UNPACK_ROW_LENGTH,ei),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,hn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ti),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Zt),q===0&&X.generateMipmaps&&W.generateMipmap($e),Ke.unbindTexture()},this.copyTextureToTexture3D=function(A,X,ne=null,re=null,q=0){return A.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,re=arguments[1]||null,A=arguments[2],X=arguments[3],q=arguments[4]||0),qa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,ne,re,q)},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ke.unbindTexture()},this.resetState=function(){z=0,R=0,B=null,Ke.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Mt._getUnpackColorSpace()}}class ph{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(e),this.density=n}clone(){return new ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lw extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Yg extends sa{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ym=new Ht,eh=new uh,Pl=new ql,Nl=new Y;class cw extends un{constructor(e=new Ei,n=new Yg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,c=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pl.copy(r.boundingSphere),Pl.applyMatrix4(o),Pl.radius+=c,e.ray.intersectsSphere(Pl)===!1)return;Ym.copy(o).invert(),eh.copy(e.ray).applyMatrix4(Ym);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,y=r.attributes.position;if(g!==null){const _=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let b=_,E=M;b<E;b++){const S=g.getX(b);Nl.fromBufferAttribute(y,S),Km(Nl,S,p,o,e,n,this)}}else{const _=Math.max(0,h.start),M=Math.min(y.count,h.start+h.count);for(let b=_,E=M;b<E;b++)Nl.fromBufferAttribute(y,b),Km(Nl,b,p,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=o.length;c<h;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Km(s,e,n,r,o,c,h){const d=eh.distanceSqToPoint(s);if(d<n){const p=new Y;eh.closestPointToPoint(s,p),p.applyMatrix4(r);const g=o.ray.origin.distanceTo(p);if(g<o.near||g>o.far)return;c.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class mh extends Ei{constructor(e=1,n=.4,r=12,o=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:o,arc:c},r=Math.floor(r),o=Math.floor(o);const h=[],d=[],p=[],g=[],x=new Y,y=new Y,_=new Y;for(let M=0;M<=r;M++)for(let b=0;b<=o;b++){const E=b/o*c,S=M/r*Math.PI*2;y.x=(e+n*Math.cos(S))*Math.cos(E),y.y=(e+n*Math.cos(S))*Math.sin(E),y.z=n*Math.sin(S),d.push(y.x,y.y,y.z),x.x=e*Math.cos(E),x.y=e*Math.sin(E),_.subVectors(y,x).normalize(),p.push(_.x,_.y,_.z),g.push(b/o),g.push(M/r)}for(let M=1;M<=r;M++)for(let b=1;b<=o;b++){const E=(o+1)*M+b-1,S=(o+1)*(M-1)+b-1,v=(o+1)*(M-1)+b,U=(o+1)*M+b;h.push(E,S,U),h.push(S,v,U)}this.setIndex(h),this.setAttribute("position",new wi(d,3)),this.setAttribute("normal",new wi(p,3)),this.setAttribute("uv",new wi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class js extends sa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pg,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uw extends js{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gh extends un{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const od=new Ht,Zm=new Y,Qm=new Y;class Kg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zm),Qm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Qm),n.updateMatrixWorld(),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jm=new Ht,Ga=new Y,ld=new Y;class dw extends Kg{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,n=0){const r=this.camera,o=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Ga.setFromMatrixPosition(e.matrixWorld),r.position.copy(Ga),ld.copy(r.position),ld.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(ld),r.updateMatrixWorld(),o.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Jm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jm)}}class hw extends gh{constructor(e,n,r=0,o=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new dw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class fw extends Kg{constructor(){super(new Vg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eg extends gh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new fw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pw extends gh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class mw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=tg();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function tg(){return performance.now()}class ng{constructor(e=1,n=0,r=0){return this.radius=e,this.phi=n,this.theta=r,this}set(e,n,r){return this.radius=e,this.phi=n,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,r){return this.radius=Math.sqrt(e*e+n*n+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(_n(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gw extends is{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ih);const ig={type:"change"},xh={type:"start"},Zg={type:"end"},Ll=new uh,rg=new Sr,xw=Math.cos(70*$v.DEG2RAD),en=new Y,In=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cd=1e-6;class vw extends gw{constructor(e,n=null){super(e,n),this.state=Lt.NONE,this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new ns,this._lastTargetPosition=new Y,this._quat=new ns().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ng,this._sphericalDelta=new ng,this._scale=1,this._panOffset=new Y,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new Y,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yw.bind(this),this._onPointerDown=_w.bind(this),this._onPointerUp=Sw.bind(this),this._onContextMenu=Cw.bind(this),this._onMouseWheel=bw.bind(this),this._onKeyDown=Ew.bind(this),this._onTouchStart=Tw.bind(this),this._onTouchMove=Aw.bind(this),this._onMouseDown=Mw.bind(this),this._onMouseMove=ww.bind(this),this._interceptControlDown=Rw.bind(this),this._interceptControlUp=Pw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ig),this.update(),this.state=Lt.NONE}update(e=null){const n=this.object.position;en.copy(n).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=In:r>Math.PI&&(r-=In),o<-Math.PI?o+=In:o>Math.PI&&(o-=In),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),n.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=en.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new Y(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const g=new Y(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<xw?this.object.lookAt(this.target):(rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(rg,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cd||this._lastTargetPosition.distanceToSquared(this.target)>cd?(this.dispatchEvent(ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){en.setFromMatrixColumn(n,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,n){this.screenSpacePanning===!0?en.setFromMatrixColumn(n,1):(en.setFromMatrixColumn(n,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,n){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;en.copy(o).sub(this.target);let c=en.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*n*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,c=n-r.top,h=r.width,d=r.height;this._mouse.x=o/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(In*this._rotateDelta.x/n.clientHeight),this._rotateUp(In*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(In*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-In*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(In*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-In*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),r=e.pageX-n.x,o=e.pageY-n.y,c=Math.sqrt(r*r+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(In*this._rotateDelta.x/n.clientHeight),this._rotateUp(In*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),r=e.pageX-n.x,o=e.pageY-n.y,c=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+n.x)*.5,d=(e.pageY+n.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new at,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function _w(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function yw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Sw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zg),this.state=Lt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Mw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Lt.DOLLY;break;case Xs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Lt.ROTATE}break;case Xs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(xh)}function ww(s){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function bw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(s.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Zg))}function Ew(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Tw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Lt.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Lt.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(xh)}function Aw(s){switch(this._trackPointer(s),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Lt.NONE}}function Cw(s){this.enabled!==!1&&s.preventDefault()}function Rw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const sg={aerial:{pos:[11,7.5,11],target:[0,1.2,0],label:"Aerial"},cantilever:{pos:[7.5,2.8,9.5],target:[.5,1.8,0],label:"Cantilever"},courtyard:{pos:[-8.5,3.4,8.2],target:[0,1.1,0],label:"Courtyard"},horizon:{pos:[.5,2.2,13.5],target:[0,1.6,0],label:"Horizon"}};function Qg({className:s="",theme:e="light"}){const n=Fe.useRef(null),[r,o]=Fe.useState("aerial"),[c,h]=Fe.useState(e==="light"?"golden":"midnight"),[d,p]=Fe.useState(!0),g=e==="light",x=Fe.useRef({cameraTargetPos:new Y(11,7.5,11),controlsTarget:new Y(0,1.2,0),isTransitioning:!1,autoRotate:!0,mood:e==="light"?"golden":"midnight",theme:e});Fe.useEffect(()=>{x.current.autoRotate=d},[d]),Fe.useEffect(()=>{x.current.mood=c},[c]),Fe.useEffect(()=>{x.current.theme=e,h(e==="light"?"golden":"midnight")},[e]);const y=_=>{o(_);const M=sg[_];x.current.cameraTargetPos.set(...M.pos),x.current.controlsTarget.set(...M.target),x.current.isTransitioning=!0};return Fe.useEffect(()=>{const _=n.current;if(!_)return;const M=_.clientWidth||800,b=_.clientHeight||520,E=new lw,S=new xt(16052456),v=new xt(723982);E.fog=new ph(x.current.theme==="light"?16052456:723982,.018);const U=new Vn(42,M/b,.1,120);U.position.set(11,7.5,11);const D=new ow({antialias:!0,alpha:!0,powerPreference:"high-performance"});D.setSize(M,b),D.setPixelRatio(Math.min(window.devicePixelRatio,2)),D.shadowMap.enabled=!0,D.shadowMap.type=gg,D.toneMapping=vg,D.toneMappingExposure=1.15,_.appendChild(D.domElement);const P=new vw(U,D.domElement);P.enableDamping=!0,P.dampingFactor=.05,P.enableZoom=!0,P.minDistance=7,P.maxDistance=22,P.maxPolarAngle=Math.PI/2.08,P.target.set(0,1.2,0);const ee=()=>{x.current.isTransitioning=!1};P.addEventListener("start",ee);const z=new pw(16774890,.85);E.add(z);const R=new eg(16768941,2.4);R.position.set(12,16,10),R.castShadow=!0,R.shadow.mapSize.width=2048,R.shadow.mapSize.height=2048,R.shadow.camera.near=2,R.shadow.camera.far=45;const B=12;R.shadow.camera.left=-B,R.shadow.camera.right=B,R.shadow.camera.top=B,R.shadow.camera.bottom=-B,R.shadow.bias=-5e-4,E.add(R);const N=new eg(9684477,.75);N.position.set(-10,8,-10),E.add(N);const C=new hw(16757844,4.2,14,1.6);C.position.set(.6,2.8,.2),E.add(C);const O=new js({color:15393749,roughness:.52,metalness:.05}),ae=new js({color:2237740,roughness:.42,metalness:.25}),Q=new js({color:11964749,roughness:.26,metalness:.82}),H=new uw({color:14412542,transparent:!0,opacity:.36,roughness:.08,metalness:.1,transmission:.45,reflectivity:.9}),oe=new js({color:16639684,emissive:16755021,emissiveIntensity:.45,roughness:.6}),ue=new js({color:959977,roughness:.12,metalness:.6,transparent:!0,opacity:.82}),se=new Ya;E.add(se);const j=new kt(new Yt(16,.4,13),ae);j.position.set(0,-.2,0),j.receiveShadow=!0,se.add(j);const de=new kt(new Yt(12.5,.35,9.6),O);de.position.set(-.4,.18,-.3),de.receiveShadow=!0,de.castShadow=!0,se.add(de);for(let $=0;$<3;$++){const he=new kt(new Yt(3.2,.14,1.1),O);he.position.set(-4.5,.07+$*.11,4.9-$*.65),he.receiveShadow=!0,he.castShadow=!0,se.add(he)}const le=new kt(new Yt(7.6,.25,3.2),ae);le.position.set(2,.25,3.3),le.receiveShadow=!0,se.add(le);const k=new kt(new to(7.3,2.95,24,12),ue);k.rotation.x=-Math.PI/2,k.position.set(2,.39,3.3),se.add(k);const ie=new kt(new Yt(5.8,2.2,3.2),ae);ie.position.set(-2.2,1.45,-1.8),ie.castShadow=!0,ie.receiveShadow=!0,se.add(ie);const Le=new kt(new Yt(6.4,2.1,3.8),H);Le.position.set(1.2,1.4,-.8),se.add(Le);const J=new kt(new Yt(1.4,2.05,.5),O);J.position.set(.2,1.38,-.9),J.castShadow=!0,se.add(J);const fe=new kt(new Yt(11.2,.28,5.4),O);fe.position.set(.4,2.55,-.6),fe.castShadow=!0,fe.receiveShadow=!0,se.add(fe);const Se=new kt(new Yt(11.26,.08,5.46),Q);Se.position.set(.4,2.55,-.6),se.add(Se);const ge=new kt(new Yt(4.4,2,3.4),O);ge.position.set(-2.4,3.68,-1),ge.castShadow=!0,ge.receiveShadow=!0,se.add(ge);const Te=new kt(new Yt(6.2,1.92,4),H);Te.position.set(2.4,3.64,-.2),se.add(Te);const De=new kt(new Yt(6,.08,3.8),oe);De.position.set(2.4,4.56,-.2),se.add(De);const Ye=new kt(new Yt(12.2,.26,5.6),ae);Ye.position.set(.8,4.72,-.4),Ye.castShadow=!0,Ye.receiveShadow=!0,se.add(Ye);const Tt=new kt(new Yt(12.26,.07,5.66),Q);Tt.position.set(.8,4.72,-.4),se.add(Tt),[-4.6,-2.2,.2,2.6,5].forEach($=>{const he=new kt(new Yt(.12,2.15,.35),Q);he.position.set($,1.45,1.75),he.castShadow=!0,se.add(he)});const lt=new kt(new mh(8.8,.025,12,120),new dh({color:11964749,transparent:!0,opacity:.32}));lt.rotation.x=Math.PI/2,lt.position.y=.05,E.add(lt);const Rt=140,W=new Ei,Xt=new Float32Array(Rt*3);for(let $=0;$<Rt;$++)Xt[$*3]=(Math.random()-.5)*24,Xt[$*3+1]=Math.random()*8+.3,Xt[$*3+2]=(Math.random()-.5)*24;W.setAttribute("position",new pi(Xt,3));const ht=new Yg({color:13216110,size:.075,transparent:!0,opacity:.6}),ct=new cw(W,ht);E.add(ct);const Ke=()=>{if(!_)return;const $=_.clientWidth,he=_.clientHeight;$===0||he===0||(U.aspect=$/he,U.updateProjectionMatrix(),D.setSize($,he))},wt=new ResizeObserver(Ke);wt.observe(_);const qe=new mw;let L;const T=()=>{L=requestAnimationFrame(T);const $=qe.getElapsedTime();ct.rotation.y=$*.03,lt.rotation.z=$*.05,k.position.y=.39+Math.sin($*1.6)*.012;const he=x.current.mood==="midnight",xe=x.current.theme==="light"?S:v;E.fog.color.lerp(xe,.08);const pe=he?.6:2.4,He=he?1.45:.75,Ae=he?7.2:3.8,Ue=x.current.theme==="light"?1.05:.6;R.intensity+=(pe-R.intensity)*.05,N.intensity+=(He-N.intensity)*.05,C.intensity+=(Ae-C.intensity)*.05,z.intensity+=(Ue-z.intensity)*.05,x.current.isTransitioning&&(U.position.lerp(x.current.cameraTargetPos,.05),P.target.lerp(x.current.controlsTarget,.05),U.position.distanceTo(x.current.cameraTargetPos)<.08&&(x.current.isTransitioning=!1)),P.autoRotate=x.current.autoRotate,P.autoRotateSpeed=.65,P.update(),D.render(E,U)};return T(),()=>{cancelAnimationFrame(L),wt.disconnect(),P.removeEventListener("start",ee),P.dispose(),D.dispose(),D.domElement&&D.domElement.parentNode===_&&_.removeChild(D.domElement)}},[]),f.jsxs("div",{className:`relative w-full h-full overflow-hidden rounded-2xl border transition-colors duration-300 ${g?"border-[#161618]/10 bg-gradient-to-b from-[#ebe6dc] to-[#f6f3ec] shadow-[0_20px_50px_rgba(22,22,24,0.08)]":"border-white/10 bg-[#0d0f13] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"} ${s}`,children:[f.jsx("div",{ref:n,className:"w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"}),f.jsxs("div",{className:"pointer-events-none absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 flex items-center justify-between gap-2",children:[f.jsxs("div",{className:`pointer-events-auto flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md ${g?"border-[#161618]/10 bg-white/80 text-[#161618]":"border-white/10 bg-black/55 text-[#e6dfd3]"}`,children:[f.jsx("span",{className:"h-2 w-2 rounded-full bg-[#b6914d] animate-pulse"}),f.jsx("span",{className:"font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]",children:"3D WebGL Pavilion"})]}),f.jsxs("div",{className:`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-md ${g?"border-[#161618]/10 bg-white/80 text-[#161618]":"border-white/10 bg-black/55 text-[#e6dfd3]"}`,children:[f.jsx("button",{type:"button",onClick:()=>h(c==="golden"?"midnight":"golden"),className:`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs font-medium transition ${g?"hover:bg-black/5":"hover:bg-white/10"}`,title:"Switch Architectural Lighting",children:c==="golden"?f.jsxs(f.Fragment,{children:[f.jsx(jl,{className:"h-3.5 w-3.5 text-[#b6914d]"}),f.jsx("span",{className:"hidden xs:inline",children:"Daylight"})]}):f.jsxs(f.Fragment,{children:[f.jsx(dd,{className:"h-3.5 w-3.5 text-sky-400"}),f.jsx("span",{className:"hidden xs:inline",children:"Midnight"})]})}),f.jsxs("button",{type:"button",onClick:()=>p(_=>!_),className:`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs font-medium transition ${d?"bg-[#b6914d]/15 text-[#9e7b3b]":g?"text-[#161618]/60 hover:bg-black/5":"text-white/60 hover:bg-white/10"}`,title:"Toggle Auto-Orbit",children:[f.jsx(rv,{className:`h-3.5 w-3.5 ${d?"animate-spin":""}`,style:{animationDuration:"8s"}}),f.jsx("span",{className:"hidden sm:inline",children:"Orbit"})]})]})]}),f.jsxs("div",{className:"pointer-events-none absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 flex flex-wrap items-center justify-between gap-2",children:[f.jsx("div",{className:`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-md overflow-x-auto no-scrollbar max-w-full ${g?"border-[#161618]/10 bg-white/85":"border-white/10 bg-black/60"}`,children:Object.entries(sg).map(([_,M])=>f.jsx("button",{type:"button",onClick:()=>y(_),className:`rounded-full px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium whitespace-nowrap transition ${r===_?"bg-[#b6914d] text-white":g?"text-[#161618]/75 hover:bg-black/5":"text-white/75 hover:bg-white/10"}`,children:M.label},_))}),f.jsxs("div",{className:`hidden md:flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] backdrop-blur-md ${g?"border-[#161618]/10 bg-white/80 text-[#161618]/70":"border-white/10 bg-black/50 text-white/65"}`,children:[f.jsx(Zs,{className:"h-3.5 w-3.5 text-[#b6914d]"}),f.jsx("span",{children:"Drag to orbit · Scroll to zoom"}),f.jsx(Kx,{className:"ml-1 h-3.5 w-3.5 text-[#b6914d]"})]})]})]})}function Nw({visible:s,onEnterSite:e}){const n=Fe.useRef(null),[r,o]=Fe.useState("waiting"),[c,h]=Fe.useState(!0),[d,p]=Fe.useState(0);Fe.useEffect(()=>{if(!s)return;o("waiting"),p(0);const x=n.current;x&&(x.currentTime=0,x.muted=!0,x.play().catch(()=>{}))},[s]);const g=()=>{if(r!=="waiting")return;o("entering");const x=n.current;x&&(x.muted=!1,h(!1),x.play().catch(()=>{x.muted=!0,h(!0)}));const y=performance.now(),_=2200,M=b=>{const E=Math.min(100,(b-y)/_*100);p(E),E<100?requestAnimationFrame(M):(o("exiting"),setTimeout(()=>{e()},750))};requestAnimationFrame(M)};return s?f.jsxs("div",{onClick:g,className:`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#f7f5f0] cursor-pointer select-none ${r==="exiting"?"animate-welcome-exit pointer-events-none":""}`,children:[f.jsx("video",{ref:n,src:"/videos/click-experience.mp4",autoPlay:!0,loop:!0,muted:c,playsInline:!0,className:`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${r==="entering"?"scale-105 opacity-95":"scale-100 opacity-75"}`}),f.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f7f5f0]/80 via-[#f7f5f0]/45 to-[#161618]/80"}),f.jsx("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden",children:f.jsx("div",{className:"animate-logo-bg flex flex-col items-center justify-center",children:f.jsx("img",{src:"/images/aurelia-logo.png",alt:"Aurelia Private Estates Background Logo",className:"w-[290px] sm:w-[440px] md:w-[540px] object-contain opacity-30 mix-blend-multiply drop-shadow-sm"})})}),f.jsxs("div",{className:"relative z-10 flex w-full max-w-6xl items-center justify-between px-6 pt-6",children:[f.jsxs("div",{className:"flex items-center gap-2.5 rounded-full border border-[#161618]/15 bg-white/80 px-4 py-1.5 backdrop-blur-md",children:[f.jsx(Zs,{className:"h-4 w-4 text-[#9e7b3b]"}),f.jsx("span",{className:"font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#161618]",children:"Aurelia Private Estates"})]}),f.jsx("button",{type:"button",onClick:x=>{x.stopPropagation(),e()},className:"rounded-full border border-[#161618]/20 bg-white/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#161618] backdrop-blur-md transition hover:bg-[#161618] hover:text-white",children:"Skip Intro →"})]}),f.jsxs("div",{className:"relative z-10 my-auto flex flex-col items-center px-6 text-center",children:[f.jsxs("span",{className:"mb-3 inline-flex items-center gap-2 rounded-full border border-[#b6914d]/40 bg-white/85 px-4 py-1 font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#9e7b3b] backdrop-blur-md shadow-sm",children:[f.jsx(Ka,{className:"h-3.5 w-3.5"}),r==="waiting"?"Click Anywhere to Enter":"Entering Private Portfolio"]}),f.jsx("h1",{className:"animate-welcome-bold font-serif text-6xl sm:text-8xl md:text-9xl font-bold uppercase tracking-[0.14em] text-[#161618] drop-shadow-[0_8px_30px_rgba(255,255,255,0.85)]",children:"WELCOME"}),f.jsx("p",{className:"mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.32em] text-[#161618]/85 bg-white/65 px-4 py-1 rounded-full backdrop-blur-sm",children:"Aurelia · Architectural Residences"}),r==="waiting"?f.jsxs("button",{type:"button",onClick:x=>{x.stopPropagation(),g()},className:"mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#161618] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_14px_35px_rgba(22,22,24,0.28)] transition hover:bg-[#9e7b3b] hover:scale-105",children:[f.jsx("span",{children:"Enter Website"}),f.jsx(Ks,{className:"h-4 w-4"})]}):f.jsxs("div",{className:"mt-8 w-56 sm:w-72",children:[f.jsx("div",{className:"h-1.5 w-full overflow-hidden rounded-full bg-white/40 backdrop-blur-sm",children:f.jsx("div",{className:"h-full bg-gradient-to-r from-[#9e7b3b] via-[#dfc189] to-[#9e7b3b] transition-all duration-75",style:{width:`${d}%`}})}),f.jsx("p",{className:"mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white drop-shadow",children:"Opening Residences..."})]})]}),f.jsx("div",{className:"relative z-10 pb-6 text-center",children:f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-white/85",children:"Tap anywhere to play animated welcome & open website"})})]}):null}function Lw({muted:s,onToggleMute:e,theme:n="light"}){const r=Fe.useRef(null),[o,c]=Fe.useState(!0),h=n==="light";Fe.useEffect(()=>{const p=r.current;if(!p)return;p.muted=s;const g=p.play();g&&typeof g.catch=="function"&&g.catch(()=>{c(!1)})},[s]);const d=p=>{p.stopPropagation();const g=r.current;g&&(g.paused?(g.play(),c(!0)):(g.pause(),c(!1)))};return f.jsxs("div",{className:`relative w-full h-full overflow-hidden rounded-2xl border transition-colors ${h?"border-[#161618]/10 bg-[#e9e4da] shadow-[0_20px_50px_rgba(22,22,24,0.09)]":"border-white/10 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.45)]"}`,children:[f.jsx("video",{ref:r,src:"/videos/opening-showcase.mp4",autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"h-full w-full object-cover transition-transform duration-1000 scale-[1.02]"}),f.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"}),f.jsxs("div",{className:"absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 flex items-center justify-between gap-2",children:[f.jsxs("div",{className:"flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-md",children:[f.jsx("span",{className:"h-2 w-2 rounded-full bg-emerald-400 animate-pulse"}),f.jsx("span",{className:"font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white",children:"Opening Film · Live"})]}),f.jsxs("div",{className:"flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 p-1 backdrop-blur-md",children:[f.jsx("button",{type:"button",onClick:d,className:"flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15",title:o?"Pause Opening Video":"Play Opening Video",children:o?f.jsx(ev,{className:"h-3.5 w-3.5"}):f.jsx(iv,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),e()},className:"flex h-7 w-7 items-center justify-center rounded-full text-[#e3c287] transition hover:bg-white/15",title:s?"Unmute Opening Video":"Mute Opening Video",children:s?f.jsx(pg,{className:"h-3.5 w-3.5"}):f.jsx(fg,{className:"h-3.5 w-3.5"})})]})]}),f.jsx("div",{className:"absolute bottom-3.5 left-4 right-4 flex items-end justify-between",children:f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-[#e3c287]",children:"Aurelia Cinema Reel 01"}),f.jsx("p",{className:"mt-0.5 text-sm font-medium text-white",children:"Architectural Living in Motion"})]})})]})}function Dw({open:s,onClose:e,theme:n="light"}){const r=Fe.useRef(null),[o,c]=Fe.useState(!1),[h,d]=Fe.useState(0),p=n==="light";return Fe.useEffect(()=>{if(!s)return;const g=r.current;if(!g)return;g.currentTime=0,g.muted=o;const x=g.play();x&&typeof x.catch=="function"&&x.catch(()=>{g.muted=!0,c(!0),g.play().catch(()=>{})})},[s]),Fe.useEffect(()=>{if(!s)return;const g=x=>{x.key==="Escape"&&e()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s,e]),s?f.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-xl animate-fadeIn",onClick:e,children:f.jsxs("div",{className:`relative w-full max-w-4xl overflow-hidden rounded-t-3xl sm:rounded-3xl border shadow-[0_30px_100px_rgba(0,0,0,0.65)] ${p?"border-[#161618]/15 bg-[#faf8f4] text-[#161618]":"border-[#c9a96e]/35 bg-[#111317] text-[#f6f4ef]"}`,onClick:g=>g.stopPropagation(),children:[f.jsxs("div",{className:`flex items-center justify-between border-b px-4 sm:px-5 py-3.5 ${p?"border-[#161618]/10":"border-white/10"}`,children:[f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-full bg-[#b6914d]/15 text-[#9e7b3b]",children:f.jsx(Ws,{className:"h-4 w-4"})}),f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:"Interactive Click Showcase"}),f.jsx("h3",{className:"text-xs sm:text-sm font-medium",children:"Aurelia Private Collection — Curated Film"})]})]}),f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsxs("button",{type:"button",onClick:()=>{const g=!o;c(g),r.current&&(r.current.muted=g)},className:`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${p?"border-[#161618]/15 bg-white hover:bg-black/5":"border-white/15 bg-white/5 hover:bg-white/10"}`,children:[o?f.jsx(pg,{className:"h-3.5 w-3.5 text-[#9e7b3b]"}):f.jsx(fg,{className:"h-3.5 w-3.5 text-[#9e7b3b]"}),f.jsx("span",{className:"hidden xs:inline",children:o?"Unmute":"Sound On"})]}),f.jsx("button",{type:"button",onClick:e,className:`flex h-8 w-8 items-center justify-center rounded-full border transition ${p?"border-[#161618]/15 bg-white text-[#161618] hover:bg-[#161618] hover:text-white":"border-white/15 bg-white/5 text-white/80 hover:bg-[#c9a96e] hover:text-[#0b0c0e]"}`,"aria-label":"Close Video Showcase",children:f.jsx(Qr,{className:"h-4 w-4"})})]})]}),f.jsxs("div",{className:"relative aspect-video w-full bg-black",children:[f.jsx("video",{ref:r,src:"/videos/click-experience.mp4",playsInline:!0,loop:!0,muted:o,onTimeUpdate:g=>{const x=g.currentTarget;x.duration&&d(x.currentTime/x.duration*100)},className:"h-full w-full object-cover"}),f.jsx("div",{className:"absolute inset-x-0 bottom-0 h-1 bg-black/25",children:f.jsx("div",{className:"h-full bg-gradient-to-r from-[#9e7b3b] to-[#dfc189] transition-all duration-150",style:{width:`${h}%`}})})]}),f.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 ${p?"bg-[#f2efe8]":"bg-[#0d0f13]"}`,children:[f.jsxs("div",{className:`flex items-center gap-2 text-xs ${p?"text-[#646059]":"text-white/65"}`,children:[f.jsx(Ka,{className:"h-3.5 w-3.5 text-[#9e7b3b]"}),f.jsx("span",{children:"Triggered on your interaction · Tap outside to continue"})]}),f.jsx("button",{type:"button",onClick:e,className:"w-full sm:w-auto rounded-full bg-[#b6914d] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9e7b3b]",children:"Explore Residences"})]})]})}):null}function Jg({property:s,onSelect:e,onPlayFilm:n,theme:r="light"}){const[o,c]=Fe.useState({rx:0,ry:0,gx:50,gy:50}),[h,d]=Fe.useState(0),p=r==="light",g=_=>{const M=_.currentTarget.getBoundingClientRect(),b=(_.clientX-M.left)/M.width,E=(_.clientY-M.top)/M.height,S=(b-.5)*7,v=(.5-E)*7;c({rx:v,ry:S,gx:b*100,gy:E*100})},x=()=>{c({rx:0,ry:0,gx:50,gy:50}),d(0)},y=s.images[h]||s.images[0];return f.jsxs("article",{onMouseMove:g,onMouseLeave:x,onClick:()=>e(s),style:{transform:`perspective(1100px) rotateX(${o.rx}deg) rotateY(${o.ry}deg)`,transition:"transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"},className:`group relative flex flex-col overflow-hidden rounded-2xl border cursor-pointer transition-shadow duration-300 ${p?"border-[#161618]/10 bg-white shadow-[0_12px_35px_rgba(22,22,24,0.06)] hover:shadow-[0_24px_55px_rgba(22,22,24,0.12)]":"border-white/10 bg-[#14161b] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"}`,children:[f.jsx("div",{className:"pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100",style:{background:`radial-gradient(circle at ${o.gx}% ${o.gy}%, rgba(182,145,77,0.15), transparent 55%)`}}),f.jsxs("div",{className:"relative aspect-[16/11] w-full overflow-hidden bg-[#e9e4da]",children:[f.jsx("img",{src:y.url,alt:s.title,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"}),f.jsxs("div",{className:"absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2",children:[f.jsx("span",{className:"rounded-full border border-white/25 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md",children:s.category}),f.jsxs("button",{type:"button",onClick:_=>{_.stopPropagation(),n()},className:"flex items-center gap-1.5 rounded-full border border-[#e3c287]/50 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-[#e3c287] backdrop-blur-md transition hover:bg-[#b6914d] hover:text-white",title:"Play Interactive Cinema Tour",children:[f.jsx(Ws,{className:"h-3 w-3"}),f.jsx("span",{children:"Film"})]})]}),f.jsxs("div",{className:"absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2",children:[f.jsx("div",{className:"flex items-center gap-1.5",children:s.images.map((_,M)=>f.jsx("button",{type:"button",onMouseEnter:()=>d(M),onClick:b=>{b.stopPropagation(),d(M)},"aria-label":`View ${_.label}`,className:`h-1.5 rounded-full transition-all ${M===h?"w-6 bg-[#e3c287]":"w-2 bg-white/50 hover:bg-white/85"}`},_.url))}),f.jsx("span",{className:"rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white/85 backdrop-blur-sm truncate max-w-[165px]",children:y.source})]})]}),f.jsxs("div",{className:"flex flex-1 flex-col justify-between p-4 sm:p-5",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-start justify-between gap-3",children:[f.jsxs("div",{className:"min-w-0",children:[f.jsx("h3",{className:`font-serif text-xl sm:text-2xl font-medium tracking-tight transition-colors ${p?"text-[#161618] group-hover:text-[#9e7b3b]":"text-[#f6f4ef] group-hover:text-[#e3c287]"}`,children:s.title}),f.jsxs("p",{className:`mt-1 flex items-center gap-1.5 text-xs ${p?"text-[#646059]":"text-[#9c968b]"}`,children:[f.jsx(Jr,{className:"h-3.5 w-3.5 shrink-0 text-[#b6914d]"}),f.jsx("span",{className:"truncate",children:s.location})]})]}),f.jsx("span",{className:"shrink-0 font-serif text-lg sm:text-xl font-semibold text-[#9e7b3b]",children:s.price})]}),f.jsx("p",{className:`mt-3 line-clamp-2 text-xs sm:text-sm leading-relaxed ${p?"text-[#4e4b45]":"text-white/70"}`,children:s.tagline})]}),f.jsxs("div",{className:`mt-4 sm:mt-5 border-t pt-3.5 sm:pt-4 flex items-center justify-between text-xs ${p?"border-[#161618]/10 text-[#3c3934]":"border-white/10 text-white/75"}`,children:[f.jsxs("div",{className:"flex items-center gap-3 sm:gap-4",children:[f.jsxs("span",{className:"flex items-center gap-1",children:[f.jsx(cg,{className:"h-3.5 w-3.5 text-[#b6914d]"}),s.beds]}),f.jsxs("span",{className:"flex items-center gap-1",children:[f.jsx(lg,{className:"h-3.5 w-3.5 text-[#b6914d]"}),s.baths]}),f.jsxs("span",{className:"flex items-center gap-1",children:[f.jsx(hg,{className:"h-3.5 w-3.5 text-[#b6914d]"}),s.sqft," ",f.jsx("span",{className:"hidden xs:inline",children:"sq ft"})]})]}),f.jsx("span",{className:`flex h-8 w-8 items-center justify-center rounded-full border transition ${p?"border-[#161618]/15 text-[#161618] group-hover:border-[#b6914d] group-hover:bg-[#b6914d] group-hover:text-white":"border-white/15 text-white/80 group-hover:border-[#c9a96e] group-hover:bg-[#c9a96e] group-hover:text-[#0b0c0e]"}`,children:f.jsx(nh,{className:"h-4 w-4"})})]})]})]})}function Iw({property:s,onClose:e,theme:n="light"}){const[r,o]=Fe.useState(0),[c,h]=Fe.useState(30),[d,p]=Fe.useState(5.4),[g,x]=Fe.useState(30),[y,_]=Fe.useState(!1),[M,b]=Fe.useState({name:"",email:"",date:""}),E=n==="light";if(Fe.useEffect(()=>{o(0),_(!1)},[s]),Fe.useEffect(()=>{if(!s)return;const R=B=>{B.key==="Escape"&&e()};return window.addEventListener("keydown",R),()=>window.removeEventListener("keydown",R)},[s,e]),!s)return null;const S=s.images||[],v=S[r]||S[0],U=s.priceNumeric*(1-c/100),D=d/100/12,P=g*12,ee=D>0?U*(D*Math.pow(1+D,P))/(Math.pow(1+D,P)-1):U/P,z=R=>{R.preventDefault(),_(!0)};return f.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-lg",onClick:e,children:f.jsxs("div",{className:`relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border shadow-[0_32px_110px_rgba(0,0,0,0.65)] ${E?"border-[#161618]/10 bg-[#faf8f4] text-[#161618]":"border-white/15 bg-[#121418] text-[#f6f4ef]"}`,onClick:R=>R.stopPropagation(),children:[f.jsx("button",{type:"button",onClick:e,className:"fixed sm:absolute right-4 sm:right-6 top-4 sm:top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition hover:bg-[#b6914d]","aria-label":"Close Residence Details",children:f.jsx(Qr,{className:"h-5 w-5"})}),f.jsxs("div",{className:"relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-black",children:[f.jsx("img",{src:v.url,alt:v.label,className:"h-full w-full object-cover transition-all duration-500"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30"}),f.jsx("button",{type:"button",onClick:()=>o(R=>(R-1+S.length)%S.length),className:"absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-[#b6914d]",children:f.jsx(qx,{className:"h-5 w-5"})}),f.jsx("button",{type:"button",onClick:()=>o(R=>(R+1)%S.length),className:"absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-[#b6914d]",children:f.jsx($x,{className:"h-5 w-5"})}),f.jsxs("div",{className:"absolute bottom-3.5 sm:bottom-4 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-end justify-between gap-3",children:[f.jsxs("div",{children:[f.jsx("span",{className:"rounded-full border border-[#e3c287]/50 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287] backdrop-blur-md",children:v.source}),f.jsx("p",{className:"mt-1.5 text-xs sm:text-sm font-medium text-white",children:v.label})]}),f.jsx("div",{className:"flex gap-1.5 sm:gap-2",children:S.map((R,B)=>f.jsx("button",{type:"button",onClick:()=>o(B),className:`h-10 w-12 sm:h-12 sm:w-16 overflow-hidden rounded-lg border-2 transition ${B===r?"border-[#e3c287] scale-105":"border-white/25 opacity-70 hover:opacity-100"}`,children:f.jsx("img",{src:R.url,alt:R.label,className:"h-full w-full object-cover"})},R.url))})]})]}),f.jsxs("div",{className:"grid grid-cols-1 gap-6 sm:gap-8 p-5 sm:p-8 lg:grid-cols-12",children:[f.jsxs("div",{className:"lg:col-span-7 space-y-5 sm:space-y-6",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9e7b3b]",children:[f.jsxs("span",{className:"flex items-center gap-1",children:[f.jsx(Zs,{className:"h-3.5 w-3.5"}),s.coordinates]}),f.jsx("span",{children:"·"}),f.jsxs("span",{children:["Built ",s.yearBuilt]})]}),f.jsx("h2",{className:"mt-2 font-serif text-3xl sm:text-4xl font-medium",children:s.title}),f.jsxs("p",{className:`mt-1 flex items-center gap-1.5 text-sm ${E?"text-[#646059]":"text-white/65"}`,children:[f.jsx(Jr,{className:"h-4 w-4 text-[#b6914d]"}),s.location]})]}),f.jsxs("div",{className:`grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border p-4 ${E?"border-[#161618]/10 bg-white":"border-white/10 bg-white/[0.03]"}`,children:[f.jsxs("div",{children:[f.jsx("p",{className:`font-mono text-[10px] uppercase tracking-wider ${E?"text-[#646059]":"text-white/50"}`,children:"Valuation"}),f.jsx("p",{className:"mt-1 font-serif text-xl font-semibold text-[#9e7b3b]",children:s.price})]}),f.jsxs("div",{children:[f.jsx("p",{className:`font-mono text-[10px] uppercase tracking-wider ${E?"text-[#646059]":"text-white/50"}`,children:"Rooms"}),f.jsxs("p",{className:"mt-1 flex items-center gap-1.5 text-sm font-medium",children:[f.jsx(cg,{className:"h-4 w-4 text-[#b6914d]"})," ",s.beds," /"," ",f.jsx(lg,{className:"h-4 w-4 text-[#b6914d]"})," ",s.baths]})]}),f.jsxs("div",{children:[f.jsx("p",{className:`font-mono text-[10px] uppercase tracking-wider ${E?"text-[#646059]":"text-white/50"}`,children:"Interior"}),f.jsxs("p",{className:"mt-1 flex items-center gap-1.5 text-sm font-medium",children:[f.jsx(hg,{className:"h-4 w-4 text-[#b6914d]"})," ",s.sqft," sq ft"]})]}),f.jsxs("div",{children:[f.jsx("p",{className:`font-mono text-[10px] uppercase tracking-wider ${E?"text-[#646059]":"text-white/50"}`,children:"Architect"}),f.jsxs("p",{className:"mt-1 flex items-center gap-1.5 text-xs font-medium",children:[f.jsx(Gx,{className:"h-3.5 w-3.5 shrink-0 text-[#b6914d]"})," ",s.architect]})]})]}),f.jsxs("div",{children:[f.jsx("h3",{className:"font-mono text-xs uppercase tracking-[0.2em] text-[#9e7b3b]",children:"Architectural Narrative"}),f.jsx("p",{className:`mt-2 text-sm leading-relaxed ${E?"text-[#4e4b45]":"text-white/75"}`,children:s.description})]}),f.jsxs("div",{children:[f.jsx("h3",{className:"font-mono text-xs uppercase tracking-[0.2em] text-[#9e7b3b]",children:"Signature Features"}),f.jsx("ul",{className:"mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:s.highlights.map(R=>f.jsxs("li",{className:`flex items-start gap-2 rounded-xl border p-3 text-xs ${E?"border-[#161618]/10 bg-white text-[#2f2d29]":"border-white/10 bg-white/[0.02] text-white/80"}`,children:[f.jsx(Hl,{className:"mt-0.5 h-4 w-4 shrink-0 text-[#b6914d]"}),f.jsx("span",{children:R})]},R))})]})]}),f.jsxs("div",{className:"lg:col-span-5 space-y-5",children:[f.jsxs("div",{className:`rounded-2xl border p-5 ${E?"border-[#161618]/10 bg-white":"border-white/10 bg-[#181b21]"}`,children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx(Wx,{className:"h-4 w-4 text-[#b6914d]"}),f.jsx("h3",{className:"font-mono text-xs uppercase tracking-[0.18em]",children:"Private Banking Estimator"})]}),f.jsxs("div",{className:"mt-4 space-y-3 text-xs",children:[f.jsxs("div",{children:[f.jsxs("div",{className:`flex justify-between ${E?"text-[#646059]":"text-white/70"}`,children:[f.jsx("span",{children:"Down Payment"}),f.jsxs("span",{className:"font-mono font-semibold text-[#9e7b3b]",children:[c,"%"]})]}),f.jsx("input",{type:"range",min:"20",max:"70",step:"5",value:c,onChange:R=>h(Number(R.target.value)),className:"mt-1.5 w-full accent-[#b6914d]"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[f.jsxs("div",{children:[f.jsx("label",{className:E?"text-[#646059]":"text-white/60",children:"Rate (%)"}),f.jsx("input",{type:"number",step:"0.1",value:d,onChange:R=>p(Number(R.target.value)),className:`mt-1 w-full rounded-lg border px-3 py-1.5 font-mono ${E?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618]":"border-white/15 bg-black/40 text-white"}`})]}),f.jsxs("div",{children:[f.jsx("label",{className:E?"text-[#646059]":"text-white/60",children:"Term (Yrs)"}),f.jsxs("select",{value:g,onChange:R=>x(Number(R.target.value)),className:`mt-1 w-full rounded-lg border px-3 py-1.5 font-mono ${E?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618]":"border-white/15 bg-black/40 text-white"}`,children:[f.jsx("option",{value:15,children:"15 Years"}),f.jsx("option",{value:20,children:"20 Years"}),f.jsx("option",{value:30,children:"30 Years"})]})]})]}),f.jsxs("div",{className:"mt-3 rounded-xl border border-[#b6914d]/35 bg-[#b6914d]/10 p-3 flex items-center justify-between",children:[f.jsx("span",{className:E?"text-[#3c3934]":"text-white/75",children:"Est. Monthly Commitment"}),f.jsxs("span",{className:"font-serif text-xl font-semibold text-[#9e7b3b]",children:["$",Math.round(ee).toLocaleString()]})]})]})]}),f.jsxs("div",{className:`rounded-2xl border p-5 ${E?"border-[#161618]/10 bg-white":"border-white/10 bg-[#181b21]"}`,children:[f.jsx("h3",{className:"font-serif text-xl font-medium",children:"Arrange Private Viewing"}),f.jsx("p",{className:`mt-1 text-xs ${E?"text-[#646059]":"text-white/60"}`,children:"Confidential representation & private chauffeur transfer available."}),y?f.jsxs("div",{className:"mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center",children:[f.jsx(Hl,{className:"mx-auto h-7 w-7 text-emerald-600"}),f.jsx("p",{className:"mt-2 text-sm font-medium",children:"Private Dossier & Viewing Requested"}),f.jsxs("p",{className:`mt-1 text-xs ${E?"text-[#4e4b45]":"text-white/70"}`,children:["Our Senior Partner will contact ",M.email||"you"," within 2 hours."]})]}):f.jsxs("form",{onSubmit:z,className:"mt-4 space-y-3",children:[f.jsx("input",{required:!0,type:"text",placeholder:"Full Name",value:M.name,onChange:R=>b({...M,name:R.target.value}),className:`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${E?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618] placeholder-[#8c877e]":"border-white/15 bg-black/40 text-white placeholder-white/40"}`}),f.jsx("input",{required:!0,type:"email",placeholder:"Private Email",value:M.email,onChange:R=>b({...M,email:R.target.value}),className:`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${E?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618] placeholder-[#8c877e]":"border-white/15 bg-black/40 text-white placeholder-white/40"}`}),f.jsxs("div",{className:"relative",children:[f.jsx(Xx,{className:"pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#b6914d]"}),f.jsx("input",{type:"date",value:M.date,onChange:R=>b({...M,date:R.target.value}),className:`w-full rounded-xl border pl-10 pr-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${E?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618]":"border-white/15 bg-black/40 text-white"}`})]}),f.jsx("button",{type:"submit",className:"w-full rounded-full bg-[#b6914d] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#9e7b3b]",children:"Request Private Showing"})]})]})]})]})]})})}const Dl=[{id:"villa-solaris-malibu",title:"Villa Solaris",location:"Point Dume, Malibu, CA",coordinates:"34.0029° N, 118.8065° W",category:"Waterfront Villas",price:"$28,500,000",priceNumeric:285e5,beds:6,baths:8,sqft:"11,400",lotSize:"1.8 Acres",yearBuilt:2025,architect:"Studio Kengo & Partners",tagline:"Cantilevered travertine sanctuary suspended above the Pacific horizon.",description:"Engineered to dissolve the boundary between coastal cliffside and open ocean, Villa Solaris pairs board-formed architectural concrete with honed Roman travertine, triple-height glass walls, and a 92-foot zero-edge saltwater infinity pool.",highlights:["Private cliffside path to secluded cove","92-ft cantilevered infinity pool & sunken fire lounge","Subterranean 1,800-bottle climate wine gallery","Lutron HomeWorks circadian lighting & acoustic glass"],images:[{url:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",label:"Oceanfront Facade & Infinity Deck",source:"Architectural Digest Archive"},{url:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",label:"Travertine Courtyard Elevation",source:"Sotheby’s Luxury Portfolio"},{url:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",label:"Double-Height Living Pavilion",source:"Minimalist Living Collection"},{url:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85",label:"Sculptural Culinary Atelier",source:"Studio Kengo Monograph"}]},{id:"skyline-penthouse-nyc",title:"The Aurelia Crown Penthouse",location:"Billionaires’ Row, Manhattan, NY",coordinates:"40.7644° N, 73.9745° W",category:"Penthouses",price:"$42,000,000",priceNumeric:42e6,beds:5,baths:6.5,sqft:"8,950",lotSize:"3,200 sq ft Terrace",yearBuilt:2025,architect:"Atelier Vance & Foster",tagline:"Full-floor 360° glass residence crowning Central Park.",description:"Occupying the 78th floor with direct private elevator arrival, this sky residence features 14-foot floor-to-ceiling low-iron glass, brushed bronze millwork, a private loggia overlooking Central Park, and a bespoke wellness suite.",highlights:["Unobstructed 360° Central Park & Hudson views","Heated wrap-around limestone sky loggia","Private keyed elevator & gallery foyer","Bespoke Italian Calacatta Viola marble kitchen"],images:[{url:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85",label:"Twilight Glass Terrace",source:"Manhattan Sky Collection"},{url:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",label:"Grand Salon & Park Panorama",source:"Interior Monograph"},{url:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",label:"Calacatta Culinary Island",source:"Atelier Vance Archive"},{url:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",label:"Primary Sanctuary Suite",source:"Bespoke Residences Press"}]},{id:"palazzo-como-italy",title:"Villa Bellagio Lumière",location:"Lake Como, Lombardy, Italy",coordinates:"45.9875° N, 9.2572° E",category:"Waterfront Villas",price:"$24,800,000",priceNumeric:248e5,beds:7,baths:9,sqft:"13,200",lotSize:"3.4 Acres",yearBuilt:2024,architect:"Studio Bellini Milano",tagline:"Contemporary Lombard minimalism with private Riva boat slip.",description:"Set along the western shore of Lake Como, Villa Bellagio Lumière marries centuries-old terraced cypress gardens with contemporary Pietra Serena stone volumes, a private subterranean Riva boathouse, and panoramic lakefront dining.",highlights:["Private deep-water dock & climate-controlled boathouse","Heated lakeside lap pool & hammam spa","3.4 acres of terraced olive & cypress groves","Dedicated guest villa & helipad access"],images:[{url:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",label:"Lakeside Modernist Facade",source:"European Estates Journal"},{url:"https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85",label:"Chef’s Pietra Serena Kitchen",source:"Milano Design Folio"},{url:"https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=85",label:"Reflecting Pool & Veranda",source:"Como Architectural Press"},{url:"https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85",label:"Lakefront Lounge Gallery",source:"Studio Bellini Archive"}]},{id:"pavilion-beverly-hills",title:"The Trousdale Monolith",location:"Trousdale Estates, Beverly Hills, CA",coordinates:"34.0958° N, 118.3965° W",category:"Architectural Estates",price:"$36,900,000",priceNumeric:369e5,beds:6,baths:8,sqft:"14,600",lotSize:"1.2 Acres",yearBuilt:2026,architect:"Olson & Mercer Studio",tagline:"Sculptural glass & blackened steel promontory above Los Angeles.",description:"Commanding a flat promontory from Downtown LA to Catalina Island, The Trousdale Monolith features motorized 18-foot Vitrocsa glass walls, a cantilevered entertainment pavilion, Dolby Atmos private cinema, and an 8-car collector’s auto gallery.",highlights:["270° jetliner views from DTLA to the Pacific","8-car museum-lit subterranean auto gallery","Dolby Atmos 14-seat screening room","Zero-edge infinity pool & wellness cold plunge"],images:[{url:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85",label:"Promontory Twilight Silhouette",source:"California Modernism"},{url:"https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1600&q=85",label:"Great Room & Steel Cantilever",source:"Olson & Mercer Folio"},{url:"https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",label:"Spa & Limestone Bath Sanctuary",source:"Wellness Architecture"},{url:"https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=85",label:"Open-Air Dining Loggia",source:"West Coast Estates"}]},{id:"alpine-chalet-zermatt",title:"Chalet Edelweiss Noir",location:"Verbier & Valais, Swiss Alps",coordinates:"46.0961° N, 7.2286° E",category:"Alpine Retreats",price:"$19,400,000",priceNumeric:194e5,beds:5,baths:6,sqft:"7,800",lotSize:"0.9 Acres",yearBuilt:2025,architect:"Atelier Zumthor & Cie",tagline:"Charred larch & quartzite ski-in sanctuary in the high Alps.",description:"Carved into a sunlit alpine ridge with direct ski-in/ski-out piste access, Chalet Edelweiss Noir pairs traditional charred Swiss larch with monolithic Vals quartzite, a dramatic suspended fireplace, and an indoor-outdoor thermal spa.",highlights:["Direct ski-in / ski-out private heated boot room","Indoor-outdoor Vals quartzite thermal pool","Suspended blackened-steel hearth","Panoramic Matterhorn-facing glass gable"],images:[{url:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85",label:"Alpine Ridge & Timber Elevation",source:"Swiss Alpine Architecture"},{url:"https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=85",label:"Warm Timber & Stone Salon",source:"Mountain Minimalism"},{url:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",label:"Bespoke Lounge & Hearth",source:"Atelier Zumthor Folio"},{url:"https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1600&q=85",label:"Evening Courtyard Glow",source:"European Luxury Estates"}]},{id:"kyoto-forest-pavilion",title:"Karuizawa Cedar Pavilion",location:"Karuizawa, Nagano, Japan",coordinates:"36.3489° N, 138.5970° E",category:"Architectural Estates",price:"$14,200,000",priceNumeric:142e5,beds:4,baths:5,sqft:"6,400",lotSize:"2.5 Acres",yearBuilt:2025,architect:"Naito Architectural Lab",tagline:"Hinoki cypress & moss-garden sanctuary immersed in ancient forest.",description:"Designed around a tranquil koi reflecting court and private natural onsen spring, Karuizawa Cedar Pavilion elevates Japanese joinery and cantilevered steel roofs into a serene four-season retreat 70 minutes from Tokyo.",highlights:["Private natural mineral onsen bathhouse","Hand-planed Hinoki cypress ceilings & shoji","2.5 acres of curated moss & maple forest","Cantilevered tea & meditation tatami pavilion"],images:[{url:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",label:"Forest Glass & Cedar Cantilever",source:"Tokyo Architectural Review"},{url:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",label:"Minimalist Stone & Timber Kitchen",source:"Naito Lab Archive"},{url:"https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85",label:"Hinoki & Basalt Spa Suite",source:"Kyoto Craft & Form"},{url:"https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1600&q=85",label:"Serene Bedroom Pavilion",source:"East Asia Residences"}]}],ag=[{id:"g1",url:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",title:"Pacific Cantilever Pool",category:"Pools & Grounds",source:"Architectural Digest Archive",location:"Malibu, California"},{id:"g2",url:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",title:"Double-Height Travertine Salon",category:"Living Spaces",source:"Minimalist Living Collection",location:"Beverly Hills, California"},{id:"g3",url:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",title:"Monolithic Marble Atelier",category:"Culinary",source:"Studio Kengo Monograph",location:"Zurich, Switzerland"},{id:"g4",url:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",title:"Lombard Glass & Lawn Estate",category:"Exteriors",source:"European Estates Journal",location:"Lake Como, Italy"},{id:"g5",url:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",title:"Linen & Oak Primary Suite",category:"Suites",source:"Bespoke Residences Press",location:"Manhattan, New York"},{id:"g6",url:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85",title:"Twilight Promontory Residence",category:"Exteriors",source:"California Modernism",location:"Trousdale Estates, LA"},{id:"g7",url:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",title:"Curated Gallery Living Room",category:"Living Spaces",source:"Interior Monograph",location:"Paris, France"},{id:"g8",url:"https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",title:"Limestone Wet-Room Spa",category:"Suites",source:"Wellness Architecture",location:"Aspen, Colorado"},{id:"g9",url:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",title:"Reflecting Terrace at Dusk",category:"Pools & Grounds",source:"Manhattan Sky Collection",location:"Miami Beach, Florida"},{id:"g10",url:"https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=85",title:"Pietra Serena Chef’s Island",category:"Culinary",source:"Milano Design Folio",location:"Milan, Italy"},{id:"g11",url:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",title:"Cedar & Glass Forest Wing",category:"Exteriors",source:"Tokyo Architectural Review",location:"Karuizawa, Japan"},{id:"g12",url:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",title:"Sculpted Lounge & Fireplace",category:"Living Spaces",source:"Atelier Zumthor Folio",location:"Verbier, Switzerland"}],Uw=["All","Waterfront Villas","Penthouses","Architectural Estates","Alpine Retreats"];function kw({properties:s,theme:e,onSelectProperty:n,onPlayFilm:r,favorites:o,onToggleFavorite:c,initialSearch:h=""}){const d=e==="light",[p,g]=Fe.useState("All"),[x,y]=Fe.useState(h),[_,M]=Fe.useState(0),[b,E]=Fe.useState(50),[S,v]=Fe.useState("featured"),[U,D]=Fe.useState([]),P=Fe.useMemo(()=>{let R=s.filter(B=>{const N=p==="All"||B.category===p,C=x.trim().toLowerCase(),O=!C||B.title.toLowerCase().includes(C)||B.location.toLowerCase().includes(C)||B.architect.toLowerCase().includes(C),ae=B.beds>=_,Q=B.priceNumeric<=b*1e6;return N&&O&&ae&&Q});return S==="price-desc"&&(R=[...R].sort((B,N)=>N.priceNumeric-B.priceNumeric)),S==="price-asc"&&(R=[...R].sort((B,N)=>B.priceNumeric-N.priceNumeric)),R},[s,p,x,_,b,S]),ee=R=>{D(B=>B.includes(R)?B.filter(N=>N!==R):B.length<3?[...B,R]:B)},z=s.filter(R=>U.includes(R.id));return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn",children:[f.jsx("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-4",children:f.jsxs("div",{children:[f.jsxs("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:["Curated Portfolio · ",P.length," Residences"]}),f.jsx("h1",{className:"mt-2 font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:"Global Residences"}),f.jsx("p",{className:`mt-2 max-w-2xl text-sm ${d?"text-[#4e4b45]":"text-white/70"}`,children:"Filter by architectural typology, bedroom count, or valuation ceiling. Save favorites to your private shortlist or compare up to three estates side by side."})]})}),f.jsxs("div",{className:`mt-8 rounded-2xl border p-4 sm:p-5 space-y-4 ${d?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",children:[f.jsxs("div",{className:"relative",children:[f.jsx(sv,{className:`pointer-events-none absolute left-3.5 top-3 h-4 w-4 ${d?"text-[#646059]":"text-white/45"}`}),f.jsx("input",{type:"text",placeholder:"City, residence, architect...",value:x,onChange:R=>y(R.target.value),className:`w-full rounded-xl border pl-10 pr-4 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${d?"border-[#161618]/15 bg-[#f7f5f0] text-[#161618]":"border-white/15 bg-black/30 text-white"}`})]}),f.jsxs("div",{className:`flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs ${d?"border-[#161618]/15 bg-[#f7f5f0]":"border-white/15 bg-black/30"}`,children:[f.jsx("span",{className:d?"text-[#646059]":"text-white/60",children:"Min Beds"}),f.jsx("div",{className:"flex gap-1",children:[0,4,5,6].map(R=>f.jsx("button",{type:"button",onClick:()=>M(R),className:`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${_===R?"bg-[#b6914d] text-white":"hover:bg-black/5"}`,children:R===0?"Any":`${R}+`},R))})]}),f.jsxs("div",{className:`flex flex-col justify-center rounded-xl border px-3.5 py-2 text-xs ${d?"border-[#161618]/15 bg-[#f7f5f0]":"border-white/15 bg-black/30"}`,children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:d?"text-[#646059]":"text-white/60",children:"Max Valuation"}),f.jsxs("span",{className:"font-mono font-semibold text-[#9e7b3b]",children:["$",b,"M"]})]}),f.jsx("input",{type:"range",min:"15",max:"50",step:"5",value:b,onChange:R=>E(Number(R.target.value)),className:"mt-1 w-full accent-[#b6914d]"})]}),f.jsxs("div",{className:`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${d?"border-[#161618]/15 bg-[#f7f5f0]":"border-white/15 bg-black/30"}`,children:[f.jsx(av,{className:"h-3.5 w-3.5 text-[#9e7b3b]"}),f.jsxs("select",{value:S,onChange:R=>v(R.target.value),className:"w-full bg-transparent text-xs focus:outline-none",children:[f.jsx("option",{value:"featured",className:d?"bg-white":"bg-[#14161b]",children:"Curated Order"}),f.jsx("option",{value:"price-desc",className:d?"bg-white":"bg-[#14161b]",children:"Valuation: High to Low"}),f.jsx("option",{value:"price-asc",className:d?"bg-white":"bg-[#14161b]",children:"Valuation: Low to High"})]})]})]}),f.jsx("div",{className:"flex gap-2 overflow-x-auto no-scrollbar pt-1",children:Uw.map(R=>f.jsx("button",{type:"button",onClick:()=>g(R),className:`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${p===R?"bg-[#b6914d] text-white":d?"border border-[#161618]/12 bg-[#f7f5f0] text-[#4e4b45]":"border border-white/10 bg-black/25 text-white/75"}`,children:R},R))})]}),f.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",children:P.map(R=>{const B=o.includes(R.id),N=U.includes(R.id);return f.jsxs("div",{className:"relative",children:[f.jsx(Jg,{theme:e,property:R,onSelect:n,onPlayFilm:r}),f.jsxs("div",{className:"mt-2.5 flex items-center justify-between px-1",children:[f.jsxs("button",{type:"button",onClick:()=>c(R.id),className:`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${B?"bg-[#b6914d]/15 text-[#9e7b3b]":d?"text-[#646059] hover:text-[#161618]":"text-white/60 hover:text-white"}`,children:[f.jsx(dg,{className:`h-3.5 w-3.5 ${B?"fill-[#b6914d] text-[#b6914d]":""}`}),f.jsx("span",{children:B?"Saved in Shortlist":"Save"})]}),f.jsxs("button",{type:"button",onClick:()=>ee(R.id),className:`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${N?"bg-[#161618] text-white":d?"text-[#646059] hover:text-[#161618]":"text-white/60 hover:text-white"}`,children:[f.jsx(Zx,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:N?"Comparing":"Compare"})]})]})]},R.id)})}),z.length>0&&f.jsxs("div",{className:`mt-10 rounded-3xl border p-5 sm:p-6 ${d?"border-[#b6914d]/35 bg-white shadow-lg":"border-[#c9a96e]/35 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"flex items-center justify-between mb-4",children:[f.jsx("h3",{className:"font-serif text-2xl font-medium",children:"Side-by-Side Comparison"}),f.jsxs("button",{type:"button",onClick:()=>D([]),className:"flex items-center gap-1 text-xs text-[#9e7b3b] hover:underline",children:[f.jsx(Qr,{className:"h-3.5 w-3.5"})," Clear"]})]}),f.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:z.map(R=>f.jsxs("div",{className:`rounded-2xl border p-4 ${d?"border-[#161618]/10 bg-[#f7f5f0]":"border-white/10 bg-black/30"}`,children:[f.jsx("p",{className:"font-serif text-xl font-medium",children:R.title}),f.jsx("p",{className:"text-xs text-[#9e7b3b] font-semibold mt-0.5",children:R.price}),f.jsxs("div",{className:"mt-3 space-y-1 text-xs opacity-80",children:[f.jsxs("p",{children:["Location: ",R.location]}),f.jsxs("p",{children:["Interior: ",R.sqft," sq ft"]}),f.jsxs("p",{children:["Lot: ",R.lotSize]}),f.jsxs("p",{children:["Rooms: ",R.beds," Beds · ",R.baths," Baths"]}),f.jsxs("p",{children:["Architect: ",R.architect]})]}),f.jsxs("button",{type:"button",onClick:()=>n(R),className:"mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9e7b3b]",children:["Open Dossier ",f.jsx(nh,{className:"h-3.5 w-3.5"})]})]},R.id))})]})]})}const Fw=[{id:"malibu",name:"Malibu · Point Dume",country:"California, USA",coordinates:"34.0029° N, 118.8065° W",listingsCount:4,avgValuation:"$28.5M",aviation:"18 min from Van Nuys Private Terminal",climate:"Mediterranean Coastal · 285 Sunny Days",image:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",summary:"Dramatic oceanfront bluffs, private coves, and cantilevered modernist estates overlooking the Pacific."},{id:"manhattan",name:"Manhattan · Billionaires’ Row",country:"New York, USA",coordinates:"40.7644° N, 73.9745° W",listingsCount:6,avgValuation:"$42.0M",aviation:"22 min helicopter transfer to JFK / Teterboro",climate:"Four-Season Metropolis · Central Park Canopy",image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85",summary:"Full-floor supertall glass penthouses with private elevator arrivals and panoramic Central Park vistas."},{id:"lake-como",name:"Lake Como · Bellagio Shore",country:"Lombardy, Italy",coordinates:"45.9875° N, 9.2572° E",listingsCount:3,avgValuation:"$24.8M",aviation:"45 min from Milan Linate Prime",climate:"Alpine Lake Microclimate · Cypress & Olive Groves",image:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",summary:"Historic terraced estates reimagined with Lombard minimalism, private Riva boathouses, and lakeside pools."},{id:"beverly-hills",name:"Beverly Hills · Trousdale",country:"California, USA",coordinates:"34.0958° N, 118.3965° W",listingsCount:5,avgValuation:"$36.9M",aviation:"20 min from Burbank / Santa Monica Jet Center",climate:"Warm Dry Hills · 270° City-to-Ocean Views",image:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=85",summary:"Mid-century pedigree meets monumental blackened-steel promontories with museum-grade auto galleries."},{id:"verbier",name:"Verbier · High Valais",country:"Swiss Alps, Switzerland",coordinates:"46.0961° N, 7.2286° E",listingsCount:3,avgValuation:"$19.4M",aviation:"35 min from Sion Private Airport",climate:"High Alpine · Direct Ski-In / Ski-Out Access",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",summary:"Charred larch and Vals quartzite sanctuaries carved into sunlit ridges facing the Combins and Matterhorn."},{id:"karuizawa",name:"Karuizawa · Nagano Forest",country:"Nagano, Japan",coordinates:"36.3489° N, 138.5970° E",listingsCount:2,avgValuation:"$14.2M",aviation:"70 min from Tokyo via Private Shinkansen / Heli",climate:"Crisp Mountain Forest · Natural Thermal Onsen",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",summary:"Hinoki cypress pavilions surrounded by ancient moss gardens, koi reflecting courts, and private hot springs."}],Ow=[{name:"Honed Roman Travertine",origin:"Tivoli, Italy",spec:"40mm Vein-Cut Architectural Cladding",note:"Naturally porous limestone selected for monolithic plinths and sunlit coastal terraces.",swatch:"#e4dccb"},{name:"Pietra Serena Sandstone",origin:"Firenzuola, Tuscany",spec:"Flamed & Brushed Interior/Exterior Slabs",note:"Fine-grained blue-grey stone prized since the Renaissance for serene galleries and hearths.",swatch:"#5d6268"},{name:"Brushed Architectural Bronze",origin:"Zurich Foundry, Switzerland",spec:"Hand-Patinated Muntz Alloy Fins",note:"Precision-milled colonnade mullions and cantilever fascia trims that deepen over decades.",swatch:"#b6914d"},{name:"Vitrocsa Low-Iron Glass",origin:"Orbe, Switzerland",spec:"Triple-Glazed Motorized 18ft Walls",note:"Virtually invisible sightlines engineered to dissolve interior-exterior thresholds.",swatch:"#cde3ee"}],zw=[{id:"off-market",code:"01",title:"Off-Market Acquisitions",subtitle:"Quiet Representation & Pocket Mandates",description:"Over 65% of Aurelia’s transactions occur privately without public listing. We structure NDA-protected introductions between principals, family offices, and sovereign buyers.",deliverables:["Discreet valuation & comparable dossier","Cross-border tax & trust coordination","Private architectural due diligence"]},{id:"commissioning",code:"02",title:"Architectural Commissioning",subtitle:"Bespoke Ground-Up Sanctuary Creation",description:"From acquiring rare coastal or alpine land to pairing you with Pritzker-caliber studios, our project directors oversee structural engineering, acoustic glazing, and museum lighting.",deliverables:["Architect & interior studio curation","BIM & 3D WebGL spatial prototyping","Turnkey art-ready climate systems"]},{id:"aviation",code:"03",title:"Aviation & Maritime Access",subtitle:"Door-to-Helipad Seamless Arrival",description:"Coordinate private jet FBO slots, coastal helicopter transfers, and deep-water superyacht moorings directly synchronized with your estate viewings.",deliverables:["Private helipad & marina permitting","Chauffeur & security motorcade","Multi-country viewing itineraries"]},{id:"vaults",code:"04",title:"Collector Vaults & Wine",subtitle:"Subterranean Preservation Engineering",description:"Design museum-grade subterranean auto galleries, humidity-locked fine art storage, and 2,000-bottle sommelier cellars integrated into your residence.",deliverables:["Seismic & biometric vault integration","Circadian gallery lighting design","Sommelier cellar stocking"]}],Bw=[{id:"cantilever-poetics",category:"Architecture",readTime:"6 min read",date:"Winter 2026",title:"The Poetics of the Cantilever: Engineering Weightlessness Over Water",author:"Elena Vance, Chief Architectural Editor",image:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",excerpt:"How post-tensioned concrete and Swiss bronze framing allow modern coastal residences to float 32 feet beyond cliffside foundations.",body:["Across Point Dume and the western shores of Lake Como, a quiet structural revolution is redefining residential architecture. Rather than anchoring heavy masonry walls along the water’s edge, contemporary studios are recessing steel-and-concrete cores deep into bedrock, allowing living pavilions to project effortlessly toward the horizon.","This structural honesty creates an unmistakable sensory calm: floor-to-ceiling low-iron glass eliminates visual barriers, while honed Roman travertine absorbs golden-hour light without glare. In our 3D WebGL pavilion study, you can inspect how a single 12-meter upper roof plane shades the lower terrace while framing uninterrupted ocean vistas."]},{id:"alpine-materiality",category:"Materiality",readTime:"5 min read",date:"Autumn 2026",title:"Vals Quartzite & Charred Larch: Building for Alpine Permanence",author:"Marcus Lindqvist, European Partner",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",excerpt:"Inside the thermal craft of high-altitude Swiss sanctuaries where centuries-old timber joinery meets geothermal stone spas.",body:["High-altitude living demands materials that weather snow, intense UV, and rapid temperature swings with grace. Charred Swiss larch—treated using traditional flame-preservation—develops a velvety obsidian patina that requires zero synthetic sealants.","Paired with dense Vals quartzite slabs, these chalets retain geothermal warmth throughout winter while opening seamlessly onto sunlit summer ridges."]},{id:"quiet-luxury-interiors",category:"Interiors",readTime:"4 min read",date:"Autumn 2026",title:"Warm Alabaster & Acoustic Silence in Urban Sky Penthouses",author:"Claire Moreau, Interior Curatorial Lead",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",excerpt:"Why ultra-high-net-worth collectors are trading ornate gilding for limewash plaster, oak millwork, and hospital-grade acoustic calm.",body:["Seventy-eight stories above Manhattan, true luxury is measured in decibels and daylight. Triple-laminated acoustic glass reduces city soundscapes to a whisper, allowing hand-troweled alabaster plaster and brushed bronze hardware to take center stage.","By pairing circadian lighting with museum-grade UV filtration, sky residences function simultaneously as tranquil private homes and archival galleries for post-war sculpture and painting."]}],Hw=[{name:"Julian Sterling",role:"Managing Partner · Global Private Office",office:"Geneva & London",bio:"19 years advising sovereign wealth principals and family offices on trophy residential acquisitions across Europe and North America.",image:"https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85"},{name:"Camille Laurent",role:"Head of Architectural Curation",office:"Milan & Lake Como",bio:"Former architectural curator specializing in modernist preservation, bespoke commissioning, and coastal engineering.",image:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85"},{name:"Kenji Takahashi",role:"Director · Asia-Pacific & Alpine",office:"Tokyo & Zurich",bio:"Leads cross-border off-market mandates connecting Tokyo, Singapore, and Swiss alpine sanctuaries.",image:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=85"}];function jw({theme:s}){const e=s==="light";return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-12",children:[f.jsxs("div",{className:"max-w-3xl",children:[f.jsxs("div",{className:`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${e?"border-[#b6914d]/35 bg-white text-[#9e7b3b]":"border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]"}`,children:[f.jsx(Xa,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"3D Spatial Engineering & Materiality"})]}),f.jsxs("h1",{className:"mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:["The Aurelia ",f.jsx("span",{className:"italic text-[#9e7b3b]",children:"3D Pavilion Studio"})]}),f.jsx("p",{className:`mt-3 text-sm sm:text-base leading-relaxed ${e?"text-[#4e4b45]":"text-white/70"}`,children:"Inspect our signature cantilevered residence prototype in real-time WebGL 3D. Orbit around travertine terraces, switch between Daylight and Midnight illumination, and explore the raw materials behind every Aurelia commission."})]}),f.jsx("div",{className:"h-[380px] sm:h-[540px] lg:h-[600px] w-full",children:f.jsx(Qg,{theme:s})}),f.jsx("div",{className:"grid grid-cols-1 gap-5 md:grid-cols-3",children:[{icon:Zs,title:"Solar & Horizon Alignment",text:"Every pavilion is oriented using solar-path modeling so morning light warms limestone suites while cantilevered eaves shade afternoon glass."},{icon:Qx,title:"Post-Tensioned Cantilevers",text:"Recessed steel cores allow upper living volumes to project up to 32 feet over cliffs and reflecting pools without perimeter columns."},{icon:Ka,title:"Museum-Grade Acoustics",text:"Triple-laminated low-iron Vitrocsa glass and floating stone floors achieve near-silent 26 dBA interior tranquility."}].map(n=>{const r=n.icon;return f.jsxs("div",{className:`rounded-2xl border p-6 ${e?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6914d]/15 text-[#9e7b3b]",children:f.jsx(r,{className:"h-5 w-5"})}),f.jsx("h3",{className:"mt-4 font-serif text-2xl font-medium",children:n.title}),f.jsx("p",{className:`mt-2 text-sm leading-relaxed ${e?"text-[#4e4b45]":"text-white/70"}`,children:n.text})]},n.title)})}),f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"Material Archive"}),f.jsx("h2",{className:"mt-1.5 font-serif text-3xl sm:text-4xl font-medium",children:"Provenance & Finishes"}),f.jsx("div",{className:"mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",children:Ow.map(n=>f.jsxs("div",{className:`rounded-2xl border p-5 ${e?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsx("div",{className:"h-16 w-full rounded-xl border border-black/10",style:{backgroundColor:n.swatch}}),f.jsx("p",{className:"mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:n.origin}),f.jsx("h3",{className:"mt-1 font-serif text-xl font-medium",children:n.name}),f.jsx("p",{className:"mt-1 font-mono text-[11px] opacity-75",children:n.spec}),f.jsx("p",{className:`mt-2.5 text-xs leading-relaxed ${e?"text-[#4e4b45]":"text-white/65"}`,children:n.note})]},n.name))})]})]})}function Vw({theme:s,onExploreRegion:e}){const n=s==="light";return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn",children:[f.jsxs("div",{className:"max-w-3xl",children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"Global Enclaves · 6 Prime Regions"}),f.jsxs("h1",{className:"mt-2 font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:["Destinations of ",f.jsx("span",{className:"italic text-[#9e7b3b]",children:"Rare Permanence"})]}),f.jsx("p",{className:`mt-3 text-sm sm:text-base leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"From Malibu’s oceanfront bluffs to Swiss alpine ridges and Kyoto’s cedar forests, each Aurelia enclave is selected for privacy, private aviation proximity, and enduring architectural value."})]}),f.jsx("div",{className:"mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",children:Fw.map(r=>f.jsxs("article",{className:`group overflow-hidden rounded-3xl border transition hover:-translate-y-1 ${n?"border-[#161618]/10 bg-white shadow-[0_12px_35px_rgba(22,22,24,0.06)]":"border-white/10 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"relative aspect-[16/10] overflow-hidden",children:[f.jsx("img",{src:r.image,alt:r.name,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"}),f.jsxs("div",{className:"absolute top-3.5 left-3.5 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md",children:[r.listingsCount," Active Mandates"]}),f.jsxs("div",{className:"absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white",children:[f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287]",children:r.country}),f.jsx("h2",{className:"font-serif text-2xl font-medium",children:r.name})]}),f.jsx("span",{className:"font-serif text-lg font-semibold text-[#e3c287]",children:r.avgValuation})]})]}),f.jsxs("div",{className:"p-5 space-y-3",children:[f.jsx("p",{className:`text-xs sm:text-sm leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:r.summary}),f.jsxs("div",{className:`space-y-1.5 border-t pt-3 text-xs ${n?"border-[#161618]/10 text-[#646059]":"border-white/10 text-white/65"}`,children:[f.jsxs("p",{className:"flex items-center gap-2",children:[f.jsx(nv,{className:"h-3.5 w-3.5 shrink-0 text-[#b6914d]"}),f.jsx("span",{children:r.aviation})]}),f.jsxs("p",{className:"flex items-center gap-2",children:[f.jsx(jl,{className:"h-3.5 w-3.5 shrink-0 text-[#b6914d]"}),f.jsx("span",{children:r.climate})]}),f.jsxs("p",{className:"flex items-center gap-2 font-mono text-[11px]",children:[f.jsx(Jr,{className:"h-3.5 w-3.5 shrink-0 text-[#b6914d]"}),f.jsx("span",{children:r.coordinates})]})]}),f.jsxs("button",{type:"button",onClick:()=>e(r.name.split("·")[0].trim()),className:"mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] hover:underline",children:[f.jsx("span",{children:"View Residences in Region"}),f.jsx(Ks,{className:"h-3.5 w-3.5"})]})]})]},r.id))})]})}function Gw({theme:s,onNavigate:e}){const n=s==="light",[r,o]=Fe.useState(25),[c,h]=Fe.useState(7),[d,p]=Fe.useState(6.2),g=r*Math.pow(1+d/100,c),x=g-r;return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-14",children:[f.jsxs("div",{className:"max-w-3xl",children:[f.jsxs("div",{className:`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${n?"border-[#b6914d]/35 bg-white text-[#9e7b3b]":"border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]"}`,children:[f.jsx(hd,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Aurelia Private Advisory"})]}),f.jsxs("h1",{className:"mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:["Bespoke ",f.jsx("span",{className:"italic text-[#9e7b3b]",children:"Private Services"})]}),f.jsx("p",{className:`mt-3 text-sm sm:text-base leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"Beyond brokerage, Aurelia serves as a discreet architectural, aviation, and wealth-structuring partner for global principals and family offices."})]}),f.jsx("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-2",children:zw.map(y=>f.jsxs("div",{className:`rounded-3xl border p-6 sm:p-8 ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"font-mono text-xs uppercase tracking-[0.22em] text-[#9e7b3b]",children:["Service ",y.code]}),f.jsx("span",{className:"font-serif text-2xl text-[#b6914d]/50",children:y.code})]}),f.jsx("h2",{className:"mt-2 font-serif text-2xl sm:text-3xl font-medium",children:y.title}),f.jsx("p",{className:"mt-1 font-mono text-[11px] uppercase tracking-wider text-[#9e7b3b]",children:y.subtitle}),f.jsx("p",{className:`mt-3 text-sm leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:y.description}),f.jsx("ul",{className:"mt-5 space-y-2 border-t border-[#b6914d]/20 pt-4",children:y.deliverables.map(_=>f.jsxs("li",{className:"flex items-center gap-2 text-xs",children:[f.jsx(Hl,{className:"h-4 w-4 shrink-0 text-[#b6914d]"}),f.jsx("span",{children:_})]},_))})]},y.id))}),f.jsxs("div",{className:`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${n?"border-[#b6914d]/30 bg-white shadow-md":"border-[#c9a96e]/30 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[f.jsxs("div",{className:"flex items-center gap-2 text-[#9e7b3b]",children:[f.jsx(ov,{className:"h-5 w-5"}),f.jsx("span",{className:"font-mono text-xs uppercase tracking-[0.2em]",children:"Family Office Modeling"})]}),f.jsx("h2",{className:"font-serif text-3xl sm:text-4xl font-medium",children:"Trophy Estate Appreciation Simulator"}),f.jsx("p",{className:`text-sm leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"Model long-term capital preservation across supply-constrained coastal, alpine, and prime urban enclaves."}),f.jsxs("button",{type:"button",onClick:()=>e("about"),className:"inline-flex items-center gap-2 rounded-full bg-[#b6914d] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9e7b3b]",children:[f.jsx("span",{children:"Consult Private Office"}),f.jsx(Ks,{className:"h-4 w-4"})]})]}),f.jsxs("div",{className:`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${n?"border-[#161618]/10 bg-[#f7f5f0]":"border-white/10 bg-black/35"}`,children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex justify-between text-xs",children:[f.jsx("span",{children:"Initial Acquisition"}),f.jsxs("span",{className:"font-mono font-semibold text-[#9e7b3b]",children:["$",r,"M"]})]}),f.jsx("input",{type:"range",min:"10",max:"60",step:"5",value:r,onChange:y=>o(Number(y.target.value)),className:"mt-1.5 w-full accent-[#b6914d]"})]}),f.jsxs("div",{children:[f.jsxs("div",{className:"flex justify-between text-xs",children:[f.jsx("span",{children:"Holding Horizon"}),f.jsxs("span",{className:"font-mono font-semibold text-[#9e7b3b]",children:[c," Years"]})]}),f.jsx("input",{type:"range",min:"3",max:"15",step:"1",value:c,onChange:y=>h(Number(y.target.value)),className:"mt-1.5 w-full accent-[#b6914d]"})]}),f.jsxs("div",{children:[f.jsxs("div",{className:"flex justify-between text-xs",children:[f.jsx("span",{children:"Annual Compound Appreciation"}),f.jsxs("span",{className:"font-mono font-semibold text-[#9e7b3b]",children:[d,"%"]})]}),f.jsx("input",{type:"range",min:"3",max:"10",step:"0.2",value:d,onChange:y=>p(Number(y.target.value)),className:"mt-1.5 w-full accent-[#b6914d]"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-2",children:[f.jsxs("div",{className:"rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 p-3.5",children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-wider opacity-70",children:"Projected Valuation"}),f.jsxs("p",{className:"mt-1 font-serif text-2xl font-semibold text-[#9e7b3b]",children:["$",g.toFixed(1),"M"]})]}),f.jsxs("div",{className:"rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 p-3.5",children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-wider opacity-70",children:"Est. Capital Gain"}),f.jsxs("p",{className:"mt-1 font-serif text-2xl font-semibold text-[#9e7b3b]",children:["+$",x.toFixed(1),"M"]})]})]})]})]})]})}const Ww=["All","Exteriors","Living Spaces","Culinary","Suites","Pools & Grounds"];function Xw({theme:s,onOpenLightbox:e}){const n=s==="light",[r,o]=Fe.useState(null),[c,h]=Fe.useState("All"),d=c==="All"?ag:ag.filter(p=>p.category===c);return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-16",children:[f.jsxs("div",{className:"max-w-3xl",children:[f.jsxs("div",{className:`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${n?"border-[#b6914d]/35 bg-white text-[#9e7b3b]":"border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]"}`,children:[f.jsx(ug,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Aurelia Quarterly & Visual Archive"})]}),f.jsxs("h1",{className:"mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:["Journal & ",f.jsx("span",{className:"italic text-[#9e7b3b]",children:"Multi-Source Lookbook"})]}),f.jsx("p",{className:`mt-3 text-sm sm:text-base leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"Architectural essays on cantilevered engineering, alpine materiality, and quiet urban luxury—paired with our full multi-source photographic archive."})]}),f.jsx("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-3",children:Bw.map(p=>f.jsxs("article",{onClick:()=>o(p),className:`group cursor-pointer overflow-hidden rounded-3xl border transition hover:-translate-y-1 ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsx("div",{className:"aspect-[16/10] overflow-hidden",children:f.jsx("img",{src:p.image,alt:p.title,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"})}),f.jsxs("div",{className:"p-5",children:[f.jsxs("div",{className:"flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#9e7b3b]",children:[f.jsx("span",{children:p.category}),f.jsx("span",{children:p.readTime})]}),f.jsx("h2",{className:"mt-2 font-serif text-2xl font-medium leading-snug group-hover:text-[#9e7b3b] transition-colors",children:p.title}),f.jsx("p",{className:`mt-2 text-xs leading-relaxed ${n?"text-[#4e4b45]":"text-white/65"}`,children:p.excerpt}),f.jsxs("div",{className:"mt-4 flex items-center justify-between border-t border-[#b6914d]/15 pt-3 text-xs",children:[f.jsx("span",{className:"opacity-70",children:p.date}),f.jsxs("span",{className:"inline-flex items-center gap-1 font-semibold text-[#9e7b3b]",children:["Read Essay ",f.jsx(nh,{className:"h-3.5 w-3.5"})]})]})]})]},p.id))}),f.jsxs("div",{children:[f.jsxs("div",{className:"flex flex-col md:flex-row md:items-end justify-between gap-4",children:[f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"12 Curated Plates · Credited Sources"}),f.jsx("h2",{className:"mt-1 font-serif text-3xl sm:text-4xl font-medium",children:"Architectural Lookbook"})]}),f.jsx("div",{className:"flex gap-2 overflow-x-auto no-scrollbar pb-1",children:Ww.map(p=>f.jsx("button",{type:"button",onClick:()=>h(p),className:`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${c===p?n?"bg-[#161618] text-white":"bg-[#f6f4ef] text-[#0b0c0e]":n?"border border-[#161618]/12 bg-white text-[#4e4b45]":"border border-white/10 bg-white/[0.03] text-white/70"}`,children:p},p))})]}),f.jsx("div",{className:"mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",children:d.map((p,g)=>f.jsxs("div",{onClick:()=>e(p),className:`group relative overflow-hidden rounded-2xl border cursor-pointer ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"} ${g%5===0?"sm:col-span-2 aspect-[16/10]":"aspect-[4/3]"}`,children:[f.jsx("img",{src:p.url,alt:p.title,loading:"lazy",className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"}),f.jsx("div",{className:"absolute inset-x-4 bottom-4 flex items-end justify-between gap-2",children:f.jsxs("div",{children:[f.jsx("span",{className:"font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287]",children:p.source}),f.jsx("h3",{className:"mt-0.5 font-serif text-lg font-medium text-white",children:p.title}),f.jsx("p",{className:"text-xs text-white/75",children:p.location})]})})]},p.id))})]}),r&&f.jsx("div",{className:"fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-lg",onClick:()=>o(null),children:f.jsxs("div",{className:`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-6 sm:p-8 ${n?"border-[#161618]/10 bg-[#faf8f4] text-[#161618]":"border-white/15 bg-[#121418] text-white"}`,onClick:p=>p.stopPropagation(),children:[f.jsx("button",{type:"button",onClick:()=>o(null),className:"absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#b6914d]/30 hover:bg-[#b6914d] hover:text-white",children:f.jsx(Qr,{className:"h-4 w-4"})}),f.jsxs("span",{className:"font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:[r.category," · ",r.readTime]}),f.jsx("h2",{className:"mt-2 font-serif text-3xl sm:text-4xl font-medium",children:r.title}),f.jsxs("p",{className:"mt-2 text-xs opacity-70",children:["By ",r.author," · ",r.date]}),f.jsx("img",{src:r.image,alt:r.title,className:"mt-5 aspect-[16/9] w-full rounded-2xl object-cover"}),f.jsx("div",{className:"mt-6 space-y-4 text-sm sm:text-base leading-relaxed opacity-90",children:r.body.map((p,g)=>f.jsx("p",{children:p},g))})]})})]})}function qw({theme:s,onOpenClickFilm:e}){const n=s==="light",[r,o]=Fe.useState(!1);return f.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-14",children:[f.jsxs("div",{className:"grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center",children:[f.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[f.jsxs("div",{className:`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${n?"border-[#b6914d]/35 bg-white text-[#9e7b3b]":"border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]"}`,children:[f.jsx(ud,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Est. Geneva 2012 · Private Office"})]}),f.jsxs("h1",{className:"font-serif text-4xl sm:text-6xl font-medium tracking-tight",children:["Stewards of ",f.jsx("span",{className:"italic text-[#9e7b3b]",children:"Architectural Legacy"})]}),f.jsx("p",{className:`text-sm sm:text-base leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"Founded in Geneva, Aurelia Private Estates bridges museum-grade residential architecture with confidential wealth advisory. We represent fewer than 40 active mandates globally each year so every principal receives partner-level discretion."})]}),f.jsxs("div",{className:`lg:col-span-5 rounded-3xl border p-6 text-center ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsx("img",{src:"/images/aurelia-logo.png",alt:"Aurelia Private Estates Crest",className:"mx-auto h-20 object-contain"}),f.jsx("p",{className:"mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:"Geneva · Beverly Hills · Manhattan · Milan · Tokyo"}),f.jsxs("button",{type:"button",onClick:e,className:"mt-5 inline-flex items-center gap-2 rounded-full border border-[#b6914d]/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] transition hover:bg-[#b6914d] hover:text-white",children:[f.jsx(Ws,{className:"h-4 w-4"}),f.jsx("span",{children:"Watch Brand Film"})]})]})]}),f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"Senior Partners"}),f.jsx("h2",{className:"mt-1.5 font-serif text-3xl sm:text-4xl font-medium",children:"Private Office Leadership"}),f.jsx("div",{className:"mt-6 grid grid-cols-1 gap-6 md:grid-cols-3",children:Hw.map(c=>f.jsxs("div",{className:`overflow-hidden rounded-3xl border ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[f.jsx("div",{className:"aspect-[4/3] overflow-hidden",children:f.jsx("img",{src:c.image,alt:c.name,loading:"lazy",className:"h-full w-full object-cover"})}),f.jsxs("div",{className:"p-5",children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:c.office}),f.jsx("h3",{className:"mt-1 font-serif text-2xl font-medium",children:c.name}),f.jsx("p",{className:"text-xs font-medium opacity-75",children:c.role}),f.jsx("p",{className:`mt-3 text-xs leading-relaxed ${n?"text-[#4e4b45]":"text-white/65"}`,children:c.bio})]})]},c.name))})]}),f.jsxs("div",{className:`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${n?"border-[#b6914d]/30 bg-white shadow-md":"border-[#c9a96e]/25 bg-[#14161b]"}`,children:[f.jsxs("div",{className:"lg:col-span-5 space-y-3",children:[f.jsx("h2",{className:"font-serif text-3xl sm:text-4xl font-medium",children:"Schedule a Confidential Briefing"}),f.jsx("p",{className:`text-sm ${n?"text-[#4e4b45]":"text-white/70"}`,children:"Connect directly with our Geneva or Beverly Hills desks for off-market dossiers or architectural commissioning."}),f.jsxs("div",{className:"space-y-1.5 pt-2 text-xs opacity-80",children:[f.jsxs("p",{className:"flex items-center gap-2",children:[f.jsx(Jr,{className:"h-3.5 w-3.5 text-[#b6914d]"})," Rue du Rhône 42, 1204 Geneva"]}),f.jsxs("p",{className:"flex items-center gap-2",children:[f.jsx(Jr,{className:"h-3.5 w-3.5 text-[#b6914d]"})," 432 N Rodeo Dr, Beverly Hills"]})]})]}),f.jsx("div",{className:"lg:col-span-7",children:r?f.jsxs("div",{className:"rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center",children:[f.jsx(Hl,{className:"mx-auto h-10 w-10 text-emerald-600"}),f.jsx("h3",{className:"mt-3 font-serif text-2xl",children:"Briefing Confirmed"}),f.jsx("p",{className:"mt-1 text-xs opacity-75",children:"Our Managing Partner will respond within 2 hours."})]}):f.jsxs("form",{onSubmit:c=>{c.preventDefault(),o(!0)},className:`space-y-3 rounded-2xl border p-5 ${n?"border-[#161618]/10 bg-[#f7f5f0]":"border-white/10 bg-black/30"}`,children:[f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[f.jsx("input",{required:!0,type:"text",placeholder:"Principal / Advisor Name",className:`rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${n?"border-[#161618]/15 bg-white":"border-white/15 bg-[#121418] text-white"}`}),f.jsx("input",{required:!0,type:"email",placeholder:"Confidential Email",className:`rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${n?"border-[#161618]/15 bg-white":"border-white/15 bg-[#121418] text-white"}`})]}),f.jsx("textarea",{rows:3,placeholder:"Tell us about your acquisition criteria or off-market mandate...",className:`w-full rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${n?"border-[#161618]/15 bg-white":"border-white/15 bg-[#121418] text-white"}`}),f.jsxs("button",{type:"submit",className:"flex w-full items-center justify-center gap-2 rounded-full bg-[#b6914d] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#9e7b3b]",children:[f.jsx("span",{children:"Submit Private Inquiry"}),f.jsx(Ks,{className:"h-4 w-4"})]})]})})]})]})}const Wa=[{id:"home",label:"Home"},{id:"residences",label:"Residences"},{id:"architecture",label:"3D Studio"},{id:"destinations",label:"Destinations"},{id:"services",label:"Services"},{id:"journal",label:"Journal"},{id:"about",label:"Private Office"}];function $w(){const[s,e]=Fe.useState(()=>{try{return localStorage.getItem("aurelia_theme")||"light"}catch{return"light"}}),n=s==="light";Fe.useEffect(()=>{try{localStorage.setItem("aurelia_theme",s)}catch{}document.documentElement.style.backgroundColor=n?"#f7f5f0":"#0b0c0e"},[s,n]);const r=H=>{H&&H.stopPropagation(),e(oe=>oe==="light"?"dark":"light")},[o,c]=Fe.useState(()=>{const H=window.location.hash.replace("#/","").replace("#","");return Wa.some(oe=>oe.id===H)?H:"home"}),[h,d]=Fe.useState(""),p=H=>{c(H),window.location.hash=H==="home"?"#/":`#/${H}`,window.scrollTo({top:0,behavior:"smooth"}),S(!1)};Fe.useEffect(()=>{const H=()=>{const oe=window.location.hash.replace("#/","").replace("#","");Wa.some(ue=>ue.id===oe)?c(oe):oe||c("home")};return window.addEventListener("hashchange",H),()=>window.removeEventListener("hashchange",H)},[]);const[g,x]=Fe.useState(!0),[y,_]=Fe.useState(!0),[M,b]=Fe.useState(!1),[E,S]=Fe.useState(!1),[v,U]=Fe.useState(!1),[D,P]=Fe.useState(()=>{try{const H=localStorage.getItem("aurelia_favorites");return H?JSON.parse(H):["villa-solaris-malibu"]}catch{return["villa-solaris-malibu"]}});Fe.useEffect(()=>{try{localStorage.setItem("aurelia_favorites",JSON.stringify(D))}catch{}},[D]);const ee=H=>{P(oe=>oe.includes(H)?oe.filter(ue=>ue!==H):[...oe,H])},[z,R]=Fe.useState("split"),[B,N]=Fe.useState(null),[C,O]=Fe.useState(null),ae=H=>{H&&H.stopPropagation(),b(!0)},Q=Dl.filter(H=>D.includes(H.id));return f.jsxs("div",{className:`min-h-screen pb-20 md:pb-0 transition-colors duration-300 selection:bg-[#b6914d] selection:text-white ${n?"bg-[#f7f5f0] text-[#161618]":"bg-[#0b0c0e] text-[#f6f4ef]"}`,children:[f.jsx("div",{className:`hidden sm:block border-b text-[10px] font-mono uppercase tracking-[0.24em] transition-colors ${n?"border-[#161618]/8 bg-[#efeae0] text-[#646059]":"border-white/10 bg-[#08090b] text-white/55"}`,children:f.jsxs("div",{className:"mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 lg:px-8",children:[f.jsx("span",{children:"Geneva · Beverly Hills · Manhattan · Lake Como · Kyoto"}),f.jsx("span",{className:"text-[#9e7b3b]",children:"Private Client Advisory · Off-Market Access"})]})}),f.jsx("header",{className:`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${n?"border-[#161618]/10 bg-[#f7f5f0]/88 shadow-[0_6px_30px_rgba(22,22,24,0.05)]":"border-white/10 bg-[#0b0c0e]/85 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"}`,children:f.jsxs("div",{className:"mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8",children:[f.jsxs("button",{type:"button",onClick:()=>p("home"),className:"flex items-center gap-3 group shrink-0 text-left",children:[f.jsx("div",{className:`flex h-10 w-10 items-center justify-center rounded-full border transition ${n?"border-[#b6914d]/45 bg-white text-[#9e7b3b] shadow-sm group-hover:bg-[#b6914d] group-hover:text-white":"border-[#c9a96e]/50 bg-[#c9a96e]/10 text-[#c9a96e] group-hover:bg-[#c9a96e] group-hover:text-[#0b0c0e]"}`,children:f.jsx(Zs,{className:"h-4 w-4"})}),f.jsxs("div",{children:[f.jsx("span",{className:"font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] leading-none block",children:"AURELIA"}),f.jsx("span",{className:"mt-0.5 block font-mono text-[9px] uppercase tracking-[0.28em] text-[#9e7b3b]",children:"Private Estates"})]})]}),f.jsx("nav",{className:`hidden xl:flex items-center gap-0.5 rounded-full border px-2 py-1.5 text-xs font-medium tracking-wide ${n?"border-[#161618]/10 bg-white/85 text-[#4e4b45] shadow-sm":"border-white/10 bg-white/[0.04] text-white/80"}`,children:Wa.map(H=>{const oe=o===H.id;return f.jsx("button",{type:"button",onClick:()=>p(H.id),className:`rounded-full px-3.5 py-1.5 transition ${oe?"bg-[#b6914d] text-white shadow-sm":n?"hover:bg-[#f7f5f0] hover:text-[#9e7b3b]":"hover:bg-white/10 hover:text-[#e3c287]"}`,children:H.label},H.id)})}),f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsxs("div",{className:`flex items-center rounded-full border p-0.5 ${n?"border-[#161618]/12 bg-white shadow-sm":"border-white/15 bg-white/[0.05]"}`,role:"group","aria-label":"Theme Switcher",children:[f.jsxs("button",{type:"button",onClick:H=>{H.stopPropagation(),e("light")},className:`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition ${n?"bg-[#b6914d] text-white shadow-sm":"text-white/60 hover:text-white"}`,title:"Light Theme",children:[f.jsx(jl,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"hidden sm:inline",children:"Light"})]}),f.jsxs("button",{type:"button",onClick:H=>{H.stopPropagation(),e("dark")},className:`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition ${n?"text-[#646059] hover:text-[#161618]":"bg-[#c9a96e] text-[#0b0c0e] shadow-sm"}`,title:"Dark Theme",children:[f.jsx(dd,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"hidden sm:inline",children:"Dark"})]})]}),f.jsxs("button",{type:"button",onClick:()=>U(!0),className:`relative flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${n?"border-[#161618]/12 bg-white text-[#161618] hover:border-[#b6914d]":"border-white/15 bg-white/5 text-white hover:border-[#c9a96e]"}`,title:"Saved Shortlist",children:[f.jsx(dg,{className:`h-3.5 w-3.5 ${D.length>0?"fill-[#b6914d] text-[#b6914d]":""}`}),f.jsx("span",{className:"hidden sm:inline font-mono text-[11px]",children:D.length})]}),f.jsxs("button",{type:"button",onClick:ae,className:`hidden md:flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${n?"border-[#b6914d]/40 bg-white text-[#9e7b3b] hover:bg-[#b6914d] hover:text-white":"border-[#c9a96e]/40 bg-[#c9a96e]/10 text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0b0c0e]"}`,children:[f.jsx(Ws,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Film"})]}),f.jsx("button",{type:"button",onClick:()=>p("about"),className:`hidden sm:inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${n?"bg-[#161618] text-white hover:bg-[#9e7b3b]":"bg-[#f6f4ef] text-[#0b0c0e] hover:bg-[#c9a96e]"}`,children:"Inquire"}),f.jsx("button",{type:"button",onClick:H=>{H.stopPropagation(),S(!0)},className:`flex xl:hidden h-9 w-9 items-center justify-center rounded-full border transition ${n?"border-[#161618]/15 bg-white text-[#161618]":"border-white/15 bg-white/5 text-white"}`,"aria-label":"Open Navigation Menu",children:f.jsx(Jx,{className:"h-4 w-4"})})]})]})}),E&&f.jsxs("div",{className:`fixed inset-0 z-50 flex flex-col justify-between p-6 backdrop-blur-2xl animate-fadeIn overflow-y-auto ${n?"bg-[#f7f5f0]/96 text-[#161618]":"bg-[#0b0c0e]/96 text-[#f6f4ef]"}`,onClick:()=>S(!1),children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx(Zs,{className:"h-5 w-5 text-[#9e7b3b]"}),f.jsx("span",{className:"font-serif text-xl font-semibold tracking-[0.14em]",children:"AURELIA"})]}),f.jsx("button",{type:"button",onClick:()=>S(!1),className:`flex h-10 w-10 items-center justify-center rounded-full border ${n?"border-[#161618]/15 bg-white":"border-white/15 bg-white/5"}`,children:f.jsx(Qr,{className:"h-5 w-5"})})]}),f.jsx("nav",{className:"my-6 flex flex-col gap-3.5 font-serif text-2xl sm:text-3xl font-medium",children:Wa.map(H=>f.jsx("button",{type:"button",onClick:()=>p(H.id),className:`text-left border-b border-[#b6914d]/20 pb-2.5 transition ${o===H.id?"text-[#9e7b3b]":"hover:text-[#9e7b3b]"}`,children:H.label},H.id))}),f.jsxs("div",{className:"space-y-3",onClick:H=>H.stopPropagation(),children:[f.jsxs("div",{className:"flex items-center justify-between rounded-2xl border border-[#b6914d]/25 p-3.5",children:[f.jsx("span",{className:"text-xs font-mono uppercase tracking-wider",children:"Appearance"}),f.jsxs("button",{type:"button",onClick:r,className:"flex items-center gap-2 rounded-full bg-[#b6914d] px-4 py-1.5 text-xs font-semibold text-white",children:[n?f.jsx(dd,{className:"h-3.5 w-3.5"}):f.jsx(jl,{className:"h-3.5 w-3.5"}),f.jsxs("span",{children:["Switch to ",n?"Dark":"Light"]})]})]}),f.jsx("button",{type:"button",onClick:H=>{S(!1),x(!0)},className:"w-full rounded-full bg-[#161618] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white",children:"Replay Welcome Video"})]})]}),f.jsxs("main",{children:[o==="home"&&f.jsxs(f.Fragment,{children:[f.jsxs("section",{className:`relative overflow-hidden border-b pt-7 pb-12 sm:pt-12 sm:pb-16 ${n?"border-[#161618]/10":"border-white/10"}`,children:[f.jsx("div",{className:`pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[130px] ${n?"bg-[#b6914d]/15":"bg-[#c9a96e]/10"}`}),f.jsxs("div",{className:"relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[f.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5",children:[f.jsxs("div",{className:"max-w-3xl",children:[f.jsxs("div",{className:`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] ${n?"border-[#b6914d]/35 bg-white text-[#9e7b3b] shadow-sm":"border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]"}`,children:[f.jsx(Ka,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Architectural Real Estate · 3D & Cinema"})]}),f.jsxs("h1",{className:"mt-3.5 font-serif text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-tight",children:["Sculpted Sanctuaries ",f.jsx("br",{}),f.jsx("span",{className:"italic text-[#9e7b3b]",children:"Beyond the Horizon."})]}),f.jsx("p",{className:`mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed ${n?"text-[#4e4b45]":"text-white/70"}`,children:"An invitation-only portfolio of museum-grade coastal villas, sky penthouses, and alpine monoliths across seven curated chapters."})]}),f.jsx("div",{className:`flex items-center gap-1 rounded-full border p-1 self-start lg:self-end overflow-x-auto no-scrollbar max-w-full ${n?"border-[#161618]/10 bg-white shadow-sm":"border-white/10 bg-[#14161b]"}`,children:[{id:"split",label:"Split Stage",icon:Ka},{id:"3d",label:"3D Pavilion",icon:Xa},{id:"video",label:"Opening Film",icon:Ws}].map(H=>{const oe=H.icon;return f.jsxs("button",{type:"button",onClick:()=>R(H.id),className:`flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium whitespace-nowrap transition ${z===H.id?"bg-[#b6914d] text-white shadow-sm":n?"text-[#646059] hover:text-[#161618]":"text-white/70 hover:text-white"}`,children:[f.jsx(oe,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:H.label})]},H.id)})})]}),f.jsxs("div",{className:"mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12",children:[(z==="split"||z==="video")&&f.jsx("div",{className:`${z==="video"?"lg:col-span-12 h-[340px] sm:h-[500px]":"lg:col-span-5 h-[280px] sm:h-[440px] lg:h-[500px]"}`,children:f.jsx(Lw,{theme:s,muted:y,onToggleMute:()=>_(H=>!H)})}),(z==="split"||z==="3d")&&f.jsx("div",{className:`${z==="3d"?"lg:col-span-12 h-[380px] sm:h-[520px]":"lg:col-span-7 h-[340px] sm:h-[440px] lg:h-[500px]"}`,children:f.jsx(Qg,{theme:s})})]}),f.jsx("div",{className:`mt-7 sm:mt-10 grid grid-cols-2 gap-4 rounded-2xl border p-4 sm:p-5 sm:grid-cols-4 ${n?"border-[#161618]/10 bg-white shadow-[0_10px_30px_rgba(22,22,24,0.05)]":"border-white/10 bg-[#121419]/80"}`,children:[{label:"Curated Portfolio",value:"$2.4B+",icon:Yx},{label:"Verified Sources",value:"24+ Archives",icon:ud},{label:"Private Discretion",value:"Off-Market",icon:hd},{label:"Interactive Stage",value:"WebGL 3D",icon:Xa}].map(H=>{const oe=H.icon;return f.jsxs("div",{className:"flex items-center gap-3",children:[f.jsx("div",{className:"flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 text-[#9e7b3b]",children:f.jsx(oe,{className:"h-4 w-4"})}),f.jsxs("div",{children:[f.jsx("p",{className:"font-serif text-lg sm:text-2xl font-semibold leading-tight",children:H.value}),f.jsx("p",{className:`font-mono text-[9px] sm:text-[10px] uppercase tracking-wider ${n?"text-[#646059]":"text-white/55"}`,children:H.label})]})]},H.label)})})]})]}),f.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8",children:[f.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-end justify-between gap-4",children:[f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"Flagship Selection"}),f.jsx("h2",{className:"mt-1.5 font-serif text-3xl sm:text-5xl font-medium",children:"Signature Residences"})]}),f.jsxs("button",{type:"button",onClick:()=>p("residences"),className:"inline-flex items-center gap-2 self-start rounded-full border border-[#b6914d]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] transition hover:bg-[#b6914d] hover:text-white",children:[f.jsxs("span",{children:["Explore All ",Dl.length," Residences"]}),f.jsx(Ks,{className:"h-4 w-4"})]})]}),f.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",children:Dl.slice(0,3).map(H=>f.jsx(Jg,{theme:s,property:H,onSelect:oe=>O(oe),onPlayFilm:ae},H.id))})]}),f.jsx("section",{className:`border-t py-12 sm:py-16 ${n?"border-[#161618]/10 bg-[#efeae0]/65":"border-white/10 bg-[#0e1014]"}`,children:f.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[f.jsx("p",{className:"font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]",children:"Curated Chapters"}),f.jsx("h2",{className:"mt-1.5 font-serif text-3xl sm:text-5xl font-medium",children:"Explore Aurelia Worlds"}),f.jsx("div",{className:"mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",children:[{page:"residences",title:"Global Residences",desc:"Filter, save to shortlist, and compare waterfront villas, penthouses, and alpine estates.",icon:Kp},{page:"architecture",title:"3D Pavilion Studio",desc:"Full-screen interactive WebGL 3D architectural model and material provenance.",icon:Xa},{page:"destinations",title:"Prime Destinations",desc:"Six global enclaves from Malibu and Manhattan to Lake Como and Karuizawa.",icon:Jr},{page:"services",title:"Private Advisory",desc:"Off-market mandates, aviation logistics, collector vaults, and appreciation modeling.",icon:hd},{page:"journal",title:"Journal & Lookbook",desc:"Architectural essays and 12 curated multi-source photography plates.",icon:ug},{page:"about",title:"Legacy & Private Office",desc:"Meet our Geneva, Milan, and Tokyo senior partners or request a confidential briefing.",icon:ud}].map(H=>{const oe=H.icon;return f.jsxs("button",{type:"button",onClick:()=>p(H.page),className:`group text-left rounded-2xl border p-6 transition hover:-translate-y-1 ${n?"border-[#161618]/10 bg-white shadow-sm hover:border-[#b6914d]/50":"border-white/10 bg-[#14161b] hover:border-[#c9a96e]/50"}`,children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6914d]/15 text-[#9e7b3b]",children:f.jsx(oe,{className:"h-5 w-5"})}),f.jsx(Ks,{className:"h-4 w-4 text-[#9e7b3b] transition-transform group-hover:translate-x-1"})]}),f.jsx("h3",{className:"mt-4 font-serif text-2xl font-medium",children:H.title}),f.jsx("p",{className:`mt-1.5 text-xs leading-relaxed ${n?"text-[#4e4b45]":"text-white/65"}`,children:H.desc})]},H.page)})})]})})]}),o==="residences"&&f.jsx(kw,{properties:Dl,theme:s,onSelectProperty:O,onPlayFilm:ae,favorites:D,onToggleFavorite:ee,initialSearch:h}),o==="architecture"&&f.jsx(jw,{theme:s}),o==="destinations"&&f.jsx(Vw,{theme:s,onExploreRegion:H=>{d(H),p("residences")}}),o==="services"&&f.jsx(Gw,{theme:s,onNavigate:p}),o==="journal"&&f.jsx(Xw,{theme:s,onOpenLightbox:N}),o==="about"&&f.jsx(qw,{theme:s,onOpenClickFilm:ae})]}),f.jsx("footer",{className:`border-t py-10 text-xs ${n?"border-[#161618]/10 text-[#646059]":"border-white/10 text-white/50"}`,children:f.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5",children:[f.jsxs("div",{children:[f.jsx("p",{className:"font-serif text-base tracking-wider text-[#9e7b3b]",children:"AURELIA PRIVATE ESTATES"}),f.jsx("p",{className:"mt-1 font-mono text-[10px] uppercase tracking-widest",children:"Geneva · Beverly Hills · Manhattan · Lake Como · Verbier · Kyoto"})]}),f.jsx("div",{className:"flex flex-wrap justify-center gap-4 font-mono text-[11px] uppercase tracking-wider",children:Wa.map(H=>f.jsx("button",{type:"button",onClick:()=>p(H.id),className:"hover:text-[#9e7b3b] transition",children:H.label},H.id))}),f.jsxs("p",{className:"font-mono text-[11px]",children:["© ",new Date().getFullYear()," Aurelia Private Estates"]})]})}),f.jsxs("nav",{"aria-label":"Mobile Quick Navigation",className:`fixed bottom-3 left-3 right-3 z-40 flex md:hidden items-center justify-around rounded-2xl border px-2 py-2 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.18)] ${n?"border-[#161618]/12 bg-white/92 text-[#161618]":"border-white/15 bg-[#121418]/92 text-[#f6f4ef]"}`,children:[f.jsxs("button",{type:"button",onClick:()=>p("home"),className:`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${o==="home"?"text-[#9e7b3b]":""}`,children:[f.jsx(Kp,{className:"h-4 w-4 text-[#9e7b3b]"}),f.jsx("span",{children:"Home"})]}),f.jsxs("button",{type:"button",onClick:()=>p("residences"),className:`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${o==="residences"?"text-[#9e7b3b]":""}`,children:[f.jsx(Jr,{className:"h-4 w-4 text-[#9e7b3b]"}),f.jsx("span",{children:"Estates"})]}),f.jsxs("button",{type:"button",onClick:ae,className:"flex flex-col items-center gap-0.5 rounded-xl bg-[#b6914d] px-3.5 py-1.5 text-[10px] font-semibold text-white shadow-sm",children:[f.jsx(Ws,{className:"h-4 w-4"}),f.jsx("span",{children:"Film"})]}),f.jsxs("button",{type:"button",onClick:()=>p("architecture"),className:`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${o==="architecture"?"text-[#9e7b3b]":""}`,children:[f.jsx(Xa,{className:"h-4 w-4 text-[#9e7b3b]"}),f.jsx("span",{children:"3D"})]}),f.jsxs("button",{type:"button",onClick:()=>p("about"),className:`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${o==="about"?"text-[#9e7b3b]":""}`,children:[f.jsx(tv,{className:"h-4 w-4 text-[#9e7b3b]"}),f.jsx("span",{children:"Office"})]})]}),v&&f.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm",onClick:()=>U(!1),children:f.jsxs("div",{className:`h-full w-full max-w-md overflow-y-auto border-l p-6 shadow-2xl ${n?"border-[#161618]/10 bg-[#faf8f4] text-[#161618]":"border-white/15 bg-[#121418] text-white"}`,onClick:H=>H.stopPropagation(),children:[f.jsxs("div",{className:"flex items-center justify-between border-b border-[#b6914d]/20 pb-4",children:[f.jsxs("div",{children:[f.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:"Private Collection"}),f.jsxs("h3",{className:"font-serif text-2xl font-medium",children:["Saved Shortlist (",Q.length,")"]})]}),f.jsx("button",{type:"button",onClick:()=>U(!1),className:"flex h-9 w-9 items-center justify-center rounded-full border border-[#b6914d]/30",children:f.jsx(Qr,{className:"h-4 w-4"})})]}),f.jsx("div",{className:"mt-5 space-y-4",children:Q.length===0?f.jsx("p",{className:"text-sm opacity-65 py-8 text-center",children:"No residences saved yet. Tap Save on any property in the Residences page."}):Q.map(H=>f.jsxs("div",{className:`flex gap-3 rounded-2xl border p-3 ${n?"border-[#161618]/10 bg-white":"border-white/10 bg-black/30"}`,children:[f.jsx("img",{src:H.images[0].url,alt:H.title,className:"h-20 w-24 rounded-xl object-cover shrink-0"}),f.jsxs("div",{className:"min-w-0 flex-1",children:[f.jsx("h4",{className:"font-serif text-lg font-medium truncate",children:H.title}),f.jsx("p",{className:"text-xs opacity-65 truncate",children:H.location}),f.jsx("p",{className:"mt-1 font-serif text-base font-semibold text-[#9e7b3b]",children:H.price}),f.jsxs("div",{className:"mt-2 flex gap-3 text-[11px]",children:[f.jsx("button",{type:"button",onClick:()=>{U(!1),O(H)},className:"font-semibold text-[#9e7b3b] hover:underline",children:"Inspect"}),f.jsx("button",{type:"button",onClick:()=>ee(H.id),className:"opacity-60 hover:opacity-100",children:"Remove"})]})]})]},H.id))})]})}),f.jsx(Nw,{visible:g,onEnterSite:()=>x(!1)}),f.jsx(Dw,{theme:s,open:M,onClose:()=>b(!1)}),f.jsx(Iw,{theme:s,property:C,onClose:()=>O(null)}),B&&f.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl",onClick:()=>N(null),children:f.jsxs("div",{className:`relative max-w-4xl w-full overflow-hidden rounded-3xl border ${n?"border-[#161618]/15 bg-white text-[#161618]":"border-white/15 bg-[#121418] text-white"}`,onClick:H=>H.stopPropagation(),children:[f.jsx("button",{type:"button",onClick:()=>N(null),className:"absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#b6914d]",children:f.jsx(Qr,{className:"h-4 w-4"})}),f.jsx("img",{src:B.url,alt:B.title,className:"max-h-[72vh] w-full object-cover"}),f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 p-5",children:[f.jsxs("div",{children:[f.jsxs("p",{className:"font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]",children:["Source: ",B.source]}),f.jsx("h3",{className:"mt-1 font-serif text-2xl",children:B.title}),f.jsx("p",{className:`text-xs ${n?"text-[#646059]":"text-white/65"}`,children:B.location})]}),f.jsx("span",{className:`rounded-full border px-3 py-1 font-mono text-xs ${n?"border-[#161618]/15 text-[#4e4b45]":"border-white/15 text-white/75"}`,children:B.category})]})]})})]})}Bx.createRoot(document.getElementById("root")).render(f.jsx(Fe.StrictMode,{children:f.jsx($w,{})}));
