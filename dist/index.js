"use strict";var v=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var x=v(function(C,f){
var c=require('@stdlib/math-base-assert-is-nan/dist'),q=require('@stdlib/math-base-assert-is-positive-zero/dist');function Z(e,r,i,n){var a,t,u,s;return a=r.data,t=r.accessors[0],e<=0?NaN:e===1||i===0?t(a,n):(u=t(a,n),s=t(a,n+(e-1)*i),c(u)||c(s)?NaN:u===s?q(u)||q(s)?0:u:u>s?u:s)}f.exports=Z
});var o=v(function(D,p){
var d=require('@stdlib/math-base-assert-is-nan/dist'),m=require('@stdlib/math-base-assert-is-positive-zero/dist'),g=require('@stdlib/array-base-arraylike2object/dist'),j=x();function k(e,r,i,n){var a,t,u;return e<=0?NaN:(u=g(r),u.accessorProtocol?j(e,u,i,n):e===1||i===0?r[n]:(a=r[n],t=r[n+(e-1)*i],d(a)||d(t)?NaN:a===t?m(a)||m(t)?0:a:a>t?a:t))}p.exports=k
});var l=v(function(E,y){
var O=require('@stdlib/strided-base-stride2offset/dist'),R=o();function h(e,r,i){return R(e,r,i,O(e,i))}y.exports=h
});var N=v(function(F,b){
var w=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),P=l(),z=o();w(P,"ndarray",z);b.exports=P
});var A=N();module.exports=A;
/** @license Apache-2.0 */
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
